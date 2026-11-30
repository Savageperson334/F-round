"""Export one experiment from the graph into the field lab's 3D viewer.

The experiment is "The Earth as a bar magnet" (x:magnetic-globe in data/experiments.json).
That file says which catalogue functions it runs, named by sheet record and side, and what
every argument is fed. This script does the sums at every place on a grid over the globe
and writes a bundle the field lab's viewer can open: fieldlab/bundles/magnetic_globe.

  for each place          the compass bearing to the magnetic pole     (earthquake notebook)
                          the distance to it, as an angle              (earthquake notebook, seismology package)
                          the dip of a bar magnet's field              (one line written here)
                          the field as an arrow: east, north, up       (cosmic-ray toolkit)
                          the sideways push on a tilted shower         (cosmic-ray toolkit)
                          the bearing in words                         (ocean app)

and again three times with one convention mistake each, as recorded on the sheet (C003,
C065, C010), so the viewer can show where on Earth each mistake bites.

Only vetted copies in blender/berries are run, unmodified (see catalogue.py). This is not a
general engine: it knows this one experiment, and stops if the definition names a function
it was not written for.

    blender/_work/venv/Scripts/python.exe -I graph/export_experiment.py            checks, then the bundle
    blender/_work/venv/Scripts/python.exe -I graph/export_experiment.py --check    fail if the bundle on disk differs

Nothing here is a checked connection, and nothing here touches the sheet.
"""
import gzip
import json
import math
import os
import re
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import build_graph  # noqa: E402
import catalogue  # noqa: E402

EXPERIMENTS = os.path.join(HERE, "data", "experiments.json")
WANTED = "x:magnetic-globe"
# The function each step was written for. A definition naming anything else is refused.
WRITTEN_FOR = {
    "bearing": "calculate_azimuth", "bearing+C001.B": "look_bearing", "bearing+C065.B": "azimuth",
    "distance": "haversine", "arc": "km2deg", "arc+C023.B": "haversine",
    "field": "get_magnetic_field_vector_from_inc", "field+C010.A": "dircos",
    "push": "get_lorentzforce_vector", "words": "degreesToCompass", "needle": "geographic_angle_to_xy",
    "place": "spherical_to_cartesian", "place+C009.B": "spherical2cartesian",
}
RADIUS_DRAWN = 4.0


class Refused(Exception):
    pass


def sig(value, figures=6):
    value = float(value)
    if value == 0 or not math.isfinite(value):
        return value
    return round(value, figures - 1 - int(math.floor(math.log10(abs(value)))))


def turn_gap(a, b):
    """The difference between two bearings in degrees, the short way round."""
    return np.abs((np.asarray(a, dtype=float) - np.asarray(b, dtype=float) + 180.0) % 360.0 - 180.0)


def dip_rule(arc_degrees):
    """A bar magnet's dip below level, in degrees, at a given angle from its pole.
    Textbook rule: tan(dip) = 2 tan(magnetic latitude), and magnetic latitude = 90 - that angle."""
    a = np.radians(arc_degrees)
    return np.degrees(np.arctan2(2.0 * np.cos(a), np.sin(a)))


def apart(a, b):
    """The angle in degrees between arrows, row by row. NaN where either has no length to speak of."""
    a, b = np.atleast_2d(a), np.atleast_2d(b)
    la, lb = np.linalg.norm(a, axis=1), np.linalg.norm(b, axis=1)
    safe = (la > 1e-6) & (lb > 1e-6)
    cosine = np.sum(a * b, axis=1) / np.where(safe, la * lb, 1.0)
    return np.where(safe, np.degrees(np.arccos(np.clip(cosine, -1.0, 1.0))), np.nan)


