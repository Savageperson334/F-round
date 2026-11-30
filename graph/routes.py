"""Work out where one function's answer could go next.

The sheet records sixteen places where one function's output was fed into another. This
module asks what else follows from what is already written down, and labels every answer
by what it rests on. It finds no new facts: it combines the sheet's records with the
hand-written vocabulary (data/concepts.json) by three plain rules.

A link from function A to function B is listed when

  * the sheet has a "Feeds directly" record from A to B                  ("on the sheet"), or
  * the sheet files A and B as the same quantity in different conventions, and the adapter
    between them was tried on that very pair                             ("tried on this pair"), or
  * the sheet says A' feeds B and that A is the same calculation as A', or the same with
    the two B's                                                          ("follows from two records"), or
  * the vocabulary says A's answer is written the way B expects          ("fits"), or
  * it would be, after one or two adapters                               ("fits with an adapter").

Everything but the first is a lead: something worth trying, not something checked. Nothing
is run here. try_routes.py runs the ones it can.

A "Same word, different quantity" record between A and B removes the link: that is the
sheet saying it runs and means nothing.
"""
import ast
import hashlib
import os
import re

GRADES = [
    ("sheet", "On the sheet", "The sheet has a record of one feeding the other."),
    ("pair", "Tried on this pair", "The sheet files these two as the same quantity written differently, and the adapter between them was tried on these two functions."),
    ("implied", "Follows from two records", "One sheet record says a function feeds the second; another says the first is the same calculation as that function. Nobody has fed these two together."),
    ("fits", "Fits by the vocabulary", "The hand-written vocabulary says the first one's answer is written the way the second expects. Nobody has fed these two together."),
    ("adapter", "Fits with an adapter", "It would fit after the named conversion. Nobody has fed these two together."),
]
GRADE_ORDER = [g[0] for g in GRADES]
MAX_ADAPTERS = 2


def arguments(root, berry, name):
    """A function's argument names, read from its copy in blender/berries without running it.
    Returns [{"name", "optional"}], or None when they cannot be read."""
    if not berry:
        return None
    path = os.path.join(root, *berry.split("/"))
    try:
        with open(path, encoding="utf-8") as fh:
            text = fh.read()
    except OSError:
        return None
    if berry.endswith(".py"):
        try:
            tree = ast.parse(text)
        except SyntaxError:
            return None
        found = [n for n in ast.walk(tree) if isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef)) and n.name == name]
        if not found:
            return None
        spec = found[-1].args
        plain = spec.posonlyargs + spec.args
        first_default = len(plain) - len(spec.defaults)
        out = [{"name": a.arg, "optional": i >= first_default} for i, a in enumerate(plain)]
        out += [{"name": a.arg, "optional": d is not None} for a, d in zip(spec.kwonlyargs, spec.kw_defaults)]
        return out
    for pattern in (r"function\s+%s\s*\(([^)]*)\)" % re.escape(name),
                    r"(?:const|let|var)\s+%s\s*=\s*(?:async\s*)?(?:function\s*)?\(([^)]*)\)" % re.escape(name),
                    r"(?:const|let|var)\s+%s\s*=\s*(?:async\s*)?([A-Za-z_$][\w$]*)\s*=>" % re.escape(name)):
        found = re.search(pattern, text)
        if found:
            parts = [p.strip() for p in found.group(1).split(",") if p.strip()]
            if any(p.startswith(("{", "[", "...")) for p in parts):
                return None
            return [{"name": p.split("=")[0].strip(), "optional": "=" in p} for p in parts]
    return None


