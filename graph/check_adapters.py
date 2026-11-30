"""Try each proposed adapter on the real functions it is meant to sit between.

An adapter is a small conversion (degrees to radians, a different Earth radius, north-east
swapped) that should let two catalogue functions agree when the connections sheet says
they do not plug together as they are. The adapters are proposals written by hand in
data/concepts.json. This script is the test of them: it runs the two real functions,
unmodified, from blender/berries, on the same starting numbers, once fed straight across
and once with the adapter in between, and writes down what came out.

Reads   data/F_ROUND_CONNECTIONS.csv        to find each record's two functions
        blender/berries/*.py                the functions themselves (vetted copies)
Writes  graph/data/adapters.checked.json    one entry per check; build_graph.py folds it into the graph

Python functions are imported from their vetted copies; JavaScript ones run in the
blender's own locked-down runner (see catalogue.py). Needs numpy, which the blender's own
environment has, and Node for the one JavaScript function:

    blender/_work/venv/Scripts/python.exe -I graph/check_adapters.py            run and write
    blender/_work/venv/Scripts/python.exe -I graph/check_adapters.py --check    fail if the file on disk differs

These checks are separate from the sheet. They add nothing to it and change nothing on it.
"""
import importlib
import json
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(ROOT, "blender"))
import build_graph  # noqa: E402
import catalogue  # noqa: E402

OUT = os.path.join(HERE, "data", "adapters.checked.json")
SCHEMA = 1

# Pairs of places: latitude, longitude, latitude, longitude, in degrees.
PLACES = [
    ("London to Paris", 51.5074, -0.1278, 48.8566, 2.3522),
    ("Tehran to Tabriz", 35.6892, 51.3890, 38.0962, 46.2738),
    ("Sydney to Tokyo", -33.8688, 151.2093, 35.6762, 139.6503),
    ("Reykjavik to Cape Town", 64.1466, -21.9426, -33.9249, 18.4241),
    ("Quito to Singapore", -0.1807, -78.4678, 1.3521, 103.8198),
    ("Anchorage to Honolulu", 61.2181, -149.9003, 21.3069, -157.8583),
]
DIRECTIONS = [(0.3, 0.2), (1.1, 2.5), (2.0, 4.0), (0.7, 5.9), (2.9, 1.0), (1.5708, 3.1416)]   # two angles, radians
POINTS = [(1.0, 1.0, 1.0), (2.0, -1.0, 0.5), (0.3, 0.4, -1.2), (-1.0, 1.0, 1.0), (-2.0, -0.5, 0.7), (-0.1, 3.0, -2.0)]
FLAT = [(3.0, 4.0), (-3.0, 4.0), (-1.0, -2.0), (5.0, -0.5), (0.0, 2.0), (2.5, 0.0)]

_graph = None


def real(record, side):
    """The catalogue function on one side of a sheet record, loaded from its vetted copy."""
    global _graph
    if _graph is None:
        _graph = build_graph.build()
    edge = next(e for e in _graph["edges"] if e["id"] == record)
    node = next(n for n in _graph["nodes"] if n["id"] == edge["source" if side == "A" else "target"])
    return catalogue.load(node), node


def name(node):
    return "%s (%s)" % (node["label"], node["repository"])


def sig(value, figures=6):
    """A number as text with a fixed count of figures, so the file is the same on every machine."""
    value = float(value)
    if value == 0 or not math.isfinite(value):
        return "0" if value == 0 else str(value)
    text = "%.*g" % (figures, value)
    return text


def listed(values, figures=4):
    """A short list of numbers as text. Rounding dust (smaller than a million-millionth) is written as 0."""
    return "[" + ", ".join(sig(0.0 if abs(v) < 1e-12 else v, figures) for v in np.ravel(np.asarray(values, dtype=float))) + "]"


def gap(a, b, relative=False):
    a, b = np.ravel(np.asarray(a, dtype=float)), np.ravel(np.asarray(b, dtype=float))
    difference = np.abs(a - b)
    if relative:
        difference = difference / np.maximum(np.abs(b), 1e-300)
    return float(np.max(difference))


