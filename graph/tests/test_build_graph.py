"""Checks on the graph generator. Run from the repository root:

    python -I graph/tests/test_build_graph.py
"""
import csv
import json
import os
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import build_graph as bg  # noqa: E402

MASTER_HEAD = ["Repo", "GitHub URL", "Domain shelf", "GitHub description", "What it might do / stated purpose", "Primary language",
               "License (verify)", "Stars", "Your notes"]


def sheet(folder, name, header, rows):
    path = os.path.join(folder, name)
    with open(path, "w", encoding="utf-8", newline="") as fh:
        csv.writer(fh, lineterminator="\n", quoting=csv.QUOTE_ALL).writerows([header] + rows)
    return path


def row(**changes):
    base = {"ID": "C001", "Kind": "Feeds directly", "Repo A": "ann/alpha", "Function A": "make", "Shelf A": "Shelf one",
            "Repo B": "bob/beta", "Function B": "take", "Shelf B": "Shelf two", "What they share": "A number.",
            "Plug together as-is?": "Yes.", "What was checked": "Ran it.", "Why it matters": "It does.", "Found by": "Reading",
            "Checked": "Run 2026-11-28", "Source A": "src/a.py line 12, blender/berries/b0001_make",
            "Source B": "web/b.js line 3, blender/berries/b0002_take", "Your notes": ""}
    base.update(changes)
    return [base[c] for c in bg.COLUMNS]


def master(folder, repos=("ann/alpha", "bob/beta")):
    shelves = {"ann/alpha": "Shelf one", "bob/beta": "Shelf two"}
    return sheet(folder, "master.csv", MASTER_HEAD, [[r, "https://github.com/" + r, shelves.get(r, "Shelf one"), "About " + r, "purpose", "Python", "MIT", "5", ""]
                                                     for r in repos])


class Awkward(unittest.TestCase):
    """Commas, quotes, empty cells and non-English letters have to come through untouched."""

    def test_awkward_text_survives(self):
        with tempfile.TemporaryDirectory() as folder:
            share = 'A "quoted" phrase, with commas, and a line\nbreak'
            why = "café, naïve, Ω·m, 東京"
            connections = sheet(folder, "c.csv", bg.COLUMNS, [row(**{"What they share": share, "Why it matters": why, "Your notes": ""})])
            graph = bg.build(connections, master(folder), berries=folder)
            record = graph["edges"][0]["record"]
            self.assertEqual(record["What they share"], share)
            self.assertEqual(record["Why it matters"], why)
            self.assertEqual(record["Your notes"], "")
            self.assertEqual(list(record), bg.COLUMNS)
            text = bg.outputs(graph)["graph.generated.json"]
            self.assertEqual(json.loads(text)["edges"][0]["record"]["Why it matters"], why)

    def test_same_inputs_same_bytes(self):
        with tempfile.TemporaryDirectory() as folder:
            connections = sheet(folder, "c.csv", bg.COLUMNS, [row(), row(ID="C002", Kind="Same calculation")])
            first = bg.outputs(bg.build(connections, master(folder), berries=folder))
            second = bg.outputs(bg.build(connections, master(folder), berries=folder))
            self.assertEqual(first, second)

    def test_windows_line_ends_give_the_same_bytes(self):
        """Git on Windows may hand the sheets back with CRLF line ends."""
        with tempfile.TemporaryDirectory() as folder:
            connections = sheet(folder, "c.csv", bg.COLUMNS, [row(), row(ID="C002", Kind="Same calculation")])
            first = bg.outputs(bg.build(connections, master(folder), berries=folder))
            for name in ("c.csv", "master.csv"):
                path = os.path.join(folder, name)
                with open(path, "rb") as fh:
                    data = fh.read()
                with open(path, "wb") as fh:
                    fh.write(data.replace(b"\n", b"\r\n"))
            second = bg.outputs(bg.build(connections, master(folder), berries=folder))
            self.assertEqual(first, second)


class Refusals(unittest.TestCase):
    """A sheet that cannot be trusted stops the build with a message naming the row."""

    def refused(self, rows, words, repos=("ann/alpha", "bob/beta")):
        with tempfile.TemporaryDirectory() as folder:
            connections = sheet(folder, "c.csv", bg.COLUMNS, rows)
            with self.assertRaises(bg.BuildError) as caught:
                bg.build(connections, master(folder, repos), berries=folder)
            for word in words:
                self.assertIn(word, str(caught.exception))

    def test_duplicate_id(self):
        self.refused([row(), row()], ["C001", "already used"])

    def test_unknown_kind(self):
        self.refused([row(Kind="Looks similar")], ["C001", "unknown kind"])

    def test_repository_not_in_master(self):
        self.refused([row()], ["bob/beta", "not in the master"], repos=("ann/alpha",))

    def test_missing_function(self):
        self.refused([row(**{"Function B": ""})], ["C001", "side B"])

    def test_bad_id(self):
        self.refused([row(ID="44")], ["not a connection ID"])

    def test_short_row(self):
        with tempfile.TemporaryDirectory() as folder:
            path = os.path.join(folder, "c.csv")
            with open(path, "w", encoding="utf-8", newline="") as fh:
                csv.writer(fh, lineterminator="\n", quoting=csv.QUOTE_ALL).writerows([bg.COLUMNS, row()[:-3]])
            with self.assertRaises(bg.BuildError) as caught:
                bg.build(path, master(folder), berries=folder)
            self.assertIn("line 2", str(caught.exception))

    def test_wrong_header(self):
        with tempfile.TemporaryDirectory() as folder:
            path = sheet(folder, "c.csv", bg.COLUMNS[:-1] + ["Notes"], [row()])
            with self.assertRaises(bg.BuildError):
                bg.build(path, master(folder), berries=folder)


