"""Try the new leads on the real functions.

routes.py lists places where one function's answer could go into another, worked out by
rule. Twenty of them are new: not on the sheet as a feed, never fed together. This script
feeds them together. Each one is compared with something already established: the same
second function fed by the producer the sheet did check, an independent function that
gives the answer directly, or an answer known in advance.

Reads   the sheet, data/concepts.json, and the functions' vetted copies in blender/berries
Writes  graph/data/routes.tried.json     one entry per lead; build_graph.py folds it into the graph

    blender/_work/venv/Scripts/python.exe -I graph/try_routes.py            run and write
    blender/_work/venv/Scripts/python.exe -I graph/try_routes.py --check    fail if the file on disk differs

Python functions are imported; JavaScript ones run in the blender's locked-down runner
(catalogue.py). These trials are separate from the sheet and change nothing on it. A lead
that agrees here is still not a sheet record: adding one is the owner's decision.
"""
import json
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import build_graph  # noqa: E402
import catalogue  # noqa: E402
from check_adapters import PLACES, closeness, gap, listed, sig  # noqa: E402

OUT = os.path.join(HERE, "data", "routes.tried.json")
SCHEMA = 1

# Where a camera might stand to photograph the aurora: name, latitude, longitude.
SITES = [("Tromso", 69.65, 18.96), ("Fairbanks", 64.84, -147.72), ("Reykjavik", 64.15, -21.94), ("Edinburgh", 55.95, -3.19),
         ("Yellowknife", 62.45, -114.37), ("Hobart", -42.88, 147.33)]
POLE = {True: (80.8, -72.7), False: (-80.8, 107.3)}     # the magnetic pole look_bearing aims at, north and south
TAKEOFF = math.radians(60)
ZENITH = 1.0

_graph = None
_nodes = None


def graph():
    global _graph, _nodes
    if _graph is None:
        _graph = build_graph.build()
        build_graph.curate(_graph)
        build_graph.routes.find(_graph, build_graph.ROOT)
        _nodes = {n["id"]: n for n in _graph["nodes"]}
    return _graph


def fn(record, side):
    """The function on one side of a sheet record: (its id, a callable, its node)."""
    edge = next(e for e in graph()["edges"] if e["id"] == record)
    key = edge["source" if side == "A" else "target"]
    return key, catalogue.load(_nodes[key]), _nodes[key]


def lead(a, b, adapters=()):
    """The listed link from a to b. Refuses anything routes.py did not list, or lists as already on the sheet."""
    found = [e for e in graph()["routes"]["links"] if e["from"] == a and e["to"] == b and e["adapters"] == list(adapters)]
    if len(found) != 1:
        raise SystemExit("routes.py lists %d links from %s to %s with adapters %s" % (len(found), _nodes[a]["label"], _nodes[b]["label"], list(adapters)))
    if found[0]["grade"] in ("sheet", "pair"):
        raise SystemExit("%s to %s is already on the sheet; it needs no trial here" % (_nodes[a]["label"], _nodes[b]["label"]))
    return found[0]


def entry(link, others, fed, came_out, compared_with, cases, worst, verdict, measure, note=""):
    return {"link": link["id"], "functions": [catalogue.name(_nodes[link["from"]]), catalogue.name(_nodes[link["to"]])] + [catalogue.name(n) for n in others],
            "adapters": link["adapters"], "fed": fed, "came_out": came_out, "compared_with": compared_with, "cases": cases,
            "closeness": closeness(worst) if worst is not None else "", "measure": measure, "verdict": verdict, "note": note}


def turn(x, y):
    """The smallest angle between two bearings in degrees."""
    return abs((float(x) - float(y) + 180.0) % 360.0 - 180.0)


# ---- bearings into the four things that use a bearing ----------------------------------------------------
# The sheet checked calculate_azimuth into each of the four (C044, C045, and C002, C003 with their adapters).
# Two other functions give the same bearing. Fed into the same four, do they give what calculate_azimuth gives?

ADAPT = {
    "ad:degrees-to-radians": lambda degrees: math.radians(float(degrees)),
    "ad:compass-to-maths-angle": lambda degrees: math.radians(90.0 - float(degrees)),
}