class Model:
    """The experiment's functions, loaded from their vetted copies, and its settings."""

    def __init__(self):
        with open(EXPERIMENTS, encoding="utf-8") as fh:
            self.definition = next(x for x in json.load(fh)["experiments"] if x["id"] == WANTED)
        self.graph = build_graph.everything()
        self.by_name = {v["named_as"]: k for k, v in self.graph["curated"]["functions"].items()}
        self.nodes = {n["id"]: n for n in self.graph["nodes"]}
        self.f, self.node = {}, {}
        for step in self.definition["steps"]:
            if "runs" in step:
                self.take(step["id"], step["runs"])
            for extra in step.get("also_run", []):
                self.take("%s+%s" % (step["id"], extra["runs"]), extra["runs"])
        missing = sorted(set(WRITTEN_FOR) - set(self.f))
        if missing:
            raise Refused("the definition no longer has: " + ", ".join(missing))
        settings = self.definition["settings"]
        self.pole = (self.setting(settings["pole_latitude"]), self.setting(settings["pole_longitude"]))
        self.tilt = float(settings["shower_tilt"]["value"])
        self.step = float(settings["grid_step"]["value"])
        self.depth = float(settings["depth"]["value"])
        names = [self.f["words"](22.5 * n) for n in range(16)]
        if len(set(names)) != 16:
            raise Refused("degreesToCompass did not give sixteen different names")
        self.names = names

    def node_of(self, ref):
        """The graph's function node for a name like C001.A."""
        record, side = ref.split(".")
        edge = next((e for e in self.graph["edges"] if e["id"] == record), None)
        if edge is None or side not in ("A", "B"):
            raise Refused("%s is not a function on the sheet" % ref)
        return self.nodes[edge["source" if side == "A" else "target"]]

    def take(self, key, ref):
        node = self.node_of(ref)
        if key not in WRITTEN_FOR:
            raise Refused("this script has no sum for the step '%s'" % key)
        if node["label"] != WRITTEN_FOR[key]:
            raise Refused("step '%s' was written for %s, but %s is %s" % (key, WRITTEN_FOR[key], ref, node["label"]))
        self.f[key] = catalogue.load(node)
        self.node[key] = node

    def beside(self, ref, name):
        """A constant or helper that sits in the same vetted file as a function, by name."""
        node = self.node_of(ref)
        return getattr(sys.modules[catalogue.load(node).__module__], name)

    def setting(self, entry):
        return float(entry["value"]) if "value" in entry else float(self.beside(entry["of"], entry["read"]))

    def run(self, lat, lon, case="converted"):
        """Every step, at the places given (two lists of the same length, in degrees)."""
        f = self.f
        lat, lon = np.asarray(lat, dtype=float), np.asarray(lon, dtype=float)
        pole_lat, pole_lon = np.full(lat.shape, self.pole[0]), np.full(lat.shape, self.pole[1])
        if case == "swapped":       # C065: latitude first, into a function that wants longitude first
            bearing = np.asarray(f["bearing+C065.B"](lat, lon, pole_lat, pole_lon), dtype=float)
        else:
            bearing = np.asarray(f["bearing"](lat, lon, self.pole[0], self.pole[1]), dtype=float)
        arc = f["arc"](f["distance"](lat, lon, self.pole[0], self.pole[1]))
        dip = dip_rule(arc)
        # C010: this function counts a dip upwards, so the sign is turned over on the way in.
        inclination = np.radians(dip) if case == "dip_sign" else -np.radians(dip)
        field = np.asarray(f["field"](inclination, np.radians(bearing)), dtype=float)
        tilt = np.full(lat.shape, math.radians(self.tilt))
        # C003: a compass bearing must be turned into radians anticlockwise from east first.
        azimuth = bearing if case == "raw" else np.radians(90.0 - bearing)
        force = np.asarray(f["push"](tilt, azimuth, field), dtype=float)
        return {"bearing": bearing, "arc": arc, "dip": dip, "field": field, "force": force, "push": np.linalg.norm(force, axis=1)}

    def words(self, bearing):
        index = {name: n for n, name in enumerate(self.names)}
        return np.array([index[self.f["words"](float(b))] for b in bearing], dtype=float)