class Identity(unittest.TestCase):
    def test_same_name_in_two_files_stays_two_functions(self):
        with tempfile.TemporaryDirectory() as folder:
            rows = [row(), row(ID="C002", **{"Source A": "src/other.py line 40, blender/berries/b0009_make"})]
            graph = bg.build(sheet(folder, "c.csv", bg.COLUMNS, rows), master(folder), berries=folder)
            makes = [n for n in graph["nodes"] if n["type"] == "function" and n["label"] == "make"]
            self.assertEqual(len(makes), 2)

    def test_berry_number_is_not_part_of_the_id(self):
        with tempfile.TemporaryDirectory() as folder:
            rows = [row(), row(ID="C002", **{"Source A": "src/a.py line 12, blender/berries/b7777_make"})]
            graph = bg.build(sheet(folder, "c.csv", bg.COLUMNS, rows), master(folder), berries=folder)
            makes = [n for n in graph["nodes"] if n["type"] == "function" and n["label"] == "make"]
            self.assertEqual(len(makes), 1)
            self.assertEqual(makes[0]["connections"], ["C001", "C002"])

    def test_notebook_source(self):
        self.assertEqual(bg.parse_source("iran.ipynb (notebook), blender/berries/b1089_calculate_azimuth"),
                         {"file": "iran.ipynb", "line": None, "notebook": True, "berry": "b1089_calculate_azimuth"})


class TheRealSheet(unittest.TestCase):
    """The checks the plan lists, on the sheet as it stands."""

    @classmethod
    def setUpClass(cls):
        cls.watched = (bg.CONNECTIONS, bg.MASTER, bg.CONCEPTS, bg.CHECKS, bg.TRIED, bg.EXPERIMENTS,
                       os.path.join(bg.ROOT, "fieldlab", "bundles", "magnetic_globe", "bundle.json"))
        cls.before = {p: bg.digest(p) for p in cls.watched}
        cls.plain = json.dumps(bg.build(), sort_keys=True)
        cls.with_vocabulary = json.dumps(bg.curate(bg.build())["curated"], sort_keys=True)
        cls.graph = bg.everything()
        cls.by_id = {e["id"]: e for e in cls.graph["edges"]}

    def test_one_edge_per_row_and_ids_unique(self):
        with open(bg.CONNECTIONS, encoding="utf-8", newline="") as fh:
            rows = list(csv.DictReader(fh))
        self.assertEqual(len(self.graph["edges"]), len(rows))
        self.assertEqual(len(self.by_id), len(rows))
        for original in rows:
            self.assertEqual(self.by_id[original["ID"]]["record"], original)

    def test_every_end_exists(self):
        ids = {n["id"] for n in self.graph["nodes"]}
        self.assertEqual(len(ids), len(self.graph["nodes"]))
        for edge in self.graph["edges"] + self.graph["repository_edges"] + self.graph["membership"]:
            self.assertIn(edge["source"], ids)
            self.assertIn(edge["target"], ids)

    def test_repository_view_keeps_every_record_once(self):
        held = [i for e in self.graph["repository_edges"] for i in e["records"]]
        self.assertEqual(sorted(held), sorted(self.by_id))

    def test_membership_is_not_counted_as_records(self):
        self.assertEqual(self.graph["counts"]["checked_records"], len(self.graph["edges"]))
        self.assertNotIn("defined in", {e["kind"] for e in self.graph["edges"]})

    def test_named_records(self):
        self.assertEqual((self.by_id["C044"]["kind"], self.by_id["C044"]["direction"]), ("Feeds directly", "A_to_B"))
        self.assertEqual((self.by_id["C003"]["kind"], self.by_id["C003"]["plug"]), ("Same quantity, different convention", "no"))
        self.assertIn("opposite order", self.by_id["C007"]["record"]["Plug together as-is?"])
        self.assertIn("pascal-seconds", self.by_id["C055"]["record"]["Plug together as-is?"])
        self.assertFalse(self.by_id["C059"]["data_flow"])

    def test_only_feeds_and_inverses_count_as_data_flow(self):
        for edge in self.graph["edges"]:
            self.assertEqual(edge["data_flow"], edge["kind"] in ("Feeds directly", "Inverse pair"), edge["id"])

    def test_no_warnings_and_every_answer_sorted(self):
        self.assertEqual(self.graph["warnings"], [])
        self.assertNotIn("unclear", {e["plug"] for e in self.graph["edges"]})

    def test_files_on_disk_are_current(self):
        for name, text in bg.outputs(self.graph).items():
            with open(os.path.join(bg.OUT, name), encoding="utf-8", newline="") as fh:
                self.assertEqual(fh.read(), text, name + " is out of date: run python -I graph/build_graph.py")

    def test_building_leaves_the_sheets_alone(self):
        bg.outputs(bg.everything())
        after = {p: bg.digest(p) for p in self.watched}
        self.assertEqual(self.before, after)

    # ---- the hand-written vocabulary, on the real files --------------------------------------------

    def test_vocabulary_changes_nothing_that_came_from_the_sheet(self):
        with_it = dict(self.graph)
        curated = with_it.pop("curated")
        with_it.pop("routes")
        with_it.pop("experiments")
        self.assertEqual(json.dumps(with_it, sort_keys=True), self.plain)
        self.assertEqual(self.graph["counts"]["checked_records"], 121)
        self.assertNotIn("curated", self.graph["counts"])
        self.assertTrue(curated["about"])

    def test_every_vocabulary_reference_lands(self):
        curated = self.graph["curated"]
        nodes = {n["id"] for n in self.graph["nodes"] if n["type"] == "function"}
        quantities = {q["id"] for q in curated["quantities"]}
        conventions = {c["id"]: c for c in curated["conventions"]}
        concepts = {k["id"] for k in curated["concepts"]}
        adapters = {a["id"] for a in curated["adapters"]}
        for convention in conventions.values():
            self.assertIn(convention["quantity"], quantities)
            self.assertTrue(set(convention["given_by"] + convention["taken_by"]) <= nodes)
        for key, described in curated["functions"].items():
            self.assertIn(key, nodes)
            self.assertTrue(described["concept"] is None or described["concept"] in concepts)
            self.assertTrue(set(described["takes"] + ([described["gives"]] if described["gives"] else [])) <= set(conventions))
        for adapter in curated["adapters"]:
            self.assertEqual(conventions[adapter["from"]]["quantity"], conventions[adapter["to"]]["quantity"])
            self.assertTrue(set(adapter["done_by"]) <= nodes)
            self.assertTrue(adapter["done_by"] or adapter["tried_on"], adapter["id"] + " has nothing behind it")
        for record, check in curated["checks"].items():
            self.assertIn(record, self.by_id)
            self.assertTrue(set(check["adapters"]) <= adapters)

    def test_no_adapter_is_proposed_for_a_false_friend(self):
        for record in self.graph["curated"]["checks"]:
            self.assertNotEqual(self.by_id[record]["kind"], "Same word, different quantity", record)

    def test_the_plans_azimuth_example(self):
        """Earthquake, aurora and textbook bearings share one way of writing a bearing; the cosmic-ray toolkit needs a conversion."""
        curated = self.graph["curated"]
        names = {n["id"]: n["repository"] for n in self.graph["nodes"] if n["type"] == "function"}
        compass = next(c for c in curated["conventions"] if c["id"] == "cv:bearing.degrees-clockwise-from-north")
        self.assertEqual({names[f] for f in compass["given_by"]}, {"aradfarahani/Seismology", "mbeher2200/DarkHours",
                                                                  "mnky9800n/Python-course-materials-for-seismology-students"})
        self.assertEqual({names[f] for f in compass["taken_by"]}, {"muhammadfahas/lautscan", "mtomasini/PytheasSimulator"})
        radio = next(c for c in curated["conventions"] if c["id"] == "cv:bearing.radians-anticlockwise-from-east")
        self.assertEqual({names[f] for f in radio["taken_by"]}, {"nu-radio/radiotools"})
        self.assertEqual(radio["adapters_to_here"], ["ad:compass-to-maths-angle"])
        self.assertEqual(curated["checks"]["C003"]["verdict"], "agrees")

    def test_checks_were_made_against_this_sheet(self):
        self.assertEqual(self.graph["curated"]["note"], "")


