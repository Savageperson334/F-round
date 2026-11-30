"""Turn the checked-connections sheet into the graph the page in this folder draws.

Reads   data/F_ROUND_CONNECTIONS.csv   one row per checked connection (the authority)
        data/F_ROUND_MASTER_4100.csv   each repository's address, shelf and description
        graph/data/concepts.json       the hand-written vocabulary: ideas, quantities, conventions, adapters (optional)
        graph/data/adapters.checked.json   what check_adapters.py found when it tried each adapter (optional)
        graph/data/routes.tried.json       what try_routes.py found when it fed each new lead together (optional)
        graph/data/experiments.json        the hand-written models that can be opened in 3D (optional)
        fieldlab/bundles/*/bundle.json     what each of those models wrote for the viewer, if it is there
Writes  graph/data/graph.generated.json   the graph, for anything that wants to read it
        graph/data/graph.generated.js     the same, as a script the page loads (so it opens by double-click)
        graph/data/graph.report.txt       counts, warnings and the plan's named checks

It only ever writes inside graph/data. Nothing is added to what the sheet says: every
edge is one row, kept whole, and the only things worked out here are labelled as such
(which way an edge points, whether it counts as data flow, the first word of the
"plug together" answer). The same inputs always give byte-for-byte the same output.

The hand-written vocabulary is folded in under its own key, "curated", and is never mixed
into the edges or their count: the sheet's records stay exactly the sheet's.

Run from the repository root:

    python -I graph/build_graph.py            rebuild
    python -I graph/build_graph.py --check    fail if the files on disk are not what a rebuild would write
"""
import csv
import hashlib
import json
import os
import re
import sys
from urllib.parse import quote

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CONNECTIONS = os.path.join(ROOT, "data", "F_ROUND_CONNECTIONS.csv")
MASTER = os.path.join(ROOT, "data", "F_ROUND_MASTER_4100.csv")
OUT = os.path.join(HERE, "data")
CONCEPTS = os.path.join(OUT, "concepts.json")
CHECKS = os.path.join(OUT, "adapters.checked.json")
TRIED = os.path.join(OUT, "routes.tried.json")
EXPERIMENTS = os.path.join(OUT, "experiments.json")
sys.path.insert(0, HERE)
import routes  # noqa: E402

SCHEMA = 4
TRIAL_VERDICTS = ("agrees", "agrees in part", "fails", "not run")
ROLES = ("does", "uses")
NATURES = {"unit": "a change of unit", "frame": "a change of axes or starting direction", "order": "a change of order",
           "constant": "a different constant", "sign": "a change of sign", "partial": "works only in part",
           "lossy": "close but never exact", "creative": "a mapping to play with, not a unit conversion"}
VERDICTS = ("agrees", "agrees in part", "close, not exact", "not run")
COLUMNS = ["ID", "Kind", "Repo A", "Function A", "Shelf A", "Repo B", "Function B", "Shelf B", "What they share",
           "Plug together as-is?", "What was checked", "Why it matters", "Found by", "Checked", "Source A", "Source B", "Your notes"]
# direction: which way the sheet's wording runs.  data_flow: may a path follow this edge as "output into input"?
KINDS = {
    "Feeds directly": {"direction": "A_to_B", "data_flow": True},
    "Same calculation": {"direction": "none", "data_flow": False},
    "Same quantity, different convention": {"direction": "none", "data_flow": False},
    "Inverse pair": {"direction": "A_then_B", "data_flow": True},
    "Same word, different quantity": {"direction": "none", "data_flow": False},
}
SOURCE = re.compile(r"^(?P<file>.+?)(?: line (?P<line>\d+)| \((?P<notebook>notebook)\))?(?:, blender/berries/(?P<berry>[\w.$-]+))?$")
LANGUAGES = {".py": "Python", ".ipynb": "Python (notebook)", ".js": "JavaScript", ".mjs": "JavaScript", ".cjs": "JavaScript",
             ".jsx": "JavaScript", ".ts": "TypeScript", ".tsx": "TypeScript"}


class BuildError(Exception):
    """The sheet is not in a state a graph can be built from. The message says which row and why."""


def read_sheet(path, wanted=None):
    """A CSV as a list of dicts, read by the csv module. Any row of the wrong width is an error, with its line."""
    with open(path, encoding="utf-8", newline="") as fh:
        reader = csv.reader(fh, strict=True)
        try:
            header = next(reader)
            if wanted is not None and header != wanted:
                raise BuildError("%s: the header is not the expected one.\n  expected %s\n  found    %s" % (os.path.basename(path), wanted, header))
            rows = []
            for row in reader:
                if len(row) != len(header):
                    raise BuildError("%s, line %d: %d cells where the header has %d" % (os.path.basename(path), reader.line_num, len(row), len(header)))
                rows.append(dict(zip(header, row)))
        except csv.Error as problem:
            raise BuildError("%s, line %d: %s" % (os.path.basename(path), reader.line_num, problem))
    return rows


def digest(path):
    """Fingerprint of a sheet. Windows line ends are counted as plain ones, so a
    checkout that converted them gives the same fingerprint and the same output."""
    with open(path, "rb") as fh:
        return hashlib.sha256(fh.read().replace(b"\r\n", b"\n")).hexdigest()


def parse_source(text):
    """'darkhours/aurora.py line 136, blender/berries/b2667_look_bearing' -> file, line, berry."""
    found = SOURCE.match(text.strip())
    if not found or not found.group("file"):
        return None
    return {"file": found.group("file"), "line": int(found.group("line")) if found.group("line") else None,
            "notebook": bool(found.group("notebook")), "berry": found.group("berry")}


