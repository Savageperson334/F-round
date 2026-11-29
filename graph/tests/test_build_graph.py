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
        cls.before = {p: bg.digest(p) for p in (bg.CONNECTIONS, bg.MASTER)}
        cls.graph = bg.build()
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
        bg.outputs(bg.build())
        after = {p: bg.digest(p) for p in (bg.CONNECTIONS, bg.MASTER)}
        self.assertEqual(self.before, after)


if __name__ == "__main__":
    unittest.main(verbosity=1)