def find(graph, root):
    """Add graph["routes"]. Needs graph["curated"]."""
    curated = graph["curated"]
    nodes = {n["id"]: n for n in graph["nodes"]}
    conventions = {c["id"]: c for c in curated["conventions"]}
    adapters = {a["id"]: a for a in curated["adapters"]}
    described = curated["functions"]
    checks = curated["checks"]
    by_kind = {}
    for edge in graph["edges"]:
        by_kind.setdefault(edge["kind"], []).append(edge)
    feeds = by_kind.get("Feeds directly", [])
    traps = {frozenset((e["source"], e["target"])): e["id"] for e in by_kind.get("Same word, different quantity", [])}
    inverse = {frozenset((e["source"], e["target"])): e["id"] for e in by_kind.get("Inverse pair", [])}

    signature = {}

    def ports(fn):
        if fn not in signature:
            signature[fn] = arguments(root, nodes[fn]["berry"], nodes[fn]["label"])
        return signature[fn]

    links = {}

    def link(a, b, path, grade, records, why):
        if a == b:
            return
        key = (a, b, tuple(path))
        entry = links.setdefault(key, {"from": a, "to": b, "adapters": list(path), "bases": []})
        if not any(base["grade"] == grade and base["records"] == sorted(records) for base in entry["bases"]):
            entry["bases"].append({"grade": grade, "records": sorted(records), "why": why})

    # 1. The sheet's own feeds.
    for e in feeds:
        link(e["source"], e["target"], [], "sheet", [e["id"]], "%s: %s" % (e["id"], e["record"]["Plug together as-is?"]))

    # 2. A convention record whose adapter was tried on exactly this pair, read as producer into consumer.
    for record, check in checks.items():
        e = next(x for x in graph["edges"] if x["id"] == record)
        a, b = described.get(e["source"]), described.get(e["target"])
        if not a or not b or check["verdict"] == "not run":
            continue
        if a["gives"] and b["takes"] and conventions[a["gives"]]["quantity"] in {conventions[t]["quantity"] for t in b["takes"]}:
            link(e["source"], e["target"], check["adapters"], "pair", [record],
                 "%s says these do not plug together as they are; the adapter was tried on these two and the verdict was: %s." % (record, check["verdict"]))

    # 3. Substitution: a twin of the producer, or of the consumer, in a checked feed.
    twins = {}
    for e in by_kind.get("Same calculation", []):
        twins.setdefault(e["source"], []).append((e["target"], e))
        twins.setdefault(e["target"], []).append((e["source"], e))
    fed = {(e["source"], e["target"]) for e in feeds}
    for e in feeds:
        for twin, same in twins.get(e["source"], []):
            if (twin, e["target"]) not in fed:
                link(twin, e["target"], [], "implied", [e["id"], same["id"]],
                     "%s: %s feeds %s. %s: %s is the same calculation as %s. On using one in place of the other, the sheet says: “%s”" % (
                         e["id"], nodes[e["source"]]["label"], nodes[e["target"]]["label"], same["id"], nodes[twin]["label"],
                         nodes[e["source"]]["label"], same["record"]["Plug together as-is?"]))
        for twin, same in twins.get(e["target"], []):
            if (e["source"], twin) not in fed:
                link(e["source"], twin, [], "implied", [e["id"], same["id"]],
                     "%s: %s feeds %s. %s: %s is the same calculation as %s. On using one in place of the other, the sheet says: “%s”" % (
                         e["id"], nodes[e["source"]]["label"], nodes[e["target"]]["label"], same["id"], nodes[twin]["label"],
                         nodes[e["target"]]["label"], same["record"]["Plug together as-is?"]))

    # 4 and 5. The vocabulary: the same way of writing, or reachable by adapters.
    reach = {}
    for start in conventions:
        seen, frontier = {start: []}, [start]
        for _ in range(MAX_ADAPTERS):
            following = []
            for at in frontier:
                for adapter in conventions[at]["adapters_from_here"]:
                    to = adapters[adapter]["to"]
                    if to not in seen:
                        seen[to] = seen[at] + [adapter]
                        following.append(to)
            frontier = following
        reach[start] = seen
    for a, entry in described.items():
        if not entry["gives"]:
            continue
        for target, path in reach[entry["gives"]].items():
            for b in conventions[target]["taken_by"]:
                if path:
                    link(a, b, path, "adapter", [], "%s gives its answer as “%s”; %s expects “%s”." % (
                        nodes[a]["label"], conventions[entry["gives"]]["label"], nodes[b]["label"], conventions[target]["label"]))
                else:
                    link(a, b, [], "fits", [], "Both are written as “%s”." % conventions[target]["label"])

    # Tidy: drop traps, merge a link with adapters into the same pair's tried version, describe each.
    out = []
    tried_pairs = {(a, b) for (a, b, _), entry in links.items() if any(base["grade"] == "pair" for base in entry["bases"])}
    for (a, b, path), entry in links.items():
        if frozenset((a, b)) in traps:
            continue
        if (a, b) in tried_pairs and not any(base["grade"] == "pair" for base in entry["bases"]):
            continue              # the same pair is already listed with the adapter that was tried on it
        entry["bases"].sort(key=lambda base: GRADE_ORDER.index(base["grade"]))
        entry["grade"] = entry["bases"][0]["grade"]
        entry["id"] = "L:" + hashlib.sha1(("%s|%s|%s" % (a, b, ",".join(path))).encode("utf-8")).hexdigest()[:10]
        entry["records"] = sorted({r for base in entry["bases"] for r in base["records"]})
        entry["cross_shelf"] = nodes[a]["shelf"] != nodes[b]["shelf"]
        entry["same_repository"] = nodes[a]["repository"] == nodes[b]["repository"]
        flags = []
        gives_a = described.get(a, {}).get("gives")
        gives_b = described.get(b, {}).get("gives")
        takes_a = described.get(a, {}).get("takes", [])
        passed_through = ([gives_a] if gives_a else []) + [adapters[x]["to"] for x in path]
        if frozenset((a, b)) in inverse:
            flags.append("round trip: %s files these two as an inverse pair" % inverse[frozenset((a, b))])
        elif gives_b and gives_b in takes_a:
            flags.append("round trip: the second gives back what the first was given")
        if path and gives_b and gives_b in passed_through:
            flags.append("there and back: the adapter converts the answer and the second function converts it back")
        if any(adapters[x]["to"] in takes_a for x in path):
            flags.append("there and back: the adapter undoes what the first function did")
        if entry["same_repository"]:
            flags.append("both are in the same repository")
        entry["flags"] = flags
        entry["plain"] = not flags
        listed = ports(b)
        fills = described.get(b, {}).get("fills", [])
        required = [p["name"] for p in listed or [] if not p["optional"]]
        if fills and listed is not None and not set(fills) <= {p["name"] for p in listed}:
            raise ValueError("concepts.json, %s: 'fills' names %s, but %s takes %s" % (
                described[b]["named_as"], ", ".join(fills), nodes[b]["label"], ", ".join(p["name"] for p in listed)))
        if not fills and len(required) == 1:
            fills = required              # only one thing it could go into
        entry["arguments"] = listed
        entry["fills"] = fills
        entry["still_needed"] = [name for name in required if name not in fills] if listed is not None and fills else None
        entry["adapter_states"] = [adapter_state(adapters[x], checks) for x in path]
        entry["trial"] = None
        out.append(entry)
    out.sort(key=lambda e: (GRADE_ORDER.index(e["grade"]), nodes[e["from"]]["repository"].lower(), nodes[e["from"]]["label"],
                            nodes[e["to"]]["repository"].lower(), nodes[e["to"]]["label"], e["adapters"]))

    # Where an answer goes nowhere: producers nothing on the sheet can take.
    leaving = {e["from"] for e in out}
    dead_ends = []
    for fn, entry in described.items():
        if entry["gives"] and fn not in leaving:
            dead_ends.append({"function": fn, "gives": entry["gives"],
                              "why": "Nothing described so far expects “%s”, and no adapter leads from it to something that is expected." % conventions[entry["gives"]]["label"]})
    dead_ends.sort(key=lambda d: (conventions[d["gives"]]["quantity"], nodes[d["function"]]["repository"].lower(), nodes[d["function"]]["label"]))

    # Experiments: several answers into one function, or one answer into several.
    experiments = []
    plain = [e for e in out if e["plain"]]

    def gather(kind, key, other):
        groups = {}
        for e in plain:
            groups.setdefault(e[key], []).append(e)
        for centre, members in groups.items():
            repositories = {nodes[e[other]]["repository"] for e in members}
            if len(repositories) < 2:
                continue
            everyone = [centre] + sorted({e[other] for e in members})
            grades = {grade: sum(1 for e in members if e["grade"] == grade) for grade in GRADE_ORDER}
            experiments.append({
                "id": "X:%s:%s" % ("into" if kind == "many into one" else "from", hashlib.sha1(centre.encode("utf-8")).hexdigest()[:10]),
                "kind": kind, "centre": centre, "links": [e["id"] for e in members], "functions": everyone,
                "score": {
                    "functions": len(everyone),
                    "repositories": len({nodes[f]["repository"] for f in everyone}),
                    "shelves": len({nodes[f]["shelf"] for f in everyone}),
                    "links": len(members),
                    "links_on_the_sheet": grades["sheet"],
                    "links_tried_on_the_pair": grades["pair"],
                    "links_never_fed_together": grades["implied"] + grades["fits"] + grades["adapter"],
                    "adapters_needed": sum(1 for e in members if e["adapters"]),
                },
            })

    gather("many into one", "to", "from")
    gather("one into many", "from", "to")
    experiments.sort(key=lambda x: (-x["score"]["shelves"], -x["score"]["repositories"], -x["score"]["links"], x["id"]))

    # Longer routes: how far can an answer travel? Bounded, no function twice.
    following = {}
    for e in out:
        following.setdefault(e["from"], []).append(e)
    longer = []

    def walk(path_links, visited):
        last = path_links[-1]
        for e in following.get(last["to"], []):
            if e["to"] in visited:
                continue
            route = path_links + [e]
            longer.append(route)
            if len(route) < 3:
                walk(route, visited | {e["to"]})

    for e in out:
        walk([e], {e["from"], e["to"]})
    longer_plain = [route for route in longer if all(e["plain"] for e in route)]

    counts = {grade: sum(1 for e in out if e["grade"] == grade) for grade in GRADE_ORDER}
    graph["routes"] = {
        "about": "Where one function's answer could go next, worked out by rule from the sheet and the hand-written vocabulary. "
                 "Only the links graded 'on the sheet' are checked connections. The rest are leads.",
        "grades": [{"grade": g, "label": label, "means": means} for g, label, means in GRADES],
        "counts_not_counted_as_checked_records": {
            "links": len(out), "by_grade": counts,
            "plain_links": len(plain), "flagged_links": len(out) - len(plain),
            "new_plain_links_not_on_the_sheet": sum(1 for e in plain if e["grade"] not in ("sheet", "pair")),
            "experiments": len(experiments), "dead_ends": len(dead_ends),
            "routes_of_three_or_more_functions": len(longer),
            "of_those_without_a_round_trip_or_repeat": len(longer_plain),
        },
        "links": out,
        "experiments": experiments,
        "dead_ends": dead_ends,
        "longer_routes_without_a_round_trip": [[e["id"] for e in route] for route in longer_plain],
    }
    return graph


def adapter_state(adapter, checks):
    verdicts = [checks[record]["verdict"] for record in adapter["tried_on"]]
    if not verdicts:
        return "catalogue" if adapter["done_by"] else "none"
    if "agrees in part" in verdicts:
        return "part"
    if "close, not exact" in verdicts:
        return "close"
    if all(v == "not run" for v in verdicts):
        return "notrun"
    return "agrees"