def function_id(repo, name, source):
    """Repository + file (+ line) + name. Berry numbers are left out on purpose: they change when the blender re-harvests."""
    where = source["file"] + ("#L%d" % source["line"] if source["line"] else "")
    return "fn:%s:%s:%s" % (repo, where, name)


def first_word(answer):
    """The sheet's answer to 'Plug together as-is?' sorted by how it opens. The full wording always travels with it."""
    text = answer.strip().lower()
    for opening, sort in (("yes", "yes"), ("no", "no"), ("only", "conditional"), ("they are the same", "interchangeable"), ("it runs, but", "no")):
        if re.match(re.escape(opening) + r"\b", text):
            return sort
    return "unclear"


def build(connections_path=CONNECTIONS, master_path=MASTER, berries=os.path.join(ROOT, "blender", "berries")):
    rows = read_sheet(connections_path, COLUMNS)
    master_rows = read_sheet(master_path)
    master = {}
    for row in master_rows:
        master.setdefault(row["Repo"], row)
    warnings = []
    functions, repositories, shelves, edges, seen = {}, {}, {}, [], {}

    for number, row in enumerate(rows, start=2):
        name = row["ID"].strip()
        if not re.fullmatch(r"C\d{3,}", name):
            raise BuildError("connections sheet, row %d: '%s' is not a connection ID like C044" % (number, name))
        if name in seen:
            raise BuildError("connections sheet, row %d: %s is already used on row %d" % (number, name, seen[name]))
        seen[name] = number
        if row["Kind"] not in KINDS:
            raise BuildError("connections sheet, %s: unknown kind '%s'. Known: %s" % (name, row["Kind"], ", ".join(KINDS)))
        ends = {}
        for side in ("A", "B"):
            repo, func, shelf = row["Repo " + side].strip(), row["Function " + side].strip(), row["Shelf " + side].strip()
            if not repo or not func:
                raise BuildError("connections sheet, %s: side %s has no repository or no function" % (name, side))
            if repo not in master:
                raise BuildError("connections sheet, %s: repository '%s' is not in the master catalogue" % (name, repo))
            source = parse_source(row["Source " + side])
            if source is None:
                raise BuildError("connections sheet, %s: cannot read Source %s ('%s')" % (name, side, row["Source " + side]))
            listed = master[repo]
            if listed["Domain shelf"] != shelf:
                warnings.append("%s: the sheet puts %s on shelf '%s', the master catalogue on '%s'; the sheet's is used" % (name, repo, shelf, listed["Domain shelf"]))
            key = function_id(repo, func, source)
            extension = os.path.splitext(source["file"])[1].lower()
            berry_path = None
            if source["berry"]:
                for ending in (".py", ".js"):
                    if os.path.exists(os.path.join(berries, source["berry"] + ending)):
                        berry_path = "blender/berries/" + source["berry"] + ending
                if berry_path is None:
                    warnings.append("%s: side %s names berry %s, which is not in blender/berries" % (name, side, source["berry"]))
            node = functions.setdefault(key, {
                "id": key, "type": "function", "label": func, "repository": repo, "shelf": shelf,
                "file": source["file"], "line": source["line"], "notebook": source["notebook"],
                "language": LANGUAGES.get(extension, "unknown"),
                "source_url": "%s/blob/HEAD/%s%s" % (listed["GitHub URL"], quote(source["file"]), "#L%d" % source["line"] if source["line"] else ""),
                "berry": berry_path, "connections": [],
            })
            node["connections"].append(name)
            repo_node = repositories.setdefault(repo, {
                "id": "repo:" + repo, "type": "repository", "label": repo.split("/")[-1], "repository": repo, "shelf": shelf,
                "url": listed["GitHub URL"], "description": listed["GitHub description"], "purpose": listed["What it might do / stated purpose"],
                "language": listed["Primary language"], "licence": listed["License (verify)"], "stars": listed["Stars"],
                "functions": [], "connections": [],
            })
            if key not in repo_node["functions"]:
                repo_node["functions"].append(key)
            if name not in repo_node["connections"]:
                repo_node["connections"].append(name)
            shelf_node = shelves.setdefault(shelf, {"id": "shelf:" + shelf, "type": "shelf", "label": shelf, "repositories": []})
            if repo not in shelf_node["repositories"]:
                shelf_node["repositories"].append(repo)
            ends[side] = node
        checked = row["Checked"].strip()
        date = re.search(r"\d{4}-\d\d-\d\d", checked)
        status = "run" if checked.startswith("Run ") else "read" if checked.startswith("Read ") else "unclear"
        if status == "unclear":
            warnings.append("%s: cannot tell from 'Checked' ('%s') whether it was run or read" % (name, checked))
        plug = first_word(row["Plug together as-is?"])
        if plug == "unclear":
            warnings.append("%s: 'Plug together as-is?' opens in a way this script does not know ('%s')" % (name, row["Plug together as-is?"][:40]))
        edges.append({
            "id": name, "source": ends["A"]["id"], "target": ends["B"]["id"],
            "repository_a": ends["A"]["repository"], "repository_b": ends["B"]["repository"],
            "kind": row["Kind"], "direction": KINDS[row["Kind"]]["direction"], "data_flow": KINDS[row["Kind"]]["data_flow"],
            "evidence": {"status": status, "date": date.group(0) if date else None, "record": name},
            "plug": plug,
            "cross_shelf": ends["A"]["shelf"] != ends["B"]["shelf"],
            "cross_language": ends["A"]["language"].split(" ")[0] != ends["B"]["language"].split(" ")[0],
            "record": {column: row[column] for column in COLUMNS},
        })

    # The repository view: one line per pair of repositories per kind, holding every record it stands for.
    grouped = {}
    for edge in edges:
        a, b = edge["repository_a"], edge["repository_b"]
        if edge["direction"] == "none" and b < a:
            a, b = b, a
        grouped.setdefault((a, b, edge["kind"]), []).append(edge["id"])
    repository_edges = [{"id": "R:%s|%s|%s" % key, "source": "repo:" + key[0], "target": "repo:" + key[1], "kind": key[2],
                         "direction": KINDS[key[2]]["direction"], "records": sorted(ids)} for key, ids in sorted(grouped.items())]

    for node in functions.values():
        node["connections"].sort()
    for node in repositories.values():
        node["functions"].sort()
        node["connections"].sort()
    for node in shelves.values():
        node["repositories"].sort()
    nodes = ([shelves[k] for k in sorted(shelves)] + [repositories[k] for k in sorted(repositories)] + [functions[k] for k in sorted(functions)])
    membership = ([{"source": f["id"], "target": "repo:" + f["repository"], "kind": "defined in"} for f in (functions[k] for k in sorted(functions))]
                  + [{"source": r["id"], "target": "shelf:" + r["shelf"], "kind": "on shelf"} for r in (repositories[k] for k in sorted(repositories))])
    kinds = {kind: sum(1 for e in edges if e["kind"] == kind) for kind in KINDS}
    return {
        "schema": SCHEMA,
        "sources": {
            "connections": {"file": "data/F_ROUND_CONNECTIONS.csv", "sha256": digest(connections_path), "rows": len(rows)},
            "master": {"file": "data/F_ROUND_MASTER_4100.csv", "sha256": digest(master_path), "rows": len(master_rows)},
        },
        "counts": {
            "checked_records": len(edges), "by_kind": kinds,
            "run": sum(1 for e in edges if e["evidence"]["status"] == "run"), "read": sum(1 for e in edges if e["evidence"]["status"] == "read"),
            "cross_shelf": sum(1 for e in edges if e["cross_shelf"]), "cross_language": sum(1 for e in edges if e["cross_language"]),
            "functions": len(functions), "repositories": len(repositories), "shelves": len(shelves),
            "repository_edges": len(repository_edges), "membership_links_not_counted_as_records": len(membership),
        },
        "kinds": [{"kind": kind, **facts} for kind, facts in KINDS.items()],
        "warnings": warnings,
        "nodes": nodes,
        "edges": edges,
        "repository_edges": repository_edges,
        "membership": membership,
    }


