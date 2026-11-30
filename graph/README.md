# The web of checked connections

A page that draws [the connections sheet](../data/F_ROUND_CONNECTIONS.csv) as a web you can
search, filter and click through. It is the five steps of
[the semantic graph plan](../docs/SEMANTIC_GRAPH_PLAN.md):

1. generate the graph from the real sheet;
2. make it navigable;
3. add a small hand-written layer on top: shared ideas, the units and conventions each
   function uses, and the conversions ("adapters") between them;
4. work out where one function's answer could go next, mark every such lead by what it
   rests on, and try the new ones on the real functions;
5. export one real numerical experiment from the graph into the 3D viewer in
   [`fieldlab/`](../fieldlab/README.md), and show on the page which models can be opened.

Step 5 is one experiment, not a general engine. See "Models you can open in 3D" below.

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
- **Where answers could go**: every place one function's answer could be fed into
  another, with what each rests on; described below.
- **Models you can open in 3D**: three sets of real numbers worked out with catalogue
  functions, each drawn as its steps and each with the command that opens it in the 3D
  viewer; described below.
- **Filter** by kind of connection, by whether it was run or only read, by shelf, or to
  links that cross shelves.
- **Look around** a selected dot: one step, two steps, or everything.
- **Starting points**: nine neighbourhoods from the plan, each showing only its records.
- **List**: the same records as a table, for when a web is the wrong tool. Rows work
  from the keyboard (Tab, then Enter).
- **Keep for later**: mark records, leads and groups, each with a note of your own; they
  stay in this browser, and can be saved to and loaded from a file. Nothing is ever
  written back to the sheet.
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
| Agrees in part | 2 | C017, C080 |
| Close, not exact | 1 | C079 |

JavaScript functions run in the blender's own locked-down runner (see
[`catalogue.py`](catalogue.py)), so the one record with a JavaScript side, C080, is tried
like the rest.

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
- **Two perspective functions agree only on wide views (C080).** With the angle converted
  and the rows read out in order, all sixteen numbers match for a view at least as wide
  as it is tall. On a tall view they differ on purpose: one applies the angle to the
  narrower side.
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

## Where an answer could go next

The sheet has sixteen records of one function's output being fed into another. This step
asks what else follows from what is already written down. [`routes.py`](routes.py) lists a
link from one function into another under five headings, strongest first:

| What it rests on | Links | Means |
|---|---|---|
| On the sheet | 16 | A "Feeds directly" record. The only kind that is a checked connection. |
| Tried on this pair | 3 | A "different convention" record whose adapter was tried on these two functions |
| Follows from two records | 7 | The sheet says A' feeds B, and that A is the same calculation as A' |
| Fits by the vocabulary | 19 | The hand-written layer says A's answer is written the way B expects |
| Fits with an adapter | 31 | It would fit after one or two of the adapters |

Everything below the first row is a **lead**: a place worth trying, worked out by rule,
not a connection anyone checked. A "same word, different quantity" record between two
functions removes any link between them. On the page, sheet records are solid green
arrows and leads are pale dashes, and every card says which it is.

![The routes view](shots/routes.jpg)

Half of the 76 links (38) are set aside by default: round trips (kilometres to degrees
and straight back), conversions that an adapter does and the next function undoes, and
pairs inside one repository. That leaves 38, of which **20 are new**: not on the sheet as
a feed, and never fed together by anyone. Fifteen of the twenty cross shelves.

### Every new lead was fed together on the real functions

A lead worked out by rule is still a guess. [`try_routes.py`](try_routes.py) runs each of
the twenty, real function into real function, and compares the result with something
already established: the same second function fed by the producer the sheet did check,
an independent function that gives the answer directly, or an answer known in advance.
The outcome is in [`data/routes.tried.json`](data/routes.tried.json) and on each lead's
card.

![A lead and its trial](shots/lead_tried.jpg)

**Nineteen agree. One does not hold.**

- **Which way to face for the aurora, as a ship's heading and a cosmic-ray input.** An
  aurora planner's `look_bearing` gives the same bearing as the earthquake notebook's
  function, digit for digit, at six sites from Tromso to Hobart. Fed into the sea-voyage
  simulator, the seismic weights (through degrees-to-radians) and the cosmic-ray toolkit
  (through the compass-to-maths adapter), it gives exactly what the checked route gives.
  The same holds for a seismology course's `azimuth`, into those three and into the
  sixteen-point compass.