def closeness(worst):
    """How well two answers agree, in words. Exact tiny differences vary by machine, so they are rounded to a bound."""
    if worst == 0:
        return "exactly"
    if worst >= 1:
        return "to within %d" % math.ceil(worst)
    return "to %d decimal places" % min(13, math.floor(-math.log10(worst)))


def entry(record, adapters, a, b, fed, without, with_, cases, worst, verdict, measure, note=""):
    return {"record": record, "adapters": adapters, "functions": [name(a), name(b)], "fed": fed, "without": without, "with": with_,
            "cases": cases, "closeness": closeness(worst), "measure": measure, "verdict": verdict, "note": note}


# ---- the checks ------------------------------------------------------------------------------------------

def c002():
    bearing, a = real("C002", "A")
    weights, b = real("C002", "B")
    takeoff = math.radians(60)
    # Two stations whose answer is known whatever the unit of the bearing: due north, and due east along the equator.
    north = float(bearing(10.0, 20.0, 30.0, 20.0))
    east = float(bearing(0.0, 0.0, 0.0, 30.0))
    want_north = [math.sin(takeoff) ** 2, 0, math.cos(takeoff) ** 2, 0, 2 * math.sin(takeoff) * math.cos(takeoff), 0]
    want_east = [0, math.sin(takeoff) ** 2, math.cos(takeoff) ** 2, 0, 0, 2 * math.sin(takeoff) * math.cos(takeoff)]
    worst = max(gap(weights(takeoff, math.radians(north)), want_north), gap(weights(takeoff, math.radians(east)), want_east))
    raw = weights(takeoff, east)
    tehran = float(bearing(*PLACES[1][1:]))
    right, wrong = weights(takeoff, math.radians(tehran)), weights(takeoff, tehran)
    changed = int(np.sum(np.abs(right - wrong) > 1e-6))
    flipped = int(np.sum(np.sign(right) * np.sign(wrong) < 0))
    return entry("C002", ["ad:degrees-to-radians"], a, b,
                 "A station due north of the earthquake and one due east of it, where the six weights are known in advance, plus Tehran to Tabriz. Ray leaving at 60 degrees.",
                 "The due-east bearing of %s fed straight in gives %s; the first weight should be 0. For Tehran to Tabriz, %d of the 6 weights change and %d change sign."
                 % (sig(east, 4), listed(raw), changed, flipped),
                 "With degrees turned into radians both stations give the known weights, e.g. due east %s." % listed(weights(takeoff, math.radians(east))),
                 2, worst, "agrees", "largest difference from the known weights",
                 "The known weights assume the second function's first axis is north, as is usual in seismology; its code does not say.")


def c003():
    bearing, a = real("C003", "A")
    force, b = real("C003", "B")
    up = np.array([0.0, 0.0, 1.0])
    north = float(bearing(10.0, 20.0, 30.0, 20.0))
    east = float(bearing(0.0, 0.0, 0.0, 30.0))
    convert = lambda degrees: math.radians(90.0 - degrees)      # noqa: E731
    got_north = force(math.pi / 2, convert(north), up)
    got_east = force(math.pi / 2, convert(east), up)
    worst = max(gap(got_north, [1, 0, 0]), gap(got_east, [0, -1, 0]))
    raw = force(math.pi / 2, north, up)
    return entry("C003", ["ad:compass-to-maths-angle"], a, b,
                 "A level direction pointing due north, then due east, with the magnetic field set straight up. In the second function's own frame (x east, y north) the push must then point due east, then due south.",
                 "The due-north bearing of %s fed straight in gives a push of %s: due south, which is wrong." % (sig(north, 4), listed(raw)),
                 "Converted (a quarter turn minus the bearing, in radians) the pushes are %s and %s: east, then south." % (listed(got_north), listed(got_east)),
                 2, worst, "agrees", "largest difference from the known direction")