def checks(m, lat, lon, base, log=print):
    rows = []

    def row(what, got, want, tolerance):
        ok = abs(got - want) <= tolerance
        # A gap that should be nothing is rounding dust, different on every machine: it is written to nine places.
        rows.append({"check": what, "got": sig(got, 7) if want else round(got, 9), "expected": sig(want, 7), "tolerance": tolerance, "ok": bool(ok)})
        log("%-4s %-86s got %-12.6g expected %-10.6g (within %g)" % ("ok" if ok else "FAIL", what, got, want, tolerance))

    f = m.f
    # 1. The sheet's own number for C001.
    row("calculate_azimuth, 52N 5E to the pole, against the sheet's 344.9486 (degrees)",
        float(f["bearing"](52.0, 5.0, m.pole[0], m.pole[1])), 344.9486, 5e-5)
    # 2. Three repositories' bearing functions, at every place.
    north = lat >= 0
    planner = np.array([f["bearing+C001.B"](float(a), float(b)) for a, b in zip(lat, lon)])
    row("aurora planner against earthquake notebook, northern half: largest gap (degrees)",
        float(np.max(turn_gap(planner, base["bearing"])[north])), 0.0, 1e-9)
    row("the same in the southern half, where the planner aims at the other pole: gap from half a turn",
        float(np.max(np.abs(turn_gap(planner, base["bearing"])[~north] - 180.0))), 0.0, 1e-9)
    course = f["bearing+C065.B"](lon, lat, np.full(lat.shape, m.pole[1]), np.full(lat.shape, m.pole[0]))
    row("seismology course (longitude first) against earthquake notebook: largest gap (degrees)",
        float(np.max(turn_gap(course, base["bearing"]))), 0.0, 1e-9)
    # 3. Two routes to the distance as an angle.
    direct = np.array([f["arc+C023.B"](float(a), float(b), m.pole[0], m.pole[1]) for a, b in zip(lat, lon)])
    row("kilometres then km2deg, against the network tool's direct angle: largest gap (degrees of arc)",
        float(np.max(np.abs(direct - base["arc"]))), 0.0, 1e-9)
    # 4. The line written here.
    row("bar-magnet rule a quarter of the way round from the pole: dip (degrees)", float(dip_rule(90.0)), 0.0, 1e-12)
    row("bar-magnet rule at the pole: dip (degrees)", float(dip_rule(0.0)), 90.0, 1e-12)
    row("bar-magnet rule at magnetic latitude 45: dip, against atan(2) (degrees)", float(dip_rule(45.0)), math.degrees(math.atan(2.0)), 1e-12)
    # 5. Two repositories' field arrows, once north-east-down is turned into east-north-up.
    library = np.array(f["field+C010.A"](base["dip"], base["bearing"])).T
    row("geophysics library against cosmic-ray toolkit, field arrow: largest gap in any part",
        float(np.max(np.abs(base["field"] - np.column_stack([library[:, 1], library[:, 0], -library[:, 2]])))), 0.0, 1e-12)
    row("length of the field arrow: furthest from 1", float(np.max(np.abs(np.linalg.norm(base["field"], axis=1) - 1.0))), 0.0, 1e-12)
    # 6. The push, against the answer geometry gives when shower and field lie in one upright plane.
    row("push against sin(tilt + dip) worked out by hand: largest gap",
        float(np.max(np.abs(base["push"] - np.abs(np.sin(np.radians(m.tilt + base["dip"])))))), 0.0, 1e-12)
    # 7. C045: the bearing as an east step and a north step lines up with the level part of the field arrow.
    steps = np.array([f["needle"](float(b)) for b in base["bearing"]])
    level = base["field"][:, :2] / np.maximum(np.linalg.norm(base["field"][:, :2], axis=1, keepdims=True), 1e-300)
    flat = np.linalg.norm(base["field"][:, :2], axis=1) > 1e-6
    row("voyage simulator's east and north steps against the level part of the field arrow: largest gap",
        float(np.max(np.abs(steps - level)[flat])), 0.0, 1e-9)
    # 8. C009: two repositories place a point in space the same way, 6371 km from the centre.
    course_xyz = np.asarray(f["place"](lon, lat, np.full(lat.shape, m.depth)), dtype=float)
    package_xyz = np.column_stack(f["place+C009.B"](lon, lat, m.depth))
    row("seismology course against research package, place in space: largest gap (km)", float(np.max(np.abs(course_xyz - package_xyz))), 0.0, 1e-8)
    row("distance of those places from the centre: furthest from 6371 (km)", float(np.max(np.abs(np.linalg.norm(course_xyz, axis=1) - 6371.0))), 0.0, 1e-8)
    return rows, course_xyz


