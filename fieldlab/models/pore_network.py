"""A rock under the microscope becomes a network, and an oil-well formula is put to the test on it.

The chain
---------
1. PoreSpy (library) makes a 3D picture of a porous rock: 100 voxels a side, True where there is pore.
2. PoreSpy's SNOW2 (library) cuts the pore space into pores joined by throats: a network.
3. OpenPNM (library) reads that network and works out how electric current gets through
   it when the pores hold salty water.
4. PoreSpy (library) also solves the same thing directly on every voxel, with no network.
   Comparing 3 and 4 says how much the network lost.
5. OpenPNM (library) pushes oil in from the sides, widest gaps first, and step 3 is repeated
   at each stage. Oil carries no current, so the rock's resistance climbs.
6. bruges (CATALOGUE CODE, agilescientific/bruges, run unmodified from blender/berries):
     density_to_porosity   what a density log would say the pore fraction is
     archie_sw             Archie's law, the formula well loggers use to turn a measured
                           resistance into "how much of the pore space is water"
   The formula is handed the resistance from step 5 and its answer is compared with the
   water share the model actually has.

Assumed by me: the rock itself (made up by a generator, not a scan), 4 micrometres to a
voxel, how salty the water is, and that oil and grains carry no current at all.

Left out: the thin films of water that cling to grains in a real rock and go on carrying
current, water trapped behind oil, clay, and pore shapes beyond OpenPNM's simple ones.

Run from the repository root with the field lab's own Python (it has the libraries):

    fieldlab/_env/Scripts/python.exe -I fieldlab/models/pore_network.py            build the bundle
    fieldlab/_env/Scripts/python.exe -I fieldlab/models/pore_network.py --check    the checks only
"""
import gzip
import json
import math
import os
import sys

import numpy as np
import openpnm as op
import porespy as ps

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, "blender"))
from berries.b0828_density_to_porosity import density_to_porosity  # noqa: E402
from berries.b0832_archie_sw import archie_sw  # noqa: E402

OUT = os.path.join(os.path.dirname(HERE), "bundles", "pore_network")

SIZE, VOXEL = 100, 4e-6               # voxels a side, metres a voxel        assumed
POROSITY, BLOBINESS, SEED = 0.35, 1, 7
PAD = 3                               # voxels SNOW2 adds on every face for its boundary pores
WATER_RESISTIVITY = 0.2               # ohm m                                assumed
GRAIN_DENSITY, WATER_DENSITY = 2650.0, 1000.0    # kg/m3: the "typical values" in density_to_porosity's own notes
DEAD = 1e-9                           # what is left of a throat's conductance once oil is in it
STAGES = (1.0, 0.7, 0.5)              # shares of water shown in the viewer
UM = 1e6


def sig(value, figures=6):
    value = float(value)
    if value == 0 or not math.isfinite(value):
        return value
    return round(value, figures - 1 - int(math.floor(math.log10(abs(value)))))


def extract(image):
    """PoreSpy's picture -> OpenPNM's network, the way OpenPNM's own extraction example does it."""
    snow = ps.networks.snow2(image, voxel_size=VOXEL, boundary_width=PAD)
    network = op.io.network_from_porespy(snow.network)
    network["pore.diameter"] = network["pore.equivalent_diameter"]
    network["throat.diameter"] = network["throat.inscribed_diameter"]
    network["throat.spacing"] = network["throat.total_length"]
    network.add_model(propname="throat.diffusive_size_factors", model=op.models.geometry.diffusive_size_factors.pyramids_and_cuboids)
    network.regenerate_models()
    cut_off = op.utils.check_network_health(network)["disconnected_pores"]
    inside = ~network["pore.boundary"]
    whole = float(network["pore.volume"][inside].sum())
    lost = float(network["pore.volume"][np.array(cut_off, dtype=int)][inside[np.array(cut_off, dtype=int)]].sum()) if len(cut_off) else 0.0
    op.topotools.trim(network=network, pores=cut_off)
    regions = snow.regions[PAD:-PAD, PAD:-PAD, PAD:-PAD]
    return network, regions, {"pockets": len(cut_off), "pocket_share": lost / whole, "pore_volume": whole}


