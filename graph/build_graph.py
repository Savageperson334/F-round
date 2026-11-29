"""Turn the checked-connections sheet into the graph the page in this folder draws.

Reads   data/F_ROUND_CONNECTIONS.csv   one row per checked connection (the authority)
        data/F_ROUND_MASTER_4100.csv   each repository's address, shelf and description
Writes  graph/data/graph.generated.json   the graph, for anything that wants to read it
        graph/data/graph.generated.js     the same, as a script the page loads (so it opens by double-click)
        graph/data/graph.report.txt       counts, warnings and the plan's named checks

It only ever writes inside graph/data. Nothing is added to what the sheet says: every
edge is one row, kept whole, and the only things worked out here are labelled as such
(which way an edge points, whether it counts as data flow, the first word of the
"plug together" answer). The same inputs always give byte-for-byte the same output.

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

SCHEMA = 1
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
    return "\n".join(lines) + "\n", good


def outputs(graph):
    text = json.dumps(graph, ensure_ascii=False, indent=1) + "\n"
    summary, _ = report(graph)
    return {"graph.generated.json": text, "graph.generated.js": "window.F_ROUND_GRAPH = " + text.rstrip("\n") + ";\n", "graph.report.txt": summary}


def main(arguments):
    try:
        graph = build()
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