def bilinear(grid, lat, lon, lows, highs, wraps=0.0):
    """A reading between samples, done the way the viewer does it (bundle.gd, sample)."""
    grid = grid.astype(np.float64)
    n = grid.shape
    p = [min(max((v - lo) / (hi - lo), 0.0), 1.0) * (c - 1) for v, lo, hi, c in zip((lat, lon), lows, highs, n)]
    i, j = min(int(p[0]), n[0] - 2), min(int(p[1]), n[1] - 2)
    t0, t1 = p[0] - i, p[1] - j
    corner = [grid[i, j], grid[i, j + 1], grid[i + 1, j], grid[i + 1, j + 1]]
    if any(math.isnan(c) for c in corner):
        return float(grid[int(math.floor(p[0] + 0.5)), int(math.floor(p[1] + 0.5))])
    if wraps:
        corner = [c - wraps * math.floor((c - corner[0]) / wraps + 0.5) for c in corner]
    value = (1 - t0) * (1 - t1) * corner[0] + (1 - t0) * t1 * corner[1] + t0 * (1 - t1) * corner[2] + t0 * t1 * corner[3]
    return float(value % wraps) if wraps else float(value)


def licence_of(node):
    with open(os.path.join(ROOT, *node["berry"].split("/")), encoding="utf-8") as fh:
        found = re.search(r"licence \(as GitHub reports it\): (\S+)", fh.read(2000))
    return found.group(1) if found else "see blender/licenses"