def base_conductance(network):
    """Every throat's conductance when full of salty water, by OpenPNM's own model."""
    brine = op.phase.Phase(network=network)
    brine["pore.electrical_conductivity"] = 1 / WATER_RESISTIVITY
    brine["throat.electrical_conductivity"] = 1 / WATER_RESISTIVITY
    brine.add_model(propname="throat.electrical_conductance", model=op.models.physics.electrical_conductance.generic_electrical)
    brine.regenerate_models()
    return brine["throat.electrical_conductance"].copy()


def conduct(network, conductance):
    """One volt across the rock, top face to bottom face of the first axis. Returns what OpenPNM finds."""
    phase = op.phase.Phase(network=network)
    phase["throat.electrical_conductance"] = conductance
    run = op.algorithms.OhmicConduction(network=network, phase=phase)
    run.set_value_BC(pores=network.pores("xmin"), values=1.0)
    run.set_value_BC(pores=network.pores("xmax"), values=0.0)
    run.run()
    voltage = run["pore.voltage"].copy()
    ends = network["throat.conns"]
    current = conductance * (voltage[ends[:, 0]] - voltage[ends[:, 1]])
    through = np.zeros(network.Np)
    np.add.at(through, ends[:, 0], np.abs(current) / 2)
    np.add.at(through, ends[:, 1], np.abs(current) / 2)
    coords = network["pore.coords"]
    length = coords[network.pores("xmax"), 0].mean() - coords[network.pores("xmin"), 0].mean()
    current_in = float(run.rate(pores=network.pores("xmin"))[0])
    current_out = float(run.rate(pores=network.pores("xmax"))[0])
    conductivity = current_in * length / ((SIZE * VOXEL) ** 2 * 1.0)
    return {"voltage": voltage, "throat_current": current, "pore_current": through, "in": current_in, "out": current_out,
            "resistivity": 1 / conductivity, "factor": (1 / conductivity) / WATER_RESISTIVITY}


def invade(network):
    """Oil pushed in from the four side faces, widest gaps first. Returns the order pores and throats fill in."""
    oil = op.phase.Phase(network=network)
    oil["throat.surface_tension"] = 0.03
    oil["throat.contact_angle"] = 140.0
    oil.add_model(propname="throat.entry_pressure", model=op.models.physics.capillary_pressure.washburn)
    oil.regenerate_models()
    run = op.algorithms.InvasionPercolation(network=network, phase=oil)
    sides = np.unique(np.concatenate([network.pores(face) for face in ("ymin", "ymax", "zmin", "zmax")]))
    run.set_inlet_BC(pores=sides)
    run.run()
    return run["pore.invasion_sequence"].copy(), run["throat.invasion_sequence"].copy()


def stage(network, base, pore_order, throat_order, share):
    """The throat conductances and the water map once oil has taken (1 - share) of the pore space."""
    inside = ~network["pore.boundary"]
    volume = np.where(inside, network["pore.volume"], 0.0)
    order = np.argsort(pore_order, kind="stable")
    order = order[inside[order]]
    filled = np.cumsum(volume[order])
    count = int(np.searchsorted(filled, (1 - share) * volume.sum() * (1 - 1e-12)))
    step = -1 if share >= 1 else int(pore_order[order[min(count, len(order) - 1)]])
    water = (pore_order > step) | ~inside            # the plates and the side boundary pores are not rock: left as they are
    electrodes = network["pore.xmin"] | network["pore.xmax"]
    ends = network["throat.conns"]
    wet = water[ends[:, 0]] & water[ends[:, 1]] & ((throat_order > step) | electrodes[ends[:, 0]] | electrodes[ends[:, 1]])
    true_share = float(volume[water & inside].sum() / volume.sum())
    return np.where(wet, base, base * DEAD), water, true_share


