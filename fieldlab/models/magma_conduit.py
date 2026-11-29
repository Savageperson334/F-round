"""Magma rising through a cold pipe of rock: a small model built around two catalogue functions.

What is real and what is not
----------------------------
REAL, run unmodified from the blend (blender/berries):
  * calculate_viscosity   GeoBen93/Viscosity_of_magmatic_melts   how thick a melt is at a temperature
  * reynolds_pipe         patrickscottbest/balloonwars            smooth or turbulent flow in a pipe

REAL DATA, read from the same magma notebook (the notebook is not run: it needs pandas and draws plots):
  * the Aluto pantellerite rock analysis, and the constants that turn it into the
    three numbers calculate_viscosity asks for. That arithmetic is re-typed below.

ASSUMED by me, round textbook-order values, from no repository:
  * density, heat capacity and heat conduction of the melt; the pipe's size; how hot
    the melt enters; how hot the wall is; how hard the melt is pushed.

WRITTEN HERE: the flow and heat solver that joins them (numpy only).

How the solver works: the melt is split into nested sleeves, each carrying a fixed
share of the flow from bottom to top. Going up the pipe one short step at a time,
each sleeve loses heat to its neighbours and the outermost one to the wall; cooler
melt is thicker, so the sleeves near the wall slow down and swell and the ones in
the middle are squeezed and speed up. Because a sleeve keeps its melt, mass and
heat are both kept exactly.

Left out: heat made by friction, heat released as crystals form, gas bubbles, a
wall that warms up or melts back, heat creeping along the pipe, anything changing
in time. It is a toy for watching the pieces push on each other, not a forecast
for any volcano.

Run from the repository root with the blender's private Python (it has numpy):

    blender/_work/venv/Scripts/python.exe -I fieldlab/models/magma_conduit.py            build the bundle
    blender/_work/venv/Scripts/python.exe -I fieldlab/models/magma_conduit.py --check    the checks only
"""
import json
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, "blender"))
from berries.b0277_calculate_viscosity import calculate_viscosity  # noqa: E402
from berries.b3047_reynolds_pipe import reynolds_pipe  # noqa: E402

OUT = os.path.join(os.path.dirname(HERE), "bundles", "magma_conduit")

# ---- from the magma notebook (data, re-typed) ----------------------------------------------------------
MOLAR_MASS = [60.08, 79.88, 101.96, 159.96, 71.85, 70.94, 40.3, 56.08, 61.99, 283.886, 94.2, 53.99621, 18.02]
ALUTO_PANTELLERITE = [73.78, 0.24, 9.06, 5.5, 0, 0.25, 0.05, 0.2, 6.03, 0.01, 4.34, 0.38]   # weight percent
RIGID = 1e12   # Pa s. The notebook draws its viscosity axis up to here and calls it the glass transition.


def coefficients(weight_percent, water):
    """The notebook's arithmetic for a peralkaline melt: rock analysis + water -> A, B, C."""
    wt = list(weight_percent) + [water]
    total = sum(wt)
    moles = [w / total * 100 / m for w, m in zip(wt, MOLAR_MASS)]
    percent = [m / sum(moles) * 100 for m in moles]
    al2o3, na2o, k2o, h2o = percent[2], percent[8], percent[10], percent[12]
    if not na2o + k2o > al2o3:
        raise ValueError("not peralkaline: the notebook uses a longer formula for this rock, not copied here")
    return -4.55, 10528.64 - 4672.21 * math.log10(1 + h2o), 172.27 + 89.75 * math.log10(1 + h2o)


def viscosity(T, coef):
    """Pa s at T kelvin, through the repository's own function; past the glass transition it counts as rigid."""
    return np.minimum(calculate_viscosity(np.asarray(T, dtype=float), *coef), RIGID)


# ---- assumed values --------------------------------------------------------------------------------
DENSITY = 2400.0          # kg/m3
HEAT_CAPACITY = 1200.0    # J/(kg K)
CONDUCTIVITY = 1.5        # W/(m K)
KAPPA = CONDUCTIVITY / (DENSITY * HEAT_CAPACITY)   # m2/s
DAY = 86400.0


def sleeves(count, crowd=1.6):
    """Share of the flow carried by each sleeve, axis first. Thin sleeves crowd against the wall."""
    rho = 1 - (1 - np.arange(count + 1) / count) ** crowd
    inside = 2 * rho ** 2 - rho ** 4            # share of an even-viscosity flow inside radius rho
    return np.diff(inside)