def build(m, log=print):
    """Returns (bundle, {file name: float32 grid}, whether every check passed)."""
    definition = m.definition
    lats = np.arange(-90.0, 90.0 + 1e-9, m.step)
    lons = np.arange(-180.0, 180.0 + 1e-9, m.step)
    grid_lat, grid_lon = np.meshgrid(lats, lons, indexing="ij")
    lat, lon = grid_lat.ravel(), grid_lon.ravel()
    shape = grid_lat.shape
    base = m.run(lat, lon)
    check_rows, xyz = checks(m, lat, lon, base, log)
    weight = np.cos(np.radians(grid_lat))
    weight[:, -1] = 0.0                      # the last column is the first one again
    weight = (weight / weight.sum()).ravel()

    def share(mask):
        return 100.0 * float(np.sum(weight[np.asarray(mask)]))

    # ---- the five sites whose measured field is in the cosmic-ray toolkit's own file ----
    table = m.beside(definition["sites"]["of"], definition["sites"]["read"])
    sites = []
    for place in definition["sites"]["places"]:
        measured = np.asarray(table(place["id"]), dtype=float)           # east, north, up, in gauss
        toy = m.run([place["latitude"]], [place["longitude"]])
        at_pole = abs(place["latitude"]) >= 89.999
        entry = {"id": place["id"], "label": place["label"], "short": place["short"], "latitude": place["latitude"], "longitude": place["longitude"],
                 "dip_toy": sig(toy["dip"][0], 4), "dip_measured": sig(math.degrees(math.atan2(-measured[2], math.hypot(measured[0], measured[1]))), 4),
                 "strength_measured_gauss": sig(np.linalg.norm(measured), 4)}
        if not at_pole:
            real_push = m.f["push"](math.radians(m.tilt), math.radians(90.0 - toy["bearing"][0]), measured)
            entry.update({"needle_toy": sig(toy["bearing"][0], 4), "needle_measured": sig(math.degrees(math.atan2(measured[0], measured[1])) % 360.0, 4),
                          "field_apart": sig(apart(toy["field"], measured)[0], 3),
                          "push_toy": sig(toy["push"][0], 3), "push_measured": sig(np.linalg.norm(real_push), 3)})
        if "note" in place:
            entry["note"] = place["note"]
        sites.append(entry)

    # ---- the four cases ----
    grids, cases, probes = {}, [], []
    seen = {}

    def keep(case, field, values):
        data = np.ascontiguousarray(np.asarray(values, dtype=np.float32).reshape(shape))
        key = data.tobytes()
        if key not in seen:
            seen[key] = "%s_%s.f32.gz" % (case, field)
            grids[seen[key]] = data
        return seen[key]

    lows, highs = (lats[0], lons[0]), (lats[-1], lons[-1])
    spots = [(52.91, 6.87), (-35.21, -69.32), (35.69, 51.39), (-33.87, 151.21), (10.3, -120.7), (64.15, -21.94)]
    words_for = {}
    for case in definition["cases"]:
        key = case["id"]
        run = base if key == "converted" else m.run(lat, lon, key)
        token = run["bearing"].tobytes()
        if token not in words_for:
            words_for[token] = m.words(run["bearing"])
        off = apart(run["force"], base["force"])
        if key == "converted":
            off = np.zeros(lat.shape)
        values = {"bearing": run["bearing"], "dip": run["dip"], "push": run["push"], "off": off, "words": words_for[token],
                  "field_north": run["field"][:, 1], "field_east": run["field"][:, 0], "field_up": run["field"][:, 2]}
        files = {name: keep(key, name, v) for name, v in values.items()}
        for spot in spots:
            probes.append({"case": key, "point": [spot[0], spot[1], 0.0],
                           "values": {"bearing": sig(bilinear(grids[files["bearing"]], spot[0], spot[1], lows, highs, 360.0), 6),
                                      "dip": sig(bilinear(grids[files["dip"]], spot[0], spot[1], lows, highs), 6),
                                      "push": sig(bilinear(grids[files["push"]], spot[0], spot[1], lows, highs), 6)}})
        rows = []
        if key == "converted":
            for check, label, unit in ((3, "Three bearing functions agree within", "°"),
                                       (4, "Two distance routes agree within", "° of arc"),
                                       (8, "Two field-arrow functions agree within", "of its length")):
                rows.append({"label": label, "value": max(check_rows[check]["got"], 1e-9), "unit": unit, "kind": "real",
                             "made_by": "catalogue functions run unmodified, compared here"})
            worst = max(sites, key=lambda s: s.get("field_apart", 0.0))
            rows.append({"label": "Furthest from a measured field (%s)" % worst["short"], "value": worst["field_apart"], "unit": "°",
                         "kind": "model", "made_by": "compared here with the readings in the cosmic-ray toolkit's own file"})
            rows.append({"label": "Push under 0.1 on", "value": sig(share(base["push"] < 0.1), 3), "unit": "% of globe",
                         "kind": "model", "made_by": "counted here, by area"})
        else:
            change = np.abs(run["push"] - base["push"])
            rows.append({"label": "Push wrong by over 0.1 on", "value": sig(share(change > 0.1), 3), "unit": "% of globe",
                         "kind": "model", "made_by": "counted here, by area"})
            rows.append({"label": "Largest push error", "value": sig(round(float(change.max()), 9), 3), "unit": "",
                         "kind": "model", "made_by": "compared here"})
            turned = np.nan_to_num(off, nan=0.0)
            rows.append({"label": "Push direction over 10° off on", "value": sig(share(turned > 10.0), 3), "unit": "% of globe",
                         "kind": "model", "made_by": "counted here, by area"})
            rows.append({"label": "Needle over 10° off on", "value": sig(share(turn_gap(run["bearing"], base["bearing"]) > 10.0), 3), "unit": "% of globe",
                         "kind": "model", "made_by": "counted here, by area"})
        entry = {"id": key, "label": case["label"], "short": case["short"], "note": case["note"], "summary": rows, "files": files}
        if "record" in case:
            entry["record"] = case["record"]
        cases.append(entry)
        log("%-10s push strength wrong by more than a tenth over %5.1f%% of the globe" % (key, share(np.abs(run["push"] - base["push"]) > 0.1)))

    picked = np.linspace(0, lat.size - 1, 9).astype(int)[1:-1]
    step_of = {s["id"]: s for s in definition["steps"]}
    used = []
    for key, node in m.node.items():
        if not any(u["repo"] == node["repository"] for u in used):
            used.append({"repo": node["repository"], "licence": licence_of(node), "used": []})
        entry = next(u for u in used if u["repo"] == node["repository"])
        if node["label"] not in entry["used"]:
            entry["used"].append(node["label"])
    for entry in used:
        entry["used"] = ", ".join(entry["used"]) + " run unmodified"

    def frac(place, axis):
        return (place - (lats[0], lons[0])[axis]) / ((lats[-1], lons[-1])[axis] - (lats[0], lons[0])[axis])

    lofar, auger = definition["sites"]["places"][0], definition["sites"]["places"][1]
    here = (frac(lofar["latitude"], 0), frac(lofar["longitude"], 1))
    there = (frac(auger["latitude"], 0), frac(auger["longitude"], 1))
    bundle = {
        "format": "fieldlab-bundle-1",
        "experiment": definition["id"],
        "made_from": {
            "experiments_sha256": build_graph.digest(EXPERIMENTS),
            "concepts_sha256": m.graph["curated"]["sources"]["concepts"]["sha256"],
            "connections_sha256": m.graph["sources"]["connections"]["sha256"],
        },
        "title": definition["title"],
        "blurb": "A toy Earth with a bar magnet inside, worked out with functions from nine repositories. One right way to join them, and three mistakes the sheet records.",
        "shape": {"kind": "globe", "drawn_radius": RADIUS_DRAWN},
        "axes": [
            {"name": "latitude", "unit": "° north", "min": float(lats[0]), "max": float(lats[-1]), "count": int(lats.size), "display": RADIUS_DRAWN},
            {"name": "longitude", "unit": "° east", "min": float(lons[0]), "max": float(lons[-1]), "count": int(lons.size), "display": RADIUS_DRAWN},
            {"name": "height", "unit": "", "min": 0.0, "max": 1.0, "count": 1, "display": 1.0},
        ],
        "outside": "empty part",
        "fields": [
            {"id": "bearing", "label": "Needle bearing", "unit": "°", "scale": "linear", "range": [0.0, 360.0], "ramp": "wheel", "wraps": 360.0,
             "made_by": "aradfarahani/Seismology calculate_azimuth, run unmodified: the bearing from each place to the magnetic pole",
             "evidence": "the aurora planner's and a seismology course's bearing functions agree with it to rounding", "kind": "real"},
            {"id": "dip", "label": "Dip below level", "unit": "°", "scale": "linear", "range": [-90.0, 90.0], "ramp": "green",
             "made_by": "the bar-magnet rule, one line written here, on a distance from two catalogue functions",
             "evidence": "textbook rule; within 2 to 13 degrees of the five measured sites", "kind": "model"},
            {"id": "push", "label": "Sideways push, 0 to 1", "unit": "", "scale": "linear", "range": [0.0, 1.0], "ramp": "heat",
             "made_by": "nu-radio/radiotools get_lorentzforce_vector, run unmodified, on a shower from the pole's direction %g° from overhead" % m.tilt,
             "evidence": "matches the answer geometry gives by hand, to rounding", "kind": "real"},
            {"id": "off", "label": "Push points off by", "unit": "°", "scale": "linear", "range": [0.0, 180.0], "ramp": "heat",
             "made_by": "the angle between this case's push and the properly converted one, worked out here",
             "evidence": "zero by definition in the properly converted case", "kind": "model"},
            {"id": "words", "label": "Bearing in words", "unit": "", "scale": "linear", "range": [0.0, 16.0], "ramp": "wheel", "names": m.names,
             "made_by": "muhammadfahas/lautscan degreesToCompass, run unmodified on the bearing",
             "evidence": "the sheet's record C044", "kind": "real"},
        ],
        "vector": {"label": "Field direction", "unit": "", "components": ["field_north", "field_east", "field_up"]},
        "cases": cases,
        "start_case": "converted",
        "marks": [{"label": "Magnetic pole", "at": [m.pole[0], m.pole[1], 0.0]}]
                 + [{"label": s["short"], "at": [s["latitude"], s["longitude"], 0.0]} for s in sites if abs(s["latitude"]) < 89.999],
        "sites": sites,
        "table": {
            "title": "This toy against the real field at five sites",
            "columns": ["", "Needle", "real", "Dip", "real", "Off by"],
            "rows": [[s["short"]]
                     + (["%.1f°" % s["needle_toy"], "%.1f°" % s["needle_measured"]] if "needle_toy" in s else ["—", "—"])
                     + ["%.1f°" % s["dip_toy"], "%.1f°" % s["dip_measured"], "%.1f°" % s["field_apart"] if "field_apart" in s else "—"]
                     for s in sites],
            "note": "Real: the measured field written into the cosmic-ray toolkit's own file. Off by: the angle between the two whole arrows. The sites' positions were typed in here.",
        },
        "assumed": definition["assumed"] + [definition["sites"]["about"]],
        "left_out": definition["left_out"],
        "sources": used,
        "probe_checks": probes,
        "model_checks": check_rows,
        "globe_checks": [{"at": [float(lat[n]), float(lon[n])], "xyz_km": [sig(v, 9) for v in xyz[n]]} for n in picked],
        "compare_title": "The same place in each case",
        "inside_checks": [{"point": [0.0, 0.0, 0.0], "inside": True}, {"point": [52.91, 6.87, 0.0], "inside": True}],
        "view": [here[0], here[1], 0.0, math.radians(-20.0), math.radians(38.0), 18.5],
        "shots": [["converted", 0, here[0], here[1], 0.0, math.radians(-25.0), math.radians(42.0)],
                  ["converted", 2, there[0], there[1], 0.0, math.radians(-62.0), math.radians(-12.0)],
                  ["raw", 2, there[0], there[1], 0.0, math.radians(-62.0), math.radians(-12.0)],
                  ["dip_sign", 2, there[0], there[1], 0.0, math.radians(-62.0), math.radians(-12.0)],
                  ["swapped", 0, here[0], here[1], 0.0, math.radians(-25.0), math.radians(42.0)],
                  ["converted", 1, here[0], here[1], 0.0, math.radians(-25.0), math.radians(42.0)]],
    }
    for entry in bundle["view"], *bundle["shots"]:
        for n, value in enumerate(entry):
            if isinstance(value, float):
                entry[n] = sig(value, 6)
    return bundle, grids, all(r["ok"] for r in check_rows)