class Vocabulary(unittest.TestCase):
    """The hand-written file is checked as strictly as the sheet."""

    def graph(self, folder):
        connections = sheet(folder, "c.csv", bg.COLUMNS, [row(), row(ID="C002", Kind="Same quantity, different convention")])
        return bg.build(connections, master(folder), berries=folder)

    def written(self, folder, **changes):
        text = {"written_by": "test", "written": "2026-11-30", "about": "test",
                "quantities": [{"id": "q:angle", "label": "An angle"}],
                "conventions": [{"id": "cv:degrees", "quantity": "q:angle", "label": "Degrees"}, {"id": "cv:radians", "quantity": "q:angle", "label": "Radians"}],
                "concepts": [{"id": "k:turn", "label": "Turning", "quantities": ["q:angle"]}],
                "functions": [{"is": "C001.A", "concept": "k:turn", "gives": "cv:degrees"}, {"is": "C001.B", "concept": "k:turn", "role": "uses", "takes": ["cv:radians"]}],
                "adapters": [{"id": "ad:d2r", "label": "Degrees to radians", "nature": "unit", "from": "cv:degrees", "to": "cv:radians", "rule": "Times pi over 180."}]}
        text.update(changes)
        path = os.path.join(folder, "concepts.json")
        with open(path, "w", encoding="utf-8") as fh:
            json.dump(text, fh)
        return path

    def checks(self, folder, graph, **changes):
        check = {"record": "C002", "adapters": ["ad:d2r"], "functions": [], "fed": "", "without": "", "with": "", "cases": 1,
                 "closeness": "exactly", "measure": "", "verdict": "agrees", "note": ""}
        check.update(changes)
        path = os.path.join(folder, "checks.json")
        with open(path, "w", encoding="utf-8") as fh:
            json.dump({"schema": 1, "connections_sha256": graph["sources"]["connections"]["sha256"], "checks": [check]}, fh)
        return path

    def refused(self, saying, checks=None, **changes):
        with tempfile.TemporaryDirectory() as folder:
            graph = self.graph(folder)
            with self.assertRaises(bg.BuildError) as caught:
                bg.curate(graph, self.written(folder, **changes), self.checks(folder, graph, **(checks or {})))
            self.assertIn(saying, str(caught.exception))

    def test_a_good_file_is_folded_in_beside_the_edges(self):
        with tempfile.TemporaryDirectory() as folder:
            graph = self.graph(folder)
            edges = json.dumps(graph["edges"])
            bg.curate(graph, self.written(folder), self.checks(folder, graph))
            self.assertEqual(json.dumps(graph["edges"]), edges)
            curated = graph["curated"]
            self.assertEqual(curated["adapters"][0]["tried_on"], ["C002"])
            self.assertEqual(curated["concepts"][0]["records"], ["C001", "C002"])
            self.assertEqual([f["role"] for f in curated["concepts"][0]["functions"]], ["does", "uses"])
            self.assertEqual(curated["counts_not_counted_as_checked_records"]["convention_records_with_an_adapter_check"], 1)

    def test_same_files_same_bytes(self):
        with tempfile.TemporaryDirectory() as folder:
            first = self.graph(folder)
            second = self.graph(folder)
            written, checks = self.written(folder), self.checks(folder, first)
            self.assertEqual(bg.outputs(bg.curate(first, written, checks)), bg.outputs(bg.curate(second, written, checks)))

    def test_function_named_by_a_record_not_on_the_sheet(self):
        self.refused("C900 is not on the connections sheet", functions=[{"is": "C900.A", "concept": "k:turn"}])

    def test_function_described_twice(self):
        self.refused("are the same function", functions=[{"is": "C001.A", "concept": "k:turn"}, {"is": "C002.A", "concept": "k:turn"}])

    def test_convention_of_an_unknown_quantity(self):
        self.refused("there is no quantity called", conventions=[{"id": "cv:degrees", "quantity": "q:nothing", "label": "Degrees"}])

    def test_adapter_to_an_unknown_convention(self):
        self.refused("there is no convention called", adapters=[{"id": "ad:d2r", "label": "x", "nature": "unit", "from": "cv:degrees", "to": "cv:miles", "rule": "x"}])

    def test_adapter_between_two_quantities(self):
        self.refused("two different quantities",
                     quantities=[{"id": "q:angle", "label": "An angle"}, {"id": "q:length", "label": "A length"}],
                     conventions=[{"id": "cv:degrees", "quantity": "q:angle", "label": "Degrees"}, {"id": "cv:radians", "quantity": "q:length", "label": "Radians"}])

    def test_adapter_with_nothing_behind_it(self):
        self.refused("an adapter needs one or the other", checks={"adapters": []})

    def test_id_used_twice(self):
        self.refused("used twice", concepts=[{"id": "k:turn", "label": "Turning"}, {"id": "k:turn", "label": "Again"}])

    def test_check_naming_an_unknown_adapter(self):
        self.refused("there is no adapter called", checks={"adapters": ["ad:missing"]})

    def test_checks_from_another_version_of_the_sheet_are_flagged(self):
        with tempfile.TemporaryDirectory() as folder:
            graph = self.graph(folder)
            checks = self.checks(folder, graph)
            with open(checks, encoding="utf-8") as fh:
                stale = json.load(fh)
            stale["connections_sha256"] = "0" * 64
            with open(checks, "w", encoding="utf-8") as fh:
                json.dump(stale, fh)
            bg.curate(graph, self.written(folder), checks)
            self.assertIn("different version of the sheet", graph["curated"]["note"])
            self.assertFalse(bg.report(graph)[1])


