# The web of checked connections

A page that draws [the connections sheet](../data/F_ROUND_CONNECTIONS.csv) as a web you can
search, filter and click through. It is the first three steps of
[the semantic graph plan](../docs/SEMANTIC_GRAPH_PLAN.md):

1. generate the graph from the real sheet;
2. make it navigable;
3. add a small hand-written layer on top: shared ideas, the units and conventions each
   function uses, and the conversions ("adapters") between them.

The search for runnable chains, experiments and 3D (steps 4 and 5) are not built.

![An adapter selected in the units and conventions view](shots/adapter_c003.jpg)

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
- **Shared ideas** and **Units, conventions and adapters**: the two views of the
  hand-written layer, described below.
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
| Thin grey | (not on the sheet) | Belongs to, or part of the hand-written layer |

The grey lines are never counted as connections. Each record's card says in words whether
a chain could follow it: only "feeds directly" and "inverse pair" can.

## The hand-written layer

The sheet says that two functions share something. It does not say what the thing is
called, or what would have to be done to make two of them agree. This layer does, for the
65 functions around the plan's nine starting points. It is written by hand in
[`data/concepts.json`](data/concepts.json), from the sheet's rows and from reading each
function's code. **It is not part of the sheet, the repository's owner has not reviewed
it, and nothing in it is counted among the 121 checked records.** On the page it has its
own two views, its own shapes and its own dashed cards.

It holds four kinds of thing:

| Shape on the page | What | How many | Example |
|---|---|---|---|
| Octagon | A shared idea | 18 | Distance between two places over the Earth |
| Diamond | A quantity | 12 | Direction along the ground |
| Barrel | One way of writing a quantity down | 37 | Degrees, clockwise from north |
| Triangle | An adapter: a conversion between two ways | 26 | Compass bearing to mathematician's angle |

![The eighteen shared ideas](shots/shared_ideas.jpg)

**Shared ideas.** One cluster per idea, with the functions that work it out around it and
the sheet's own records drawn between them. The distance cluster holds nine functions
from nine repositories on five shelves (earthquakes, lightning, fossils, shipwrecks,
satellite tracks), which between them assume five different sizes for the Earth.

**Units, conventions and adapters.** One cluster per quantity. Each way of writing it
sits on a ring; an arrow runs from a function to the way its answer is written, and
from a way of writing to a function that expects it. For a bearing: three functions give
degrees clockwise from north, two more accept exactly that, one wants radians, and the
cosmic-ray toolkit wants radians anticlockwise from east. The adapters stand between.

### Every adapter was tried on the real functions

A written-down conversion is a guess until it is tried.
[`check_adapters.py`](check_adapters.py) takes each record the sheet files as "same
quantity, different convention", runs the two real functions (the vetted copies in
`blender/berries`, unmodified) on the same starting numbers, once fed straight across and
once with the adapter in between, and writes what came out to
[`data/adapters.checked.json`](data/adapters.checked.json). The page shows each result
on the record and on the adapter.

| Result | Records | |
|---|---|---|
| Agrees | 17 | To 13 decimal places, except one pair limited to 7 by single-precision numbers |
| Agrees in part | 1 | C017 |
| Close, not exact | 1 | C079 |
| Not run | 1 | C080: one side is JavaScript, and this script runs Python only |

Things the trials showed that the sheet does not say:

- **A third repository is the missing converter (C023).** One earthquake notebook answers
  in kilometres, a seismic-network library in degrees of arc. The function that turns one
  into the other is already in the catalogue, in a third project (`km2deg` in seispy).
  Chained, the three agree for all six pairs of places.
- **The dip angle changes sign as well as unit (C010).** A geophysics library counts a
  magnetic field's dip downwards. The cosmic-ray toolkit's answer only comes out as
  east-north-up if its dip counts upwards; its code does not say so.
- **One mismatch cannot be repaired (C017).** One function works out the angle round the
  horizon in a way that cannot tell front from back. With positive x the two agree; with
  negative x the first is exactly half a turn out, and nothing done afterwards can tell
  which points those were.
- **Sound and image scales never match exactly (C079).** After shifting one onto the
  other, 749 of 2,001 test values agree, 1,001 are one step out and 251 are two steps
  out: one function cuts off the fraction, the other rounds.
- **Semitones to decibels is exact arithmetic and still not a unit conversion (C075).** A
  pitch interval is a ratio of frequencies, a decibel figure a ratio of powers. It is
  marked as a mapping to play with.

Six adapters need no writing at all: a function already in the catalogue does the job
(kilometres to degrees of arc and back, polar to x-y and back, the screen brightness
curve in both directions).

Two checks rest on a reading the code does not confirm, and say so on their cards: C002
takes the seismic function's first axis to be north, and C010 takes the cosmic-ray
toolkit's frame to be east, north, up.

Eleven of the sheet's thirty "different convention" records have no adapter yet, because
they lie outside the nine starting points: C013, C014, C028, C035, C038, C051, C062,
C074, C077, C095, C100. No adapter is proposed for any "same word, different quantity"
record: those are warnings, not conversions waiting to be written.