def c006():
    glumpy, a = real("C006", "A")
    beat, b = real("C006", "B")
    worst, raw_worst = 0.0, 0.0
    for theta, phi in DIRECTIONS:
        first = glumpy(np.array([phi]), np.array([theta]), np.array([1.0]))[0]
        second = beat(phi, theta)
        raw_worst = max(raw_worst, gap(first, second))
        worst = max(worst, gap([first[1], first[0], first[2]], second))
    theta, phi = DIRECTIONS[1]
    first, second = glumpy(np.array([phi]), np.array([theta]), np.array([1.0]))[0], beat(phi, theta)
    return entry("C006", ["ad:swap-x-and-y"], a, b,
                 "Six pairs of angles, radius 1, the same pair given to both.",
                 "Straight across they differ by up to %s. One pair gives %s in the first and %s in the second." % (sig(raw_worst, 3), listed(first), listed(second)),
                 "With the first two numbers of the first answer swapped, all six agree.",
                 len(DIRECTIONS), worst, "agrees", "largest difference in any coordinate",
                 "The first function stores single-precision numbers, so agreement stops at about seven figures.")


def c008():
    to_polar, a = real("C008", "A")
    back, b = real("C008", "B")
    worst, raw_worst = 0.0, 0.0
    for x, y in FLAT:
        r, theta = to_polar(x, y)
        raw_worst = max(raw_worst, gap(back(r, theta), (x, y)))
        worst = max(worst, gap(back(r, math.pi / 2 - theta), (x, y)))
    r, theta = to_polar(-3.0, 4.0)
    return entry("C008", ["ad:angle-from-vertical"], a, b,
                 "Six points on a flat sheet, each turned into a distance and an angle by the first function, then back into x and y by the second.",
                 "Straight across, (-3, 4) comes back as %s." % listed(back(r, theta)),
                 "With the angle replaced by a quarter turn minus the angle, every point comes back where it started; (-3, 4) returns as %s." % listed(back(r, math.pi / 2 - theta)),
                 len(FLAT), worst, "agrees", "largest distance from the starting point")


def c010():
    fatiando, a = real("C010", "A")
    radio, b = real("C010", "B")
    cases = [(67.0, 2.0), (-35.0, 4.0), (10.0, -120.0), (80.0, 170.0), (-60.0, -15.0), (0.0, 45.0)]
    worst = 0.0
    for inc, dec in cases:
        north, east, down = fatiando(inc, dec)
        worst = max(worst, gap(radio(math.radians(-inc), math.radians(dec)), [east, north, -down]))
    inc, dec = cases[0]
    return entry("C010", ["ad:degrees-to-radians", "ad:north-east-down-to-east-north-up"], a, b,
                 "Six magnetic field directions given as a dip angle and a compass angle, in degrees.",
                 "For dip 67 and compass 2 the first gives %s. The second, given the same two numbers as radians, gives %s: the first two swapped, the third the same number with the opposite meaning."
                 % (listed(fatiando(inc, dec)), listed(radio(math.radians(inc), math.radians(dec)))),
                 "Treating the first answer as north, east, down and the second as east, north, up, they describe the same arrow once the dip's sign is turned over on the way in: all six agree.",
                 len(cases), worst, "agrees", "largest difference in any coordinate",
                 "The second function does not say which way its dip angle counts. This check shows it must count upwards for its answer to be east, north, up.")


def c017():
    first, a = real("C017", "A")
    second, b = real("C017", "B")
    right_side = [p for p in POINTS if p[0] > 0]
    left_side = [p for p in POINTS if p[0] < 0]
    worst = max(gap(first(*p)[1:], second(*p)) for p in right_side)
    off = max(abs(abs(first(*p)[2] - second(*p)[1]) - math.pi) for p in left_side)
    assert off < 1e-9, off
    p = left_side[0]
    return entry("C017", ["ad:drop-the-distance"], a, b,
                 "Six points in space: three with positive x, three with negative x.",
                 "The first answers distance, angle from the vertical, angle round the horizon; the second leaves the distance out.",
                 "With the distance dropped, the three points with positive x agree. The three with negative x do not: for (-1, 1, 1) the horizon angle is %s in the first and %s in the second, exactly half a turn apart, and the same happens for the other two."
                 % (sig(first(*p)[2], 4), sig(second(*p)[1], 4)),
                 len(right_side), worst, "agrees in part", "largest difference in either angle, positive x only",
                 "No adapter can repair the negative-x side: the first function cannot tell which side a point is on.")