class RoutesOnTheRealSheet(unittest.TestCase):
    """Where an answer could go next, on the sheet and vocabulary as they stand."""

    @classmethod
    def setUpClass(cls):
        cls.vocabulary = json.dumps(bg.curate(bg.build())["curated"], sort_keys=True)
        cls.graph = bg.everything()
        cls.routes = cls.graph["routes"]
        cls.nodes = {n["id"]: n for n in cls.graph["nodes"]}
        cls.links = {link["id"]: link for link in cls.routes["links"]}

    def link(self, a, b):
        found = [x for x in self.routes["links"] if self.nodes[x["from"]]["label"] == a and self.nodes[x["to"]]["label"] == b]
        self.assertEqual(len(found), 1, "%s into %s" % (a, b))
        return found[0]

    def test_routes_change_nothing_before_them(self):
        self.assertEqual(json.dumps(self.graph["curated"], sort_keys=True), self.vocabulary)
        self.assertEqual(self.graph["counts"]["checked_records"], 121)

    def test_every_feed_on_the_sheet_is_listed_once_as_on_the_sheet(self):
        feeds = sorted(e["id"] for e in self.graph["edges"] if e["kind"] == "Feeds directly")
        listed = sorted(r for link in self.routes["links"] if link["grade"] == "sheet" for r in link["bases"][0]["records"])
        self.assertEqual(listed, feeds)

    def test_every_link_joins_two_functions_and_names_real_adapters(self):
        adapters = {a["id"] for a in self.graph["curated"]["adapters"]}
        self.assertEqual(len(self.links), len(self.routes["links"]))
        for link in self.routes["links"]:
            self.assertEqual((self.nodes[link["from"]]["type"], self.nodes[link["to"]]["type"]), ("function", "function"))
            self.assertNotEqual(link["from"], link["to"])
            self.assertTrue(set(link["adapters"]) <= adapters)
            self.assertTrue(link["bases"])
            self.assertEqual(link["plain"], not link["flags"])

    def test_no_link_runs_along_a_false_friend(self):
        traps = [{e["source"], e["target"]} for e in self.graph["edges"] if e["kind"] == "Same word, different quantity"]
        for link in self.routes["links"]:
            self.assertNotIn({link["from"], link["to"]}, traps)

    def test_a_lead_cites_what_it_rests_on(self):
        lead = self.link("look_bearing", "geographic_angle_to_xy")
        self.assertEqual(lead["grade"], "implied")
        self.assertEqual(lead["records"], ["C001", "C045"])
        self.assertEqual(self.link("calculate_azimuth", "get_lorentzforce_vector")["grade"], "pair")
        self.assertEqual(self.link("calculate_azimuth", "get_lorentzforce_vector")["adapters"], ["ad:compass-to-maths-angle"])

    def test_missing_arguments_are_named(self):
        self.assertEqual(self.link("calculate_viscosity", "reynolds_pipe")["still_needed"], ["density", "velocity", "diameter"])
        self.assertEqual(self.link("calculate_azimuth", "radiation_weights_p")["still_needed"], ["takeoff_angles"])
        self.assertEqual(self.link("calculate_azimuth", "degreesToCompass")["still_needed"], [])

    def test_there_and_back_conversions_are_flagged(self):
        for link in self.routes["links"]:
            if self.nodes[link["from"]]["label"] == "getDistance" and self.nodes[link["to"]]["label"] == "deg2km":
                self.assertFalse(link["plain"])
        self.assertTrue(self.link("getDistance", "km2deg")["plain"])

    def test_every_new_lead_has_been_tried(self):
        new = [link for link in self.routes["links"] if link["plain"] and link["grade"] not in ("sheet", "pair")]
        self.assertEqual(len(new), self.routes["counts_not_counted_as_checked_records"]["new_plain_links_not_on_the_sheet"])
        for link in new:
            self.assertIsNotNone(link["trial"], "%s into %s" % (self.nodes[link["from"]]["label"], self.nodes[link["to"]]["label"]))
            self.assertNotEqual(link["trial"]["verdict"], "not run")
        self.assertEqual(self.routes["note"], "")

    def test_the_lead_that_does_not_hold_is_marked(self):
        self.assertEqual(self.link("b24_to_rad", "to_degrees")["trial"]["verdict"], "agrees in part")

    def test_groups_point_at_listed_links(self):
        for group in self.routes["experiments"]:
            self.assertTrue(set(group["links"]) <= set(self.links))
            self.assertEqual(group["score"]["links"], len(group["links"]))
            self.assertGreaterEqual(group["score"]["repositories"], 3)

    def test_no_long_route_survives_without_a_round_trip(self):
        """A finding, not a rule: if this changes, the README's claim has to change with it."""
        self.assertEqual(self.routes["longer_routes_without_a_round_trip"], [])