def shape(share, mu, flux, radius):
    """Where the sleeves sit for the viscosity each one has now.

    Returns the pressure gradient (Pa/m), the sleeve edges (m, axis first) and the speed at each edge.
    Worked from the wall inwards for a gradient of 1; every area then scales the same way, which fixes the gradient.
    """
    n = len(share)
    area = np.zeros(n)          # each sleeve's cross-section over pi, for a gradient of 1
    speed = np.zeros(n + 1)     # at the edges, for a gradient of 1
    for j in range(n - 1, -1, -1):
        c, d, u = 1 / (8 * mu[j]), share[j] * flux / math.pi, speed[j + 1]
        area[j] = 2 * d / (u + math.sqrt(u * u + 4 * c * d))
        speed[j] = u + area[j] / (4 * mu[j])
    scale = radius ** 2 / area.sum()            # areas go as gradient ** -0.5, speeds as gradient ** 0.5
    edges = np.sqrt(np.concatenate([[0.0], np.cumsum(area * scale)]))
    edges[-1] = radius
    return 1 / scale ** 2, edges, speed / scale


def steps(length, count, growth=1.012):
    """Short steps near the inlet, where things change fastest."""
    d = growth ** np.arange(count)
    return d * length / d.sum()


def march(flux, coef, T_in, T_wall, radius, length, count=80, stations=500, constant_viscosity=None):
    """Follow the melt up the pipe at a fixed flux (m3/s). Returns what every station looks like."""
    share = sleeves(count)
    T = np.full(count, float(T_in))
    age = np.zeros(count)
    out = {"x": [0.0], "T": [], "edges": [], "speed": [], "gradient": [], "age": []}
    dxs = steps(length, stations)
    x = 0.0
    for i in range(stations + 1):
        mu = np.full(count, float(constant_viscosity)) if constant_viscosity else viscosity(T, coef)
        gradient, edges, speed = shape(share, mu, flux, radius)
        out["T"].append(T.copy())
        out["edges"].append(edges)
        out["speed"].append(speed)
        out["gradient"].append(gradient)
        out["age"].append(age.copy())
        if i == stations:
            break
        dx = dxs[i]
        mid = (edges[:-1] + edges[1:]) / 2
        # Heat a sleeve gains over this step = what crosses its inner and outer faces.
        between = 2 * math.pi * edges[1:-1] / (mid[1:] - mid[:-1]) * CONDUCTIVITY * dx
        wall = 2 * math.pi * radius / (radius - mid[-1]) * CONDUCTIVITY * dx
        carry = DENSITY * HEAT_CAPACITY * share * flux
        A = np.diag(carry)
        rhs = carry * T
        j = np.arange(count - 1)
        A[j, j] += between
        A[j + 1, j + 1] += between
        A[j, j + 1] -= between
        A[j + 1, j] -= between
        A[-1, -1] += wall
        rhs[-1] += wall * T_wall
        T = np.linalg.solve(A, rhs)
        age = age + dx * math.pi * (edges[1:] ** 2 - edges[:-1] ** 2) / (share * flux)
        x += dx
        out["x"].append(x)
    for key in out:
        out[key] = np.array(out[key])
    out.update(dx=dxs, share=share, flux=flux, radius=radius, length=length, T_in=T_in, T_wall=T_wall,
               pressure_drop=float((out["gradient"][:-1] * dxs).sum()),
               mean_T=(out["T"] * share).sum(axis=1))       # what a bucket held over the pipe at that height would catch
    return out


# ---- checks against answers known beforehand ----------------------------------------------------------

def nusselt(run):
    """How fast heat leaves once the flow has settled, as the dimensionless number textbooks tabulate."""
    theta = run["mean_T"] - run["T_wall"]
    i, j = len(theta) * 6 // 10, len(theta) * 8 // 10
    slope = math.log(theta[j] / theta[i]) / (run["x"][j] - run["x"][i])
    return -run["flux"] * slope / (math.pi * KAPPA)