def read_json(path):
    try:
        with open(path, encoding="utf-8") as fh:
            return json.load(fh)
    except ValueError as problem:
        raise BuildError("%s is not valid JSON: %s" % (os.path.basename(path), problem))


def curate(graph, concepts_path=CONCEPTS, checks_path=CHECKS):
    """Fold the hand-written vocabulary and the adapter checks into the graph, under "curated".

    Everything it is given is checked against the sheet: a function named by a record that is
    not there, a convention without a quantity, an adapter between conventions that do not
    exist, all stop the build with a message. Nothing here touches the edges."""
    written = read_json(concepts_path)
    file = os.path.basename(concepts_path)
    checks_file = os.path.basename(checks_path)
    by_record = {e["id"]: e for e in graph["edges"]}
    nodes = {n["id"]: n for n in graph["nodes"]}

    def need(item, keys, where):
        for key in keys:
            if not isinstance(item.get(key), str) or not item[key].strip():
                raise BuildError("%s, %s: '%s' is missing or empty" % (file, where, key))

    def function(ref, where):
        found = re.fullmatch(r"(C\d{3,})\.([AB])", str(ref))
        if not found:
            raise BuildError("%s, %s: '%s' is not a record and a side, like C001.A" % (file, where, ref))
        if found.group(1) not in by_record:
            raise BuildError("%s, %s: %s is not on the connections sheet" % (file, where, found.group(1)))
        return by_record[found.group(1)]["source" if found.group(2) == "A" else "target"]

    known = {}

    def register(kind, prefix, items):
        for item in items:
            need(item, ["id", "label"], kind)
            if not item["id"].startswith(prefix):
                raise BuildError("%s: %s '%s' should start with '%s'" % (file, kind, item["id"], prefix))
            if item["id"] in known:
                raise BuildError("%s: the id '%s' is used twice" % (file, item["id"]))
            known[item["id"]] = kind

    def refer(value, kind, where, source=file):
        if known.get(value) != kind:
            raise BuildError("%s, %s: there is no %s called '%s' in %s" % (source, where, kind, value, file))
        return value

    register("quantity", "q:", written.get("quantities", []))
    register("convention", "cv:", written.get("conventions", []))
    register("concept", "k:", written.get("concepts", []))
    register("adapter", "ad:", written.get("adapters", []))

    quantities = {q["id"]: {"id": q["id"], "type": "quantity", "label": q["label"], "dimension": q.get("dimension", ""), "about": q.get("about", ""),
                            "conventions": []} for q in written.get("quantities", [])}
    conventions = {}
    for c in written.get("conventions", []):
        refer(c.get("quantity"), "quantity", c["id"])
        conventions[c["id"]] = {"id": c["id"], "type": "convention", "label": c["label"], "quantity": c["quantity"], "about": c.get("about", ""),
                                "given_by": [], "taken_by": [], "adapters_from_here": [], "adapters_to_here": []}
        quantities[c["quantity"]]["conventions"].append(c["id"])
    concepts = {}
    for k in written.get("concepts", []):
        concepts[k["id"]] = {"id": k["id"], "type": "concept", "label": k["label"], "about": k.get("about", ""),
                             "quantities": [refer(q, "quantity", k["id"]) for q in k.get("quantities", [])], "functions": [], "records": []}

    described, named_as = {}, {}
    for item in written.get("functions", []):
        ref = item.get("is")
        key = function(ref, "functions")
        if key in described:
            raise BuildError("%s: %s and %s are the same function (%s); describe it once" % (file, named_as[key], ref, nodes[key]["label"]))
        named_as[key] = ref
        role = item.get("role", "does")
        if role not in ROLES:
            raise BuildError("%s, %s: role '%s' is not one of %s" % (file, ref, role, ", ".join(ROLES)))
        entry = {"named_as": ref, "concept": None, "role": None, "takes": [], "gives": None, "fills": list(item.get("fills", [])), "note": item.get("note", "")}
        if entry["fills"] and not item.get("takes"):
            raise BuildError("%s, %s: it names arguments to fill but no way of writing that fills them" % (file, ref))
        if item.get("concept"):
            entry["concept"], entry["role"] = refer(item["concept"], "concept", ref), role
            concepts[item["concept"]]["functions"].append({"id": key, "role": role})
        for convention in item.get("takes", []):
            entry["takes"].append(refer(convention, "convention", ref))
            conventions[convention]["taken_by"].append(key)
        if item.get("gives"):
            entry["gives"] = refer(item["gives"], "convention", ref)
            conventions[item["gives"]]["given_by"].append(key)
        described[key] = entry

    for concept in concepts.values():
        inside = {f["id"] for f in concept["functions"]}
        concept["records"] = sorted(e["id"] for e in graph["edges"] if e["source"] in inside and e["target"] in inside)
        concept["functions"].sort(key=lambda f: (f["role"], f["id"]))

    checks, note = {}, ""
    if os.path.exists(checks_path):
        tried = read_json(checks_path)
        if tried.get("connections_sha256") != graph["sources"]["connections"]["sha256"]:
            note = "The adapter checks were made against a different version of the sheet. Run check_adapters.py again."
        for check in tried.get("checks", []):
            if check.get("record") not in by_record:
                raise BuildError("%s: %s is not on the connections sheet" % (checks_file, check.get("record")))
            if check.get("verdict") not in VERDICTS:
                raise BuildError("%s, %s: unknown verdict '%s'" % (checks_file, check["record"], check.get("verdict")))
            for adapter in check.get("adapters", []):
                refer(adapter, "adapter", check["record"], checks_file)
            checks[check["record"]] = check

    adapters = {}
    for a in written.get("adapters", []):
        need(a, ["rule", "nature", "from", "to"], a["id"])
        if a["nature"] not in NATURES:
            raise BuildError("%s, %s: nature '%s' is not one of %s" % (file, a["id"], a["nature"], ", ".join(NATURES)))
        refer(a["from"], "convention", a["id"])
        refer(a["to"], "convention", a["id"])
        if conventions[a["from"]]["quantity"] != conventions[a["to"]]["quantity"]:
            raise BuildError("%s, %s: it joins ways of writing two different quantities" % (file, a["id"]))
        for record in a.get("sheet_records", []):
            if record not in by_record:
                raise BuildError("%s, %s: %s is not on the connections sheet" % (file, a["id"], record))
        adapters[a["id"]] = {"id": a["id"], "type": "adapter", "label": a["label"], "nature": a["nature"], "nature_plain": NATURES[a["nature"]],
                             "from": a["from"], "to": a["to"], "quantity": conventions[a["from"]]["quantity"], "rule": a["rule"], "about": a.get("about", ""),
                             "done_by": [function(ref, a["id"]) for ref in a.get("realised_by", [])],
                             "sheet_records": sorted(a.get("sheet_records", [])),
                             "tried_on": sorted(record for record, check in checks.items() if a["id"] in check["adapters"])}
        conventions[a["from"]]["adapters_from_here"].append(a["id"])
        conventions[a["to"]]["adapters_to_here"].append(a["id"])
    if checks:
        for adapter in adapters.values():
            if not adapter["done_by"] and not adapter["tried_on"]:
                raise BuildError("%s, %s: no catalogue function does it and no check tries it; an adapter needs one or the other" % (file, adapter["id"]))
    for convention in conventions.values():
        for key in ("given_by", "taken_by", "adapters_from_here", "adapters_to_here"):
            convention[key].sort()

    of_kind = [e["id"] for e in graph["edges"] if e["kind"] == "Same quantity, different convention"]
    verdicts = {verdict: sum(1 for c in checks.values() if c["verdict"] == verdict) for verdict in VERDICTS}
    graph["curated"] = {
        "about": written.get("about", ""), "written_by": written.get("written_by", ""), "written": written.get("written", ""),
        "sources": {"concepts": {"file": "graph/data/" + file, "sha256": digest(concepts_path)},
                    "checks": {"file": "graph/data/" + checks_file, "sha256": digest(checks_path) if os.path.exists(checks_path) else None}},
        "note": note,
        "counts_not_counted_as_checked_records": {
            "quantities": len(quantities), "conventions": len(conventions), "concepts": len(concepts), "adapters": len(adapters),
            "functions_described": len(described), "adapter_checks": len(checks), "by_verdict": verdicts,
            "adapters_done_by_a_catalogue_function": sum(1 for a in adapters.values() if a["done_by"]),
            "convention_records_on_the_sheet": len(of_kind),
            "convention_records_with_an_adapter_check": sum(1 for r in of_kind if r in checks),
        },
        "convention_records_without_an_adapter": [r for r in of_kind if r not in checks],
        "natures": NATURES,
        # In the order they are written in the file: that order is chosen by hand and the page lays them out by it.
        "quantities": list(quantities.values()),
        "conventions": list(conventions.values()),
        "concepts": list(concepts.values()),
        "adapters": list(adapters.values()),
        "functions": {k: described[k] for k in sorted(described)},
        "checks": {k: checks[k] for k in sorted(checks)},
    }
    return graph


