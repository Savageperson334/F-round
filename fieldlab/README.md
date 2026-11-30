# Field lab

First working pieces of the "world of interacting models" brief (29 November 2026): two
models built around real catalogue code, a bundle of results from each, and one 3D scene
that shows any such bundle and lets you probe it.

![The magma model: the in-between flow, coloured by temperature](shots/magma_conduit/02_between_temperature.png)

![The rock model: half the pore space taken by oil](shots/pore_network/04_water_49_filled_with.png)

A third bundle was added on 30 November 2026, exported from
[the graph of checked connections](../graph/README.md#models-you-can-open-in-3d) rather
than built by a model in this folder: a toy Earth with a bar magnet inside, worked out
with functions from nine repositories. For it the viewer learned to draw a globe.

![The bar-magnet Earth: how hard the field pushes a cosmic-ray shower sideways](shots/magnetic_globe/02_converted_push.png)

## What is here

| Folder | What it is |
|---|---|
| `models/magma_conduit.py` | Magma rising through a cold pipe. Builds its bundle and runs its own checks. |
| `models/pore_network.py` | A rock under the microscope turned into a network. Same. |
| `bundles/magnetic_globe/` | The bar-magnet Earth. Written by `graph/export_experiment.py`, not by anything in this folder; described in the graph's README. About 0.5 MB. |
| `bundles/` | What the models write: `bundle.json` plus number grids. Rebuilt by the models, about 8 MB together. |
| `viewer/` | A small Godot 4.5 project that opens a bundle. It knows nothing about magma or rock. |
| `shots/` | Pictures the viewer saved of itself. |
| `TEST_REPORT.md` | What was checked, against what, and what was not. |
| `_env/` | The field lab's own Python with PoreSpy and OpenPNM (about 1.8 GB, ignored by Git). |

## The model: magma rising through a cold pipe

Two functions from the catalogue are run exactly as their authors wrote them:

- `calculate_viscosity` from **GeoBen93/Viscosity_of_magmatic_melts**, a geologist's
  notebook for how thick (viscous) a molten rock is at a given temperature. The rock
  analysis and constants also come from that notebook: a pantellerite from Aluto, with
  2 percent water.
- `reynolds_pipe` from **patrickscottbest/balloonwars**, a weather-balloon project's
  test for whether flow in a pipe is smooth or turbulent.

Between them sits a flow-and-heat solver written here. Melt enters a pipe 2 m in radius
and 3 km long at 900 °C; the wall is held at 500 °C; the push from below is what a melt
300 kg/m³ lighter than the surrounding rock would give. As the melt cools it thickens
(the notebook's function says by how much), which slows it, which gives it longer to
cool.

**What comes out.** For that one push the sums allow three different flows:

| | Melt passing | Time to rise 3 km | Arrives at |
|---|---|---|---|
| Fast and hot | 41.6 m³/s | 5.4 minutes | 899 °C |
| In between | 3.8 litres/s | 12 days | 534 °C |
| Slow and cold | 0.48 litres/s | 404 days | 500 °C |

The fast one outruns the cold. The slow one is as cold as the wall a short way up. The
one in between is a balance that cannot last: nudged faster it stays hotter and runnier
and speeds up, nudged slower it cools and stalls. The balloon project's function puts the
fast flow at a Reynolds number of about 142, which is smooth flow, so the solver's
assumption of smooth flow holds for all three.

With 0.1 percent water instead of 2, the same rock is so much thicker that no rate of flow
gets through on this push: the least it would need is about 250 times more.

This behaviour (one pressure, more than one flow, because cooling thickens the melt) is a
known effect in volcanology, not a discovery. The numbers are for a toy: friction heating,
crystals, gas bubbles and a wall that warms up are all left out, and the pipe's size,
temperatures and the melt's thermal properties are round values I chose. The viewer's
"What is assumed and what is left out" button lists them.

## The model: a rock under the microscope, as a network

This is the brief's "microscope that becomes a network". The catalogue code in it is two
functions from **agilescientific/bruges**, a toolbox for people who read oil-well
measurements, run exactly as written:

- `archie_sw`: Archie's law, the formula a well logger uses to turn the electrical
  resistance of a rock into "how much of its pore space holds water rather than oil".
- `density_to_porosity`: what a density measurement says the pore fraction is.

The rock they are tested on is built with two scientific libraries that are not in the
catalogue (installed for this, with your go-ahead):

1. **PoreSpy** makes a 3D picture of a porous rock (100 voxels a side, 35% pore) and cuts
   the pore space into 548 pores joined by throats: a network.
2. **OpenPNM** works out how current gets through that network when the pores hold salty
   water, then pushes oil in from the sides, widest gaps first, and repeats the sum at
   each stage. Oil carries no current, so the rock's resistance climbs.
3. PoreSpy also solves the full-of-water case directly on every voxel, with no network.
4. The resistance from step 2 is handed to `archie_sw`, and its answer is compared with
   the water share the model really has.

**What comes out.**

| Water's true share | Rock's resistivity | Archie's law says (textbook settings) |
|---|---|---|
| 100% | 1.51 ohm m | 104% |
| 70% | 3.27 ohm m | 71% |
| 49% | 6.32 ohm m | 51% |
| 35% | 11.8 ohm m | 37% |
| 25% | 100 ohm m | 13% |

- Down to 30% water the well-log formula, with nothing tuned, lands within five points
  of the truth on a rock it has never seen.
- Below that it fails badly. The remaining water is breaking into unconnected patches,
  and at 20% no connected path is left at all. Real rocks keep conducting through thin
  films of water on the grains, which this model leaves out, so the collapse is the
  model's, not necessarily a real rock's.
- Turning the picture into a network loses something: the network says the rock full of
  water is 7.5 times more resistant than the water alone, the every-voxel sum says 10.0.
  The network is 25% too conductive. In the viewer the two voltages can be read side by
  side at any spot.

The rock is made up by a generator. It is not a scan of any real stone, and nothing here
has been compared with a laboratory measurement.

## Run it

Everything runs from the repository root. The magma model needs the blender's private
Python (numpy only); the rock model needs the field lab's own (`fieldlab/_env`, made with
`python -m venv fieldlab/_env` and `pip install porespy openpnm`); the viewer needs
Godot 4.5.

```
blender/_work/venv/Scripts/python.exe -I fieldlab/models/magma_conduit.py     # checks, then the bundle (about 30 s)
fieldlab/_env/Scripts/python.exe -I fieldlab/models/pore_network.py          # checks, then the bundle (about 30 s)
   ... add --check to either for the checks only

godot --path fieldlab/viewer                                                 # look around; the box at top left picks the model
godot --path fieldlab/viewer -- --bundle=pore_network                        # open one model directly
godot --headless --path fieldlab/viewer -- --check --bundle=pore_network     # compare the viewer's readings with the model's
godot --path fieldlab/viewer -- --bundle=pore_network --shots=<folder>       # save pictures and quit

blender/_work/venv/Scripts/python.exe -I graph/export_experiment.py           # the bar-magnet Earth: checks, then the bundle (about 7 s)
godot --path fieldlab/viewer -- --bundle=magnetic_globe                      # open it
```

In the viewer: drag on either coloured sheet (or on the globe) to move the probe, drag
empty space to turn the view, scroll to zoom. Keys 1 to 4 pick the case, Tab the
colouring, Space pauses the markers. The tick boxes hide the sheets, the network, the
arrows or the place names. If a side panel has more to say than the window is tall, it
scrolls.

## The bundle format

A bundle is a folder. `bundle.json` holds every word, unit and label, and for every number
where it came from; the grids are raw little-endian float32 files beside it, first axis
slowest, with NaN meaning "outside" (here: rock).

- `axes`: three of them, each with a name, unit, lowest and highest value, sample count,
  and how long to draw it.
- `fields`: what can be coloured and probed. Each says how it was made and with what
  evidence; `kind` is `real` (a catalogue function, run unmodified), `library` (an
  installed scientific library) or `model` (this model's own code).
- `cases`: branches of the same model. Each has its own grids (a file ending `.gz` is
  gzipped), a summary, and optionally `paths` (routes through the volume with a time at
  every point; the markers ride these).
- `vector`: optional; which three grids make up the arrows.
- `network`: optional; nodes (position and size) and links, drawn as balls and lines.
  Each case can give `network_values` per field, so the balls take the same colours as
  the sheets, and `link_values`, which set how bright each line is.
- `curve`: an optional chart with one mark per case.
- `assumed`, `left_out`, `sources`: shown by the viewer on request.
- `probe_checks`, `inside_checks`, `node_checks`: readings the model took, which the
  viewer must reproduce.
- `view`, `shots`: where the probe and camera start, and which pictures to take.

Added for the globe, all optional, so the two older bundles are unchanged:

- `shape`: `{"kind": "globe", "drawn_radius": 4}` says the bundle is a surface, not a
  block. Its first two axes are then latitude and longitude in degrees and its third has
  a single sample. The viewer draws one coloured skin on a ball with lines every 30
  degrees, and the probe slides over it. The three parts of `vector` are read as north,
  east and up at each place.
- In a field: `wraps` (for a quantity that goes round, such as a bearing from 0 to 360,
  so that a reading half-way between 359 and 1 is 0 and not 180), `names` (the reading
  is one of a list of words, never blended), and the colour ramp `wheel`, whose two ends
  match.
- `marks`: named places, each drawn as a dot with its name.
- `table`: a small table of the bundle's own, shown under the comparison.
- `start_case`: which case to show first. In a case, `short` is its name in the
  comparison table.
- `globe_checks`: where the model says some places sit in space, which the viewer's own
  placing must match.
- `experiment`, `made_from`: which entry of `graph/data/experiments.json` the bundle was
  exported from, and the fingerprints of the files it was made from.

The solver never runs inside Godot. A model writes a bundle; the viewer only reads it.

## Not built yet

From the brief: the signal bench, and the wider search for runnable chains. The planet
exists in one form only (a bar magnet's field on a globe, with four ways of joining the
functions); its physics cannot yet be swapped for another. In the rock model: other
transport laws on the same network (water flow, heat), topology tracked across thresholds
(GUDHI), and a real scan in place of the made-up rock. The viewer reads grids, routes,
networks and a globe; it has no reader for other surface meshes, and the globe is drawn
without coastlines because the repository holds no map data.