def checks(log=print):
    rows = []

    def row(what, got, want, tolerance):
        ok = abs(got - want) <= tolerance * abs(want)
        rows.append({"check": what, "got": float(got), "expected": float(want), "tolerance": tolerance, "ok": bool(ok)})
        log("%-4s %-72s got %-13.6g expected %-13.6g (within %g%%)"
            % ("ok" if ok else "FAIL", what, got, want, tolerance * 100))

    # 1. The brief's own sum, through the balloon project's real function.
    row("balloonwars reynolds_pipe(2600, 1, 10, 80)", reynolds_pipe(2600, 1, 10, 80), 325.0, 1e-12)
    # 2. The magma function against the same formula typed out by hand.
    coef = coefficients(ALUTO_PANTELLERITE, 0.1)
    row("calculate_viscosity at 1173.15 K vs 10^(A+B/(T-C)) typed by hand",
        calculate_viscosity(1173.15, *coef), 10 ** (coef[0] + coef[1] / (1173.15 - coef[2])), 1e-12)
    # 3. An even-viscosity fluid in a pipe: the pressure needed is the Hagen-Poiseuille law, 8 mu Q / (pi R^4).
    gradient, edges, speed = shape(sleeves(80), np.full(80, 1000.0), 0.3, 2.0)
    row("pressure gradient, even viscosity, vs Hagen-Poiseuille law (Pa/m)", gradient, 8 * 1000.0 * 0.3 / (math.pi * 2.0 ** 4), 1e-9)
    row("speed on the axis vs twice the mean speed (m/s)", speed[0], 2 * 0.3 / (math.pi * 2.0 ** 2), 1e-9)
    # 4. Heat loss from settled even-viscosity flow in a pipe with a cold wall: textbook Nusselt number 3.657.
    run = march(1e-5, None, 1200.0, 800.0, 1.0, 12.0, constant_viscosity=1000.0)
    row("heat loss from settled pipe flow (Nusselt number) vs textbook 3.657", nusselt(run), 3.657, 0.01)
    # 5. Heat the melt gave up = heat that went into the wall. Real viscosity, a run that half freezes.
    case = march(0.5, coef, 1173.15, 773.15, 2.0, 3000.0)
    gave_up = DENSITY * HEAT_CAPACITY * case["flux"] * (case["mean_T"][0] - case["mean_T"][-1])
    mid = (case["edges"][:, -2] + case["edges"][:, -1]) / 2
    into_wall = (2 * math.pi * 2.0 * CONDUCTIVITY * (case["T"][1:, -1] - 773.15) / (2.0 - mid[:-1]) * case["dx"]).sum()
    row("heat into the wall vs heat the melt gave up (W)", into_wall, gave_up, 1e-9)
    # 6. Sleeves fill the pipe exactly at every height, top included.
    row("outer edge of the last sleeve at the top vs the pipe radius (m)", math.sqrt((np.diff(case["edges"][-1] ** 2)).sum()), 2.0, 1e-9)
    # 7. Finer steps and more sleeves change the answer little.
    fine = march(0.5, coef, 1173.15, 773.15, 2.0, 3000.0, count=160, stations=1000)
    row("pressure needed, 80 sleeves/500 steps vs 160/1000 (Pa)", case["pressure_drop"], fine["pressure_drop"], 0.02)
    row("temperature caught at the top, coarse vs fine (K)", case["mean_T"][-1], fine["mean_T"][-1], 0.002)
    return rows


# ---- the bundle: one case study, three ways it can go ---------------------------------------------------

RADIUS, LENGTH = 2.0, 3000.0          # m          assumed
T_IN, T_WALL = 1173.15, 773.15        # K          assumed (900 C in, wall held at 500 C)
WET, DRY = 2.0, 0.1                   # weight percent water; both are on the notebook's own list
LIGHTER = 300.0                       # kg/m3      assumed: how much lighter the melt is than the rock around it
DRIVE = LIGHTER * 9.81 * LENGTH       # Pa         the push that difference gives over the whole pipe
NX, NY, NR = 64, 33, 96


def sig(value, figures=6):
    value = float(value)
    if value == 0 or not math.isfinite(value):
        return value
    return round(value, figures - 1 - int(math.floor(math.log10(abs(value)))))


def crossings(coef, fluxes):
    """Every flux at which the pipe needs exactly the push on offer."""
    need = [march(float(q), coef, T_IN, T_WALL, RADIUS, LENGTH)["pressure_drop"] for q in fluxes]
    found = []
    for i in range(len(fluxes) - 1):
        if (need[i] - DRIVE) * (need[i + 1] - DRIVE) < 0:
            lo, hi, rising = math.log(fluxes[i]), math.log(fluxes[i + 1]), need[i + 1] > need[i]
            for _ in range(26):
                mid = (lo + hi) / 2
                over = march(math.exp(mid), coef, T_IN, T_WALL, RADIUS, LENGTH)["pressure_drop"] > DRIVE
                lo, hi = (lo, mid) if over == rising else (mid, hi)
            found.append(math.exp((lo + hi) / 2))
    return need, found