def route(graph, tried_path=TRIED, root=ROOT):
    """Add graph["routes"]: where one function's answer could go next (routes.py), with what try_routes.py found."""
    try:
        routes.find(graph, root)
    except ValueError as problem:
        raise BuildError(str(problem))
    found = graph["routes"]
    found["sources"] = {"tried": {"file": "graph/data/" + os.path.basename(tried_path), "sha256": digest(tried_path) if os.path.exists(tried_path) else None}}
    found["note"] = ""
    verdicts = {verdict: 0 for verdict in TRIAL_VERDICTS}
    if os.path.exists(tried_path):
        tried = read_json(tried_path)
        by_id = {link["id"]: link for link in found["links"]}
        if (tried.get("connections_sha256") != graph["sources"]["connections"]["sha256"]
                or tried.get("concepts_sha256") != graph["curated"]["sources"]["concepts"]["sha256"]):
            found["note"] = "The route trials were made against a different version of the sheet or the vocabulary. Run try_routes.py again."
        for trial in tried.get("trials", []):
            if trial.get("verdict") not in TRIAL_VERDICTS:
                raise BuildError("%s, %s: unknown verdict '%s'" % (os.path.basename(tried_path), trial.get("link"), trial.get("verdict")))
            if trial.get("link") not in by_id:
                found["note"] = "A route trial names a link that is no longer listed. Run try_routes.py again."
                continue
            by_id[trial["link"]]["trial"] = trial
            verdicts[trial["verdict"]] += 1
    found["counts_not_counted_as_checked_records"]["trials"] = sum(verdicts.values())
    found["counts_not_counted_as_checked_records"]["trials_by_verdict"] = verdicts
    return graph


