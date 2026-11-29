# The web of checked connections

A page that draws [the connections sheet](../data/F_ROUND_CONNECTIONS.csv) as a web you can
search, filter and click through. It is the first two steps of
[the semantic graph plan](../docs/SEMANTIC_GRAPH_PLAN.md): generate the graph from the
real sheet, and make it navigable. Concepts, units, chain search and 3D are not built.

![Connection C044 selected](shots/c044_selected.jpg)

## Open it

Double-click `graph/index.html`, or from the repository root:

```
python -I -m http.server 8765 --bind 127.0.0.1
```

and go to `http://localhost:8765/graph/index.html`. Add `#C044` (or any connection ID) to
the address to open straight on that record. The page loads nothing from the internet.

## What you can do

- **Search** for a word, a function, a repository, a shelf or a connection ID. Try
  `azimuth`: an earthquake notebook, an aurora planner, a sea-voyage simulator and a
  cosmic-ray toolkit light up.
- **Click a dot** (a repository, a function or a shelf) or **a line** to read the
  record behind it in the sheet's own words: what the two share, whether they plug
  together as they are, what was run and what came out, why it matters, and where the
  code is.
- **Switch** between repositories and the functions inside them; add the catalogue's
  shelves.
- **Filter** by kind of connection, by whether it was run or only read, by shelf, or to
  links that cross shelves.
- **Look around** a selected dot: one step, two steps, or everything.
- **Starting points**: nine neighbourhoods from the plan, each showing only its records.
- **List**: the same records as a table, for when a web is the wrong tool. Rows work
  from the keyboard (Tab, then Enter).
- **Keep for later**: mark records; they stay in this browser, and can be saved to and
  loaded from a file. Nothing is ever written back to the sheet.
- Drag a dot to pin it, double-click to let it go. `/` jumps to the search box, `Esc`
  clears the selection.

## Reading the lines

| Line | Kind on the sheet | Means |
|---|---|---|
| Green, with an arrow | Feeds directly | One's output is the other's input, in the case that was tested |
| Blue | Same calculation | Two versions of the same sum; not a chain |
| Amber, dashed | Same quantity, different convention | Same thing in different units, order or sign |
| Purple, arrows both ends | Inverse pair | One undoes the other, within what was tested |
| Red, dotted | Same word, different quantity | A trap: same name, different meaning |
| Thin grey, dotted | (not on the sheet) | Belongs to: function in repository, repository on shelf |

The grey lines are never counted as connections. Each record's card says in words whether
a chain could follow it: only "feeds directly" and "inverse pair" can.

## Rebuild after the sheet changes

```
python -I graph/build_graph.py            # writes graph/data/graph.generated.json, .js and graph.report.txt
python -I graph/build_graph.py --check    # says whether those files are current
python -I graph/tests/test_build_graph.py # 22 checks on the generator
```

The generator reads the two CSV files in `data/` and writes only inside `graph/data/`.
One line per sheet row, every column kept. The same inputs give the same bytes. It stops
with a message naming the row if an ID is repeated, a kind is unknown, a row is the wrong
width, or a repository is not in the master catalogue.

A function's identity is its repository, file, line and name. Blender berry numbers are
kept as a link but are not part of the identity, because they change when the blender
re-harvests.

## Files

| File | What it is |
|---|---|
| `build_graph.py` | The generator. |
| `data/graph.generated.*`, `data/graph.report.txt` | Generated. Do not edit; rebuild. |
| `data/seeds.js` | The nine starting points, written by hand from the plan. Not generated. |
| `index.html`, `app.js`, `styles.css` | The page. |
| `vendor/cytoscape.min.js` | Cytoscape.js 3.35.0, MIT licence (`vendor/cytoscape.LICENSE.txt`), from the npm package, unmodified. |
| `tests/test_build_graph.py` | Generator checks. |

## What was tested, and what was not

Tested on 29 November 2026 against the sheet at 121 rows:

- Generator: 22 checks pass. They cover commas, quotes, line breaks and non-English
  letters in cells; identical output on repeat runs and when Git on Windows has changed
  the sheets' line ends; refusal of bad sheets; one edge per
  row with every column intact; all 121 records present once in the repository view; and
  the plan's named records (C044 a directed feed, C003 a convention trap, C007's
  round-trip wording, C055's unit caveat, C059 not usable as data flow).
- Page, in a browser through the local server: it loads with no errors and requests only
  its own six files; search, both views, shelves, every filter, the one- and two-step
  neighbourhoods, the starting points, the list with keyboard selection, keeping a
  record, pinning and the `#C044` address all behave as described.

Not tested:

- Opening the page by double-click from disk in an ordinary browser. It is built for
  that (data is loaded as a script, not fetched), but my attempt to check it with a
  headless browser produced no output either way.
- Saving and loading the kept list as a file (the buttons exist; only keeping in the
  browser was exercised).
- Dragging with a real mouse, a screen reader, colour-blind simulation, and any browser
  other than the one built into the Claude app.
- The picture above was taken before a small change to spacing; the layout now sits a
  little looser.

## Limits

- The web shows only what is on the sheet: 121 records. It proposes nothing new.
- "Plug together as-is?" is sorted into yes / no / only with a condition / either can
  replace the other by how the sheet's answer opens. The full answer is always shown.
- Source links point at the file on GitHub's current default branch. Line numbers are
  where the function was when it was copied and may have drifted.
- Whether a record was "run" or "read" comes from the sheet's `Checked` column. A run is
  evidence about the tested case, not proof the interpretation holds in general.