class Routes(unittest.TestCase):
    """The rules of routes.py on small made-up sheets."""

    FILES = {"b0001_make.py": "raise SystemExit('this file was run')\n\ndef make(seed):\n    return seed\n",
             "b0002_take.js": "const take = (angle, scale = 1) => angle * scale;\n",
             "b0003_make2.py": "def make2(seed):\n    return seed\n",
             "b0004_use.py": "def use(angle, weight, *, mode='plain'):\n    return angle\n"}
    REPOS = ("ann/alpha", "bob/beta", "cat/gamma", "dan/delta")

    def build(self, folder, rows, functions, adapters=(), trials=None):
        berries = os.path.join(folder, "blender", "berries")
        os.makedirs(berries)
        for name, text in self.FILES.items():
            with open(os.path.join(berries, name), "w", encoding="utf-8") as fh:
                fh.write(text)
        graph = bg.build(sheet(folder, "c.csv", bg.COLUMNS, rows), master(folder, self.REPOS), berries=berries)
        written = os.path.join(folder, "concepts.json")
        with open(written, "w", encoding="utf-8") as fh:
            json.dump({"written_by": "test", "written": "2026-11-30", "about": "test",
                       "quantities": [{"id": "q:angle", "label": "An angle"}],
                       "conventions": [{"id": "cv:degrees", "quantity": "q:angle", "label": "Degrees"}, {"id": "cv:radians", "quantity": "q:angle", "label": "Radians"}],
                       "concepts": [], "functions": functions, "adapters": list(adapters)}, fh)
        bg.curate(graph, written, os.path.join(folder, "no-checks.json"))
        tried = os.path.join(folder, "tried.json")
        if trials is not None:
            with open(tried, "w", encoding="utf-8") as fh:
                json.dump(trials(graph), fh)
        return bg.route(graph, tried, root=folder)

    def rows(self):
        return [row(),
                row(ID="C002", Kind="Same calculation", **{"Repo B": "cat/gamma", "Function B": "make2", "Shelf B": "Shelf one",
                                                           "Source B": "src/c.py line 4, blender/berries/b0003_make2"}),
                row(ID="C003", Kind="Same calculation", **{"Repo A": "bob/beta", "Function A": "take", "Shelf A": "Shelf two", "Source A": "web/b.js line 3, blender/berries/b0002_take",
                                                           "Repo B": "dan/delta", "Function B": "use", "Shelf B": "Shelf one",
                                                           "Source B": "src/d.py line 9, blender/berries/b0004_use"})]

    def named(self, graph):
        nodes = {n["id"]: n for n in graph["nodes"]}
        return {(nodes[x["from"]]["label"], nodes[x["to"]]["label"]): x for x in graph["routes"]["links"]}

    def test_feed_then_twins_on_both_ends(self):
        with tempfile.TemporaryDirectory() as folder:
            links = self.named(self.build(folder, self.rows(), []))
            self.assertEqual(links[("make", "take")]["grade"], "sheet")
            self.assertEqual((links[("make2", "take")]["grade"], links[("make2", "take")]["records"]), ("implied", ["C001", "C002"]))
            self.assertEqual((links[("make", "use")]["grade"], links[("make", "use")]["records"]), ("implied", ["C001", "C003"]))
            self.assertNotIn(("make2", "use"), links)          # two substitutions at once is not offered

    def test_vocabulary_fit_and_adapter_fit(self):
        with tempfile.TemporaryDirectory() as folder:
            functions = [{"is": "C002.B", "gives": "cv:degrees"}, {"is": "C001.B", "takes": ["cv:degrees"], "fills": ["angle"]},
                         {"is": "C003.B", "takes": ["cv:radians"], "fills": ["angle"]}]
            adapters = [{"id": "ad:d2r", "label": "Degrees to radians", "nature": "unit", "from": "cv:degrees", "to": "cv:radians", "rule": "Times pi over 180."}]
            links = self.named(self.build(folder, self.rows(), functions, adapters))
            self.assertEqual([b["grade"] for b in links[("make2", "take")]["bases"]], ["implied", "fits"])
            self.assertEqual((links[("make2", "use")]["grade"], links[("make2", "use")]["adapters"]), ("adapter", ["ad:d2r"]))
            self.assertEqual(links[("make2", "use")]["still_needed"], ["weight"])
            self.assertEqual(links[("make2", "take")]["still_needed"], [])

    def test_a_false_friend_removes_the_link(self):
        with tempfile.TemporaryDirectory() as folder:
            rows = self.rows() + [row(ID="C004", Kind="Same word, different quantity", **{
                "Repo A": "cat/gamma", "Function A": "make2", "Shelf A": "Shelf one", "Source A": "src/c.py line 4, blender/berries/b0003_make2",
                "Repo B": "dan/delta", "Function B": "use", "Shelf B": "Shelf one", "Source B": "src/d.py line 9, blender/berries/b0004_use"})]
            functions = [{"is": "C002.B", "gives": "cv:degrees"}, {"is": "C003.B", "takes": ["cv:degrees"], "fills": ["angle"]}]
            self.assertNotIn(("make2", "use"), self.named(self.build(folder, rows, functions)))

    def test_arguments_are_read_without_running_the_file(self):
        with tempfile.TemporaryDirectory() as folder:
            links = self.named(self.build(folder, self.rows(), []))            # b0001_make.py would stop Python if it were run
            self.assertEqual(links[("make", "take")]["arguments"], [{"name": "angle", "optional": False}, {"name": "scale", "optional": True}])
            self.assertEqual(links[("make", "take")]["fills"], ["angle"])      # the only argument it has to be given
            self.assertEqual(links[("make", "use")]["arguments"], [{"name": "angle", "optional": False}, {"name": "weight", "optional": False},
                                                                  {"name": "mode", "optional": True}])
            self.assertIsNone(links[("make", "use")]["still_needed"])          # two it could go into, and nobody has said which

    def test_fills_must_name_a_real_argument(self):
        with tempfile.TemporaryDirectory() as folder:
            functions = [{"is": "C002.B", "gives": "cv:degrees"}, {"is": "C001.B", "takes": ["cv:degrees"], "fills": ["bearing"]}]
            with self.assertRaises(bg.BuildError) as caught:
                self.build(folder, self.rows(), functions)
            self.assertIn("take takes angle, scale", str(caught.exception))

    def test_a_round_trip_is_flagged(self):
        with tempfile.TemporaryDirectory() as folder:
            functions = [{"is": "C002.B", "takes": ["cv:radians"], "fills": ["seed"], "gives": "cv:degrees"},
                         {"is": "C003.B", "takes": ["cv:degrees"], "fills": ["angle"], "gives": "cv:radians"}]
            link = self.named(self.build(folder, self.rows(), functions))[("make2", "use")]
            self.assertFalse(link["plain"])
            self.assertIn("round trip", link["flags"][0])

    def test_same_files_same_bytes(self):
        with tempfile.TemporaryDirectory() as one, tempfile.TemporaryDirectory() as two:
            functions = [{"is": "C002.B", "gives": "cv:degrees"}, {"is": "C001.B", "takes": ["cv:degrees"], "fills": ["angle"]}]
            first, second = self.build(one, self.rows(), functions), self.build(two, self.rows(), functions)
            self.assertEqual(json.dumps(first["routes"]["links"]), json.dumps(second["routes"]["links"]))

    def test_trials_are_folded_in_and_stale_ones_flagged(self):
        def trials(graph, sheet_hash=None):
            link = next(x for x in graph["routes_preview"] if x["grade"] == "implied")
            return {"connections_sha256": sheet_hash or graph["sources"]["connections"]["sha256"], "concepts_sha256": graph["curated"]["sources"]["concepts"]["sha256"],
                    "trials": [{"link": link["id"], "verdict": "agrees"}]}

        def preview(make):
            def with_preview(graph):
                import routes
                copy = json.loads(json.dumps(graph))
                routes.find(copy, self.folder)
                graph["routes_preview"] = copy["routes"]["links"]
                made = make(graph)
                del graph["routes_preview"]
                return made
            return with_preview

        with tempfile.TemporaryDirectory() as folder:
            self.folder = folder
            graph = self.build(folder, self.rows(), [], trials=preview(trials))
            self.assertEqual(sum(1 for x in graph["routes"]["links"] if x["trial"]), 1)
            self.assertEqual(graph["routes"]["note"], "")
        with tempfile.TemporaryDirectory() as folder:
            self.folder = folder
            graph = self.build(folder, self.rows(), [], trials=preview(lambda g: trials(g, "0" * 64)))
            self.assertIn("different version", graph["routes"]["note"])
            self.assertFalse(bg.report(graph)[1])