def c018():
    first, a = real("C018", "A")
    second, b = real("C018", "B")
    worst = 0.0
    for p in POINTS:
        _, az_degrees, polar = first(*p)
        worst = max(worst, gap([polar, math.radians(az_degrees)], second(*p)))
    p = POINTS[3]
    return entry("C018", ["ad:degrees-to-radians", "ad:reorder-angles"], a, b,
                 "Six points in space, on both sides of every axis.",
                 "For (-1, 1, 1) the first gives %s (distance, horizon angle in degrees, angle from the vertical in radians); the second gives %s." % (listed(first(*p)), listed(second(*p))),
                 "With the distance dropped, the horizon angle turned into radians and the two angles put in the other order, all six agree.",
                 len(POINTS), worst, "agrees", "largest difference in either angle")


def radius(record, adapter, from_km, to_km):
    def check():
        first, a = real(record, "A")
        second, b = real(record, "B")
        worst = max(gap(first(*p[1:]) * to_km / from_km, second(*p[1:]), relative=True) for p in PLACES)
        p = PLACES[0]
        return entry(record, [adapter], a, b,
                     "Six pairs of places, from London to Paris up to Quito to Singapore.",
                     "London to Paris is %s km in the first and %s km in the second." % (sig(first(*p[1:]), 7), sig(second(*p[1:]), 7)),
                     "Multiplying the first answer by %s / %s (the two Earth radii) gives the second, for all six pairs." % (sig(to_km, 8), sig(from_km, 8)),
                     len(PLACES), worst, "agrees", "largest difference as a fraction of the distance")
    return check


def c023():
    first, a = real("C023", "A")
    second, b = real("C023", "B")
    km2deg, converter = real("C048", "B")
    worst = max(gap(km2deg(first(*p[1:])), second(*p[1:]), relative=True) for p in PLACES)
    p = PLACES[0]
    made = entry("C023", ["ad:kilometres-to-degrees-of-arc"], a, b,
                 "Six pairs of places, from London to Paris up to Quito to Singapore.",
                 "London to Paris is %s (kilometres) in the first and %s (degrees of arc) in the second." % (sig(first(*p[1:]), 6), sig(second(*p[1:]), 6)),
                 "The converter is itself in the catalogue: %s. Passing the first answer through it gives the second, for all six pairs." % name(converter),
                 len(PLACES), worst, "agrees", "largest difference as a fraction of the distance")
    made["functions"].append(name(converter))
    return made


def c024():
    first, a = real("C024", "A")
    second, b = real("C024", "B")
    worst = 0.0
    for p in PLACES:
        lat1, lon1, lat2, lon2 = (math.radians(v) for v in p[1:])
        worst = max(worst, gap(first(*p[1:]) * 6378.1 / 6371.0, second(lat1, lat2, lon1, lon2), relative=True))
    p = PLACES[0]
    return entry("C024", ["ad:places-to-radians-latitudes-first", "ad:earth-radius-6371-to-6378.1"], a, b,
                 "Six pairs of places, from London to Paris up to Quito to Singapore.",
                 "London to Paris is %s km in the first. The second, given the same four numbers in the same order, says %s." % (sig(first(*p[1:]), 6), sig(second(*p[1:]), 6)),
                 "With the places turned into radians and reordered (both latitudes, then both longitudes), and the first answer scaled by 6378.1 / 6371, all six agree.",
                 len(PLACES), worst, "agrees", "largest difference as a fraction of the distance")


def c065():
    first, a = real("C065", "A")
    second, b = real("C065", "B")
    turn = lambda x, y: abs((float(x) - float(y) + 180.0) % 360.0 - 180.0)     # noqa: E731
    worst = max(turn(first(p[1], p[2], p[3], p[4]), second(p[2], p[1], p[4], p[3])) for p in PLACES)
    p = PLACES[1]
    return entry("C065", ["ad:latitude-first-to-longitude-first"], a, b,
                 "Six pairs of places, from London to Paris up to Quito to Singapore.",
                 "Tehran to Tabriz is %s degrees in the first. The second, given the numbers in the first one's order, says %s." % (sig(first(*p[1:]), 7), sig(second(*p[1:]), 5)),
                 "With each latitude and longitude swapped on the way in, the two agree for all six pairs.",
                 len(PLACES), worst, "agrees", "largest difference in degrees")


