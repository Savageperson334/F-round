# F-round — Semantic Web / Graph Explorer

**Status:** Exploratory implementation brief for Claude; not a locked product specification.  
**Baseline:** `blender` at `f9530ac`.  
**Goal:** Make the relationships between unrelated software, mathematical mechanisms, physical quantities and possible inventions visible, navigable and discoverable.

> Build an Obsidian-like web of ideas that can grow into an instrument for finding and constructing new things. The graph should explain why things connect, not merely that they connect.

## 1. Starting material

Use the existing work rather than starting another catalogue:

- [Checked connections](../data/F_ROUND_CONNECTIONS.csv): 121 rows, 104 repositories, 38 shelves at the baseline; 117 checked by execution and four by reading.
- [Master catalogue](../data/F_ROUND_MASTER_4100.csv): 4,169 repository leads, metadata, notes and the generated Verified connections column.
- [Blender](../blender/README.md): 2,828 retained functions from 409 repositories; 16-stage executable chains have been reported, but shape-compatible calls are not necessarily meaningful.
- [Behaviour search](../blender/behaviour.py): shared-input fingerprints, reordering, scaling and inverse candidates.
- [Godot exploration plan](GODOT_EXPLORATION_PLAN.md): a possible future spatial/game interface.

The checked CSV remains the authoritative record of the checked relationships. Do not overwrite the user's notes or promote every candidate from the blend map to a verified relationship.

## 2. The initial experience

Open a web page and see a living, force-directed network similar to Obsidian's graph view. Start with the checked relationships rather than 4,169 disconnected points. Let the user zoom, pan, drag and pin nodes, search for a word or function, and expand the neighbourhood of a selected node.

A click should show the relevant connection records, original repositories, exact functions, what was tested, what the results were, and why the relationship matters. Clicking an edge should be as useful as clicking a node.

For example, search for "azimuth" and discover an Iranian earthquake notebook, an aurora photography planner, a sea-voyage simulator and a cosmic-ray radio toolkit. The graph should distinguish their common bearing calculation from the conversion needed before a bearing can become a valid input to a cosmic-ray calculation.

This is a research browser first. Do not make the first version a giant framework, a game, an obligatory workflow editor or a 3D hairball.

## 3. Graph vocabulary

### Node types

| Node | Purpose | Example |
| --- | --- | --- |
| Repository | Original project and provenance | GeoBen93/Viscosity_of_magmatic_melts |
| Function | A specific source implementation | calculate_viscosity |
| Shelf | Original catalogue category | Earthquakes and seismic tools |
| Concept | A curated shared mathematical or scientific idea | Dynamic viscosity |
| Quantity | Typed information with a meaningful dimension | Temperature, geographic bearing |
| Convention | Unit, axis, order, sign, origin or representation | Degrees clockwise from north |
| Operation / adapter | A transformation with explicit input and output ports | Bearing convention conversion |
| Experiment | A proposed or reproducible assembly | Magma flow explorer |
| Artifact | A concrete input/output from a run | A vector field or pressure grid |

V1 only needs repository, function and shelf nodes. Add concepts and quantities in a curated second pass. Do not turn every noun in a CSV description into a concept.

### Relationships

Preserve the five existing checked relationship kinds exactly, even if the UI uses shorter labels.

| Existing kind | Suggested edge appearance | Interpretation |
| --- | --- | --- |
| Feeds directly | Green, directed arrow | A specific output can feed a specific input in the tested case |
| Same calculation | Blue, undirected | Alternative implementation, not a serial data-flow link |
| Same quantity, different convention | Amber, dashed | Needs a verified adapter or explicit assumptions |
| Inverse pair | Purple, paired arrows | Reversal within the tested domain; may be lossy |
| Same word, different quantity | Red, dashed | Warning, not a valid data-flow path |

Use separate neutral styling for membership, provenance, uses-concept, uses-convention and experiment-membership links. Proposed relationships should be visibly distinguishable from checked records, regardless of colour. Support colour-blind-friendly line styles and labels.

Keep **relationship kind**, **evidence status**, **execution compatibility**, and **semantic/physical validity** separate. A row checked by execution is not proof that its interpretation is generally valid. A checked false friend is evidence of incompatibility, not an executable connection.

## 4. A small, regenerable data model

Produce versioned JSON from the existing CSV files using a standard CSV parser, not manual string splitting. Prefer stable identifiers independent of layout or display text.

Example node:
```json
{
  "id": "fn:aradfarahani/Seismology:calculate_azimuth:source-id",
  "type": "function",
  "label": "calculate_azimuth",
  "repository": "aradfarahani/Seismology",
  "source": "source path/line or extracted berry ID"
}
```