def experiments(graph, path=EXPERIMENTS, root=ROOT):
    """Add graph["experiments"]: models that can be opened in three dimensions (data/experiments.json).

    Each one is checked against the sheet and the vocabulary: a function that is not on the
    sheet, an argument left unfed or fed twice, an adapter that does not exist or does not
    turn what one step gives into what the next takes, all stop the build with a message.
    What each model wrote for the viewer is read from its bundle, if the bundle is there.
    Nothing here touches the edges."""
    written = read_json(path)
    file = os.path.basename(path)
    by_record = {e["id"]: e for e in graph["edges"]}
    nodes = {n["id"]: n for n in graph["nodes"]}
    curated = graph["curated"]
    described = curated["functions"]
    adapters = {a["id"]: a for a in curated["adapters"]}
    conventions = {c["id"]: c for c in curated["conventions"]}
    links = {}
    for link in graph["routes"]["links"]:
        links[(link["from"], link["to"], tuple(link["adapters"]))] = link
    grades = {g["grade"]: g["label"] for g in graph["routes"]["grades"]}

    def function(ref, where):
        found = re.fullmatch(r"(C\d{3,})\.([AB])", str(ref))
        if not found:
            raise BuildError("%s, %s: '%s' is not a record and a side, like C001.A" % (file, where, ref))
        if found.group(1) not in by_record:
            raise BuildError("%s, %s: %s is not on the connections sheet" % (file, where, found.group(1)))
        return by_record[found.group(1)]["source" if found.group(2) == "A" else "target"]

    def through(names, where):
        for name in names:
            if name not in adapters:
                raise BuildError("%s, %s: there is no adapter called '%s' in concepts.json" % (file, where, name))
        return list(names)

    out, seen = [], set()
    tally = {"steps": 0, "steps_run_by_a_function_on_the_sheet": 0, "arguments_fed": 0}
    joins_by_basis = {}
    notes = []
    for x in written.get("experiments", []):
        for key in ("id", "title", "question", "state", "bundle", "made_by"):
            if not isinstance(x.get(key), str) or not x[key].strip():
                raise BuildError("%s, %s: '%s' is missing or empty" % (file, x.get("id", "an experiment"), key))
        if not x["id"].startswith("x:") or x["id"] in seen:
            raise BuildError("%s: the id '%s' should start with 'x:' and be used once" % (file, x["id"]))
        seen.add(x["id"])
        settings = x.get("settings", {})
        steps, step_ids, functions, joins = [], {}, [], []
        for s in x.get("steps", []):
            where = "%s, step '%s'" % (x["id"], s.get("id", "?"))
            if not isinstance(s.get("id"), str) or s["id"] in step_ids:
                raise BuildError("%s, %s: every step needs an id of its own" % (file, where))
            if sum(1 for key in ("runs", "own", "catalogue") if key in s) != 1:
                raise BuildError("%s, %s: a step is run by one of 'runs' (a function on the sheet), 'catalogue' (one that is not) or 'own' (code written for the model)" % (file, where))
            step = {"id": s["id"], "says": s.get("says", ""), "feeds": [], "also_run": []}
            tally["steps"] += 1

            def source(value, argument, takes_fn):
                """One thing a step is fed: where it comes from and, if both ends are typed, whether it fits."""
                entry = value if isinstance(value, dict) else {"from": value}
                origin = str(entry.get("from", ""))
                fed = {"argument": argument, "from": origin, "through": through(entry.get("through", []), where), "change": entry.get("change", "")}
                kind, _, name = origin.partition(":")
                if kind == "grid" and name in ("latitude", "longitude"):
                    fed["basis"] = "every place on the grid"
                elif kind == "setting":
                    if name not in settings:
                        raise BuildError("%s, %s: there is no setting called '%s'" % (file, where, name))
                    fed["basis"] = "a stated value: " + str(settings[name].get("from", ""))
                elif kind == "step":
                    if name not in step_ids:
                        raise BuildError("%s, %s: it is fed from step '%s', which does not come before it" % (file, where, name))
                    giver = step_ids[name]
                    gives = described.get(giver.get("function"), {}).get("gives") if giver.get("function") else None
                    takes = described.get(takes_fn, {}) if takes_fn else {}
                    arrives = gives
                    for adapter in fed["through"]:
                        if arrives is not None and adapters[adapter]["from"] != arrives:
                            raise BuildError("%s, %s: the adapter '%s' starts from '%s', but step '%s' gives '%s'" % (
                                file, where, adapter, conventions[adapters[adapter]["from"]]["label"], name, conventions[arrives]["label"]))
                        arrives = adapters[adapter]["to"]
                    typed = bool(arrives and takes.get("takes") and argument in takes.get("fills", []))
                    if typed and arrives not in takes["takes"]:
                        raise BuildError("%s, %s: '%s' is fed '%s' but takes '%s'. Name an adapter, or make it a case that shows the mistake." % (
                            file, where, argument, conventions[arrives]["label"], conventions[takes["takes"][0]]["label"]))
                    fed["typed"] = typed
                    link = links.get((giver.get("function"), takes_fn, tuple(fed["through"]))) if giver.get("function") and takes_fn else None
                    if link:
                        fed["link"] = link["id"]
                        fed["basis"] = grades[link["grade"]]
                        fed["records"] = link["records"]
                        fed["trial"] = (link.get("trial") or {}).get("verdict", "")
                    elif not giver.get("function") or not takes_fn:
                        fed["basis"] = "Joined by code written for the model"
                    else:
                        fed["basis"] = "Joined by hand for this model"
                    joins.append(fed["basis"])
                else:
                    raise BuildError("%s, %s: '%s' is not 'grid:latitude', 'grid:longitude', 'setting:<name>' or 'step:<id>'" % (file, where, origin))
                return fed

            if "runs" in s:
                fn = function(s["runs"], where)
                node = nodes[fn]
                step.update({"function": fn, "named_as": s["runs"], "label": node["label"], "repository": node["repository"]})
                functions.append({"id": fn, "step": s["id"], "as": "the step itself"})
                tally["steps_run_by_a_function_on_the_sheet"] += 1
                binds = s.get("binds")
                if binds is not None:
                    known = routes.arguments(root, node.get("berry"), node["label"])
                    if known is None:
                        raise BuildError("%s, %s: the arguments of %s cannot be read from its copy" % (file, where, node["label"]))
                    names = [a["name"] for a in known]
                    for argument in binds:
                        if argument not in names:
                            raise BuildError("%s, %s: %s has no argument called '%s' (it has: %s)" % (file, where, node["label"], argument, ", ".join(names)))
                    unfed = [a["name"] for a in known if not a["optional"] and a["name"] not in binds]
                    if unfed:
                        raise BuildError("%s, %s: nothing is fed to %s of %s" % (file, where, ", ".join(unfed), node["label"]))
                    step["feeds"] = [source(binds[a], a, fn) for a in names if a in binds]
                    tally["arguments_fed"] += len(step["feeds"])
                else:
                    step["feeds"] = [source(origin, "", fn) for origin in s.get("takes", [])]
            elif "catalogue" in s:
                c = s["catalogue"]
                if not os.path.exists(os.path.join(root, *str(c.get("berry", "")).split("/"))):
                    raise BuildError("%s, %s: there is no vetted copy at %s" % (file, where, c.get("berry")))
                step.update({"label": c["function"], "repository": c["repository"], "not_on_the_sheet": True})
                step["feeds"] = [source(origin, "", None) for origin in s.get("takes", [])]
            else:
                step["own"] = s["own"]
                step["feeds"] = [source(origin, "", None) for origin in s.get("takes", [])]
            for extra in s.get("also_run", []):
                fn = function(extra.get("runs"), where)
                step["also_run"].append({"function": fn, "named_as": extra["runs"], "label": nodes[fn]["label"], "repository": nodes[fn]["repository"],
                                         "through": through(extra.get("through", []), where), "why": extra.get("why", "")})
                functions.append({"id": fn, "step": s["id"], "as": "run alongside, to compare"})
            step_ids[s["id"]] = step
            steps.append(step)
        cases = []
        for case in x.get("cases", []):
            entry = {"id": case["id"], "label": case["label"], "note": case.get("note", "")}
            if "record" in case:
                if case["record"] not in by_record:
                    raise BuildError("%s, %s, case '%s': %s is not on the connections sheet" % (file, x["id"], case["id"], case["record"]))
                if case.get("step") not in step_ids:
                    raise BuildError("%s, %s, case '%s': there is no step called '%s'" % (file, x["id"], case["id"], case.get("step")))
                entry.update({"record": case["record"], "kind": by_record[case["record"]]["kind"], "step": case["step"]})
            cases.append(entry)
        for basis in joins:
            joins_by_basis[basis] = joins_by_basis.get(basis, 0) + 1
        name = x["bundle"].rstrip("/").split("/")[-1]
        item = {"id": x["id"], "type": "experiment", "label": x["title"], "question": x["question"], "state": x["state"],
                "bundle": x["bundle"], "made_by": x["made_by"], "open_with": "godot --path fieldlab/viewer -- --bundle=" + name,
                "settings": [{"name": key, "value": value.get("value"), "read": value.get("read", ""), "of": value.get("of", ""), "unit": value.get("unit", ""), "from": value.get("from", "")}
                             for key, value in settings.items()],
                "steps": steps, "cases": cases, "functions": functions,
                "records": sorted({s["named_as"].split(".")[0] for s in steps if "named_as" in s}
                                  | {e["named_as"].split(".")[0] for s in steps for e in s["also_run"]}
                                  | {r for s in steps for f in s["feeds"] for r in f.get("records", [])}
                                  | {c["record"] for c in cases if "record" in c}),
                "assumed": x.get("assumed", []), "left_out": x.get("left_out", ""), "pictures": [], "wrote": None, "bundle_state": "missing"}
        shots = os.path.join(root, "fieldlab", "shots", name)
        if os.path.isdir(shots):
            item["pictures"] = ["../fieldlab/shots/%s/%s" % (name, f) for f in sorted(os.listdir(shots)) if f.endswith(".png")]
        bundle_path = os.path.join(root, *x["bundle"].split("/"), "bundle.json")
        if os.path.exists(bundle_path):
            b = read_json(bundle_path)
            made_from = b.get("made_from")
            if made_from is None:
                item["bundle_state"] = "written by its own model in the field lab"
            elif (made_from.get("experiments_sha256") == digest(path) and made_from.get("concepts_sha256") == curated["sources"]["concepts"]["sha256"]
                  and made_from.get("connections_sha256") == graph["sources"]["connections"]["sha256"]):
                item["bundle_state"] = "current"
            else:
                item["bundle_state"] = "out of date"
                notes.append("%s was exported from a different version of the sheet, the vocabulary or experiments.json. Run export_experiment.py again." % x["bundle"])
            own = b.get("model_checks", [])
            item["wrote"] = {
                "title": b.get("title", ""), "blurb": b.get("blurb", ""),
                "fields": [{"id": f["id"], "label": f["label"], "unit": f.get("unit", ""), "kind": f.get("kind", "model"), "made_by": f.get("made_by", "")} for f in b.get("fields", [])],
                "cases": [{"id": c["id"], "label": c["label"], "note": c.get("note", ""), "record": c.get("record", ""),
                           "summary": [{"label": r["label"], "value": r["value"], "unit": r.get("unit", ""), "kind": r.get("kind", "model")} for r in c.get("summary", [])]}
                          for c in b.get("cases", [])],
                "own_checks": len(own), "own_checks_passed": sum(1 for r in own if r.get("ok")),
                "viewer_checks": len(b.get("probe_checks", [])) + len(b.get("globe_checks", [])) + len(b.get("node_checks", [])),
                "table": b.get("table"), "sources": b.get("sources", []),
            }
        elif x["state"] == "exported from the graph":
            notes.append("%s has not been exported yet. Run export_experiment.py." % x["bundle"])
        out.append(item)
    graph["experiments"] = {
        "about": written.get("about", ""),
        "written_by": written.get("written_by", ""),
        "written": written.get("written", ""),
        "sources": {"experiments": {"file": "graph/data/" + file, "sha256": digest(path)}},
        "note": " ".join(notes),
        "counts_not_counted_as_checked_records": {
            "experiments": len(out),
            "exported_from_the_graph": sum(1 for x in out if x["state"] == "exported from the graph"),
            "steps": tally["steps"],
            "steps_run_by_a_function_on_the_sheet": tally["steps_run_by_a_function_on_the_sheet"],
            "arguments_fed": tally["arguments_fed"],
            "joins_between_steps": sum(joins_by_basis.values()),
            "joins_by_basis": dict(sorted(joins_by_basis.items())),
        },
        "items": out,
    }
    return graph