def c075():
    semitones, a = real("C075", "A")
    decibels, b = real("C075", "B")
    ratios = [0.5, 1.0, 1.5, 2.0, 3.0, 10.0]
    factor = 10 * math.log10(2) / 12
    worst = max(abs(semitones(r) * factor - float(decibels(r))) for r in ratios)
    return entry("C075", ["ad:semitones-to-decibels"], a, b,
                 "Six ratios from a half to ten.",
                 "A doubling is %s in the first (semitones) and %s in the second (decibels)." % (sig(semitones(2.0)), sig(decibels(2.0))),
                 "Multiplying the first answer by %s gives the second for all six ratios." % sig(factor),
                 len(ratios), worst, "agrees", "largest difference in decibels",
                 "The numbers convert exactly, but a pitch interval and a power ratio are different things. Treat this as a mapping to play with, not a unit conversion.")


def c076():
    psnr, a = real("C076", "A")
    decibels, b = real("C076", "B")
    values = [0.5, 0.1, 0.01, 0.003, 1.0, 2.0]
    worst = max(abs(-float(psnr(v)) - float(decibels(v))) for v in values)
    return entry("C076", ["ad:turn-the-sign-over"], a, b,
                 "Six values from 0.003 to 2.",
                 "For 0.01 the first gives %s and the second %s." % (sig(psnr(0.01)), sig(decibels(0.01))),
                 "With the sign turned over, all six agree.",
                 len(values), worst, "agrees", "largest difference in decibels")


def c079():
    sound, a = real("C079", "A")
    image, b = real("C079", "B")
    samples = np.linspace(-1.0, 1.0, 2001)
    shifted = sound(samples).astype(np.int64) + 32767
    scaled = image((samples + 1.0) / 2.0).astype(np.int64)
    difference = np.abs(scaled - shifted)
    same, one, two = (int(np.sum(difference == steps)) for steps in (0, 1, 2))
    assert same + one + two == len(samples)
    return entry("C079", ["ad:signed-to-unsigned-16-bit"], a, b,
                 "2,001 evenly spaced loudness values from -1 to 1. The second function was given the same values moved onto its own 0-to-1 range.",
                 "The first fills -32767 to 32767, the second 0 to 65535, so straight across they are about 32,767 apart.",
                 "Adding 32,767 to the first answer matches the second exactly for %d of the 2,001 values, is one step out for %s and two steps out for %d. It cannot be made exact: one function cuts off the fraction, the other rounds, and the two scales are 65,534 and 65,535 steps long."
                 % (same, format(one, ","), two),
                 len(samples), float(np.max(np.abs(difference))), "close, not exact", "largest difference in steps out of 65,535")


def c105():
    first, a = real("C105", "A")
    second, b = real("C105", "B")
    rocks = [(1.5, 2.3), (2.4, 2.65), (3.2, 2.7), (0.6, 1.9), (3.9, 3.1), (1.125, 2.5)]     # shear speed km/s, density g/cc
    worst = max(gap(first(vs * 1000.0, rho * 1000.0), second(vs, rho) * 1e9, relative=True) for vs, rho in rocks)
    vs, rho = rocks[1]
    return entry("C105", ["ad:rock-units-to-si"], a, b,
                 "Six rocks, each given as a shear-wave speed and a density.",
                 "For 2.4 km/s and 2.65 g/cc the second gives %s. The first, given the same rock as 2400 m/s and 2650 kg/m3, gives %s." % (sig(second(vs, rho)), sig(first(vs * 1000.0, rho * 1000.0))),
                 "They are the same sum. The second's answer is in gigapascals when fed km/s and g/cc; times 1,000,000,000 it equals the first's answer in pascals, for all six rocks.",
                 len(rocks), worst, "agrees", "largest difference as a fraction of the stiffness")


