"""Find functions from different repositories that behave alike, whatever they are called.

Every function that probe.py found a use for is run on the same battery of 24
inputs per shape of argument. What it answers is its fingerprint. Then:

  twins      two functions with the same answers on the same inputs
  reordered  the same answers once the arguments are swapped round
  rescaled   the same answers once the input is turned from degrees to radians
             or back, or answers that differ by one constant factor
  inverses   one function undoes the other

Nothing here decides that a pair means anything. It lists candidates with what
was seen; a person (or a careful reader) still has to open both functions.

Calls happen in a child process with nothing in reach (see sandbox.py), watched
by the parent exactly as in probe.py.

Run from the repository root, with the Python that has numpy:
    python -I blender/behaviour.py            fingerprints, then pairs
    python -I blender/behaviour.py --pairs    pair again from saved fingerprints
    python -I blender/behaviour.py --inverses search for inverse pairs (about half an hour;
                                              add --resume to carry on an interrupted search)
Writes blender/_work/behaviour.jsonl, behaviour_pairs.json, behaviour_inverses.jsonl
"""
import collections
import itertools
import json
import math
import mmap
import os
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.join(HERE, "_work")
HARVEST = os.path.join(WORK, "harvest.json")
PROBE = os.path.join(WORK, "probe.json")
LOG = os.path.join(WORK, "behaviour.jsonl")
PAIRS = os.path.join(WORK, "behaviour_pairs.json")
INV_LOG = os.path.join(WORK, "behaviour_inverses.jsonl")
INV_NOW = os.path.join(WORK, "behaviour_now.bin")
STALL_SECONDS = 8.0
FUNCTION_SECONDS = 5.0
N = 24

SINE = [0.0, 0.38, 0.71, 0.92, 1.0, 0.92, 0.71, 0.38, 0.0, -0.38, -0.71, -0.92, -1.0, -0.92, -0.71, -0.38]
BATTERY = {
    "int": [0, 1, 2, 3, 5, 7, 10, 12, 16, 21, 30, 45, 60, 69, 90, 100, 127, 180, 255, 256, 440, 1987, -1, -40],
    "float": [0.0, 0.25, 0.5, 1.0, 1.5, 2.0, 3.7, 6.0, 10.0, 22.0145, 37.2, 45.0, 51.4778, 83.633, 90.0, 120.0,
              180.0, 270.0, 359.9, 440.0, 1000.0, 5500.5, -0.5, -45.3],
    "str": ["f-round", "Hello World 42", "abc", "C4", "The quick brown fox", "#706167", "#abc", "ff8800", "A#3",
            "Bb2", "hello_world_again", "camelCaseName", "2024-03-15", "12:34:56", "3.14", "42", "-7", "ACGTTGCAAT",
            "a,b;c d", "  padded  ", "MiXeD cAsE", "path/to/file.txt", "x", "naive cafe 9"],
    "nums": [[3, 1, 4, 1, 5, 9, 2, 6], [0.1, 0.5, 0.9, 0.3], SINE, [1.0, 2.0, 2.0], [440.0, 880.0, 660.0],
             [51.4778, -0.0015], [255, 136, 0], [0.2, 0.4, 0.6], [112, 97, 103], [1, 0, 0], [0, 0, 1], [3, 4],
             [-1.5, 2.5], [35.7, 51.4], [1, 2, 3, 4], [0.5, 0.5, 0.5, 1.0], [10, 20, 30, 40, 50], [2, -3, 5, -7, 11],
             [0.0, 1.0], [60, 64, 67], [1, 1, 1], [100, 50], [0.3, 0.6, 0.1], [5, 3, 8, 1, 9, 2]],
    "strs": [["cave", "orbit", "moth"], ["a", "b", "c", "d"], ["C4", "E4", "G4"], ["one"], ["b", "a", "c", "a"],
             ["Hello", "World"], ["3", "1", "2"], ["red", "green", "blue"], ["x", "y"], ["alpha", "Beta", "GAMMA"],
             ["to", "be", "or", "not", "to", "be"], ["#ff8800", "#706167"]],
    "table": [[[1, 0], [0, 1]], [[0.1, 0.2], [0.3, 0.4], [0.5, 0.9]], [[2, 0, 1], [1, 3, 2], [1, 1, 4]],
              [[0, 0], [1, 2], [3, 1], [4, 4]], [[3, 4, 5], [6, 8, 10]], [[1, 2], [3, 4]], [[0, 1], [-1, 0]],
              [[51.5, -0.13], [48.86, 2.35]], [[1, 2, 3], [4, 5, 6], [7, 8, 10]], [[2, 1], [1, 3]],
              [[0, 0, 0], [1, 1, 1], [2, 0, 2]], [[5, 5], [5, 5], [1, 9]]],
    "dict": [{"a": 1, "b": 2}, {"x": 0.5, "y": 0.25}, {"x": 3, "y": 4, "z": 12}, {"r": 255, "g": 136, "b": 0},
             {"lat": 51.4778, "lon": -0.0015}, {"h": 120, "s": 0.5, "l": 0.5}, {"name": "moth", "size": 3},
             {"width": 640, "height": 480}],
}
STEP, OFFSET = [1, 5, 7, 11], [0, 3, 8, 13]
DEG, RAD = math.pi / 180.0, 180.0 / math.pi
NUMERIC = ("int", "float")