def everything(connections_path=CONNECTIONS, master_path=MASTER):
    """The whole build: the sheet, then the vocabulary, then the routes, then the models."""
    graph = build(connections_path, master_path)
    if os.path.exists(CONCEPTS):
        curate(graph)
        route(graph)
        if os.path.exists(EXPERIMENTS):
            experiments(graph)
    return graph


def report(graph):
    """What a person checking the build wants to see, as plain lines."""
    counts = graph["counts"]
    by_id = {e["id"]: e for e in graph["edges"]}
    lines = [
        "F-round graph, schema %d" % graph["schema"],
        "built from %s (%d rows, sha256 %s...)" % (graph["sources"]["connections"]["file"], graph["sources"]["connections"]["rows"], graph["sources"]["connections"]["sha256"][:12]),
        "       and %s (%d rows, sha256 %s...)" % (graph["sources"]["master"]["file"], graph["sources"]["master"]["rows"], graph["sources"]["master"]["sha256"][:12]),
        "",
        "%d checked records: %d run, %d read" % (counts["checked_records"], counts["run"], counts["read"]),
    ]
    lines += ["  %-38s %d" % (kind, n) for kind, n in counts["by_kind"].items()]
    lines += [
        "%d cross shelves, %d cross languages" % (counts["cross_shelf"], counts["cross_language"]),
        "%d functions in %d repositories on %d shelves" % (counts["functions"], counts["repositories"], counts["shelves"]),
        "%d lines in the repository view, standing for all %d records" % (counts["repository_edges"], sum(len(e["records"]) for e in graph["repository_edges"])),
        "%d membership links (function in repository, repository on shelf); these are not checked records" % counts["membership_links_not_counted_as_records"],
        "",
        "The plan's named records:",
    ]

    def named(key, wanted, got):
        lines.append("  %s %s: %s" % ("ok  " if wanted else "FAIL", key, got))
        return wanted

    good = True
    if all(k in by_id for k in ("C003", "C007", "C044", "C055", "C059")):
        e = by_id["C044"]
        good &= named("C044", e["kind"] == "Feeds directly" and e["direction"] == "A_to_B", "%s, %s" % (e["kind"], e["direction"]))
        e = by_id["C003"]
        good &= named("C003", e["kind"] == "Same quantity, different convention" and e["plug"] == "no", "%s, plug together: %s" % (e["kind"], e["plug"]))
        e = by_id["C007"]
        good &= named("C007", e["kind"] == "Inverse pair" and "opposite order" in e["record"]["Plug together as-is?"], "%s; '%s'" % (e["kind"], e["record"]["Plug together as-is?"]))
        e = by_id["C055"]
        good &= named("C055", "pascal-seconds" in e["record"]["Plug together as-is?"], "caveat kept: '%s'" % e["record"]["Plug together as-is?"][:80])
        e = by_id["C059"]
        good &= named("C059", e["kind"] == "Same word, different quantity" and not e["data_flow"], "%s, usable as data flow: %s" % (e["kind"], e["data_flow"]))
    else:
        lines.append("  (not all of C003, C007, C044, C055, C059 are on this sheet)")
    lines += ["", "%d warnings" % len(graph["warnings"])] + ["  " + w for w in graph["warnings"]]
    curated = graph.get("curated")
    if curated:
        n = curated["counts_not_counted_as_checked_records"]
        lines += [
            "",
            "Hand-written vocabulary (%s, written %s by %s)." % (curated["sources"]["concepts"]["file"], curated["written"], curated["written_by"]),
            "Not part of the sheet; none of it is counted above.",
            "  %d shared ideas, %d quantities, %d ways of writing them down, %d adapters between those" % (
                n["concepts"], n["quantities"], n["conventions"], n["adapters"]),
            "  %d of the %d functions on the sheet are described" % (n["functions_described"], counts["functions"]),
            "  %d adapters are done by a function already in the catalogue" % n["adapters_done_by_a_catalogue_function"],
            "Adapter checks (%s): %d records" % (curated["sources"]["checks"]["file"], n["adapter_checks"]),
        ]
        lines += ["  %-17s %d" % (verdict, count) for verdict, count in n["by_verdict"].items()]
        lines += ["  %d of the sheet's %d 'Same quantity, different convention' records have an adapter check" % (
            n["convention_records_with_an_adapter_check"], n["convention_records_on_the_sheet"])]
        if curated["convention_records_without_an_adapter"]:
            lines += ["  without one: " + ", ".join(curated["convention_records_without_an_adapter"])]
        if curated["note"]:
            lines += ["  NOTE: " + curated["note"]]
            good = False
    found = graph.get("routes")
    if found:
        n = found["counts_not_counted_as_checked_records"]
        labels = {g["grade"]: g["label"] for g in found["grades"]}
        lines += [
            "",
            "Where an answer could go next (graph/routes.py). Leads worked out by rule; only the first kind is a checked record.",
            "  %d links from one function into another" % n["links"],
        ]
        lines += ["    %-26s %d" % (labels[grade], count) for grade, count in n["by_grade"].items()]
        lines += [
            "  %d of them are flagged as round trips, there-and-back conversions or within one repository" % n["flagged_links"],
            "  %d unflagged links are new: not on the sheet as a feed and never fed together" % n["new_plain_links_not_on_the_sheet"],
            "  %d groups worth trying side by side (several answers into one function, or one into several)" % n["experiments"],
            "  %d functions whose answer nothing described so far can take" % n["dead_ends"],
            "  %d routes of three or more functions; %d of them without a round trip" % (
                n["routes_of_three_or_more_functions"], n["of_those_without_a_round_trip_or_repeat"]),
            "Route trials (%s): %d links" % (found["sources"]["tried"]["file"], n["trials"]),
        ]
        lines += ["  %-22s %d" % (verdict, count) for verdict, count in n["trials_by_verdict"].items()]
        if found["note"]:
            lines += ["  NOTE: " + found["note"]]
            good = False
    models = graph.get("experiments")
    if models:
        n = models["counts_not_counted_as_checked_records"]
        lines += [
            "",
            "Models that can be opened in 3D (%s, written %s by %s)." % (models["sources"]["experiments"]["file"], models["written"], models["written_by"]),
            "Not part of the sheet; none of it is counted above.",
            "  %d models, %d of them exported from the graph" % (n["experiments"], n["exported_from_the_graph"]),
            "  %d steps, %d of them run by a function on the sheet; %d arguments fed, none left unfed" % (
                n["steps"], n["steps_run_by_a_function_on_the_sheet"], n["arguments_fed"]),
            "  %d joins from one step into another, resting on:" % n["joins_between_steps"],
        ]
        lines += ["    %-38s %d" % (basis, count) for basis, count in n["joins_by_basis"].items()]
        for x in models["items"]:
            wrote = x["wrote"]
            lines += ["  %s (%s): bundle %s%s" % (x["label"], x["id"], x["bundle_state"], "" if not wrote else "; %d of its own %d checks passed when it was written" % (
                wrote["own_checks_passed"], wrote["own_checks"]))]
        if models["note"]:
            lines += ["  NOTE: " + models["note"]]
            good = False
    return "\n".join(lines) + "\n", good


def outputs(graph):
    text = json.dumps(graph, ensure_ascii=False, indent=1) + "\n"
    summary, _ = report(graph)
    return {"graph.generated.json": text, "graph.generated.js": "window.F_ROUND_GRAPH = " + text.rstrip("\n") + ";\n", "graph.report.txt": summary}


def main(arguments):
    try:
        graph = everything()
    except BuildError as problem:
        print("Cannot build the graph.\n" + str(problem))
        return 1
    files = outputs(graph)
    if "--check" in arguments:
        stale = []
        for name, text in files.items():
            path = os.path.join(OUT, name)
            if not os.path.exists(path):
                stale.append(name)
                continue
            with open(path, encoding="utf-8", newline="") as fh:
                if fh.read() != text:
                    stale.append(name)
        print("up to date" if not stale else "out of date: " + ", ".join(stale))
        return 1 if stale else 0
    os.makedirs(OUT, exist_ok=True)
    for name, text in files.items():
        with open(os.path.join(OUT, name), "w", encoding="utf-8", newline="\n") as fh:
            fh.write(text)
    summary, good = report(graph)
    print(summary)
    return 0 if good else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