class ModelsOnTheRealSheet(unittest.TestCase):
    """The models that can be opened in 3D, on the files as they stand."""

    @classmethod
    def setUpClass(cls):
        cls.before = json.dumps(bg.route(bg.curate(bg.build())), sort_keys=True)
        cls.graph = bg.everything()
        cls.models = cls.graph["experiments"]
        cls.by_id = {x["id"]: x for x in cls.models["items"]}
        cls.nodes = {n["id"]: n for n in cls.graph["nodes"]}

    def test_models_change_nothing_before_them(self):
        without = dict(self.graph)
        del without["experiments"]
        self.assertEqual(json.dumps(without, sort_keys=True), self.before)
        self.assertEqual(self.graph["counts"]["checked_records"], 121)

    def test_every_function_named_is_on_the_sheet(self):
        for x in self.models["items"]:
            for f in x["functions"]:
                self.assertIn(f["id"], self.nodes, x["id"])
            for record in x["records"]:
                self.assertIn(record, {e["id"] for e in self.graph["edges"]})

    def test_the_globe_is_exported_and_current(self):
        globe = self.by_id["x:magnetic-globe"]
        self.assertEqual(globe["bundle_state"], "current", "run graph/export_experiment.py again")
        self.assertEqual(self.models["note"], "")
        self.assertEqual(globe["wrote"]["own_checks"], globe["wrote"]["own_checks_passed"])
        self.assertGreater(globe["wrote"]["own_checks"], 10)
        self.assertGreater(globe["wrote"]["viewer_checks"], 0)

    def test_every_grid_the_bundle_names_is_on_disk(self):
        for x in self.models["items"]:
            folder = os.path.join(bg.ROOT, *x["bundle"].split("/"))
            with open(os.path.join(folder, "bundle.json"), encoding="utf-8") as fh:
                bundle = json.load(fh)
            for case in bundle["cases"]:
                for name in case["files"].values():
                    self.assertTrue(os.path.exists(os.path.join(folder, name)), "%s: %s" % (x["id"], name))
            for picture in x["pictures"]:
                self.assertTrue(os.path.exists(os.path.join(bg.HERE, *picture.split("/"))), picture)

    def test_each_mistake_shown_is_a_convention_record_on_the_sheet(self):
        cases = [c for c in self.by_id["x:magnetic-globe"]["cases"] if "record" in c]
        self.assertEqual([c["record"] for c in cases], ["C003", "C065", "C010"])
        self.assertEqual({c["kind"] for c in cases}, {"Same quantity, different convention"})

    def test_the_bearing_reaches_the_cosmic_ray_function_through_the_tried_adapter(self):
        push = next(s for s in self.by_id["x:magnetic-globe"]["steps"] if s["id"] == "push")
        fed = {f["argument"]: f for f in push["feeds"]}
        self.assertEqual(sorted(fed), ["azimuth", "magnetic_field_vector", "zenith"])
        self.assertEqual((fed["azimuth"]["through"], fed["azimuth"]["basis"], fed["azimuth"]["records"]), (["ad:compass-to-maths-angle"], "Tried on this pair", ["C003"]))
        self.assertTrue(fed["azimuth"]["typed"])
        self.assertEqual(fed["magnetic_field_vector"]["basis"], "Joined by hand for this model")

    def test_the_magma_model_rests_on_its_sheet_record(self):
        smooth = next(s for s in self.by_id["x:magma-conduit"]["steps"] if s["id"] == "smooth")
        self.assertIn(("On the sheet", ["C055"]), [(f["basis"], f.get("records")) for f in smooth["feeds"]])

    def test_a_function_not_on_the_sheet_is_said_to_be(self):
        water = next(s for s in self.by_id["x:pore-network"]["steps"] if s["id"] == "water")
        self.assertTrue(water["not_on_the_sheet"])
        self.assertNotIn("function", water)