- **Five distance functions into one converter.** Functions written for earthquakes,
  lightning, fossils and satellite tracks, each passed through seispy's `km2deg`, all
  match a sixth function that gives degrees of arc directly (HinetPy's), to 13 decimal
  places. Two of them only do so after the change-of-Earth-radius adapter; without it
  they are out by up to 1 part in 580. (A shipwreck tracker's distance into the same
  converter is the one already on the sheet.)
- **The lead that fails: a telescope mount's angle.** The sheet says `b24_to_rad` (a
  telescope mount's 24-bit angle code, in radians) feeds `rad2deg`, and that a network
  library's `to_degrees` is the same calculation as `rad2deg`. So `b24_to_rad` into
  `to_degrees` ought to work. It does for the lower half of a turn. Above it, three
  quarters of a turn comes out as 90 degrees instead of 270: `to_degrees` folds large
  angles first, and folds them by half a turn instead of a whole one. The "same
  calculation" record (C042) was checked at one radian, where the two do agree. This is
  the case for trying leads instead of trusting them.
- **Colours need their three numbers handed over separately.** A traffic simulator's
  colour function into two other projects' hex writers matches the checked route only
  when the list is spread into three arguments, as the sheet's own records say. Handed
  the list whole, one gives `#aNaNaN` and the other an error.

A lead that agreed here is still not a sheet record. Adding one is the owner's decision.

### What else the page shows

- **Groups worth trying side by side (14).** Several answers into one function, or one
  answer into several, drawn from at least three repositories. Each is scored
  separately, not rolled into one number: functions, repositories, shelves crossed, how
  many links rest on the sheet, how many are leads, how many need an adapter. The page
  can order them by any of four of those.
- **What a function still needs.** Argument names are read from each function's vetted
  copy without running it. A link says which argument the answer goes into and what is
  left over: the magma viscosity into the pipe-flow function still needs `density`,
  `velocity` and `diameter` from somewhere.
- **Answers with nowhere to go (22).** Functions whose answer nothing described so far
  can take, even through an adapter: every direction-in-space function, every
  logarithmic ratio, both perspective functions, all three 16-bit scalers, both
  rock-stiffness functions, and the two distance functions whose Earth radius has no
  adapter back to the usual one.
- **On each function's card:** where its answer could go, and what could feed it.

### The finding about chains

**No route of three or more functions survives.** There are 156 of them on paper, and
every one contains a round trip or a conversion that is immediately undone. Each answer
here goes one step and stops. The reason is plain from the lists above: almost every
function either produces something nobody on the sheet consumes, or consumes places on
the Earth that nothing on the sheet produces. Longer chains need either more of the 109
undescribed functions brought into the vocabulary, or new functions found for the 22
dead ends.

## Models you can open in 3D

The plan's last step: "an experiment selected in the graph opens a real spatial
representation of its data", beginning with one actual experiment. The 3D environment
already existed: the viewer in [`fieldlab/`](../fieldlab/README.md), which opens a folder
of results (a "bundle") and lets you drag a probe over it. So this step does three things:

1. `data/experiments.json` describes a model by hand: which catalogue functions it runs,
   named by sheet record and side, and what every argument of each one is fed.
2. `export_experiment.py` does the sums for one such model and writes its bundle.
3. The page gains a view of the models, and the viewer learned to draw a globe.

![The model's card on the page](shots/model_globe.jpg)

### The one exported from the graph: the Earth as a bar magnet

A toy question with real functions. If the Earth's magnetism were a plain bar magnet at
its centre, which way would a compass needle point at every place, how steeply would it
dip, and how hard would that field push a cosmic-ray shower sideways? (That sideways
push on the shower's charged particles is what makes it give off radio waves.)

Every point of a grid over the globe, 2.5 degrees apart (10,585 points), goes through
these, each run exactly as its author wrote it:

| Step | Function | From | Fed | Gives |
|---|---|---|---|---|
| 1 | `calculate_azimuth` | an earthquake notebook (aradfarahani/Seismology) | the place, and the magnetic pole | the compass bearing to the pole: where the needle points |
| 2 | `haversine` | the same notebook | the same | the distance to the pole, in kilometres |
| 3 | `km2deg` | a seismology package (xumi1993/seispy) | step 2's kilometres | that distance as an angle |
| 4 | one line written here | the textbook rule for a bar magnet | step 3's angle | how steeply the field dips |
| 5 | `get_magnetic_field_vector_from_inc` | a cosmic-ray radio toolkit (nu-radio/radiotools) | the dip and the bearing, converted | the field as an arrow: east, north, up |
| 6 | `get_lorentzforce_vector` | the same toolkit | the bearing, converted, and step 5's arrow | the push on a shower coming from the pole's direction, 45 degrees from overhead |
| 7 | `degreesToCompass` | an ocean app (muhammadfahas/lautscan) | step 1's bearing | the bearing in words, such as NNW |

The magnetic pole's position (80.8 N, 72.7 W) is not typed in: it is read from the
constants in an aurora planner's file (mbeher2200/DarkHours). Two more steps are checks:
a voyage simulator's function turns the bearing into an east step and a north step, which
must line up with the field arrow, and two functions that place a point in space say
where the viewer must draw each place.

Four more functions are run alongside, to compare: the aurora planner's own bearing, a
seismology course's bearing (which wants longitude first), a seismic-network tool that
gives the distance as an angle directly, and a geophysics library's field arrow (north,
east, down). In all, functions from nine repositories.

**What came out.**

- The independent versions agree everywhere on the globe, to rounding: three bearing
  functions, two routes to the distance, two field arrows.
- There is a band round the toy Earth where the push all but vanishes, because a shower
  from that direction runs along the field. The push is under a tenth of the most
  possible over 7.2% of the globe. The Pierre Auger cosmic-ray observatory in Argentina
  sits almost exactly on that band: the toy gives 0.012 there. With the field actually
  measured at Auger (see below) the same sum gives 0.168.
- Then the same sums three more times, each with one mistake the sheet records:

| Mistake | Sheet record | What it does to the map |
|---|---|---|
| The compass bearing handed to the cosmic-ray function as it stands | C003 | The push comes out more than a tenth wrong over 68% of the globe, in stripes. Nothing warns you. |
| Latitude and longitude given in the other function's order | C065 | The needle points more than 10 degrees wrong over 81% of the globe. The strength of the push is untouched, so a check of strength alone would not catch it. |
| The dip handed over without turning its sign | C010 | The field points into the sky where it should point into the ground. The map comes out upside down: wrong by more than a tenth over 95% of the globe. |

![The push, converted properly](../fieldlab/shots/magnetic_globe/02_converted_push.png)

![The same, with the bearing fed raw](../fieldlab/shots/magnetic_globe/03_raw_push.png)

**Against the real field.** The cosmic-ray toolkit's file has the measured field at five
detector sites written into it. The toy can be held against those:

| Site | Needle, toy | Needle, measured | Dip, toy | Dip, measured | Whole arrow off by |
|---|---|---|---|---|---|
| LOFAR, Netherlands | 344.6° | 1.4° | 69.8° | 67.8° | 6.4° |
| Pierre Auger, Argentina | 359.4° | 2.5° | −44.3° | −35.6° | 9.0° |
| Summit Station, Greenland | 332.0° | 333.6° | 84.4° | 81.1° | 3.3° |
| Moore's Bay, Antarctica | 51.1° | 147.1° | −85.0° | −80.1° | 11.6° |
| South Pole | — | — | −85.4° | −72.2° | — |

So a bar magnet gets the dip to within 2 to 13 degrees and can be badly out on which way
the needle points (17 degrees at LOFAR, 96 at Moore's Bay). The sites' positions are not in any repository. I typed them in
from general knowledge, to about a tenth of a degree.

**One thing this turned up about the sheet.** C001 says the earthquake notebook's
bearing and the aurora planner's are the same calculation, checked at 52 N. Over the
whole globe they agree in the northern half only. In the southern half they are exactly
half a turn apart, because the planner deliberately aims southern photographers at the
southern pole. That is what its own comment says it does, so C001 is not wrong, but it
holds for the northern half. Whether to say so on the sheet is yours to decide.

**How it relates to the finding about chains.** Steps 2 to 6 are five in a row, four of
them catalogue functions, which the rules above could not find. The row exists because
one line written here turns step 3's angle into a dip, and because two joins were made
by hand.
The page says of every join what it rests on. In this model: two are sheet records (C044,
C045), one is a sheet record with its adapter tried (C003), one follows from two records
and was fed together in step 4 (C047 with C048), two were made by hand, and two go
through the line written here.

### The two built earlier

The field lab's own two models are listed as well, each with what it rests on:

- **Magma rising through a cold pipe** runs both functions of sheet record C055, with a
  flow-and-heat solver written for it in between.
- **A rock under the microscope, as a network** runs two catalogue functions that are
  not on the connections sheet. The page says so.

### Opening one

A web page cannot start a program, so the page gives the command and a Copy button. With
Godot 4.5, from the repository root:

```
godot --path fieldlab/viewer -- --bundle=magnetic_globe
```

Drag on the globe to move the white dot and read every number at that place, in all four
cases side by side. The buttons at the top left switch the case and what the globe is
coloured by. The box at the very top picks another model.

### What the build checks

`build_graph.py` refuses a model that names a function not on the sheet, leaves a
function's argument unfed or feeds one it does not have, names an adapter that does not
exist or does not start from what the earlier step gives, or hands one step's answer to
the next in a way of writing the vocabulary says it does not take. Argument names are
read from the vetted copies without running them. It also says in its report if a bundle
was exported from a different version of the sheet, the vocabulary or `experiments.json`.

## Rebuild after the sheet changes

```
python -I graph/build_graph.py            # writes graph/data/graph.generated.json, .js and graph.report.txt
python -I graph/build_graph.py --check    # says whether those files are current
python -I graph/tests/test_build_graph.py # 88 checks on the generator, the route finder and the models
```

The generator reads the two CSV files in `data/`, plus `concepts.json`,
`adapters.checked.json`, `routes.tried.json`, `experiments.json` and each model's
`bundle.json`, and writes only the three generated files. One line per sheet
row, every column kept. The same inputs give the same bytes. It stops with a message
naming the row if an ID is repeated, a kind is unknown, a row is the wrong width, or a
repository is not in the master catalogue. It is as strict with the hand-written file: a
function named by a record that is not on the sheet, a way of writing with no quantity,
an adapter between two different quantities, or an adapter with neither a trial nor a
catalogue function behind it, all stop the build.

To run the trials again (needed whenever the sheet or `concepts.json` changes), use the
blender's own Python, which has numpy, with Node on the path for the JavaScript
functions, then rebuild:

```
blender/_work/venv/Scripts/python.exe -I graph/check_adapters.py
blender/_work/venv/Scripts/python.exe -I graph/try_routes.py
blender/_work/venv/Scripts/python.exe -I graph/export_experiment.py     # runs its 14 checks, then writes fieldlab/bundles/magnetic_globe (about 7 s)
python -I graph/build_graph.py
```

All three take `--check`, which says whether what is on disk is what a fresh run would
write. If the trials or the exported bundle on disk were made against a different version
of the sheet, the vocabulary or `experiments.json`, the generator says so in its report
and exits with an error code. So `experiments.json` is edited first, the export run
second, and the graph rebuilt last.

After an export, the viewer's own checks and pictures (Godot 4.5):

```
godot --headless --path fieldlab/viewer -- --check --bundle=magnetic_globe
godot --path fieldlab/viewer -- --bundle=magnetic_globe --shots=fieldlab/shots/magnetic_globe
```

A function's identity is its repository, file, line and name. Blender berry numbers are
kept as a link but are not part of the identity, because they change when the blender
re-harvests. In `concepts.json` a function is named by a sheet record and a side, such as
`C001.A`.

## Files

| File | What it is |
|---|---|
| `build_graph.py` | The generator. |
| `routes.py` | The rules for where an answer could go next. Used by the generator; runs nothing. |
| `check_adapters.py` | Runs each adapter on the two real functions it sits between. |
| `try_routes.py` | Feeds each new lead together on the real functions. |
| `catalogue.py` | Loads a catalogue function for the two trial scripts: Python from its vetted copy, JavaScript through the blender's locked-down runner. |
| `export_experiment.py` | Does the sums for the bar-magnet Earth and writes its bundle into `fieldlab/bundles/magnetic_globe`. Knows that one experiment only. |
| `data/experiments.json` | The models, described by hand. Never written by any script here. |
| `data/concepts.json` | The hand-written layer. Never written by any script here. |
| `data/adapters.checked.json` | Generated by `check_adapters.py`. Do not edit; rerun. |
| `data/routes.tried.json` | Generated by `try_routes.py`. Do not edit; rerun. |
| `data/graph.generated.*`, `data/graph.report.txt` | Generated by `build_graph.py`. Do not edit; rebuild. |
| `data/seeds.js` | The nine starting points, written by hand from the plan. Not generated. |
| `index.html`, `app.js`, `styles.css` | The page. |
| `vendor/cytoscape.min.js` | Cytoscape.js 3.35.0, MIT licence (`vendor/cytoscape.LICENSE.txt`), from the npm package, unmodified. |
| `tests/test_build_graph.py` | Generator checks. |

## What was tested, and what was not

Tested on 30 November 2026 against the sheet at 121 rows:

- Generator, route finder and models: 88 checks pass. They cover commas, quotes, line breaks and non-English
  letters in cells; identical output on repeat runs and when Git on Windows has changed
  the sheets' line ends; refusal of bad sheets; one edge per row with every column
  intact; all 121 records present once in the repository view; the plan's named records
  (C044 a directed feed, C003 a convention trap, C007's round-trip wording, C055's unit
  caveat, C059 not usable as data flow); that the hand-written layer changes nothing that
  came from the sheet; that every reference in it lands on a real function, quantity or
  record; refusal of eight kinds of mistake in it; and the plan's azimuth example (three
  repositories give a compass bearing, two accept it, the cosmic-ray toolkit needs the
  conversion). For the routes: every sheet feed is listed once; no link runs along a
  false friend; a lead cites the records it rests on; missing arguments are named;
  there-and-back conversions are flagged; every new lead has a trial; argument names are
  read without running the file (the test file would stop Python if it were run); a
  `fills` naming an argument the function does not have is refused; and trials made
  against another version of the sheet are flagged. For the models: they change nothing
  that came before them; every function they name is on the sheet, or is said not to be;
  twelve kinds of mistake in `experiments.json` are refused (again with a test file
  that would stop Python if it were run); every grid file a bundle names is on disk; and
  a bundle that is missing, or was exported from another version, is flagged.
- The export: its 14 checks pass (the sheet's own number for C001, three bearing
  functions against each other at every grid point, two routes to the distance, two field
  arrows, the push against the answer worked out by hand, and two functions that place a
  point in space). Run twice with the same result.
- The viewer, in Godot 4.5.1 on this machine: its headless check passes on all three
  bundles (for the globe: 72 probe readings match the export's to 3 parts in a million,
  and 7 places are drawn where the two catalogue functions put them). A windowed run
  saved the six pictures and passed three click tests (a click on the globe moves the
  probe there, a click on empty space does not, dragging past the edge stops at the
  rim). The two older models were run the same way afterwards and still pass.
- Adapter trials and route trials: each run twice with identical output; the numbers
  above are from those runs.
- Page, in a browser through the local server: it loads with no errors; search, all six
  views, every filter, the one- and two-step neighbourhoods, the starting points, the
  list (records, or links in the routes view), keeping a record, a lead and a group with
  a note, pinning, the `#C044` address, addresses for the new kinds of thing (such as
  `#ad:compass-to-maths-angle`), and the cards for an idea, a quantity, a way of writing,
  an adapter, a function, a record with a trial, a lead with a trial and a group, all
  behave as described. In the models view: opening each of the three models (from the
  list, from a search, from an address such as `#x:magnetic-globe`, from a function's
  card and from a record's card), clicking a step, an arrow between steps and a sheet
  record's line, switching pictures, and keeping a model.

Not tested:

- Opening the page by double-click from disk in an ordinary browser. It is built for
  that (data is loaded as a script, not fetched), but my attempt to check it with a
  headless browser produced no output either way.
- Saving and loading the kept list as a file (the buttons exist; only keeping in the
  browser was exercised).
- The Copy button beside a model's command. Where I tested, the browser refused the
  page the clipboard, and the button fell back to selecting the text and saying so.
- The viewer's globe by hand. It was driven by its own script (pictures, three click
  tests), not with a real mouse: turning the view, zooming, the tick boxes and the
  scrolling side panels were not exercised.
- The command printed on the page assumes `godot` is the name of the Godot 4.5 program
  on your machine.
- Dragging with a real mouse, a screen reader, colour-blind simulation, and any browser
  other than the one built into the Claude app. The four newer views were driven by
  script there, not by hand.
- The trials on any Python, numpy or Node but the ones on this machine.
- Whether the groups' ordering matches what is actually worth doing. "Practical
  usefulness" is not scored; that judgement is left to the notes you keep.
- `shots/c044_selected.jpg` and `shots/bearings_seed.jpg` predate both a small spacing
  change and the new layer.

## Limits

- The sheet is still the only record of checked connections: 121 of them. The
  hand-written layer names and groups what is already there and adds conversions; the
  routes are leads worked out from both. An adapter or a lead that agreed on six test
  inputs is evidence about those inputs, not a proof, and neither is on the sheet.
- The bar-magnet Earth is a toy. The real field is lumpier, as the five sites show; the
  shower direction is one out of a whole sky; the field's strength is left out; and the
  globe is drawn without coastlines, because the repository has no map data (adding some
  would be a download). The sites' positions were typed in by me.
- `export_experiment.py` knows one experiment. A second one needs its own sums written;
  what is shared is the description in `experiments.json`, the bundle format and the
  checks the build makes.
- A model's joins made "by hand" or "by code written for the model" rest on nothing but
  that model's own checks. They are not leads in the routes view and not on the sheet.
- The route rules are simple on purpose. A lead may rest on one substitution, never two
  at once, and on at most two adapters. Adapters are followed only in the direction they
  were written, which is why two distance functions have nowhere to go.
- Nineteen of the twenty lead trials compare against a route the sheet already checked,
  so they show the new producer is as good as the old one. They do not re-test the old
  route itself.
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