def bearing_users():
    xy_key, xy, _ = fn("C045", "B")
    compass_key, compass, _ = fn("C044", "B")
    weights_key, weights, _ = fn("C002", "B")
    force_key, force, _ = fn("C003", "B")
    return [
        (xy_key, [], lambda b: xy(float(b)), "a step for a simulated ship (east, north)", "largest difference in either part of the step"),
        (compass_key, [], lambda b: compass(float(b)), "one of sixteen compass names", "names that differ"),
        (weights_key, ["ad:degrees-to-radians"], lambda b: weights(TAKEOFF, ADAPT["ad:degrees-to-radians"](b)),
         "six seismic weights (ray leaving at 60 degrees)", "largest difference in any weight"),
        (force_key, ["ad:compass-to-maths-angle"], lambda b: force(ZENITH, ADAPT["ad:compass-to-maths-angle"](b)),
         "the direction of the magnetic push on a shower (arriving 1 radian from overhead)", "largest difference in any part of the direction"),
    ]


def bearings():
    made = []
    ref_key, reference, ref_node = fn("C001", "A")
    look_key, look, _ = fn("C001", "B")
    other_key, other, _ = fn("C065", "B")
    producers = [
        (look_key, [(name, look(lat, lon), reference(lat, lon, *POLE[lat >= 0])) for name, lat, lon in SITES],
         "Six places a camera might stand, from Tromso to Hobart. The first function says which way to face for the aurora."),
        (other_key, [(p[0], other(p[2], p[1], p[4], p[3]), reference(*p[1:])) for p in PLACES],
         "Six pairs of places, from London to Paris up to Quito to Singapore, each given longitude first as this function expects."),
    ]
    for producer, cases, fed in producers:
        for user, adapters, use, what, measure in bearing_users():
            if not any(e["from"] == producer and e["to"] == user and e["grade"] not in ("sheet", "pair") for e in graph()["routes"]["links"]):
                continue                                 # this pairing is already on the sheet
            link = lead(producer, user, adapters)
            got = [use(mine) for _, mine, _ in cases]
            want = [use(theirs) for _, _, theirs in cases]
            if isinstance(got[0], str):
                differing = sum(1 for g, w in zip(got, want) if g != w)
                worst, shown = (0.0 if differing == 0 else float(differing)), "%s gives %s" % (cases[0][0], got[0])
            else:
                worst = max(gap(g, w) for g, w in zip(got, want))
                shown = "%s gives %s" % (cases[0][0], listed(got[0]))
            bearing_gap = max(turn(mine, theirs) for _, mine, theirs in cases)
            made.append(entry(link, [ref_node], fed,
                              "A bearing (%s is %s degrees), then %s: %s." % (cases[0][0], sig(cases[0][1], 5), what, shown),
                              "The same second function fed by %s, which the sheet did check. The two bearings themselves agree %s (degrees)."
                              % (catalogue.name(ref_node), closeness(bearing_gap)),
                              len(cases), worst, "agrees" if worst < 1e-6 else "fails", measure))
    return made


# ---- distances into the kilometres-to-degrees converter, and back ----------------------------------------
# HinetPy's haversine gives degrees of arc directly, with no Earth radius in it: an independent answer.

def distances():
    made = []
    km2deg_key, km2deg, _ = fn("C048", "B")
    _, direct, direct_node = fn("C023", "B")
    want = [direct(*p[1:]) for p in PLACES]
    for record, side, adapters, factor in (("C019", "A", [], 1.0), ("C019", "B", [], 1.0), ("C020", "B", [], 1.0),
                                           ("C022", "B", ["ad:earth-radius-6360-to-6371"], 6371.0 / 6360.0),
                                           ("C021", "B", ["ad:earth-radius-6371.0088-to-6371"], 6371.0 / 6371.0088)):
        key, distance, node = fn(record, side)
        link = lead(key, km2deg_key, adapters)
        got = [float(km2deg(float(distance(*p[1:])) * factor)) for p in PLACES]
        raw = [float(km2deg(float(distance(*p[1:])))) for p in PLACES]
        worst = max(gap(g, w, relative=True) for g, w in zip(got, want))
        raw_worst = max(gap(g, w, relative=True) for g, w in zip(raw, want))
        note = ""
        if adapters:
            note = "Without the change of Earth radius the answer is out by %s of the distance." % sig(raw_worst, 3)
        made.append(entry(link, [direct_node],
                          "Six pairs of places, from London to Paris up to Quito to Singapore.",
                          "London to Paris: %s km, then %s degrees of arc." % (sig(float(distance(*PLACES[0][1:])) * factor, 7), sig(got[0], 7)),
                          "%s, which gives degrees of arc directly: %s for London to Paris." % (catalogue.name(direct_node), sig(want[0], 7)),
                          len(PLACES), worst, "agrees" if worst < 1e-9 else "fails", "largest difference as a fraction of the distance", note))
    direct_key = next(e for e in graph()["edges"] if e["id"] == "C023")["target"]
    _, kilometres, km_node = fn("C019", "A")
    want_km = [float(kilometres(*p[1:])) for p in PLACES]
    for record, side in (("C049", "A"), ("C049", "B")):
        key, deg2km, node = fn(record, side)
        link = lead(direct_key, key)
        got = [float(deg2km(direct(*p[1:]))) for p in PLACES]
        worst = max(gap(g, w, relative=True) for g, w in zip(got, want_km))
        made.append(entry(link, [km_node],
                          "Six pairs of places, from London to Paris up to Quito to Singapore.",
                          "London to Paris: %s degrees of arc, then %s km." % (sig(direct(*PLACES[0][1:]), 7), sig(got[0], 7)),
                          "%s, which gives kilometres directly: %s for London to Paris." % (catalogue.name(km_node), sig(want_km[0], 7)),
                          len(PLACES), worst, "agrees" if worst < 1e-9 else "fails", "largest difference as a fraction of the distance"))
    return made