def reading(grid, axes, point):
    """What the viewer's probe will say at a point: a blend of the eight samples around it,
    or the nearest sample when one of them is rock."""
    index, weight = [], []
    for (low, high, count), value in zip(axes, point):
        f = min(max((value - low) / (high - low), 0.0), 1.0) * (count - 1)
        i = min(int(f), count - 2)
        index.append(i)
        weight.append(f - i)
    total, hole = 0.0, False
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1):
                v = float(grid[index[0] + a, index[1] + b, index[2] + c])
                hole = hole or math.isnan(v)
                total += (weight[0] if a else 1 - weight[0]) * (weight[1] if b else 1 - weight[1]) * (weight[2] if c else 1 - weight[2]) * v
    if hole:
        nearest = [int(math.floor(i + w + 0.5)) for i, w in zip(index, weight)]
        return float(grid[nearest[0], nearest[1], nearest[2]])
    return total


# ---- checks against answers known beforehand ----------------------------------------------------------

def checks(log=print):
    rows = []

    def row(what, got, want, tolerance):
        ok = abs(got - want) <= tolerance * max(abs(want), 1e-300)
        rows.append({"check": what, "got": float(got), "expected": float(want), "tolerance": tolerance, "ok": bool(ok)})
        log("%-4s %-80s got %-13.6g expected %-13.6g (within %g%%)" % ("ok" if ok else "FAIL", what, got, want, tolerance * 100))

    # 1. The brief's own four-node network, on OpenPNM: two routes, conductances 1,1 and 2,2, one volt across.
    net = op.network.Network(coords=[[0, 0, 0], [1, 1, 0], [1, -1, 0], [2, 0, 0]], conns=[[0, 1], [1, 3], [0, 2], [2, 3]])
    phase = op.phase.Phase(network=net)
    phase["throat.electrical_conductance"] = [1.0, 1.0, 2.0, 2.0]
    run = op.algorithms.OhmicConduction(network=net, phase=phase)
    run.set_value_BC(pores=[0], values=1.0)
    run.set_value_BC(pores=[3], values=0.0)
    run.run()
    row("four-node network: voltage at the first middle node", run["pore.voltage"][1], 0.5, 1e-9)
    row("four-node network: voltage at the second middle node", run["pore.voltage"][2], 0.5, 1e-9)
    branch = run.rate(throats=[0, 2], mode="single")
    row("four-node network: current in the weaker route", branch[0], 0.5, 1e-9)
    row("four-node network: current in the stronger route", branch[1], 1.0, 1e-9)
    row("four-node network: total current", run.rate(pores=[0])[0], 1.5, 1e-9)
    # 2. PoreSpy's voxel solver on an empty box: nothing in the way, so the formation factor is 1.
    row("voxel solver, empty box: formation factor", ps.simulations.tortuosity_fd(im=np.ones((30, 30, 30), dtype=bool), axis=0).formation_factor, 1.0, 0.002)
    # 3. ... and on straight square tubes: the factor is exactly 1 / (pore fraction).
    tubes = np.zeros((40, 40, 40), dtype=bool)
    for a in (4, 24):
        for b in (4, 24):
            tubes[:, a:a + 12, b:b + 12] = True
    row("voxel solver, four straight tubes: formation factor vs 1 / pore fraction",
        ps.simulations.tortuosity_fd(im=tubes, axis=0).formation_factor, 1 / tubes.mean(), 0.002)
    # 4. The well-log formula against the same sum typed by hand, and against a case with a known answer.
    row("bruges archie_sw(0.2, 0.05, 20) vs sqrt(0.05 / (20 * 0.04)) by hand", archie_sw(0.2, 0.05, 20.0), math.sqrt(0.05 / (20.0 * 0.2 ** 2)), 1e-12)
    row("bruges archie_sw on a rock that obeys the law exactly and is full of water", archie_sw(0.25, 0.1, 0.1 / 0.25 ** 2), 1.0, 1e-12)
    # 5. The density formula recovers a pore fraction it was built from.
    row("bruges density_to_porosity on a 30% water, 70% quartz mix", density_to_porosity(0.3 * 1000 + 0.7 * 2650, 2650, 1000), 0.3, 1e-12)
    return rows