Example checked edge (abbreviated):
```json
{
  "id": "C044",
  "source": "fn:aradfarahani/Seismology:calculate_azimuth:source-id",
  "target": "fn:muhammadfahas/lautscan:degreesToCompass:source-id",
  "kind": "Feeds directly",
  "direction": "A_to_B",
  "evidence": {
    "status": "reported_run",
    "record": "C044",
    "checked": "Run 2026-11-28"
  }
}
```

The source identifiers above are illustrative placeholders; use the actual Source A and Source B references when generating IDs. The generator should preserve the original row and its complete evidence fields, not invent additional validation.

- Use repository + source identity (path, line or berry identifier) to distinguish similarly named functions. Do not collapse duplicate definitions within a repository.
- Keep one edge per checked row; allow parallel edges. Repository projection may aggregate edges but must retain the underlying IDs.
- Preserve all columns including What they share, Plug together as-is?, What was checked, Why it matters, Found by, Checked, Source A/B and Your notes.
- Do not infer bidirectionality just from a name. For ambiguous direction, retain an undirected relationship until curated.
- Give separately authored concepts/adapters/experiments their own stable IDs and provenance. Store them outside generated data.
- Keep user annotations separate from generated data; allow export/import and never silently discard them during regeneration.
- Include a schema version, source revision (when available), row counts and warnings. Sort output deterministically.

## 5. Views and interaction

| View | What it reveals |
| --- | --- |
| Repository web | Cross-disciplinary bridges and clusters; each aggregate edge opens its underlying records |
| Function web | Exact implementations and their checked relationships |
| Concept web | Common mechanisms such as geometry, viscosity, phase, normalization and transport |
| Convention/risk web | Unit mismatches, false friends, axis swaps and adapter candidates |
| Experiment web | Branches, convergence, shared inputs and output artifacts |

Use a dark or light neutral background with readable labels and restrained edge styling. Default to the repository web or a local neighbourhood; let the user change view. Avoid rendering every label until zoomed in. Provide a list/table fallback and a clear reset.

Minimum interaction:
- Pan/zoom, select, hover, drag, pin, fit and reset.
- Search repository, function, connection ID, concept and shelf.
- Filter by edge kind, domain, evidence status, cross-shelf status and run/read evidence.
- Toggle shelves and function nodes; expand one/two hops around a selection.
- Inspector with original wording, source links, tested inputs/results and notes.
- Save favourite paths or promising collisions in a local annotation file/export.
- Optional radial layout centred on the current selection; colour nodes by domain or type.

A library such as Cytoscape.js is a reasonable initial candidate; Sigma.js or D3 are alternatives. Confirm current licenses and packaging before selecting. Prefer local assets, no runtime CDN dependency, no external calls required to browse the graph. A small local static server is fine; document its launch command.

## 6. Seed neighbourhoods from the existing sheet

Start with these actual records and use them as manual checks for the UI and as inspiration for experiments.

| Seed | Records | What to explore |
| --- | --- | --- |
| Magma and balloon fluid mechanics | C055 | Viscosity to Reynolds number, with units of the melt model constants explicitly confirmed before physical use |
| Azimuth and navigation | C001–003, C044–046, C065 | Bearing equivalence, convention traps, navigation and radio applications |
| Planetary vectors | C004–006, C009–010, C017–018, C041, C066 | Frame transformations across seismology, astronomy, geophysics and acoustics |
| Geographic distance | C019–024, C047–050, C070–073 | Different Earth radii, angular distances, and round trips |
| Network geometry and origami | C007–008, C067, C080 | Polar coordinates, telescope convention, and 3D projection |
| Chemistry and music | C096 | Composition normalized to proportions as a candidate creative mapping to sequencing probabilities |
| Seismic and radio signal processing | C075–076, C078–082, C097, C101, C104 | Logarithmic ratios, normalization, correlation, sample conversion and signal statistics |
| Molecular light and holography | C053–054, C086, C115 | Linear light, colour transfer and false friends |
| Geophysics and growth | C105, C112, C114 | Material stiffness, Gaussian width and logistic response curves; candidate models, not demonstrated coupled simulations |

Show the original records, not invented additional links. C055 is a demonstrated calculation connection with an unresolved viscosity-unit qualification. C007 is a coordinate round trip, not proof that arbitrary graph layouts are foldable origami.

## 7. From a knowledge web to an executable discovery graph

Keep associative exploration and executable data flow as distinct modes. A graph path through "same calculation" or "same word" edges is not automatically a chain.

In a later stage, represent an operation with named typed ports:
```text
reynolds_pipe:
  inputs: density [kg/m³], velocity [m/s],
          characteristic length [m], dynamic viscosity [Pa·s]
  output: Reynolds number [dimensionless]
  assumptions: suitable flow geometry, relevant viscosity model
```

An operation can run only when every required input is bound. Extra inputs must come from another operation, a justified constant, a fixture or an explicit user value. No hidden probe defaults presented as physical data.