def along(run, rows):
    """Rows given at the solver's uneven stations, put onto NX evenly spaced heights."""
    xo = np.linspace(0, run["length"], NX)
    i = np.clip(np.searchsorted(run["x"], xo) - 1, 0, len(run["x"]) - 2)
    t = ((xo - run["x"][i]) / (run["x"][i + 1] - run["x"][i]))[:, None]
    return rows[i] * (1 - t) + rows[i + 1] * t


def volume(run, coef):
    """The sleeves turned into ordinary 3D grids: NX heights by NY by NY across. Rock outside the pipe is NaN."""
    r = np.linspace(0, run["radius"], NR)
    edges, mids = run["edges"], (run["edges"][:, :-1] + run["edges"][:, 1:]) / 2
    slope = np.gradient(edges, run["x"], axis=0)
    rows = {"temperature": [], "speed_along": [], "age": [], "radial": []}
    for i in range(len(run["x"])):
        rows["temperature"].append(np.interp(r, np.append(mids[i], run["radius"]), np.append(run["T"][i], run["T_wall"])))
        rows["speed_along"].append(np.interp(r, edges[i], run["speed"][i]))
        rows["age"].append(np.interp(r, mids[i], run["age"][i] / DAY))
        rows["radial"].append(np.interp(r, edges[i], run["speed"][i] * slope[i]))
    across = np.linspace(-run["radius"], run["radius"], NY)
    y, z = np.meshgrid(across, across, indexing="ij")
    rr = np.hypot(y, z)
    inside = rr <= run["radius"] * (1 + 1e-9)
    safe = np.where(rr > 0, rr, 1.0)
    out = {}
    for name, value in rows.items():
        even = along(run, np.array(value))
        out[name] = np.array([np.interp(rr, r, even[ix]) for ix in range(NX)])
    out["log_viscosity"] = np.log10(viscosity(out["temperature"], coef))
    out["velocity_y"] = out["radial"] * (y / safe)
    out["velocity_z"] = out["radial"] * (z / safe)
    del out["radial"]
    for name in out:
        out[name] = np.where(inside[None], out[name], np.nan).astype("<f4")
    return out


def paths(run):
    """Routes melt actually takes: the middle of nine sleeves, drawn at six angles, with the time at each point."""
    mids = along(run, (run["edges"][:, :-1] + run["edges"][:, 1:]) / 2)
    ages = along(run, run["age"]) / DAY
    xo = np.linspace(0, run["length"], NX)
    lines = []
    for j in (0, 12, 24, 36, 46, 56, 64, 71, 76):
        for k in range(6):
            a = 2 * math.pi * (k + j * 0.07) / 6
            lines.append([[sig(xo[i], 5), sig(mids[i, j] * math.cos(a), 5), sig(mids[i, j] * math.sin(a), 5), sig(ages[i, j], 5)]
                          for i in range(NX)])
    return lines


def trilinear(grid, axes, point):
    """A reading between grid samples; the viewer does the same sum, so the two can be compared."""
    index, weight = [], []
    for (low, high, count), value in zip(axes, point):
        f = min(max((value - low) / (high - low) * (count - 1), 0.0), count - 1.0)
        i = min(int(math.floor(f)), count - 2)
        index.append(i)
        weight.append(f - i)
    total = 0.0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w = (weight[0] if dx else 1 - weight[0]) * (weight[1] if dy else 1 - weight[1]) * (weight[2] if dz else 1 - weight[2])
                total += w * float(grid[index[0] + dx, index[1] + dy, index[2] + dz])
    return total