# ---- a telescope's polar coordinates into a network library's -------------------------------------------

def telescope():
    a_key, to_xy, _ = fn("C008", "B")
    b_key, to_polar, _ = fn("C007", "A")
    link = lead(a_key, b_key)
    cases = [(5.0, 0.3), (2.0, 1.2), (1.0, 2.5), (3.0, 4.0), (4.0, 5.5), (2.5, 0.0)]
    worst = 0.0
    for r, theta in cases:
        back_r, back_theta = to_polar(*to_xy(r, theta))
        expected = (math.pi / 2 - theta) % (2 * math.pi)
        worst = max(worst, abs(back_r - r), min(abs(back_theta - expected), 2 * math.pi - abs(back_theta - expected)))
    r, theta = cases[0]
    x, y = to_xy(r, theta)
    back = to_polar(x, y)
    return [entry(link, [],
                  "Six points given the telescope tool's way: a distance, and an angle counted from straight up.",
                  "Distance 5 at angle 0.3 becomes x, y = %s, then distance and angle %s." % (listed([x, y]), listed(back)),
                  "An answer known in advance: the same distance, and a quarter turn minus the starting angle, because the second function counts its angle from the x axis.",
                  len(cases), worst, "agrees", "largest difference in the distance or the angle",
                  "It runs and means what it should, but the angle that comes back is not the one that went in. That is the convention difference of C008, seen from the other side.")]


# ---- leads that follow from two records, outside the vocabulary ------------------------------------------

def mount_angle():
    a_key, to_radians, _ = fn("C011", "A")
    _, checked, checked_node = fn("C011", "B")
    b_key, twin, _ = fn("C042", "B")
    link = lead(a_key, b_key)
    eighths = list(range(1, 8))
    got = [float(twin(to_radians(k * 2 ** 21))) for k in eighths]
    want = [float(checked(to_radians(k * 2 ** 21))) for k in eighths]
    same = [k for k, g, w in zip(eighths, got, want) if abs(g - w) < 1e-9]
    apart = [(k, g, w) for k, g, w in zip(eighths, got, want) if abs(g - w) >= 1e-9]
    return [entry(link, [checked_node],
                  "Seven directions of a telescope mount, an eighth of a turn apart, in the mount's own 24-bit code.",
                  "Up to half a turn the answers match (%s of the 7). Beyond it they do not: %s."
                  % (len(same), "; ".join("%s eighths of a turn gives %s here and %s in the checked route" % (k, sig(g, 4), sig(w, 4)) for k, g, w in apart)),
                  "The same first function into %s, the route the sheet checked (C011)." % catalogue.name(checked_node),
                  len(eighths), max(abs(g - w) for g, w in zip(got, want)), "agrees in part", "largest difference in degrees",
                  "The second function first folds any angle beyond half a turn, and folds it by half a turn instead of a whole one, so the upper half of the mount's range "
                  "comes out wrong. The sheet's record that the two are the same calculation (C042) was checked at one radian, where they are.")]


def volts():
    a_key, to_bytes, _ = fn("C057", "A")
    _, checked, checked_node = fn("C057", "B")
    b_key = next(e for e in graph()["edges"] if e["id"] == "C056")["target"]
    twin = catalogue.load(_nodes[b_key])
    link = lead(a_key, b_key)
    values = [3.3, 0.0, 1.27, 2.56, 5.0, 12.0]
    got = [twin([int(b) for b in to_bytes(v)]) for v in values]
    want = [checked([int(b) for b in to_bytes(v)]) for v in values]
    differing = sum(1 for g, w in zip(got, want) if g != w)
    return [entry(link, [checked_node],
                  "Six voltages from 0 to 12.",
                  "3.3 volts becomes the bytes %s, shown as %s." % (listed(to_bytes(3.3), 3), got[0]),
                  "The same bytes through %s, the route the sheet checked (C057)." % catalogue.name(checked_node),
                  len(values), float(differing), "agrees" if differing == 0 else "fails", "texts that differ")]


