# Field lab: test report

Run on 29 November 2026 on Windows 11, Python 3.14 (numpy for the magma model; PoreSpy
3.3.1 and OpenPNM 3.6.6 for the rock model) and Godot 4.5.1. Both sets of checks can be rerun with the commands in
`README.md`; each prints the lines quoted here and exits with an error if any fails.

## 1. The magma model against answers known beforehand

`models/magma_conduit.py --check` (nine checks, all pass):

| Check | Got | Expected | Allowed |
|---|---|---|---|
| The brief's own sum through the balloon project's real `reynolds_pipe(2600, 1, 10, 80)` | 325 | 325 | exact |
| The magma notebook's real `calculate_viscosity` at 900 °C against the same formula typed by hand | 287,963 Pa s | 287,963 Pa s | exact |
| Push needed to drive an even-viscosity fluid through a pipe, against the Hagen-Poiseuille law | 47.7465 Pa/m | 47.7465 Pa/m | exact |
| Speed on the centre line against twice the average speed | 0.0477465 m/s | 0.0477465 m/s | exact |
| Rate of heat loss from settled pipe flow with a cold wall (the textbook Nusselt number) | 3.637 | 3.657 | 1% |
| Heat that went into the wall against heat the melt gave up, real viscosity, half-frozen run | 14.1833 MW | 14.1833 MW | exact |
| Outer edge of the last sleeve of melt against the pipe radius, at the top | 2 m | 2 m | exact |
| Push needed with 80 sleeves and 500 steps against 160 sleeves and 1,000 steps | 2.174 GPa | 2.181 GPa | 2% |
| Temperature caught at the top, coarse against fine | 1163.3 K | 1163.3 K | 0.2% |

What these do and do not show:

- The two catalogue functions do what their formulas say, and the solver hands them the
  units they ask for (kelvin in, pascal-seconds out; kg/m³, m/s, m, Pa s in).
- With the thickening switched off, the solver reproduces two textbook results for pipes,
  one for flow and one for cooling. That tests the flow sum and the heat sum separately.
- With the thickening switched on there is no textbook answer to compare with. The
  checks there are that heat and melt are both conserved, and that doubling the
  resolution moves the answer by less than half a percent.
- Nothing here compares the model with a real volcano, a laboratory experiment or
  another group's magma code. The three-flows result is the kind of behaviour
  volcanologists have described for cooling fissures, but these particular numbers are
  not validated against anything.

One thing the checks caught: my first version of the solver (a slot with fixed lanes of
melt) lost almost half its heat balance, because it ignored melt drifting sideways as the
cold margin thickens. It was thrown away and replaced by the version here, which follows
sleeves of melt and so keeps the balance exactly.

## 2. The rock model against answers known beforehand

`models/pore_network.py` (fifteen checks, all pass). PoreSpy 3.3.1 and OpenPNM 3.6.6 do
the work here, so these check that I am driving the libraries correctly, and that the
catalogue functions are fed what they ask for.

| Check | Got | Expected | Allowed |
|---|---|---|---|
| The brief's four-node network on OpenPNM: voltage at each middle node | 0.5 and 0.5 | 0.5 | exact |
| The same: current in the weaker and the stronger route | 0.5 and 1.0 | 0.5 and 1.0 | exact |
| The same: total current | 1.5 | 1.5 | exact |
| PoreSpy's voxel solver on an empty box (nothing in the way) | 0.9998 | 1 | 0.2% |
| The voxel solver on four straight tubes, against 1 / pore fraction | 2.7776 | 2.7778 | 0.2% |
| The real `archie_sw(0.2, 0.05, 20)` against the same sum typed by hand | 0.25 | 0.25 | exact |
| `archie_sw` on a rock that obeys the law exactly and is full of water | 1 | 1 | exact |
| The real `density_to_porosity` on a 30% water, 70% quartz mix | 0.3 | 0.3 | exact |
| Pore volume in the network against pore voxels counted in the picture | 2.24e-11 m³ | 2.24e-11 m³ | exact |
| `density_to_porosity` on this rock's density against voxels counted | 0.35 | 0.35 | exact |
| Current into the rock against current out of it | 0.257469 mA | 0.257469 mA | exact |
| The voxel solver's answer for this rock against my own count of what crosses its middle | 10.00 | 9.90 | 2% |
| Archie's law, tuned on the rock full of water, says that rock is full of water | 1 | 1 | exact |

(The four-node rows are five checks; the table folds them into three lines.)

The four-node network is the one the brief solved by hand: two routes with conductances
1,1 and 2,2, one unit of potential across. OpenPNM gives the brief's numbers.

What these do and do not show:

- The libraries reproduce known answers on shapes simple enough to have one.
- On the made-up rock there is no known answer. Two things stand in for one: the
  network and the every-voxel sum can be compared (they differ by 25%, recorded in the
  README as a finding, not hidden as a pass), and the every-voxel sum agrees with my own
  recount to 1%.