def summary(run, coef):
    mean_speed = run["flux"] / (math.pi * run["radius"] ** 2)
    top_T = float(run["mean_T"][-1])
    inner = float(np.interp(0.9, np.cumsum(run["share"]), run["edges"][-1][1:]))
    even = math.sqrt(1 - math.sqrt(0.1)) * run["radius"]
    re_in = reynolds_pipe(DENSITY, mean_speed, 2 * run["radius"], float(viscosity(run["T_in"], coef)))
    re_top = reynolds_pipe(DENSITY, mean_speed, 2 * run["radius"], float(viscosity(top_T, coef)))
    days = run["age"][-1][0] / DAY
    rise = (sig(days * 1440, 3), "minutes") if days < 0.05 else (sig(days * 24, 3), "hours") if days < 2 else (sig(days, 3), "days")
    return [
        {"label": "Melt passing", "value": sig(run["flux"], 4), "unit": "m³/s", "made_by": "set so the pipe needs exactly the push on offer"},
        {"label": "Average speed", "value": sig(mean_speed, 4), "unit": "m/s", "made_by": "this model"},
        {"label": "Push needed", "value": sig(run["pressure_drop"] / 1e6, 4), "unit": "MPa", "made_by": "this model"},
        {"label": "Temperature caught at the top", "value": sig(top_T - 273.15, 4), "unit": "°C", "made_by": "this model"},
        {"label": "Time to rise up the centre", "value": rise[0], "unit": rise[1], "made_by": "this model"},
        {"label": "Nine tenths of the melt passes within", "value": sig(inner, 3), "unit": "m of the centre at the top (%.2f m if nothing had cooled)" % even,
         "made_by": "this model"},
        {"label": "Reynolds number at the bottom", "value": sig(re_in, 3), "unit": "", "made_by": "balloonwars reynolds_pipe, run unmodified"},
        {"label": "Reynolds number at the top", "value": sig(re_top, 3), "unit": "", "made_by": "balloonwars reynolds_pipe, run unmodified"},
    ]