def arguments(combo, i):
    return [BATTERY[k][(i * STEP[j] + OFFSET[j]) % len(BATTERY[k])] for j, k in enumerate(combo)]


def variants(combo):
    """Ways of asking the same question differently: arguments swapped, angles converted."""
    out = [("base", None)]
    n = len(combo)
    if 2 <= n <= 4:
        for perm in itertools.permutations(range(n)):
            if perm != tuple(range(n)) and all(combo[perm[j]] == combo[j] for j in range(n)):
                out.append(("order", list(perm)))
    numeric = [j for j, k in enumerate(combo) if k in NUMERIC]
    if numeric and len(numeric) == n:
        for label, factor in (("deg->rad", DEG), ("rad->deg", RAD)):
            out.append((label, [factor] * n))
            if n > 1:
                for j in range(n):
                    out.append((label + " arg %d" % j, [factor if q == j else 1.0 for q in range(n)]))
    return out


def vary(args, variant):
    label, how = variant
    if label == "base":
        return args
    if label == "order":
        return [args[p] for p in how]
    return [a * f if f != 1.0 else a for a, f in zip(args, how)]


def chosen_signatures(record):
    """The argument shapes worth fingerprinting: no booleans, and no int/float mixtures of one shape."""
    groups = collections.OrderedDict()
    for sig in record["sigs"]:
        combo = tuple(sig["in"])
        if "bool" in combo or len(combo) > 4:
            continue
        groups.setdefault(tuple("float" if k == "int" else k for k in combo), []).append(combo)
    out = []
    for as_floats, combos in groups.items():
        pure = [c for c in combos if c == as_floats or all(k != "float" for k in c)]
        out.extend(pure if pure else combos[:1])
    return out[:10]


# ------------------------------------------------------------ canonical forms

def strict(value):
    """A value with the float noise rounded off, as JSON-ready data."""
    if isinstance(value, bool):
        return value
    if isinstance(value, (int, float)):
        if value != value:
            return "nan"
        if value in (float("inf"), float("-inf")):
            return "inf" if value > 0 else "-inf"
        if abs(value) < 1e-12:
            return 0
        rounded = float("%.6g" % value)
        return int(rounded) if rounded == int(rounded) and abs(rounded) < 1e15 else rounded
    if isinstance(value, str):
        return value
    if isinstance(value, (list, tuple)):
        return [strict(v) for v in value]
    if isinstance(value, dict):
        return {str(k): strict(v) for k, v in value.items()}
    return None


def leaves(value, out):
    if isinstance(value, list):
        for v in value:
            leaves(v, out)
    elif isinstance(value, dict):
        for v in value.values():
            leaves(v, out)
    else:
        out.append(value)
    return out


def flat(value):
    """The same value with its packaging thrown away: just the leaves, in order."""
    return json.dumps(leaves(value, []))


def loose(value):
    """Leaves only, text lower-cased and trimmed, numbers to five figures, true/false as 1/0."""
    out = []
    for v in leaves(value, []):
        if isinstance(v, bool):
            v = int(v)
        if isinstance(v, str):
            v = v.strip().lower().lstrip("#")
        elif isinstance(v, (int, float)):
            v = float("%.5g" % v)
            v = int(v) if v == int(v) and abs(v) < 1e15 else v
        out.append(v)
    return json.dumps(out)