def text_of(bundle):
    return json.dumps(bundle, separators=(",", ":")) + "\n"


def same(a, b):
    """Two bundles say the same, allowing numbers a millionth of slack (the last figure differs by machine)."""
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(same(a[k], b[k]) for k in a)
    if isinstance(a, list) and isinstance(b, list):
        return len(a) == len(b) and all(same(x, y) for x, y in zip(a, b))
    if isinstance(a, (int, float)) and isinstance(b, (int, float)) and not isinstance(a, bool) and not isinstance(b, bool):
        return abs(a - b) <= 1e-6 * max(1.0, abs(a), abs(b))
    return a == b


def main(arguments):
    np.seterr(all="raise", under="ignore")
    try:
        m = Model()
        out = os.path.join(ROOT, *m.definition["bundle"].split("/"))
        bundle, grids, good = build(m)
    except Refused as problem:
        print("Cannot export the experiment: %s" % problem)
        return 1
    finally:
        catalogue.close()
    if not good:
        print("A check failed; nothing written.")
        return 1
    text = text_of(bundle)
    if "--check" in arguments:
        stale = []
        path = os.path.join(out, "bundle.json")
        if not os.path.exists(path):
            stale.append("bundle.json")
        else:
            with open(path, encoding="utf-8") as fh:
                if not same(json.load(fh), json.loads(text)):
                    stale.append("bundle.json")
        for name, grid in grids.items():
            try:
                with open(os.path.join(out, name), "rb") as fh:
                    on_disk = np.frombuffer(gzip.decompress(fh.read()), dtype=np.float32).reshape(grid.shape)
            except (OSError, ValueError):
                stale.append(name)
                continue
            if not np.allclose(on_disk, grid, rtol=0.0, atol=1e-3, equal_nan=True):
                stale.append(name)
        print("up to date" if not stale else "out of date: " + ", ".join(stale))
        return 1 if stale else 0
    os.makedirs(out, exist_ok=True)
    for name in os.listdir(out):
        if name.endswith(".f32.gz") and name not in grids:
            os.remove(os.path.join(out, name))
    for name, grid in grids.items():
        with open(os.path.join(out, name), "wb") as fh:
            fh.write(gzip.compress(grid.tobytes(), compresslevel=9, mtime=0))
    with open(os.path.join(out, "bundle.json"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)
    print("bundle written to %s (%d grids)" % (os.path.relpath(out, ROOT).replace(os.sep, "/"), len(grids)))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