class Models(Routes):
    """The rules for experiments.json on small made-up sheets. The made-up file b0001_make.py would stop Python if it were run."""

    FUNCTIONS = [{"is": "C002.B", "gives": "cv:degrees"}, {"is": "C001.B", "takes": ["cv:degrees"], "fills": ["angle"]},
                 {"is": "C003.B", "takes": ["cv:radians"], "fills": ["angle"]}]
    ADAPTERS = [{"id": "ad:d2r", "label": "Degrees to radians", "nature": "unit", "from": "cv:degrees", "to": "cv:radians", "rule": "Times pi over 180."},
                {"id": "ad:r2d", "label": "Radians to degrees", "nature": "unit", "from": "cv:radians", "to": "cv:degrees", "rule": "Times 180 over pi."}]

    def steps(self):
        return [{"id": "first", "says": "Make it.", "runs": "C001.A", "binds": {"seed": "setting:seed"}},
                {"id": "start", "says": "Make it again.", "runs": "C002.B", "binds": {"seed": "grid:latitude"}},
                {"id": "plain", "says": "Take it as it is.", "runs": "C001.B", "binds": {"angle": "step:start"}},
                {"id": "turn", "says": "Turn it.", "runs": "C003.B", "binds": {"angle": {"from": "step:start", "through": ["ad:d2r"]}, "weight": "setting:seed"}},
                {"id": "sum", "says": "Add up.", "own": "one line", "takes": ["step:turn"]}]

    def fold(self, folder, steps=None, bundle=None, **changes):
        graph = self.build(folder, self.rows(), self.FUNCTIONS, self.ADAPTERS)
        x = {"id": "x:test", "title": "A test", "question": "Does it?", "state": "exported from the graph", "bundle": "fieldlab/bundles/test", "made_by": "nothing",
             "settings": {"seed": {"value": 1, "from": "chosen"}}, "steps": self.steps() if steps is None else steps,
             "cases": [{"id": "right", "label": "Right"}, {"id": "wrong", "label": "Wrong", "record": "C003", "step": "turn"}]}
        x.update(changes)
        path = os.path.join(folder, "experiments.json")
        with open(path, "w", encoding="utf-8") as fh:
            json.dump({"written_by": "test", "written": "2026-11-30", "about": "test", "experiments": [x]}, fh)
        if bundle is not None:
            where = os.path.join(folder, "fieldlab", "bundles", "test")
            os.makedirs(where)
            with open(os.path.join(where, "bundle.json"), "w", encoding="utf-8") as fh:
                json.dump(bundle(graph, path), fh)
        return bg.experiments(graph, path, root=folder)

    def refused(self, saying, **changes):
        with tempfile.TemporaryDirectory() as folder:
            with self.assertRaises(bg.BuildError) as caught:
                self.fold(folder, **changes)
            self.assertIn(saying, str(caught.exception))

    def changed(self, step, **changes):
        steps = self.steps()
        next(s for s in steps if s["id"] == step).update(changes)
        return steps

    def test_a_good_file_is_folded_in_and_nothing_is_run(self):
        with tempfile.TemporaryDirectory() as folder:
            graph = self.fold(folder)
            x = graph["experiments"]["items"][0]
            feeds = {s["id"]: s["feeds"] for s in x["steps"]}
            self.assertEqual(feeds["first"][0]["basis"], "a stated value: chosen")
            self.assertEqual((feeds["plain"][0]["basis"], feeds["plain"][0]["records"], feeds["plain"][0]["typed"]), ("Follows from two records", ["C001", "C002"], True))
            self.assertEqual((feeds["turn"][0]["basis"], feeds["turn"][0]["through"]), ("Fits with an adapter", ["ad:d2r"]))
            self.assertEqual(feeds["sum"][0]["basis"], "Joined by code written for the model")
            counts = graph["experiments"]["counts_not_counted_as_checked_records"]
            self.assertEqual((counts["steps"], counts["steps_run_by_a_function_on_the_sheet"], counts["arguments_fed"], counts["joins_between_steps"]), (5, 4, 5, 3))
            self.assertEqual(x["records"], ["C001", "C002", "C003"])
            self.assertEqual(x["cases"][1]["kind"], "Same calculation")
            self.assertEqual(len(graph["edges"]), 3)

    def test_same_files_same_bytes(self):
        with tempfile.TemporaryDirectory() as one, tempfile.TemporaryDirectory() as two:
            self.assertEqual(json.dumps(self.fold(one)["experiments"]["items"]), json.dumps(self.fold(two)["experiments"]["items"]))

    def test_a_function_not_on_the_sheet(self):
        self.refused("C009 is not on the connections sheet", steps=self.changed("first", runs="C009.A"))

    def test_an_argument_left_unfed(self):
        self.refused("nothing is fed to weight of use", steps=self.changed("turn", binds={"angle": {"from": "step:start", "through": ["ad:d2r"]}}))

    def test_an_argument_the_function_does_not_have(self):
        self.refused("has no argument called 'angel'", steps=self.changed("plain", binds={"angle": "step:start", "angel": "step:start"}))

    def test_an_optional_argument_may_be_left_alone(self):
        with tempfile.TemporaryDirectory() as folder:      # take(angle, scale = 1): scale is not fed
            self.assertEqual(len(self.fold(folder)["experiments"]["items"][0]["steps"][2]["feeds"]), 1)

    def test_a_mismatch_with_no_adapter(self):
        self.refused("is fed 'Degrees' but takes 'Radians'", steps=self.changed("turn", binds={"angle": "step:start", "weight": "setting:seed"}))

    def test_an_adapter_that_starts_from_something_else(self):
        self.refused("starts from 'Radians', but step 'start' gives 'Degrees'",
                     steps=self.changed("turn", binds={"angle": {"from": "step:start", "through": ["ad:r2d"]}, "weight": "setting:seed"}))

    def test_an_adapter_that_does_not_exist(self):
        self.refused("no adapter called 'ad:nothing'", steps=self.changed("turn", binds={"angle": {"from": "step:start", "through": ["ad:nothing"]}, "weight": "setting:seed"}))

    def test_fed_from_a_step_that_has_not_happened(self):
        self.refused("does not come before it", steps=self.changed("plain", binds={"angle": "step:turn"}))

    def test_a_setting_that_does_not_exist(self):
        self.refused("no setting called 'speed'", steps=self.changed("first", binds={"seed": "setting:speed"}))

    def test_a_source_of_no_known_kind(self):
        self.refused("is not 'grid:latitude'", steps=self.changed("first", binds={"seed": "somewhere"}))

    def test_a_step_run_by_two_things(self):
        self.refused("a step is run by one of", steps=self.changed("sum", runs="C001.A"))

    def test_a_case_naming_a_record_not_on_the_sheet(self):
        self.refused("C077 is not on the connections sheet", cases=[{"id": "wrong", "label": "Wrong", "record": "C077", "step": "turn"}])

    def test_a_copy_that_is_not_there(self):
        self.refused("no vetted copy", steps=self.steps() + [{"id": "other", "says": "x", "catalogue": {"repository": "a/b", "function": "f", "berry": "blender/berries/none.py"}}])

    def test_bundle_missing_current_and_out_of_date(self):
        def made(sheet_hash=None):
            return lambda graph, path: {"made_from": {"experiments_sha256": bg.digest(path), "concepts_sha256": graph["curated"]["sources"]["concepts"]["sha256"],
                                                      "connections_sha256": sheet_hash or graph["sources"]["connections"]["sha256"]},
                                        "title": "T", "cases": [], "fields": [], "model_checks": [{"ok": True}, {"ok": False}]}
        with tempfile.TemporaryDirectory() as folder:
            graph = self.fold(folder)
            self.assertEqual(graph["experiments"]["items"][0]["bundle_state"], "missing")
            self.assertIn("has not been exported yet", graph["experiments"]["note"])
            self.assertFalse(bg.report(graph)[1])
        with tempfile.TemporaryDirectory() as folder:
            graph = self.fold(folder, bundle=made())
            x = graph["experiments"]["items"][0]
            self.assertEqual((x["bundle_state"], x["wrote"]["own_checks"], x["wrote"]["own_checks_passed"]), ("current", 2, 1))
            self.assertEqual(graph["experiments"]["note"], "")
        with tempfile.TemporaryDirectory() as folder:
            graph = self.fold(folder, bundle=made("0" * 64))
            self.assertEqual(graph["experiments"]["items"][0]["bundle_state"], "out of date")
            self.assertIn("different version", graph["experiments"]["note"])
            self.assertFalse(bg.report(graph)[1])


if __name__ == "__main__":
    unittest.main(verbosity=1)