# ------------------------------------------------------------------ child

def child(start):
    sys.path.insert(0, HERE)
    import sandbox
    sys.setrecursionlimit(400)
    functions = json.load(open(HARVEST, encoding="utf-8"))["functions"]
    records = {r["id"]: r for r in json.load(open(PROBE, encoding="utf-8"))["records"]}
    bridge = sandbox.NodeBridge(timeout_ms=1500)
    with open(LOG, "a", encoding="utf-8") as log:
        for function in functions:
            fid = function["id"]
            if fid < start or not records.get(fid, {}).get("sigs"):
                continue
            log.write(json.dumps({"begin": fid}) + "\n")
            log.flush()
            try:
                fn = sandbox.load(function, bridge)
            except Exception:  # noqa: BLE001
                log.write(json.dumps({"id": fid, "prints": []}) + "\n")
                continue
            began, prints = time.time(), []
            for combo in chosen_signatures(records[fid]):
                for variant in variants(combo):
                    if time.time() - began > FUNCTION_SECONDS:
                        break
                    answers = []
                    for i in range(N):
                        try:
                            value = fn(*json.loads(json.dumps(vary(arguments(combo, i), variant))))
                        except BaseException as exc:  # noqa: BLE001
                            if isinstance(exc, (KeyboardInterrupt, SystemExit)):
                                raise
                            answers.append(None)
                            continue
                        if value is None or not sandbox.tame(value):
                            answers.append(None)
                            continue
                        text = json.dumps(strict(value), sort_keys=False)
                        answers.append(text if len(text) <= 400 else None)
                    good = [a for a in answers if a is not None]
                    if len(good) >= 8 and len(set(good)) >= 4:
                        prints.append({"in": list(combo), "variant": variant[0], "how": variant[1], "out": answers})
            log.write(json.dumps({"id": fid, "prints": prints}) + "\n")
            log.flush()
        log.write(json.dumps({"finished": True}) + "\n")