- The oil-invasion stages have no independent check beyond the bookkeeping (the water
  share is counted from pore volumes that add up to the picture's pore space).
- Nothing here is compared with a real rock or a laboratory measurement. The rock is
  generated, and thin water films, which matter in real rocks at low water, are left out.

## 3. The viewer against the models

`godot --headless --path fieldlab/viewer -- --check --bundle=<name>`, all pass for both:

```
magma_conduit
VIEW ok   bundle opens: 3 cases, 4 fields, grid 64 x 33 x 33
VIEW ok   every grid file holds 69696 numbers (18 files, 0 wrong)
VIEW ok   probe readings match the model's own at 48 spots (largest difference 2.13 × 10^-7 of the value)
VIEW ok   spots the model says are inside or outside read that way (4 spots, 0 wrong)
VIEW ok   a spot turned into real units and back lands where it started

pore_network
VIEW ok   bundle opens: 3 cases, 4 fields, grid 100 x 100 x 100
VIEW ok   every grid file holds 1000000 numbers (10 files, 0 wrong)
VIEW ok   probe readings match the model's own at 80 spots (largest difference 4.56 × 10^-7 of the value)
VIEW ok   spots the model says are inside or outside read that way (12 spots, 0 wrong)
VIEW ok   a spot turned into real units and back lands where it started
VIEW ok   the network holds 878 nodes and 1447 links, every link and value list fits (0 wrong)
VIEW ok   the nearest node to 8 spots is the one the model says (0 wrong)
```

The probe line is the one that matters: at places chosen by the Python model, some on
grid points and some between them, the model wrote down what it reads there, and the
Godot probe, reading the same files with its own code, gets the same numbers to better
than one part in a million.

### The globe (added 30 November 2026)

The viewer was changed to draw a third bundle, `magnetic_globe`, exported from the graph
(`graph/export_experiment.py`; its own 14 checks are listed in `graph/README.md`). On the
same machine, after the change:

```
magnetic_globe
VIEW ok   bundle opens: 4 cases, 5 fields, grid 73 x 145 x 1
VIEW ok   every grid file holds 10585 numbers (32 files, 0 wrong)
VIEW ok   probe readings match the model's own at 72 spots (largest difference 2.76 × 10^-6 of the value)
VIEW ok   spots the model says are inside or outside read that way (2 spots, 0 wrong)
VIEW ok   a spot turned into real units and back lands where it started
VIEW ok   places are drawn where the model's own functions put them in space (7 places, furthest off 8.43 × 10^-8 of the radius)
VIEW ok   north, east and up at a place are square to each other, with north towards the pole
```

The probe readings include bearings read between samples, which is what the "goes round"
blending is for. The difference is larger than for the other two bundles because the
export writes its own readings to six figures. The "places" line compares the viewer's
placing with two catalogue functions that turn longitude and latitude into x, y, z.

The magma and rock bundles were checked again after the change and give exactly the
lines above, so the globe work did not disturb them.

A windowed run saved six pictures (`shots/magnetic_globe/`) and tried three clicks:

```
VIEW ok   a click on the globe moves the probe to that place
VIEW ok   a click on empty space leaves the probe alone
VIEW ok   dragging past the edge leaves the probe on the rim
```

I looked at four of the six pictures. The side panels now scroll when a bundle has more
to say than the window is tall; that was seen in the pictures (a scroll bar appears) but
not operated.

## 4. Looked at, not measured

The eleven pictures in `shots/` were taken by the viewer; I looked at ten of them (some from the run before the last small fixes):
sheets, arrows, routes, markers, network, probe, the comparison table and the chart all
draw, and the numbers on screen agree with the bundles.

The same run aims a click at a known spot on each sheet and at empty space, for each model:

```
VIEW ok   a click on the upright sheet moves the probe to that spot
VIEW ok   a click on the level sheet moves the probe to that spot
VIEW ok   a click on empty space leaves the probe alone
```

Not tested: a real hand on a real mouse (the click test calls the same code the mouse
does, but nobody has dragged anything yet), turning and zooming the view, the box that
switches between models, the tick boxes, and window sizes other than 1280 by 720.

## 5. Results recorded

For a push of 8.829 MPa over the 3 km pipe:

| Flow | Melt passing | Average speed | Time up the centre | Arrives at | Reynolds number, bottom / top |
|---|---|---|---|---|---|
| Slow and cold | 0.0004777 m³/s | 0.000038 m/s | 404 days | 500.0 °C | 0.0016 / 0.000000008 |
| In between | 0.003779 m³/s | 0.00030 m/s | 12.2 days | 533.8 °C | 0.013 / 0.00000036 |
| Fast and hot | 41.61 m³/s | 3.31 m/s | 5.4 minutes | 899.4 °C | 142 / 141 |

With 0.1 percent water the least push that drives any flow through the same pipe is
2,169 MPa, about 250 times what is on offer.

For the made-up rock (35% pore, salty water of 0.2 ohm m):

| Water's true share | Rock's resistivity | Archie's law, textbook settings | Archie's law, tuned at full water |
|---|---|---|---|
| 100% | 1.508 ohm m | 104.0% | 100.0% |
| 69.7% | 3.270 ohm m | 70.7% | 67.9% |
| 49.3% | 6.317 ohm m | 50.8% | 48.9% |
| 34.7% | 11.80 ohm m | 37.2% | 35.8% |
| 29.9% | 23.40 ohm m | 26.4% | 25.4% |
| 24.9% | 100.0 ohm m | 12.8% | 12.3% |

At 20% water no connected water path is left. Formation factor: 7.54 on the network, 10.0
on every voxel.