## Rebuild after the sheet changes

```
python -I graph/build_graph.py            # writes graph/data/graph.generated.json, .js and graph.report.txt
python -I graph/build_graph.py --check    # says whether those files are current
python -I graph/tests/test_build_graph.py # 38 checks on the generator
```

The generator reads the two CSV files in `data/`, plus `concepts.json` and
`adapters.checked.json`, and writes only the three generated files. One line per sheet
row, every column kept. The same inputs give the same bytes. It stops with a message
naming the row if an ID is repeated, a kind is unknown, a row is the wrong width, or a
repository is not in the master catalogue. It is as strict with the hand-written file: a
function named by a record that is not on the sheet, a way of writing with no quantity,
an adapter between two different quantities, or an adapter with neither a trial nor a
catalogue function behind it, all stop the build.

To run the adapter trials again (needed if the sheet or `concepts.json` changes which
functions they touch), use the blender's own Python, which has numpy, then rebuild:

```
blender/_work/venv/Scripts/python.exe -I graph/check_adapters.py
python -I graph/build_graph.py
```

If the trials on disk were made against a different version of the sheet, the generator
says so in its report and exits with an error code.

A function's identity is its repository, file, line and name. Blender berry numbers are
kept as a link but are not part of the identity, because they change when the blender
re-harvests. In `concepts.json` a function is named by a sheet record and a side, such as
`C001.A`.

## Files

| File | What it is |
|---|---|
| `build_graph.py` | The generator. |
| `check_adapters.py` | Runs each adapter on the two real functions it sits between. |
| `data/concepts.json` | The hand-written layer. Never written by any script here. |
| `data/adapters.checked.json` | Generated by `check_adapters.py`. Do not edit; rerun. |
| `data/graph.generated.*`, `data/graph.report.txt` | Generated by `build_graph.py`. Do not edit; rebuild. |
| `data/seeds.js` | The nine starting points, written by hand from the plan. Not generated. |
| `index.html`, `app.js`, `styles.css` | The page. |
| `vendor/cytoscape.min.js` | Cytoscape.js 3.35.0, MIT licence (`vendor/cytoscape.LICENSE.txt`), from the npm package, unmodified. |
| `tests/test_build_graph.py` | Generator checks. |

## What was tested, and what was not

Tested on 30 November 2026 against the sheet at 121 rows:

- Generator: 38 checks pass. They cover commas, quotes, line breaks and non-English
  letters in cells; identical output on repeat runs and when Git on Windows has changed
  the sheets' line ends; refusal of bad sheets; one edge per row with every column
  intact; all 121 records present once in the repository view; the plan's named records
  (C044 a directed feed, C003 a convention trap, C007's round-trip wording, C055's unit
  caveat, C059 not usable as data flow); that the hand-written layer changes nothing that
  came from the sheet; that every reference in it lands on a real function, quantity or
  record; refusal of eight kinds of mistake in it; and the plan's azimuth example (three
  repositories give a compass bearing, two accept it, the cosmic-ray toolkit needs the
  conversion).
- Adapter trials: run twice with identical output; the numbers above are from that run.
- Page, in a browser through the local server: it loads with no errors; search, all four
  views, every filter, the one- and two-step neighbourhoods, the starting points, the
  list, keeping a record, pinning, the `#C044` address, addresses for the new kinds of
  thing (such as `#ad:compass-to-maths-angle`), and the cards for an idea, a quantity, a
  way of writing, an adapter, a function and a record with a trial, all behave as
  described.

Not tested:

- Opening the page by double-click from disk in an ordinary browser. It is built for
  that (data is loaded as a script, not fetched), but my attempt to check it with a
  headless browser produced no output either way.
- Saving and loading the kept list as a file (the buttons exist; only keeping in the
  browser was exercised).
- Dragging with a real mouse, a screen reader, colour-blind simulation, and any browser
  other than the one built into the Claude app. The new views were driven by script
  there, not by hand.
- The JavaScript side of C080.
- The adapter trials on any Python or numpy but the blender environment's.
- `shots/c044_selected.jpg` and `shots/bearings_seed.jpg` predate both a small spacing
  change and the new layer.

## Limits

- The web shows only what is on the sheet: 121 records. It proposes no new connection.
  The hand-written layer names and groups what is already there and adds conversions; an
  adapter that agreed on six test inputs is evidence about those inputs, not a proof.
- The vocabulary covers 65 of the 174 functions on the sheet, the ones around the nine
  starting points. The rest have no idea, unit or adapter attached.
- A function is given one idea at most, and its inputs and outputs are described only
  where a convention is at stake. This is not a full description of every argument.
- "Plug together as-is?" is sorted into yes / no / only with a condition / either can
  replace the other by how the sheet's answer opens. The full answer is always shown.
- Source links point at the file on GitHub's current default branch. Line numbers are
  where the function was when it was copied and may have drifted.
- Whether a record was "run" or "read" comes from the sheet's `Checked` column. A run is
  evidence about the tested case, not proof the interpretation holds in general.