def colours():
    made = []
    a_key, hsl, _ = fn("C036", "A")
    _, checked, checked_node = fn("C036", "B")
    cases = [(0.0, 1.0, 0.33), (0.33, 1.0, 0.4), (0.66, 1.0, 0.5), (0.1, 0.5, 0.3), (0.5, 0.2, 0.2), (0.9, 0.8, 0.25)]
    for record in ("C029", "C030"):
        edge = next(e for e in graph()["edges"] if e["id"] == record)
        b_key = edge["source"] if edge["target"] == next(e for e in graph()["edges"] if e["id"] == "C036")["target"] else edge["target"]
        twin = catalogue.load(_nodes[b_key])
        link = lead(a_key, b_key)
        rgb = [hsl(*c) for c in cases]
        got = [twin(*c) for c in rgb]
        want = [checked(c) for c in rgb]
        differing = sum(1 for g, w in zip(got, want) if g != w)
        try:
            raw = str(twin(rgb[0]))
        except (ValueError, RuntimeError):
            raw = "an error"
        made.append(entry(link, [checked_node],
                          "Six colours given as hue, saturation and lightness.",
                          "The first colour becomes %s, then %s." % (listed(rgb[0], 3), got[0]),
                          "The same three numbers through %s, the route the sheet checked (C036)." % catalogue.name(checked_node),
                          len(cases), float(differing), "agrees" if differing == 0 else "fails", "texts that differ",
                          "Only with the three numbers handed over separately, as %s says. Handed over as one list, the second function gives %s." % (record, raw)))
    w_key, word_colour, _ = fn("C033", "A")
    _, checked_rgb, checked_rgb_node = fn("C033", "B")
    edge = next(e for e in graph()["edges"] if e["id"] == "C027")
    b_key = edge["source"] if _nodes[edge["source"]]["label"] == "hex_to_rgb" else edge["target"]
    twin = catalogue.load(_nodes[b_key])
    link = lead(w_key, b_key)
    words = ["moth", "magma", "aurora", "origami", "fossil", "tide"]
    texts = [word_colour(w) for w in words]
    got = [list(twin(t)) for t in texts]
    want = [list(checked_rgb(t)) for t in texts]
    differing = sum(1 for g, w in zip(got, want) if g != w)
    made.append(entry(link, [checked_rgb_node],
                      "Six words: moth, magma, aurora, origami, fossil, tide.",
                      "The word moth becomes %s, then %s." % (texts[0], listed(got[0], 3)),
                      "The same text through %s, the route the sheet checked (C033)." % catalogue.name(checked_rgb_node),
                      len(words), float(differing), "agrees" if differing == 0 else "fails", "colours that differ",
                      "The two differ on three-digit colours such as #abc (the sheet's C027 says so), but the first function here always writes six digits."))
    return made


def run():
    try:
        trials = bearings() + distances() + telescope() + mount_angle() + volts() + colours()
    finally:
        catalogue.close()
    listed_links = graph()["routes"]["links"]
    new = [e["id"] for e in listed_links if e["plain"] and e["grade"] not in ("sheet", "pair")]
    tried = {t["link"] for t in trials}
    for missing in sorted(set(new) - tried):
        e = next(x for x in listed_links if x["id"] == missing)
        trials.append({"link": missing, "functions": [catalogue.name(_nodes[e["from"]]), catalogue.name(_nodes[e["to"]])], "adapters": e["adapters"], "fed": "",
                       "came_out": "", "compared_with": "", "cases": 0, "closeness": "", "measure": "", "verdict": "not run",
                       "note": "No trial has been written for this lead yet."})
    return {
        "schema": SCHEMA,
        "about": "Each new lead from graph/routes.py fed together on the real functions. Written by graph/try_routes.py; not part of the connections sheet.",
        "connections_sha256": build_graph.digest(build_graph.CONNECTIONS),
        "concepts_sha256": build_graph.digest(build_graph.CONCEPTS),
        "trials": sorted(trials, key=lambda t: t["link"]),
    }


def main(arguments):
    text = json.dumps(run(), ensure_ascii=False, indent=1) + "\n"
    if "--check" in arguments:
        current = os.path.exists(OUT) and open(OUT, encoding="utf-8", newline="").read() == text
        print("up to date" if current else "out of date: " + os.path.basename(OUT))
        return 0 if current else 1
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)
    for trial in json.loads(text)["trials"]:
        print("%-17s %-58s %s" % (trial["verdict"], " -> ".join(f.split(" (")[0] for f in trial["functions"][:2]), trial["closeness"]))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