def watch(command, log, begin_key):
    """Run the child, restarting it past whatever function it hangs or dies in. Returns those ids."""
    start, hung, restarts = 0, [], 0
    while True:
        proc = subprocess.Popen(command + [str(start)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        last_size, last_change = -1, time.time()
        while proc.poll() is None:
            time.sleep(0.25)
            size = os.path.getsize(log)
            if size != last_size:
                last_size, last_change = size, time.time()
            elif time.time() - last_change > STALL_SECONDS:
                proc.kill()
                break
        proc.wait()
        lines = [json.loads(l) for l in open(log, encoding="utf-8") if l.strip()]
        if lines and lines[-1].get("finished"):
            return hung
        begun = [l[begin_key] for l in lines if begin_key in l]
        done = {l["id"] for l in lines if "id" in l}
        stuck = begun[-1] if begun else start
        if stuck not in done:
            hung.append(stuck)
            with open(log, "a", encoding="utf-8") as fh:
                fh.write(json.dumps({"id": stuck, "prints": [], "hung": True}) + "\n")
        start, restarts = stuck + 1, restarts + 1
        if restarts > 400:
            return hung


def fingerprint():
    open(LOG, "w").close()
    hung = watch([sys.executable, "-I", os.path.abspath(__file__), "--child"], LOG, "begin")
    done = [json.loads(l) for l in open(LOG, encoding="utf-8") if l.strip() and '"id"' in l]
    print(f"{len(done)} functions fingerprinted, {sum(len(d['prints']) for d in done)} fingerprints, "
          f"{len(hung)} hung on the new inputs: {hung}")


# ------------------------------------------------------------------ pairs

def load_prints():
    entries = []
    for line in open(LOG, encoding="utf-8"):
        if not line.strip():
            continue
        rec = json.loads(line)
        for p in rec.get("prints", []):
            values = [None if a is None else json.loads(a) for a in p["out"]]
            entries.append({"id": rec["id"], "in": tuple(p["in"]), "variant": p["variant"], "how": p["how"],
                            "values": values, "loose": [None if v is None else loose(v) for v in values]})
    return entries


def echoes(entry):
    """How many answers are just one of the arguments handed back."""
    n = 0
    for i, value in enumerate(entry["values"]):
        if value is None:
            continue
        args = vary(arguments(entry["in"], i), (entry["variant"], entry["how"]))
        if any(loose(strict(a)) == entry["loose"][i] for a in args) or loose(strict(args)) == entry["loose"][i]:
            n += 1
    return n


def scalar(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


def affine(entry):
    """True when a one-number function is a straight line in its input (every unit conversion is)."""
    if len(entry["in"]) != 1 or entry["in"][0] not in NUMERIC:
        return False
    pts = [(arguments(entry["in"], i)[0], v) for i, v in enumerate(entry["values"]) if scalar(v)]
    if len(pts) < 6:
        return False
    (x0, y0), (x1, y1) = pts[0], pts[-1]
    if x0 == x1:
        return False
    slope = (y1 - y0) / (x1 - x0)
    return all(abs(y - (y0 + slope * (x - x0))) <= 1e-4 * max(1.0, abs(y)) for x, y in pts)


def pair_up():
    functions = {f["id"]: f for f in json.load(open(HARVEST, encoding="utf-8"))["functions"]}
    entries = load_prints()
    groups = collections.defaultdict(list)
    for index, e in enumerate(entries):
        groups[e["in"]].append(index)
    found = {}

    def keep(kind, a, b, detail):
        ea, eb = entries[a], entries[b]
        fa, fb = functions[ea["id"]], functions[eb["id"]]
        if fa["repo"] == fb["repo"]:
            return
        key = (kind.split(":")[0], min(ea["id"], eb["id"]), max(ea["id"], eb["id"]))
        rank = (ea["variant"] == "base" and eb["variant"] == "base", detail["agree"])
        if key in found and found[key]["rank"] >= list(rank):
            return
        shown = []
        for i in range(N):
            if ea["values"][i] is not None and eb["values"][i] is not None and len(shown) < 3:
                shown.append([json.dumps(arguments(ea["in"], i))[:70], json.dumps(ea["values"][i])[:70], json.dumps(eb["values"][i])[:70]])
        found[key] = dict(detail, kind=kind, rank=list(rank), a=ea["id"], b=eb["id"], combo=list(ea["in"]),
                          variant_a=ea["variant"], how_a=ea["how"], variant_b=eb["variant"], how_b=eb["how"], shown=shown)

    for combo, members in groups.items():
        # Twins: count, input by input, who gave the same answer.
        counts = collections.Counter()
        for i in range(N):
            buckets = collections.defaultdict(list)
            for index in members:
                if entries[index]["loose"][i] is not None:
                    buckets[entries[index]["loose"][i]].append(index)
            for bucket in buckets.values():
                if not 2 <= len(bucket) <= 150:
                    continue
                for x in range(len(bucket)):
                    for y in range(x + 1, len(bucket)):
                        a, b = bucket[x], bucket[y]
                        if entries[a]["id"] != entries[b]["id"] and "base" in (entries[a]["variant"], entries[b]["variant"]):
                            counts[(a, b)] += 1
        for (a, b), agree in counts.items():
            if agree < 8:
                continue
            ea, eb = entries[a], entries[b]
            both = [i for i in range(N) if ea["loose"][i] is not None and eb["loose"][i] is not None]
            same = [i for i in both if ea["loose"][i] == eb["loose"][i]]
            if len(same) < 0.6 * len(both) or len({ea["loose"][i] for i in same}) < 5:
                continue
            if echoes(ea) > 0.5 * len(both) or echoes(eb) > 0.5 * len(both):
                continue
            only_a = sum(1 for i in range(N) if ea["loose"][i] is not None and eb["loose"][i] is None)
            only_b = sum(1 for i in range(N) if eb["loose"][i] is not None and ea["loose"][i] is None)
            exact = all(json.dumps(ea["values"][i]) == json.dumps(eb["values"][i]) for i in same)
            differ = [i for i in both if i not in same][:3]
            kind = "twin" if len(same) == len(both) else "near"
            if not (ea["variant"] == "base" and eb["variant"] == "base"):
                moved = ea if ea["variant"] != "base" else eb
                kind += ":" + ("reordered" if moved["variant"] == "order" else "rescaled input")
            keep(kind, a, b, {"agree": len(same), "both": len(both), "only_a": only_a, "only_b": only_b,
                              "same_packaging": exact,
                              "differ": [[json.dumps(arguments(combo, i))[:70], json.dumps(ea["values"][i])[:70], json.dumps(eb["values"][i])[:70]] for i in differ]})

        # Answers that differ by one constant factor (kilometres and miles, say).
        base = [index for index in members if entries[index]["variant"] == "base"
                and sum(1 for v in entries[index]["values"] if scalar(v)) >= 10 and not affine(entries[index])]
        for x in range(len(base)):
            ea = entries[base[x]]
            for y in range(x + 1, len(base)):
                eb = entries[base[y]]
                if ea["id"] == eb["id"]:
                    continue
                ratios = []
                for va, vb in zip(ea["values"], eb["values"]):
                    if scalar(va) and scalar(vb) and va != 0 and vb != 0:
                        ratios.append(va / vb)
                        if len(ratios) > 1 and abs(ratios[-1] - ratios[0]) > 2e-4 * abs(ratios[0]):
                            break
                else:
                    if len(ratios) >= 10 and abs(ratios[0] - 1.0) > 2e-5:
                        distinct = {v for v in ea["values"] if scalar(v)}
                        if len(distinct) >= 6:
                            keep("scaled", base[x], base[y], {"agree": len(ratios), "both": len(ratios), "factor": ratios[0]})

    out = []
    for item in found.values():
        fa, fb = functions[item["a"]], functions[item["b"]]
        item["A"] = {k: fa[k] for k in ("repo", "name", "shelf", "lang", "params", "file", "line")}
        item["B"] = {k: fb[k] for k in ("repo", "name", "shelf", "lang", "params", "file", "line")}
        item["same_text"] = " ".join(fa["source"].split()) == " ".join(fb["source"].split())
        out.append(item)
    out.sort(key=lambda p: (p["kind"], p["A"]["shelf"] == p["B"]["shelf"], -p["agree"]))
    json.dump(out, open(PAIRS, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print(f"{len(entries)} fingerprints in {len(groups)} shapes; candidate pairs:",
          dict(collections.Counter(p["kind"] for p in out)))


# --------------------------------------------------------------- inverses

def inverse_child(start):
    """For every one-to-one function f and every function g that takes what f gives: is g(f(x)) == x?"""
    sys.path.insert(0, HERE)
    import sandbox
    sys.setrecursionlimit(400)
    functions = json.load(open(HARVEST, encoding="utf-8"))["functions"]
    records = {r["id"]: r for r in json.load(open(PROBE, encoding="utf-8"))["records"]}
    bridge = sandbox.NodeBridge(timeout_ms=1500)
    forward = []   # (id, combo, [(args, answer)])
    for e in load_prints():
        if e["variant"] != "base":
            continue
        pairs = [(arguments(e["in"], i), v) for i, v in enumerate(e["values"]) if v is not None]
        target = [flat(strict(a[0] if len(a) == 1 else a)) for a, _ in pairs]
        if len(set(target)) < 8 or len({flat(v) for _, v in pairs}) != len(set(target)):
            continue   # not one-to-one on what we tried: nothing can undo it
        if sum(1 for t, (_, v) in zip(target, pairs) if t == flat(v)) > len(pairs) / 2:
            continue   # hands its input back
        if len(e["in"]) > 1 and not all(k in NUMERIC for k in e["in"]):
            continue
        forward.append((e["id"], e["in"], pairs, target, sandbox.kind(pairs[0][1])))
    takes = collections.defaultdict(set)   # kind -> ids of functions with a one-argument signature of that kind
    arity = collections.defaultdict(set)   # n -> ids of functions taking n numbers
    for fid, rec in records.items():
        for sig in rec["sigs"]:
            if len(sig["in"]) == 1:
                takes[sig["in"][0]].add(fid)
            elif all(k in NUMERIC for k in sig["in"]):
                arity[len(sig["in"])].add(fid)
    file = open(INV_NOW, "r+b")
    now = mmap.mmap(file.fileno(), 16)
    loaded = {}
    with open(INV_LOG, "a", encoding="utf-8") as log:
        for g in functions:
            gid = g["id"]
            if gid < start or not records.get(gid, {}).get("sigs"):
                continue
            log.write(json.dumps({"begin": gid}) + "\n")
            log.flush()
            try:
                gfn = sandbox.load(g, bridge)
            except Exception:  # noqa: BLE001
                continue
            began = time.time()
            for fid, combo, pairs, target, out_kind in forward:
                if functions[fid]["repo"] == g["repo"]:
                    continue
                splat = out_kind == "nums" and len(pairs[0][1]) in (2, 3, 4) and gid in arity[len(pairs[0][1])] \
                    and all(isinstance(v, list) and len(v) == len(pairs[0][1]) for _, v in pairs)
                whole = any(gid in takes[k] for k in sandbox.FITS.get(out_kind, ()))
                for mode in (["whole"] if whole else []) + (["splat"] if splat else []):
                    good = 0
                    for n, ((_, value), want) in enumerate(zip(pairs, target)):
                        now[0:8] = (int(time.time() * 1000)).to_bytes(8, "little")
                        try:
                            back = gfn(*json.loads(json.dumps(value))) if mode == "splat" else gfn(json.loads(json.dumps(value)))
                        except BaseException as exc:  # noqa: BLE001
                            if isinstance(exc, (KeyboardInterrupt, SystemExit)):
                                raise
                            back = None
                        if back is None or not sandbox.tame(back) or flat(strict(back)) != want:
                            if n < 2:
                                break
                        else:
                            good += 1
                    if good >= max(8, int(0.8 * len(pairs))):
                        log.write(json.dumps({"f": fid, "g": gid, "combo": list(combo), "mode": mode, "good": good, "of": len(pairs),
                                              "example": [json.dumps(pairs[1][0])[:80], json.dumps(pairs[1][1])[:80]]}) + "\n")
                        log.flush()
                if time.time() - began > 60:
                    break
            log.write(json.dumps({"id": gid}) + "\n")
            log.flush()
        log.write(json.dumps({"finished": True}) + "\n")


def inverses(resume=False):
    start, hung = 0, []
    if resume and os.path.exists(INV_LOG):   # carry on after the last function an interrupted run began
        begun = [json.loads(l)["begin"] for l in open(INV_LOG, encoding="utf-8") if l.startswith('{"begin"')]
        start = begun[-1] + 1 if begun else 0
    else:
        open(INV_LOG, "w").close()
    if not os.path.exists(INV_NOW):
        with open(INV_NOW, "wb") as fh:
            fh.write(b"\0" * 16)
    while True:
        with open(INV_NOW, "r+b") as fh:   # never truncated: Windows refuses that while a killed child's map lingers
            fh.write(b"\0" * 16)
        proc = subprocess.Popen([sys.executable, "-I", os.path.abspath(__file__), "--inverse-child", str(start)],
                                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        last, since = None, time.time()
        while proc.poll() is None:
            time.sleep(0.5)
            with open(INV_NOW, "rb") as fh:
                stamp = fh.read(8)
            size = os.path.getsize(INV_LOG)
            if (stamp, size) != last:
                last, since = (stamp, size), time.time()
            elif time.time() - since > (STALL_SECONDS if any(stamp) else 90.0):   # loading comes before the first call
                proc.kill()
                break
        proc.wait()
        lines = [json.loads(l) for l in open(INV_LOG, encoding="utf-8") if l.strip()]
        if lines and lines[-1].get("finished"):
            break
        begun = [l["begin"] for l in lines if "begin" in l]
        stuck = begun[-1] if begun else start
        hung.append(stuck)
        start = stuck + 1
        if len(hung) > 300:
            break
    lines = [json.loads(l) for l in open(INV_LOG, encoding="utf-8") if l.strip()]
    print(f"{sum(1 for l in lines if 'f' in l)} round trips found; {len(hung)} functions set aside for hanging: {hung}")


if __name__ == "__main__":
    if len(sys.argv) >= 3 and sys.argv[1] == "--child":
        child(int(sys.argv[2]))
    elif len(sys.argv) >= 3 and sys.argv[1] == "--inverse-child":
        inverse_child(int(sys.argv[2]))
    elif "--inverses" in sys.argv:
        inverses(resume="--resume" in sys.argv)
    elif "--pairs" in sys.argv:
        pair_up()
    else:
        fingerprint()
        pair_up()