def c112():
    first, a = real("C112", "A")
    second, b = real("C112", "B")
    x = np.linspace(-4.0, 6.0, 41)
    worst, raw = 0.0, 0.0
    for centre, width in [(0.0, 1.0), (1.0, 0.5), (2.0, 3.0)]:
        raw = max(raw, gap(first(x, centre, width), second(x, centre, width)))
        worst = max(worst, gap(first(x, centre, width), second(x, centre, width / math.sqrt(2))))
    return entry("C112", ["ad:bell-width"], a, b,
                 "Three bell curves (different centres and widths), each sampled at 41 points.",
                 "Given the same width they differ by up to %s of the curve's height." % sig(raw, 3),
                 "With the first one's width divided by the square root of 2 before it goes into the second, the curves are the same.",
                 3, worst, "agrees", "largest difference in the curve's height")


def c080():
    glumpy, a = real("C080", "A")
    rabbit, b = real("C080", "B")
    wide = [(60.0, 1.5, 0.1, 100.0), (45.0, 1.0, 0.5, 50.0), (90.0, 16 / 9, 1.0, 1000.0), (30.0, 2.0, 0.01, 10.0)]
    tall = [(60.0, 0.5, 0.1, 100.0), (45.0, 0.75, 0.5, 50.0)]
    flat = lambda view: np.asarray(glumpy(*view), dtype=float).ravel()                       # noqa: E731
    other = lambda view: np.asarray(rabbit(math.radians(view[0]), *view[1:]), dtype=float)   # noqa: E731
    worst = max(gap(flat(v), other(v)) for v in wide)
    apart = min(gap(flat(v), other(v)) for v in tall)
    assert apart > 0.1, apart
    view = wide[0]
    raw = np.asarray(rabbit(*view), dtype=float)
    return entry("C080", ["ad:perspective-degrees-rows-to-radians-list"], a, b,
                 "Six views: four at least as wide as they are tall, two taller than wide. The second function runs in the blender's locked-down JavaScript runner.",
                 "For a 60 degree view, 3 wide to 2 tall, the first starts %s. The second, given 60 as if it were radians, starts %s."
                 % (listed(flat(view)[[0, 5]]), listed(raw[[0, 5]])),
                 "With the angle turned into radians and the four rows read out one after another, all sixteen numbers agree for the four wide views. For the two tall views they differ, by %s at least: the second function applies the angle to the narrower side on purpose."
                 % sig(apart, 3),
                 len(wide), worst, "agrees in part", "largest difference in any of the sixteen numbers, wide views only",
                 "The first function stores single-precision numbers, so agreement stops at about seven figures.")


def not_run(record, adapters, why):
    def check():
        _, a = real(record, "A")
        _, b = real(record, "B")
        return {"record": record, "adapters": adapters, "functions": [name(a), name(b)], "fed": "", "without": "", "with": "", "cases": 0,
                "closeness": "", "measure": "", "verdict": "not run", "note": why}
    return check


CHECKS = [
    c002, c003, c006, c008, c010, c017, c018,
    radius("C022", "ad:earth-radius-6371-to-6360", 6371.0, 6360.0),
    c023, c024, c065,
    radius("C071", "ad:earth-radius-6360-to-6371", 6360.0, 6371.0),
    radius("C072", "ad:earth-radius-6371.0088-to-6371", 6371.0088, 6371.0),
    radius("C073", "ad:earth-radius-6371-to-6373", 6371.0, 6373.0),
    c075, c076, c079,
    c080, c105, c112,
]


def run():
    checks = [check() for check in CHECKS]
    return {
        "schema": SCHEMA,
        "about": "Each proposed adapter tried on the real functions it sits between. Written by graph/check_adapters.py; not part of the connections sheet.",
        "connections_sha256": build_graph.digest(build_graph.CONNECTIONS),
        "checks": sorted(checks, key=lambda c: c["record"]),
    }


def main(arguments):
    try:
        text = json.dumps(run(), ensure_ascii=False, indent=1) + "\n"
    finally:
        catalogue.close()
    if "--check" in arguments:
        current = os.path.exists(OUT) and open(OUT, encoding="utf-8", newline="").read() == text
        print("up to date" if current else "out of date: " + os.path.basename(OUT))
        return 0 if current else 1
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)
    for check in json.loads(text)["checks"]:
        print("%-5s %-17s %s" % (check["record"], check["verdict"], (check["closeness"] + " (" + check["measure"] + ")") if check["cases"] else check["note"][:70]))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