Search for:
- Long meaningful chains, maximizing distinct useful operations rather than trivial re-encodings.
- Branches where one physical quantity or structured artifact supports multiple calculations.
- Convergence where multiple independent outputs satisfy one operation's ports.
- Parallel independent implementations whose disagreements become useful data.
- Inverse and round-trip paths with measurable information loss.
- Feedback systems with explicit initial state, timestep and termination conditions.
- Domain transplantation through verified unit/frame adapters or clearly marked creative mappings.

Score separately by domain diversity, length, evidence, modification cost and practical usefulness; penalize redundant conversions and repeated nodes. Start with bounded search, not an unrestricted longest-path problem. Display partial paths and missing ports as research leads, not completed pipelines.

Example: a viscosity output can feed Reynolds number; density, velocity and geometry are additional required inputs. Later, if a heat solver produces temperature, it could drive viscosity and a flow model. This is a proposed coupling, not something the checked sheet already establishes.

Never execute arbitrary harvested repository code from the graph UI. Any later execution feature should use explicit allowlisted, independently reviewed operations in an appropriately isolated runner, with source revisions, license metadata, resource bounds and reproducible fixtures.

## 8. A spatial / 3D tangent worth trying

After the 2D graph is useful, try two separate representations:

**Semantic space:** a 3D graph in which domains form navigable regions and concepts create bridges. Local neighbourhoods expand into view, and a selected relationship reveals its evidence. Do not use 3D purely to make a dense network harder to read.

**Model space:** an experiment selected in the graph opens a real spatial representation of its data. A computational specimen can contain scalar fields, vector fields, meshes, transport networks, probes and time-varying state.

- Geomagnetic experiment: a globe with local axes and vectors from independent implementations, visible conversion arrows and a discrepancy layer.
- Magma experiment: a volume or cross-section with temperature and viscosity layers plus a sampled Reynolds-number map under explicit assumptions.
- Transport experiment: a common network with switchable diffusion, conduction and flow models; keep physical conductance and boundary conditions distinct.
- Signal experiment: a time-frequency surface or 3D trace with independently derived features and comparison residuals.

Use one shared graph/export schema so a future Godot scene can consume the same curated experiment definitions. The graph should point to the model's actual data and provenance, not merely a pretty illustrative scene.

The long-term possibility is an explorable research environment where a user discovers a connection in the semantic web, opens the underlying model, modifies it, then sends its outputs to another model.

## 9. Suggested implementation sequence

Proposed layout; adapt to the existing branch rather than reorganizing the repository unnecessarily.

```text
docs/SEMANTIC_GRAPH_PLAN.md
graph/
  README.md
  build_graph.py
  index.html
  app.js
  styles.css
  vendor/                 # local library, with license notices if needed
  data/
    graph.generated.json
    concepts.json         # curated, later
    experiments.json      # curated, later
  tests/
```

1. **Generate and inspect.** Read the checked CSV and master metadata. Generate graph JSON and a validation report. Retain 121 checked records at the starting revision; do not confuse inferred membership edges with that count.
2. **Make it navigable.** Build repository/function projection, local inspector, search, filters, and neighbourhood expansion. Link back to source records. Deliver a runnable browser before adding elaborate data models.
3. **Add semantic structure.** Curate an initial small concept vocabulary around the seed neighbourhoods. Add explicit unit/convention nodes and adapters, separate from original records.
4. **Find new relationships.** Implement path browsing, branch/convergence previews, ranked candidate experiments and annotations. Keep associative routes distinct from validated pipelines.
5. **Make things tangible.** Add export into the 3D model environment, beginning with one actual numerical experiment rather than a generic visualization engine.

These are exploration layers, not deadlines. A useful first build need not implement all of them.

## 10. Verification and handoff

- Generator handles quoted commas, quotes, empty notes and UTF-8 correctly; repeated runs with unchanged inputs produce identical output.
- Each source connection ID resolves to exactly one original checked record. No missing endpoints; duplicate identifiers and malformed rows report clear errors.
- Repository projections preserve all underlying relation IDs; counts exclude membership/proposed links unless explicitly labelled.
- C044 appears as a directed feed; C003 shows convention risk; C007 shows its round-trip qualification; C055 shows the viscosity-unit caveat; C059 is not traversable as executable data flow.
- Search and filter work across the initial 121 records; inspect source evidence and notes; keyboard navigation and contrast remain usable.
- A regenerated graph cannot overwrite catalogue notes or curated annotations.
- Browse with network disabled after local dependencies are installed; render imported text safely, without arbitrary HTML or script execution.
- Document the exact launch and rebuild commands, source branch/revision, limitations, dependency licenses and what has actually been tested.

The first milestone is a working semantic web built from real F-round data, where the user can discover an unexpected relationship and understand why it matters in a few clicks. Everything else can grow from that.