# ---- the bundle ------------------------------------------------------------------------------------

def build(check_rows, log=print):
    os.makedirs(OUT, exist_ok=True)
    image = ps.generators.blobs(shape=[SIZE] * 3, porosity=POROSITY, blobiness=BLOBINESS, seed=SEED, periodic=False)
    network, regions, facts = extract(image)
    inside = ~network["pore.boundary"]
    log("rock: %d voxels a side, pore fraction %.4f; network: %d pores (%d inside the rock), %d throats; %d cut-off pockets holding %.2f%% of the pore space"
        % (SIZE, image.mean(), network.Np, inside.sum(), network.Nt, facts["pockets"], facts["pocket_share"] * 100))

    def row(what, got, want, tolerance):
        ok = abs(got - want) <= tolerance * max(abs(want), 1e-300)
        check_rows.append({"check": what, "got": float(got), "expected": float(want), "tolerance": tolerance, "ok": bool(ok)})
        log("%-4s %-80s got %-13.6g expected %-13.6g (within %g%%)" % ("ok" if ok else "FAIL", what, got, want, tolerance * 100))

    row("pore volume in the network vs pore voxels counted in the picture (m3)", facts["pore_volume"], image.sum() * VOXEL ** 3, 1e-9)
    bulk_density = image.mean() * WATER_DENSITY + (1 - image.mean()) * GRAIN_DENSITY
    porosity_log = float(density_to_porosity(bulk_density, GRAIN_DENSITY, WATER_DENSITY))
    row("bruges density_to_porosity on this rock's density vs voxels counted", porosity_log, image.mean(), 1e-9)

    base = base_conductance(network)
    full = conduct(network, base)
    voxels = ps.simulations.tortuosity_fd(im=image, axis=0)
    row("current into the rock vs current out of it (A)", full["in"], -full["out"], 1e-6)
    # PoreSpy's voxel answer, recounted by hand: add up what crosses the middle of the rock, voxel face by voxel face.
    middle = SIZE // 2
    joined = voxels.im[middle - 1].astype(bool) & voxels.im[middle].astype(bool)
    crossing = float((voxels.im_conc[middle - 1][joined] - voxels.im_conc[middle][joined]).sum())
    row("voxel solver's formation factor vs my own count of what crosses the middle", voxels.formation_factor, SIZE / crossing, 0.02)
    cementation = -math.log(full["factor"]) / math.log(porosity_log)
    cementation_voxels = -math.log(voxels.formation_factor) / math.log(porosity_log)
    log("formation factor: network %.3f, every voxel %.3f (network is %.0f%% %s); cementation number %.3f vs %.3f; textbook 2"
        % (full["factor"], voxels.formation_factor, abs(full["factor"] / voxels.formation_factor - 1) * 100,
           "higher" if full["factor"] > voxels.formation_factor else "lower", cementation, cementation_voxels))

    pore_order, throat_order = invade(network)
    shares = [1.0] + [round(s, 3) for s in np.arange(0.95, 0.14, -0.05)]
    curve = []
    for share in shares:
        conductance, water, true_share = stage(network, base, pore_order, throat_order, share)
        result = full if share >= 1 else conduct(network, conductance)
        index = result["resistivity"] / full["resistivity"]
        if index > 1e5:
            log("at %.0f%% water no connected water path is left; the curve stops" % (true_share * 100))
            break
        curve.append({"share": true_share, "resistivity": result["resistivity"], "index": index,
                      "textbook": float(archie_sw(porosity_log, WATER_RESISTIVITY, result["resistivity"])),
                      "fitted": float(archie_sw(porosity_log, WATER_RESISTIVITY, result["resistivity"], 1, cementation, 2))})
        log("water %5.1f%%  rock %8.3f ohm m  index %8.3f  formula says %5.1f%% (textbook) %5.1f%% (cementation fitted)"
            % (true_share * 100, result["resistivity"], index, curve[-1]["textbook"] * 100, curve[-1]["fitted"] * 100))
    row("the fitted formula on the rock full of water", curve[0]["fitted"], 1.0, 1e-9)
    slope = np.polyfit(np.log([c["share"] for c in curve[1:]]), np.log([c["index"] for c in curve[1:]]), 1)[0]
    log("this rock's own saturation number (slope of the curve): %.2f; textbook 2" % -slope)

    # ---- grids for the viewer: every pore voxel takes its pore's value; grains are NaN ----
    lookup = np.full(int(max(regions.max(), network["pore.region_label"].max())) + 1, -1, dtype=int)
    lookup[network["pore.region_label"].astype(int)] = np.arange(network.Np)
    owner = np.where(image, lookup[regions], -1)
    in_network = owner >= 0

    def grid(per_pore):
        return np.where(in_network, np.asarray(per_pore, dtype=float)[np.maximum(owner, 0)], np.nan).astype("<f4")

    def save(name, array):
        with open(os.path.join(OUT, name), "wb") as fh:
            fh.write(gzip.compress(np.ascontiguousarray(array, dtype="<f4").tobytes(), mtime=0))
        return name

    direct = np.where(voxels.im.astype(bool), voxels.im_conc, np.nan).astype("<f4")     # the solver drops cut-off pockets itself
    axes = [((0.5) * VOXEL * UM, (SIZE - 0.5) * VOXEL * UM, SIZE)] * 3
    coords = (network["pore.coords"] - PAD * VOXEL) * UM
    nodes = [[sig(c[0], 5), sig(c[1], 5), sig(c[2], 5), sig(d * UM, 4)] for c, d in zip(coords, network["pore.equivalent_diameter"])]
    links = [[int(a), int(b)] for a, b in network["throat.conns"]]

    cases, probes, marks = [], [], []
    rng = np.random.default_rng(SEED)
    spots = np.argwhere(in_network)[rng.choice(int(in_network.sum()), 8, replace=False)]
    for wanted in STAGES:
        conductance, water, true_share = stage(network, base, pore_order, throat_order, wanted)
        result = full if wanted >= 1 else conduct(network, conductance)
        key = "water_%d" % round(true_share * 100)
        textbook = float(archie_sw(porosity_log, WATER_RESISTIVITY, result["resistivity"]))
        fitted = float(archie_sw(porosity_log, WATER_RESISTIVITY, result["resistivity"], 1, cementation, 2))
        grids = {"voltage": grid(result["voltage"]), "current": grid(result["pore_current"] * UM), "filled_with": grid(water.astype(float))}
        files = {name: save("%s_%s.f32.gz" % (key, name), array) for name, array in grids.items()}
        if wanted >= 1:
            grids["voltage_voxels"] = direct
            files["voltage_voxels"] = save("%s_voltage_voxels.f32.gz" % key, direct)
        for n, spot in enumerate(spots):
            point = [float((spot[a] + 0.5 + (0.3 if n % 2 else 0.0)) * VOXEL * UM) for a in range(3)]
            probes.append({"case": key, "point": point, "values": {name: sig(reading(array, axes, point), 7) for name, array in grids.items()
                                                                   if not math.isnan(reading(array, axes, point))}})
        label = "All water" if wanted >= 1 else "%d%% water" % round(true_share * 100)
        note = ("Every pore holds salty water. Current threads through the whole network."
                if wanted >= 1 else
                "Oil has taken the widest pores, %d%% of the space. Current has to squeeze through what water is left." % round((1 - true_share) * 100))
        summary = [
            {"label": "Water's true share of the pore space", "value": sig(true_share * 100, 3), "unit": "%", "kind": "library"},
            {"label": "Rock's resistivity", "value": sig(result["resistivity"], 4), "unit": "ohm m", "kind": "library"},
            {"label": "Times more resistant than when full of water", "value": sig(result["resistivity"] / full["resistivity"], 3), "unit": "", "kind": "library"},
            {"label": "Pore fraction, as a density log would give it", "value": sig(porosity_log * 100, 4), "unit": "%", "kind": "real"},
            {"label": "Water share by Archie's law, textbook settings", "value": sig(textbook * 100, 3), "unit": "%", "kind": "real"},
            {"label": "Water share by Archie's law, tuned on this rock full of water", "value": sig(fitted * 100, 3), "unit": "%", "kind": "real"},
        ]
        cases.append({"id": key, "label": label, "note": note, "summary": summary, "files": files,
                      "network_values": {"voltage": [sig(v, 5) for v in result["voltage"]],
                                         "current": [sig(v * UM, 5) for v in result["pore_current"]],
                                         "filled_with": [float(w) for w in water]},
                      "link_values": {"label": "current", "unit": "A", "values": [sig(abs(v), 4) for v in result["throat_current"]]}})
        marks.append({"case": key, "x": sig(true_share, 4), "y": sig(result["resistivity"] / full["resistivity"], 4)})
        log("%-9s true water %.1f%%, rock %.3f ohm m, formula %.1f%% textbook / %.1f%% tuned" % (key, true_share * 100, result["resistivity"], textbook * 100, fitted * 100))

    node_checks = []
    for spot in spots:
        point = [float((spot[a] + 0.5) * VOXEL * UM) for a in range(3)]
        node_checks.append({"point": point, "nearest": int(np.argmin(((coords - np.array(point)) ** 2).sum(axis=1)))})

    inside_checks = []
    for flag, places in ((True, np.argwhere(in_network)), (False, np.argwhere(~image))):
        for spot in places[rng.choice(len(places), 6, replace=False)]:
            inside_checks.append({"point": [float((spot[a] + 0.5) * VOXEL * UM) for a in range(3)], "inside": flag})

    top_current = max(float(np.nanmax(np.asarray(c["network_values"]["current"]))) for c in cases)
    bundle = {
        "format": "fieldlab-bundle-1",
        "title": "A rock under the microscope, as a network",
        "blurb": "A made-up sandstone, its pores mapped as a network, then filled with oil step by step to test the formula oil-well loggers use.",
        "axes": [
            {"name": "depth into the rock, along the current", "unit": "µm", "min": axes[0][0], "max": axes[0][1], "count": SIZE, "display": 6.4, "short": "along"},
            {"name": "left or right", "unit": "µm", "min": axes[1][0], "max": axes[1][1], "count": SIZE, "display": 6.4, "short": "across"},
            {"name": "front or back", "unit": "µm", "min": axes[2][0], "max": axes[2][1], "count": SIZE, "display": 6.4, "short": "across"},
        ],
        "outside": "grain (solid rock)",
        "fields": [
            {"id": "voltage", "label": "Voltage, on the network", "unit": "V", "scale": "linear", "range": [0.0, 1.0], "kind": "library",
             "made_by": "OpenPNM's conduction sum on the network PoreSpy cut from the picture", "evidence": "each pore's value painted over its voxels"},
            {"id": "voltage_voxels", "label": "Voltage, on every voxel", "unit": "V", "scale": "linear", "range": [0.0, 1.0], "kind": "library", "ramp": "heat",
             "made_by": "PoreSpy's direct sum on the picture itself, no network", "evidence": "only worked out for the rock full of water"},
            {"id": "current", "label": "Current through each pore", "unit": "µA", "scale": "log", "range": [sig(top_current / 1e3, 3), sig(top_current, 3)], "kind": "library",
             "made_by": "OpenPNM, from the voltages and each throat's conductance", "evidence": "current in equals current out"},
            {"id": "filled_with", "label": "Filled with", "unit": "", "scale": "linear", "range": [0.0, 1.0], "ends": ["oil", "water"], "kind": "library",
             "made_by": "OpenPNM's invasion sum: oil enters the widest gaps first", "evidence": "computed by the library"},
        ],
        "network": {"nodes": nodes, "links": links, "drawn_size": 0.42, "node_name": "pore", "size_word": "across", "link_name": "throats", "layer_name": "Network"},
        "cases": cases,
        "curve": {
            "title": "How much more resistant the rock gets as oil moves in",
            "x": {"label": "water's share of the pore space", "unit": "", "values": [sig(c["share"], 4) for c in curve]},
            "y": {"label": "times more resistant", "unit": ""},
            "lines": [{"label": "this rock", "values": [sig(c["index"], 4) for c in curve], "dots": True},
                      {"label": "Archie's law, textbook", "values": [sig(c["share"] ** -2.0, 4) for c in curve]}],
            "key_at": [0.42, 0.14],
            "marks": marks,
        },
        "assumed": [
            "The rock is made up by PoreSpy's blob generator: %d voxels a side at 4 µm a voxel, %d%% pore. It is not a scan of any real stone." % (SIZE, round(image.mean() * 100)),
            "Salty water of %.1f ohm metres. Oil and grains carry no current at all." % WATER_RESISTIVITY,
            "Grains of 2650 kg/m³ and water of 1000 kg/m³: the typical values in the bruges function's own notes.",
            "Oil enters from the four side faces, widest gaps first. Its surface tension and contact angle are set (0.03 N/m, 140°) but do not change the order.",
        ],
        "left_out": "The thin films of water that cling to grains in a real rock and go on carrying current; water trapped behind oil; clay; pore shapes beyond the library's simple pyramids and boxes. %d cut-off pockets (%.1f%% of the pore space) are joined to nothing and drawn as grain."
                    % (facts["pockets"], facts["pocket_share"] * 100),
        "sources": [
            {"repo": "agilescientific/bruges", "licence": "Apache-2.0", "used": "archie_sw and density_to_porosity, run unmodified (catalogue)"},
            {"repo": "PMEAL/porespy %s" % ps.__version__, "licence": "MIT", "used": "library: rock generator, SNOW2 network extraction, direct voxel solver"},
            {"repo": "PMEAL/OpenPNM %s" % op.__version__, "licence": "MIT", "used": "library: conduction and oil invasion on the network"},
        ],
        "probe_checks": probes,
        "node_checks": node_checks,
        "inside_checks": inside_checks,
        "model_checks": check_rows,
        "results": {"formation_factor_network": full["factor"], "formation_factor_voxels": float(voxels.formation_factor),
                    "cementation_network": cementation, "cementation_voxels": cementation_voxels, "saturation_number": float(-slope),
                    "porosity": float(image.mean()), "curve": curve, "pores": int(network.Np), "pores_inside": int(inside.sum()), "throats": int(network.Nt)},
        "compare_title": "The same spot at each stage",
        "view": [0.5, 0.5, 0.5, 0.75, 0.42, 19.5],
        "shots": [[cases[0]["id"], 0, 0.5, 0.5, 0.5, 0.75, 0.42], [cases[0]["id"], 1, 0.5, 0.5, 0.5, 0.75, 0.42], [cases[1]["id"], 2, 0.5, 0.5, 0.5, 0.75, 0.42],
                  [cases[2]["id"], 3, 0.35, 0.4, 0.6, 1.2, 0.5], [cases[2]["id"], 2, 0.5, 0.5, 0.5, 0.3, 0.3]],
    }
    with open(os.path.join(OUT, "bundle.json"), "w", encoding="utf-8", newline="\n") as fh:
        json.dump(bundle, fh, separators=(",", ":"))
    log("bundle written to %s" % OUT)
    return all(r["ok"] for r in check_rows)


if __name__ == "__main__":
    results = checks()
    if not all(r["ok"] for r in results):
        sys.exit(1)
    if "--check" not in sys.argv:
        sys.exit(0 if build(results) else 1)