def build(check_rows):
    os.makedirs(OUT, exist_ok=True)
    wet, dry = coefficients(ALUTO_PANTELLERITE, WET), coefficients(ALUTO_PANTELLERITE, DRY)
    fluxes = np.logspace(-4, 3, 43)
    need_wet, found = crossings(wet, fluxes)
    need_dry, found_dry = crossings(dry, fluxes)
    print("push on offer %.4g Pa; wet melt meets it at %s m3/s; dry melt at %s" % (DRIVE, [sig(q, 4) for q in found], found_dry))
    if len(found) != 3:
        raise SystemExit("expected three flows at this push, found %d" % len(found))
    names = [("slow", "Slow and cold", "The melt creeps. It is as cold as the wall a short way up and hundreds of times thicker than it went in."),
             ("between", "In between", "A balance that cannot last: a little faster and it stays hotter, runnier and speeds up; a little slower and it cools and stalls."),
             ("fast", "Fast and hot", "The melt outruns the cold. Only a thin skin against the wall has time to chill.")]
    axes = [(0.0, LENGTH, NX), (-RADIUS, RADIUS, NY), (-RADIUS, RADIUS, NY)]
    cases, probes = [], []
    for (key, label, note), flux in zip(names, found):
        run = march(flux, wet, T_IN, T_WALL, RADIUS, LENGTH)
        grids = volume(run, wet)
        files = {}
        for name, grid in grids.items():
            files[name] = "%s_%s.f32" % (key, name)
            with open(os.path.join(OUT, files[name]), "wb") as fh:
                fh.write(grid.tobytes())
        for fx, fy, fz in ((0.1, 0.0, 0.0), (0.5, 0.31, -0.22), (0.83, -0.4, 0.45), (0.97, 0.05, 0.6)):
            point = [fx * LENGTH, fy * RADIUS, fz * RADIUS]
            probes.append({"case": key, "point": point,
                           "values": {name: sig(trilinear(grids[name], axes, point), 7) for name in ("temperature", "log_viscosity", "speed_along", "age")}})
        lines = summary(run, wet)
        for line in lines:
            line["kind"] = "real" if "run unmodified" in line["made_by"] else "model"
        cases.append({"id": key, "label": label, "note": note, "summary": lines, "files": files, "paths": paths(run)})
        print("%-8s flux %.4g m3/s, push %.4g Pa, top %.1f K" % (key, flux, run["pressure_drop"], run["mean_T"][-1]))
    top_wet = float(np.log10(viscosity(T_WALL, wet)))
    bundle = {
        "format": "fieldlab-bundle-1",
        "title": "Magma rising through a cold pipe",
        "blurb": "One rock, one pipe, one push from below. The sums allow three different flows.",
        "axes": [
            {"name": "height up the pipe", "unit": "m", "min": 0.0, "max": LENGTH, "count": NX, "display": 9.0, "short": "up"},
            {"name": "left or right of the centre", "unit": "m", "min": -RADIUS, "max": RADIUS, "count": NY, "display": 3.2, "short": "across"},
            {"name": "in front of or behind the centre", "unit": "m", "min": -RADIUS, "max": RADIUS, "count": NY, "display": 3.2, "short": "across"},
        ],
        "outside": "rock",
        "fields": [
            {"id": "temperature", "label": "Temperature", "unit": "K", "scale": "linear", "range": [T_WALL, T_IN],
             "made_by": "this model's heat sum", "evidence": "computed here; checked against textbook pipe cooling"},
            {"id": "log_viscosity", "label": "Thickness (viscosity)", "unit": "Pa s", "scale": "power of ten",
             "range": [sig(float(np.log10(viscosity(T_IN, wet))), 4), sig(top_wet, 4)],
             "made_by": "GeoBen93/Viscosity_of_magmatic_melts calculate_viscosity, run unmodified on the temperature here",
             "evidence": "real function, real rock analysis from the same notebook, 2 percent water"},
            {"id": "speed_along", "label": "Speed up the pipe", "unit": "m/s", "scale": "linear", "range": None,
             "made_by": "this model's flow sum", "evidence": "computed here; checked against the Hagen-Poiseuille law"},
            {"id": "age", "label": "Time since entering", "unit": "days", "scale": "log", "range": None,
             "made_by": "this model", "evidence": "computed here"},
        ],
        "vector": {"label": "Velocity", "unit": "m/s", "components": ["speed_along", "velocity_y", "velocity_z"]},
        "cases": cases,
        "curve": {
            "title": "Push needed for each rate of flow",
            "x": {"label": "melt passing", "unit": "m³/s", "values": [sig(q, 5) for q in fluxes]},
            "y": {"label": "push needed", "unit": "Pa"},
            "lines": [{"label": "with 2% water", "values": [sig(v, 5) for v in need_wet]},
                      {"label": "with 0.1% water", "values": [sig(v, 5) for v in need_dry]}],
            "level": {"label": "push on offer", "value": sig(DRIVE, 5)},
            "marks": [{"case": c["id"], "x": c["summary"][0]["value"]} for c in cases],
        },
        "assumed": [
            "Pipe 2 m in radius and 3 km long. Melt enters at 900 C. The wall stays at 500 C.",
            "Melt: 2400 kg/m3, 1200 J/(kg K), 1.5 W/(m K). Round values of the usual size for molten rock.",
            "Push from below: the melt is taken to be 300 kg/m3 lighter than the rock, which gives %.2f MPa over 3 km." % (DRIVE / 1e6),
            "Thicker than 10^12 Pa s counts as rigid: the top of the notebook's own chart.",
        ],
        "left_out": "Heat made by friction, crystals, gas bubbles, a wall that warms or melts back, anything changing in time.",
        "sources": [
            {"repo": "GeoBen93/Viscosity_of_magmatic_melts", "licence": "MIT", "used": "calculate_viscosity run unmodified; rock analysis and constants read from its notebook"},
            {"repo": "patrickscottbest/balloonwars", "licence": "GPL-3.0", "used": "reynolds_pipe run unmodified"},
        ],
        "probe_checks": probes,
        "model_checks": check_rows,
        "compare_title": "The same spot in each flow",
        "inside_checks": [{"point": [LENGTH / 2, 0.0, 0.0], "inside": True}, {"point": [LENGTH / 2, -RADIUS, -RADIUS], "inside": False},
                          {"point": [LENGTH * 0.9, RADIUS * 0.6, RADIUS * 0.6], "inside": True}, {"point": [LENGTH * 0.1, RADIUS * 0.8, RADIUS * 0.8], "inside": False}],
        "view": [0.55, 0.7, 0.5, 0.7, 0.14, 15.0],
        "shots": [["fast", 0, 0.55, 0.7, 0.5, 0.7, 0.14], ["between", 0, 0.3, 0.72, 0.5, 0.7, 0.14], ["between", 1, 0.3, 0.72, 0.5, 0.7, 0.14],
                  ["slow", 0, 0.06, 0.6, 0.5, 0.7, 0.14], ["between", 3, 0.6, 0.5, 0.5, 1.1, 0.35], ["fast", 2, 0.8, 0.5, 0.5, 0.4, 0.3]],
    }
    for field in bundle["fields"]:
        field["kind"] = "real" if "run unmodified" in field["made_by"] else "model"
    with open(os.path.join(OUT, "bundle.json"), "w", encoding="utf-8", newline="\n") as fh:
        json.dump(bundle, fh, separators=(",", ":"))
    print("bundle written to", OUT)


if __name__ == "__main__":
    np.seterr(all="raise")
    results = checks()
    if not all(r["ok"] for r in results):
        sys.exit(1)
    if "--check" not in sys.argv:
        build(results)
