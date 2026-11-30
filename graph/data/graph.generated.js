window.F_ROUND_GRAPH = {
 "schema": 4,
 "sources": {
  "connections": {
   "file": "data/F_ROUND_CONNECTIONS.csv",
   "sha256": "3825cf71ee4151464a3d7a6fe32afce142abbb574bba5da2cfa893c469f64171",
   "rows": 121
  },
  "master": {
   "file": "data/F_ROUND_MASTER_4100.csv",
   "sha256": "56bd2c9e564346039916f4e2c3eace4e8884baec55cbbdb04b8bb1536caf9c85",
   "rows": 4169
  }
 },
 "counts": {
  "checked_records": 121,
  "by_kind": {
   "Feeds directly": 16,
   "Same calculation": 53,
   "Same quantity, different convention": 30,
   "Inverse pair": 14,
   "Same word, different quantity": 8
  },
  "run": 117,
  "read": 4,
  "cross_shelf": 101,
  "cross_language": 33,
  "functions": 174,
  "repositories": 104,
  "shelves": 38,
  "repository_edges": 120,
  "membership_links_not_counted_as_records": 278
 },
 "kinds": [
  {
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true
  },
  {
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false
  },
  {
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false
  },
  {
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true
  },
  {
   "kind": "Same word, different quantity",
   "direction": "none",
   "data_flow": false
  }
 ],
 "warnings": [],
 "nodes": [
  {
   "id": "shelf:Animal acoustics",
   "type": "shelf",
   "label": "Animal acoustics",
   "repositories": [
    "david-rx/BioLingual",
    "livingingroups/animal2vec",
    "microsoft/SPARROW",
    "timsainb/noisereduce",
    "xaviermouy/ecosound"
   ]
  },
  {
   "id": "shelf:Animal surveillance, plants and living-world computation",
   "type": "shelf",
   "label": "Animal surveillance, plants and living-world computation",
   "repositories": [
    "angrysky56/mycelium_network"
   ]
  },
  {
   "id": "shelf:Archaeology & digital heritage",
   "type": "shelf",
   "label": "Archaeology & digital heritage",
   "repositories": [
    "AkshayTallikar/software-archaeology",
    "Augtumn/IsoLeadToolkit",
    "JonnyCarter/Delivery-Archaeology",
    "franklinbaldo/digicomp",
    "mtomasini/PytheasSimulator"
   ]
  },
  {
   "id": "shelf:Artificial life",
   "type": "shelf",
   "label": "Artificial life",
   "repositories": [
    "MZaFaRM/TheLifeOfPy"
   ]
  },
  {
   "id": "shelf:Astronomical clocks and orreries",
   "type": "shelf",
   "label": "Astronomical clocks and orreries",
   "repositories": [
    "Chienlin1014/Orrery",
    "NDilanka/orrery",
    "TerjeRu/orrery",
    "tjyank/orrery-tui"
   ]
  },
  {
   "id": "shelf:Astronomical observation tools",
   "type": "shelf",
   "label": "Astronomical observation tools",
   "repositories": [
    "alexteachey/MoonPy",
    "guaix-ucm/megara-tools",
    "ovro-lwa/astrowidget",
    "spacetelescope/jwst_coronagraph_visibility"
   ]
  },
  {
   "id": "shelf:Beehives and unusual agriculture",
   "type": "shelf",
   "label": "Beehives and unusual agriculture",
   "repositories": [
    "cepdnaclk/e19-3yp-beehive-monitoring-system"
   ]
  },
  {
   "id": "shelf:Earthquakes and seismic tools",
   "type": "shelf",
   "label": "Earthquakes and seismic tools",
   "repositories": [
    "adjtomo/pysep",
    "agilescientific/bruges",
    "agilescientific/in-bruges",
    "aradfarahani/Seismology",
    "bqpseismology/seismology",
    "davofis/computational_seismology",
    "fatiando/fatiando",
    "hvasbath/beat",
    "krischer/jane",
    "lmizrahi/etas",
    "mnky9800n/Python-course-materials-for-seismology-students",
    "paudetseis/RfPy",
    "pyrocko/pyrocko",
    "pysmo/pysmo",
    "seisbench/seisbench",
    "seisman/HinetPy",
    "waidyanatha/openeew-seismology",
    "xdas-dev/xdas",
    "xumi1993/seispy"
   ]
  },
  {
   "id": "shelf:Fossil measurements and paleontology",
   "type": "shelf",
   "label": "Fossil measurements and paleontology",
   "repositories": [
    "strangeloopcanon/paleontology_analytics"
   ]
  },
  {
   "id": "shelf:Generative typography and glyphs",
   "type": "shelf",
   "label": "Generative typography and glyphs",
   "repositories": [
    "jojin1709/motion-canvas-studio-"
   ]
  },
  {
   "id": "shelf:Geochemistry & materials",
   "type": "shelf",
   "label": "Geochemistry & materials",
   "repositories": [
    "GeoBen93/Viscosity_of_magmatic_melts",
    "morganjwilliams/exploratory-geochemistry",
    "timpol/pysoplot"
   ]
  },
  {
   "id": "shelf:Graphs and networks",
   "type": "shelf",
   "label": "Graphs and networks",
   "repositories": [
    "Evolving-AI-Lab/synthesizing",
    "clips/pattern",
    "ericmjl/nxviz",
    "rewonc/pastalog"
   ]
  },
  {
   "id": "shelf:Handwriting and historical text",
   "type": "shelf",
   "label": "Handwriting and historical text",
   "repositories": [
    "isi-vista/VistaOCR"
   ]
  },
  {
   "id": "shelf:Historic cartography",
   "type": "shelf",
   "label": "Historic cartography",
   "repositories": [
    "hopechen067/MapStage"
   ]
  },
  {
   "id": "shelf:Light pollution and night maps",
   "type": "shelf",
   "label": "Light pollution and night maps",
   "repositories": [
    "mbeher2200/DarkHours",
    "topherchris420/nocturne"
   ]
  },
  {
   "id": "shelf:Mechanical music boxes and organs",
   "type": "shelf",
   "label": "Mechanical music boxes and organs",
   "repositories": [
    "NCAR/music-box-interactive"
   ]
  },
  {
   "id": "shelf:Microscopy & small worlds",
   "type": "shelf",
   "label": "Microscopy & small worlds",
   "repositories": [
    "mesoSPIM/mesoSPIM-control",
    "tferr/hIPNAT"
   ]
  },
  {
   "id": "shelf:Molecular shapes and crystal lattices",
   "type": "shelf",
   "label": "Molecular shapes and crystal lattices",
   "repositories": [
    "Molara-Lab/Molara",
    "superstar54/weas",
    "touchbr/Graphite",
    "ymatterlab/ycrystal"
   ]
  },
  {
   "id": "shelf:Moths insects and insect traps",
   "type": "shelf",
   "label": "Moths insects and insect traps",
   "repositories": [
    "farjon/insect_detection"
   ]
  },
  {
   "id": "shelf:Ocean currents and fluid dynamics",
   "type": "shelf",
   "label": "Ocean currents and fluid dynamics",
   "repositories": [
    "muhammadfahas/lautscan"
   ]
  },
  {
   "id": "shelf:Ocean hydrophones and acoustic ecology",
   "type": "shelf",
   "label": "Ocean hydrophones and acoustic ecology",
   "repositories": [
    "Ma-Weber/Tutorial-Deconvolution",
    "jackson-waschura/bioacoustic-detection"
   ]
  },
  {
   "id": "shelf:Optical computing and holograms",
   "type": "shelf",
   "label": "Optical computing and holograms",
   "repositories": [
    "choisuyeon/sawh",
    "computational-imaging/neural-3d-holography",
    "holodyne/slmsuite"
   ]
  },
  {
   "id": "shelf:Origami, folds and paper",
   "type": "shelf",
   "label": "Origami, folds and paper",
   "repositories": [
    "WebOrigami/origami",
    "rabbit-ear/rabbit-ear",
    "xizhonghua/origami"
   ]
  },
  {
   "id": "shelf:Peculiar interfaces, worlds, visual systems",
   "type": "shelf",
   "label": "Peculiar interfaces, worlds, visual systems",
   "repositories": [
    "jb3/meeple"
   ]
  },
  {
   "id": "shelf:Physics and space without tidy answers",
   "type": "shelf",
   "label": "Physics and space without tidy answers",
   "repositories": [
    "lemmingapex/N-bodyGravitySimulation",
    "rsamer/lightning-radar"
   ]
  },
  {
   "id": "shelf:Plotters & drawing machines",
   "type": "shelf",
   "label": "Plotters & drawing machines",
   "repositories": [
    "KilledByAPixel/VirtualPlotter",
    "PlotterClub/penplotPlayground"
   ]
  },
  {
   "id": "shelf:Procedural and generated worlds",
   "type": "shelf",
   "label": "Procedural and generated worlds",
   "repositories": [
    "IceCreamYou/THREE.Terrain",
    "xandergos/terrain-diffusion"
   ]
  },
  {
   "id": "shelf:Public transport and city motion",
   "type": "shelf",
   "label": "Public transport and city motion",
   "repositories": [
    "SafeRoboticsLab/VBD",
    "movsim/traffic-simulation-de",
    "quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control"
   ]
  },
  {
   "id": "shelf:Robots and tactile mechanisms",
   "type": "shelf",
   "label": "Robots and tactile mechanisms",
   "repositories": [
    "CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
    "MGross21/armctl"
   ]
  },
  {
   "id": "shelf:Satellites and orbital systems",
   "type": "shelf",
   "label": "Satellites and orbital systems",
   "repositories": [
    "AshivDhondea/Satellite_Ground_Track_Plotting_Python",
    "Flowm/satvis",
    "brodeau/gonzag",
    "nforrester/NexPlane"
   ]
  },
  {
   "id": "shelf:Scientific visualizations",
   "type": "shelf",
   "label": "Scientific visualizations",
   "repositories": [
    "Kitware/light-viz",
    "glumpy/glumpy"
   ]
  },
  {
   "id": "shelf:Sensors and telemetry",
   "type": "shelf",
   "label": "Sensors and telemetry",
   "repositories": [
    "synetica/enlink-decoder"
   ]
  },
  {
   "id": "shelf:Shipwrecks and maritime ghosts",
   "type": "shelf",
   "label": "Shipwrecks and maritime ghosts",
   "repositories": [
    "Alfredredbird/Open-Wrecks",
    "MercuryWorkshop/shipwrecked-pcb",
    "simon0302010/shipwrecked-badge-meshtastic"
   ]
  },
  {
   "id": "shelf:Sky, weather, satellites and unobservable phenomena",
   "type": "shelf",
   "label": "Sky, weather, satellites and unobservable phenomena",
   "repositories": [
    "nu-radio/radiotools"
   ]
  },
  {
   "id": "shelf:Small synthesizers and circuits",
   "type": "shelf",
   "label": "Small synthesizers and circuits",
   "repositories": [
    "GRiMMBIENT/grimm",
    "amacias/octo-vave",
    "hunterxiong2026/fm1-felucca-editor-2026",
    "marksweiss/tastywaves",
    "oscillr/LRRY"
   ]
  },
  {
   "id": "shelf:Sound sonification",
   "type": "shelf",
   "label": "Sound sonification",
   "repositories": [
    "ideoforms/isobar",
    "interactive-sonification/pya"
   ]
  },
  {
   "id": "shelf:Textures and materials",
   "type": "shelf",
   "label": "Textures and materials",
   "repositories": [
    "DarkGeekMS/artistic-style-transfer-using-texture-synthesis",
    "jessemelpolio/non-stationary_texture_syn",
    "kaist-ami/Paint-it"
   ]
  },
  {
   "id": "shelf:Weather balloon telemetry",
   "type": "shelf",
   "label": "Weather balloon telemetry",
   "repositories": [
    "patrickscottbest/balloonwars"
   ]
  },
  {
   "id": "repo:AkshayTallikar/software-archaeology",
   "type": "repository",
   "label": "software-archaeology",
   "repository": "AkshayTallikar/software-archaeology",
   "shelf": "Archaeology & digital heritage",
   "url": "https://github.com/AkshayTallikar/software-archaeology",
   "description": "Software Archaeology",
   "purpose": "artifacts / provenance",
   "language": "Python",
   "licence": "MIT",
   "stars": "1",
   "functions": [
    "fn:AkshayTallikar/software-archaeology:archaeology/infer/catalog.py#L54:endpoint_key_for"
   ],
   "connections": [
    "C059"
   ]
  },
  {
   "id": "repo:Alfredredbird/Open-Wrecks",
   "type": "repository",
   "label": "Open-Wrecks",
   "repository": "Alfredredbird/Open-Wrecks",
   "shelf": "Shipwrecks and maritime ghosts",
   "url": "https://github.com/Alfredredbird/Open-Wrecks",
   "description": "An Free And Open-Source ShipWreck Tracker And Viewer",
   "purpose": "lost vessels / sea positions",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "23",
   "functions": [
    "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance"
   ],
   "connections": [
    "C047",
    "C048"
   ]
  },
  {
   "id": "repo:AshivDhondea/Satellite_Ground_Track_Plotting_Python",
   "type": "repository",
   "label": "Satellite_Ground_Track_Plotting_Python",
   "repository": "AshivDhondea/Satellite_Ground_Track_Plotting_Python",
   "shelf": "Satellites and orbital systems",
   "url": "https://github.com/AshivDhondea/Satellite_Ground_Track_Plotting_Python",
   "description": "Python codes to plot satellite ground tracks.",
   "purpose": "coordinates / orbital events",
   "language": "Python",
   "licence": "MIT",
   "stars": "16",
   "functions": [
    "fn:AshivDhondea/Satellite_Ground_Track_Plotting_Python:AstroFunctions.py#L43:fnZeroTo2Pi"
   ],
   "connections": [
    "C090"
   ]
  },
  {
   "id": "repo:Augtumn/IsoLeadToolkit",
   "type": "repository",
   "label": "IsoLeadToolkit",
   "repository": "Augtumn/IsoLeadToolkit",
   "shelf": "Archaeology & digital heritage",
   "url": "https://github.com/Augtumn/IsoLeadToolkit",
   "description": "This is a software for analyzing archaeological lead isotope data.",
   "purpose": "artifacts / provenance",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "1",
   "functions": [
    "fn:Augtumn/IsoLeadToolkit:application/use_cases/export_image.py#L198:mm_to_inch"
   ],
   "connections": [
    "C058"
   ]
  },
  {
   "id": "repo:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
   "type": "repository",
   "label": "Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
   "repository": "CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
   "shelf": "Robots and tactile mechanisms",
   "url": "https://github.com/CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
   "description": "(COMPLETED) The University of Calgary 2023 mechanical engineering capstone group has put together this tutorial to help users understand and implement a pick and place controller to the Kinova Gen 3 robotic arm.",
   "purpose": "actuators / joint paths",
   "language": "Jupyter Notebook",
   "licence": "MIT",
   "stars": "11",
   "functions": [
    "fn:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial:PICK_PLACE/Python Pick and Place Files/smallest_angular_distance.py#L37:smallest_angular_distance_nolimits"
   ],
   "connections": [
    "C060",
    "C064"
   ]
  },
  {
   "id": "repo:Chienlin1014/Orrery",
   "type": "repository",
   "label": "Orrery",
   "repository": "Chienlin1014/Orrery",
   "shelf": "Astronomical clocks and orreries",
   "url": "https://github.com/Chienlin1014/Orrery",
   "description": "",
   "purpose": "moving celestial models",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "4",
   "functions": [
    "fn:Chienlin1014/Orrery:app.js#L108:withOpacity",
    "fn:Chienlin1014/Orrery:ephemeris.js#L27:angleDifference"
   ],
   "connections": [
    "C034",
    "C061",
    "C062"
   ]
  },
  {
   "id": "repo:DarkGeekMS/artistic-style-transfer-using-texture-synthesis",
   "type": "repository",
   "label": "artistic-style-transfer-using-texture-synthesis",
   "repository": "DarkGeekMS/artistic-style-transfer-using-texture-synthesis",
   "shelf": "Textures and materials",
   "url": "https://github.com/DarkGeekMS/artistic-style-transfer-using-texture-synthesis",
   "description": "A python implementation of artistic style transfer using texture synthesis.",
   "purpose": "patterns / surfaces / pixels",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "3",
   "functions": [
    "fn:DarkGeekMS/artistic-style-transfer-using-texture-synthesis:utils/segment.py#L83:cross"
   ],
   "connections": [
    "C111"
   ]
  },
  {
   "id": "repo:Evolving-AI-Lab/synthesizing",
   "type": "repository",
   "label": "synthesizing",
   "repository": "Evolving-AI-Lab/synthesizing",
   "shelf": "Graphs and networks",
   "url": "https://github.com/Evolving-AI-Lab/synthesizing",
   "description": "Code for paper \"Synthesizing the preferred inputs for neurons in neural networks via deep generator networks\"",
   "purpose": "edges / relationships",
   "language": "Python",
   "licence": "MIT",
   "stars": "470",
   "functions": [
    "fn:Evolving-AI-Lab/synthesizing:patchShow.py#L3:normalize"
   ],
   "connections": [
    "C082"
   ]
  },
  {
   "id": "repo:Flowm/satvis",
   "type": "repository",
   "label": "satvis",
   "repository": "Flowm/satvis",
   "shelf": "Satellites and orbital systems",
   "url": "https://github.com/Flowm/satvis",
   "description": "3D satellite tracker and pass predictor. 16,000+ satellites live on a globe or in a compass-aimed sky view, from CelesTrak element sets. Built with CesiumJS and Vue",
   "purpose": "coordinates / orbital events",
   "language": "TypeScript",
   "licence": "MIT",
   "stars": "412",
   "functions": [
    "fn:Flowm/satvis:scripts/starmap/cubemap.py#L208:encode"
   ],
   "connections": [
    "C053"
   ]
  },
  {
   "id": "repo:GRiMMBIENT/grimm",
   "type": "repository",
   "label": "grimm",
   "repository": "GRiMMBIENT/grimm",
   "shelf": "Small synthesizers and circuits",
   "url": "https://github.com/GRiMMBIENT/grimm",
   "description": "Dark ambient, dungeon synth and deathdream firmware for the M-VAVE FM-1: 4 tracks, 7 sound sources, real recorded choirs, tracks that play by themselves, 64-step sequencer, long tape, granular and reverb effects. Free and open source (GPL-3.0). Install via the FM-1 Firmware Hub; try it in the web emulator or edit sounds in the web editor.",
   "purpose": "sound synthesis / embedded controls",
   "language": "C",
   "licence": "GPL-3.0",
   "stars": "57",
   "functions": [
    "fn:GRiMMBIENT/grimm:tools/sampleio.py#L352:to_int16"
   ],
   "connections": [
    "C052"
   ]
  },
  {
   "id": "repo:GeoBen93/Viscosity_of_magmatic_melts",
   "type": "repository",
   "label": "Viscosity_of_magmatic_melts",
   "repository": "GeoBen93/Viscosity_of_magmatic_melts",
   "shelf": "Geochemistry & materials",
   "url": "https://github.com/GeoBen93/Viscosity_of_magmatic_melts",
   "description": "Melt geochemistry-based viscosity model employed in the thesis: `Post-caldera eruptions and pyroclastic density current hazards in the Main Ethiopian Rift'. By Ben Clarke (University of Edinburgh).",
   "purpose": "chemical state / computation",
   "language": "Jupyter Notebook",
   "licence": "MIT",
   "stars": "3",
   "functions": [
    "fn:GeoBen93/Viscosity_of_magmatic_melts:magmatic_melt_viscosity_caluclator.ipynb:calculate_viscosity"
   ],
   "connections": [
    "C055"
   ]
  },
  {
   "id": "repo:IceCreamYou/THREE.Terrain",
   "type": "repository",
   "label": "THREE.Terrain",
   "repository": "IceCreamYou/THREE.Terrain",
   "shelf": "Procedural and generated worlds",
   "url": "https://github.com/IceCreamYou/THREE.Terrain",
   "description": "A procedural terrain generation engine for use with the Three.js 3D graphics library for the web.",
   "purpose": "rules → geometry",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "925",
   "functions": [
    "fn:IceCreamYou/THREE.Terrain:src/noise.js#L155:lerp"
   ],
   "connections": [
    "C068"
   ]
  },
  {
   "id": "repo:JonnyCarter/Delivery-Archaeology",
   "type": "repository",
   "label": "Delivery-Archaeology",
   "repository": "JonnyCarter/Delivery-Archaeology",
   "shelf": "Archaeology & digital heritage",
   "url": "https://github.com/JonnyCarter/Delivery-Archaeology",
   "description": "Evidence-based software delivery analysis from Jira and GitHub. Find where delivery time actually goes.",
   "purpose": "artifacts / provenance",
   "language": "Python",
   "licence": "Apache-2.0",
   "stars": "1",
   "functions": [
    "fn:JonnyCarter/Delivery-Archaeology:src/delivery_archaeology/data_management.py#L51:format_bytes"
   ],
   "connections": [
    "C092"
   ]
  },
  {
   "id": "repo:KilledByAPixel/VirtualPlotter",
   "type": "repository",
   "label": "VirtualPlotter",
   "repository": "KilledByAPixel/VirtualPlotter",
   "shelf": "Plotters & drawing machines",
   "url": "https://github.com/KilledByAPixel/VirtualPlotter",
   "description": "A 3D pen plotter simulator in the browser.",
   "purpose": "paths / SVG / pen motion",
   "language": "JavaScript",
   "licence": "GPL-3.0",
   "stars": "19",
   "functions": [
    "fn:KilledByAPixel/VirtualPlotter:code/sim.js#L4:dist"
   ],
   "connections": [
    "C085"
   ]
  },
  {
   "id": "repo:Kitware/light-viz",
   "type": "repository",
   "label": "light-viz",
   "repository": "Kitware/light-viz",
   "shelf": "Scientific visualizations",
   "url": "https://github.com/Kitware/light-viz",
   "description": "Scientific Visualization application for tailored post-processing relying on a ParaViewWeb backend.",
   "purpose": "charts / color / physical meaning",
   "language": "JavaScript",
   "licence": "BSD-3-Clause",
   "stars": "22",
   "functions": [
    "fn:Kitware/light-viz:bin/light-viz-cli.js#L15:quotePath"
   ],
   "connections": [
    "C120"
   ]
  },
  {
   "id": "repo:MGross21/armctl",
   "type": "repository",
   "label": "armctl",
   "repository": "MGross21/armctl",
   "shelf": "Robots and tactile mechanisms",
   "url": "https://github.com/MGross21/armctl",
   "description": "Agnostic Robotic Manipulation Controller (armctl). A unified Python interface for controlling a variety of industrial and hobbyist robots from different manufacturers.",
   "purpose": "actuators / joint paths",
   "language": "Python",
   "licence": "MIT",
   "stars": "6",
   "functions": [
    "fn:MGross21/armctl:armctl/utils/units.py#L27:rad2deg"
   ],
   "connections": [
    "C011",
    "C042"
   ]
  },
  {
   "id": "repo:MZaFaRM/TheLifeOfPy",
   "type": "repository",
   "label": "TheLifeOfPy",
   "repository": "MZaFaRM/TheLifeOfPy",
   "shelf": "Artificial life",
   "url": "https://github.com/MZaFaRM/TheLifeOfPy",
   "description": "A simple artificial life simulator written in python.",
   "purpose": "agents / emergent behavior",
   "language": "Python",
   "licence": "MIT",
   "stars": "62",
   "functions": [
    "fn:MZaFaRM/TheLifeOfPy:src/helper.py#L207:hex_to_rgb"
   ],
   "connections": [
    "C027",
    "C032",
    "C037"
   ]
  },
  {
   "id": "repo:Ma-Weber/Tutorial-Deconvolution",
   "type": "repository",
   "label": "Tutorial-Deconvolution",
   "repository": "Ma-Weber/Tutorial-Deconvolution",
   "shelf": "Ocean hydrophones and acoustic ecology",
   "url": "https://github.com/Ma-Weber/Tutorial-Deconvolution",
   "description": "Tutorial for the deconvolution of hydrophone measurement data",
   "purpose": "underwater listening / acoustic data",
   "language": "Jupyter Notebook",
   "licence": "GPL-3.0",
   "stars": "3",
   "functions": [
    "fn:Ma-Weber/Tutorial-Deconvolution:TutorialFinal.ipynb:findnearestmatch"
   ],
   "connections": [
    "C107"
   ]
  },
  {
   "id": "repo:MercuryWorkshop/shipwrecked-pcb",
   "type": "repository",
   "label": "shipwrecked-pcb",
   "repository": "MercuryWorkshop/shipwrecked-pcb",
   "shelf": "Shipwrecks and maritime ghosts",
   "url": "https://github.com/MercuryWorkshop/shipwrecked-pcb",
   "description": "",
   "purpose": "lost vessels / sea positions",
   "language": "Python",
   "licence": "Unlicense",
   "stars": "4",
   "functions": [
    "fn:MercuryWorkshop/shipwrecked-pcb:announcement-sender/ellipticcurve/utils/binary.py#L5:hexFromInt"
   ],
   "connections": [
    "C117"
   ]
  },
  {
   "id": "repo:Molara-Lab/Molara",
   "type": "repository",
   "label": "Molara",
   "repository": "Molara-Lab/Molara",
   "shelf": "Molecular shapes and crystal lattices",
   "url": "https://github.com/Molara-Lab/Molara",
   "description": "Molara is a Python package for the visualization of chemical structures such as molecules or crystals. It provides a graphical user interface for importing structures from output files of popular computational chemistry software as well as for creating custom structures.",
   "purpose": "atomic geometry / symmetry",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "18",
   "functions": [
    "fn:Molara-Lab/Molara:src/molara/structure/io/importer_crystal.py#L24:robust_split"
   ],
   "connections": [
    "C121"
   ]
  },
  {
   "id": "repo:NCAR/music-box-interactive",
   "type": "repository",
   "label": "music-box-interactive",
   "repository": "NCAR/music-box-interactive",
   "shelf": "Mechanical music boxes and organs",
   "url": "https://github.com/NCAR/music-box-interactive",
   "description": "User interface for the MusicBox box/column model",
   "purpose": "mechanical sequencing / notes",
   "language": "JavaScript",
   "licence": "Apache-2.0",
   "stars": "3",
   "functions": [
    "fn:NCAR/music-box-interactive:src/components/Plots/temperatureUnits.js#L7:toKelvin"
   ],
   "connections": [
    "C012",
    "C013",
    "C014"
   ]
  },
  {
   "id": "repo:NDilanka/orrery",
   "type": "repository",
   "label": "orrery",
   "repository": "NDilanka/orrery",
   "shelf": "Astronomical clocks and orreries",
   "url": "https://github.com/NDilanka/orrery",
   "description": "Build, run, and watch autonomous Claude Code loops rendered as a living orbital star system. Tauri + Svelte + PixiJS app with a guarded Python loop engine.",
   "purpose": "moving celestial models",
   "language": "Python",
   "licence": "MIT",
   "stars": "2",
   "functions": [
    "fn:NDilanka/orrery:engine/orrery_loop/gate.py#L41:strip_ansi"
   ],
   "connections": [
    "C108",
    "C109"
   ]
  },
  {
   "id": "repo:PlotterClub/penplotPlayground",
   "type": "repository",
   "label": "penplotPlayground",
   "repository": "PlotterClub/penplotPlayground",
   "shelf": "Plotters & drawing machines",
   "url": "https://github.com/PlotterClub/penplotPlayground",
   "description": "Utilities for Pen Plotter Enthusiasts and Generative Artists",
   "purpose": "paths / SVG / pen motion",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "24",
   "functions": [
    "fn:PlotterClub/penplotPlayground:src/stackExecutor.js#L1:degToRad"
   ],
   "connections": [
    "C043"
   ]
  },
  {
   "id": "repo:SafeRoboticsLab/VBD",
   "type": "repository",
   "label": "VBD",
   "repository": "SafeRoboticsLab/VBD",
   "shelf": "Public transport and city motion",
   "url": "https://github.com/SafeRoboticsLab/VBD",
   "description": "[T-ITS] VBD: Versatile Behavior Diffusion for Generalized Traffic Agent Simulation",
   "purpose": "agents / city motion",
   "language": "Jupyter Notebook",
   "licence": "Apache-2.0",
   "stars": "112",
   "functions": [
    "fn:SafeRoboticsLab/VBD:vbd/data/data_utils.py#L57:wrap_to_pi"
   ],
   "connections": [
    "C091"
   ]
  },
  {
   "id": "repo:TerjeRu/orrery",
   "type": "repository",
   "label": "orrery",
   "repository": "TerjeRu/orrery",
   "shelf": "Astronomical clocks and orreries",
   "url": "https://github.com/TerjeRu/orrery",
   "description": "Live 3D orrery for Elite Dangerous. Reads your journal and draws the real system as you fly.",
   "purpose": "moving celestial models",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "3",
   "functions": [
    "fn:TerjeRu/orrery:ui/src/data-panel.js#L38:fmtTemp"
   ],
   "connections": [
    "C012"
   ]
  },
  {
   "id": "repo:WebOrigami/origami",
   "type": "repository",
   "label": "origami",
   "repository": "WebOrigami/origami",
   "shelf": "Origami, folds and paper",
   "url": "https://github.com/WebOrigami/origami",
   "description": "Monorepo for the primary Web Origami packages",
   "purpose": "creases / folded geometry",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "143",
   "functions": [
    "fn:WebOrigami/origami:language/src/runtime/errors.js#L109:highlightError"
   ],
   "connections": [
    "C109"
   ]
  },
  {
   "id": "repo:adjtomo/pysep",
   "type": "repository",
   "label": "pysep",
   "repository": "adjtomo/pysep",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/adjtomo/pysep",
   "description": "Seismogram Extraction and Processing: Seismic data retrieval and record sections",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "MIT",
   "stars": "34",
   "functions": [
    "fn:adjtomo/pysep:pysep/pplot.py#L414:find_nearest",
    "fn:adjtomo/pysep:pysep/utils/mt.py#L38:moment_magnitude"
   ],
   "connections": [
    "C051",
    "C107"
   ]
  },
  {
   "id": "repo:agilescientific/bruges",
   "type": "repository",
   "label": "bruges",
   "repository": "agilescientific/bruges",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/agilescientific/bruges",
   "description": "Bag of really useful geoscience equations and stuff",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "Apache-2.0",
   "stars": "323",
   "functions": [
    "fn:agilescientific/bruges:bruges/rockphysics/fluids.py#L19:rho_water",
    "fn:agilescientific/bruges:bruges/util/util.py#L180:next_pow2",
    "fn:agilescientific/bruges:bruges/util/util.py#L91:rms"
   ],
   "connections": [
    "C013",
    "C101",
    "C104"
   ]
  },
  {
   "id": "repo:agilescientific/in-bruges",
   "type": "repository",
   "label": "in-bruges",
   "repository": "agilescientific/in-bruges",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/agilescientific/in-bruges",
   "description": "A walking tour of bruges",
   "purpose": "ground vibration / waveforms",
   "language": "Jupyter Notebook",
   "licence": "Apache-2.0",
   "stars": "15",
   "functions": [
    "fn:agilescientific/in-bruges:notebooks_dev/Fluidsubs_from_ezygeo-ai_for_checking.ipynb:msat",
    "fn:agilescientific/in-bruges:notebooks_dev/Wedges_and_sigmoids_from_logs.ipynb:sigmoid"
   ],
   "connections": [
    "C105",
    "C114"
   ]
  },
  {
   "id": "repo:alexteachey/MoonPy",
   "type": "repository",
   "label": "MoonPy",
   "repository": "alexteachey/MoonPy",
   "shelf": "Astronomical observation tools",
   "url": "https://github.com/alexteachey/MoonPy",
   "description": "One-stop shop for downloading, detrending, visualizing, and fitting exoplanet and exomoon light curves.",
   "purpose": "celestial observations / coordinates",
   "language": "Python",
   "licence": "MIT",
   "stars": "12",
   "functions": [
    "fn:alexteachey/MoonPy:mp_fit.py#L41:transform_uniform",
    "fn:alexteachey/MoonPy:mp_tools.py#L126:inc_from_impact"
   ],
   "connections": [
    "C015",
    "C016",
    "C068",
    "C069"
   ]
  },
  {
   "id": "repo:amacias/octo-vave",
   "type": "repository",
   "label": "octo-vave",
   "repository": "amacias/octo-vave",
   "shelf": "Small synthesizers and circuits",
   "url": "https://github.com/amacias/octo-vave",
   "description": "A collector and configurator for the MVAVE FM-1 community of firmware projects",
   "purpose": "sound synthesis / embedded controls",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "5",
   "functions": [
    "fn:amacias/octo-vave:web/app.js#L37:hex"
   ],
   "connections": [
    "C056"
   ]
  },
  {
   "id": "repo:angrysky56/mycelium_network",
   "type": "repository",
   "label": "mycelium_network",
   "repository": "angrysky56/mycelium_network",
   "shelf": "Animal surveillance, plants and living-world computation",
   "url": "https://github.com/angrysky56/mycelium_network",
   "description": "Advanced environmental simulation and adaptive network that mimics biological mycelium behavior. The network demonstrates emergent intelligence by adapting to environmental conditions through specialized nodes for sensing, processing, and storage functions.",
   "purpose": "Environmental simulation of adaptive fungus-like networks.",
   "language": "Python",
   "licence": "MIT",
   "stars": "9",
   "functions": [
    "fn:angrysky56/mycelium_network:examples/archive/hybrid_example_fixed.py#L28:sigmoid"
   ],
   "connections": [
    "C114"
   ]
  },
  {
   "id": "repo:aradfarahani/Seismology",
   "type": "repository",
   "label": "Seismology",
   "repository": "aradfarahani/Seismology",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/aradfarahani/Seismology",
   "description": "This collection of scripts is designed to assist seismologists and geophysicists in their research and data analysis. Whether you’re processing seismic data, visualizing waveforms, or performing complex analyses, these tools will help streamline your workflow.",
   "purpose": "ground vibration / waveforms",
   "language": "Jupyter Notebook",
   "licence": "MIT",
   "stars": "31",
   "functions": [
    "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
    "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine"
   ],
   "connections": [
    "C001",
    "C002",
    "C003",
    "C019",
    "C020",
    "C021",
    "C022",
    "C023",
    "C024",
    "C044",
    "C045",
    "C047",
    "C065",
    "C073"
   ]
  },
  {
   "id": "repo:bqpseismology/seismology",
   "type": "repository",
   "label": "seismology",
   "repository": "bqpseismology/seismology",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/bqpseismology/seismology",
   "description": "A package for seismic source inversion. For testing, not completed!",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "MPL-2.0",
   "stars": "8",
   "functions": [
    "fn:bqpseismology/seismology:src/seismology/source.py#L107:spherical_to_cartesian"
   ],
   "connections": [
    "C005"
   ]
  },
  {
   "id": "repo:brodeau/gonzag",
   "type": "repository",
   "label": "gonzag",
   "repository": "brodeau/gonzag",
   "shelf": "Satellites and orbital systems",
   "url": "https://github.com/brodeau/gonzag",
   "description": "Interpolation of gridded 2D ocean/atmosphere GCM data onto 1D satellite tracks + spectral analysis",
   "purpose": "coordinates / orbital events",
   "language": "Jupyter Notebook",
   "licence": "GPL-3.0",
   "stars": "13",
   "functions": [
    "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine"
   ],
   "connections": [
    "C022",
    "C071"
   ]
  },
  {
   "id": "repo:cepdnaclk/e19-3yp-beehive-monitoring-system",
   "type": "repository",
   "label": "e19-3yp-beehive-monitoring-system",
   "repository": "cepdnaclk/e19-3yp-beehive-monitoring-system",
   "shelf": "Beehives and unusual agriculture",
   "url": "https://github.com/cepdnaclk/e19-3yp-beehive-monitoring-system",
   "description": "A beehive monitoring system using high quality camera and some sensors to detect bee absconding.",
   "purpose": "sensors / social insects",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "4",
   "functions": [
    "fn:cepdnaclk/e19-3yp-beehive-monitoring-system:code/backend/src/bridge/simulate.js#L141:saturationVapourPressure"
   ],
   "connections": [
    "C014"
   ]
  },
  {
   "id": "repo:choisuyeon/sawh",
   "type": "repository",
   "label": "sawh",
   "repository": "choisuyeon/sawh",
   "shelf": "Optical computing and holograms",
   "url": "https://github.com/choisuyeon/sawh",
   "description": "Code and data for Synthetic Aperture Waveguide Holography | Nature Photonics",
   "purpose": "light fields / optical geometry",
   "language": "Python",
   "licence": "MIT",
   "stars": "13",
   "functions": [
    "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma"
   ],
   "connections": [
    "C086",
    "C115"
   ]
  },
  {
   "id": "repo:clips/pattern",
   "type": "repository",
   "label": "pattern",
   "repository": "clips/pattern",
   "shelf": "Graphs and networks",
   "url": "https://github.com/clips/pattern",
   "description": "Web mining module for Python, with tools for scraping, natural language processing, machine learning, network analysis and visualization.",
   "purpose": "edges / relationships",
   "language": "Python",
   "licence": "BSD-3-Clause",
   "stars": "8856",
   "functions": [
    "fn:clips/pattern:pattern/metrics.py#L291:levenshtein"
   ],
   "connections": [
    "C084"
   ]
  },
  {
   "id": "repo:computational-imaging/neural-3d-holography",
   "type": "repository",
   "label": "neural-3d-holography",
   "repository": "computational-imaging/neural-3d-holography",
   "shelf": "Optical computing and holograms",
   "url": "https://github.com/computational-imaging/neural-3d-holography",
   "description": "Code and data for Neural 3D Holography | SIGGRAPH Asia 2021",
   "purpose": "light fields / optical geometry",
   "language": "Python",
   "licence": "MIT",
   "stars": "65",
   "functions": [
    "fn:computational-imaging/neural-3d-holography:utils.py#L413:signed_ang"
   ],
   "connections": [
    "C091"
   ]
  },
  {
   "id": "repo:david-rx/BioLingual",
   "type": "repository",
   "label": "BioLingual",
   "repository": "david-rx/BioLingual",
   "shelf": "Animal acoustics",
   "url": "https://github.com/david-rx/BioLingual",
   "description": "Contrastive language-audio pretraining for bioacoustics",
   "purpose": "recognition / acoustic features",
   "language": "Python",
   "licence": "Apache-2.0",
   "stars": "22",
   "functions": [
    "fn:david-rx/BioLingual:CLAP/src/laion_clap/training/data.py#L97:float32_to_int16"
   ],
   "connections": [
    "C078",
    "C079"
   ]
  },
  {
   "id": "repo:davofis/computational_seismology",
   "type": "repository",
   "label": "computational_seismology",
   "repository": "davofis/computational_seismology",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/davofis/computational_seismology",
   "description": "Jupyter notebooks. Suplementary material for the book Computational Seismology, A Practical Introduction - Heiner Igel",
   "purpose": "ground vibration / waveforms",
   "language": "Jupyter Notebook",
   "licence": "GPL-3.0",
   "stars": "35",
   "functions": [
    "fn:davofis/computational_seismology:Aki_Rich_sol/double_coupled.ipynb:cart2sph"
   ],
   "connections": [
    "C017"
   ]
  },
  {
   "id": "repo:ericmjl/nxviz",
   "type": "repository",
   "label": "nxviz",
   "repository": "ericmjl/nxviz",
   "shelf": "Graphs and networks",
   "url": "https://github.com/ericmjl/nxviz",
   "description": "Visualization Package for NetworkX",
   "purpose": "edges / relationships",
   "language": "Python",
   "licence": "MIT",
   "stars": "487",
   "functions": [
    "fn:ericmjl/nxviz:nxviz/backends/plotly_backend.py#L23:rgba_to_plotly_str",
    "fn:ericmjl/nxviz:nxviz/geometry.py#L40:correct_negative_angle",
    "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
    "fn:ericmjl/nxviz:nxviz/polcart.py#L52:to_degrees",
    "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian"
   ],
   "connections": [
    "C007",
    "C008",
    "C038",
    "C042",
    "C043",
    "C067",
    "C090"
   ]
  },
  {
   "id": "repo:farjon/insect_detection",
   "type": "repository",
   "label": "insect_detection",
   "repository": "farjon/insect_detection",
   "shelf": "Moths insects and insect traps",
   "url": "https://github.com/farjon/insect_detection",
   "description": "ASIMP project for insect detection",
   "purpose": "small organisms / camera or signal",
   "language": "Python",
   "licence": "MIT",
   "stars": "0",
   "functions": [
    "fn:farjon/insect_detection:pytorch_image_models/timm/utils/misc.py#L8:natural_key"
   ],
   "connections": [
    "C088"
   ]
  },
  {
   "id": "repo:fatiando/fatiando",
   "type": "repository",
   "label": "fatiando",
   "repository": "fatiando/fatiando",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/fatiando/fatiando",
   "description": "DEPRECATED in favor of our newer libraries (see www.fatiando.org). Python toolkit for modeling and inversion in geophysics.",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "BSD-3-Clause",
   "stars": "226",
   "functions": [
    "fn:fatiando/fatiando:fatiando/gravmag/eqlayer.py#L264:ncoeffs",
    "fn:fatiando/fatiando:fatiando/seismic/elastic_moduli.py#L52:lame_mu",
    "fn:fatiando/fatiando:fatiando/utils.py#L285:ang2vec",
    "fn:fatiando/fatiando:fatiando/utils.py#L322:dircos",
    "fn:fatiando/fatiando:fatiando/utils.py#L508:gaussian"
   ],
   "connections": [
    "C010",
    "C015",
    "C066",
    "C099",
    "C105",
    "C112"
   ]
  },
  {
   "id": "repo:franklinbaldo/digicomp",
   "type": "repository",
   "label": "digicomp",
   "repository": "franklinbaldo/digicomp",
   "shelf": "Archaeology & digital heritage",
   "url": "https://github.com/franklinbaldo/digicomp",
   "description": "Digital archaeology, software preservation and emulation of the Digicomp DR-70 astrology computer.",
   "purpose": "artifacts / provenance",
   "language": "Python",
   "licence": "MIT",
   "stars": "0",
   "functions": [
    "fn:franklinbaldo/digicomp:vendor/moira/coordinates_reference.py#L104:signed_angular_distance"
   ],
   "connections": [
    "C060",
    "C061"
   ]
  },
  {
   "id": "repo:glumpy/glumpy",
   "type": "repository",
   "label": "glumpy",
   "repository": "glumpy/glumpy",
   "shelf": "Scientific visualizations",
   "url": "https://github.com/glumpy/glumpy",
   "description": "Python+Numpy+OpenGL: fast, scalable and beautiful scientific visualization",
   "purpose": "charts / color / physical meaning",
   "language": "Python",
   "licence": "BSD-3-Clause",
   "stars": "1278",
   "functions": [
    "fn:glumpy/glumpy:examples/earth.py#L15:spheric_to_cartesian",
    "fn:glumpy/glumpy:examples/tutorial/glut-cube.py#L72:perspective",
    "fn:glumpy/glumpy:glumpy/graphics/collections/base_collection.py#L14:next_power_of_2"
   ],
   "connections": [
    "C006",
    "C080",
    "C102"
   ]
  },
  {
   "id": "repo:guaix-ucm/megara-tools",
   "type": "repository",
   "label": "megara-tools",
   "repository": "guaix-ucm/megara-tools",
   "shelf": "Astronomical observation tools",
   "url": "https://github.com/guaix-ucm/megara-tools",
   "description": "Tools for the analysis and visualization of data from the MEGARA instrument",
   "purpose": "celestial observations / coordinates",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "1",
   "functions": [
    "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart"
   ],
   "connections": [
    "C008"
   ]
  },
  {
   "id": "repo:holodyne/slmsuite",
   "type": "repository",
   "label": "slmsuite",
   "repository": "holodyne/slmsuite",
   "shelf": "Optical computing and holograms",
   "url": "https://github.com/holodyne/slmsuite",
   "description": "Python package for high-performance spatial light modulator (SLM) control and holography. Supports features from aberration-corrected 3D point clouds to automated Fourier-domain calibrations.",
   "purpose": "light fields / optical geometry",
   "language": "Python",
   "licence": "MIT",
   "stars": "203",
   "functions": [
    "fn:holodyne/slmsuite:slmsuite/holography/toolbox/phase/_zernike.py#L90:zernike_order_number"
   ],
   "connections": [
    "C099"
   ]
  },
  {
   "id": "repo:hopechen067/MapStage",
   "type": "repository",
   "label": "MapStage",
   "repository": "hopechen067/MapStage",
   "shelf": "Historic cartography",
   "url": "https://github.com/hopechen067/MapStage",
   "description": "MapStage: a narrative map stage for historical videos. MapLibre engine + agent skill, antique parchment look, routes, place names, seek(t) frame capture.",
   "purpose": "time-indexed geography",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "531",
   "functions": [
    "fn:hopechen067/MapStage:mapstage/tuner/scripts/build-polar-ice.mjs#L42:closeRing",
    "fn:hopechen067/MapStage:mapstage/tuner/scripts/simplify-landcover-globe.mjs#L168:orient"
   ],
   "connections": [
    "C103",
    "C111"
   ]
  },
  {
   "id": "repo:hunterxiong2026/fm1-felucca-editor-2026",
   "type": "repository",
   "label": "fm1-felucca-editor-2026",
   "repository": "hunterxiong2026/fm1-felucca-editor-2026",
   "shelf": "Small synthesizers and circuits",
   "url": "https://github.com/hunterxiong2026/fm1-felucca-editor-2026",
   "description": "M-VAVE FM-1 synthesizer control via SysEx (Felucca firmware)",
   "purpose": "sound synthesis / embedded controls",
   "language": "Python",
   "licence": "MIT",
   "stars": "4",
   "functions": [
    "fn:hunterxiong2026/fm1-felucca-editor-2026:scripts/felucca_link.py#L238:v14enc"
   ],
   "connections": [
    "C113",
    "C118"
   ]
  },
  {
   "id": "repo:hvasbath/beat",
   "type": "repository",
   "label": "beat",
   "repository": "hvasbath/beat",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/hvasbath/beat",
   "description": "Bayesian Earthquake Analysis Tool",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "160",
   "functions": [
    "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
    "fn:hvasbath/beat:beat/models/distributions.py#L225:cartesian_from_polar"
   ],
   "connections": [
    "C002",
    "C004",
    "C006"
   ]
  },
  {
   "id": "repo:ideoforms/isobar",
   "type": "repository",
   "label": "isobar",
   "repository": "ideoforms/isobar",
   "shelf": "Sound sonification",
   "url": "https://github.com/ideoforms/isobar",
   "description": "A Python package for creating and manipulating musical patterns, designed for use in algorithmic composition, generative music and sonification. Can be used to generate MIDI events, MIDI files, OSC messages, or custom actions.",
   "purpose": "data → pitch, timbre, rhythm",
   "language": "Python",
   "licence": "MIT",
   "stars": "440",
   "functions": [
    "fn:ideoforms/isobar:isobar/util.py#L191:midi_semitones_to_frequency_ratio",
    "fn:ideoforms/isobar:isobar/util.py#L204:frequency_ratio_to_midi_semitones",
    "fn:ideoforms/isobar:isobar/util.py#L22:normalize"
   ],
   "connections": [
    "C074",
    "C075",
    "C096"
   ]
  },
  {
   "id": "repo:interactive-sonification/pya",
   "type": "repository",
   "label": "pya",
   "repository": "interactive-sonification/pya",
   "shelf": "Sound sonification",
   "url": "https://github.com/interactive-sonification/pya",
   "description": "Python audio coding classes - for dsp and sonification",
   "purpose": "Python building blocks for DSP and sonification.",
   "language": "Python",
   "licence": "MIT",
   "stars": "39",
   "functions": [
    "fn:interactive-sonification/pya:pya/helper/helpers.py#L189:next_pow2",
    "fn:interactive-sonification/pya:pya/helper/helpers.py#L208:round_half_up",
    "fn:interactive-sonification/pya:pya/helper/helpers.py#L46:normalize"
   ],
   "connections": [
    "C081",
    "C094",
    "C101"
   ]
  },
  {
   "id": "repo:isi-vista/VistaOCR",
   "type": "repository",
   "label": "VistaOCR",
   "repository": "isi-vista/VistaOCR",
   "shelf": "Handwriting and historical text",
   "url": "https://github.com/isi-vista/VistaOCR",
   "description": "ISI's Optical Character Recognition (OCR) software for machine-print and handwriting data",
   "purpose": "script / line / document extraction",
   "language": "Python",
   "licence": "Apache-2.0",
   "stars": "27",
   "functions": [
    "fn:isi-vista/VistaOCR:src/textutils.py#L264:edit_distance"
   ],
   "connections": [
    "C083",
    "C084"
   ]
  },
  {
   "id": "repo:jackson-waschura/bioacoustic-detection",
   "type": "repository",
   "label": "bioacoustic-detection",
   "repository": "jackson-waschura/bioacoustic-detection",
   "shelf": "Ocean hydrophones and acoustic ecology",
   "url": "https://github.com/jackson-waschura/bioacoustic-detection",
   "description": "A pre-trained model and API for detecting humpback whale vocalizations in hydrophone recordings.",
   "purpose": "underwater listening / acoustic data",
   "language": "Jupyter Notebook",
   "licence": "MIT",
   "stars": "1",
   "functions": [
    "fn:jackson-waschura/bioacoustic-detection:src/bioacoustic_detection/utils/annot.py#L146:levenshteinDistanceDP"
   ],
   "connections": [
    "C083"
   ]
  },
  {
   "id": "repo:jb3/meeple",
   "type": "repository",
   "label": "meeple",
   "repository": "jb3/meeple",
   "shelf": "Peculiar interfaces, worlds, visual systems",
   "url": "https://github.com/jb3/meeple",
   "description": "Meeple is an ambient, procedurally generated isometric voxel world",
   "purpose": "",
   "language": "Rust",
   "licence": "MIT",
   "stars": "0",
   "functions": [
    "fn:jb3/meeple:web/audio/core.js#L57:smooth",
    "fn:jb3/meeple:web/audio/music.js#L25:midi"
   ],
   "connections": [
    "C074",
    "C106"
   ]
  },
  {
   "id": "repo:jessemelpolio/non-stationary_texture_syn",
   "type": "repository",
   "label": "non-stationary_texture_syn",
   "repository": "jessemelpolio/non-stationary_texture_syn",
   "shelf": "Textures and materials",
   "url": "https://github.com/jessemelpolio/non-stationary_texture_syn",
   "description": "Code used for texture synthesis using GAN",
   "purpose": "patterns / surfaces / pixels",
   "language": "Python",
   "licence": "MIT",
   "stars": "374",
   "functions": [
    "fn:jessemelpolio/non-stationary_texture_syn:util/perlin2d.py#L20:lerp"
   ],
   "connections": [
    "C069"
   ]
  },
  {
   "id": "repo:jojin1709/motion-canvas-studio-",
   "type": "repository",
   "label": "motion-canvas-studio-",
   "repository": "jojin1709/motion-canvas-studio-",
   "shelf": "Generative typography and glyphs",
   "url": "https://github.com/jojin1709/motion-canvas-studio-",
   "description": "High-performance GPU-accelerated procedural motion video generator & AI storyboard engine. Built with WebGL GLSL shaders, kinetic typography, Web Audio synth, Cloudflare Workers AI edge, and zero-server video export.",
   "purpose": "letterforms / font outlines",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "3",
   "functions": [
    "fn:jojin1709/motion-canvas-studio-:app.js#L440:hexToRgb"
   ],
   "connections": [
    "C028"
   ]
  },
  {
   "id": "repo:kaist-ami/Paint-it",
   "type": "repository",
   "label": "Paint-it",
   "repository": "kaist-ami/Paint-it",
   "shelf": "Textures and materials",
   "url": "https://github.com/kaist-ami/Paint-it",
   "description": "[CVPR'24] Official PyTorch Implementation of \"Paint-it: Text-to-Texture Synthesis via Deep Convolutional Texture Map Optimization and Physically-Based Rendering\"",
   "purpose": "patterns / surfaces / pixels",
   "language": "Python",
   "licence": "MIT",
   "stars": "231",
   "functions": [
    "fn:kaist-ami/Paint-it:nvdiff_render/util.py#L68:mse_to_psnr"
   ],
   "connections": [
    "C076"
   ]
  },
  {
   "id": "repo:krischer/jane",
   "type": "repository",
   "label": "jane",
   "repository": "krischer/jane",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/krischer/jane",
   "description": "Jane - Document Database for Seismology",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "28",
   "functions": [
    "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km"
   ],
   "connections": [
    "C049",
    "C050"
   ]
  },
  {
   "id": "repo:lemmingapex/N-bodyGravitySimulation",
   "type": "repository",
   "label": "N-bodyGravitySimulation",
   "repository": "lemmingapex/N-bodyGravitySimulation",
   "shelf": "Physics and space without tidy answers",
   "url": "https://github.com/lemmingapex/N-bodyGravitySimulation",
   "description": "N-body Gravity Simulation",
   "purpose": "",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "48",
   "functions": [
    "fn:lemmingapex/N-bodyGravitySimulation:planets.js#L505:componentToHex",
    "fn:lemmingapex/N-bodyGravitySimulation:planets.js#L510:rgbToHex"
   ],
   "connections": [
    "C029",
    "C032",
    "C116"
   ]
  },
  {
   "id": "repo:livingingroups/animal2vec",
   "type": "repository",
   "label": "animal2vec",
   "repository": "livingingroups/animal2vec",
   "shelf": "Animal acoustics",
   "url": "https://github.com/livingingroups/animal2vec",
   "description": "animal2vec: A self-supervised transformer for rare-event raw audio input",
   "purpose": "recognition / acoustic features",
   "language": "Python",
   "licence": "MIT",
   "stars": "34",
   "functions": [
    "fn:livingingroups/animal2vec:nn/modalities/base.py#L492:get_annealed_rate"
   ],
   "connections": [
    "C110"
   ]
  },
  {
   "id": "repo:lmizrahi/etas",
   "type": "repository",
   "label": "etas",
   "repository": "lmizrahi/etas",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/lmizrahi/etas",
   "description": "calibrate ETAS, simulate using ETAS, estimate completeness magnitude & magnitude frequency distribution",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "MIT",
   "stars": "104",
   "functions": [
    "fn:lmizrahi/etas:etas/inversion.py#L320:haversine",
    "fn:lmizrahi/etas:etas/mc_b_est.py#L22:round_half_up"
   ],
   "connections": [
    "C024",
    "C094",
    "C095"
   ]
  },
  {
   "id": "repo:marksweiss/tastywaves",
   "type": "repository",
   "label": "tastywaves",
   "repository": "marksweiss/tastywaves",
   "shelf": "Small synthesizers and circuits",
   "url": "https://github.com/marksweiss/tastywaves",
   "description": "TastyWaves: a wavetable synthesizer firmware for the M-VAVE FM-1. Sounds Delicious!",
   "purpose": "sound synthesis / embedded controls",
   "language": "C",
   "licence": "GPL-3.0",
   "stars": "7",
   "functions": [
    "fn:marksweiss/tastywaves:tools/web/convert.js#L17:roundEven",
    "fn:marksweiss/tastywaves:tools/web/convert.js#L186:naturalKey",
    "fn:marksweiss/tastywaves:tools/web/vwlink.js#L60:latin1"
   ],
   "connections": [
    "C088",
    "C095",
    "C119"
   ]
  },
  {
   "id": "repo:mbeher2200/DarkHours",
   "type": "repository",
   "label": "DarkHours",
   "repository": "mbeher2200/DarkHours",
   "shelf": "Light pollution and night maps",
   "url": "https://github.com/mbeher2200/DarkHours",
   "description": "Landscape Astrophotography and dark-sky planner — predicts weather, lunar cycles, Milky Way visibility, light pollution, meteor showrs, and Auroras. It finds nearby dark-sky sites, and best nights.",
   "purpose": "artificial light / time and place",
   "language": "Python",
   "licence": "MIT",
   "stars": "74",
   "functions": [
    "fn:mbeher2200/DarkHours:darkhours/aurora.py#L126:geomagnetic_latitude",
    "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
    "fn:mbeher2200/DarkHours:darkhours/format_ctx.py#L115:cardinal",
    "fn:mbeher2200/DarkHours:darkhours/moonlight.py#L136:nelm_from_sqm"
   ],
   "connections": [
    "C001",
    "C026",
    "C046",
    "C098",
    "C100"
   ]
  },
  {
   "id": "repo:mesoSPIM/mesoSPIM-control",
   "type": "repository",
   "label": "mesoSPIM-control",
   "repository": "mesoSPIM/mesoSPIM-control",
   "shelf": "Microscopy & small worlds",
   "url": "https://github.com/mesoSPIM/mesoSPIM-control",
   "description": "Image acquisition software for mesoSPIM light-sheet microscopes.",
   "purpose": "microscopic images / segmentation",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "50",
   "functions": [
    "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/plugins/utils.py#L24:normalized_to_uint16",
    "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/utils/optimization.py#L53:gaussian_1d"
   ],
   "connections": [
    "C079",
    "C112"
   ]
  },
  {
   "id": "repo:microsoft/SPARROW",
   "type": "repository",
   "label": "SPARROW",
   "repository": "microsoft/SPARROW",
   "shelf": "Animal acoustics",
   "url": "https://github.com/microsoft/SPARROW",
   "description": "SPARROW — Solar-Powered Acoustic and Remote Recording Observation Watch. An AI-enabled edge device for biodiversity monitoring with camera-trap imaging and bioacoustic recording. By Microsoft AI for Good Lab.",
   "purpose": "Solar-powered field station for acoustic and camera-trap monitoring.",
   "language": "Python",
   "licence": "MIT",
   "stars": "73",
   "functions": [
    "fn:microsoft/SPARROW:sparrow/controller_settings.py#L130:volts_to_bytes"
   ],
   "connections": [
    "C057"
   ]
  },
  {
   "id": "repo:mnky9800n/Python-course-materials-for-seismology-students",
   "type": "repository",
   "label": "Python-course-materials-for-seismology-students",
   "repository": "mnky9800n/Python-course-materials-for-seismology-students",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/mnky9800n/Python-course-materials-for-seismology-students",
   "description": "a library of various tools and notebooks for catalog analysis",
   "purpose": "ground vibration / waveforms",
   "language": "Jupyter Notebook",
   "licence": "MIT",
   "stars": "32",
   "functions": [
    "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
    "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L98:spherical_to_cartesian"
   ],
   "connections": [
    "C009",
    "C041",
    "C065"
   ]
  },
  {
   "id": "repo:morganjwilliams/exploratory-geochemistry",
   "type": "repository",
   "label": "exploratory-geochemistry",
   "repository": "morganjwilliams/exploratory-geochemistry",
   "shelf": "Geochemistry & materials",
   "url": "https://github.com/morganjwilliams/exploratory-geochemistry",
   "description": "Exploratory Multivariate Analysis of Geochemical Datasets",
   "purpose": "chemical state / computation",
   "language": "Jupyter Notebook",
   "licence": "MIT",
   "stars": "7",
   "functions": [
    "fn:morganjwilliams/exploratory-geochemistry:src/compositions.py#L7:close"
   ],
   "connections": [
    "C096"
   ]
  },
  {
   "id": "repo:movsim/traffic-simulation-de",
   "type": "repository",
   "label": "traffic-simulation-de",
   "repository": "movsim/traffic-simulation-de",
   "shelf": "Public transport and city motion",
   "url": "https://github.com/movsim/traffic-simulation-de",
   "description": "Source code for javascript simulation of website",
   "purpose": "agents / city motion",
   "language": "JavaScript",
   "licence": "GPL-3.0",
   "stars": "1057",
   "functions": [
    "fn:movsim/traffic-simulation-de:js/colormanip.js#L22:hslToRgb"
   ],
   "connections": [
    "C035",
    "C036"
   ]
  },
  {
   "id": "repo:mtomasini/PytheasSimulator",
   "type": "repository",
   "label": "PytheasSimulator",
   "repository": "mtomasini/PytheasSimulator",
   "shelf": "Archaeology & digital heritage",
   "url": "https://github.com/mtomasini/PytheasSimulator",
   "description": "A software to simulate seafaring in the Bronze Age.",
   "purpose": "artifacts / provenance",
   "language": "Jupyter Notebook",
   "licence": "MIT",
   "stars": "0",
   "functions": [
    "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L103:difference_between_geographic_angles",
    "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy"
   ],
   "connections": [
    "C045",
    "C064"
   ]
  },
  {
   "id": "repo:muhammadfahas/lautscan",
   "type": "repository",
   "label": "lautscan",
   "repository": "muhammadfahas/lautscan",
   "shelf": "Ocean currents and fluid dynamics",
   "url": "https://github.com/muhammadfahas/lautscan",
   "description": "LAUT SCAN is an open-source marine intelligence platform that visualizes oceanographic and satellite data to help users explore potential fishing grounds. Featuring interactive maps, sea surface temperature, chlorophyll-a, ocean currents, and marine data integration. Built for accessible marine insights.",
   "purpose": "fluid flows / coordinates",
   "language": "Python",
   "licence": "MIT",
   "stars": "0",
   "functions": [
    "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
    "fn:muhammadfahas/lautscan:web/_worker.js#L431:wrapLonDelta",
    "fn:muhammadfahas/lautscan:web/_worker.js#L574:computeGlobalSst",
    "fn:muhammadfahas/lautscan:web/_worker.js#L648:smoothstep",
    "fn:muhammadfahas/lautscan:web/_worker.js#L653:sstToRgba"
   ],
   "connections": [
    "C025",
    "C038",
    "C044",
    "C046",
    "C063",
    "C100",
    "C106"
   ]
  },
  {
   "id": "repo:nforrester/NexPlane",
   "type": "repository",
   "label": "NexPlane",
   "repository": "nforrester/NexPlane",
   "shelf": "Satellites and orbital systems",
   "url": "https://github.com/nforrester/NexPlane",
   "description": "Track airplanes and satellites using a Celestron or Sky-Watcher telescope mount",
   "purpose": "coordinates / orbital events",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "44",
   "functions": [
    "fn:nforrester/NexPlane:nexstar.py#L52:b24_to_rad",
    "fn:nforrester/NexPlane:nexstar.py#L71:from_hex"
   ],
   "connections": [
    "C011",
    "C116",
    "C117"
   ]
  },
  {
   "id": "repo:nu-radio/radiotools",
   "type": "repository",
   "label": "radiotools",
   "repository": "nu-radio/radiotools",
   "shelf": "Sky, weather, satellites and unobservable phenomena",
   "url": "https://github.com/nu-radio/radiotools",
   "description": "A tool package for cosmic-ray and neutrino radio detectors",
   "purpose": "Physics utilities for radio-based cosmic ray and neutrino detectors.",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "8",
   "functions": [
    "fn:nu-radio/radiotools:radiotools/helper.py#L13:linear_to_dB",
    "fn:nu-radio/radiotools:radiotools/helper.py#L229:spherical_to_cartesian",
    "fn:nu-radio/radiotools:radiotools/helper.py#L241:cartesian_to_spherical",
    "fn:nu-radio/radiotools:radiotools/helper.py#L419:get_magnetic_field_vector_from_inc",
    "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
    "fn:nu-radio/radiotools:radiotools/helper.py#L882:covariance_to_correlation",
    "fn:nu-radio/radiotools:radiotools/plthelpers.py#L589:get_color"
   ],
   "connections": [
    "C003",
    "C004",
    "C005",
    "C010",
    "C017",
    "C018",
    "C037",
    "C054",
    "C075",
    "C076",
    "C097"
   ]
  },
  {
   "id": "repo:oscillr/LRRY",
   "type": "repository",
   "label": "LRRY",
   "repository": "oscillr/LRRY",
   "shelf": "Small synthesizers and circuits",
   "url": "https://github.com/oscillr/LRRY",
   "description": "L/RRY: Stereo-Field Morphing Synthesizer for the M-VAVE FM-1, by OSCILL/R",
   "purpose": "sound synthesis / embedded controls",
   "language": "C",
   "licence": "GPL-3.0",
   "stars": "4",
   "functions": [
    "fn:oscillr/LRRY:lrry/web/editor/proto.js#L10:rv14",
    "fn:oscillr/LRRY:lrry/web/editor/proto.js#L11:asc",
    "fn:oscillr/LRRY:lrry/web/editor/proto.js#L9:v14"
   ],
   "connections": [
    "C113",
    "C118",
    "C119"
   ]
  },
  {
   "id": "repo:ovro-lwa/astrowidget",
   "type": "repository",
   "label": "astrowidget",
   "repository": "ovro-lwa/astrowidget",
   "shelf": "Astronomical observation tools",
   "url": "https://github.com/ovro-lwa/astrowidget",
   "description": "Interactive radio astronomy visualization for Jupyter",
   "purpose": "celestial observations / coordinates",
   "language": "Python",
   "licence": "BSD-3-Clause",
   "stars": "0",
   "functions": [
    "fn:ovro-lwa/astrowidget:js/inline_widget.js#L1173:fmtRA",
    "fn:ovro-lwa/astrowidget:js/inline_widget.js#L1177:fmtDec"
   ],
   "connections": [
    "C039",
    "C040"
   ]
  },
  {
   "id": "repo:patrickscottbest/balloonwars",
   "type": "repository",
   "label": "balloonwars",
   "repository": "patrickscottbest/balloonwars",
   "shelf": "Weather balloon telemetry",
   "url": "https://github.com/patrickscottbest/balloonwars",
   "description": "A python program to calculate the scientific parameters of launching of a totally-not-for-spying weather balloon.",
   "purpose": "atmospheric paths / environmental readings",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "1",
   "functions": [
    "fn:patrickscottbest/balloonwars:balloonwars.py#L13:reynolds_pipe"
   ],
   "connections": [
    "C055"
   ]
  },
  {
   "id": "repo:paudetseis/RfPy",
   "type": "repository",
   "label": "RfPy",
   "repository": "paudetseis/RfPy",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/paudetseis/RfPy",
   "description": "Teleseismic receiver function calculation and post-processing",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "MIT",
   "stars": "53",
   "functions": [
    "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine"
   ],
   "connections": [
    "C019",
    "C070"
   ]
  },
  {
   "id": "repo:pyrocko/pyrocko",
   "type": "repository",
   "label": "pyrocko",
   "repository": "pyrocko/pyrocko",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/pyrocko/pyrocko",
   "description": "An official read-only mirror of https://git.pyrocko.org/pyrocko/pyrocko. A seismology toolkit for Python.",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "253",
   "functions": [
    "fn:pyrocko/pyrocko:src/moment_tensor.py#L248:magnitude_to_moment",
    "fn:pyrocko/pyrocko:src/orthodrome.py#L969:angle_difference",
    "fn:pyrocko/pyrocko:src/plot/beachball.py#L66:close_poly",
    "fn:pyrocko/pyrocko:src/util.py#L2942:qjoin_s"
   ],
   "connections": [
    "C051",
    "C062",
    "C063",
    "C103",
    "C121"
   ]
  },
  {
   "id": "repo:pysmo/pysmo",
   "type": "repository",
   "label": "pysmo",
   "repository": "pysmo/pysmo",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/pysmo/pysmo",
   "description": "Python types for Seismology",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "22",
   "functions": [
    "fn:pysmo/pysmo:src/pysmo/lib/converters.py#L32:to_longitude"
   ],
   "connections": [
    "C025",
    "C026"
   ]
  },
  {
   "id": "repo:quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control",
   "type": "repository",
   "label": "Reinforcement_Learning_for_Traffic_Light_Control",
   "repository": "quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control",
   "shelf": "Public transport and city motion",
   "url": "https://github.com/quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control",
   "description": "Apply deep reinforcement learning methods including DQN, DDPG for traffic light control in simulation (discrete environment), to prove the 'Green Wave' phenomenon in intelligent traffic system.",
   "purpose": "agents / city motion",
   "language": "Python",
   "licence": "Apache-2.0",
   "stars": "89",
   "functions": [
    "fn:quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control:6.ddpg_for_single/common/console_util.py#L42:colorize"
   ],
   "connections": [
    "C108"
   ]
  },
  {
   "id": "repo:rabbit-ear/rabbit-ear",
   "type": "repository",
   "label": "rabbit-ear",
   "repository": "rabbit-ear/rabbit-ear",
   "shelf": "Origami, folds and paper",
   "url": "https://github.com/rabbit-ear/rabbit-ear",
   "description": "computational origami library",
   "purpose": "creases / folded geometry",
   "language": "JavaScript",
   "licence": "GPL-3.0",
   "stars": "656",
   "functions": [
    "fn:rabbit-ear/rabbit-ear:src/general/hashCode.js#L18:hashCode",
    "fn:rabbit-ear/rabbit-ear:src/general/number.js#L10:countPlaces",
    "fn:rabbit-ear/rabbit-ear:src/math/matrix4.js#L317:makePerspectiveMatrix4",
    "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L22:hslToRgb",
    "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L54:hexToRgb",
    "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L73:rgbToHex",
    "fn:rabbit-ear/rabbit-ear:src/svg/constructor/extensions/arrow/makeArrowPaths.js#L16:pointsToPath",
    "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart"
   ],
   "connections": [
    "C007",
    "C027",
    "C028",
    "C030",
    "C031",
    "C033",
    "C035",
    "C059",
    "C067",
    "C080",
    "C087",
    "C089"
   ]
  },
  {
   "id": "repo:rewonc/pastalog",
   "type": "repository",
   "label": "pastalog",
   "repository": "rewonc/pastalog",
   "shelf": "Graphs and networks",
   "url": "https://github.com/rewonc/pastalog",
   "description": "Simple, realtime visualization of neural network training performance.",
   "purpose": "edges / relationships",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "420",
   "functions": [
    "fn:rewonc/pastalog:src/lib.js#L40:hashCode",
    "fn:rewonc/pastalog:src/lib.js#L66:stringToColor"
   ],
   "connections": [
    "C033",
    "C034",
    "C087"
   ]
  },
  {
   "id": "repo:rsamer/lightning-radar",
   "type": "repository",
   "label": "lightning-radar",
   "repository": "rsamer/lightning-radar",
   "shelf": "Physics and space without tidy answers",
   "url": "https://github.com/rsamer/lightning-radar",
   "description": "Real-time lightning strike map and storm tracker built with Python + React.",
   "purpose": "",
   "language": "Python",
   "licence": "MIT",
   "stars": "0",
   "functions": [
    "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine"
   ],
   "connections": [
    "C020",
    "C070",
    "C071",
    "C072"
   ]
  },
  {
   "id": "repo:seisbench/seisbench",
   "type": "repository",
   "label": "seisbench",
   "repository": "seisbench/seisbench",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/seisbench/seisbench",
   "description": "SeisBench - A toolbox for machine learning in seismology",
   "purpose": "ground vibration / waveforms",
   "language": "Jupyter Notebook",
   "licence": "GPL-3.0",
   "stars": "431",
   "functions": [
    "fn:seisbench/seisbench:seisbench/util/torch_helpers.py#L23:min_max_normalization"
   ],
   "connections": [
    "C081",
    "C082"
   ]
  },
  {
   "id": "repo:seisman/HinetPy",
   "type": "repository",
   "label": "HinetPy",
   "repository": "seisman/HinetPy",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/seisman/HinetPy",
   "description": "A Python package for accessing and processing NIED Hi-net seismic data.",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "MIT",
   "stars": "101",
   "functions": [
    "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine"
   ],
   "connections": [
    "C023"
   ]
  },
  {
   "id": "repo:simon0302010/shipwrecked-badge-meshtastic",
   "type": "repository",
   "label": "shipwrecked-badge-meshtastic",
   "repository": "simon0302010/shipwrecked-badge-meshtastic",
   "shelf": "Shipwrecks and maritime ghosts",
   "url": "https://github.com/simon0302010/shipwrecked-badge-meshtastic",
   "description": "Meshtastic firmware port for the Shipwrecked Badge",
   "purpose": "lost vessels / sea positions",
   "language": "C++",
   "licence": "GPL-3.0",
   "stars": "4",
   "functions": [
    "fn:simon0302010/shipwrecked-badge-meshtastic:bin/analyze_map.py#L25:human_size"
   ],
   "connections": [
    "C093"
   ]
  },
  {
   "id": "repo:spacetelescope/jwst_coronagraph_visibility",
   "type": "repository",
   "label": "jwst_coronagraph_visibility",
   "repository": "spacetelescope/jwst_coronagraph_visibility",
   "shelf": "Astronomical observation tools",
   "url": "https://github.com/spacetelescope/jwst_coronagraph_visibility",
   "description": "Visualize approximate pointing constraints for JWST coronagraphs.",
   "purpose": "celestial observations / coordinates",
   "language": "Python",
   "licence": "BSD-3-Clause",
   "stars": "8",
   "functions": [
    "fn:spacetelescope/jwst_coronagraph_visibility:jwst_coronagraph_visibility/skyvec2ins.py#L141:ei2lb"
   ],
   "connections": [
    "C016"
   ]
  },
  {
   "id": "repo:strangeloopcanon/paleontology_analytics",
   "type": "repository",
   "label": "paleontology_analytics",
   "repository": "strangeloopcanon/paleontology_analytics",
   "shelf": "Fossil measurements and paleontology",
   "url": "https://github.com/strangeloopcanon/paleontology_analytics",
   "description": "",
   "purpose": "forms / deep time",
   "language": "Python",
   "licence": "Apache-2.0",
   "stars": "1",
   "functions": [
    "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km"
   ],
   "connections": [
    "C021",
    "C072"
   ]
  },
  {
   "id": "repo:superstar54/weas",
   "type": "repository",
   "label": "weas",
   "repository": "superstar54/weas",
   "shelf": "Molecular shapes and crystal lattices",
   "url": "https://github.com/superstar54/weas",
   "description": "WEAS is JavaScript library to visualize and manipulate the atomic structures directly in the web browser.",
   "purpose": "atomic geometry / symmetry",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "16",
   "functions": [
    "fn:superstar54/weas:src/io/parserXYZ.js#L6:unquote"
   ],
   "connections": [
    "C120"
   ]
  },
  {
   "id": "repo:synetica/enlink-decoder",
   "type": "repository",
   "label": "enlink-decoder",
   "repository": "synetica/enlink-decoder",
   "shelf": "Sensors and telemetry",
   "url": "https://github.com/synetica/enlink-decoder",
   "description": "Describes how to decode the LoRaWAN packets into telemetry values",
   "purpose": "signals → packets / time series",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "7",
   "functions": [
    "fn:synetica/enlink-decoder:chirpstack/archive/enLink IAQ OAQ codec.js#L247:bytesToHex"
   ],
   "connections": [
    "C056",
    "C057"
   ]
  },
  {
   "id": "repo:tferr/hIPNAT",
   "type": "repository",
   "label": "hIPNAT",
   "repository": "tferr/hIPNAT",
   "shelf": "Microscopy & small worlds",
   "url": "https://github.com/tferr/hIPNAT",
   "description": ":microscope::deciduous_tree::computer: hIPNAT: Image Processing for NeuroAnatomy and Tree-like structures (Archived)",
   "purpose": "microscopic images / segmentation",
   "language": "Java",
   "licence": "GPL-3.0",
   "stars": "2",
   "functions": [
    "fn:tferr/hIPNAT:src/main/resources/scripts/Analyze/Skeleton/Classify_Particles_Using_Skeleton.py#L85:distance"
   ],
   "connections": [
    "C085"
   ]
  },
  {
   "id": "repo:timpol/pysoplot",
   "type": "repository",
   "label": "pysoplot",
   "repository": "timpol/pysoplot",
   "shelf": "Geochemistry & materials",
   "url": "https://github.com/timpol/pysoplot",
   "description": "A Python library for geochronology.",
   "purpose": "chemical state / computation",
   "language": "Python",
   "licence": "MIT",
   "stars": "9",
   "functions": [
    "fn:timpol/pysoplot:src/pysoplot/misc.py#L116:num_dec_places",
    "fn:timpol/pysoplot:src/pysoplot/misc.py#L65:covmat_to_cormat"
   ],
   "connections": [
    "C089",
    "C097"
   ]
  },
  {
   "id": "repo:timsainb/noisereduce",
   "type": "repository",
   "label": "noisereduce",
   "repository": "timsainb/noisereduce",
   "shelf": "Animal acoustics",
   "url": "https://github.com/timsainb/noisereduce",
   "description": "Noise reduction in python using spectral gating (speech, bioacoustics, audio, time-domain signals)",
   "purpose": "recognition / acoustic features",
   "language": "Jupyter Notebook",
   "licence": "MIT",
   "stars": "1886",
   "functions": [
    "fn:timsainb/noisereduce:noisereduce/utils.py#L12:float32_to_int16",
    "fn:timsainb/noisereduce:noisereduce/utils.py#L4:int16_to_float32"
   ],
   "connections": [
    "C052",
    "C078"
   ]
  },
  {
   "id": "repo:tjyank/orrery-tui",
   "type": "repository",
   "label": "orrery-tui",
   "repository": "tjyank/orrery-tui",
   "shelf": "Astronomical clocks and orreries",
   "url": "https://github.com/tjyank/orrery-tui",
   "description": "Terminal Solar System",
   "purpose": "moving celestial models",
   "language": "Python",
   "licence": "MIT",
   "stars": "56",
   "functions": [
    "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L33:equatorial_xyz",
    "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L62:luminosity",
    "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L67:format_ra",
    "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L74:format_dec"
   ],
   "connections": [
    "C039",
    "C040",
    "C041",
    "C066",
    "C077"
   ]
  },
  {
   "id": "repo:topherchris420/nocturne",
   "type": "repository",
   "label": "nocturne",
   "repository": "topherchris420/nocturne",
   "shelf": "Light pollution and night maps",
   "url": "https://github.com/topherchris420/nocturne",
   "description": "solving light pollution",
   "purpose": "artificial light / time and place",
   "language": "Python",
   "licence": "MIT",
   "stars": "1",
   "functions": [
    "fn:topherchris420/nocturne:vdl7/skyglow.py#L65:cd_from_msas",
    "fn:topherchris420/nocturne:vdl7/skyglow.py#L77:nelm"
   ],
   "connections": [
    "C077",
    "C098"
   ]
  },
  {
   "id": "repo:touchbr/Graphite",
   "type": "repository",
   "label": "Graphite",
   "repository": "touchbr/Graphite",
   "shelf": "Molecular shapes and crystal lattices",
   "url": "https://github.com/touchbr/Graphite",
   "description": "Visualization of crystal structures",
   "purpose": "atomic geometry / symmetry",
   "language": "HTML",
   "licence": "MIT",
   "stars": "0",
   "functions": [
    "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
    "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb"
   ],
   "connections": [
    "C053",
    "C054",
    "C086",
    "C115"
   ]
  },
  {
   "id": "repo:waidyanatha/openeew-seismology",
   "type": "repository",
   "label": "openeew-seismology",
   "repository": "waidyanatha/openeew-seismology",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/waidyanatha/openeew-seismology",
   "description": "",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "Apache-2.0",
   "stars": "0",
   "functions": [
    "fn:waidyanatha/openeew-seismology:utils/plot_event.py#L27:globe_distance"
   ],
   "connections": [
    "C073"
   ]
  },
  {
   "id": "repo:xandergos/terrain-diffusion",
   "type": "repository",
   "label": "terrain-diffusion",
   "repository": "xandergos/terrain-diffusion",
   "shelf": "Procedural and generated worlds",
   "url": "https://github.com/xandergos/terrain-diffusion",
   "description": "[SIGGRAPH 2026] InfiniteDiffusion & Terrain Diffusion: Procedural generation with diffusion models",
   "purpose": "rules → geometry",
   "language": "Python",
   "licence": "MIT",
   "stars": "1507",
   "functions": [
    "fn:xandergos/terrain-diffusion:terrain_diffusion/training/trainers/gan.py#L15:linear_warmup"
   ],
   "connections": [
    "C110"
   ]
  },
  {
   "id": "repo:xaviermouy/ecosound",
   "type": "repository",
   "label": "ecosound",
   "repository": "xaviermouy/ecosound",
   "shelf": "Animal acoustics",
   "url": "https://github.com/xaviermouy/ecosound",
   "description": "Python toolkit for analyzing bioacoustic data",
   "purpose": "recognition / acoustic features",
   "language": "Jupyter Notebook",
   "licence": "BSD-3-Clause",
   "stars": "14",
   "functions": [
    "fn:xaviermouy/ecosound:ecosound/core/spectrogram.py#L606:next_power_of_2",
    "fn:xaviermouy/ecosound:ecosound/localization/archive/initial_tes.py#L185:cartesian2spherical"
   ],
   "connections": [
    "C018",
    "C102"
   ]
  },
  {
   "id": "repo:xdas-dev/xdas",
   "type": "repository",
   "label": "xdas",
   "repository": "xdas-dev/xdas",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/xdas-dev/xdas",
   "description": "Python framework for Distributed Acoustic Sensing (DAS).",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "75",
   "functions": [
    "fn:xdas-dev/xdas:xdas/core/datacollection.py#L885:to_human"
   ],
   "connections": [
    "C092",
    "C093"
   ]
  },
  {
   "id": "repo:xizhonghua/origami",
   "type": "repository",
   "label": "origami",
   "repository": "xizhonghua/origami",
   "shelf": "Origami, folds and paper",
   "url": "https://github.com/xizhonghua/origami",
   "description": "",
   "purpose": "creases / folded geometry",
   "language": "JavaScript",
   "licence": "MIT",
   "stars": "33",
   "functions": [
    "fn:xizhonghua/origami:src/js/extension.js#L244:r2h"
   ],
   "connections": [
    "C029",
    "C030",
    "C031",
    "C036"
   ]
  },
  {
   "id": "repo:xumi1993/seispy",
   "type": "repository",
   "label": "seispy",
   "repository": "xumi1993/seispy",
   "shelf": "Earthquakes and seismic tools",
   "url": "https://github.com/xumi1993/seispy",
   "description": "Python module of seismology and receiver functions",
   "purpose": "ground vibration / waveforms",
   "language": "Python",
   "licence": "GPL-3.0",
   "stars": "116",
   "functions": [
    "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "fn:xumi1993/seispy:seispy/geo.py#L234:spherical2cartesian",
    "fn:xumi1993/seispy:seispy/geo.py#L272:rssq",
    "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg"
   ],
   "connections": [
    "C009",
    "C048",
    "C049",
    "C050",
    "C104"
   ]
  },
  {
   "id": "repo:ymatterlab/ycrystal",
   "type": "repository",
   "label": "ycrystal",
   "repository": "ymatterlab/ycrystal",
   "shelf": "Molecular shapes and crystal lattices",
   "url": "https://github.com/ymatterlab/ycrystal",
   "description": "Publication- and cover-quality visualization of crystal structure",
   "purpose": "atomic geometry / symmetry",
   "language": "Python",
   "licence": "MIT",
   "stars": "1",
   "functions": [
    "fn:ymatterlab/ycrystal:src/ycrystal/core/export.py#L133:mm_from_pixels"
   ],
   "connections": [
    "C058"
   ]
  },
  {
   "id": "fn:AkshayTallikar/software-archaeology:archaeology/infer/catalog.py#L54:endpoint_key_for",
   "type": "function",
   "label": "endpoint_key_for",
   "repository": "AkshayTallikar/software-archaeology",
   "shelf": "Archaeology & digital heritage",
   "file": "archaeology/infer/catalog.py",
   "line": 54,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/AkshayTallikar/software-archaeology/blob/HEAD/archaeology/infer/catalog.py#L54",
   "berry": "blender/berries/b0020_endpoint_key_for.py",
   "connections": [
    "C059"
   ]
  },
  {
   "id": "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance",
   "type": "function",
   "label": "getDistance",
   "repository": "Alfredredbird/Open-Wrecks",
   "shelf": "Shipwrecks and maritime ghosts",
   "file": "open-wrecks/src/helpers/MathComponets.js",
   "line": 2,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/Alfredredbird/Open-Wrecks/blob/HEAD/open-wrecks/src/helpers/MathComponets.js#L2",
   "berry": "blender/berries/b4154_getDistance.js",
   "connections": [
    "C047",
    "C048"
   ]
  },
  {
   "id": "fn:AshivDhondea/Satellite_Ground_Track_Plotting_Python:AstroFunctions.py#L43:fnZeroTo2Pi",
   "type": "function",
   "label": "fnZeroTo2Pi",
   "repository": "AshivDhondea/Satellite_Ground_Track_Plotting_Python",
   "shelf": "Satellites and orbital systems",
   "file": "AstroFunctions.py",
   "line": 43,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/AshivDhondea/Satellite_Ground_Track_Plotting_Python/blob/HEAD/AstroFunctions.py#L43",
   "berry": "blender/berries/b0059_fnZeroTo2Pi.py",
   "connections": [
    "C090"
   ]
  },
  {
   "id": "fn:Augtumn/IsoLeadToolkit:application/use_cases/export_image.py#L198:mm_to_inch",
   "type": "function",
   "label": "mm_to_inch",
   "repository": "Augtumn/IsoLeadToolkit",
   "shelf": "Archaeology & digital heritage",
   "file": "application/use_cases/export_image.py",
   "line": 198,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/Augtumn/IsoLeadToolkit/blob/HEAD/application/use_cases/export_image.py#L198",
   "berry": "blender/berries/b0066_mm_to_inch.py",
   "connections": [
    "C058"
   ]
  },
  {
   "id": "fn:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial:PICK_PLACE/Python Pick and Place Files/smallest_angular_distance.py#L37:smallest_angular_distance_nolimits",
   "type": "function",
   "label": "smallest_angular_distance_nolimits",
   "repository": "CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
   "shelf": "Robots and tactile mechanisms",
   "file": "PICK_PLACE/Python Pick and Place Files/smallest_angular_distance.py",
   "line": 37,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial/blob/HEAD/PICK_PLACE/Python%20Pick%20and%20Place%20Files/smallest_angular_distance.py#L37",
   "berry": "blender/berries/b0131_smallest_angular_distance_nolimits.py",
   "connections": [
    "C060",
    "C064"
   ]
  },
  {
   "id": "fn:Chienlin1014/Orrery:app.js#L108:withOpacity",
   "type": "function",
   "label": "withOpacity",
   "repository": "Chienlin1014/Orrery",
   "shelf": "Astronomical clocks and orreries",
   "file": "app.js",
   "line": 108,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/Chienlin1014/Orrery/blob/HEAD/app.js#L108",
   "berry": "blender/berries/b4160_withOpacity.js",
   "connections": [
    "C034"
   ]
  },
  {
   "id": "fn:Chienlin1014/Orrery:ephemeris.js#L27:angleDifference",
   "type": "function",
   "label": "angleDifference",
   "repository": "Chienlin1014/Orrery",
   "shelf": "Astronomical clocks and orreries",
   "file": "ephemeris.js",
   "line": 27,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/Chienlin1014/Orrery/blob/HEAD/ephemeris.js#L27",
   "berry": "blender/berries/b4167_angleDifference.js",
   "connections": [
    "C061",
    "C062"
   ]
  },
  {
   "id": "fn:DarkGeekMS/artistic-style-transfer-using-texture-synthesis:utils/segment.py#L83:cross",
   "type": "function",
   "label": "cross",
   "repository": "DarkGeekMS/artistic-style-transfer-using-texture-synthesis",
   "shelf": "Textures and materials",
   "file": "utils/segment.py",
   "line": 83,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/DarkGeekMS/artistic-style-transfer-using-texture-synthesis/blob/HEAD/utils/segment.py#L83",
   "berry": "blender/berries/b0150_cross.py",
   "connections": [
    "C111"
   ]
  },
  {
   "id": "fn:Evolving-AI-Lab/synthesizing:patchShow.py#L3:normalize",
   "type": "function",
   "label": "normalize",
   "repository": "Evolving-AI-Lab/synthesizing",
   "shelf": "Graphs and networks",
   "file": "patchShow.py",
   "line": 3,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/Evolving-AI-Lab/synthesizing/blob/HEAD/patchShow.py#L3",
   "berry": "blender/berries/b0206_normalize.py",
   "connections": [
    "C082"
   ]
  },
  {
   "id": "fn:Flowm/satvis:scripts/starmap/cubemap.py#L208:encode",
   "type": "function",
   "label": "encode",
   "repository": "Flowm/satvis",
   "shelf": "Satellites and orbital systems",
   "file": "scripts/starmap/cubemap.py",
   "line": 208,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/Flowm/satvis/blob/HEAD/scripts/starmap/cubemap.py#L208",
   "berry": "blender/berries/b0232_encode.py",
   "connections": [
    "C053"
   ]
  },
  {
   "id": "fn:GRiMMBIENT/grimm:tools/sampleio.py#L352:to_int16",
   "type": "function",
   "label": "to_int16",
   "repository": "GRiMMBIENT/grimm",
   "shelf": "Small synthesizers and circuits",
   "file": "tools/sampleio.py",
   "line": 352,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/GRiMMBIENT/grimm/blob/HEAD/tools/sampleio.py#L352",
   "berry": "blender/berries/b0262_to_int16.py",
   "connections": [
    "C052"
   ]
  },
  {
   "id": "fn:GeoBen93/Viscosity_of_magmatic_melts:magmatic_melt_viscosity_caluclator.ipynb:calculate_viscosity",
   "type": "function",
   "label": "calculate_viscosity",
   "repository": "GeoBen93/Viscosity_of_magmatic_melts",
   "shelf": "Geochemistry & materials",
   "file": "magmatic_melt_viscosity_caluclator.ipynb",
   "line": null,
   "notebook": true,
   "language": "Python (notebook)",
   "source_url": "https://github.com/GeoBen93/Viscosity_of_magmatic_melts/blob/HEAD/magmatic_melt_viscosity_caluclator.ipynb",
   "berry": "blender/berries/b0277_calculate_viscosity.py",
   "connections": [
    "C055"
   ]
  },
  {
   "id": "fn:IceCreamYou/THREE.Terrain:src/noise.js#L155:lerp",
   "type": "function",
   "label": "lerp",
   "repository": "IceCreamYou/THREE.Terrain",
   "shelf": "Procedural and generated worlds",
   "file": "src/noise.js",
   "line": 155,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/IceCreamYou/THREE.Terrain/blob/HEAD/src/noise.js#L155",
   "berry": "blender/berries/b4244_lerp.js",
   "connections": [
    "C068"
   ]
  },
  {
   "id": "fn:JonnyCarter/Delivery-Archaeology:src/delivery_archaeology/data_management.py#L51:format_bytes",
   "type": "function",
   "label": "format_bytes",
   "repository": "JonnyCarter/Delivery-Archaeology",
   "shelf": "Archaeology & digital heritage",
   "file": "src/delivery_archaeology/data_management.py",
   "line": 51,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/JonnyCarter/Delivery-Archaeology/blob/HEAD/src/delivery_archaeology/data_management.py#L51",
   "berry": "blender/berries/b0388_format_bytes.py",
   "connections": [
    "C092"
   ]
  },
  {
   "id": "fn:KilledByAPixel/VirtualPlotter:code/sim.js#L4:dist",
   "type": "function",
   "label": "dist",
   "repository": "KilledByAPixel/VirtualPlotter",
   "shelf": "Plotters & drawing machines",
   "file": "code/sim.js",
   "line": 4,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/KilledByAPixel/VirtualPlotter/blob/HEAD/code/sim.js#L4",
   "berry": "blender/berries/b4269_dist.js",
   "connections": [
    "C085"
   ]
  },
  {
   "id": "fn:Kitware/light-viz:bin/light-viz-cli.js#L15:quotePath",
   "type": "function",
   "label": "quotePath",
   "repository": "Kitware/light-viz",
   "shelf": "Scientific visualizations",
   "file": "bin/light-viz-cli.js",
   "line": 15,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/Kitware/light-viz/blob/HEAD/bin/light-viz-cli.js#L15",
   "berry": "blender/berries/b4270_quotePath.js",
   "connections": [
    "C120"
   ]
  },
  {
   "id": "fn:MGross21/armctl:armctl/utils/units.py#L27:rad2deg",
   "type": "function",
   "label": "rad2deg",
   "repository": "MGross21/armctl",
   "shelf": "Robots and tactile mechanisms",
   "file": "armctl/utils/units.py",
   "line": 27,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/MGross21/armctl/blob/HEAD/armctl/utils/units.py#L27",
   "berry": "blender/berries/b0460_rad2deg.py",
   "connections": [
    "C011",
    "C042"
   ]
  },
  {
   "id": "fn:MZaFaRM/TheLifeOfPy:src/helper.py#L207:hex_to_rgb",
   "type": "function",
   "label": "hex_to_rgb",
   "repository": "MZaFaRM/TheLifeOfPy",
   "shelf": "Artificial life",
   "file": "src/helper.py",
   "line": 207,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/MZaFaRM/TheLifeOfPy/blob/HEAD/src/helper.py#L207",
   "berry": "blender/berries/b0473_hex_to_rgb.py",
   "connections": [
    "C027",
    "C032",
    "C037"
   ]
  },
  {
   "id": "fn:Ma-Weber/Tutorial-Deconvolution:TutorialFinal.ipynb:findnearestmatch",
   "type": "function",
   "label": "findnearestmatch",
   "repository": "Ma-Weber/Tutorial-Deconvolution",
   "shelf": "Ocean hydrophones and acoustic ecology",
   "file": "TutorialFinal.ipynb",
   "line": null,
   "notebook": true,
   "language": "Python (notebook)",
   "source_url": "https://github.com/Ma-Weber/Tutorial-Deconvolution/blob/HEAD/TutorialFinal.ipynb",
   "berry": "blender/berries/b0483_findnearestmatch.py",
   "connections": [
    "C107"
   ]
  },
  {
   "id": "fn:MercuryWorkshop/shipwrecked-pcb:announcement-sender/ellipticcurve/utils/binary.py#L5:hexFromInt",
   "type": "function",
   "label": "hexFromInt",
   "repository": "MercuryWorkshop/shipwrecked-pcb",
   "shelf": "Shipwrecks and maritime ghosts",
   "file": "announcement-sender/ellipticcurve/utils/binary.py",
   "line": 5,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/MercuryWorkshop/shipwrecked-pcb/blob/HEAD/announcement-sender/ellipticcurve/utils/binary.py#L5",
   "berry": "blender/berries/b0527_hexFromInt.py",
   "connections": [
    "C117"
   ]
  },
  {
   "id": "fn:Molara-Lab/Molara:src/molara/structure/io/importer_crystal.py#L24:robust_split",
   "type": "function",
   "label": "robust_split",
   "repository": "Molara-Lab/Molara",
   "shelf": "Molecular shapes and crystal lattices",
   "file": "src/molara/structure/io/importer_crystal.py",
   "line": 24,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/Molara-Lab/Molara/blob/HEAD/src/molara/structure/io/importer_crystal.py#L24",
   "berry": "blender/berries/b0540_robust_split.py",
   "connections": [
    "C121"
   ]
  },
  {
   "id": "fn:NCAR/music-box-interactive:src/components/Plots/temperatureUnits.js#L7:toKelvin",
   "type": "function",
   "label": "toKelvin",
   "repository": "NCAR/music-box-interactive",
   "shelf": "Mechanical music boxes and organs",
   "file": "src/components/Plots/temperatureUnits.js",
   "line": 7,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/NCAR/music-box-interactive/blob/HEAD/src/components/Plots/temperatureUnits.js#L7",
   "berry": "blender/berries/b4334_toKelvin.js",
   "connections": [
    "C012",
    "C013",
    "C014"
   ]
  },
  {
   "id": "fn:NDilanka/orrery:engine/orrery_loop/gate.py#L41:strip_ansi",
   "type": "function",
   "label": "strip_ansi",
   "repository": "NDilanka/orrery",
   "shelf": "Astronomical clocks and orreries",
   "file": "engine/orrery_loop/gate.py",
   "line": 41,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/NDilanka/orrery/blob/HEAD/engine/orrery_loop/gate.py#L41",
   "berry": "blender/berries/b0592_strip_ansi.py",
   "connections": [
    "C108",
    "C109"
   ]
  },
  {
   "id": "fn:PlotterClub/penplotPlayground:src/stackExecutor.js#L1:degToRad",
   "type": "function",
   "label": "degToRad",
   "repository": "PlotterClub/penplotPlayground",
   "shelf": "Plotters & drawing machines",
   "file": "src/stackExecutor.js",
   "line": 1,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/PlotterClub/penplotPlayground/blob/HEAD/src/stackExecutor.js#L1",
   "berry": "blender/berries/b4477_degToRad.js",
   "connections": [
    "C043"
   ]
  },
  {
   "id": "fn:SafeRoboticsLab/VBD:vbd/data/data_utils.py#L57:wrap_to_pi",
   "type": "function",
   "label": "wrap_to_pi",
   "repository": "SafeRoboticsLab/VBD",
   "shelf": "Public transport and city motion",
   "file": "vbd/data/data_utils.py",
   "line": 57,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/SafeRoboticsLab/VBD/blob/HEAD/vbd/data/data_utils.py#L57",
   "berry": "blender/berries/b0672_wrap_to_pi.py",
   "connections": [
    "C091"
   ]
  },
  {
   "id": "fn:TerjeRu/orrery:ui/src/data-panel.js#L38:fmtTemp",
   "type": "function",
   "label": "fmtTemp",
   "repository": "TerjeRu/orrery",
   "shelf": "Astronomical clocks and orreries",
   "file": "ui/src/data-panel.js",
   "line": 38,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/TerjeRu/orrery/blob/HEAD/ui/src/data-panel.js#L38",
   "berry": "blender/berries/b4522_fmtTemp.js",
   "connections": [
    "C012"
   ]
  },
  {
   "id": "fn:WebOrigami/origami:language/src/runtime/errors.js#L109:highlightError",
   "type": "function",
   "label": "highlightError",
   "repository": "WebOrigami/origami",
   "shelf": "Origami, folds and paper",
   "file": "language/src/runtime/errors.js",
   "line": 109,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/WebOrigami/origami/blob/HEAD/language/src/runtime/errors.js#L109",
   "berry": "blender/berries/b4612_highlightError.js",
   "connections": [
    "C109"
   ]
  },
  {
   "id": "fn:adjtomo/pysep:pysep/pplot.py#L414:find_nearest",
   "type": "function",
   "label": "find_nearest",
   "repository": "adjtomo/pysep",
   "shelf": "Earthquakes and seismic tools",
   "file": "pysep/pplot.py",
   "line": 414,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/adjtomo/pysep/blob/HEAD/pysep/pplot.py#L414",
   "berry": "blender/berries/b0809_find_nearest.py",
   "connections": [
    "C107"
   ]
  },
  {
   "id": "fn:adjtomo/pysep:pysep/utils/mt.py#L38:moment_magnitude",
   "type": "function",
   "label": "moment_magnitude",
   "repository": "adjtomo/pysep",
   "shelf": "Earthquakes and seismic tools",
   "file": "pysep/utils/mt.py",
   "line": 38,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/adjtomo/pysep/blob/HEAD/pysep/utils/mt.py#L38",
   "berry": "blender/berries/b0814_moment_magnitude.py",
   "connections": [
    "C051"
   ]
  },
  {
   "id": "fn:agilescientific/bruges:bruges/rockphysics/fluids.py#L19:rho_water",
   "type": "function",
   "label": "rho_water",
   "repository": "agilescientific/bruges",
   "shelf": "Earthquakes and seismic tools",
   "file": "bruges/rockphysics/fluids.py",
   "line": 19,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/agilescientific/bruges/blob/HEAD/bruges/rockphysics/fluids.py#L19",
   "berry": "blender/berries/b0845_rho_water.py",
   "connections": [
    "C013"
   ]
  },
  {
   "id": "fn:agilescientific/bruges:bruges/util/util.py#L180:next_pow2",
   "type": "function",
   "label": "next_pow2",
   "repository": "agilescientific/bruges",
   "shelf": "Earthquakes and seismic tools",
   "file": "bruges/util/util.py",
   "line": 180,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/agilescientific/bruges/blob/HEAD/bruges/util/util.py#L180",
   "berry": "blender/berries/b0908_next_pow2.py",
   "connections": [
    "C101"
   ]
  },
  {
   "id": "fn:agilescientific/bruges:bruges/util/util.py#L91:rms",
   "type": "function",
   "label": "rms",
   "repository": "agilescientific/bruges",
   "shelf": "Earthquakes and seismic tools",
   "file": "bruges/util/util.py",
   "line": 91,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/agilescientific/bruges/blob/HEAD/bruges/util/util.py#L91",
   "berry": "blender/berries/b0905_rms.py",
   "connections": [
    "C104"
   ]
  },
  {
   "id": "fn:agilescientific/in-bruges:notebooks_dev/Fluidsubs_from_ezygeo-ai_for_checking.ipynb:msat",
   "type": "function",
   "label": "msat",
   "repository": "agilescientific/in-bruges",
   "shelf": "Earthquakes and seismic tools",
   "file": "notebooks_dev/Fluidsubs_from_ezygeo-ai_for_checking.ipynb",
   "line": null,
   "notebook": true,
   "language": "Python (notebook)",
   "source_url": "https://github.com/agilescientific/in-bruges/blob/HEAD/notebooks_dev/Fluidsubs_from_ezygeo-ai_for_checking.ipynb",
   "berry": "blender/berries/b0927_msat.py",
   "connections": [
    "C105"
   ]
  },
  {
   "id": "fn:agilescientific/in-bruges:notebooks_dev/Wedges_and_sigmoids_from_logs.ipynb:sigmoid",
   "type": "function",
   "label": "sigmoid",
   "repository": "agilescientific/in-bruges",
   "shelf": "Earthquakes and seismic tools",
   "file": "notebooks_dev/Wedges_and_sigmoids_from_logs.ipynb",
   "line": null,
   "notebook": true,
   "language": "Python (notebook)",
   "source_url": "https://github.com/agilescientific/in-bruges/blob/HEAD/notebooks_dev/Wedges_and_sigmoids_from_logs.ipynb",
   "berry": "blender/berries/b0944_sigmoid.py",
   "connections": [
    "C114"
   ]
  },
  {
   "id": "fn:alexteachey/MoonPy:mp_fit.py#L41:transform_uniform",
   "type": "function",
   "label": "transform_uniform",
   "repository": "alexteachey/MoonPy",
   "shelf": "Astronomical observation tools",
   "file": "mp_fit.py",
   "line": 41,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/alexteachey/MoonPy/blob/HEAD/mp_fit.py#L41",
   "berry": "blender/berries/b1024_transform_uniform.py",
   "connections": [
    "C068",
    "C069"
   ]
  },
  {
   "id": "fn:alexteachey/MoonPy:mp_tools.py#L126:inc_from_impact",
   "type": "function",
   "label": "inc_from_impact",
   "repository": "alexteachey/MoonPy",
   "shelf": "Astronomical observation tools",
   "file": "mp_tools.py",
   "line": 126,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/alexteachey/MoonPy/blob/HEAD/mp_tools.py#L126",
   "berry": "blender/berries/b1028_inc_from_impact.py",
   "connections": [
    "C015",
    "C016"
   ]
  },
  {
   "id": "fn:amacias/octo-vave:web/app.js#L37:hex",
   "type": "function",
   "label": "hex",
   "repository": "amacias/octo-vave",
   "shelf": "Small synthesizers and circuits",
   "file": "web/app.js",
   "line": 37,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/amacias/octo-vave/blob/HEAD/web/app.js#L37",
   "berry": "blender/berries/b4757_hex.js",
   "connections": [
    "C056"
   ]
  },
  {
   "id": "fn:angrysky56/mycelium_network:examples/archive/hybrid_example_fixed.py#L28:sigmoid",
   "type": "function",
   "label": "sigmoid",
   "repository": "angrysky56/mycelium_network",
   "shelf": "Animal surveillance, plants and living-world computation",
   "file": "examples/archive/hybrid_example_fixed.py",
   "line": 28,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/angrysky56/mycelium_network/blob/HEAD/examples/archive/hybrid_example_fixed.py#L28",
   "berry": "blender/berries/b1073_sigmoid.py",
   "connections": [
    "C114"
   ]
  },
  {
   "id": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
   "type": "function",
   "label": "calculate_azimuth",
   "repository": "aradfarahani/Seismology",
   "shelf": "Earthquakes and seismic tools",
   "file": "iran_seismicity_analysis.ipynb",
   "line": null,
   "notebook": true,
   "language": "Python (notebook)",
   "source_url": "https://github.com/aradfarahani/Seismology/blob/HEAD/iran_seismicity_analysis.ipynb",
   "berry": "blender/berries/b1089_calculate_azimuth.py",
   "connections": [
    "C001",
    "C002",
    "C003",
    "C044",
    "C045",
    "C065"
   ]
  },
  {
   "id": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
   "type": "function",
   "label": "haversine",
   "repository": "aradfarahani/Seismology",
   "shelf": "Earthquakes and seismic tools",
   "file": "iran_seismicity_analysis.ipynb",
   "line": null,
   "notebook": true,
   "language": "Python (notebook)",
   "source_url": "https://github.com/aradfarahani/Seismology/blob/HEAD/iran_seismicity_analysis.ipynb",
   "berry": "blender/berries/b1090_haversine.py",
   "connections": [
    "C019",
    "C020",
    "C021",
    "C022",
    "C023",
    "C024",
    "C047",
    "C073"
   ]
  },
  {
   "id": "fn:bqpseismology/seismology:src/seismology/source.py#L107:spherical_to_cartesian",
   "type": "function",
   "label": "spherical_to_cartesian",
   "repository": "bqpseismology/seismology",
   "shelf": "Earthquakes and seismic tools",
   "file": "src/seismology/source.py",
   "line": 107,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/bqpseismology/seismology/blob/HEAD/src/seismology/source.py#L107",
   "berry": "blender/berries/b1191_spherical_to_cartesian.py",
   "connections": [
    "C005"
   ]
  },
  {
   "id": "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine",
   "type": "function",
   "label": "Haversine",
   "repository": "brodeau/gonzag",
   "shelf": "Satellites and orbital systems",
   "file": "gonzag/utils.py",
   "line": 296,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/brodeau/gonzag/blob/HEAD/gonzag/utils.py#L296",
   "berry": "blender/berries/b1206_Haversine.py",
   "connections": [
    "C022",
    "C071"
   ]
  },
  {
   "id": "fn:cepdnaclk/e19-3yp-beehive-monitoring-system:code/backend/src/bridge/simulate.js#L141:saturationVapourPressure",
   "type": "function",
   "label": "saturationVapourPressure",
   "repository": "cepdnaclk/e19-3yp-beehive-monitoring-system",
   "shelf": "Beehives and unusual agriculture",
   "file": "code/backend/src/bridge/simulate.js",
   "line": 141,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/cepdnaclk/e19-3yp-beehive-monitoring-system/blob/HEAD/code/backend/src/bridge/simulate.js#L141",
   "berry": "blender/berries/b4864_saturationVapourPressure.js",
   "connections": [
    "C014"
   ]
  },
  {
   "id": "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
   "type": "function",
   "label": "srgb_lin2gamma",
   "repository": "choisuyeon/sawh",
   "shelf": "Optical computing and holograms",
   "file": "utils/utils.py",
   "line": 63,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/choisuyeon/sawh/blob/HEAD/utils/utils.py#L63",
   "berry": "blender/berries/b1352_srgb_lin2gamma.py",
   "connections": [
    "C086",
    "C115"
   ]
  },
  {
   "id": "fn:clips/pattern:pattern/metrics.py#L291:levenshtein",
   "type": "function",
   "label": "levenshtein",
   "repository": "clips/pattern",
   "shelf": "Graphs and networks",
   "file": "pattern/metrics.py",
   "line": 291,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/clips/pattern/blob/HEAD/pattern/metrics.py#L291",
   "berry": "blender/berries/b1385_levenshtein.py",
   "connections": [
    "C084"
   ]
  },
  {
   "id": "fn:computational-imaging/neural-3d-holography:utils.py#L413:signed_ang",
   "type": "function",
   "label": "signed_ang",
   "repository": "computational-imaging/neural-3d-holography",
   "shelf": "Optical computing and holograms",
   "file": "utils.py",
   "line": 413,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/computational-imaging/neural-3d-holography/blob/HEAD/utils.py#L413",
   "berry": "blender/berries/b1522_signed_ang.py",
   "connections": [
    "C091"
   ]
  },
  {
   "id": "fn:david-rx/BioLingual:CLAP/src/laion_clap/training/data.py#L97:float32_to_int16",
   "type": "function",
   "label": "float32_to_int16",
   "repository": "david-rx/BioLingual",
   "shelf": "Animal acoustics",
   "file": "CLAP/src/laion_clap/training/data.py",
   "line": 97,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/david-rx/BioLingual/blob/HEAD/CLAP/src/laion_clap/training/data.py#L97",
   "berry": "blender/berries/b1575_float32_to_int16.py",
   "connections": [
    "C078",
    "C079"
   ]
  },
  {
   "id": "fn:davofis/computational_seismology:Aki_Rich_sol/double_coupled.ipynb:cart2sph",
   "type": "function",
   "label": "cart2sph",
   "repository": "davofis/computational_seismology",
   "shelf": "Earthquakes and seismic tools",
   "file": "Aki_Rich_sol/double_coupled.ipynb",
   "line": null,
   "notebook": true,
   "language": "Python (notebook)",
   "source_url": "https://github.com/davofis/computational_seismology/blob/HEAD/Aki_Rich_sol/double_coupled.ipynb",
   "berry": "blender/berries/b1593_cart2sph.py",
   "connections": [
    "C017"
   ]
  },
  {
   "id": "fn:ericmjl/nxviz:nxviz/backends/plotly_backend.py#L23:rgba_to_plotly_str",
   "type": "function",
   "label": "rgba_to_plotly_str",
   "repository": "ericmjl/nxviz",
   "shelf": "Graphs and networks",
   "file": "nxviz/backends/plotly_backend.py",
   "line": 23,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/ericmjl/nxviz/blob/HEAD/nxviz/backends/plotly_backend.py#L23",
   "berry": "blender/berries/b1712_rgba_to_plotly_str.py",
   "connections": [
    "C038"
   ]
  },
  {
   "id": "fn:ericmjl/nxviz:nxviz/geometry.py#L40:correct_negative_angle",
   "type": "function",
   "label": "correct_negative_angle",
   "repository": "ericmjl/nxviz",
   "shelf": "Graphs and networks",
   "file": "nxviz/geometry.py",
   "line": 40,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/ericmjl/nxviz/blob/HEAD/nxviz/geometry.py#L40",
   "berry": "blender/berries/b1701_correct_negative_angle.py",
   "connections": [
    "C090"
   ]
  },
  {
   "id": "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
   "type": "function",
   "label": "to_polar",
   "repository": "ericmjl/nxviz",
   "shelf": "Graphs and networks",
   "file": "nxviz/polcart.py",
   "line": 21,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/ericmjl/nxviz/blob/HEAD/nxviz/polcart.py#L21",
   "berry": "blender/berries/b1706_to_polar.py",
   "connections": [
    "C007",
    "C008"
   ]
  },
  {
   "id": "fn:ericmjl/nxviz:nxviz/polcart.py#L52:to_degrees",
   "type": "function",
   "label": "to_degrees",
   "repository": "ericmjl/nxviz",
   "shelf": "Graphs and networks",
   "file": "nxviz/polcart.py",
   "line": 52,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/ericmjl/nxviz/blob/HEAD/nxviz/polcart.py#L52",
   "berry": "blender/berries/b1709_to_degrees.py",
   "connections": [
    "C042",
    "C043"
   ]
  },
  {
   "id": "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
   "type": "function",
   "label": "to_cartesian",
   "repository": "ericmjl/nxviz",
   "shelf": "Graphs and networks",
   "file": "nxviz/polcart.py",
   "line": 8,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/ericmjl/nxviz/blob/HEAD/nxviz/polcart.py#L8",
   "berry": "blender/berries/b1705_to_cartesian.py",
   "connections": [
    "C067"
   ]
  },
  {
   "id": "fn:farjon/insect_detection:pytorch_image_models/timm/utils/misc.py#L8:natural_key",
   "type": "function",
   "label": "natural_key",
   "repository": "farjon/insect_detection",
   "shelf": "Moths insects and insect traps",
   "file": "pytorch_image_models/timm/utils/misc.py",
   "line": 8,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/farjon/insect_detection/blob/HEAD/pytorch_image_models/timm/utils/misc.py#L8",
   "berry": "blender/berries/b1819_natural_key.py",
   "connections": [
    "C088"
   ]
  },
  {
   "id": "fn:fatiando/fatiando:fatiando/gravmag/eqlayer.py#L264:ncoeffs",
   "type": "function",
   "label": "ncoeffs",
   "repository": "fatiando/fatiando",
   "shelf": "Earthquakes and seismic tools",
   "file": "fatiando/gravmag/eqlayer.py",
   "line": 264,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/fatiando/fatiando/blob/HEAD/fatiando/gravmag/eqlayer.py#L264",
   "berry": "blender/berries/b1828_ncoeffs.py",
   "connections": [
    "C099"
   ]
  },
  {
   "id": "fn:fatiando/fatiando:fatiando/seismic/elastic_moduli.py#L52:lame_mu",
   "type": "function",
   "label": "lame_mu",
   "repository": "fatiando/fatiando",
   "shelf": "Earthquakes and seismic tools",
   "file": "fatiando/seismic/elastic_moduli.py",
   "line": 52,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/fatiando/fatiando/blob/HEAD/fatiando/seismic/elastic_moduli.py#L52",
   "berry": "blender/berries/b1862_lame_mu.py",
   "connections": [
    "C105"
   ]
  },
  {
   "id": "fn:fatiando/fatiando:fatiando/utils.py#L285:ang2vec",
   "type": "function",
   "label": "ang2vec",
   "repository": "fatiando/fatiando",
   "shelf": "Earthquakes and seismic tools",
   "file": "fatiando/utils.py",
   "line": 285,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/fatiando/fatiando/blob/HEAD/fatiando/utils.py#L285",
   "berry": "blender/berries/b1824_ang2vec.py",
   "connections": [
    "C066"
   ]
  },
  {
   "id": "fn:fatiando/fatiando:fatiando/utils.py#L322:dircos",
   "type": "function",
   "label": "dircos",
   "repository": "fatiando/fatiando",
   "shelf": "Earthquakes and seismic tools",
   "file": "fatiando/utils.py",
   "line": 322,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/fatiando/fatiando/blob/HEAD/fatiando/utils.py#L322",
   "berry": "blender/berries/b1825_dircos.py",
   "connections": [
    "C010",
    "C015"
   ]
  },
  {
   "id": "fn:fatiando/fatiando:fatiando/utils.py#L508:gaussian",
   "type": "function",
   "label": "gaussian",
   "repository": "fatiando/fatiando",
   "shelf": "Earthquakes and seismic tools",
   "file": "fatiando/utils.py",
   "line": 508,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/fatiando/fatiando/blob/HEAD/fatiando/utils.py#L508",
   "berry": "blender/berries/b1826_gaussian.py",
   "connections": [
    "C112"
   ]
  },
  {
   "id": "fn:franklinbaldo/digicomp:vendor/moira/coordinates_reference.py#L104:signed_angular_distance",
   "type": "function",
   "label": "signed_angular_distance",
   "repository": "franklinbaldo/digicomp",
   "shelf": "Archaeology & digital heritage",
   "file": "vendor/moira/coordinates_reference.py",
   "line": 104,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/franklinbaldo/digicomp/blob/HEAD/vendor/moira/coordinates_reference.py#L104",
   "berry": "blender/berries/b1913_signed_angular_distance.py",
   "connections": [
    "C060",
    "C061"
   ]
  },
  {
   "id": "fn:glumpy/glumpy:examples/earth.py#L15:spheric_to_cartesian",
   "type": "function",
   "label": "spheric_to_cartesian",
   "repository": "glumpy/glumpy",
   "shelf": "Scientific visualizations",
   "file": "examples/earth.py",
   "line": 15,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/glumpy/glumpy/blob/HEAD/examples/earth.py#L15",
   "berry": "blender/berries/b1958_spheric_to_cartesian.py",
   "connections": [
    "C006"
   ]
  },
  {
   "id": "fn:glumpy/glumpy:examples/tutorial/glut-cube.py#L72:perspective",
   "type": "function",
   "label": "perspective",
   "repository": "glumpy/glumpy",
   "shelf": "Scientific visualizations",
   "file": "examples/tutorial/glut-cube.py",
   "line": 72,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/glumpy/glumpy/blob/HEAD/examples/tutorial/glut-cube.py#L72",
   "berry": "blender/berries/b1974_perspective.py",
   "connections": [
    "C080"
   ]
  },
  {
   "id": "fn:glumpy/glumpy:glumpy/graphics/collections/base_collection.py#L14:next_power_of_2",
   "type": "function",
   "label": "next_power_of_2",
   "repository": "glumpy/glumpy",
   "shelf": "Scientific visualizations",
   "file": "glumpy/graphics/collections/base_collection.py",
   "line": 14,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/glumpy/glumpy/blob/HEAD/glumpy/graphics/collections/base_collection.py#L14",
   "berry": "blender/berries/b2006_next_power_of_2.py",
   "connections": [
    "C102"
   ]
  },
  {
   "id": "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart",
   "type": "function",
   "label": "polar2cart",
   "repository": "guaix-ucm/megara-tools",
   "shelf": "Astronomical observation tools",
   "file": "megaratools/atan_model.py",
   "line": 368,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/guaix-ucm/megara-tools/blob/HEAD/megaratools/atan_model.py#L368",
   "berry": "blender/berries/b2136_polar2cart.py",
   "connections": [
    "C008"
   ]
  },
  {
   "id": "fn:holodyne/slmsuite:slmsuite/holography/toolbox/phase/_zernike.py#L90:zernike_order_number",
   "type": "function",
   "label": "zernike_order_number",
   "repository": "holodyne/slmsuite",
   "shelf": "Optical computing and holograms",
   "file": "slmsuite/holography/toolbox/phase/_zernike.py",
   "line": 90,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/holodyne/slmsuite/blob/HEAD/slmsuite/holography/toolbox/phase/_zernike.py#L90",
   "berry": "blender/berries/b2184_zernike_order_number.py",
   "connections": [
    "C099"
   ]
  },
  {
   "id": "fn:hopechen067/MapStage:mapstage/tuner/scripts/build-polar-ice.mjs#L42:closeRing",
   "type": "function",
   "label": "closeRing",
   "repository": "hopechen067/MapStage",
   "shelf": "Historic cartography",
   "file": "mapstage/tuner/scripts/build-polar-ice.mjs",
   "line": 42,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/hopechen067/MapStage/blob/HEAD/mapstage/tuner/scripts/build-polar-ice.mjs#L42",
   "berry": "blender/berries/b5143_closeRing.js",
   "connections": [
    "C103"
   ]
  },
  {
   "id": "fn:hopechen067/MapStage:mapstage/tuner/scripts/simplify-landcover-globe.mjs#L168:orient",
   "type": "function",
   "label": "orient",
   "repository": "hopechen067/MapStage",
   "shelf": "Historic cartography",
   "file": "mapstage/tuner/scripts/simplify-landcover-globe.mjs",
   "line": 168,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/hopechen067/MapStage/blob/HEAD/mapstage/tuner/scripts/simplify-landcover-globe.mjs#L168",
   "berry": "blender/berries/b5206_orient.js",
   "connections": [
    "C111"
   ]
  },
  {
   "id": "fn:hunterxiong2026/fm1-felucca-editor-2026:scripts/felucca_link.py#L238:v14enc",
   "type": "function",
   "label": "v14enc",
   "repository": "hunterxiong2026/fm1-felucca-editor-2026",
   "shelf": "Small synthesizers and circuits",
   "file": "scripts/felucca_link.py",
   "line": 238,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/hunterxiong2026/fm1-felucca-editor-2026/blob/HEAD/scripts/felucca_link.py#L238",
   "berry": "blender/berries/b2187_v14enc.py",
   "connections": [
    "C113",
    "C118"
   ]
  },
  {
   "id": "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
   "type": "function",
   "label": "radiation_weights_p",
   "repository": "hvasbath/beat",
   "shelf": "Earthquakes and seismic tools",
   "file": "beat/heart.py",
   "line": 3891,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/hvasbath/beat/blob/HEAD/beat/heart.py#L3891",
   "berry": "blender/berries/b2200_radiation_weights_p.py",
   "connections": [
    "C002"
   ]
  },
  {
   "id": "fn:hvasbath/beat:beat/models/distributions.py#L225:cartesian_from_polar",
   "type": "function",
   "label": "cartesian_from_polar",
   "repository": "hvasbath/beat",
   "shelf": "Earthquakes and seismic tools",
   "file": "beat/models/distributions.py",
   "line": 225,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/hvasbath/beat/blob/HEAD/beat/models/distributions.py#L225",
   "berry": "blender/berries/b2247_cartesian_from_polar.py",
   "connections": [
    "C004",
    "C006"
   ]
  },
  {
   "id": "fn:ideoforms/isobar:isobar/util.py#L191:midi_semitones_to_frequency_ratio",
   "type": "function",
   "label": "midi_semitones_to_frequency_ratio",
   "repository": "ideoforms/isobar",
   "shelf": "Sound sonification",
   "file": "isobar/util.py",
   "line": 191,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/ideoforms/isobar/blob/HEAD/isobar/util.py#L191",
   "berry": "blender/berries/b2267_midi_semitones_to_frequency_ratio.py",
   "connections": [
    "C074"
   ]
  },
  {
   "id": "fn:ideoforms/isobar:isobar/util.py#L204:frequency_ratio_to_midi_semitones",
   "type": "function",
   "label": "frequency_ratio_to_midi_semitones",
   "repository": "ideoforms/isobar",
   "shelf": "Sound sonification",
   "file": "isobar/util.py",
   "line": 204,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/ideoforms/isobar/blob/HEAD/isobar/util.py#L204",
   "berry": "blender/berries/b2268_frequency_ratio_to_midi_semitones.py",
   "connections": [
    "C075"
   ]
  },
  {
   "id": "fn:ideoforms/isobar:isobar/util.py#L22:normalize",
   "type": "function",
   "label": "normalize",
   "repository": "ideoforms/isobar",
   "shelf": "Sound sonification",
   "file": "isobar/util.py",
   "line": 22,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/ideoforms/isobar/blob/HEAD/isobar/util.py#L22",
   "berry": "blender/berries/b2266_normalize.py",
   "connections": [
    "C096"
   ]
  },
  {
   "id": "fn:interactive-sonification/pya:pya/helper/helpers.py#L189:next_pow2",
   "type": "function",
   "label": "next_pow2",
   "repository": "interactive-sonification/pya",
   "shelf": "Sound sonification",
   "file": "pya/helper/helpers.py",
   "line": 189,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/interactive-sonification/pya/blob/HEAD/pya/helper/helpers.py#L189",
   "berry": "blender/berries/b2288_next_pow2.py",
   "connections": [
    "C101"
   ]
  },
  {
   "id": "fn:interactive-sonification/pya:pya/helper/helpers.py#L208:round_half_up",
   "type": "function",
   "label": "round_half_up",
   "repository": "interactive-sonification/pya",
   "shelf": "Sound sonification",
   "file": "pya/helper/helpers.py",
   "line": 208,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/interactive-sonification/pya/blob/HEAD/pya/helper/helpers.py#L208",
   "berry": "blender/berries/b2289_round_half_up.py",
   "connections": [
    "C094"
   ]
  },
  {
   "id": "fn:interactive-sonification/pya:pya/helper/helpers.py#L46:normalize",
   "type": "function",
   "label": "normalize",
   "repository": "interactive-sonification/pya",
   "shelf": "Sound sonification",
   "file": "pya/helper/helpers.py",
   "line": 46,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/interactive-sonification/pya/blob/HEAD/pya/helper/helpers.py#L46",
   "berry": "blender/berries/b2285_normalize.py",
   "connections": [
    "C081"
   ]
  },
  {
   "id": "fn:isi-vista/VistaOCR:src/textutils.py#L264:edit_distance",
   "type": "function",
   "label": "edit_distance",
   "repository": "isi-vista/VistaOCR",
   "shelf": "Handwriting and historical text",
   "file": "src/textutils.py",
   "line": 264,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/isi-vista/VistaOCR/blob/HEAD/src/textutils.py#L264",
   "berry": "blender/berries/b2315_edit_distance.py",
   "connections": [
    "C083",
    "C084"
   ]
  },
  {
   "id": "fn:jackson-waschura/bioacoustic-detection:src/bioacoustic_detection/utils/annot.py#L146:levenshteinDistanceDP",
   "type": "function",
   "label": "levenshteinDistanceDP",
   "repository": "jackson-waschura/bioacoustic-detection",
   "shelf": "Ocean hydrophones and acoustic ecology",
   "file": "src/bioacoustic_detection/utils/annot.py",
   "line": 146,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/jackson-waschura/bioacoustic-detection/blob/HEAD/src/bioacoustic_detection/utils/annot.py#L146",
   "berry": "blender/berries/b2365_levenshteinDistanceDP.py",
   "connections": [
    "C083"
   ]
  },
  {
   "id": "fn:jb3/meeple:web/audio/core.js#L57:smooth",
   "type": "function",
   "label": "smooth",
   "repository": "jb3/meeple",
   "shelf": "Peculiar interfaces, worlds, visual systems",
   "file": "web/audio/core.js",
   "line": 57,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/jb3/meeple/blob/HEAD/web/audio/core.js#L57",
   "berry": "blender/berries/b5219_smooth.js",
   "connections": [
    "C106"
   ]
  },
  {
   "id": "fn:jb3/meeple:web/audio/music.js#L25:midi",
   "type": "function",
   "label": "midi",
   "repository": "jb3/meeple",
   "shelf": "Peculiar interfaces, worlds, visual systems",
   "file": "web/audio/music.js",
   "line": 25,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/jb3/meeple/blob/HEAD/web/audio/music.js#L25",
   "berry": "blender/berries/b5226_midi.js",
   "connections": [
    "C074"
   ]
  },
  {
   "id": "fn:jessemelpolio/non-stationary_texture_syn:util/perlin2d.py#L20:lerp",
   "type": "function",
   "label": "lerp",
   "repository": "jessemelpolio/non-stationary_texture_syn",
   "shelf": "Textures and materials",
   "file": "util/perlin2d.py",
   "line": 20,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/jessemelpolio/non-stationary_texture_syn/blob/HEAD/util/perlin2d.py#L20",
   "berry": "blender/berries/b2404_lerp.py",
   "connections": [
    "C069"
   ]
  },
  {
   "id": "fn:jojin1709/motion-canvas-studio-:app.js#L440:hexToRgb",
   "type": "function",
   "label": "hexToRgb",
   "repository": "jojin1709/motion-canvas-studio-",
   "shelf": "Generative typography and glyphs",
   "file": "app.js",
   "line": 440,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/jojin1709/motion-canvas-studio-/blob/HEAD/app.js#L440",
   "berry": "blender/berries/b5233_hexToRgb.js",
   "connections": [
    "C028"
   ]
  },
  {
   "id": "fn:kaist-ami/Paint-it:nvdiff_render/util.py#L68:mse_to_psnr",
   "type": "function",
   "label": "mse_to_psnr",
   "repository": "kaist-ami/Paint-it",
   "shelf": "Textures and materials",
   "file": "nvdiff_render/util.py",
   "line": 68,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/kaist-ami/Paint-it/blob/HEAD/nvdiff_render/util.py#L68",
   "berry": "blender/berries/b2489_mse_to_psnr.py",
   "connections": [
    "C076"
   ]
  },
  {
   "id": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
   "type": "function",
   "label": "deg2km",
   "repository": "krischer/jane",
   "shelf": "Earthquakes and seismic tools",
   "file": "src/jane/documents/utils.py",
   "line": 6,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/krischer/jane/blob/HEAD/src/jane/documents/utils.py#L6",
   "berry": "blender/berries/b2536_deg2km.py",
   "connections": [
    "C049",
    "C050"
   ]
  },
  {
   "id": "fn:lemmingapex/N-bodyGravitySimulation:planets.js#L505:componentToHex",
   "type": "function",
   "label": "componentToHex",
   "repository": "lemmingapex/N-bodyGravitySimulation",
   "shelf": "Physics and space without tidy answers",
   "file": "planets.js",
   "line": 505,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/lemmingapex/N-bodyGravitySimulation/blob/HEAD/planets.js#L505",
   "berry": "blender/berries/b5254_componentToHex.js",
   "connections": [
    "C116"
   ]
  },
  {
   "id": "fn:lemmingapex/N-bodyGravitySimulation:planets.js#L510:rgbToHex",
   "type": "function",
   "label": "rgbToHex",
   "repository": "lemmingapex/N-bodyGravitySimulation",
   "shelf": "Physics and space without tidy answers",
   "file": "planets.js",
   "line": 510,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/lemmingapex/N-bodyGravitySimulation/blob/HEAD/planets.js#L510",
   "berry": "blender/berries/b5255_rgbToHex.js",
   "connections": [
    "C029",
    "C032"
   ]
  },
  {
   "id": "fn:livingingroups/animal2vec:nn/modalities/base.py#L492:get_annealed_rate",
   "type": "function",
   "label": "get_annealed_rate",
   "repository": "livingingroups/animal2vec",
   "shelf": "Animal acoustics",
   "file": "nn/modalities/base.py",
   "line": 492,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/livingingroups/animal2vec/blob/HEAD/nn/modalities/base.py#L492",
   "berry": "blender/berries/b2579_get_annealed_rate.py",
   "connections": [
    "C110"
   ]
  },
  {
   "id": "fn:lmizrahi/etas:etas/inversion.py#L320:haversine",
   "type": "function",
   "label": "haversine",
   "repository": "lmizrahi/etas",
   "shelf": "Earthquakes and seismic tools",
   "file": "etas/inversion.py",
   "line": 320,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/lmizrahi/etas/blob/HEAD/etas/inversion.py#L320",
   "berry": "blender/berries/b2583_haversine.py",
   "connections": [
    "C024"
   ]
  },
  {
   "id": "fn:lmizrahi/etas:etas/mc_b_est.py#L22:round_half_up",
   "type": "function",
   "label": "round_half_up",
   "repository": "lmizrahi/etas",
   "shelf": "Earthquakes and seismic tools",
   "file": "etas/mc_b_est.py",
   "line": 22,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/lmizrahi/etas/blob/HEAD/etas/mc_b_est.py#L22",
   "berry": "blender/berries/b2592_round_half_up.py",
   "connections": [
    "C094",
    "C095"
   ]
  },
  {
   "id": "fn:marksweiss/tastywaves:tools/web/convert.js#L17:roundEven",
   "type": "function",
   "label": "roundEven",
   "repository": "marksweiss/tastywaves",
   "shelf": "Small synthesizers and circuits",
   "file": "tools/web/convert.js",
   "line": 17,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/marksweiss/tastywaves/blob/HEAD/tools/web/convert.js#L17",
   "berry": "blender/berries/b5370_roundEven.js",
   "connections": [
    "C095"
   ]
  },
  {
   "id": "fn:marksweiss/tastywaves:tools/web/convert.js#L186:naturalKey",
   "type": "function",
   "label": "naturalKey",
   "repository": "marksweiss/tastywaves",
   "shelf": "Small synthesizers and circuits",
   "file": "tools/web/convert.js",
   "line": 186,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/marksweiss/tastywaves/blob/HEAD/tools/web/convert.js#L186",
   "berry": "blender/berries/b5371_naturalKey.js",
   "connections": [
    "C088"
   ]
  },
  {
   "id": "fn:marksweiss/tastywaves:tools/web/vwlink.js#L60:latin1",
   "type": "function",
   "label": "latin1",
   "repository": "marksweiss/tastywaves",
   "shelf": "Small synthesizers and circuits",
   "file": "tools/web/vwlink.js",
   "line": 60,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/marksweiss/tastywaves/blob/HEAD/tools/web/vwlink.js#L60",
   "berry": "blender/berries/b5375_latin1.js",
   "connections": [
    "C119"
   ]
  },
  {
   "id": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L126:geomagnetic_latitude",
   "type": "function",
   "label": "geomagnetic_latitude",
   "repository": "mbeher2200/DarkHours",
   "shelf": "Light pollution and night maps",
   "file": "darkhours/aurora.py",
   "line": 126,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/mbeher2200/DarkHours/blob/HEAD/darkhours/aurora.py#L126",
   "berry": "blender/berries/b2666_geomagnetic_latitude.py",
   "connections": [
    "C026"
   ]
  },
  {
   "id": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
   "type": "function",
   "label": "look_bearing",
   "repository": "mbeher2200/DarkHours",
   "shelf": "Light pollution and night maps",
   "file": "darkhours/aurora.py",
   "line": 136,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/mbeher2200/DarkHours/blob/HEAD/darkhours/aurora.py#L136",
   "berry": "blender/berries/b2667_look_bearing.py",
   "connections": [
    "C001",
    "C046"
   ]
  },
  {
   "id": "fn:mbeher2200/DarkHours:darkhours/format_ctx.py#L115:cardinal",
   "type": "function",
   "label": "cardinal",
   "repository": "mbeher2200/DarkHours",
   "shelf": "Light pollution and night maps",
   "file": "darkhours/format_ctx.py",
   "line": 115,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/mbeher2200/DarkHours/blob/HEAD/darkhours/format_ctx.py#L115",
   "berry": "blender/berries/b2676_cardinal.py",
   "connections": [
    "C100"
   ]
  },
  {
   "id": "fn:mbeher2200/DarkHours:darkhours/moonlight.py#L136:nelm_from_sqm",
   "type": "function",
   "label": "nelm_from_sqm",
   "repository": "mbeher2200/DarkHours",
   "shelf": "Light pollution and night maps",
   "file": "darkhours/moonlight.py",
   "line": 136,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/mbeher2200/DarkHours/blob/HEAD/darkhours/moonlight.py#L136",
   "berry": "blender/berries/b2682_nelm_from_sqm.py",
   "connections": [
    "C098"
   ]
  },
  {
   "id": "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/plugins/utils.py#L24:normalized_to_uint16",
   "type": "function",
   "label": "normalized_to_uint16",
   "repository": "mesoSPIM/mesoSPIM-control",
   "shelf": "Microscopy & small worlds",
   "file": "mesoSPIM/src/plugins/utils.py",
   "line": 24,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/mesoSPIM/mesoSPIM-control/blob/HEAD/mesoSPIM/src/plugins/utils.py#L24",
   "berry": "blender/berries/b2721_normalized_to_uint16.py",
   "connections": [
    "C079"
   ]
  },
  {
   "id": "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/utils/optimization.py#L53:gaussian_1d",
   "type": "function",
   "label": "gaussian_1d",
   "repository": "mesoSPIM/mesoSPIM-control",
   "shelf": "Microscopy & small worlds",
   "file": "mesoSPIM/src/utils/optimization.py",
   "line": 53,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/mesoSPIM/mesoSPIM-control/blob/HEAD/mesoSPIM/src/utils/optimization.py#L53",
   "berry": "blender/berries/b2728_gaussian_1d.py",
   "connections": [
    "C112"
   ]
  },
  {
   "id": "fn:microsoft/SPARROW:sparrow/controller_settings.py#L130:volts_to_bytes",
   "type": "function",
   "label": "volts_to_bytes",
   "repository": "microsoft/SPARROW",
   "shelf": "Animal acoustics",
   "file": "sparrow/controller_settings.py",
   "line": 130,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/microsoft/SPARROW/blob/HEAD/sparrow/controller_settings.py#L130",
   "berry": "blender/berries/b2742_volts_to_bytes.py",
   "connections": [
    "C057"
   ]
  },
  {
   "id": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
   "type": "function",
   "label": "azimuth",
   "repository": "mnky9800n/Python-course-materials-for-seismology-students",
   "shelf": "Earthquakes and seismic tools",
   "file": "utilities/distance.py",
   "line": 31,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/mnky9800n/Python-course-materials-for-seismology-students/blob/HEAD/utilities/distance.py#L31",
   "berry": "blender/berries/b2777_azimuth.py",
   "connections": [
    "C065"
   ]
  },
  {
   "id": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L98:spherical_to_cartesian",
   "type": "function",
   "label": "spherical_to_cartesian",
   "repository": "mnky9800n/Python-course-materials-for-seismology-students",
   "shelf": "Earthquakes and seismic tools",
   "file": "utilities/distance.py",
   "line": 98,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/mnky9800n/Python-course-materials-for-seismology-students/blob/HEAD/utilities/distance.py#L98",
   "berry": "blender/berries/b2778_spherical_to_cartesian.py",
   "connections": [
    "C009",
    "C041"
   ]
  },
  {
   "id": "fn:morganjwilliams/exploratory-geochemistry:src/compositions.py#L7:close",
   "type": "function",
   "label": "close",
   "repository": "morganjwilliams/exploratory-geochemistry",
   "shelf": "Geochemistry & materials",
   "file": "src/compositions.py",
   "line": 7,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/morganjwilliams/exploratory-geochemistry/blob/HEAD/src/compositions.py#L7",
   "berry": "blender/berries/b2790_close.py",
   "connections": [
    "C096"
   ]
  },
  {
   "id": "fn:movsim/traffic-simulation-de:js/colormanip.js#L22:hslToRgb",
   "type": "function",
   "label": "hslToRgb",
   "repository": "movsim/traffic-simulation-de",
   "shelf": "Public transport and city motion",
   "file": "js/colormanip.js",
   "line": 22,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/movsim/traffic-simulation-de/blob/HEAD/js/colormanip.js#L22",
   "berry": "blender/berries/b5395_hslToRgb.js",
   "connections": [
    "C035",
    "C036"
   ]
  },
  {
   "id": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L103:difference_between_geographic_angles",
   "type": "function",
   "label": "difference_between_geographic_angles",
   "repository": "mtomasini/PytheasSimulator",
   "shelf": "Archaeology & digital heritage",
   "file": "src/pytheas_simulator/utilities.py",
   "line": 103,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/mtomasini/PytheasSimulator/blob/HEAD/src/pytheas_simulator/utilities.py#L103",
   "berry": "blender/berries/b2811_difference_between_geographic_angles.py",
   "connections": [
    "C064"
   ]
  },
  {
   "id": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
   "type": "function",
   "label": "geographic_angle_to_xy",
   "repository": "mtomasini/PytheasSimulator",
   "shelf": "Archaeology & digital heritage",
   "file": "src/pytheas_simulator/utilities.py",
   "line": 87,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/mtomasini/PytheasSimulator/blob/HEAD/src/pytheas_simulator/utilities.py#L87",
   "berry": "blender/berries/b2810_geographic_angle_to_xy.py",
   "connections": [
    "C045"
   ]
  },
  {
   "id": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
   "type": "function",
   "label": "degreesToCompass",
   "repository": "muhammadfahas/lautscan",
   "shelf": "Ocean currents and fluid dynamics",
   "file": "web/_worker.js",
   "line": 29,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/muhammadfahas/lautscan/blob/HEAD/web/_worker.js#L29",
   "berry": "blender/berries/b5434_degreesToCompass.js",
   "connections": [
    "C044",
    "C046",
    "C100"
   ]
  },
  {
   "id": "fn:muhammadfahas/lautscan:web/_worker.js#L431:wrapLonDelta",
   "type": "function",
   "label": "wrapLonDelta",
   "repository": "muhammadfahas/lautscan",
   "shelf": "Ocean currents and fluid dynamics",
   "file": "web/_worker.js",
   "line": 431,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/muhammadfahas/lautscan/blob/HEAD/web/_worker.js#L431",
   "berry": "blender/berries/b5437_wrapLonDelta.js",
   "connections": [
    "C063"
   ]
  },
  {
   "id": "fn:muhammadfahas/lautscan:web/_worker.js#L574:computeGlobalSst",
   "type": "function",
   "label": "computeGlobalSst",
   "repository": "muhammadfahas/lautscan",
   "shelf": "Ocean currents and fluid dynamics",
   "file": "web/_worker.js",
   "line": 574,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/muhammadfahas/lautscan/blob/HEAD/web/_worker.js#L574",
   "berry": "blender/berries/b5440_computeGlobalSst.js",
   "connections": [
    "C025"
   ]
  },
  {
   "id": "fn:muhammadfahas/lautscan:web/_worker.js#L648:smoothstep",
   "type": "function",
   "label": "smoothstep",
   "repository": "muhammadfahas/lautscan",
   "shelf": "Ocean currents and fluid dynamics",
   "file": "web/_worker.js",
   "line": 648,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/muhammadfahas/lautscan/blob/HEAD/web/_worker.js#L648",
   "berry": "blender/berries/b5442_smoothstep.js",
   "connections": [
    "C106"
   ]
  },
  {
   "id": "fn:muhammadfahas/lautscan:web/_worker.js#L653:sstToRgba",
   "type": "function",
   "label": "sstToRgba",
   "repository": "muhammadfahas/lautscan",
   "shelf": "Ocean currents and fluid dynamics",
   "file": "web/_worker.js",
   "line": 653,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/muhammadfahas/lautscan/blob/HEAD/web/_worker.js#L653",
   "berry": "blender/berries/b5443_sstToRgba.js",
   "connections": [
    "C038"
   ]
  },
  {
   "id": "fn:nforrester/NexPlane:nexstar.py#L52:b24_to_rad",
   "type": "function",
   "label": "b24_to_rad",
   "repository": "nforrester/NexPlane",
   "shelf": "Satellites and orbital systems",
   "file": "nexstar.py",
   "line": 52,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/nforrester/NexPlane/blob/HEAD/nexstar.py#L52",
   "berry": "blender/berries/b2818_b24_to_rad.py",
   "connections": [
    "C011"
   ]
  },
  {
   "id": "fn:nforrester/NexPlane:nexstar.py#L71:from_hex",
   "type": "function",
   "label": "from_hex",
   "repository": "nforrester/NexPlane",
   "shelf": "Satellites and orbital systems",
   "file": "nexstar.py",
   "line": 71,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/nforrester/NexPlane/blob/HEAD/nexstar.py#L71",
   "berry": "blender/berries/b2822_from_hex.py",
   "connections": [
    "C116",
    "C117"
   ]
  },
  {
   "id": "fn:nu-radio/radiotools:radiotools/helper.py#L13:linear_to_dB",
   "type": "function",
   "label": "linear_to_dB",
   "repository": "nu-radio/radiotools",
   "shelf": "Sky, weather, satellites and unobservable phenomena",
   "file": "radiotools/helper.py",
   "line": 13,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/nu-radio/radiotools/blob/HEAD/radiotools/helper.py#L13",
   "berry": "blender/berries/b2871_linear_to_dB.py",
   "connections": [
    "C054",
    "C075",
    "C076"
   ]
  },
  {
   "id": "fn:nu-radio/radiotools:radiotools/helper.py#L229:spherical_to_cartesian",
   "type": "function",
   "label": "spherical_to_cartesian",
   "repository": "nu-radio/radiotools",
   "shelf": "Sky, weather, satellites and unobservable phenomena",
   "file": "radiotools/helper.py",
   "line": 229,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/nu-radio/radiotools/blob/HEAD/radiotools/helper.py#L229",
   "berry": "blender/berries/b2875_spherical_to_cartesian.py",
   "connections": [
    "C004",
    "C005"
   ]
  },
  {
   "id": "fn:nu-radio/radiotools:radiotools/helper.py#L241:cartesian_to_spherical",
   "type": "function",
   "label": "cartesian_to_spherical",
   "repository": "nu-radio/radiotools",
   "shelf": "Sky, weather, satellites and unobservable phenomena",
   "file": "radiotools/helper.py",
   "line": 241,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/nu-radio/radiotools/blob/HEAD/radiotools/helper.py#L241",
   "berry": "blender/berries/b2876_cartesian_to_spherical.py",
   "connections": [
    "C017",
    "C018"
   ]
  },
  {
   "id": "fn:nu-radio/radiotools:radiotools/helper.py#L419:get_magnetic_field_vector_from_inc",
   "type": "function",
   "label": "get_magnetic_field_vector_from_inc",
   "repository": "nu-radio/radiotools",
   "shelf": "Sky, weather, satellites and unobservable phenomena",
   "file": "radiotools/helper.py",
   "line": 419,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/nu-radio/radiotools/blob/HEAD/radiotools/helper.py#L419",
   "berry": "blender/berries/b2885_get_magnetic_field_vector_from_inc.py",
   "connections": [
    "C010"
   ]
  },
  {
   "id": "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
   "type": "function",
   "label": "get_lorentzforce_vector",
   "repository": "nu-radio/radiotools",
   "shelf": "Sky, weather, satellites and unobservable phenomena",
   "file": "radiotools/helper.py",
   "line": 430,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/nu-radio/radiotools/blob/HEAD/radiotools/helper.py#L430",
   "berry": "blender/berries/b2886_get_lorentzforce_vector.py",
   "connections": [
    "C003"
   ]
  },
  {
   "id": "fn:nu-radio/radiotools:radiotools/helper.py#L882:covariance_to_correlation",
   "type": "function",
   "label": "covariance_to_correlation",
   "repository": "nu-radio/radiotools",
   "shelf": "Sky, weather, satellites and unobservable phenomena",
   "file": "radiotools/helper.py",
   "line": 882,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/nu-radio/radiotools/blob/HEAD/radiotools/helper.py#L882",
   "berry": "blender/berries/b2903_covariance_to_correlation.py",
   "connections": [
    "C097"
   ]
  },
  {
   "id": "fn:nu-radio/radiotools:radiotools/plthelpers.py#L589:get_color",
   "type": "function",
   "label": "get_color",
   "repository": "nu-radio/radiotools",
   "shelf": "Sky, weather, satellites and unobservable phenomena",
   "file": "radiotools/plthelpers.py",
   "line": 589,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/nu-radio/radiotools/blob/HEAD/radiotools/plthelpers.py#L589",
   "berry": "blender/berries/b2909_get_color.py",
   "connections": [
    "C037"
   ]
  },
  {
   "id": "fn:oscillr/LRRY:lrry/web/editor/proto.js#L10:rv14",
   "type": "function",
   "label": "rv14",
   "repository": "oscillr/LRRY",
   "shelf": "Small synthesizers and circuits",
   "file": "lrry/web/editor/proto.js",
   "line": 10,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/oscillr/LRRY/blob/HEAD/lrry/web/editor/proto.js#L10",
   "berry": "blender/berries/b5524_rv14.js",
   "connections": [
    "C118"
   ]
  },
  {
   "id": "fn:oscillr/LRRY:lrry/web/editor/proto.js#L11:asc",
   "type": "function",
   "label": "asc",
   "repository": "oscillr/LRRY",
   "shelf": "Small synthesizers and circuits",
   "file": "lrry/web/editor/proto.js",
   "line": 11,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/oscillr/LRRY/blob/HEAD/lrry/web/editor/proto.js#L11",
   "berry": "blender/berries/b5525_asc.js",
   "connections": [
    "C119"
   ]
  },
  {
   "id": "fn:oscillr/LRRY:lrry/web/editor/proto.js#L9:v14",
   "type": "function",
   "label": "v14",
   "repository": "oscillr/LRRY",
   "shelf": "Small synthesizers and circuits",
   "file": "lrry/web/editor/proto.js",
   "line": 9,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/oscillr/LRRY/blob/HEAD/lrry/web/editor/proto.js#L9",
   "berry": "blender/berries/b5523_v14.js",
   "connections": [
    "C113"
   ]
  },
  {
   "id": "fn:ovro-lwa/astrowidget:js/inline_widget.js#L1173:fmtRA",
   "type": "function",
   "label": "fmtRA",
   "repository": "ovro-lwa/astrowidget",
   "shelf": "Astronomical observation tools",
   "file": "js/inline_widget.js",
   "line": 1173,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/ovro-lwa/astrowidget/blob/HEAD/js/inline_widget.js#L1173",
   "berry": "blender/berries/b5584_fmtRA.js",
   "connections": [
    "C039"
   ]
  },
  {
   "id": "fn:ovro-lwa/astrowidget:js/inline_widget.js#L1177:fmtDec",
   "type": "function",
   "label": "fmtDec",
   "repository": "ovro-lwa/astrowidget",
   "shelf": "Astronomical observation tools",
   "file": "js/inline_widget.js",
   "line": 1177,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/ovro-lwa/astrowidget/blob/HEAD/js/inline_widget.js#L1177",
   "berry": "blender/berries/b5585_fmtDec.js",
   "connections": [
    "C040"
   ]
  },
  {
   "id": "fn:patrickscottbest/balloonwars:balloonwars.py#L13:reynolds_pipe",
   "type": "function",
   "label": "reynolds_pipe",
   "repository": "patrickscottbest/balloonwars",
   "shelf": "Weather balloon telemetry",
   "file": "balloonwars.py",
   "line": 13,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/patrickscottbest/balloonwars/blob/HEAD/balloonwars.py#L13",
   "berry": "blender/berries/b3047_reynolds_pipe.py",
   "connections": [
    "C055"
   ]
  },
  {
   "id": "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine",
   "type": "function",
   "label": "haversine",
   "repository": "paudetseis/RfPy",
   "shelf": "Earthquakes and seismic tools",
   "file": "rfpy/ccp.py",
   "line": 1069,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/paudetseis/RfPy/blob/HEAD/rfpy/ccp.py#L1069",
   "berry": "blender/berries/b3052_haversine.py",
   "connections": [
    "C019",
    "C070"
   ]
  },
  {
   "id": "fn:pyrocko/pyrocko:src/moment_tensor.py#L248:magnitude_to_moment",
   "type": "function",
   "label": "magnitude_to_moment",
   "repository": "pyrocko/pyrocko",
   "shelf": "Earthquakes and seismic tools",
   "file": "src/moment_tensor.py",
   "line": 248,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/pyrocko/pyrocko/blob/HEAD/src/moment_tensor.py#L248",
   "berry": "blender/berries/b3187_magnitude_to_moment.py",
   "connections": [
    "C051"
   ]
  },
  {
   "id": "fn:pyrocko/pyrocko:src/orthodrome.py#L969:angle_difference",
   "type": "function",
   "label": "angle_difference",
   "repository": "pyrocko/pyrocko",
   "shelf": "Earthquakes and seismic tools",
   "file": "src/orthodrome.py",
   "line": 969,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/pyrocko/pyrocko/blob/HEAD/src/orthodrome.py#L969",
   "berry": "blender/berries/b3204_angle_difference.py",
   "connections": [
    "C062",
    "C063"
   ]
  },
  {
   "id": "fn:pyrocko/pyrocko:src/plot/beachball.py#L66:close_poly",
   "type": "function",
   "label": "close_poly",
   "repository": "pyrocko/pyrocko",
   "shelf": "Earthquakes and seismic tools",
   "file": "src/plot/beachball.py",
   "line": 66,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/pyrocko/pyrocko/blob/HEAD/src/plot/beachball.py#L66",
   "berry": "blender/berries/b3377_close_poly.py",
   "connections": [
    "C103"
   ]
  },
  {
   "id": "fn:pyrocko/pyrocko:src/util.py#L2942:qjoin_s",
   "type": "function",
   "label": "qjoin_s",
   "repository": "pyrocko/pyrocko",
   "shelf": "Earthquakes and seismic tools",
   "file": "src/util.py",
   "line": 2942,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/pyrocko/pyrocko/blob/HEAD/src/util.py#L2942",
   "berry": "blender/berries/b3262_qjoin_s.py",
   "connections": [
    "C121"
   ]
  },
  {
   "id": "fn:pysmo/pysmo:src/pysmo/lib/converters.py#L32:to_longitude",
   "type": "function",
   "label": "to_longitude",
   "repository": "pysmo/pysmo",
   "shelf": "Earthquakes and seismic tools",
   "file": "src/pysmo/lib/converters.py",
   "line": 32,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/pysmo/pysmo/blob/HEAD/src/pysmo/lib/converters.py#L32",
   "berry": "blender/berries/b3473_to_longitude.py",
   "connections": [
    "C025",
    "C026"
   ]
  },
  {
   "id": "fn:quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control:6.ddpg_for_single/common/console_util.py#L42:colorize",
   "type": "function",
   "label": "colorize",
   "repository": "quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control",
   "shelf": "Public transport and city motion",
   "file": "6.ddpg_for_single/common/console_util.py",
   "line": 42,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control/blob/HEAD/6.ddpg_for_single/common/console_util.py#L42",
   "berry": "blender/berries/b3496_colorize.py",
   "connections": [
    "C108"
   ]
  },
  {
   "id": "fn:rabbit-ear/rabbit-ear:src/general/hashCode.js#L18:hashCode",
   "type": "function",
   "label": "hashCode",
   "repository": "rabbit-ear/rabbit-ear",
   "shelf": "Origami, folds and paper",
   "file": "src/general/hashCode.js",
   "line": 18,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/rabbit-ear/rabbit-ear/blob/HEAD/src/general/hashCode.js#L18",
   "berry": "blender/berries/b5689_hashCode.js",
   "connections": [
    "C087"
   ]
  },
  {
   "id": "fn:rabbit-ear/rabbit-ear:src/general/number.js#L10:countPlaces",
   "type": "function",
   "label": "countPlaces",
   "repository": "rabbit-ear/rabbit-ear",
   "shelf": "Origami, folds and paper",
   "file": "src/general/number.js",
   "line": 10,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/rabbit-ear/rabbit-ear/blob/HEAD/src/general/number.js#L10",
   "berry": "blender/berries/b5690_countPlaces.js",
   "connections": [
    "C089"
   ]
  },
  {
   "id": "fn:rabbit-ear/rabbit-ear:src/math/matrix4.js#L317:makePerspectiveMatrix4",
   "type": "function",
   "label": "makePerspectiveMatrix4",
   "repository": "rabbit-ear/rabbit-ear",
   "shelf": "Origami, folds and paper",
   "file": "src/math/matrix4.js",
   "line": 317,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/rabbit-ear/rabbit-ear/blob/HEAD/src/math/matrix4.js#L317",
   "berry": "blender/berries/b5764_makePerspectiveMatrix4.js",
   "connections": [
    "C080"
   ]
  },
  {
   "id": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L22:hslToRgb",
   "type": "function",
   "label": "hslToRgb",
   "repository": "rabbit-ear/rabbit-ear",
   "shelf": "Origami, folds and paper",
   "file": "src/svg/colors/convert.js",
   "line": 22,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/rabbit-ear/rabbit-ear/blob/HEAD/src/svg/colors/convert.js#L22",
   "berry": "blender/berries/b5816_hslToRgb.js",
   "connections": [
    "C035"
   ]
  },
  {
   "id": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L54:hexToRgb",
   "type": "function",
   "label": "hexToRgb",
   "repository": "rabbit-ear/rabbit-ear",
   "shelf": "Origami, folds and paper",
   "file": "src/svg/colors/convert.js",
   "line": 54,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/rabbit-ear/rabbit-ear/blob/HEAD/src/svg/colors/convert.js#L54",
   "berry": "blender/berries/b5818_hexToRgb.js",
   "connections": [
    "C027",
    "C028",
    "C031",
    "C033"
   ]
  },
  {
   "id": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L73:rgbToHex",
   "type": "function",
   "label": "rgbToHex",
   "repository": "rabbit-ear/rabbit-ear",
   "shelf": "Origami, folds and paper",
   "file": "src/svg/colors/convert.js",
   "line": 73,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/rabbit-ear/rabbit-ear/blob/HEAD/src/svg/colors/convert.js#L73",
   "berry": "blender/berries/b5819_rgbToHex.js",
   "connections": [
    "C030"
   ]
  },
  {
   "id": "fn:rabbit-ear/rabbit-ear:src/svg/constructor/extensions/arrow/makeArrowPaths.js#L16:pointsToPath",
   "type": "function",
   "label": "pointsToPath",
   "repository": "rabbit-ear/rabbit-ear",
   "shelf": "Origami, folds and paper",
   "file": "src/svg/constructor/extensions/arrow/makeArrowPaths.js",
   "line": 16,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/rabbit-ear/rabbit-ear/blob/HEAD/src/svg/constructor/extensions/arrow/makeArrowPaths.js#L16",
   "berry": "blender/berries/b5822_pointsToPath.js",
   "connections": [
    "C059"
   ]
  },
  {
   "id": "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart",
   "type": "function",
   "label": "svg_polar_to_cart",
   "repository": "rabbit-ear/rabbit-ear",
   "shelf": "Origami, folds and paper",
   "file": "src/svg/general/algebra.js",
   "line": 28,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/rabbit-ear/rabbit-ear/blob/HEAD/src/svg/general/algebra.js#L28",
   "berry": "blender/berries/b5838_svg_polar_to_cart.js",
   "connections": [
    "C007",
    "C067"
   ]
  },
  {
   "id": "fn:rewonc/pastalog:src/lib.js#L40:hashCode",
   "type": "function",
   "label": "hashCode",
   "repository": "rewonc/pastalog",
   "shelf": "Graphs and networks",
   "file": "src/lib.js",
   "line": 40,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/rewonc/pastalog/blob/HEAD/src/lib.js#L40",
   "berry": "blender/berries/b5867_hashCode.js",
   "connections": [
    "C087"
   ]
  },
  {
   "id": "fn:rewonc/pastalog:src/lib.js#L66:stringToColor",
   "type": "function",
   "label": "stringToColor",
   "repository": "rewonc/pastalog",
   "shelf": "Graphs and networks",
   "file": "src/lib.js",
   "line": 66,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/rewonc/pastalog/blob/HEAD/src/lib.js#L66",
   "berry": "blender/berries/b5869_stringToColor.js",
   "connections": [
    "C033",
    "C034"
   ]
  },
  {
   "id": "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
   "type": "function",
   "label": "haversine",
   "repository": "rsamer/lightning-radar",
   "shelf": "Physics and space without tidy answers",
   "file": "backend/app/core/utils.py",
   "line": 8,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/rsamer/lightning-radar/blob/HEAD/backend/app/core/utils.py#L8",
   "berry": "blender/berries/b3559_haversine.py",
   "connections": [
    "C020",
    "C070",
    "C071",
    "C072"
   ]
  },
  {
   "id": "fn:seisbench/seisbench:seisbench/util/torch_helpers.py#L23:min_max_normalization",
   "type": "function",
   "label": "min_max_normalization",
   "repository": "seisbench/seisbench",
   "shelf": "Earthquakes and seismic tools",
   "file": "seisbench/util/torch_helpers.py",
   "line": 23,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/seisbench/seisbench/blob/HEAD/seisbench/util/torch_helpers.py#L23",
   "berry": "blender/berries/b3579_min_max_normalization.py",
   "connections": [
    "C081",
    "C082"
   ]
  },
  {
   "id": "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
   "type": "function",
   "label": "haversine",
   "repository": "seisman/HinetPy",
   "shelf": "Earthquakes and seismic tools",
   "file": "HinetPy/utils.py",
   "line": 103,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/seisman/HinetPy/blob/HEAD/HinetPy/utils.py#L103",
   "berry": "blender/berries/b3585_haversine.py",
   "connections": [
    "C023"
   ]
  },
  {
   "id": "fn:simon0302010/shipwrecked-badge-meshtastic:bin/analyze_map.py#L25:human_size",
   "type": "function",
   "label": "human_size",
   "repository": "simon0302010/shipwrecked-badge-meshtastic",
   "shelf": "Shipwrecks and maritime ghosts",
   "file": "bin/analyze_map.py",
   "line": 25,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/simon0302010/shipwrecked-badge-meshtastic/blob/HEAD/bin/analyze_map.py#L25",
   "berry": "blender/berries/b3596_human_size.py",
   "connections": [
    "C093"
   ]
  },
  {
   "id": "fn:spacetelescope/jwst_coronagraph_visibility:jwst_coronagraph_visibility/skyvec2ins.py#L141:ei2lb",
   "type": "function",
   "label": "ei2lb",
   "repository": "spacetelescope/jwst_coronagraph_visibility",
   "shelf": "Astronomical observation tools",
   "file": "jwst_coronagraph_visibility/skyvec2ins.py",
   "line": 141,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/spacetelescope/jwst_coronagraph_visibility/blob/HEAD/jwst_coronagraph_visibility/skyvec2ins.py#L141",
   "berry": "blender/berries/b3613_ei2lb.py",
   "connections": [
    "C016"
   ]
  },
  {
   "id": "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km",
   "type": "function",
   "label": "haversine_km",
   "repository": "strangeloopcanon/paleontology_analytics",
   "shelf": "Fossil measurements and paleontology",
   "file": "thesis/_lib/__init__.py",
   "line": 124,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/strangeloopcanon/paleontology_analytics/blob/HEAD/thesis/_lib/__init__.py#L124",
   "berry": "blender/berries/b3685_haversine_km.py",
   "connections": [
    "C021",
    "C072"
   ]
  },
  {
   "id": "fn:superstar54/weas:src/io/parserXYZ.js#L6:unquote",
   "type": "function",
   "label": "unquote",
   "repository": "superstar54/weas",
   "shelf": "Molecular shapes and crystal lattices",
   "file": "src/io/parserXYZ.js",
   "line": 6,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/superstar54/weas/blob/HEAD/src/io/parserXYZ.js#L6",
   "berry": "blender/berries/b6005_unquote.js",
   "connections": [
    "C120"
   ]
  },
  {
   "id": "fn:synetica/enlink-decoder:chirpstack/archive/enLink IAQ OAQ codec.js#L247:bytesToHex",
   "type": "function",
   "label": "bytesToHex",
   "repository": "synetica/enlink-decoder",
   "shelf": "Sensors and telemetry",
   "file": "chirpstack/archive/enLink IAQ OAQ codec.js",
   "line": 247,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/synetica/enlink-decoder/blob/HEAD/chirpstack/archive/enLink%20IAQ%20OAQ%20codec.js#L247",
   "berry": "blender/berries/b6044_bytesToHex.js",
   "connections": [
    "C056",
    "C057"
   ]
  },
  {
   "id": "fn:tferr/hIPNAT:src/main/resources/scripts/Analyze/Skeleton/Classify_Particles_Using_Skeleton.py#L85:distance",
   "type": "function",
   "label": "distance",
   "repository": "tferr/hIPNAT",
   "shelf": "Microscopy & small worlds",
   "file": "src/main/resources/scripts/Analyze/Skeleton/Classify_Particles_Using_Skeleton.py",
   "line": 85,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/tferr/hIPNAT/blob/HEAD/src/main/resources/scripts/Analyze/Skeleton/Classify_Particles_Using_Skeleton.py#L85",
   "berry": "blender/berries/b3735_distance.py",
   "connections": [
    "C085"
   ]
  },
  {
   "id": "fn:timpol/pysoplot:src/pysoplot/misc.py#L116:num_dec_places",
   "type": "function",
   "label": "num_dec_places",
   "repository": "timpol/pysoplot",
   "shelf": "Geochemistry & materials",
   "file": "src/pysoplot/misc.py",
   "line": 116,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/timpol/pysoplot/blob/HEAD/src/pysoplot/misc.py#L116",
   "berry": "blender/berries/b3763_num_dec_places.py",
   "connections": [
    "C089"
   ]
  },
  {
   "id": "fn:timpol/pysoplot:src/pysoplot/misc.py#L65:covmat_to_cormat",
   "type": "function",
   "label": "covmat_to_cormat",
   "repository": "timpol/pysoplot",
   "shelf": "Geochemistry & materials",
   "file": "src/pysoplot/misc.py",
   "line": 65,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/timpol/pysoplot/blob/HEAD/src/pysoplot/misc.py#L65",
   "berry": "blender/berries/b3760_covmat_to_cormat.py",
   "connections": [
    "C097"
   ]
  },
  {
   "id": "fn:timsainb/noisereduce:noisereduce/utils.py#L12:float32_to_int16",
   "type": "function",
   "label": "float32_to_int16",
   "repository": "timsainb/noisereduce",
   "shelf": "Animal acoustics",
   "file": "noisereduce/utils.py",
   "line": 12,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/timsainb/noisereduce/blob/HEAD/noisereduce/utils.py#L12",
   "berry": "blender/berries/b3774_float32_to_int16.py",
   "connections": [
    "C078"
   ]
  },
  {
   "id": "fn:timsainb/noisereduce:noisereduce/utils.py#L4:int16_to_float32",
   "type": "function",
   "label": "int16_to_float32",
   "repository": "timsainb/noisereduce",
   "shelf": "Animal acoustics",
   "file": "noisereduce/utils.py",
   "line": 4,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/timsainb/noisereduce/blob/HEAD/noisereduce/utils.py#L4",
   "berry": "blender/berries/b3773_int16_to_float32.py",
   "connections": [
    "C052"
   ]
  },
  {
   "id": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L33:equatorial_xyz",
   "type": "function",
   "label": "equatorial_xyz",
   "repository": "tjyank/orrery-tui",
   "shelf": "Astronomical clocks and orreries",
   "file": "orrery/stellar/coords.py",
   "line": 33,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/tjyank/orrery-tui/blob/HEAD/orrery/stellar/coords.py#L33",
   "berry": "blender/berries/b3791_equatorial_xyz.py",
   "connections": [
    "C041",
    "C066"
   ]
  },
  {
   "id": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L62:luminosity",
   "type": "function",
   "label": "luminosity",
   "repository": "tjyank/orrery-tui",
   "shelf": "Astronomical clocks and orreries",
   "file": "orrery/stellar/coords.py",
   "line": 62,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/tjyank/orrery-tui/blob/HEAD/orrery/stellar/coords.py#L62",
   "berry": "blender/berries/b3793_luminosity.py",
   "connections": [
    "C077"
   ]
  },
  {
   "id": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L67:format_ra",
   "type": "function",
   "label": "format_ra",
   "repository": "tjyank/orrery-tui",
   "shelf": "Astronomical clocks and orreries",
   "file": "orrery/stellar/coords.py",
   "line": 67,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/tjyank/orrery-tui/blob/HEAD/orrery/stellar/coords.py#L67",
   "berry": "blender/berries/b3794_format_ra.py",
   "connections": [
    "C039"
   ]
  },
  {
   "id": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L74:format_dec",
   "type": "function",
   "label": "format_dec",
   "repository": "tjyank/orrery-tui",
   "shelf": "Astronomical clocks and orreries",
   "file": "orrery/stellar/coords.py",
   "line": 74,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/tjyank/orrery-tui/blob/HEAD/orrery/stellar/coords.py#L74",
   "berry": "blender/berries/b3795_format_dec.py",
   "connections": [
    "C040"
   ]
  },
  {
   "id": "fn:topherchris420/nocturne:vdl7/skyglow.py#L65:cd_from_msas",
   "type": "function",
   "label": "cd_from_msas",
   "repository": "topherchris420/nocturne",
   "shelf": "Light pollution and night maps",
   "file": "vdl7/skyglow.py",
   "line": 65,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/topherchris420/nocturne/blob/HEAD/vdl7/skyglow.py#L65",
   "berry": "blender/berries/b3818_cd_from_msas.py",
   "connections": [
    "C077"
   ]
  },
  {
   "id": "fn:topherchris420/nocturne:vdl7/skyglow.py#L77:nelm",
   "type": "function",
   "label": "nelm",
   "repository": "topherchris420/nocturne",
   "shelf": "Light pollution and night maps",
   "file": "vdl7/skyglow.py",
   "line": 77,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/topherchris420/nocturne/blob/HEAD/vdl7/skyglow.py#L77",
   "berry": "blender/berries/b3819_nelm.py",
   "connections": [
    "C098"
   ]
  },
  {
   "id": "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
   "type": "function",
   "label": "srgb_channel_to_linear",
   "repository": "touchbr/Graphite",
   "shelf": "Molecular shapes and crystal lattices",
   "file": "scripts/soften_colormap.py",
   "line": 180,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/touchbr/Graphite/blob/HEAD/scripts/soften_colormap.py#L180",
   "berry": "blender/berries/b3827_srgb_channel_to_linear.py",
   "connections": [
    "C053",
    "C054",
    "C115"
   ]
  },
  {
   "id": "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb",
   "type": "function",
   "label": "linear_channel_to_srgb",
   "repository": "touchbr/Graphite",
   "shelf": "Molecular shapes and crystal lattices",
   "file": "scripts/soften_colormap.py",
   "line": 186,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/touchbr/Graphite/blob/HEAD/scripts/soften_colormap.py#L186",
   "berry": "blender/berries/b3828_linear_channel_to_srgb.py",
   "connections": [
    "C086"
   ]
  },
  {
   "id": "fn:waidyanatha/openeew-seismology:utils/plot_event.py#L27:globe_distance",
   "type": "function",
   "label": "globe_distance",
   "repository": "waidyanatha/openeew-seismology",
   "shelf": "Earthquakes and seismic tools",
   "file": "utils/plot_event.py",
   "line": 27,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/waidyanatha/openeew-seismology/blob/HEAD/utils/plot_event.py#L27",
   "berry": "blender/berries/b3901_globe_distance.py",
   "connections": [
    "C073"
   ]
  },
  {
   "id": "fn:xandergos/terrain-diffusion:terrain_diffusion/training/trainers/gan.py#L15:linear_warmup",
   "type": "function",
   "label": "linear_warmup",
   "repository": "xandergos/terrain-diffusion",
   "shelf": "Procedural and generated worlds",
   "file": "terrain_diffusion/training/trainers/gan.py",
   "line": 15,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/xandergos/terrain-diffusion/blob/HEAD/terrain_diffusion/training/trainers/gan.py#L15",
   "berry": "blender/berries/b3958_linear_warmup.py",
   "connections": [
    "C110"
   ]
  },
  {
   "id": "fn:xaviermouy/ecosound:ecosound/core/spectrogram.py#L606:next_power_of_2",
   "type": "function",
   "label": "next_power_of_2",
   "repository": "xaviermouy/ecosound",
   "shelf": "Animal acoustics",
   "file": "ecosound/core/spectrogram.py",
   "line": 606,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/xaviermouy/ecosound/blob/HEAD/ecosound/core/spectrogram.py#L606",
   "berry": "blender/berries/b3962_next_power_of_2.py",
   "connections": [
    "C102"
   ]
  },
  {
   "id": "fn:xaviermouy/ecosound:ecosound/localization/archive/initial_tes.py#L185:cartesian2spherical",
   "type": "function",
   "label": "cartesian2spherical",
   "repository": "xaviermouy/ecosound",
   "shelf": "Animal acoustics",
   "file": "ecosound/localization/archive/initial_tes.py",
   "line": 185,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/xaviermouy/ecosound/blob/HEAD/ecosound/localization/archive/initial_tes.py#L185",
   "berry": "blender/berries/b3970_cartesian2spherical.py",
   "connections": [
    "C018"
   ]
  },
  {
   "id": "fn:xdas-dev/xdas:xdas/core/datacollection.py#L885:to_human",
   "type": "function",
   "label": "to_human",
   "repository": "xdas-dev/xdas",
   "shelf": "Earthquakes and seismic tools",
   "file": "xdas/core/datacollection.py",
   "line": 885,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/xdas-dev/xdas/blob/HEAD/xdas/core/datacollection.py#L885",
   "berry": "blender/berries/b3994_to_human.py",
   "connections": [
    "C092",
    "C093"
   ]
  },
  {
   "id": "fn:xizhonghua/origami:src/js/extension.js#L244:r2h",
   "type": "function",
   "label": "r2h",
   "repository": "xizhonghua/origami",
   "shelf": "Origami, folds and paper",
   "file": "src/js/extension.js",
   "line": 244,
   "notebook": false,
   "language": "JavaScript",
   "source_url": "https://github.com/xizhonghua/origami/blob/HEAD/src/js/extension.js#L244",
   "berry": "blender/berries/b6151_r2h.js",
   "connections": [
    "C029",
    "C030",
    "C031",
    "C036"
   ]
  },
  {
   "id": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
   "type": "function",
   "label": "deg2km",
   "repository": "xumi1993/seispy",
   "shelf": "Earthquakes and seismic tools",
   "file": "seispy/geo.py",
   "line": 105,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/xumi1993/seispy/blob/HEAD/seispy/geo.py#L105",
   "berry": "blender/berries/b4015_deg2km.py",
   "connections": [
    "C049"
   ]
  },
  {
   "id": "fn:xumi1993/seispy:seispy/geo.py#L234:spherical2cartesian",
   "type": "function",
   "label": "spherical2cartesian",
   "repository": "xumi1993/seispy",
   "shelf": "Earthquakes and seismic tools",
   "file": "seispy/geo.py",
   "line": 234,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/xumi1993/seispy/blob/HEAD/seispy/geo.py#L234",
   "berry": "blender/berries/b4021_spherical2cartesian.py",
   "connections": [
    "C009"
   ]
  },
  {
   "id": "fn:xumi1993/seispy:seispy/geo.py#L272:rssq",
   "type": "function",
   "label": "rssq",
   "repository": "xumi1993/seispy",
   "shelf": "Earthquakes and seismic tools",
   "file": "seispy/geo.py",
   "line": 272,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/xumi1993/seispy/blob/HEAD/seispy/geo.py#L272",
   "berry": "blender/berries/b4023_rssq.py",
   "connections": [
    "C104"
   ]
  },
  {
   "id": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
   "type": "function",
   "label": "km2deg",
   "repository": "xumi1993/seispy",
   "shelf": "Earthquakes and seismic tools",
   "file": "seispy/geo.py",
   "line": 90,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/xumi1993/seispy/blob/HEAD/seispy/geo.py#L90",
   "berry": "blender/berries/b4014_km2deg.py",
   "connections": [
    "C048",
    "C050"
   ]
  },
  {
   "id": "fn:ymatterlab/ycrystal:src/ycrystal/core/export.py#L133:mm_from_pixels",
   "type": "function",
   "label": "mm_from_pixels",
   "repository": "ymatterlab/ycrystal",
   "shelf": "Molecular shapes and crystal lattices",
   "file": "src/ycrystal/core/export.py",
   "line": 133,
   "notebook": false,
   "language": "Python",
   "source_url": "https://github.com/ymatterlab/ycrystal/blob/HEAD/src/ycrystal/core/export.py#L133",
   "berry": "blender/berries/b4071_mm_from_pixels.py",
   "connections": [
    "C058"
   ]
  }
 ],
 "edges": [
  {
   "id": "C001",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
   "target": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "mbeher2200/DarkHours",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C001"
   },
   "plug": "interchangeable",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C001",
    "Kind": "Same calculation",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "calculate_azimuth",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "mbeher2200/DarkHours",
    "Function B": "look_bearing",
    "Shelf B": "Light pollution and night maps",
    "What they share": "The compass bearing from one place on Earth to another.",
    "Plug together as-is?": "They are the same formula; either can stand in for the other.",
    "What was checked": "From 52N 5E to the geomagnetic pole both give 344.9486 degrees.",
    "Why it matters": "The direction from an earthquake to a seismometer and the direction an aurora photographer should face are one calculation.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1089_calculate_azimuth",
    "Source B": "darkhours/aurora.py line 136, blender/berries/b2667_look_bearing",
    "Your notes": ""
   }
  },
  {
   "id": "C002",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
   "target": "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "hvasbath/beat",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C002"
   },
   "plug": "no",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C002",
    "Kind": "Same quantity, different convention",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "calculate_azimuth",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "hvasbath/beat",
    "Function B": "radiation_weights_p",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The azimuth of a seismic station as seen from an earthquake.",
    "Plug together as-is?": "No. The first answers in degrees, the second expects radians.",
    "What was checked": "Tehran to Tabriz is 301.99 degrees. Fed raw, four of the six weights come out wrong and two change sign.",
    "Why it matters": "Both are steps of the same job, working out how strongly an earthquake radiates towards a station, written by different people.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1089_calculate_azimuth",
    "Source B": "beat/heart.py line 3891, blender/berries/b2200_radiation_weights_p",
    "Your notes": ""
   }
  },
  {
   "id": "C003",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
   "target": "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "nu-radio/radiotools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C003"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C003",
    "Kind": "Same quantity, different convention",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "calculate_azimuth",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "nu-radio/radiotools",
    "Function B": "get_lorentzforce_vector",
    "Shelf B": "Sky, weather, satellites and unobservable phenomena",
    "What they share": "A horizontal direction given as an angle called azimuth.",
    "Plug together as-is?": "No. One is degrees clockwise from north, the other radians anticlockwise from east. Fed raw it runs and is silently wrong.",
    "What was checked": "Converted properly the force vector is [-0.4957, 0.3088, -0.3995]; fed raw it is [-0.543, -0.274, 0.415].",
    "Why it matters": "Both fields use a direction to predict signal strength at a detector: seismic waves from a fault, radio waves from a cosmic-ray shower crossing the Earth's magnetic field.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1089_calculate_azimuth",
    "Source B": "radiotools/helper.py line 430, blender/berries/b2886_get_lorentzforce_vector",
    "Your notes": ""
   }
  },
  {
   "id": "C004",
   "source": "fn:hvasbath/beat:beat/models/distributions.py#L225:cartesian_from_polar",
   "target": "fn:nu-radio/radiotools:radiotools/helper.py#L229:spherical_to_cartesian",
   "repository_a": "hvasbath/beat",
   "repository_b": "nu-radio/radiotools",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C004"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C004",
    "Kind": "Same calculation",
    "Repo A": "hvasbath/beat",
    "Function A": "cartesian_from_polar",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "nu-radio/radiotools",
    "Function B": "spherical_to_cartesian",
    "Shelf B": "Sky, weather, satellites and unobservable phenomena",
    "What they share": "Two angles turned into a unit vector in three dimensions.",
    "Plug together as-is?": "Yes, with the two arguments in the opposite order.",
    "What was checked": "For angles 0.7 and 2.1 both give [-0.3252, 0.5561, 0.7648].",
    "Why it matters": "Earthquake source modelling and cosmic-ray radio detection point at things in exactly the same way.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "beat/models/distributions.py line 225, blender/berries/b2247_cartesian_from_polar",
    "Source B": "radiotools/helper.py line 229, blender/berries/b2875_spherical_to_cartesian",
    "Your notes": ""
   }
  },
  {
   "id": "C005",
   "source": "fn:bqpseismology/seismology:src/seismology/source.py#L107:spherical_to_cartesian",
   "target": "fn:nu-radio/radiotools:radiotools/helper.py#L229:spherical_to_cartesian",
   "repository_a": "bqpseismology/seismology",
   "repository_b": "nu-radio/radiotools",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C005"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C005",
    "Kind": "Same calculation",
    "Repo A": "bqpseismology/seismology",
    "Function A": "spherical_to_cartesian",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "nu-radio/radiotools",
    "Function B": "spherical_to_cartesian",
    "Shelf B": "Sky, weather, satellites and unobservable phenomena",
    "What they share": "Two angles turned into a unit vector in three dimensions.",
    "Plug together as-is?": "Yes, once the first one's single list is split into two arguments.",
    "What was checked": "For angles 0.7 and 2.1 both give [-0.3252, 0.5561, 0.7648].",
    "Why it matters": "The seismology version says in its own comment that it was taken from relax, a program for protein NMR: a third field using the same lines.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "src/seismology/source.py line 107, blender/berries/b1191_spherical_to_cartesian",
    "Source B": "radiotools/helper.py line 229, blender/berries/b2875_spherical_to_cartesian",
    "Your notes": ""
   }
  },
  {
   "id": "C006",
   "source": "fn:glumpy/glumpy:examples/earth.py#L15:spheric_to_cartesian",
   "target": "fn:hvasbath/beat:beat/models/distributions.py#L225:cartesian_from_polar",
   "repository_a": "glumpy/glumpy",
   "repository_b": "hvasbath/beat",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C006"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C006",
    "Kind": "Same quantity, different convention",
    "Repo A": "glumpy/glumpy",
    "Function A": "spheric_to_cartesian",
    "Shelf A": "Scientific visualizations",
    "Repo B": "hvasbath/beat",
    "Function B": "cartesian_from_polar",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "Two angles and a radius turned into a point in three dimensions.",
    "Plug together as-is?": "No. The first measures its angle from the other horizontal axis, so x and y come out swapped.",
    "What was checked": "For the same angles one gives [0.5561, -0.3252, 0.7648], the other [-0.3252, 0.5561, 0.7648].",
    "Why it matters": "A graphics library drawing a globe and an earthquake model agree on the idea and disagree on which way is x.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "examples/earth.py line 15, blender/berries/b1958_spheric_to_cartesian",
    "Source B": "beat/models/distributions.py line 225, blender/berries/b2247_cartesian_from_polar",
    "Your notes": ""
   }
  },
  {
   "id": "C007",
   "source": "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
   "target": "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart",
   "repository_a": "ericmjl/nxviz",
   "repository_b": "rabbit-ear/rabbit-ear",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C007"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C007",
    "Kind": "Inverse pair",
    "Repo A": "ericmjl/nxviz",
    "Function A": "to_polar",
    "Shelf A": "Graphs and networks",
    "Repo B": "rabbit-ear/rabbit-ear",
    "Function B": "svg_polar_to_cart",
    "Shelf B": "Origami, folds and paper",
    "What they share": "A point as x and y, or as a distance and an angle.",
    "Plug together as-is?": "Yes, with the two results passed in the opposite order.",
    "What was checked": "(-3, 4) becomes (5, 2.2143) and comes back as (-3, 4).",
    "Why it matters": "A network-drawing library and an origami library undo each other exactly, across Python and JavaScript.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "nxviz/polcart.py line 21, blender/berries/b1706_to_polar",
    "Source B": "src/svg/general/algebra.js line 28, blender/berries/b5838_svg_polar_to_cart",
    "Your notes": ""
   }
  },
  {
   "id": "C008",
   "source": "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
   "target": "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart",
   "repository_a": "ericmjl/nxviz",
   "repository_b": "guaix-ucm/megara-tools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C008"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C008",
    "Kind": "Same quantity, different convention",
    "Repo A": "ericmjl/nxviz",
    "Function A": "to_polar",
    "Shelf A": "Graphs and networks",
    "Repo B": "guaix-ucm/megara-tools",
    "Function B": "polar2cart",
    "Shelf B": "Astronomical observation tools",
    "What they share": "A point as x and y, or as a distance and an angle.",
    "Plug together as-is?": "No. The telescope tool measures its angle from the vertical.",
    "What was checked": "(-3, 4) goes through both and comes back as (4, -3).",
    "Why it matters": "The names promise a round trip that the conventions do not deliver.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "nxviz/polcart.py line 21, blender/berries/b1706_to_polar",
    "Source B": "megaratools/atan_model.py line 368, blender/berries/b2136_polar2cart",
    "Your notes": ""
   }
  },
  {
   "id": "C009",
   "source": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L98:spherical_to_cartesian",
   "target": "fn:xumi1993/seispy:seispy/geo.py#L234:spherical2cartesian",
   "repository_a": "mnky9800n/Python-course-materials-for-seismology-students",
   "repository_b": "xumi1993/seispy",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C009"
   },
   "plug": "interchangeable",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C009",
    "Kind": "Same calculation",
    "Repo A": "mnky9800n/Python-course-materials-for-seismology-students",
    "Function A": "spherical_to_cartesian",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "xumi1993/seispy",
    "Function B": "spherical2cartesian",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "Longitude, latitude and depth turned into x, y, z in kilometres from the Earth's centre.",
    "Plug together as-is?": "They are the same calculation.",
    "What was checked": "For 5E 52N at 10 km depth both give [3901.32, 341.32, 5012.54].",
    "Why it matters": "Teaching material and a research package wrote the same thing, both with an Earth radius of 6371 km.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "utilities/distance.py line 98, blender/berries/b2778_spherical_to_cartesian",
    "Source B": "seispy/geo.py line 234, blender/berries/b4021_spherical2cartesian",
    "Your notes": ""
   }
  },
  {
   "id": "C010",
   "source": "fn:fatiando/fatiando:fatiando/utils.py#L322:dircos",
   "target": "fn:nu-radio/radiotools:radiotools/helper.py#L419:get_magnetic_field_vector_from_inc",
   "repository_a": "fatiando/fatiando",
   "repository_b": "nu-radio/radiotools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C010"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C010",
    "Kind": "Same quantity, different convention",
    "Repo A": "fatiando/fatiando",
    "Function A": "dircos",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "nu-radio/radiotools",
    "Function B": "get_magnetic_field_vector_from_inc",
    "Shelf B": "Sky, weather, satellites and unobservable phenomena",
    "What they share": "The direction of the Earth's magnetic field, from its inclination and declination.",
    "Plug together as-is?": "No. One takes degrees and answers north, east, down; the other takes radians and answers east, north, up.",
    "What was checked": "For inclination 67 and declination 2 they give [0.3905, 0.0136, 0.9205] and [0.0136, 0.3905, 0.9205]: the same numbers, with north and east swapped and the last one meaning down in one and up in the other.",
    "Why it matters": "Geophysicists hunting magnetised rock and physicists catching cosmic rays both need to know which way the Earth's field points, and each wrote it in their own frame.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "fatiando/utils.py line 322, blender/berries/b1825_dircos",
    "Source B": "radiotools/helper.py line 419, blender/berries/b2885_get_magnetic_field_vector_from_inc",
    "Your notes": ""
   }
  },
  {
   "id": "C011",
   "source": "fn:nforrester/NexPlane:nexstar.py#L52:b24_to_rad",
   "target": "fn:MGross21/armctl:armctl/utils/units.py#L27:rad2deg",
   "repository_a": "nforrester/NexPlane",
   "repository_b": "MGross21/armctl",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C011"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C011",
    "Kind": "Feeds directly",
    "Repo A": "nforrester/NexPlane",
    "Function A": "b24_to_rad",
    "Shelf A": "Satellites and orbital systems",
    "Repo B": "MGross21/armctl",
    "Function B": "rad2deg",
    "Shelf B": "Robots and tactile mechanisms",
    "What they share": "An angle in radians.",
    "Plug together as-is?": "Yes.",
    "What was checked": "Half a turn in the telescope mount's 24-bit code goes through both and comes out as 180.0 degrees.",
    "Why it matters": "A telescope mount's raw angle is made readable by a function from a robot-arm library.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "nexstar.py line 52, blender/berries/b2818_b24_to_rad",
    "Source B": "armctl/utils/units.py line 27, blender/berries/b0460_rad2deg",
    "Your notes": ""
   }
  },
  {
   "id": "C012",
   "source": "fn:NCAR/music-box-interactive:src/components/Plots/temperatureUnits.js#L7:toKelvin",
   "target": "fn:TerjeRu/orrery:ui/src/data-panel.js#L38:fmtTemp",
   "repository_a": "NCAR/music-box-interactive",
   "repository_b": "TerjeRu/orrery",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C012"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C012",
    "Kind": "Feeds directly",
    "Repo A": "NCAR/music-box-interactive",
    "Function A": "toKelvin",
    "Shelf A": "Mechanical music boxes and organs",
    "Repo B": "TerjeRu/orrery",
    "Function B": "fmtTemp",
    "Shelf B": "Astronomical clocks and orreries",
    "What they share": "A temperature in kelvin.",
    "Plug together as-is?": "Yes.",
    "What was checked": "25 Celsius goes through both and comes out as the text 298 K.",
    "Why it matters": "An atmospheric chemistry tool and an orrery agree on the unit, so one can label the other's numbers.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "src/components/Plots/temperatureUnits.js line 7, blender/berries/b4334_toKelvin",
    "Source B": "ui/src/data-panel.js line 38, blender/berries/b4522_fmtTemp",
    "Your notes": ""
   }
  },
  {
   "id": "C013",
   "source": "fn:NCAR/music-box-interactive:src/components/Plots/temperatureUnits.js#L7:toKelvin",
   "target": "fn:agilescientific/bruges:bruges/rockphysics/fluids.py#L19:rho_water",
   "repository_a": "NCAR/music-box-interactive",
   "repository_b": "agilescientific/bruges",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C013"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C013",
    "Kind": "Same quantity, different convention",
    "Repo A": "NCAR/music-box-interactive",
    "Function A": "toKelvin",
    "Shelf A": "Mechanical music boxes and organs",
    "Repo B": "agilescientific/bruges",
    "Function B": "rho_water",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "A temperature.",
    "Plug together as-is?": "No. The first answers in kelvin, the second expects Celsius.",
    "What was checked": "Water at 25 Celsius has density 996.01; given 298.15 by mistake it answers 729.28 with no warning.",
    "Why it matters": "Air chemistry and rock physics both start from temperature, and the name alone does not say which scale.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "src/components/Plots/temperatureUnits.js line 7, blender/berries/b4334_toKelvin",
    "Source B": "bruges/rockphysics/fluids.py line 19, blender/berries/b0845_rho_water",
    "Your notes": ""
   }
  },
  {
   "id": "C014",
   "source": "fn:NCAR/music-box-interactive:src/components/Plots/temperatureUnits.js#L7:toKelvin",
   "target": "fn:cepdnaclk/e19-3yp-beehive-monitoring-system:code/backend/src/bridge/simulate.js#L141:saturationVapourPressure",
   "repository_a": "NCAR/music-box-interactive",
   "repository_b": "cepdnaclk/e19-3yp-beehive-monitoring-system",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C014"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C014",
    "Kind": "Same quantity, different convention",
    "Repo A": "NCAR/music-box-interactive",
    "Function A": "toKelvin",
    "Shelf A": "Mechanical music boxes and organs",
    "Repo B": "cepdnaclk/e19-3yp-beehive-monitoring-system",
    "Function B": "saturationVapourPressure",
    "Shelf B": "Beehives and unusual agriculture",
    "What they share": "A temperature.",
    "Plug together as-is?": "No. The first answers in kelvin, the second expects Celsius.",
    "What was checked": "At 25 Celsius the answer is 31.67; given 298.15 by mistake it is 102402.36.",
    "Why it matters": "The humidity inside a beehive and the chemistry of the atmosphere rest on the same water-vapour physics.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "src/components/Plots/temperatureUnits.js line 7, blender/berries/b4334_toKelvin",
    "Source B": "code/backend/src/bridge/simulate.js line 141, blender/berries/b4864_saturationVapourPressure",
    "Your notes": ""
   }
  },
  {
   "id": "C015",
   "source": "fn:alexteachey/MoonPy:mp_tools.py#L126:inc_from_impact",
   "target": "fn:fatiando/fatiando:fatiando/utils.py#L322:dircos",
   "repository_a": "alexteachey/MoonPy",
   "repository_b": "fatiando/fatiando",
   "kind": "Same word, different quantity",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "read",
    "date": "2026-11-28",
    "record": "C015"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C015",
    "Kind": "Same word, different quantity",
    "Repo A": "alexteachey/MoonPy",
    "Function A": "inc_from_impact",
    "Shelf A": "Astronomical observation tools",
    "Repo B": "fatiando/fatiando",
    "Function B": "dircos",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The word inclination.",
    "Plug together as-is?": "No. It would run and mean nothing.",
    "What was checked": "Read only: the first is the tilt of a planet's orbit as seen from Earth, the second the dip of the Earth's magnetic field below the horizon.",
    "Why it matters": "A false friend. The blender joined them by name; they are different things.",
    "Found by": "Blender link by name",
    "Checked": "Read 2026-11-28, not run",
    "Source A": "mp_tools.py line 126, blender/berries/b1028_inc_from_impact",
    "Source B": "fatiando/utils.py line 322, blender/berries/b1825_dircos",
    "Your notes": ""
   }
  },
  {
   "id": "C016",
   "source": "fn:alexteachey/MoonPy:mp_tools.py#L126:inc_from_impact",
   "target": "fn:spacetelescope/jwst_coronagraph_visibility:jwst_coronagraph_visibility/skyvec2ins.py#L141:ei2lb",
   "repository_a": "alexteachey/MoonPy",
   "repository_b": "spacetelescope/jwst_coronagraph_visibility",
   "kind": "Same word, different quantity",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "read",
    "date": "2026-11-28",
    "record": "C016"
   },
   "plug": "no",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C016",
    "Kind": "Same word, different quantity",
    "Repo A": "alexteachey/MoonPy",
    "Function A": "inc_from_impact",
    "Shelf A": "Astronomical observation tools",
    "Repo B": "spacetelescope/jwst_coronagraph_visibility",
    "Function B": "ei2lb",
    "Shelf B": "Astronomical observation tools",
    "What they share": "The word inclination.",
    "Plug together as-is?": "No. It would run and mean nothing.",
    "What was checked": "Read only: the first is the tilt of a planet's orbit, the second an angle measured round from the plane of the solar system when mapping zodiacal light.",
    "Why it matters": "A false friend, and a third meaning of the same word.",
    "Found by": "Blender link by name",
    "Checked": "Read 2026-11-28, not run",
    "Source A": "mp_tools.py line 126, blender/berries/b1028_inc_from_impact",
    "Source B": "jwst_coronagraph_visibility/skyvec2ins.py line 141, blender/berries/b3613_ei2lb",
    "Your notes": ""
   }
  },
  {
   "id": "C017",
   "source": "fn:davofis/computational_seismology:Aki_Rich_sol/double_coupled.ipynb:cart2sph",
   "target": "fn:nu-radio/radiotools:radiotools/helper.py#L241:cartesian_to_spherical",
   "repository_a": "davofis/computational_seismology",
   "repository_b": "nu-radio/radiotools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C017"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C017",
    "Kind": "Same quantity, different convention",
    "Repo A": "davofis/computational_seismology",
    "Function A": "cart2sph",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "nu-radio/radiotools",
    "Function B": "cartesian_to_spherical",
    "Shelf B": "Sky, weather, satellites and unobservable phenomena",
    "What they share": "A point in x, y, z turned into angles.",
    "Plug together as-is?": "No. They list their answers in a different order, and they disagree for points with negative x.",
    "What was checked": "For (-1, 1, 1) the horizontal angle is -0.7854 in the first and 2.3562 in the second. The other angle, 0.9553, agrees.",
    "Why it matters": "A real disagreement between two versions of one conversion: the first cannot tell opposite directions apart.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "Aki_Rich_sol/double_coupled.ipynb (notebook), blender/berries/b1593_cart2sph",
    "Source B": "radiotools/helper.py line 241, blender/berries/b2876_cartesian_to_spherical",
    "Your notes": ""
   }
  },
  {
   "id": "C018",
   "source": "fn:xaviermouy/ecosound:ecosound/localization/archive/initial_tes.py#L185:cartesian2spherical",
   "target": "fn:nu-radio/radiotools:radiotools/helper.py#L241:cartesian_to_spherical",
   "repository_a": "xaviermouy/ecosound",
   "repository_b": "nu-radio/radiotools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C018"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C018",
    "Kind": "Same quantity, different convention",
    "Repo A": "xaviermouy/ecosound",
    "Function A": "cartesian2spherical",
    "Shelf A": "Animal acoustics",
    "Repo B": "nu-radio/radiotools",
    "Function B": "cartesian_to_spherical",
    "Shelf B": "Sky, weather, satellites and unobservable phenomena",
    "What they share": "The direction to a source, from its x, y, z position.",
    "Plug together as-is?": "No. The first gives one angle in degrees and the other in radians; the second gives both in radians.",
    "What was checked": "For (-1, 1, 1) the first gives 135.0 and 0.9553, the second 0.9553 and 2.3562, which are the same two angles.",
    "Why it matters": "Finding a calling animal with underwater microphones and finding a cosmic ray with antennas are the same geometry.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "ecosound/localization/archive/initial_tes.py line 185, blender/berries/b3970_cartesian2spherical",
    "Source B": "radiotools/helper.py line 241, blender/berries/b2876_cartesian_to_spherical",
    "Your notes": ""
   }
  },
  {
   "id": "C019",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
   "target": "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "paudetseis/RfPy",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C019"
   },
   "plug": "interchangeable",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C019",
    "Kind": "Same calculation",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "haversine",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "paudetseis/RfPy",
    "Function B": "haversine",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The distance in kilometres between two places on Earth.",
    "Plug together as-is?": "They are the same calculation.",
    "What was checked": "London to Paris: both give 342.53 km.",
    "Why it matters": "Two seismology projects, written apart, agree to the metre.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1090_haversine",
    "Source B": "rfpy/ccp.py line 1069, blender/berries/b3052_haversine",
    "Your notes": ""
   }
  },
  {
   "id": "C020",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
   "target": "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "rsamer/lightning-radar",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C020"
   },
   "plug": "interchangeable",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C020",
    "Kind": "Same calculation",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "haversine",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "rsamer/lightning-radar",
    "Function B": "haversine",
    "Shelf B": "Physics and space without tidy answers",
    "What they share": "The distance in kilometres between two places on Earth.",
    "Plug together as-is?": "They are the same calculation.",
    "What was checked": "London to Paris: both give 342.53 km.",
    "Why it matters": "Distance to an earthquake and distance to a lightning strike are worked out identically.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1090_haversine",
    "Source B": "backend/app/core/utils.py line 8, blender/berries/b3559_haversine",
    "Your notes": ""
   }
  },
  {
   "id": "C021",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
   "target": "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "strangeloopcanon/paleontology_analytics",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C021"
   },
   "plug": "interchangeable",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C021",
    "Kind": "Same calculation",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "haversine",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "strangeloopcanon/paleontology_analytics",
    "Function B": "haversine_km",
    "Shelf B": "Fossil measurements and paleontology",
    "What they share": "The distance in kilometres between two places on Earth.",
    "Plug together as-is?": "They are the same calculation.",
    "What was checked": "London to Paris: 342.53 km and 342.531 km.",
    "Why it matters": "Distance between earthquakes and distance between fossil sites are worked out identically.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1090_haversine",
    "Source B": "thesis/_lib/__init__.py line 124, blender/berries/b3685_haversine_km",
    "Your notes": ""
   }
  },
  {
   "id": "C022",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
   "target": "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "brodeau/gonzag",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C022"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C022",
    "Kind": "Same quantity, different convention",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "haversine",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "brodeau/gonzag",
    "Function B": "Haversine",
    "Shelf B": "Satellites and orbital systems",
    "What they share": "The distance in kilometres between two places on Earth.",
    "Plug together as-is?": "Yes, but the answers differ slightly.",
    "What was checked": "London to Paris: 342.53 km against 341.939 km, 0.17 per cent shorter.",
    "Why it matters": "The two disagree on the size of the answer by a steady fraction, which a different figure for the Earth's radius would explain (not confirmed by reading).",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1090_haversine",
    "Source B": "gonzag/utils.py line 296, blender/berries/b1206_Haversine",
    "Your notes": ""
   }
  },
  {
   "id": "C023",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
   "target": "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "seisman/HinetPy",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C023"
   },
   "plug": "no",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C023",
    "Kind": "Same quantity, different convention",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "haversine",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "seisman/HinetPy",
    "Function B": "haversine",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The distance between two places on Earth.",
    "Plug together as-is?": "No. The first answers in kilometres, the second in degrees of arc.",
    "What was checked": "London to Paris: 342.53 against 3.08.",
    "Why it matters": "Same name, same inputs, different unit out: nothing in the name says so.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1090_haversine",
    "Source B": "HinetPy/utils.py line 103, blender/berries/b3585_haversine",
    "Your notes": ""
   }
  },
  {
   "id": "C024",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
   "target": "fn:lmizrahi/etas:etas/inversion.py#L320:haversine",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "lmizrahi/etas",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C024"
   },
   "plug": "no",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C024",
    "Kind": "Same quantity, different convention",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "haversine",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "lmizrahi/etas",
    "Function B": "haversine",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The distance between two places on Earth.",
    "Plug together as-is?": "No. The second wants radians, and both latitudes before both longitudes.",
    "What was checked": "London to Paris given the first one's way round comes out as 12572.749.",
    "Why it matters": "Same name, different order and unit of inputs.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1090_haversine",
    "Source B": "etas/inversion.py line 320, blender/berries/b2583_haversine",
    "Your notes": ""
   }
  },
  {
   "id": "C025",
   "source": "fn:pysmo/pysmo:src/pysmo/lib/converters.py#L32:to_longitude",
   "target": "fn:muhammadfahas/lautscan:web/_worker.js#L574:computeGlobalSst",
   "repository_a": "pysmo/pysmo",
   "repository_b": "muhammadfahas/lautscan",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "read",
    "date": "2026-11-28",
    "record": "C025"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C025",
    "Kind": "Feeds directly",
    "Repo A": "pysmo/pysmo",
    "Function A": "to_longitude",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "muhammadfahas/lautscan",
    "Function B": "computeGlobalSst",
    "Shelf B": "Ocean currents and fluid dynamics",
    "What they share": "A longitude in degrees.",
    "Plug together as-is?": "Yes.",
    "What was checked": "Read only: the first tidies a longitude into the range -180 to 180, the second takes latitude and longitude in degrees and estimates sea-surface temperature there.",
    "Why it matters": "One of many functions across the catalogue that all speak latitude and longitude in degrees: a place on Earth is the widest common language found so far.",
    "Found by": "Blender link by name",
    "Checked": "Read 2026-11-28, not run",
    "Source A": "src/pysmo/lib/converters.py line 32, blender/berries/b3473_to_longitude",
    "Source B": "web/_worker.js line 574, blender/berries/b5440_computeGlobalSst",
    "Your notes": ""
   }
  },
  {
   "id": "C026",
   "source": "fn:pysmo/pysmo:src/pysmo/lib/converters.py#L32:to_longitude",
   "target": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L126:geomagnetic_latitude",
   "repository_a": "pysmo/pysmo",
   "repository_b": "mbeher2200/DarkHours",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "read",
    "date": "2026-11-28",
    "record": "C026"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C026",
    "Kind": "Feeds directly",
    "Repo A": "pysmo/pysmo",
    "Function A": "to_longitude",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "mbeher2200/DarkHours",
    "Function B": "geomagnetic_latitude",
    "Shelf B": "Light pollution and night maps",
    "What they share": "A longitude in degrees.",
    "Plug together as-is?": "Yes.",
    "What was checked": "Read only: the second takes latitude and longitude in degrees and gives the latitude relative to the magnetic pole, which decides whether aurora can be seen.",
    "Why it matters": "A seismology coordinate goes straight into an aurora forecast.",
    "Found by": "Blender link by name",
    "Checked": "Read 2026-11-28, not run",
    "Source A": "src/pysmo/lib/converters.py line 32, blender/berries/b3473_to_longitude",
    "Source B": "darkhours/aurora.py line 126, blender/berries/b2666_geomagnetic_latitude",
    "Your notes": ""
   }
  },
  {
   "id": "C027",
   "source": "fn:MZaFaRM/TheLifeOfPy:src/helper.py#L207:hex_to_rgb",
   "target": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L54:hexToRgb",
   "repository_a": "MZaFaRM/TheLifeOfPy",
   "repository_b": "rabbit-ear/rabbit-ear",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C027"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C027",
    "Kind": "Same calculation",
    "Repo A": "MZaFaRM/TheLifeOfPy",
    "Function A": "hex_to_rgb",
    "Shelf A": "Artificial life",
    "Repo B": "rabbit-ear/rabbit-ear",
    "Function B": "hexToRgb",
    "Shelf B": "Origami, folds and paper",
    "What they share": "A colour written as #rrggbb, turned into red, green and blue from 0 to 255.",
    "Plug together as-is?": "Yes for six-digit colours. They disagree on the three-digit short form.",
    "What was checked": "#706167 gives [112, 97, 103] in both. #abc gives [171, 192, 0] in the first and [170, 187, 204] in the second, which is what a web browser shows.",
    "Why it matters": "An artificial-life toy and an origami library read colours the same way, until the short form, where the first does not follow the web's rule.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "src/helper.py line 207, blender/berries/b0473_hex_to_rgb",
    "Source B": "src/svg/colors/convert.js line 54, blender/berries/b5818_hexToRgb",
    "Your notes": ""
   }
  },
  {
   "id": "C028",
   "source": "fn:jojin1709/motion-canvas-studio-:app.js#L440:hexToRgb",
   "target": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L54:hexToRgb",
   "repository_a": "jojin1709/motion-canvas-studio-",
   "repository_b": "rabbit-ear/rabbit-ear",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C028"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C028",
    "Kind": "Same quantity, different convention",
    "Repo A": "jojin1709/motion-canvas-studio-",
    "Function A": "hexToRgb",
    "Shelf A": "Generative typography and glyphs",
    "Repo B": "rabbit-ear/rabbit-ear",
    "Function B": "hexToRgb",
    "Shelf B": "Origami, folds and paper",
    "What they share": "A colour written as #rrggbb, turned into red, green and blue.",
    "Plug together as-is?": "No. The first answers in fractions from 0 to 1, the second in whole numbers from 0 to 255.",
    "What was checked": "#706167 gives [0.4392, 0.3804, 0.4039] in the first and [112, 97, 103] in the second.",
    "Why it matters": "Same name, same input, two scales for the answer.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "app.js line 440, blender/berries/b5233_hexToRgb",
    "Source B": "src/svg/colors/convert.js line 54, blender/berries/b5818_hexToRgb",
    "Your notes": ""
   }
  },
  {
   "id": "C029",
   "source": "fn:xizhonghua/origami:src/js/extension.js#L244:r2h",
   "target": "fn:lemmingapex/N-bodyGravitySimulation:planets.js#L510:rgbToHex",
   "repository_a": "xizhonghua/origami",
   "repository_b": "lemmingapex/N-bodyGravitySimulation",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C029"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C029",
    "Kind": "Same calculation",
    "Repo A": "xizhonghua/origami",
    "Function A": "r2h",
    "Shelf A": "Origami, folds and paper",
    "Repo B": "lemmingapex/N-bodyGravitySimulation",
    "Function B": "rgbToHex",
    "Shelf B": "Physics and space without tidy answers",
    "What they share": "Red, green and blue from 0 to 255, written as a colour like #ff8800.",
    "Plug together as-is?": "Yes. The first takes one list, the second three separate numbers.",
    "What was checked": "255, 136, 0 gives #ff8800 in both.",
    "Why it matters": "An origami program and a gravity simulation name their colours identically.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "src/js/extension.js line 244, blender/berries/b6151_r2h",
    "Source B": "planets.js line 510, blender/berries/b5255_rgbToHex",
    "Your notes": ""
   }
  },
  {
   "id": "C030",
   "source": "fn:xizhonghua/origami:src/js/extension.js#L244:r2h",
   "target": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L73:rgbToHex",
   "repository_a": "xizhonghua/origami",
   "repository_b": "rabbit-ear/rabbit-ear",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C030"
   },
   "plug": "yes",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C030",
    "Kind": "Same calculation",
    "Repo A": "xizhonghua/origami",
    "Function A": "r2h",
    "Shelf A": "Origami, folds and paper",
    "Repo B": "rabbit-ear/rabbit-ear",
    "Function B": "rgbToHex",
    "Shelf B": "Origami, folds and paper",
    "What they share": "Red, green and blue from 0 to 255, written as a colour like #ff8800.",
    "Plug together as-is?": "Yes. The first takes one list, the second three separate numbers.",
    "What was checked": "255, 136, 0 gives #ff8800 in both.",
    "Why it matters": "Two origami programs by different authors, the same few lines.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "src/js/extension.js line 244, blender/berries/b6151_r2h",
    "Source B": "src/svg/colors/convert.js line 73, blender/berries/b5819_rgbToHex",
    "Your notes": ""
   }
  },
  {
   "id": "C031",
   "source": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L54:hexToRgb",
   "target": "fn:xizhonghua/origami:src/js/extension.js#L244:r2h",
   "repository_a": "rabbit-ear/rabbit-ear",
   "repository_b": "xizhonghua/origami",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C031"
   },
   "plug": "yes",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C031",
    "Kind": "Inverse pair",
    "Repo A": "rabbit-ear/rabbit-ear",
    "Function A": "hexToRgb",
    "Shelf A": "Origami, folds and paper",
    "Repo B": "xizhonghua/origami",
    "Function B": "r2h",
    "Shelf B": "Origami, folds and paper",
    "What they share": "A colour as #rrggbb text, or as three numbers.",
    "Plug together as-is?": "Yes.",
    "What was checked": "#706167 becomes [112, 97, 103] and comes back as #706167.",
    "Why it matters": "One origami library reads what the other writes.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "src/svg/colors/convert.js line 54, blender/berries/b5818_hexToRgb",
    "Source B": "src/js/extension.js line 244, blender/berries/b6151_r2h",
    "Your notes": ""
   }
  },
  {
   "id": "C032",
   "source": "fn:lemmingapex/N-bodyGravitySimulation:planets.js#L510:rgbToHex",
   "target": "fn:MZaFaRM/TheLifeOfPy:src/helper.py#L207:hex_to_rgb",
   "repository_a": "lemmingapex/N-bodyGravitySimulation",
   "repository_b": "MZaFaRM/TheLifeOfPy",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C032"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C032",
    "Kind": "Inverse pair",
    "Repo A": "lemmingapex/N-bodyGravitySimulation",
    "Function A": "rgbToHex",
    "Shelf A": "Physics and space without tidy answers",
    "Repo B": "MZaFaRM/TheLifeOfPy",
    "Function B": "hex_to_rgb",
    "Shelf B": "Artificial life",
    "What they share": "A colour as #rrggbb text, or as three numbers.",
    "Plug together as-is?": "Yes.",
    "What was checked": "18, 52, 86 becomes #123456 and comes back as [18, 52, 86].",
    "Why it matters": "A gravity simulation writes colours that an artificial-life toy reads back exactly, across JavaScript and Python.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "planets.js line 510, blender/berries/b5255_rgbToHex",
    "Source B": "src/helper.py line 207, blender/berries/b0473_hex_to_rgb",
    "Your notes": ""
   }
  },
  {
   "id": "C033",
   "source": "fn:rewonc/pastalog:src/lib.js#L66:stringToColor",
   "target": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L54:hexToRgb",
   "repository_a": "rewonc/pastalog",
   "repository_b": "rabbit-ear/rabbit-ear",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C033"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C033",
    "Kind": "Feeds directly",
    "Repo A": "rewonc/pastalog",
    "Function A": "stringToColor",
    "Shelf A": "Graphs and networks",
    "Repo B": "rabbit-ear/rabbit-ear",
    "Function B": "hexToRgb",
    "Shelf B": "Origami, folds and paper",
    "What they share": "A colour written as #rrggbb.",
    "Plug together as-is?": "Yes.",
    "What was checked": "The word moth becomes #333b96, then [51, 59, 150].",
    "Why it matters": "A tool for watching machine-learning runs gives every name its own colour, and an origami library can read it.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "src/lib.js line 66, blender/berries/b5869_stringToColor",
    "Source B": "src/svg/colors/convert.js line 54, blender/berries/b5818_hexToRgb",
    "Your notes": ""
   }
  },
  {
   "id": "C034",
   "source": "fn:rewonc/pastalog:src/lib.js#L66:stringToColor",
   "target": "fn:Chienlin1014/Orrery:app.js#L108:withOpacity",
   "repository_a": "rewonc/pastalog",
   "repository_b": "Chienlin1014/Orrery",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C034"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C034",
    "Kind": "Feeds directly",
    "Repo A": "rewonc/pastalog",
    "Function A": "stringToColor",
    "Shelf A": "Graphs and networks",
    "Repo B": "Chienlin1014/Orrery",
    "Function B": "withOpacity",
    "Shelf B": "Astronomical clocks and orreries",
    "What they share": "A colour written as #rrggbb.",
    "Plug together as-is?": "Yes.",
    "What was checked": "The word moth becomes #333b96, then rgba(51,59,150,0.5).",
    "Why it matters": "The same name-to-colour trick, made see-through by an orrery.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "src/lib.js line 66, blender/berries/b5869_stringToColor",
    "Source B": "app.js line 108, blender/berries/b4160_withOpacity",
    "Your notes": ""
   }
  },
  {
   "id": "C035",
   "source": "fn:movsim/traffic-simulation-de:js/colormanip.js#L22:hslToRgb",
   "target": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L22:hslToRgb",
   "repository_a": "movsim/traffic-simulation-de",
   "repository_b": "rabbit-ear/rabbit-ear",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C035"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C035",
    "Kind": "Same quantity, different convention",
    "Repo A": "movsim/traffic-simulation-de",
    "Function A": "hslToRgb",
    "Shelf A": "Public transport and city motion",
    "Repo B": "rabbit-ear/rabbit-ear",
    "Function B": "hslToRgb",
    "Shelf B": "Origami, folds and paper",
    "What they share": "A colour given as hue, saturation and lightness, turned into red, green and blue.",
    "Plug together as-is?": "No. The first takes all three as fractions from 0 to 1; the second takes hue in degrees and the others in per cent. Even allowing for that they disagree away from red.",
    "What was checked": "Red agrees, [255, 0, 0]. Green is [128, 255, 0] in the first and [0, 255, 0] in the second. Blue is [0, 0, 204] against [0, 0, 255].",
    "Why it matters": "The traffic simulator uses its own recipe on purpose (its code calls it myVersion), so one name gives visibly different colours.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "js/colormanip.js line 22, blender/berries/b5395_hslToRgb",
    "Source B": "src/svg/colors/convert.js line 22, blender/berries/b5816_hslToRgb",
    "Your notes": ""
   }
  },
  {
   "id": "C036",
   "source": "fn:movsim/traffic-simulation-de:js/colormanip.js#L22:hslToRgb",
   "target": "fn:xizhonghua/origami:src/js/extension.js#L244:r2h",
   "repository_a": "movsim/traffic-simulation-de",
   "repository_b": "xizhonghua/origami",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C036"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C036",
    "Kind": "Feeds directly",
    "Repo A": "movsim/traffic-simulation-de",
    "Function A": "hslToRgb",
    "Shelf A": "Public transport and city motion",
    "Repo B": "xizhonghua/origami",
    "Function B": "r2h",
    "Shelf B": "Origami, folds and paper",
    "What they share": "Red, green and blue from 0 to 255.",
    "Plug together as-is?": "Yes.",
    "What was checked": "Pure red comes out as [255, 0, 0], then #ff0000.",
    "Why it matters": "A traffic simulator's car colours, named by an origami program.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "js/colormanip.js line 22, blender/berries/b5395_hslToRgb",
    "Source B": "src/js/extension.js line 244, blender/berries/b6151_r2h",
    "Your notes": ""
   }
  },
  {
   "id": "C037",
   "source": "fn:nu-radio/radiotools:radiotools/plthelpers.py#L589:get_color",
   "target": "fn:MZaFaRM/TheLifeOfPy:src/helper.py#L207:hex_to_rgb",
   "repository_a": "nu-radio/radiotools",
   "repository_b": "MZaFaRM/TheLifeOfPy",
   "kind": "Same word, different quantity",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C037"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C037",
    "Kind": "Same word, different quantity",
    "Repo A": "nu-radio/radiotools",
    "Function A": "get_color",
    "Shelf A": "Sky, weather, satellites and unobservable phenomena",
    "Repo B": "MZaFaRM/TheLifeOfPy",
    "Function B": "hex_to_rgb",
    "Shelf B": "Artificial life",
    "What they share": "A colour given as a short piece of text.",
    "Plug together as-is?": "No. It runs and gives the wrong colour.",
    "What was checked": "The first returns C0, a plotting library's name for its first default colour. The second reads C0 as a hexadecimal number and answers [192, 0, 0], a dark red.",
    "Why it matters": "A false friend: a colour's name mistaken for a colour's number.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "radiotools/plthelpers.py line 589, blender/berries/b2909_get_color",
    "Source B": "src/helper.py line 207, blender/berries/b0473_hex_to_rgb",
    "Your notes": ""
   }
  },
  {
   "id": "C038",
   "source": "fn:muhammadfahas/lautscan:web/_worker.js#L653:sstToRgba",
   "target": "fn:ericmjl/nxviz:nxviz/backends/plotly_backend.py#L23:rgba_to_plotly_str",
   "repository_a": "muhammadfahas/lautscan",
   "repository_b": "ericmjl/nxviz",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C038"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C038",
    "Kind": "Same quantity, different convention",
    "Repo A": "muhammadfahas/lautscan",
    "Function A": "sstToRgba",
    "Shelf A": "Ocean currents and fluid dynamics",
    "Repo B": "ericmjl/nxviz",
    "Function B": "rgba_to_plotly_str",
    "Shelf B": "Graphs and networks",
    "What they share": "A colour with transparency, as four numbers.",
    "Plug together as-is?": "No. The first gives transparency from 0 to 255; the second passes it straight into a format that expects 0 to 1.",
    "What was checked": "A sea temperature of 20 becomes [184, 49, 135, 174], then the text rgba(184,49,135,174).",
    "Why it matters": "The colour carries over correctly and only the transparency scale differs, with no complaint from either.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "web/_worker.js line 653, blender/berries/b5443_sstToRgba",
    "Source B": "nxviz/backends/plotly_backend.py line 23, blender/berries/b1712_rgba_to_plotly_str",
    "Your notes": ""
   }
  },
  {
   "id": "C039",
   "source": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L67:format_ra",
   "target": "fn:ovro-lwa/astrowidget:js/inline_widget.js#L1173:fmtRA",
   "repository_a": "tjyank/orrery-tui",
   "repository_b": "ovro-lwa/astrowidget",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C039"
   },
   "plug": "interchangeable",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C039",
    "Kind": "Same calculation",
    "Repo A": "tjyank/orrery-tui",
    "Function A": "format_ra",
    "Shelf A": "Astronomical clocks and orreries",
    "Repo B": "ovro-lwa/astrowidget",
    "Function B": "fmtRA",
    "Shelf B": "Astronomical observation tools",
    "What they share": "A sky position's right ascension in degrees, written as hours, minutes and seconds.",
    "Plug together as-is?": "They are the same calculation, at different precision.",
    "What was checked": "For the Crab Nebula at 83.633 degrees: 05h34m32s and 5h34m31.9s.",
    "Why it matters": "A terminal orrery and a radio telescope's viewer label the sky the same way.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "orrery/stellar/coords.py line 67, blender/berries/b3794_format_ra",
    "Source B": "js/inline_widget.js line 1173, blender/berries/b5584_fmtRA",
    "Your notes": ""
   }
  },
  {
   "id": "C040",
   "source": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L74:format_dec",
   "target": "fn:ovro-lwa/astrowidget:js/inline_widget.js#L1177:fmtDec",
   "repository_a": "tjyank/orrery-tui",
   "repository_b": "ovro-lwa/astrowidget",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C040"
   },
   "plug": "interchangeable",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C040",
    "Kind": "Same calculation",
    "Repo A": "tjyank/orrery-tui",
    "Function A": "format_dec",
    "Shelf A": "Astronomical clocks and orreries",
    "Repo B": "ovro-lwa/astrowidget",
    "Function B": "fmtDec",
    "Shelf B": "Astronomical observation tools",
    "What they share": "A sky position's declination in degrees, written as degrees and minutes.",
    "Plug together as-is?": "They are the same calculation; the second also gives seconds.",
    "What was checked": "For the Crab Nebula at 22.0145 degrees: +22 degrees 00 minutes, and +22 degrees 00 minutes 52.2 seconds.",
    "Why it matters": "A terminal orrery and a radio telescope's viewer label the sky the same way.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "orrery/stellar/coords.py line 74, blender/berries/b3795_format_dec",
    "Source B": "js/inline_widget.js line 1177, blender/berries/b5585_fmtDec",
    "Your notes": ""
   }
  },
  {
   "id": "C041",
   "source": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L33:equatorial_xyz",
   "target": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L98:spherical_to_cartesian",
   "repository_a": "tjyank/orrery-tui",
   "repository_b": "mnky9800n/Python-course-materials-for-seismology-students",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C041"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C041",
    "Kind": "Same calculation",
    "Repo A": "tjyank/orrery-tui",
    "Function A": "equatorial_xyz",
    "Shelf A": "Astronomical clocks and orreries",
    "Repo B": "mnky9800n/Python-course-materials-for-seismology-students",
    "Function B": "spherical_to_cartesian",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "Two angles in degrees and a distance turned into x, y, z.",
    "Plug together as-is?": "Yes, except that the second takes depth below the Earth's surface where the first takes distance from the centre.",
    "What was checked": "Both give [3901.32, 341.32, 5012.54] for the same point.",
    "Why it matters": "Placing a star in the sky and placing an earthquake inside the Earth are one formula.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "orrery/stellar/coords.py line 33, blender/berries/b3791_equatorial_xyz",
    "Source B": "utilities/distance.py line 98, blender/berries/b2778_spherical_to_cartesian",
    "Your notes": ""
   }
  },
  {
   "id": "C042",
   "source": "fn:MGross21/armctl:armctl/utils/units.py#L27:rad2deg",
   "target": "fn:ericmjl/nxviz:nxviz/polcart.py#L52:to_degrees",
   "repository_a": "MGross21/armctl",
   "repository_b": "ericmjl/nxviz",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C042"
   },
   "plug": "interchangeable",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C042",
    "Kind": "Same calculation",
    "Repo A": "MGross21/armctl",
    "Function A": "rad2deg",
    "Shelf A": "Robots and tactile mechanisms",
    "Repo B": "ericmjl/nxviz",
    "Function B": "to_degrees",
    "Shelf B": "Graphs and networks",
    "What they share": "An angle in radians turned into degrees.",
    "Plug together as-is?": "They are the same calculation.",
    "What was checked": "One radian gives 57.29578 in both, and in seispy's rad2deg as well.",
    "Why it matters": "Plumbing, written again by a robot-arm library, a graph-drawing library and a seismology package.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "armctl/utils/units.py line 27, blender/berries/b0460_rad2deg",
    "Source B": "nxviz/polcart.py line 52, blender/berries/b1709_to_degrees",
    "Your notes": ""
   }
  },
  {
   "id": "C043",
   "source": "fn:ericmjl/nxviz:nxviz/polcart.py#L52:to_degrees",
   "target": "fn:PlotterClub/penplotPlayground:src/stackExecutor.js#L1:degToRad",
   "repository_a": "ericmjl/nxviz",
   "repository_b": "PlotterClub/penplotPlayground",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C043"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C043",
    "Kind": "Inverse pair",
    "Repo A": "ericmjl/nxviz",
    "Function A": "to_degrees",
    "Shelf A": "Graphs and networks",
    "Repo B": "PlotterClub/penplotPlayground",
    "Function B": "degToRad",
    "Shelf B": "Plotters & drawing machines",
    "What they share": "An angle, in radians or in degrees.",
    "Plug together as-is?": "Yes.",
    "What was checked": "1.2345 radians goes to degrees and comes back as 1.2345.",
    "Why it matters": "A Python graph library and a JavaScript pen-plotter sketch undo each other.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "nxviz/polcart.py line 52, blender/berries/b1709_to_degrees",
    "Source B": "src/stackExecutor.js line 1, blender/berries/b4477_degToRad",
    "Your notes": ""
   }
  },
  {
   "id": "C044",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
   "target": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "muhammadfahas/lautscan",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C044"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C044",
    "Kind": "Feeds directly",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "calculate_azimuth",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "muhammadfahas/lautscan",
    "Function B": "degreesToCompass",
    "Shelf B": "Ocean currents and fluid dynamics",
    "What they share": "A compass bearing in degrees.",
    "Plug together as-is?": "Yes.",
    "What was checked": "Tehran to Tabriz, 301.99 degrees, comes out as WNW.",
    "Why it matters": "An ocean app can put an earthquake bearing into words.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1089_calculate_azimuth",
    "Source B": "web/_worker.js line 29, blender/berries/b5434_degreesToCompass",
    "Your notes": ""
   }
  },
  {
   "id": "C045",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
   "target": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "mtomasini/PytheasSimulator",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C045"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C045",
    "Kind": "Feeds directly",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "calculate_azimuth",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "mtomasini/PytheasSimulator",
    "Function B": "geographic_angle_to_xy",
    "Shelf B": "Archaeology & digital heritage",
    "What they share": "A compass bearing in degrees, clockwise from north.",
    "Plug together as-is?": "Yes.",
    "What was checked": "301.99 degrees becomes [-0.8481, 0.5298]: mostly west, somewhat north.",
    "Why it matters": "The partner the cosmic-ray function was not. A simulator of ancient sea voyages reads a bearing exactly the way the seismologist wrote it.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1089_calculate_azimuth",
    "Source B": "src/pytheas_simulator/utilities.py line 87, blender/berries/b2810_geographic_angle_to_xy",
    "Your notes": ""
   }
  },
  {
   "id": "C046",
   "source": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
   "target": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
   "repository_a": "mbeher2200/DarkHours",
   "repository_b": "muhammadfahas/lautscan",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C046"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C046",
    "Kind": "Feeds directly",
    "Repo A": "mbeher2200/DarkHours",
    "Function A": "look_bearing",
    "Shelf A": "Light pollution and night maps",
    "Repo B": "muhammadfahas/lautscan",
    "Function B": "degreesToCompass",
    "Shelf B": "Ocean currents and fluid dynamics",
    "What they share": "A compass bearing in degrees.",
    "Plug together as-is?": "Yes.",
    "What was checked": "From 52N 5E the aurora bearing is 344.95 degrees, which comes out as NNW.",
    "Why it matters": "Which way to face for the aurora, in a word, by way of an ocean app.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "darkhours/aurora.py line 136, blender/berries/b2667_look_bearing",
    "Source B": "web/_worker.js line 29, blender/berries/b5434_degreesToCompass",
    "Your notes": ""
   }
  },
  {
   "id": "C047",
   "source": "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance",
   "target": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
   "repository_a": "Alfredredbird/Open-Wrecks",
   "repository_b": "aradfarahani/Seismology",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C047"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C047",
    "Kind": "Same calculation",
    "Repo A": "Alfredredbird/Open-Wrecks",
    "Function A": "getDistance",
    "Shelf A": "Shipwrecks and maritime ghosts",
    "Repo B": "aradfarahani/Seismology",
    "Function B": "haversine",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The distance in kilometres between two places on Earth.",
    "Plug together as-is?": "Yes. The first takes two pairs, the second four separate numbers.",
    "What was checked": "London to Paris: both give 342.53 km.",
    "Why it matters": "Distance to a shipwreck and distance to an earthquake, the same calculation under different names.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "open-wrecks/src/helpers/MathComponets.js line 2, blender/berries/b4154_getDistance",
    "Source B": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1090_haversine",
    "Your notes": ""
   }
  },
  {
   "id": "C048",
   "source": "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance",
   "target": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
   "repository_a": "Alfredredbird/Open-Wrecks",
   "repository_b": "xumi1993/seispy",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C048"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C048",
    "Kind": "Feeds directly",
    "Repo A": "Alfredredbird/Open-Wrecks",
    "Function A": "getDistance",
    "Shelf A": "Shipwrecks and maritime ghosts",
    "Repo B": "xumi1993/seispy",
    "Function B": "km2deg",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "A distance over the Earth's surface in kilometres.",
    "Plug together as-is?": "Yes.",
    "What was checked": "London to Paris, 342.53 km, becomes 3.0805 degrees of arc, which is what HinetPy's haversine answers directly.",
    "Why it matters": "A shipwreck map's distance turned into the unit seismologists prefer.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "open-wrecks/src/helpers/MathComponets.js line 2, blender/berries/b4154_getDistance",
    "Source B": "seispy/geo.py line 90, blender/berries/b4014_km2deg",
    "Your notes": ""
   }
  },
  {
   "id": "C049",
   "source": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
   "target": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
   "repository_a": "krischer/jane",
   "repository_b": "xumi1993/seispy",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C049"
   },
   "plug": "interchangeable",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C049",
    "Kind": "Same calculation",
    "Repo A": "krischer/jane",
    "Function A": "deg2km",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "xumi1993/seispy",
    "Function B": "deg2km",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "Degrees of arc over the Earth turned into kilometres.",
    "Plug together as-is?": "They are the same calculation.",
    "What was checked": "One degree gives 111.194927 km in both.",
    "Why it matters": "Two seismology projects, the same four lines and the same Earth radius of 6371 km.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "src/jane/documents/utils.py line 6, blender/berries/b2536_deg2km",
    "Source B": "seispy/geo.py line 105, blender/berries/b4015_deg2km",
    "Your notes": ""
   }
  },
  {
   "id": "C050",
   "source": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
   "target": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
   "repository_a": "krischer/jane",
   "repository_b": "xumi1993/seispy",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C050"
   },
   "plug": "yes",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C050",
    "Kind": "Inverse pair",
    "Repo A": "krischer/jane",
    "Function A": "deg2km",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "xumi1993/seispy",
    "Function B": "km2deg",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "A distance over the Earth, in degrees of arc or in kilometres.",
    "Plug together as-is?": "Yes.",
    "What was checked": "3.08 degrees becomes kilometres and comes back as 3.08.",
    "Why it matters": "One project's conversion is exactly undone by the other's.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "src/jane/documents/utils.py line 6, blender/berries/b2536_deg2km",
    "Source B": "seispy/geo.py line 90, blender/berries/b4014_km2deg",
    "Your notes": ""
   }
  },
  {
   "id": "C051",
   "source": "fn:pyrocko/pyrocko:src/moment_tensor.py#L248:magnitude_to_moment",
   "target": "fn:adjtomo/pysep:pysep/utils/mt.py#L38:moment_magnitude",
   "repository_a": "pyrocko/pyrocko",
   "repository_b": "adjtomo/pysep",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C051"
   },
   "plug": "no",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C051",
    "Kind": "Same quantity, different convention",
    "Repo A": "pyrocko/pyrocko",
    "Function A": "magnitude_to_moment",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "adjtomo/pysep",
    "Function B": "moment_magnitude",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The size of an earthquake as a seismic moment.",
    "Plug together as-is?": "No. The first answers in newton-metres; the second, as it is set by default, only gives the right magnitude for dyne-centimetres.",
    "What was checked": "Magnitude 6.0 becomes 1.122e18. Fed back, it comes out as magnitude 1.3333. Multiplied by ten million first, it comes back as 6.0.",
    "Why it matters": "The second function's own comment says its default is for newton-metres, which these numbers contradict. Worth reporting to that project; how the rest of it calls this function was not checked.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "src/moment_tensor.py line 248, blender/berries/b3187_magnitude_to_moment",
    "Source B": "pysep/utils/mt.py line 38, blender/berries/b0814_moment_magnitude",
    "Your notes": ""
   }
  },
  {
   "id": "C052",
   "source": "fn:GRiMMBIENT/grimm:tools/sampleio.py#L352:to_int16",
   "target": "fn:timsainb/noisereduce:noisereduce/utils.py#L4:int16_to_float32",
   "repository_a": "GRiMMBIENT/grimm",
   "repository_b": "timsainb/noisereduce",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C052"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C052",
    "Kind": "Feeds directly",
    "Repo A": "GRiMMBIENT/grimm",
    "Function A": "to_int16",
    "Shelf A": "Small synthesizers and circuits",
    "Repo B": "timsainb/noisereduce",
    "Function B": "int16_to_float32",
    "Shelf B": "Animal acoustics",
    "What they share": "Sound as 16-bit whole numbers.",
    "Plug together as-is?": "Yes, though it is not a round trip: the first rescales to its own peak.",
    "What was checked": "[0.5, -1, 0.25] becomes [15000, -30000, 7500], then [0.4578, -0.9155, 0.2289].",
    "Why it matters": "A synthesizer's sample writer and a noise-reduction library used on animal recordings agree on the format.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "tools/sampleio.py line 352, blender/berries/b0262_to_int16",
    "Source B": "noisereduce/utils.py line 4, blender/berries/b3773_int16_to_float32",
    "Your notes": ""
   }
  },
  {
   "id": "C053",
   "source": "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
   "target": "fn:Flowm/satvis:scripts/starmap/cubemap.py#L208:encode",
   "repository_a": "touchbr/Graphite",
   "repository_b": "Flowm/satvis",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C053"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C053",
    "Kind": "Feeds directly",
    "Repo A": "touchbr/Graphite",
    "Function A": "srgb_channel_to_linear",
    "Shelf A": "Molecular shapes and crystal lattices",
    "Repo B": "Flowm/satvis",
    "Function B": "encode",
    "Shelf B": "Satellites and orbital systems",
    "What they share": "Brightness as linear light, before a screen's brightness curve is applied.",
    "Plug together as-is?": "Yes, though it is not a round trip.",
    "What was checked": "A screen value of 0.5 becomes 0.214 of linear light, then 116 out of 255, where 128 would be a perfect round trip.",
    "Why it matters": "A molecule viewer undoes the screen's curve and a satellite visualiser puts it back, softening the highlights on the way.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "scripts/soften_colormap.py line 180, blender/berries/b3827_srgb_channel_to_linear",
    "Source B": "scripts/starmap/cubemap.py line 208, blender/berries/b0232_encode",
    "Your notes": ""
   }
  },
  {
   "id": "C054",
   "source": "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
   "target": "fn:nu-radio/radiotools:radiotools/helper.py#L13:linear_to_dB",
   "repository_a": "touchbr/Graphite",
   "repository_b": "nu-radio/radiotools",
   "kind": "Same word, different quantity",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C054"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C054",
    "Kind": "Same word, different quantity",
    "Repo A": "touchbr/Graphite",
    "Function A": "srgb_channel_to_linear",
    "Shelf A": "Molecular shapes and crystal lattices",
    "Repo B": "nu-radio/radiotools",
    "Function B": "linear_to_dB",
    "Shelf B": "Sky, weather, satellites and unobservable phenomena",
    "What they share": "The word linear.",
    "Plug together as-is?": "It runs, but the two mean different things by it.",
    "What was checked": "0.214 of linear light comes out as -6.695 decibels.",
    "Why it matters": "In one, linear means light before the screen's curve. In the other it means a plain ratio as opposed to decibels.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "scripts/soften_colormap.py line 180, blender/berries/b3827_srgb_channel_to_linear",
    "Source B": "radiotools/helper.py line 13, blender/berries/b2871_linear_to_dB",
    "Your notes": ""
   }
  },
  {
   "id": "C055",
   "source": "fn:GeoBen93/Viscosity_of_magmatic_melts:magmatic_melt_viscosity_caluclator.ipynb:calculate_viscosity",
   "target": "fn:patrickscottbest/balloonwars:balloonwars.py#L13:reynolds_pipe",
   "repository_a": "GeoBen93/Viscosity_of_magmatic_melts",
   "repository_b": "patrickscottbest/balloonwars",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C055"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C055",
    "Kind": "Feeds directly",
    "Repo A": "GeoBen93/Viscosity_of_magmatic_melts",
    "Function A": "calculate_viscosity",
    "Shelf A": "Geochemistry & materials",
    "Repo B": "patrickscottbest/balloonwars",
    "Function B": "reynolds_pipe",
    "Shelf B": "Weather balloon telemetry",
    "What they share": "How thick a fluid is: its viscosity.",
    "Plug together as-is?": "Yes, as far as the code shows. The second asks for pascal-seconds; the first gives a plain viscosity, not its logarithm, in whatever unit its constants are for.",
    "What was checked": "With made-up example constants a melt at 1400 came out at 281,800. Moving at 1 m/s through a 10 m channel, that gives a Reynolds number of 0.092: smooth flow, nowhere near turbulent.",
    "Why it matters": "A weather-balloon project's pipe-flow function can say how magma would flow in a conduit.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "magmatic_melt_viscosity_caluclator.ipynb (notebook), blender/berries/b0277_calculate_viscosity",
    "Source B": "balloonwars.py line 13, blender/berries/b3047_reynolds_pipe",
    "Your notes": ""
   }
  },
  {
   "id": "C056",
   "source": "fn:synetica/enlink-decoder:chirpstack/archive/enLink IAQ OAQ codec.js#L247:bytesToHex",
   "target": "fn:amacias/octo-vave:web/app.js#L37:hex",
   "repository_a": "synetica/enlink-decoder",
   "repository_b": "amacias/octo-vave",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C056"
   },
   "plug": "interchangeable",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C056",
    "Kind": "Same calculation",
    "Repo A": "synetica/enlink-decoder",
    "Function A": "bytesToHex",
    "Shelf A": "Sensors and telemetry",
    "Repo B": "amacias/octo-vave",
    "Function B": "hex",
    "Shelf B": "Small synthesizers and circuits",
    "What they share": "Raw bytes written out as pairs of hexadecimal digits.",
    "Plug together as-is?": "They are the same calculation.",
    "What was checked": "The bytes 5, 171, 255, 0 give 05 AB FF 00 in both.",
    "Why it matters": "An air-quality sensor decoder and a synthesizer tool print raw data identically.",
    "Found by": "Reading the code beside a blender link",
    "Checked": "Run 2026-11-28",
    "Source A": "chirpstack/archive/enLink IAQ OAQ codec.js line 247, blender/berries/b6044_bytesToHex",
    "Source B": "web/app.js line 37, blender/berries/b4757_hex",
    "Your notes": ""
   }
  },
  {
   "id": "C057",
   "source": "fn:microsoft/SPARROW:sparrow/controller_settings.py#L130:volts_to_bytes",
   "target": "fn:synetica/enlink-decoder:chirpstack/archive/enLink IAQ OAQ codec.js#L247:bytesToHex",
   "repository_a": "microsoft/SPARROW",
   "repository_b": "synetica/enlink-decoder",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C057"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C057",
    "Kind": "Feeds directly",
    "Repo A": "microsoft/SPARROW",
    "Function A": "volts_to_bytes",
    "Shelf A": "Animal acoustics",
    "Repo B": "synetica/enlink-decoder",
    "Function B": "bytesToHex",
    "Shelf B": "Sensors and telemetry",
    "What they share": "A short list of bytes.",
    "Plug together as-is?": "Yes.",
    "What was checked": "3.3 volts becomes the bytes [74, 1], shown as 4A 01.",
    "Why it matters": "A wildlife recorder's voltage setting, displayed the way a sensor network shows its packets.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "sparrow/controller_settings.py line 130, blender/berries/b2742_volts_to_bytes",
    "Source B": "chirpstack/archive/enLink IAQ OAQ codec.js line 247, blender/berries/b6044_bytesToHex",
    "Your notes": ""
   }
  },
  {
   "id": "C058",
   "source": "fn:ymatterlab/ycrystal:src/ycrystal/core/export.py#L133:mm_from_pixels",
   "target": "fn:Augtumn/IsoLeadToolkit:application/use_cases/export_image.py#L198:mm_to_inch",
   "repository_a": "ymatterlab/ycrystal",
   "repository_b": "Augtumn/IsoLeadToolkit",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C058"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C058",
    "Kind": "Feeds directly",
    "Repo A": "ymatterlab/ycrystal",
    "Function A": "mm_from_pixels",
    "Shelf A": "Molecular shapes and crystal lattices",
    "Repo B": "Augtumn/IsoLeadToolkit",
    "Function B": "mm_to_inch",
    "Shelf B": "Archaeology & digital heritage",
    "What they share": "A length in millimetres.",
    "Plug together as-is?": "Yes.",
    "What was checked": "300 pixels at 150 per inch is 50.8 mm, which comes out as 2.0 inches.",
    "Why it matters": "Plumbing, but exact: a crystal viewer's image size read by an isotope-plotting toolkit.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "src/ycrystal/core/export.py line 133, blender/berries/b4071_mm_from_pixels",
    "Source B": "application/use_cases/export_image.py line 198, blender/berries/b0066_mm_to_inch",
    "Your notes": ""
   }
  },
  {
   "id": "C059",
   "source": "fn:rabbit-ear/rabbit-ear:src/svg/constructor/extensions/arrow/makeArrowPaths.js#L16:pointsToPath",
   "target": "fn:AkshayTallikar/software-archaeology:archaeology/infer/catalog.py#L54:endpoint_key_for",
   "repository_a": "rabbit-ear/rabbit-ear",
   "repository_b": "AkshayTallikar/software-archaeology",
   "kind": "Same word, different quantity",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C059"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C059",
    "Kind": "Same word, different quantity",
    "Repo A": "rabbit-ear/rabbit-ear",
    "Function A": "pointsToPath",
    "Shelf A": "Origami, folds and paper",
    "Repo B": "AkshayTallikar/software-archaeology",
    "Function B": "endpoint_key_for",
    "Shelf B": "Archaeology & digital heritage",
    "What they share": "The word path.",
    "Plug together as-is?": "No. It runs and means nothing.",
    "What was checked": "The first draws a shape and writes it as M1,0L0,1Z. The second expects the path part of a web address and builds the key GET M1,0L0,1Z.",
    "Why it matters": "A false friend: a drawn outline against a location.",
    "Found by": "Blender link by name",
    "Checked": "Run 2026-11-28",
    "Source A": "src/svg/constructor/extensions/arrow/makeArrowPaths.js line 16, blender/berries/b5822_pointsToPath",
    "Source B": "archaeology/infer/catalog.py line 54, blender/berries/b0020_endpoint_key_for",
    "Your notes": ""
   }
  },
  {
   "id": "C060",
   "source": "fn:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial:PICK_PLACE/Python Pick and Place Files/smallest_angular_distance.py#L37:smallest_angular_distance_nolimits",
   "target": "fn:franklinbaldo/digicomp:vendor/moira/coordinates_reference.py#L104:signed_angular_distance",
   "repository_a": "CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
   "repository_b": "franklinbaldo/digicomp",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C060"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C060",
    "Kind": "Same calculation",
    "Repo A": "CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
    "Function A": "smallest_angular_distance_nolimits",
    "Shelf A": "Robots and tactile mechanisms",
    "Repo B": "franklinbaldo/digicomp",
    "Function B": "signed_angular_distance",
    "Shelf B": "Archaeology & digital heritage",
    "What they share": "The shortest turn from one direction to another, in degrees, with a sign for which way.",
    "Plug together as-is?": "Yes, except when the two directions are exactly opposite: the first then says -180, the second +180.",
    "What was checked": "From 350 to 10 both give 20, from 10 to 350 both give -20. From 90 to 270 they give -180 and 180.",
    "Why it matters": "A robot arm choosing which way round to turn a joint, and a coordinates file that digicomp carries from another project (vendor/moira), wrote the same sum.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "PICK_PLACE/Python Pick and Place Files/smallest_angular_distance.py line 37, blender/berries/b0131_smallest_angular_distance_nolimits",
    "Source B": "vendor/moira/coordinates_reference.py line 104, blender/berries/b1913_signed_angular_distance",
    "Your notes": ""
   }
  },
  {
   "id": "C061",
   "source": "fn:franklinbaldo/digicomp:vendor/moira/coordinates_reference.py#L104:signed_angular_distance",
   "target": "fn:Chienlin1014/Orrery:ephemeris.js#L27:angleDifference",
   "repository_a": "franklinbaldo/digicomp",
   "repository_b": "Chienlin1014/Orrery",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C061"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C061",
    "Kind": "Same calculation",
    "Repo A": "franklinbaldo/digicomp",
    "Function A": "signed_angular_distance",
    "Shelf A": "Archaeology & digital heritage",
    "Repo B": "Chienlin1014/Orrery",
    "Function B": "angleDifference",
    "Shelf B": "Astronomical clocks and orreries",
    "What they share": "The shortest turn from one direction to another, in degrees, with a sign for which way.",
    "Plug together as-is?": "Yes.",
    "What was checked": "From 350 to 10 both give 20, from 10 to 350 both give -20, from 90 to 270 both give 180.",
    "Why it matters": "The same few lines in Python and in JavaScript, the second inside an orrery's planet calculations.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "vendor/moira/coordinates_reference.py line 104, blender/berries/b1913_signed_angular_distance",
    "Source B": "ephemeris.js line 27, blender/berries/b4167_angleDifference",
    "Your notes": ""
   }
  },
  {
   "id": "C062",
   "source": "fn:Chienlin1014/Orrery:ephemeris.js#L27:angleDifference",
   "target": "fn:pyrocko/pyrocko:src/orthodrome.py#L969:angle_difference",
   "repository_a": "Chienlin1014/Orrery",
   "repository_b": "pyrocko/pyrocko",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C062"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C062",
    "Kind": "Same quantity, different convention",
    "Repo A": "Chienlin1014/Orrery",
    "Function A": "angleDifference",
    "Shelf A": "Astronomical clocks and orreries",
    "Repo B": "pyrocko/pyrocko",
    "Function B": "angle_difference",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The shortest turn from one direction to another, in degrees, with a sign for which way.",
    "Plug together as-is?": "No. The first is 'to minus from', the second is 'first minus second', so the sign is opposite unless the arguments are swapped.",
    "What was checked": "From 350 to 10 the first gives 20 and the second -20. With the arguments swapped they agree on all 24 test inputs.",
    "Why it matters": "An orrery and an earthquake toolkit measure the same turn and disagree about which way is positive. Fed straight across, everything would turn the wrong way.",
    "Found by": "Behaviour search: same answers once the arguments are reordered",
    "Checked": "Run 2026-11-28",
    "Source A": "ephemeris.js line 27, blender/berries/b4167_angleDifference",
    "Source B": "src/orthodrome.py line 969, blender/berries/b3204_angle_difference",
    "Your notes": ""
   }
  },
  {
   "id": "C063",
   "source": "fn:pyrocko/pyrocko:src/orthodrome.py#L969:angle_difference",
   "target": "fn:muhammadfahas/lautscan:web/_worker.js#L431:wrapLonDelta",
   "repository_a": "pyrocko/pyrocko",
   "repository_b": "muhammadfahas/lautscan",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C063"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C063",
    "Kind": "Same calculation",
    "Repo A": "pyrocko/pyrocko",
    "Function A": "angle_difference",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "muhammadfahas/lautscan",
    "Function B": "wrapLonDelta",
    "Shelf B": "Ocean currents and fluid dynamics",
    "What they share": "The shortest turn from one direction to another, in degrees, with a sign for which way.",
    "Plug together as-is?": "Yes, sign included.",
    "What was checked": "350 and 10 give -20 in both, 10 and 350 give 20, 90 and 270 give -180.",
    "Why it matters": "The difference between two seismic angles, and how far a longitude sits from the middle of an ocean map, are one line.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "src/orthodrome.py line 969, blender/berries/b3204_angle_difference",
    "Source B": "web/_worker.js line 431, blender/berries/b5437_wrapLonDelta",
    "Your notes": ""
   }
  },
  {
   "id": "C064",
   "source": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L103:difference_between_geographic_angles",
   "target": "fn:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial:PICK_PLACE/Python Pick and Place Files/smallest_angular_distance.py#L37:smallest_angular_distance_nolimits",
   "repository_a": "mtomasini/PytheasSimulator",
   "repository_b": "CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C064"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C064",
    "Kind": "Same calculation",
    "Repo A": "mtomasini/PytheasSimulator",
    "Function A": "difference_between_geographic_angles",
    "Shelf A": "Archaeology & digital heritage",
    "Repo B": "CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
    "Function B": "smallest_angular_distance_nolimits",
    "Shelf B": "Robots and tactile mechanisms",
    "What they share": "The shortest turn from one direction to another, in degrees, with a sign for which way.",
    "Plug together as-is?": "Yes while both angles are between 0 and 360. Outside that range the first is no longer right, because it only unwinds one full turn.",
    "What was checked": "From 350 to 10 both give 20, from 10 to 350 both give -20, from 90 to 270 both give -180. For 255 and 1987 they part ways.",
    "Why it matters": "The angle of the wind as felt on the deck of an ancient boat is the same sum as a robot joint's shortest turn.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "src/pytheas_simulator/utilities.py line 103, blender/berries/b2811_difference_between_geographic_angles",
    "Source B": "PICK_PLACE/Python Pick and Place Files/smallest_angular_distance.py line 37, blender/berries/b0131_smallest_angular_distance_nolimits",
    "Your notes": ""
   }
  },
  {
   "id": "C065",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
   "target": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "mnky9800n/Python-course-materials-for-seismology-students",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C065"
   },
   "plug": "no",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C065",
    "Kind": "Same quantity, different convention",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "calculate_azimuth",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "mnky9800n/Python-course-materials-for-seismology-students",
    "Function B": "azimuth",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The compass bearing from one place on Earth to another.",
    "Plug together as-is?": "No. The first takes latitude then longitude, the second longitude then latitude. Fed across unchanged it runs and gives a wrong bearing.",
    "What was checked": "Tehran to Tabriz is 301.9891 degrees in both when each gets its own order. The second, given the first's order, says 161.88.",
    "Why it matters": "Two seismology teaching repositories, the same bearing, and the classic latitude-longitude order trap between them.",
    "Found by": "Behaviour search: same answers once the arguments are reordered",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1089_calculate_azimuth",
    "Source B": "utilities/distance.py line 31, blender/berries/b2777_azimuth",
    "Your notes": ""
   }
  },
  {
   "id": "C066",
   "source": "fn:fatiando/fatiando:fatiando/utils.py#L285:ang2vec",
   "target": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L33:equatorial_xyz",
   "repository_a": "fatiando/fatiando",
   "repository_b": "tjyank/orrery-tui",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C066"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C066",
    "Kind": "Same calculation",
    "Repo A": "fatiando/fatiando",
    "Function A": "ang2vec",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "tjyank/orrery-tui",
    "Function B": "equatorial_xyz",
    "Shelf B": "Astronomical clocks and orreries",
    "What they share": "A length and two angles in degrees turned into x, y, z.",
    "Plug together as-is?": "Yes, with the three arguments in the opposite order.",
    "What was checked": "A magnetic field of 48,000 nT dipping 60 degrees and pointing 10 degrees east of north, and a star at right ascension 10, declination 60, distance 48,000, both give [23635.39, 4167.56, 41569.22].",
    "Why it matters": "The Earth's magnetic field at a survey site (north, east, down) and a star's place in the sky use the same arithmetic. Together with C041 that ties magnetism, stars and earthquake positions to one formula.",
    "Found by": "Behaviour search: same answers once the arguments are reordered",
    "Checked": "Run 2026-11-28",
    "Source A": "fatiando/utils.py line 285, blender/berries/b1824_ang2vec",
    "Source B": "orrery/stellar/coords.py line 33, blender/berries/b3791_equatorial_xyz",
    "Your notes": ""
   }
  },
  {
   "id": "C067",
   "source": "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
   "target": "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart",
   "repository_a": "ericmjl/nxviz",
   "repository_b": "rabbit-ear/rabbit-ear",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C067"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C067",
    "Kind": "Same calculation",
    "Repo A": "ericmjl/nxviz",
    "Function A": "to_cartesian",
    "Shelf A": "Graphs and networks",
    "Repo B": "rabbit-ear/rabbit-ear",
    "Function B": "svg_polar_to_cart",
    "Shelf B": "Origami, folds and paper",
    "What they share": "A distance and an angle turned into x and y.",
    "Plug together as-is?": "Yes, with the two arguments swapped.",
    "What was checked": "Distance 2 at an angle of pi/3 gives [1.0, 1.7321] in both.",
    "Why it matters": "Placing the nodes of a network round a circle and drawing an origami crease pattern start from the same two multiplications.",
    "Found by": "Behaviour search: same answers once the arguments are reordered",
    "Checked": "Run 2026-11-28",
    "Source A": "nxviz/polcart.py line 8, blender/berries/b1705_to_cartesian",
    "Source B": "src/svg/general/algebra.js line 28, blender/berries/b5838_svg_polar_to_cart",
    "Your notes": ""
   }
  },
  {
   "id": "C068",
   "source": "fn:alexteachey/MoonPy:mp_fit.py#L41:transform_uniform",
   "target": "fn:IceCreamYou/THREE.Terrain:src/noise.js#L155:lerp",
   "repository_a": "alexteachey/MoonPy",
   "repository_b": "IceCreamYou/THREE.Terrain",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C068"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C068",
    "Kind": "Same calculation",
    "Repo A": "alexteachey/MoonPy",
    "Function A": "transform_uniform",
    "Shelf A": "Astronomical observation tools",
    "Repo B": "IceCreamYou/THREE.Terrain",
    "Function B": "lerp",
    "Shelf B": "Procedural and generated worlds",
    "What they share": "A point part of the way between two values.",
    "Plug together as-is?": "Yes, with the arguments in a different order: the first takes the fraction first, the second takes it last.",
    "What was checked": "A quarter of the way from 10 to 20 is 12.5 in both.",
    "Why it matters": "Turning a random number into a guess for a moon's properties (what the first calls a uniform prior) is the same line as blending two heights in a terrain generator.",
    "Found by": "Behaviour search: same answers once the arguments are reordered",
    "Checked": "Run 2026-11-28",
    "Source A": "mp_fit.py line 41, blender/berries/b1024_transform_uniform",
    "Source B": "src/noise.js line 155, blender/berries/b4244_lerp",
    "Your notes": ""
   }
  },
  {
   "id": "C069",
   "source": "fn:alexteachey/MoonPy:mp_fit.py#L41:transform_uniform",
   "target": "fn:jessemelpolio/non-stationary_texture_syn:util/perlin2d.py#L20:lerp",
   "repository_a": "alexteachey/MoonPy",
   "repository_b": "jessemelpolio/non-stationary_texture_syn",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C069"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C069",
    "Kind": "Same calculation",
    "Repo A": "alexteachey/MoonPy",
    "Function A": "transform_uniform",
    "Shelf A": "Astronomical observation tools",
    "Repo B": "jessemelpolio/non-stationary_texture_syn",
    "Function B": "lerp",
    "Shelf B": "Textures and materials",
    "What they share": "A point part of the way between two values.",
    "Plug together as-is?": "Yes.",
    "What was checked": "A quarter of the way from 10 to 20 is 12.5 in both.",
    "Why it matters": "The exomoon fitter's 'transform_uniform' is what a texture-noise generator calls lerp. Same line, different trade names.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "mp_fit.py line 41, blender/berries/b1024_transform_uniform",
    "Source B": "util/perlin2d.py line 20, blender/berries/b2404_lerp",
    "Your notes": ""
   }
  },
  {
   "id": "C070",
   "source": "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
   "target": "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine",
   "repository_a": "rsamer/lightning-radar",
   "repository_b": "paudetseis/RfPy",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C070"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C070",
    "Kind": "Same calculation",
    "Repo A": "rsamer/lightning-radar",
    "Function A": "haversine",
    "Shelf A": "Physics and space without tidy answers",
    "Repo B": "paudetseis/RfPy",
    "Function B": "haversine",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The distance between two places on the Earth, along the surface.",
    "Plug together as-is?": "Yes.",
    "What was checked": "London to Paris is 342.53 km in both.",
    "Why it matters": "A lightning radar and a tool for imaging the crust under seismic stations.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "backend/app/core/utils.py line 8, blender/berries/b3559_haversine",
    "Source B": "rfpy/ccp.py line 1069, blender/berries/b3052_haversine",
    "Your notes": ""
   }
  },
  {
   "id": "C071",
   "source": "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine",
   "target": "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
   "repository_a": "brodeau/gonzag",
   "repository_b": "rsamer/lightning-radar",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C071"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C071",
    "Kind": "Same quantity, different convention",
    "Repo A": "brodeau/gonzag",
    "Function A": "Haversine",
    "Shelf A": "Satellites and orbital systems",
    "Repo B": "rsamer/lightning-radar",
    "Function B": "haversine",
    "Shelf B": "Physics and space without tidy answers",
    "What they share": "The distance between two places on the Earth, along the surface.",
    "Plug together as-is?": "Yes, if a difference of 1 part in 580 does not matter. The first uses an Earth radius of 6360 km, the second 6371.",
    "What was checked": "London to Paris is 341.939 km in the first and 342.53 km in the second. Their answers differ by the same factor, 1.00173, on every test input.",
    "Why it matters": "The first says in its own comment that it does not need an accurate radius, because it only looks for the nearest point. A reader borrowing it for real distances would not know.",
    "Found by": "Behaviour search: answers differ by one constant factor",
    "Checked": "Run 2026-11-28",
    "Source A": "gonzag/utils.py line 296, blender/berries/b1206_Haversine",
    "Source B": "backend/app/core/utils.py line 8, blender/berries/b3559_haversine",
    "Your notes": ""
   }
  },
  {
   "id": "C072",
   "source": "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km",
   "target": "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
   "repository_a": "strangeloopcanon/paleontology_analytics",
   "repository_b": "rsamer/lightning-radar",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C072"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C072",
    "Kind": "Same quantity, different convention",
    "Repo A": "strangeloopcanon/paleontology_analytics",
    "Function A": "haversine_km",
    "Shelf A": "Fossil measurements and paleontology",
    "Repo B": "rsamer/lightning-radar",
    "Function B": "haversine",
    "Shelf B": "Physics and space without tidy answers",
    "What they share": "The distance between two places on the Earth, along the surface.",
    "Plug together as-is?": "Yes. The first uses 6371.0088 km for the Earth's radius, the second 6371.",
    "What was checked": "London to Paris is 342.531 km in the first and 342.53 km in the second.",
    "Why it matters": "Where fossils were found and where lightning struck, measured the same way to within a metre in three hundred kilometres.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "thesis/_lib/__init__.py line 124, blender/berries/b3685_haversine_km",
    "Source B": "backend/app/core/utils.py line 8, blender/berries/b3559_haversine",
    "Your notes": ""
   }
  },
  {
   "id": "C073",
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
   "target": "fn:waidyanatha/openeew-seismology:utils/plot_event.py#L27:globe_distance",
   "repository_a": "aradfarahani/Seismology",
   "repository_b": "waidyanatha/openeew-seismology",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C073"
   },
   "plug": "yes",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C073",
    "Kind": "Same quantity, different convention",
    "Repo A": "aradfarahani/Seismology",
    "Function A": "haversine",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "waidyanatha/openeew-seismology",
    "Function B": "globe_distance",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The distance between two places on the Earth, along the surface.",
    "Plug together as-is?": "Yes for the copy in utils/plot_event.py, which uses a radius of 6373 km. No for the copy of the same name in src/travel_time.py, which divides by 111.3 and answers in degrees.",
    "What was checked": "London to Paris is 342.53 km in the first, 342.638 km in one openeew copy and 3.079 in the other.",
    "Why it matters": "One repository holds two functions with the same name and the same arguments that answer in different units. Across the whole collection this distance is now worked out with four different Earth radii: 6360, 6371, 6371.0088 and 6373.",
    "Found by": "Behaviour search: answers differ by one constant factor",
    "Checked": "Run 2026-11-28",
    "Source A": "iran_seismicity_analysis.ipynb (notebook), blender/berries/b1090_haversine",
    "Source B": "utils/plot_event.py line 27, blender/berries/b3901_globe_distance",
    "Your notes": ""
   }
  },
  {
   "id": "C074",
   "source": "fn:ideoforms/isobar:isobar/util.py#L191:midi_semitones_to_frequency_ratio",
   "target": "fn:jb3/meeple:web/audio/music.js#L25:midi",
   "repository_a": "ideoforms/isobar",
   "repository_b": "jb3/meeple",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C074"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C074",
    "Kind": "Same quantity, different convention",
    "Repo A": "ideoforms/isobar",
    "Function A": "midi_semitones_to_frequency_ratio",
    "Shelf A": "Sound sonification",
    "Repo B": "jb3/meeple",
    "Function B": "midi",
    "Shelf B": "Peculiar interfaces, worlds, visual systems",
    "What they share": "Musical pitch as a frequency.",
    "Plug together as-is?": "No. The first turns a number of semitones into a ratio, the second turns a note number into hertz, with note 69 fixed at 440.",
    "What was checked": "Twelve semitones is a ratio of 2. Note 60 is 261.6256 Hz, and 440 times the first function's ratio for nine semitones down is also 261.6256.",
    "Why it matters": "The second is the first with a starting note nailed down. Their answers differ by one constant, 8.1758 Hz, which is the frequency of note 0.",
    "Found by": "Behaviour search: answers differ by one constant factor",
    "Checked": "Run 2026-11-28",
    "Source A": "isobar/util.py line 191, blender/berries/b2267_midi_semitones_to_frequency_ratio",
    "Source B": "web/audio/music.js line 25, blender/berries/b5226_midi",
    "Your notes": ""
   }
  },
  {
   "id": "C075",
   "source": "fn:ideoforms/isobar:isobar/util.py#L204:frequency_ratio_to_midi_semitones",
   "target": "fn:nu-radio/radiotools:radiotools/helper.py#L13:linear_to_dB",
   "repository_a": "ideoforms/isobar",
   "repository_b": "nu-radio/radiotools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C075"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C075",
    "Kind": "Same quantity, different convention",
    "Repo A": "ideoforms/isobar",
    "Function A": "frequency_ratio_to_midi_semitones",
    "Shelf A": "Sound sonification",
    "Repo B": "nu-radio/radiotools",
    "Function B": "linear_to_dB",
    "Shelf B": "Sky, weather, satellites and unobservable phenomena",
    "What they share": "How many times bigger one thing is than another, on a logarithmic scale.",
    "Plug together as-is?": "No. Same curve, different unit: a doubling is 12 semitones in the first and 3.0103 decibels in the second.",
    "What was checked": "For a ratio of 2 they give 12.0 and 3.0103. Their answers keep the same proportion, 3.986, on every test input.",
    "Why it matters": "A musical interval and the gain of a radio signal are the same measurement. An octave is 3.01 decibels, and one decibel is about four semitones.",
    "Found by": "Behaviour search: answers differ by one constant factor",
    "Checked": "Run 2026-11-28",
    "Source A": "isobar/util.py line 204, blender/berries/b2268_frequency_ratio_to_midi_semitones",
    "Source B": "radiotools/helper.py line 13, blender/berries/b2871_linear_to_dB",
    "Your notes": ""
   }
  },
  {
   "id": "C076",
   "source": "fn:kaist-ami/Paint-it:nvdiff_render/util.py#L68:mse_to_psnr",
   "target": "fn:nu-radio/radiotools:radiotools/helper.py#L13:linear_to_dB",
   "repository_a": "kaist-ami/Paint-it",
   "repository_b": "nu-radio/radiotools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C076"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C076",
    "Kind": "Same quantity, different convention",
    "Repo A": "kaist-ami/Paint-it",
    "Function A": "mse_to_psnr",
    "Shelf A": "Textures and materials",
    "Repo B": "nu-radio/radiotools",
    "Function B": "linear_to_dB",
    "Shelf B": "Sky, weather, satellites and unobservable phenomena",
    "What they share": "A ratio expressed in decibels.",
    "Plug together as-is?": "No. The first has the sign turned over, so that a smaller error gives a bigger score.",
    "What was checked": "For 0.01 the first gives 20.0 and the second -20.0.",
    "Why it matters": "The quality score used to judge a generated image (PSNR) is the radio engineer's decibel with the sign flipped.",
    "Found by": "Behaviour search: answers differ by one constant factor",
    "Checked": "Run 2026-11-28",
    "Source A": "nvdiff_render/util.py line 68, blender/berries/b2489_mse_to_psnr",
    "Source B": "radiotools/helper.py line 13, blender/berries/b2871_linear_to_dB",
    "Your notes": ""
   }
  },
  {
   "id": "C077",
   "source": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L62:luminosity",
   "target": "fn:topherchris420/nocturne:vdl7/skyglow.py#L65:cd_from_msas",
   "repository_a": "tjyank/orrery-tui",
   "repository_b": "topherchris420/nocturne",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C077"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C077",
    "Kind": "Same quantity, different convention",
    "Repo A": "tjyank/orrery-tui",
    "Function A": "luminosity",
    "Shelf A": "Astronomical clocks and orreries",
    "Repo B": "topherchris420/nocturne",
    "Function B": "cd_from_msas",
    "Shelf B": "Light pollution and night maps",
    "What they share": "An astronomer's magnitude turned back into plain brightness.",
    "Plug together as-is?": "No. Same rule, five magnitudes for every factor of 100, but a different starting point and unit: the first answers in Suns, the second in candela per square metre of sky.",
    "What was checked": "Magnitude 4.83 gives 1 Sun and -0.17 gives 100. A sky of 21.6 gives 0.000247 and of 16.6 gives 0.024741, exactly 100 times more.",
    "Why it matters": "How bright a star really is and how bright the night sky is over a city come from the same two-thousand-year-old scale.",
    "Found by": "Behaviour search: answers differ by one constant factor",
    "Checked": "Run 2026-11-28",
    "Source A": "orrery/stellar/coords.py line 62, blender/berries/b3793_luminosity",
    "Source B": "vdl7/skyglow.py line 65, blender/berries/b3818_cd_from_msas",
    "Your notes": ""
   }
  },
  {
   "id": "C078",
   "source": "fn:david-rx/BioLingual:CLAP/src/laion_clap/training/data.py#L97:float32_to_int16",
   "target": "fn:timsainb/noisereduce:noisereduce/utils.py#L12:float32_to_int16",
   "repository_a": "david-rx/BioLingual",
   "repository_b": "timsainb/noisereduce",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C078"
   },
   "plug": "yes",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C078",
    "Kind": "Same calculation",
    "Repo A": "david-rx/BioLingual",
    "Function A": "float32_to_int16",
    "Shelf A": "Animal acoustics",
    "Repo B": "timsainb/noisereduce",
    "Function B": "float32_to_int16",
    "Shelf B": "Animal acoustics",
    "What they share": "Sound as numbers from -1 to 1 turned into 16-bit whole numbers.",
    "Plug together as-is?": "Yes for sound within range. They disagree when it is too loud: the first cuts it off at the limit, the second turns the whole sound down, and only when the peak is on the positive side.",
    "What was checked": "[0.5, -1, 0.25] gives [16383, -32767, 8191] in both. With -1.5 in the middle the first still says -32767; the second says 16386, a loud negative peak wrapped round into a positive one.",
    "Why it matters": "Two animal-sound projects with the same function name. The second's behaviour on a too-loud negative peak looks like a mistake worth reporting; I have not checked whether the rest of that project can ever send it one.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "CLAP/src/laion_clap/training/data.py line 97, blender/berries/b1575_float32_to_int16",
    "Source B": "noisereduce/utils.py line 12, blender/berries/b3774_float32_to_int16",
    "Your notes": ""
   }
  },
  {
   "id": "C079",
   "source": "fn:david-rx/BioLingual:CLAP/src/laion_clap/training/data.py#L97:float32_to_int16",
   "target": "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/plugins/utils.py#L24:normalized_to_uint16",
   "repository_a": "david-rx/BioLingual",
   "repository_b": "mesoSPIM/mesoSPIM-control",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C079"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C079",
    "Kind": "Same quantity, different convention",
    "Repo A": "david-rx/BioLingual",
    "Function A": "float32_to_int16",
    "Shelf A": "Animal acoustics",
    "Repo B": "mesoSPIM/mesoSPIM-control",
    "Function B": "normalized_to_uint16",
    "Shelf B": "Microscopy & small worlds",
    "What they share": "A value between fixed limits scaled up to fill a 16-bit whole number.",
    "Plug together as-is?": "No. Sound runs from -1 to 1 and fills -32767 to 32767; the image runs from 0 to 1 and fills 0 to 65535.",
    "What was checked": "0.5 and 0.25 become 16383 and 8191 as sound, 32768 and 16384 as image.",
    "Why it matters": "A recording of an animal call and a picture from a light-sheet microscope are packed into the same sixteen bits, one signed and one not.",
    "Found by": "Behaviour search: answers differ by one constant factor",
    "Checked": "Run 2026-11-28",
    "Source A": "CLAP/src/laion_clap/training/data.py line 97, blender/berries/b1575_float32_to_int16",
    "Source B": "mesoSPIM/src/plugins/utils.py line 24, blender/berries/b2721_normalized_to_uint16",
    "Your notes": ""
   }
  },
  {
   "id": "C080",
   "source": "fn:glumpy/glumpy:examples/tutorial/glut-cube.py#L72:perspective",
   "target": "fn:rabbit-ear/rabbit-ear:src/math/matrix4.js#L317:makePerspectiveMatrix4",
   "repository_a": "glumpy/glumpy",
   "repository_b": "rabbit-ear/rabbit-ear",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C080"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C080",
    "Kind": "Same quantity, different convention",
    "Repo A": "glumpy/glumpy",
    "Function A": "perspective",
    "Shelf A": "Scientific visualizations",
    "Repo B": "rabbit-ear/rabbit-ear",
    "Function B": "makePerspectiveMatrix4",
    "Shelf B": "Origami, folds and paper",
    "What they share": "The matrix that gives a 3-D scene its perspective.",
    "Plug together as-is?": "No. The first takes the field of view in degrees and answers as four rows; the second takes radians and answers as one list of sixteen. On a tall, narrow view they also differ on purpose: the second applies the angle to the narrower side.",
    "What was checked": "For 60 degrees, a 3:2 view, near 0.1 and far 100, both hold the same sixteen numbers (1.1547, 1.7321, -1.002, -0.2002 and the rest). The second fed 60 unconverted gives -0.1041 and -0.1561.",
    "Why it matters": "A scientific plotting library and an origami library set up their cameras identically, apart from the unit of one angle.",
    "Found by": "Behaviour search: same answers once degrees are turned into radians",
    "Checked": "Run 2026-11-28",
    "Source A": "examples/tutorial/glut-cube.py line 72, blender/berries/b1974_perspective",
    "Source B": "src/math/matrix4.js line 317, blender/berries/b5764_makePerspectiveMatrix4",
    "Your notes": ""
   }
  },
  {
   "id": "C081",
   "source": "fn:seisbench/seisbench:seisbench/util/torch_helpers.py#L23:min_max_normalization",
   "target": "fn:interactive-sonification/pya:pya/helper/helpers.py#L46:normalize",
   "repository_a": "seisbench/seisbench",
   "repository_b": "interactive-sonification/pya",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C081"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C081",
    "Kind": "Same calculation",
    "Repo A": "seisbench/seisbench",
    "Function A": "min_max_normalization",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "interactive-sonification/pya",
    "Function B": "normalize",
    "Shelf B": "Sound sonification",
    "What they share": "A list of numbers stretched to run exactly from 0 to 1.",
    "Plug together as-is?": "Yes.",
    "What was checked": "[2, 4, 10] gives [0, 0.25, 1] in both.",
    "Why it matters": "Earthquake recordings being prepared for a neural network and data being prepared to be turned into sound get the same treatment.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "seisbench/util/torch_helpers.py line 23, blender/berries/b3579_min_max_normalization",
    "Source B": "pya/helper/helpers.py line 46, blender/berries/b2285_normalize",
    "Your notes": ""
   }
  },
  {
   "id": "C082",
   "source": "fn:Evolving-AI-Lab/synthesizing:patchShow.py#L3:normalize",
   "target": "fn:seisbench/seisbench:seisbench/util/torch_helpers.py#L23:min_max_normalization",
   "repository_a": "Evolving-AI-Lab/synthesizing",
   "repository_b": "seisbench/seisbench",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C082"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C082",
    "Kind": "Same calculation",
    "Repo A": "Evolving-AI-Lab/synthesizing",
    "Function A": "normalize",
    "Shelf A": "Graphs and networks",
    "Repo B": "seisbench/seisbench",
    "Function B": "min_max_normalization",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "A list of numbers stretched to run exactly from 0 to 1.",
    "Plug together as-is?": "Yes.",
    "What was checked": "[2, 4, 10] gives [0, 0.25, 1] in both.",
    "Why it matters": "Pictures of what a neural network 'sees' and earthquake recordings, the same three lines.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "patchShow.py line 3, blender/berries/b0206_normalize",
    "Source B": "seisbench/util/torch_helpers.py line 23, blender/berries/b3579_min_max_normalization",
    "Your notes": ""
   }
  },
  {
   "id": "C083",
   "source": "fn:isi-vista/VistaOCR:src/textutils.py#L264:edit_distance",
   "target": "fn:jackson-waschura/bioacoustic-detection:src/bioacoustic_detection/utils/annot.py#L146:levenshteinDistanceDP",
   "repository_a": "isi-vista/VistaOCR",
   "repository_b": "jackson-waschura/bioacoustic-detection",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C083"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C083",
    "Kind": "Same calculation",
    "Repo A": "isi-vista/VistaOCR",
    "Function A": "edit_distance",
    "Shelf A": "Handwriting and historical text",
    "Repo B": "jackson-waschura/bioacoustic-detection",
    "Function B": "levenshteinDistanceDP",
    "Shelf B": "Ocean hydrophones and acoustic ecology",
    "What they share": "The number of single-letter changes needed to turn one word into another.",
    "Plug together as-is?": "Yes.",
    "What was checked": "kitten to sitting is 3 in both.",
    "Why it matters": "Scoring how well a computer read old handwriting, and catching a misspelled column name in a file of whale-call notes.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "src/textutils.py line 264, blender/berries/b2315_edit_distance",
    "Source B": "src/bioacoustic_detection/utils/annot.py line 146, blender/berries/b2365_levenshteinDistanceDP",
    "Your notes": ""
   }
  },
  {
   "id": "C084",
   "source": "fn:clips/pattern:pattern/metrics.py#L291:levenshtein",
   "target": "fn:isi-vista/VistaOCR:src/textutils.py#L264:edit_distance",
   "repository_a": "clips/pattern",
   "repository_b": "isi-vista/VistaOCR",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C084"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C084",
    "Kind": "Same calculation",
    "Repo A": "clips/pattern",
    "Function A": "levenshtein",
    "Shelf A": "Graphs and networks",
    "Repo B": "isi-vista/VistaOCR",
    "Function B": "edit_distance",
    "Shelf B": "Handwriting and historical text",
    "What they share": "The number of single-letter changes needed to turn one word into another.",
    "Plug together as-is?": "Yes.",
    "What was checked": "kitten to sitting is 3 in both.",
    "Why it matters": "A language toolkit and a handwriting reader, written differently, the first to save memory, and agreeing on every test.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "pattern/metrics.py line 291, blender/berries/b1385_levenshtein",
    "Source B": "src/textutils.py line 264, blender/berries/b2315_edit_distance",
    "Your notes": ""
   }
  },
  {
   "id": "C085",
   "source": "fn:tferr/hIPNAT:src/main/resources/scripts/Analyze/Skeleton/Classify_Particles_Using_Skeleton.py#L85:distance",
   "target": "fn:KilledByAPixel/VirtualPlotter:code/sim.js#L4:dist",
   "repository_a": "tferr/hIPNAT",
   "repository_b": "KilledByAPixel/VirtualPlotter",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C085"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C085",
    "Kind": "Same calculation",
    "Repo A": "tferr/hIPNAT",
    "Function A": "distance",
    "Shelf A": "Microscopy & small worlds",
    "Repo B": "KilledByAPixel/VirtualPlotter",
    "Function B": "dist",
    "Shelf B": "Plotters & drawing machines",
    "What they share": "The straight-line distance between two points on a flat surface.",
    "Plug together as-is?": "Yes.",
    "What was checked": "From (0,0) to (3,4) is 5 in both.",
    "Why it matters": "The gap between two points on a traced nerve cell under a microscope and the distance a plotter's pen travels.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "src/main/resources/scripts/Analyze/Skeleton/Classify_Particles_Using_Skeleton.py line 85, blender/berries/b3735_distance",
    "Source B": "code/sim.js line 4, blender/berries/b4269_dist",
    "Your notes": ""
   }
  },
  {
   "id": "C086",
   "source": "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb",
   "target": "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
   "repository_a": "touchbr/Graphite",
   "repository_b": "choisuyeon/sawh",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C086"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C086",
    "Kind": "Same calculation",
    "Repo A": "touchbr/Graphite",
    "Function A": "linear_channel_to_srgb",
    "Shelf A": "Molecular shapes and crystal lattices",
    "Repo B": "choisuyeon/sawh",
    "Function B": "srgb_lin2gamma",
    "Shelf B": "Optical computing and holograms",
    "What they share": "Light as a physical amount turned into the value a screen needs (the sRGB curve).",
    "Plug together as-is?": "Yes.",
    "What was checked": "0.214 gives 0.49996 and 0.001 gives 0.01292 in both.",
    "Why it matters": "A molecule viewer softening its colours and a hologram display follow the same published curve, constants and all.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "scripts/soften_colormap.py line 186, blender/berries/b3828_linear_channel_to_srgb",
    "Source B": "utils/utils.py line 63, blender/berries/b1352_srgb_lin2gamma",
    "Your notes": ""
   }
  },
  {
   "id": "C087",
   "source": "fn:rabbit-ear/rabbit-ear:src/general/hashCode.js#L18:hashCode",
   "target": "fn:rewonc/pastalog:src/lib.js#L40:hashCode",
   "repository_a": "rabbit-ear/rabbit-ear",
   "repository_b": "rewonc/pastalog",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C087"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C087",
    "Kind": "Same calculation",
    "Repo A": "rabbit-ear/rabbit-ear",
    "Function A": "hashCode",
    "Shelf A": "Origami, folds and paper",
    "Repo B": "rewonc/pastalog",
    "Function B": "hashCode",
    "Shelf B": "Graphs and networks",
    "What they share": "A piece of text boiled down to one whole number.",
    "Plug together as-is?": "Yes.",
    "What was checked": "The word moth gives 3357590 in both.",
    "Why it matters": "An origami library and a tool for watching machine-learning runs both rewrote, in JavaScript, the text hash that the Java language has built in.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "src/general/hashCode.js line 18, blender/berries/b5689_hashCode",
    "Source B": "src/lib.js line 40, blender/berries/b5867_hashCode",
    "Your notes": ""
   }
  },
  {
   "id": "C088",
   "source": "fn:farjon/insect_detection:pytorch_image_models/timm/utils/misc.py#L8:natural_key",
   "target": "fn:marksweiss/tastywaves:tools/web/convert.js#L186:naturalKey",
   "repository_a": "farjon/insect_detection",
   "repository_b": "marksweiss/tastywaves",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C088"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C088",
    "Kind": "Same calculation",
    "Repo A": "farjon/insect_detection",
    "Function A": "natural_key",
    "Shelf A": "Moths insects and insect traps",
    "Repo B": "marksweiss/tastywaves",
    "Function B": "naturalKey",
    "Shelf B": "Small synthesizers and circuits",
    "What they share": "Text split into words and numbers so that file names sort the way a person expects (track 2 before track 10).",
    "Plug together as-is?": "Yes.",
    "What was checked": "Track10b becomes ['track', 10, 'b'] in both.",
    "Why it matters": "An insect-detection project (inside a copy of a library it carries) and a synthesizer tool, in Python and in JavaScript.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "pytorch_image_models/timm/utils/misc.py line 8, blender/berries/b1819_natural_key",
    "Source B": "tools/web/convert.js line 186, blender/berries/b5371_naturalKey",
    "Your notes": ""
   }
  },
  {
   "id": "C089",
   "source": "fn:rabbit-ear/rabbit-ear:src/general/number.js#L10:countPlaces",
   "target": "fn:timpol/pysoplot:src/pysoplot/misc.py#L116:num_dec_places",
   "repository_a": "rabbit-ear/rabbit-ear",
   "repository_b": "timpol/pysoplot",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C089"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C089",
    "Kind": "Same calculation",
    "Repo A": "rabbit-ear/rabbit-ear",
    "Function A": "countPlaces",
    "Shelf A": "Origami, folds and paper",
    "Repo B": "timpol/pysoplot",
    "Function B": "num_dec_places",
    "Shelf B": "Geochemistry & materials",
    "What they share": "How many digits a number has after the decimal point.",
    "Plug together as-is?": "Yes for ordinary numbers. They disagree on very small ones.",
    "What was checked": "3.125 gives 3 and 2.5 gives 1 in both. For 0.0000001 the first says 7 and the second says 0, because Python writes that number as 1e-07 and the second looks for a decimal point.",
    "Why it matters": "An origami library and a tool for dating rocks from isotopes count decimal places for the same reason, tidy printing.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "src/general/number.js line 10, blender/berries/b5690_countPlaces",
    "Source B": "src/pysoplot/misc.py line 116, blender/berries/b3763_num_dec_places",
    "Your notes": ""
   }
  },
  {
   "id": "C090",
   "source": "fn:ericmjl/nxviz:nxviz/geometry.py#L40:correct_negative_angle",
   "target": "fn:AshivDhondea/Satellite_Ground_Track_Plotting_Python:AstroFunctions.py#L43:fnZeroTo2Pi",
   "repository_a": "ericmjl/nxviz",
   "repository_b": "AshivDhondea/Satellite_Ground_Track_Plotting_Python",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C090"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C090",
    "Kind": "Same calculation",
    "Repo A": "ericmjl/nxviz",
    "Function A": "correct_negative_angle",
    "Shelf A": "Graphs and networks",
    "Repo B": "AshivDhondea/Satellite_Ground_Track_Plotting_Python",
    "Function B": "fnZeroTo2Pi",
    "Shelf B": "Satellites and orbital systems",
    "What they share": "An angle in radians brought into the range from 0 to a full turn.",
    "Plug together as-is?": "Yes.",
    "What was checked": "Minus a quarter turn becomes 4.71239 in both.",
    "Why it matters": "Laying out a network diagram and tracking a satellite over the ground.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "nxviz/geometry.py line 40, blender/berries/b1701_correct_negative_angle",
    "Source B": "AstroFunctions.py line 43, blender/berries/b0059_fnZeroTo2Pi",
    "Your notes": ""
   }
  },
  {
   "id": "C091",
   "source": "fn:computational-imaging/neural-3d-holography:utils.py#L413:signed_ang",
   "target": "fn:SafeRoboticsLab/VBD:vbd/data/data_utils.py#L57:wrap_to_pi",
   "repository_a": "computational-imaging/neural-3d-holography",
   "repository_b": "SafeRoboticsLab/VBD",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C091"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C091",
    "Kind": "Same calculation",
    "Repo A": "computational-imaging/neural-3d-holography",
    "Function A": "signed_ang",
    "Shelf A": "Optical computing and holograms",
    "Repo B": "SafeRoboticsLab/VBD",
    "Function B": "wrap_to_pi",
    "Shelf B": "Public transport and city motion",
    "What they share": "An angle in radians brought into the range from minus half a turn to plus half a turn.",
    "Plug together as-is?": "Yes.",
    "What was checked": "Three quarters of a turn becomes -1.5708 in both.",
    "Why it matters": "The phase of light in a hologram and the heading of a car in a traffic model are wrapped by the same line.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "utils.py line 413, blender/berries/b1522_signed_ang",
    "Source B": "vbd/data/data_utils.py line 57, blender/berries/b0672_wrap_to_pi",
    "Your notes": ""
   }
  },
  {
   "id": "C092",
   "source": "fn:JonnyCarter/Delivery-Archaeology:src/delivery_archaeology/data_management.py#L51:format_bytes",
   "target": "fn:xdas-dev/xdas:xdas/core/datacollection.py#L885:to_human",
   "repository_a": "JonnyCarter/Delivery-Archaeology",
   "repository_b": "xdas-dev/xdas",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C092"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C092",
    "Kind": "Same calculation",
    "Repo A": "JonnyCarter/Delivery-Archaeology",
    "Function A": "format_bytes",
    "Shelf A": "Archaeology & digital heritage",
    "Repo B": "xdas-dev/xdas",
    "Function B": "to_human",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "A number of bytes written the way a person reads it.",
    "Plug together as-is?": "Yes up to a thousand gigabytes. Beyond that the first stops at GB and the second goes on to TB.",
    "What was checked": "1536 is '1.5 KB' in both. 5,000,000,000,000 is '4656.6 GB' in the first and '4.5 TB' in the second.",
    "Why it matters": "A software-archaeology tool and a seismology package for fibre-optic recordings.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "src/delivery_archaeology/data_management.py line 51, blender/berries/b0388_format_bytes",
    "Source B": "xdas/core/datacollection.py line 885, blender/berries/b3994_to_human",
    "Your notes": ""
   }
  },
  {
   "id": "C093",
   "source": "fn:simon0302010/shipwrecked-badge-meshtastic:bin/analyze_map.py#L25:human_size",
   "target": "fn:xdas-dev/xdas:xdas/core/datacollection.py#L885:to_human",
   "repository_a": "simon0302010/shipwrecked-badge-meshtastic",
   "repository_b": "xdas-dev/xdas",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C093"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C093",
    "Kind": "Same calculation",
    "Repo A": "simon0302010/shipwrecked-badge-meshtastic",
    "Function A": "human_size",
    "Shelf A": "Shipwrecks and maritime ghosts",
    "Repo B": "xdas-dev/xdas",
    "Function B": "to_human",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "A number of bytes written the way a person reads it.",
    "Plug together as-is?": "Yes below a thousand gigabytes, apart from a comma: 1000 is '1,000 B' in the first and '1000 B' in the second. Above that the first is wrong.",
    "What was checked": "1536 is '1.5 KB' in both. 5,000,000,000,000 is '4656.6 TB' in the first and '4.5 TB' in the second. The first forgets one division by 1024 before it writes TB.",
    "Why it matters": "A small mistake in the first, out by a factor of 1024 for anything of a terabyte or more. Worth reporting to its author.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "bin/analyze_map.py line 25, blender/berries/b3596_human_size",
    "Source B": "xdas/core/datacollection.py line 885, blender/berries/b3994_to_human",
    "Your notes": ""
   }
  },
  {
   "id": "C094",
   "source": "fn:interactive-sonification/pya:pya/helper/helpers.py#L208:round_half_up",
   "target": "fn:lmizrahi/etas:etas/mc_b_est.py#L22:round_half_up",
   "repository_a": "interactive-sonification/pya",
   "repository_b": "lmizrahi/etas",
   "kind": "Same word, different quantity",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C094"
   },
   "plug": "conditional",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C094",
    "Kind": "Same word, different quantity",
    "Repo A": "interactive-sonification/pya",
    "Function A": "round_half_up",
    "Shelf A": "Sound sonification",
    "Repo B": "lmizrahi/etas",
    "Function B": "round_half_up",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The name round_half_up.",
    "Plug together as-is?": "Only for positive numbers. For a negative number ending in .5 the first rounds away from zero and the second rounds towards it.",
    "What was checked": "2.5 gives 3 in both. -2.5 gives -3 in the first and -2 in the second.",
    "Why it matters": "Two functions with the same name and the same purpose, in a sonification library and an earthquake-statistics package, that disagree below zero.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "pya/helper/helpers.py line 208, blender/berries/b2289_round_half_up",
    "Source B": "etas/mc_b_est.py line 22, blender/berries/b2592_round_half_up",
    "Your notes": ""
   }
  },
  {
   "id": "C095",
   "source": "fn:lmizrahi/etas:etas/mc_b_est.py#L22:round_half_up",
   "target": "fn:marksweiss/tastywaves:tools/web/convert.js#L17:roundEven",
   "repository_a": "lmizrahi/etas",
   "repository_b": "marksweiss/tastywaves",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C095"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C095",
    "Kind": "Same quantity, different convention",
    "Repo A": "lmizrahi/etas",
    "Function A": "round_half_up",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "marksweiss/tastywaves",
    "Function B": "roundEven",
    "Shelf B": "Small synthesizers and circuits",
    "What they share": "A number ending in .5 rounded to a whole number.",
    "Plug together as-is?": "No, and on purpose. The first always goes up; the second goes to the nearest even number.",
    "What was checked": "2.5 gives 3 in the first and 2 in the second. 3.5 gives 4 in both.",
    "Why it matters": "The first says in its comment that it exists 'because numpy does weird rounding'. The second says it exists to copy numpy's rounding exactly. One repository wrote a function to escape a behaviour that another wrote a function to get.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "etas/mc_b_est.py line 22, blender/berries/b2592_round_half_up",
    "Source B": "tools/web/convert.js line 17, blender/berries/b5370_roundEven",
    "Your notes": ""
   }
  },
  {
   "id": "C096",
   "source": "fn:morganjwilliams/exploratory-geochemistry:src/compositions.py#L7:close",
   "target": "fn:ideoforms/isobar:isobar/util.py#L22:normalize",
   "repository_a": "morganjwilliams/exploratory-geochemistry",
   "repository_b": "ideoforms/isobar",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C096"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C096",
    "Kind": "Same calculation",
    "Repo A": "morganjwilliams/exploratory-geochemistry",
    "Function A": "close",
    "Shelf A": "Geochemistry & materials",
    "Repo B": "ideoforms/isobar",
    "Function B": "normalize",
    "Shelf B": "Sound sonification",
    "What they share": "A list of numbers scaled so that they add up to 1.",
    "Plug together as-is?": "Yes.",
    "What was checked": "[2, 3, 5] gives [0.2, 0.3, 0.5] in both.",
    "Why it matters": "Geochemists call this closure, for a rock's ingredients adding up to 100 percent. The music library calls it normalise and uses it for the chances of each note.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "src/compositions.py line 7, blender/berries/b2790_close",
    "Source B": "isobar/util.py line 22, blender/berries/b2266_normalize",
    "Your notes": ""
   }
  },
  {
   "id": "C097",
   "source": "fn:nu-radio/radiotools:radiotools/helper.py#L882:covariance_to_correlation",
   "target": "fn:timpol/pysoplot:src/pysoplot/misc.py#L65:covmat_to_cormat",
   "repository_a": "nu-radio/radiotools",
   "repository_b": "timpol/pysoplot",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C097"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C097",
    "Kind": "Same calculation",
    "Repo A": "nu-radio/radiotools",
    "Function A": "covariance_to_correlation",
    "Shelf A": "Sky, weather, satellites and unobservable phenomena",
    "Repo B": "timpol/pysoplot",
    "Function B": "covmat_to_cormat",
    "Shelf B": "Geochemistry & materials",
    "What they share": "A table of how measurements vary together (covariance) turned into plain correlations between -1 and 1.",
    "Plug together as-is?": "Yes.",
    "What was checked": "[[4, 2], [2, 9]] gives 0.3333 off the diagonal in both.",
    "Why it matters": "Detecting cosmic rays by radio and dating rocks from isotopes share their error arithmetic.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "radiotools/helper.py line 882, blender/berries/b2903_covariance_to_correlation",
    "Source B": "src/pysoplot/misc.py line 65, blender/berries/b3760_covmat_to_cormat",
    "Your notes": ""
   }
  },
  {
   "id": "C098",
   "source": "fn:topherchris420/nocturne:vdl7/skyglow.py#L77:nelm",
   "target": "fn:mbeher2200/DarkHours:darkhours/moonlight.py#L136:nelm_from_sqm",
   "repository_a": "topherchris420/nocturne",
   "repository_b": "mbeher2200/DarkHours",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C098"
   },
   "plug": "yes",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C098",
    "Kind": "Same calculation",
    "Repo A": "topherchris420/nocturne",
    "Function A": "nelm",
    "Shelf A": "Light pollution and night maps",
    "Repo B": "mbeher2200/DarkHours",
    "Function B": "nelm_from_sqm",
    "Shelf B": "Light pollution and night maps",
    "What they share": "The faintest star a naked eye can see, from a meter reading of how dark the sky is.",
    "Plug together as-is?": "Yes.",
    "What was checked": "A reading of 21.6 gives magnitude 6.4348 and 18.0 gives 3.9681 in both.",
    "Why it matters": "Two night-sky projects independently used the same published formula, and both name the same source for it in their comments.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "vdl7/skyglow.py line 77, blender/berries/b3819_nelm",
    "Source B": "darkhours/moonlight.py line 136, blender/berries/b2682_nelm_from_sqm",
    "Your notes": ""
   }
  },
  {
   "id": "C099",
   "source": "fn:fatiando/fatiando:fatiando/gravmag/eqlayer.py#L264:ncoeffs",
   "target": "fn:holodyne/slmsuite:slmsuite/holography/toolbox/phase/_zernike.py#L90:zernike_order_number",
   "repository_a": "fatiando/fatiando",
   "repository_b": "holodyne/slmsuite",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C099"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C099",
    "Kind": "Same calculation",
    "Repo A": "fatiando/fatiando",
    "Function A": "ncoeffs",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "holodyne/slmsuite",
    "Function B": "zernike_order_number",
    "Shelf B": "Optical computing and holograms",
    "What they share": "How many terms a two-variable polynomial of a given degree has.",
    "Plug together as-is?": "Yes for degree 0 and up.",
    "What was checked": "Degree 4 gives 15 in both.",
    "Why it matters": "The number of terms in a surface fitted to gravity measurements is the number of standard shapes used to describe the flaws of a lens. Both are the triangular numbers.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "fatiando/gravmag/eqlayer.py line 264, blender/berries/b1828_ncoeffs",
    "Source B": "slmsuite/holography/toolbox/phase/_zernike.py line 90, blender/berries/b2184_zernike_order_number",
    "Your notes": ""
   }
  },
  {
   "id": "C100",
   "source": "fn:mbeher2200/DarkHours:darkhours/format_ctx.py#L115:cardinal",
   "target": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
   "repository_a": "mbeher2200/DarkHours",
   "repository_b": "muhammadfahas/lautscan",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C100"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C100",
    "Kind": "Same quantity, different convention",
    "Repo A": "mbeher2200/DarkHours",
    "Function A": "cardinal",
    "Shelf A": "Light pollution and night maps",
    "Repo B": "muhammadfahas/lautscan",
    "Function B": "degreesToCompass",
    "Shelf B": "Ocean currents and fluid dynamics",
    "What they share": "A direction in degrees written as a compass point.",
    "Plug together as-is?": "No. The first has 8 points, the second 16.",
    "What was checked": "302 degrees is NW in the first and WNW in the second. 350 is N in both.",
    "Why it matters": "Which way to look for an aurora and which way an ocean current is flowing, at two levels of detail.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "darkhours/format_ctx.py line 115, blender/berries/b2676_cardinal",
    "Source B": "web/_worker.js line 29, blender/berries/b5434_degreesToCompass",
    "Your notes": ""
   }
  },
  {
   "id": "C101",
   "source": "fn:agilescientific/bruges:bruges/util/util.py#L180:next_pow2",
   "target": "fn:interactive-sonification/pya:pya/helper/helpers.py#L189:next_pow2",
   "repository_a": "agilescientific/bruges",
   "repository_b": "interactive-sonification/pya",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C101"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C101",
    "Kind": "Same calculation",
    "Repo A": "agilescientific/bruges",
    "Function A": "next_pow2",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "interactive-sonification/pya",
    "Function B": "next_pow2",
    "Shelf B": "Sound sonification",
    "What they share": "The next power of two at or above a number, the size a sound or seismic record is padded to before analysis.",
    "Plug together as-is?": "Yes from 1 upwards. For 0 the first says 0 and the second says 2.",
    "What was checked": "1000 gives 1024, 1024 gives 1024 and 1 gives 1 in both.",
    "Why it matters": "A seismic toolkit and a sonification library chose the same name for it too.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "bruges/util/util.py line 180, blender/berries/b0908_next_pow2",
    "Source B": "pya/helper/helpers.py line 189, blender/berries/b2288_next_pow2",
    "Your notes": ""
   }
  },
  {
   "id": "C102",
   "source": "fn:xaviermouy/ecosound:ecosound/core/spectrogram.py#L606:next_power_of_2",
   "target": "fn:glumpy/glumpy:glumpy/graphics/collections/base_collection.py#L14:next_power_of_2",
   "repository_a": "xaviermouy/ecosound",
   "repository_b": "glumpy/glumpy",
   "kind": "Same word, different quantity",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C102"
   },
   "plug": "conditional",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C102",
    "Kind": "Same word, different quantity",
    "Repo A": "xaviermouy/ecosound",
    "Function A": "next_power_of_2",
    "Shelf A": "Animal acoustics",
    "Repo B": "glumpy/glumpy",
    "Function B": "next_power_of_2",
    "Shelf B": "Scientific visualizations",
    "What they share": "The name next_power_of_2.",
    "Plug together as-is?": "Only from 4 upwards. The second never answers less than 4.",
    "What was checked": "1000 gives 1024 in both. 1 gives 1 in the first and 4 in the second; 0 gives 1 and 4.",
    "Why it matters": "An animal-sound package and a graphics library. The graphics one has a floor built in, presumably because its buffers are never smaller, and the name does not say so.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "ecosound/core/spectrogram.py line 606, blender/berries/b3962_next_power_of_2",
    "Source B": "glumpy/graphics/collections/base_collection.py line 14, blender/berries/b2006_next_power_of_2",
    "Your notes": ""
   }
  },
  {
   "id": "C103",
   "source": "fn:pyrocko/pyrocko:src/plot/beachball.py#L66:close_poly",
   "target": "fn:hopechen067/MapStage:mapstage/tuner/scripts/build-polar-ice.mjs#L42:closeRing",
   "repository_a": "pyrocko/pyrocko",
   "repository_b": "hopechen067/MapStage",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C103"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C103",
    "Kind": "Same calculation",
    "Repo A": "pyrocko/pyrocko",
    "Function A": "close_poly",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "hopechen067/MapStage",
    "Function B": "closeRing",
    "Shelf B": "Historic cartography",
    "What they share": "An outline closed by repeating its first point at the end, unless it is already closed.",
    "Plug together as-is?": "Yes for flat outlines. The second copies only the first two coordinates of the point.",
    "What was checked": "A triangle (0,0), (4,0), (4,3) gets (0,0) added in both; an outline already closed is left alone in both.",
    "Why it matters": "The edge of an earthquake's 'beachball' diagram and the edge of the polar ice on a map.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "src/plot/beachball.py line 66, blender/berries/b3377_close_poly",
    "Source B": "mapstage/tuner/scripts/build-polar-ice.mjs line 42, blender/berries/b5143_closeRing",
    "Your notes": ""
   }
  },
  {
   "id": "C104",
   "source": "fn:xumi1993/seispy:seispy/geo.py#L272:rssq",
   "target": "fn:agilescientific/bruges:bruges/util/util.py#L91:rms",
   "repository_a": "xumi1993/seispy",
   "repository_b": "agilescientific/bruges",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C104"
   },
   "plug": "yes",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C104",
    "Kind": "Same calculation",
    "Repo A": "xumi1993/seispy",
    "Function A": "rssq",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "agilescientific/bruges",
    "Function B": "rms",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "The root mean square of a list: square everything, average, take the square root.",
    "Plug together as-is?": "Yes.",
    "What was checked": "[3, 4] gives 3.5355 in both. The first is named rssq and described as 'root sum square', which would be 5.",
    "Why it matters": "The first's name and comment say one thing and its code does another. Either the name or the code is a slip; I have not checked how the rest of that package uses it.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "seispy/geo.py line 272, blender/berries/b4023_rssq",
    "Source B": "bruges/util/util.py line 91, blender/berries/b0905_rms",
    "Your notes": ""
   }
  },
  {
   "id": "C105",
   "source": "fn:fatiando/fatiando:fatiando/seismic/elastic_moduli.py#L52:lame_mu",
   "target": "fn:agilescientific/in-bruges:notebooks_dev/Fluidsubs_from_ezygeo-ai_for_checking.ipynb:msat",
   "repository_a": "fatiando/fatiando",
   "repository_b": "agilescientific/in-bruges",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C105"
   },
   "plug": "yes",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C105",
    "Kind": "Same calculation",
    "Repo A": "fatiando/fatiando",
    "Function A": "lame_mu",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "agilescientific/in-bruges",
    "Function B": "msat",
    "Shelf B": "Earthquakes and seismic tools",
    "What they share": "How stiff rock is against shearing, from how fast shear waves cross it and how dense it is.",
    "Plug together as-is?": "Yes. Only the units in the comments differ: metres per second and kilograms in the first, kilometres per second and grams in the second.",
    "What was checked": "A speed of 3.5 and a density of 2.7 give 33.075 in both.",
    "Why it matters": "A geophysics library and an oil-industry notebook, the same one-line law.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "fatiando/seismic/elastic_moduli.py line 52, blender/berries/b1862_lame_mu",
    "Source B": "notebooks_dev/Fluidsubs_from_ezygeo-ai_for_checking.ipynb (notebook), blender/berries/b0927_msat",
    "Your notes": ""
   }
  },
  {
   "id": "C106",
   "source": "fn:jb3/meeple:web/audio/core.js#L57:smooth",
   "target": "fn:muhammadfahas/lautscan:web/_worker.js#L648:smoothstep",
   "repository_a": "jb3/meeple",
   "repository_b": "muhammadfahas/lautscan",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C106"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C106",
    "Kind": "Same calculation",
    "Repo A": "jb3/meeple",
    "Function A": "smooth",
    "Shelf A": "Peculiar interfaces, worlds, visual systems",
    "Repo B": "muhammadfahas/lautscan",
    "Function B": "smoothstep",
    "Shelf B": "Ocean currents and fluid dynamics",
    "What they share": "A smooth S-shaped step from 0 to 1 between two edges.",
    "Plug together as-is?": "Yes.",
    "What was checked": "A quarter of the way gives 0.15625 in both.",
    "Why it matters": "A web app's sound code and an ocean-map web app both carry the standard smooth step from computer graphics, under two names.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "web/audio/core.js line 57, blender/berries/b5219_smooth",
    "Source B": "web/_worker.js line 648, blender/berries/b5442_smoothstep",
    "Your notes": ""
   }
  },
  {
   "id": "C107",
   "source": "fn:adjtomo/pysep:pysep/pplot.py#L414:find_nearest",
   "target": "fn:Ma-Weber/Tutorial-Deconvolution:TutorialFinal.ipynb:findnearestmatch",
   "repository_a": "adjtomo/pysep",
   "repository_b": "Ma-Weber/Tutorial-Deconvolution",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C107"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C107",
    "Kind": "Same calculation",
    "Repo A": "adjtomo/pysep",
    "Function A": "find_nearest",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "Ma-Weber/Tutorial-Deconvolution",
    "Function B": "findnearestmatch",
    "Shelf B": "Ocean hydrophones and acoustic ecology",
    "What they share": "The position in a list of the entry closest to a given value.",
    "Plug together as-is?": "Yes.",
    "What was checked": "In [0, 0.5, 1, 1.5] the closest to 0.8 is entry 2 in both.",
    "Why it matters": "Finding the sample nearest a chosen moment in an earthquake recording, and the same lookup in a signal-processing tutorial.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "pysep/pplot.py line 414, blender/berries/b0809_find_nearest",
    "Source B": "TutorialFinal.ipynb (notebook), blender/berries/b0483_findnearestmatch",
    "Your notes": ""
   }
  },
  {
   "id": "C108",
   "source": "fn:quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control:6.ddpg_for_single/common/console_util.py#L42:colorize",
   "target": "fn:NDilanka/orrery:engine/orrery_loop/gate.py#L41:strip_ansi",
   "repository_a": "quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control",
   "repository_b": "NDilanka/orrery",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C108"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C108",
    "Kind": "Inverse pair",
    "Repo A": "quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control",
    "Function A": "colorize",
    "Shelf A": "Public transport and city motion",
    "Repo B": "NDilanka/orrery",
    "Function B": "strip_ansi",
    "Shelf B": "Astronomical clocks and orreries",
    "What they share": "Text wrapped in terminal colour codes, and the same text with them removed.",
    "Plug together as-is?": "Yes.",
    "What was checked": "moth becomes green moth, then moth again.",
    "Why it matters": "A traffic-light learning project colours its console messages; an orrery project cleans exactly those codes away.",
    "Found by": "Behaviour search: one undoes the other",
    "Checked": "Run 2026-11-28",
    "Source A": "6.ddpg_for_single/common/console_util.py line 42, blender/berries/b3496_colorize",
    "Source B": "engine/orrery_loop/gate.py line 41, blender/berries/b0592_strip_ansi",
    "Your notes": ""
   }
  },
  {
   "id": "C109",
   "source": "fn:WebOrigami/origami:language/src/runtime/errors.js#L109:highlightError",
   "target": "fn:NDilanka/orrery:engine/orrery_loop/gate.py#L41:strip_ansi",
   "repository_a": "WebOrigami/origami",
   "repository_b": "NDilanka/orrery",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C109"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C109",
    "Kind": "Inverse pair",
    "Repo A": "WebOrigami/origami",
    "Function A": "highlightError",
    "Shelf A": "Origami, folds and paper",
    "Repo B": "NDilanka/orrery",
    "Function B": "strip_ansi",
    "Shelf B": "Astronomical clocks and orreries",
    "What they share": "Text wrapped in terminal colour codes, and the same text with them removed.",
    "Plug together as-is?": "Yes.",
    "What was checked": "moth becomes red moth, then moth again.",
    "Why it matters": "An error message painted red by a JavaScript origami language, cleaned by a Python orrery.",
    "Found by": "Behaviour search: one undoes the other",
    "Checked": "Run 2026-11-28",
    "Source A": "language/src/runtime/errors.js line 109, blender/berries/b4612_highlightError",
    "Source B": "engine/orrery_loop/gate.py line 41, blender/berries/b0592_strip_ansi",
    "Your notes": ""
   }
  },
  {
   "id": "C110",
   "source": "fn:livingingroups/animal2vec:nn/modalities/base.py#L492:get_annealed_rate",
   "target": "fn:xandergos/terrain-diffusion:terrain_diffusion/training/trainers/gan.py#L15:linear_warmup",
   "repository_a": "livingingroups/animal2vec",
   "repository_b": "xandergos/terrain-diffusion",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C110"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C110",
    "Kind": "Same calculation",
    "Repo A": "livingingroups/animal2vec",
    "Function A": "get_annealed_rate",
    "Shelf A": "Animal acoustics",
    "Repo B": "xandergos/terrain-diffusion",
    "Function B": "linear_warmup",
    "Shelf B": "Procedural and generated worlds",
    "What they share": "A setting that moves steadily from a start value to an end value over a number of training steps, then stays.",
    "Plug together as-is?": "Yes.",
    "What was checked": "From 0.1 to 1.0, at step 250 of 1000, both give 0.325.",
    "Why it matters": "Teaching a network animal sounds and teaching one to invent terrain use the same ramp.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "nn/modalities/base.py line 492, blender/berries/b2579_get_annealed_rate",
    "Source B": "terrain_diffusion/training/trainers/gan.py line 15, blender/berries/b3958_linear_warmup",
    "Your notes": ""
   }
  },
  {
   "id": "C111",
   "source": "fn:DarkGeekMS/artistic-style-transfer-using-texture-synthesis:utils/segment.py#L83:cross",
   "target": "fn:hopechen067/MapStage:mapstage/tuner/scripts/simplify-landcover-globe.mjs#L168:orient",
   "repository_a": "DarkGeekMS/artistic-style-transfer-using-texture-synthesis",
   "repository_b": "hopechen067/MapStage",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C111"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C111",
    "Kind": "Same calculation",
    "Repo A": "DarkGeekMS/artistic-style-transfer-using-texture-synthesis",
    "Function A": "cross",
    "Shelf A": "Textures and materials",
    "Repo B": "hopechen067/MapStage",
    "Function B": "orient",
    "Shelf B": "Historic cartography",
    "What they share": "Whether three points turn left, turn right or lie in a line.",
    "Plug together as-is?": "Yes.",
    "What was checked": "(0,0), (1,0), (0,1) gives 1, a left turn, in both.",
    "Why it matters": "A style-transfer project's image-segmenting code and a map simplifier rest on the same test.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "utils/segment.py line 83, blender/berries/b0150_cross",
    "Source B": "mapstage/tuner/scripts/simplify-landcover-globe.mjs line 168, blender/berries/b5206_orient",
    "Your notes": ""
   }
  },
  {
   "id": "C112",
   "source": "fn:fatiando/fatiando:fatiando/utils.py#L508:gaussian",
   "target": "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/utils/optimization.py#L53:gaussian_1d",
   "repository_a": "fatiando/fatiando",
   "repository_b": "mesoSPIM/mesoSPIM-control",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C112"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C112",
    "Kind": "Same quantity, different convention",
    "Repo A": "fatiando/fatiando",
    "Function A": "gaussian",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "mesoSPIM/mesoSPIM-control",
    "Function B": "gaussian_1d",
    "Shelf B": "Microscopy & small worlds",
    "What they share": "A bell curve of a given centre and width.",
    "Plug together as-is?": "No. They mean different things by the width. The same number makes the first curve narrower by a factor of the square root of 2.",
    "What was checked": "One unit from the centre with width 1, the first gives 0.36788 and the second 0.60653. The second matches the first only when its width is divided by 1.4142.",
    "Why it matters": "A geophysics library's 'std' is not the standard deviation the name suggests; the microscope software's 'sigma' is. Fitting with one and reporting with the other would be out by 41 percent.",
    "Found by": "Behaviour search: same answers on most inputs, not all",
    "Checked": "Run 2026-11-28",
    "Source A": "fatiando/utils.py line 508, blender/berries/b1826_gaussian",
    "Source B": "mesoSPIM/src/utils/optimization.py line 53, blender/berries/b2728_gaussian_1d",
    "Your notes": ""
   }
  },
  {
   "id": "C113",
   "source": "fn:oscillr/LRRY:lrry/web/editor/proto.js#L9:v14",
   "target": "fn:hunterxiong2026/fm1-felucca-editor-2026:scripts/felucca_link.py#L238:v14enc",
   "repository_a": "oscillr/LRRY",
   "repository_b": "hunterxiong2026/fm1-felucca-editor-2026",
   "kind": "Same calculation",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C113"
   },
   "plug": "yes",
   "cross_shelf": false,
   "cross_language": true,
   "record": {
    "ID": "C113",
    "Kind": "Same calculation",
    "Repo A": "oscillr/LRRY",
    "Function A": "v14",
    "Shelf A": "Small synthesizers and circuits",
    "Repo B": "hunterxiong2026/fm1-felucca-editor-2026",
    "Function B": "v14enc",
    "Shelf B": "Small synthesizers and circuits",
    "What they share": "A setting from -8192 to 8191 packed into the two 7-bit pieces a MIDI message can carry.",
    "Plug together as-is?": "Yes.",
    "What was checked": "100 becomes [100, 64] in both.",
    "Why it matters": "Two editors for small synthesizers, one in JavaScript and one in Python, speaking the same wire format.",
    "Found by": "Behaviour search: same answers on 24 shared inputs",
    "Checked": "Run 2026-11-28",
    "Source A": "lrry/web/editor/proto.js line 9, blender/berries/b5523_v14",
    "Source B": "scripts/felucca_link.py line 238, blender/berries/b2187_v14enc",
    "Your notes": ""
   }
  },
  {
   "id": "C114",
   "source": "fn:agilescientific/in-bruges:notebooks_dev/Wedges_and_sigmoids_from_logs.ipynb:sigmoid",
   "target": "fn:angrysky56/mycelium_network:examples/archive/hybrid_example_fixed.py#L28:sigmoid",
   "repository_a": "agilescientific/in-bruges",
   "repository_b": "angrysky56/mycelium_network",
   "kind": "Same word, different quantity",
   "direction": "none",
   "data_flow": false,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C114"
   },
   "plug": "no",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C114",
    "Kind": "Same word, different quantity",
    "Repo A": "agilescientific/in-bruges",
    "Function A": "sigmoid",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "angrysky56/mycelium_network",
    "Function B": "sigmoid",
    "Shelf B": "Animal surveillance, plants and living-world computation",
    "What they share": "The name sigmoid.",
    "Plug together as-is?": "No. The first is twice the second.",
    "What was checked": "At 0 the first gives 1.0 and the second 0.5; at 2 they give 1.7616 and 0.8808.",
    "Why it matters": "The first's comment calls it the logistic function, which runs from 0 to 1; its code runs from 0 to 2. It lives in a development notebook, so it may be deliberate.",
    "Found by": "Behaviour search: answers differ by one constant factor",
    "Checked": "Run 2026-11-28",
    "Source A": "notebooks_dev/Wedges_and_sigmoids_from_logs.ipynb (notebook), blender/berries/b0944_sigmoid",
    "Source B": "examples/archive/hybrid_example_fixed.py line 28, blender/berries/b1073_sigmoid",
    "Your notes": ""
   }
  },
  {
   "id": "C115",
   "source": "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
   "target": "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
   "repository_a": "touchbr/Graphite",
   "repository_b": "choisuyeon/sawh",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C115"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C115",
    "Kind": "Inverse pair",
    "Repo A": "touchbr/Graphite",
    "Function A": "srgb_channel_to_linear",
    "Shelf A": "Molecular shapes and crystal lattices",
    "Repo B": "choisuyeon/sawh",
    "Function B": "srgb_lin2gamma",
    "Shelf B": "Optical computing and holograms",
    "What they share": "A screen colour value and the physical amount of light it stands for (the sRGB curve, both directions).",
    "Plug together as-is?": "Yes.",
    "What was checked": "0.5 becomes 0.21404 and comes back as 0.5; 0.02 becomes 0.00155 and comes back as 0.02.",
    "Why it matters": "A molecule viewer undoes the screen's brightness curve and a hologram display puts it back on, each with the same published constants.",
    "Found by": "Behaviour search: one undoes the other",
    "Checked": "Run 2026-11-28",
    "Source A": "scripts/soften_colormap.py line 180, blender/berries/b3827_srgb_channel_to_linear",
    "Source B": "utils/utils.py line 63, blender/berries/b1352_srgb_lin2gamma",
    "Your notes": ""
   }
  },
  {
   "id": "C116",
   "source": "fn:lemmingapex/N-bodyGravitySimulation:planets.js#L505:componentToHex",
   "target": "fn:nforrester/NexPlane:nexstar.py#L71:from_hex",
   "repository_a": "lemmingapex/N-bodyGravitySimulation",
   "repository_b": "nforrester/NexPlane",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C116"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": true,
   "record": {
    "ID": "C116",
    "Kind": "Inverse pair",
    "Repo A": "lemmingapex/N-bodyGravitySimulation",
    "Function A": "componentToHex",
    "Shelf A": "Physics and space without tidy answers",
    "Repo B": "nforrester/NexPlane",
    "Function B": "from_hex",
    "Shelf B": "Satellites and orbital systems",
    "What they share": "A whole number written in hexadecimal, and read back.",
    "Plug together as-is?": "Yes.",
    "What was checked": "171 becomes ab and comes back as 171; 7 becomes 07 and comes back as 7.",
    "Why it matters": "A gravity simulation writes a colour channel as two hexadecimal digits, the same form the second reads its device replies in, across JavaScript and Python.",
    "Found by": "Behaviour search: one undoes the other",
    "Checked": "Run 2026-11-28",
    "Source A": "planets.js line 505, blender/berries/b5254_componentToHex",
    "Source B": "nexstar.py line 71, blender/berries/b2822_from_hex",
    "Your notes": ""
   }
  },
  {
   "id": "C117",
   "source": "fn:MercuryWorkshop/shipwrecked-pcb:announcement-sender/ellipticcurve/utils/binary.py#L5:hexFromInt",
   "target": "fn:nforrester/NexPlane:nexstar.py#L71:from_hex",
   "repository_a": "MercuryWorkshop/shipwrecked-pcb",
   "repository_b": "nforrester/NexPlane",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C117"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C117",
    "Kind": "Inverse pair",
    "Repo A": "MercuryWorkshop/shipwrecked-pcb",
    "Function A": "hexFromInt",
    "Shelf A": "Shipwrecks and maritime ghosts",
    "Repo B": "nforrester/NexPlane",
    "Function B": "from_hex",
    "Shelf B": "Satellites and orbital systems",
    "What they share": "A whole number written in hexadecimal, and read back.",
    "Plug together as-is?": "Yes.",
    "What was checked": "440 becomes 01b8 and comes back as 440.",
    "Why it matters": "The first sits in a cryptography library carried inside the shipwrecked-pcb project; the second is in a file named for a make of telescope mount.",
    "Found by": "Behaviour search: one undoes the other",
    "Checked": "Run 2026-11-28",
    "Source A": "announcement-sender/ellipticcurve/utils/binary.py line 5, blender/berries/b0527_hexFromInt",
    "Source B": "nexstar.py line 71, blender/berries/b2822_from_hex",
    "Your notes": ""
   }
  },
  {
   "id": "C118",
   "source": "fn:hunterxiong2026/fm1-felucca-editor-2026:scripts/felucca_link.py#L238:v14enc",
   "target": "fn:oscillr/LRRY:lrry/web/editor/proto.js#L10:rv14",
   "repository_a": "hunterxiong2026/fm1-felucca-editor-2026",
   "repository_b": "oscillr/LRRY",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C118"
   },
   "plug": "yes",
   "cross_shelf": false,
   "cross_language": true,
   "record": {
    "ID": "C118",
    "Kind": "Inverse pair",
    "Repo A": "hunterxiong2026/fm1-felucca-editor-2026",
    "Function A": "v14enc",
    "Shelf A": "Small synthesizers and circuits",
    "Repo B": "oscillr/LRRY",
    "Function B": "rv14",
    "Shelf B": "Small synthesizers and circuits",
    "What they share": "A setting from -8192 to 8191 packed into two 7-bit pieces for a MIDI message, and unpacked.",
    "Plug together as-is?": "Yes.",
    "What was checked": "-300 becomes [84, 61] and comes back as -300; 8191 becomes [127, 127] and comes back as 8191.",
    "Why it matters": "A Python editor for one small synthesizer packs values that a JavaScript editor for another unpacks exactly.",
    "Found by": "Behaviour search: one undoes the other",
    "Checked": "Run 2026-11-28",
    "Source A": "scripts/felucca_link.py line 238, blender/berries/b2187_v14enc",
    "Source B": "lrry/web/editor/proto.js line 10, blender/berries/b5524_rv14",
    "Your notes": ""
   }
  },
  {
   "id": "C119",
   "source": "fn:oscillr/LRRY:lrry/web/editor/proto.js#L11:asc",
   "target": "fn:marksweiss/tastywaves:tools/web/vwlink.js#L60:latin1",
   "repository_a": "oscillr/LRRY",
   "repository_b": "marksweiss/tastywaves",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C119"
   },
   "plug": "yes",
   "cross_shelf": false,
   "cross_language": false,
   "record": {
    "ID": "C119",
    "Kind": "Inverse pair",
    "Repo A": "oscillr/LRRY",
    "Function A": "asc",
    "Shelf A": "Small synthesizers and circuits",
    "Repo B": "marksweiss/tastywaves",
    "Function B": "latin1",
    "Shelf B": "Small synthesizers and circuits",
    "What they share": "Text turned into a list of character numbers, and back into text.",
    "Plug together as-is?": "Yes for plain English letters. The first keeps only 7 bits of each character, so accents are lost.",
    "What was checked": "moth becomes [109, 111, 116, 104] and comes back as moth. café comes back as cafi.",
    "Why it matters": "Two synthesizer tools naming patches over a wire that only carries 7-bit numbers.",
    "Found by": "Behaviour search: one undoes the other",
    "Checked": "Run 2026-11-28",
    "Source A": "lrry/web/editor/proto.js line 11, blender/berries/b5525_asc",
    "Source B": "tools/web/vwlink.js line 60, blender/berries/b5375_latin1",
    "Your notes": ""
   }
  },
  {
   "id": "C120",
   "source": "fn:Kitware/light-viz:bin/light-viz-cli.js#L15:quotePath",
   "target": "fn:superstar54/weas:src/io/parserXYZ.js#L6:unquote",
   "repository_a": "Kitware/light-viz",
   "repository_b": "superstar54/weas",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C120"
   },
   "plug": "yes",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C120",
    "Kind": "Inverse pair",
    "Repo A": "Kitware/light-viz",
    "Function A": "quotePath",
    "Shelf A": "Scientific visualizations",
    "Repo B": "superstar54/weas",
    "Function B": "unquote",
    "Shelf B": "Molecular shapes and crystal lattices",
    "What they share": "Text put inside double quotes, and taken out again.",
    "Plug together as-is?": "Yes.",
    "What was checked": "my file.xyz becomes \"my file.xyz\" and comes back as my file.xyz.",
    "Why it matters": "A visualisation tool quotes a file path for the command line; a molecule viewer strips quotes when it reads a structure file.",
    "Found by": "Behaviour search: one undoes the other",
    "Checked": "Run 2026-11-28",
    "Source A": "bin/light-viz-cli.js line 15, blender/berries/b4270_quotePath",
    "Source B": "src/io/parserXYZ.js line 6, blender/berries/b6005_unquote",
    "Your notes": ""
   }
  },
  {
   "id": "C121",
   "source": "fn:pyrocko/pyrocko:src/util.py#L2942:qjoin_s",
   "target": "fn:Molara-Lab/Molara:src/molara/structure/io/importer_crystal.py#L24:robust_split",
   "repository_a": "pyrocko/pyrocko",
   "repository_b": "Molara-Lab/Molara",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "data_flow": true,
   "evidence": {
    "status": "run",
    "date": "2026-11-28",
    "record": "C121"
   },
   "plug": "conditional",
   "cross_shelf": true,
   "cross_language": false,
   "record": {
    "ID": "C121",
    "Kind": "Inverse pair",
    "Repo A": "pyrocko/pyrocko",
    "Function A": "qjoin_s",
    "Shelf A": "Earthquakes and seismic tools",
    "Repo B": "Molara-Lab/Molara",
    "Function B": "robust_split",
    "Shelf B": "Molecular shapes and crystal lattices",
    "What they share": "A list of words joined into one line with spaces, and split again.",
    "Plug together as-is?": "Only while no word contains a space or a quote. The first protects such words with quotes, which the second does not understand.",
    "What was checked": "['55', 'Tehran', '6.1'] becomes '55 Tehran 6.1' and comes back the same. ['55', \"Sparrow's Island\"] comes back as three broken pieces.",
    "Why it matters": "An earthquake toolkit writes lines carefully enough to survive spaces; a crystal-file reader splits them the simple way. They agree until the first awkward place name.",
    "Found by": "Behaviour search: one undoes the other",
    "Checked": "Run 2026-11-28",
    "Source A": "src/util.py line 2942, blender/berries/b3262_qjoin_s",
    "Source B": "src/molara/structure/io/importer_crystal.py line 24, blender/berries/b0540_robust_split",
    "Your notes": ""
   }
  }
 ],
 "repository_edges": [
  {
   "id": "R:AkshayTallikar/software-archaeology|rabbit-ear/rabbit-ear|Same word, different quantity",
   "source": "repo:AkshayTallikar/software-archaeology",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "Same word, different quantity",
   "direction": "none",
   "records": [
    "C059"
   ]
  },
  {
   "id": "R:Alfredredbird/Open-Wrecks|aradfarahani/Seismology|Same calculation",
   "source": "repo:Alfredredbird/Open-Wrecks",
   "target": "repo:aradfarahani/Seismology",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C047"
   ]
  },
  {
   "id": "R:Alfredredbird/Open-Wrecks|xumi1993/seispy|Feeds directly",
   "source": "repo:Alfredredbird/Open-Wrecks",
   "target": "repo:xumi1993/seispy",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C048"
   ]
  },
  {
   "id": "R:AshivDhondea/Satellite_Ground_Track_Plotting_Python|ericmjl/nxviz|Same calculation",
   "source": "repo:AshivDhondea/Satellite_Ground_Track_Plotting_Python",
   "target": "repo:ericmjl/nxviz",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C090"
   ]
  },
  {
   "id": "R:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial|franklinbaldo/digicomp|Same calculation",
   "source": "repo:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
   "target": "repo:franklinbaldo/digicomp",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C060"
   ]
  },
  {
   "id": "R:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial|mtomasini/PytheasSimulator|Same calculation",
   "source": "repo:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
   "target": "repo:mtomasini/PytheasSimulator",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C064"
   ]
  },
  {
   "id": "R:Chienlin1014/Orrery|franklinbaldo/digicomp|Same calculation",
   "source": "repo:Chienlin1014/Orrery",
   "target": "repo:franklinbaldo/digicomp",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C061"
   ]
  },
  {
   "id": "R:Chienlin1014/Orrery|pyrocko/pyrocko|Same quantity, different convention",
   "source": "repo:Chienlin1014/Orrery",
   "target": "repo:pyrocko/pyrocko",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C062"
   ]
  },
  {
   "id": "R:DarkGeekMS/artistic-style-transfer-using-texture-synthesis|hopechen067/MapStage|Same calculation",
   "source": "repo:DarkGeekMS/artistic-style-transfer-using-texture-synthesis",
   "target": "repo:hopechen067/MapStage",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C111"
   ]
  },
  {
   "id": "R:Evolving-AI-Lab/synthesizing|seisbench/seisbench|Same calculation",
   "source": "repo:Evolving-AI-Lab/synthesizing",
   "target": "repo:seisbench/seisbench",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C082"
   ]
  },
  {
   "id": "R:GRiMMBIENT/grimm|timsainb/noisereduce|Feeds directly",
   "source": "repo:GRiMMBIENT/grimm",
   "target": "repo:timsainb/noisereduce",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C052"
   ]
  },
  {
   "id": "R:GeoBen93/Viscosity_of_magmatic_melts|patrickscottbest/balloonwars|Feeds directly",
   "source": "repo:GeoBen93/Viscosity_of_magmatic_melts",
   "target": "repo:patrickscottbest/balloonwars",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C055"
   ]
  },
  {
   "id": "R:IceCreamYou/THREE.Terrain|alexteachey/MoonPy|Same calculation",
   "source": "repo:IceCreamYou/THREE.Terrain",
   "target": "repo:alexteachey/MoonPy",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C068"
   ]
  },
  {
   "id": "R:JonnyCarter/Delivery-Archaeology|xdas-dev/xdas|Same calculation",
   "source": "repo:JonnyCarter/Delivery-Archaeology",
   "target": "repo:xdas-dev/xdas",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C092"
   ]
  },
  {
   "id": "R:KilledByAPixel/VirtualPlotter|tferr/hIPNAT|Same calculation",
   "source": "repo:KilledByAPixel/VirtualPlotter",
   "target": "repo:tferr/hIPNAT",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C085"
   ]
  },
  {
   "id": "R:Kitware/light-viz|superstar54/weas|Inverse pair",
   "source": "repo:Kitware/light-viz",
   "target": "repo:superstar54/weas",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C120"
   ]
  },
  {
   "id": "R:MGross21/armctl|ericmjl/nxviz|Same calculation",
   "source": "repo:MGross21/armctl",
   "target": "repo:ericmjl/nxviz",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C042"
   ]
  },
  {
   "id": "R:MZaFaRM/TheLifeOfPy|nu-radio/radiotools|Same word, different quantity",
   "source": "repo:MZaFaRM/TheLifeOfPy",
   "target": "repo:nu-radio/radiotools",
   "kind": "Same word, different quantity",
   "direction": "none",
   "records": [
    "C037"
   ]
  },
  {
   "id": "R:MZaFaRM/TheLifeOfPy|rabbit-ear/rabbit-ear|Same calculation",
   "source": "repo:MZaFaRM/TheLifeOfPy",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C027"
   ]
  },
  {
   "id": "R:Ma-Weber/Tutorial-Deconvolution|adjtomo/pysep|Same calculation",
   "source": "repo:Ma-Weber/Tutorial-Deconvolution",
   "target": "repo:adjtomo/pysep",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C107"
   ]
  },
  {
   "id": "R:MercuryWorkshop/shipwrecked-pcb|nforrester/NexPlane|Inverse pair",
   "source": "repo:MercuryWorkshop/shipwrecked-pcb",
   "target": "repo:nforrester/NexPlane",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C117"
   ]
  },
  {
   "id": "R:NCAR/music-box-interactive|TerjeRu/orrery|Feeds directly",
   "source": "repo:NCAR/music-box-interactive",
   "target": "repo:TerjeRu/orrery",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C012"
   ]
  },
  {
   "id": "R:NCAR/music-box-interactive|agilescientific/bruges|Same quantity, different convention",
   "source": "repo:NCAR/music-box-interactive",
   "target": "repo:agilescientific/bruges",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C013"
   ]
  },
  {
   "id": "R:NCAR/music-box-interactive|cepdnaclk/e19-3yp-beehive-monitoring-system|Same quantity, different convention",
   "source": "repo:NCAR/music-box-interactive",
   "target": "repo:cepdnaclk/e19-3yp-beehive-monitoring-system",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C014"
   ]
  },
  {
   "id": "R:SafeRoboticsLab/VBD|computational-imaging/neural-3d-holography|Same calculation",
   "source": "repo:SafeRoboticsLab/VBD",
   "target": "repo:computational-imaging/neural-3d-holography",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C091"
   ]
  },
  {
   "id": "R:WebOrigami/origami|NDilanka/orrery|Inverse pair",
   "source": "repo:WebOrigami/origami",
   "target": "repo:NDilanka/orrery",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C109"
   ]
  },
  {
   "id": "R:adjtomo/pysep|pyrocko/pyrocko|Same quantity, different convention",
   "source": "repo:adjtomo/pysep",
   "target": "repo:pyrocko/pyrocko",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C051"
   ]
  },
  {
   "id": "R:agilescientific/bruges|interactive-sonification/pya|Same calculation",
   "source": "repo:agilescientific/bruges",
   "target": "repo:interactive-sonification/pya",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C101"
   ]
  },
  {
   "id": "R:agilescientific/bruges|xumi1993/seispy|Same calculation",
   "source": "repo:agilescientific/bruges",
   "target": "repo:xumi1993/seispy",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C104"
   ]
  },
  {
   "id": "R:agilescientific/in-bruges|angrysky56/mycelium_network|Same word, different quantity",
   "source": "repo:agilescientific/in-bruges",
   "target": "repo:angrysky56/mycelium_network",
   "kind": "Same word, different quantity",
   "direction": "none",
   "records": [
    "C114"
   ]
  },
  {
   "id": "R:agilescientific/in-bruges|fatiando/fatiando|Same calculation",
   "source": "repo:agilescientific/in-bruges",
   "target": "repo:fatiando/fatiando",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C105"
   ]
  },
  {
   "id": "R:alexteachey/MoonPy|fatiando/fatiando|Same word, different quantity",
   "source": "repo:alexteachey/MoonPy",
   "target": "repo:fatiando/fatiando",
   "kind": "Same word, different quantity",
   "direction": "none",
   "records": [
    "C015"
   ]
  },
  {
   "id": "R:alexteachey/MoonPy|jessemelpolio/non-stationary_texture_syn|Same calculation",
   "source": "repo:alexteachey/MoonPy",
   "target": "repo:jessemelpolio/non-stationary_texture_syn",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C069"
   ]
  },
  {
   "id": "R:alexteachey/MoonPy|spacetelescope/jwst_coronagraph_visibility|Same word, different quantity",
   "source": "repo:alexteachey/MoonPy",
   "target": "repo:spacetelescope/jwst_coronagraph_visibility",
   "kind": "Same word, different quantity",
   "direction": "none",
   "records": [
    "C016"
   ]
  },
  {
   "id": "R:amacias/octo-vave|synetica/enlink-decoder|Same calculation",
   "source": "repo:amacias/octo-vave",
   "target": "repo:synetica/enlink-decoder",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C056"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|brodeau/gonzag|Same quantity, different convention",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:brodeau/gonzag",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C022"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|hvasbath/beat|Same quantity, different convention",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:hvasbath/beat",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C002"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|lmizrahi/etas|Same quantity, different convention",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:lmizrahi/etas",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C024"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|mbeher2200/DarkHours|Same calculation",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:mbeher2200/DarkHours",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C001"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|mnky9800n/Python-course-materials-for-seismology-students|Same quantity, different convention",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:mnky9800n/Python-course-materials-for-seismology-students",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C065"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|mtomasini/PytheasSimulator|Feeds directly",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:mtomasini/PytheasSimulator",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C045"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|muhammadfahas/lautscan|Feeds directly",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:muhammadfahas/lautscan",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C044"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|nu-radio/radiotools|Same quantity, different convention",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:nu-radio/radiotools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C003"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|paudetseis/RfPy|Same calculation",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:paudetseis/RfPy",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C019"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|rsamer/lightning-radar|Same calculation",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:rsamer/lightning-radar",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C020"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|seisman/HinetPy|Same quantity, different convention",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:seisman/HinetPy",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C023"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|strangeloopcanon/paleontology_analytics|Same calculation",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:strangeloopcanon/paleontology_analytics",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C021"
   ]
  },
  {
   "id": "R:aradfarahani/Seismology|waidyanatha/openeew-seismology|Same quantity, different convention",
   "source": "repo:aradfarahani/Seismology",
   "target": "repo:waidyanatha/openeew-seismology",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C073"
   ]
  },
  {
   "id": "R:bqpseismology/seismology|nu-radio/radiotools|Same calculation",
   "source": "repo:bqpseismology/seismology",
   "target": "repo:nu-radio/radiotools",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C005"
   ]
  },
  {
   "id": "R:brodeau/gonzag|rsamer/lightning-radar|Same quantity, different convention",
   "source": "repo:brodeau/gonzag",
   "target": "repo:rsamer/lightning-radar",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C071"
   ]
  },
  {
   "id": "R:choisuyeon/sawh|touchbr/Graphite|Same calculation",
   "source": "repo:choisuyeon/sawh",
   "target": "repo:touchbr/Graphite",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C086"
   ]
  },
  {
   "id": "R:clips/pattern|isi-vista/VistaOCR|Same calculation",
   "source": "repo:clips/pattern",
   "target": "repo:isi-vista/VistaOCR",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C084"
   ]
  },
  {
   "id": "R:david-rx/BioLingual|mesoSPIM/mesoSPIM-control|Same quantity, different convention",
   "source": "repo:david-rx/BioLingual",
   "target": "repo:mesoSPIM/mesoSPIM-control",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C079"
   ]
  },
  {
   "id": "R:david-rx/BioLingual|timsainb/noisereduce|Same calculation",
   "source": "repo:david-rx/BioLingual",
   "target": "repo:timsainb/noisereduce",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C078"
   ]
  },
  {
   "id": "R:davofis/computational_seismology|nu-radio/radiotools|Same quantity, different convention",
   "source": "repo:davofis/computational_seismology",
   "target": "repo:nu-radio/radiotools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C017"
   ]
  },
  {
   "id": "R:ericmjl/nxviz|PlotterClub/penplotPlayground|Inverse pair",
   "source": "repo:ericmjl/nxviz",
   "target": "repo:PlotterClub/penplotPlayground",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C043"
   ]
  },
  {
   "id": "R:ericmjl/nxviz|guaix-ucm/megara-tools|Same quantity, different convention",
   "source": "repo:ericmjl/nxviz",
   "target": "repo:guaix-ucm/megara-tools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C008"
   ]
  },
  {
   "id": "R:ericmjl/nxviz|muhammadfahas/lautscan|Same quantity, different convention",
   "source": "repo:ericmjl/nxviz",
   "target": "repo:muhammadfahas/lautscan",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C038"
   ]
  },
  {
   "id": "R:ericmjl/nxviz|rabbit-ear/rabbit-ear|Inverse pair",
   "source": "repo:ericmjl/nxviz",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C007"
   ]
  },
  {
   "id": "R:ericmjl/nxviz|rabbit-ear/rabbit-ear|Same calculation",
   "source": "repo:ericmjl/nxviz",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C067"
   ]
  },
  {
   "id": "R:farjon/insect_detection|marksweiss/tastywaves|Same calculation",
   "source": "repo:farjon/insect_detection",
   "target": "repo:marksweiss/tastywaves",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C088"
   ]
  },
  {
   "id": "R:fatiando/fatiando|holodyne/slmsuite|Same calculation",
   "source": "repo:fatiando/fatiando",
   "target": "repo:holodyne/slmsuite",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C099"
   ]
  },
  {
   "id": "R:fatiando/fatiando|mesoSPIM/mesoSPIM-control|Same quantity, different convention",
   "source": "repo:fatiando/fatiando",
   "target": "repo:mesoSPIM/mesoSPIM-control",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C112"
   ]
  },
  {
   "id": "R:fatiando/fatiando|nu-radio/radiotools|Same quantity, different convention",
   "source": "repo:fatiando/fatiando",
   "target": "repo:nu-radio/radiotools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C010"
   ]
  },
  {
   "id": "R:fatiando/fatiando|tjyank/orrery-tui|Same calculation",
   "source": "repo:fatiando/fatiando",
   "target": "repo:tjyank/orrery-tui",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C066"
   ]
  },
  {
   "id": "R:glumpy/glumpy|hvasbath/beat|Same quantity, different convention",
   "source": "repo:glumpy/glumpy",
   "target": "repo:hvasbath/beat",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C006"
   ]
  },
  {
   "id": "R:glumpy/glumpy|rabbit-ear/rabbit-ear|Same quantity, different convention",
   "source": "repo:glumpy/glumpy",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C080"
   ]
  },
  {
   "id": "R:glumpy/glumpy|xaviermouy/ecosound|Same word, different quantity",
   "source": "repo:glumpy/glumpy",
   "target": "repo:xaviermouy/ecosound",
   "kind": "Same word, different quantity",
   "direction": "none",
   "records": [
    "C102"
   ]
  },
  {
   "id": "R:hopechen067/MapStage|pyrocko/pyrocko|Same calculation",
   "source": "repo:hopechen067/MapStage",
   "target": "repo:pyrocko/pyrocko",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C103"
   ]
  },
  {
   "id": "R:hunterxiong2026/fm1-felucca-editor-2026|oscillr/LRRY|Inverse pair",
   "source": "repo:hunterxiong2026/fm1-felucca-editor-2026",
   "target": "repo:oscillr/LRRY",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C118"
   ]
  },
  {
   "id": "R:hunterxiong2026/fm1-felucca-editor-2026|oscillr/LRRY|Same calculation",
   "source": "repo:hunterxiong2026/fm1-felucca-editor-2026",
   "target": "repo:oscillr/LRRY",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C113"
   ]
  },
  {
   "id": "R:hvasbath/beat|nu-radio/radiotools|Same calculation",
   "source": "repo:hvasbath/beat",
   "target": "repo:nu-radio/radiotools",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C004"
   ]
  },
  {
   "id": "R:ideoforms/isobar|jb3/meeple|Same quantity, different convention",
   "source": "repo:ideoforms/isobar",
   "target": "repo:jb3/meeple",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C074"
   ]
  },
  {
   "id": "R:ideoforms/isobar|morganjwilliams/exploratory-geochemistry|Same calculation",
   "source": "repo:ideoforms/isobar",
   "target": "repo:morganjwilliams/exploratory-geochemistry",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C096"
   ]
  },
  {
   "id": "R:ideoforms/isobar|nu-radio/radiotools|Same quantity, different convention",
   "source": "repo:ideoforms/isobar",
   "target": "repo:nu-radio/radiotools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C075"
   ]
  },
  {
   "id": "R:interactive-sonification/pya|lmizrahi/etas|Same word, different quantity",
   "source": "repo:interactive-sonification/pya",
   "target": "repo:lmizrahi/etas",
   "kind": "Same word, different quantity",
   "direction": "none",
   "records": [
    "C094"
   ]
  },
  {
   "id": "R:interactive-sonification/pya|seisbench/seisbench|Same calculation",
   "source": "repo:interactive-sonification/pya",
   "target": "repo:seisbench/seisbench",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C081"
   ]
  },
  {
   "id": "R:isi-vista/VistaOCR|jackson-waschura/bioacoustic-detection|Same calculation",
   "source": "repo:isi-vista/VistaOCR",
   "target": "repo:jackson-waschura/bioacoustic-detection",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C083"
   ]
  },
  {
   "id": "R:jb3/meeple|muhammadfahas/lautscan|Same calculation",
   "source": "repo:jb3/meeple",
   "target": "repo:muhammadfahas/lautscan",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C106"
   ]
  },
  {
   "id": "R:jojin1709/motion-canvas-studio-|rabbit-ear/rabbit-ear|Same quantity, different convention",
   "source": "repo:jojin1709/motion-canvas-studio-",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C028"
   ]
  },
  {
   "id": "R:kaist-ami/Paint-it|nu-radio/radiotools|Same quantity, different convention",
   "source": "repo:kaist-ami/Paint-it",
   "target": "repo:nu-radio/radiotools",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C076"
   ]
  },
  {
   "id": "R:krischer/jane|xumi1993/seispy|Inverse pair",
   "source": "repo:krischer/jane",
   "target": "repo:xumi1993/seispy",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C050"
   ]
  },
  {
   "id": "R:krischer/jane|xumi1993/seispy|Same calculation",
   "source": "repo:krischer/jane",
   "target": "repo:xumi1993/seispy",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C049"
   ]
  },
  {
   "id": "R:lemmingapex/N-bodyGravitySimulation|MZaFaRM/TheLifeOfPy|Inverse pair",
   "source": "repo:lemmingapex/N-bodyGravitySimulation",
   "target": "repo:MZaFaRM/TheLifeOfPy",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C032"
   ]
  },
  {
   "id": "R:lemmingapex/N-bodyGravitySimulation|nforrester/NexPlane|Inverse pair",
   "source": "repo:lemmingapex/N-bodyGravitySimulation",
   "target": "repo:nforrester/NexPlane",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C116"
   ]
  },
  {
   "id": "R:lemmingapex/N-bodyGravitySimulation|xizhonghua/origami|Same calculation",
   "source": "repo:lemmingapex/N-bodyGravitySimulation",
   "target": "repo:xizhonghua/origami",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C029"
   ]
  },
  {
   "id": "R:livingingroups/animal2vec|xandergos/terrain-diffusion|Same calculation",
   "source": "repo:livingingroups/animal2vec",
   "target": "repo:xandergos/terrain-diffusion",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C110"
   ]
  },
  {
   "id": "R:lmizrahi/etas|marksweiss/tastywaves|Same quantity, different convention",
   "source": "repo:lmizrahi/etas",
   "target": "repo:marksweiss/tastywaves",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C095"
   ]
  },
  {
   "id": "R:mbeher2200/DarkHours|muhammadfahas/lautscan|Feeds directly",
   "source": "repo:mbeher2200/DarkHours",
   "target": "repo:muhammadfahas/lautscan",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C046"
   ]
  },
  {
   "id": "R:mbeher2200/DarkHours|muhammadfahas/lautscan|Same quantity, different convention",
   "source": "repo:mbeher2200/DarkHours",
   "target": "repo:muhammadfahas/lautscan",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C100"
   ]
  },
  {
   "id": "R:mbeher2200/DarkHours|topherchris420/nocturne|Same calculation",
   "source": "repo:mbeher2200/DarkHours",
   "target": "repo:topherchris420/nocturne",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C098"
   ]
  },
  {
   "id": "R:microsoft/SPARROW|synetica/enlink-decoder|Feeds directly",
   "source": "repo:microsoft/SPARROW",
   "target": "repo:synetica/enlink-decoder",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C057"
   ]
  },
  {
   "id": "R:mnky9800n/Python-course-materials-for-seismology-students|tjyank/orrery-tui|Same calculation",
   "source": "repo:mnky9800n/Python-course-materials-for-seismology-students",
   "target": "repo:tjyank/orrery-tui",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C041"
   ]
  },
  {
   "id": "R:mnky9800n/Python-course-materials-for-seismology-students|xumi1993/seispy|Same calculation",
   "source": "repo:mnky9800n/Python-course-materials-for-seismology-students",
   "target": "repo:xumi1993/seispy",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C009"
   ]
  },
  {
   "id": "R:movsim/traffic-simulation-de|rabbit-ear/rabbit-ear|Same quantity, different convention",
   "source": "repo:movsim/traffic-simulation-de",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C035"
   ]
  },
  {
   "id": "R:movsim/traffic-simulation-de|xizhonghua/origami|Feeds directly",
   "source": "repo:movsim/traffic-simulation-de",
   "target": "repo:xizhonghua/origami",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C036"
   ]
  },
  {
   "id": "R:muhammadfahas/lautscan|pyrocko/pyrocko|Same calculation",
   "source": "repo:muhammadfahas/lautscan",
   "target": "repo:pyrocko/pyrocko",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C063"
   ]
  },
  {
   "id": "R:nforrester/NexPlane|MGross21/armctl|Feeds directly",
   "source": "repo:nforrester/NexPlane",
   "target": "repo:MGross21/armctl",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C011"
   ]
  },
  {
   "id": "R:nu-radio/radiotools|timpol/pysoplot|Same calculation",
   "source": "repo:nu-radio/radiotools",
   "target": "repo:timpol/pysoplot",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C097"
   ]
  },
  {
   "id": "R:nu-radio/radiotools|touchbr/Graphite|Same word, different quantity",
   "source": "repo:nu-radio/radiotools",
   "target": "repo:touchbr/Graphite",
   "kind": "Same word, different quantity",
   "direction": "none",
   "records": [
    "C054"
   ]
  },
  {
   "id": "R:nu-radio/radiotools|xaviermouy/ecosound|Same quantity, different convention",
   "source": "repo:nu-radio/radiotools",
   "target": "repo:xaviermouy/ecosound",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C018"
   ]
  },
  {
   "id": "R:oscillr/LRRY|marksweiss/tastywaves|Inverse pair",
   "source": "repo:oscillr/LRRY",
   "target": "repo:marksweiss/tastywaves",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C119"
   ]
  },
  {
   "id": "R:ovro-lwa/astrowidget|tjyank/orrery-tui|Same calculation",
   "source": "repo:ovro-lwa/astrowidget",
   "target": "repo:tjyank/orrery-tui",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C039",
    "C040"
   ]
  },
  {
   "id": "R:paudetseis/RfPy|rsamer/lightning-radar|Same calculation",
   "source": "repo:paudetseis/RfPy",
   "target": "repo:rsamer/lightning-radar",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C070"
   ]
  },
  {
   "id": "R:pyrocko/pyrocko|Molara-Lab/Molara|Inverse pair",
   "source": "repo:pyrocko/pyrocko",
   "target": "repo:Molara-Lab/Molara",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C121"
   ]
  },
  {
   "id": "R:pysmo/pysmo|mbeher2200/DarkHours|Feeds directly",
   "source": "repo:pysmo/pysmo",
   "target": "repo:mbeher2200/DarkHours",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C026"
   ]
  },
  {
   "id": "R:pysmo/pysmo|muhammadfahas/lautscan|Feeds directly",
   "source": "repo:pysmo/pysmo",
   "target": "repo:muhammadfahas/lautscan",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C025"
   ]
  },
  {
   "id": "R:quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control|NDilanka/orrery|Inverse pair",
   "source": "repo:quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control",
   "target": "repo:NDilanka/orrery",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C108"
   ]
  },
  {
   "id": "R:rabbit-ear/rabbit-ear|rewonc/pastalog|Same calculation",
   "source": "repo:rabbit-ear/rabbit-ear",
   "target": "repo:rewonc/pastalog",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C087"
   ]
  },
  {
   "id": "R:rabbit-ear/rabbit-ear|timpol/pysoplot|Same calculation",
   "source": "repo:rabbit-ear/rabbit-ear",
   "target": "repo:timpol/pysoplot",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C089"
   ]
  },
  {
   "id": "R:rabbit-ear/rabbit-ear|xizhonghua/origami|Inverse pair",
   "source": "repo:rabbit-ear/rabbit-ear",
   "target": "repo:xizhonghua/origami",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C031"
   ]
  },
  {
   "id": "R:rabbit-ear/rabbit-ear|xizhonghua/origami|Same calculation",
   "source": "repo:rabbit-ear/rabbit-ear",
   "target": "repo:xizhonghua/origami",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C030"
   ]
  },
  {
   "id": "R:rewonc/pastalog|Chienlin1014/Orrery|Feeds directly",
   "source": "repo:rewonc/pastalog",
   "target": "repo:Chienlin1014/Orrery",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C034"
   ]
  },
  {
   "id": "R:rewonc/pastalog|rabbit-ear/rabbit-ear|Feeds directly",
   "source": "repo:rewonc/pastalog",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C033"
   ]
  },
  {
   "id": "R:rsamer/lightning-radar|strangeloopcanon/paleontology_analytics|Same quantity, different convention",
   "source": "repo:rsamer/lightning-radar",
   "target": "repo:strangeloopcanon/paleontology_analytics",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C072"
   ]
  },
  {
   "id": "R:simon0302010/shipwrecked-badge-meshtastic|xdas-dev/xdas|Same calculation",
   "source": "repo:simon0302010/shipwrecked-badge-meshtastic",
   "target": "repo:xdas-dev/xdas",
   "kind": "Same calculation",
   "direction": "none",
   "records": [
    "C093"
   ]
  },
  {
   "id": "R:tjyank/orrery-tui|topherchris420/nocturne|Same quantity, different convention",
   "source": "repo:tjyank/orrery-tui",
   "target": "repo:topherchris420/nocturne",
   "kind": "Same quantity, different convention",
   "direction": "none",
   "records": [
    "C077"
   ]
  },
  {
   "id": "R:touchbr/Graphite|Flowm/satvis|Feeds directly",
   "source": "repo:touchbr/Graphite",
   "target": "repo:Flowm/satvis",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C053"
   ]
  },
  {
   "id": "R:touchbr/Graphite|choisuyeon/sawh|Inverse pair",
   "source": "repo:touchbr/Graphite",
   "target": "repo:choisuyeon/sawh",
   "kind": "Inverse pair",
   "direction": "A_then_B",
   "records": [
    "C115"
   ]
  },
  {
   "id": "R:ymatterlab/ycrystal|Augtumn/IsoLeadToolkit|Feeds directly",
   "source": "repo:ymatterlab/ycrystal",
   "target": "repo:Augtumn/IsoLeadToolkit",
   "kind": "Feeds directly",
   "direction": "A_to_B",
   "records": [
    "C058"
   ]
  }
 ],
 "membership": [
  {
   "source": "fn:AkshayTallikar/software-archaeology:archaeology/infer/catalog.py#L54:endpoint_key_for",
   "target": "repo:AkshayTallikar/software-archaeology",
   "kind": "defined in"
  },
  {
   "source": "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance",
   "target": "repo:Alfredredbird/Open-Wrecks",
   "kind": "defined in"
  },
  {
   "source": "fn:AshivDhondea/Satellite_Ground_Track_Plotting_Python:AstroFunctions.py#L43:fnZeroTo2Pi",
   "target": "repo:AshivDhondea/Satellite_Ground_Track_Plotting_Python",
   "kind": "defined in"
  },
  {
   "source": "fn:Augtumn/IsoLeadToolkit:application/use_cases/export_image.py#L198:mm_to_inch",
   "target": "repo:Augtumn/IsoLeadToolkit",
   "kind": "defined in"
  },
  {
   "source": "fn:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial:PICK_PLACE/Python Pick and Place Files/smallest_angular_distance.py#L37:smallest_angular_distance_nolimits",
   "target": "repo:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
   "kind": "defined in"
  },
  {
   "source": "fn:Chienlin1014/Orrery:app.js#L108:withOpacity",
   "target": "repo:Chienlin1014/Orrery",
   "kind": "defined in"
  },
  {
   "source": "fn:Chienlin1014/Orrery:ephemeris.js#L27:angleDifference",
   "target": "repo:Chienlin1014/Orrery",
   "kind": "defined in"
  },
  {
   "source": "fn:DarkGeekMS/artistic-style-transfer-using-texture-synthesis:utils/segment.py#L83:cross",
   "target": "repo:DarkGeekMS/artistic-style-transfer-using-texture-synthesis",
   "kind": "defined in"
  },
  {
   "source": "fn:Evolving-AI-Lab/synthesizing:patchShow.py#L3:normalize",
   "target": "repo:Evolving-AI-Lab/synthesizing",
   "kind": "defined in"
  },
  {
   "source": "fn:Flowm/satvis:scripts/starmap/cubemap.py#L208:encode",
   "target": "repo:Flowm/satvis",
   "kind": "defined in"
  },
  {
   "source": "fn:GRiMMBIENT/grimm:tools/sampleio.py#L352:to_int16",
   "target": "repo:GRiMMBIENT/grimm",
   "kind": "defined in"
  },
  {
   "source": "fn:GeoBen93/Viscosity_of_magmatic_melts:magmatic_melt_viscosity_caluclator.ipynb:calculate_viscosity",
   "target": "repo:GeoBen93/Viscosity_of_magmatic_melts",
   "kind": "defined in"
  },
  {
   "source": "fn:IceCreamYou/THREE.Terrain:src/noise.js#L155:lerp",
   "target": "repo:IceCreamYou/THREE.Terrain",
   "kind": "defined in"
  },
  {
   "source": "fn:JonnyCarter/Delivery-Archaeology:src/delivery_archaeology/data_management.py#L51:format_bytes",
   "target": "repo:JonnyCarter/Delivery-Archaeology",
   "kind": "defined in"
  },
  {
   "source": "fn:KilledByAPixel/VirtualPlotter:code/sim.js#L4:dist",
   "target": "repo:KilledByAPixel/VirtualPlotter",
   "kind": "defined in"
  },
  {
   "source": "fn:Kitware/light-viz:bin/light-viz-cli.js#L15:quotePath",
   "target": "repo:Kitware/light-viz",
   "kind": "defined in"
  },
  {
   "source": "fn:MGross21/armctl:armctl/utils/units.py#L27:rad2deg",
   "target": "repo:MGross21/armctl",
   "kind": "defined in"
  },
  {
   "source": "fn:MZaFaRM/TheLifeOfPy:src/helper.py#L207:hex_to_rgb",
   "target": "repo:MZaFaRM/TheLifeOfPy",
   "kind": "defined in"
  },
  {
   "source": "fn:Ma-Weber/Tutorial-Deconvolution:TutorialFinal.ipynb:findnearestmatch",
   "target": "repo:Ma-Weber/Tutorial-Deconvolution",
   "kind": "defined in"
  },
  {
   "source": "fn:MercuryWorkshop/shipwrecked-pcb:announcement-sender/ellipticcurve/utils/binary.py#L5:hexFromInt",
   "target": "repo:MercuryWorkshop/shipwrecked-pcb",
   "kind": "defined in"
  },
  {
   "source": "fn:Molara-Lab/Molara:src/molara/structure/io/importer_crystal.py#L24:robust_split",
   "target": "repo:Molara-Lab/Molara",
   "kind": "defined in"
  },
  {
   "source": "fn:NCAR/music-box-interactive:src/components/Plots/temperatureUnits.js#L7:toKelvin",
   "target": "repo:NCAR/music-box-interactive",
   "kind": "defined in"
  },
  {
   "source": "fn:NDilanka/orrery:engine/orrery_loop/gate.py#L41:strip_ansi",
   "target": "repo:NDilanka/orrery",
   "kind": "defined in"
  },
  {
   "source": "fn:PlotterClub/penplotPlayground:src/stackExecutor.js#L1:degToRad",
   "target": "repo:PlotterClub/penplotPlayground",
   "kind": "defined in"
  },
  {
   "source": "fn:SafeRoboticsLab/VBD:vbd/data/data_utils.py#L57:wrap_to_pi",
   "target": "repo:SafeRoboticsLab/VBD",
   "kind": "defined in"
  },
  {
   "source": "fn:TerjeRu/orrery:ui/src/data-panel.js#L38:fmtTemp",
   "target": "repo:TerjeRu/orrery",
   "kind": "defined in"
  },
  {
   "source": "fn:WebOrigami/origami:language/src/runtime/errors.js#L109:highlightError",
   "target": "repo:WebOrigami/origami",
   "kind": "defined in"
  },
  {
   "source": "fn:adjtomo/pysep:pysep/pplot.py#L414:find_nearest",
   "target": "repo:adjtomo/pysep",
   "kind": "defined in"
  },
  {
   "source": "fn:adjtomo/pysep:pysep/utils/mt.py#L38:moment_magnitude",
   "target": "repo:adjtomo/pysep",
   "kind": "defined in"
  },
  {
   "source": "fn:agilescientific/bruges:bruges/rockphysics/fluids.py#L19:rho_water",
   "target": "repo:agilescientific/bruges",
   "kind": "defined in"
  },
  {
   "source": "fn:agilescientific/bruges:bruges/util/util.py#L180:next_pow2",
   "target": "repo:agilescientific/bruges",
   "kind": "defined in"
  },
  {
   "source": "fn:agilescientific/bruges:bruges/util/util.py#L91:rms",
   "target": "repo:agilescientific/bruges",
   "kind": "defined in"
  },
  {
   "source": "fn:agilescientific/in-bruges:notebooks_dev/Fluidsubs_from_ezygeo-ai_for_checking.ipynb:msat",
   "target": "repo:agilescientific/in-bruges",
   "kind": "defined in"
  },
  {
   "source": "fn:agilescientific/in-bruges:notebooks_dev/Wedges_and_sigmoids_from_logs.ipynb:sigmoid",
   "target": "repo:agilescientific/in-bruges",
   "kind": "defined in"
  },
  {
   "source": "fn:alexteachey/MoonPy:mp_fit.py#L41:transform_uniform",
   "target": "repo:alexteachey/MoonPy",
   "kind": "defined in"
  },
  {
   "source": "fn:alexteachey/MoonPy:mp_tools.py#L126:inc_from_impact",
   "target": "repo:alexteachey/MoonPy",
   "kind": "defined in"
  },
  {
   "source": "fn:amacias/octo-vave:web/app.js#L37:hex",
   "target": "repo:amacias/octo-vave",
   "kind": "defined in"
  },
  {
   "source": "fn:angrysky56/mycelium_network:examples/archive/hybrid_example_fixed.py#L28:sigmoid",
   "target": "repo:angrysky56/mycelium_network",
   "kind": "defined in"
  },
  {
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
   "target": "repo:aradfarahani/Seismology",
   "kind": "defined in"
  },
  {
   "source": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
   "target": "repo:aradfarahani/Seismology",
   "kind": "defined in"
  },
  {
   "source": "fn:bqpseismology/seismology:src/seismology/source.py#L107:spherical_to_cartesian",
   "target": "repo:bqpseismology/seismology",
   "kind": "defined in"
  },
  {
   "source": "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine",
   "target": "repo:brodeau/gonzag",
   "kind": "defined in"
  },
  {
   "source": "fn:cepdnaclk/e19-3yp-beehive-monitoring-system:code/backend/src/bridge/simulate.js#L141:saturationVapourPressure",
   "target": "repo:cepdnaclk/e19-3yp-beehive-monitoring-system",
   "kind": "defined in"
  },
  {
   "source": "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
   "target": "repo:choisuyeon/sawh",
   "kind": "defined in"
  },
  {
   "source": "fn:clips/pattern:pattern/metrics.py#L291:levenshtein",
   "target": "repo:clips/pattern",
   "kind": "defined in"
  },
  {
   "source": "fn:computational-imaging/neural-3d-holography:utils.py#L413:signed_ang",
   "target": "repo:computational-imaging/neural-3d-holography",
   "kind": "defined in"
  },
  {
   "source": "fn:david-rx/BioLingual:CLAP/src/laion_clap/training/data.py#L97:float32_to_int16",
   "target": "repo:david-rx/BioLingual",
   "kind": "defined in"
  },
  {
   "source": "fn:davofis/computational_seismology:Aki_Rich_sol/double_coupled.ipynb:cart2sph",
   "target": "repo:davofis/computational_seismology",
   "kind": "defined in"
  },
  {
   "source": "fn:ericmjl/nxviz:nxviz/backends/plotly_backend.py#L23:rgba_to_plotly_str",
   "target": "repo:ericmjl/nxviz",
   "kind": "defined in"
  },
  {
   "source": "fn:ericmjl/nxviz:nxviz/geometry.py#L40:correct_negative_angle",
   "target": "repo:ericmjl/nxviz",
   "kind": "defined in"
  },
  {
   "source": "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
   "target": "repo:ericmjl/nxviz",
   "kind": "defined in"
  },
  {
   "source": "fn:ericmjl/nxviz:nxviz/polcart.py#L52:to_degrees",
   "target": "repo:ericmjl/nxviz",
   "kind": "defined in"
  },
  {
   "source": "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
   "target": "repo:ericmjl/nxviz",
   "kind": "defined in"
  },
  {
   "source": "fn:farjon/insect_detection:pytorch_image_models/timm/utils/misc.py#L8:natural_key",
   "target": "repo:farjon/insect_detection",
   "kind": "defined in"
  },
  {
   "source": "fn:fatiando/fatiando:fatiando/gravmag/eqlayer.py#L264:ncoeffs",
   "target": "repo:fatiando/fatiando",
   "kind": "defined in"
  },
  {
   "source": "fn:fatiando/fatiando:fatiando/seismic/elastic_moduli.py#L52:lame_mu",
   "target": "repo:fatiando/fatiando",
   "kind": "defined in"
  },
  {
   "source": "fn:fatiando/fatiando:fatiando/utils.py#L285:ang2vec",
   "target": "repo:fatiando/fatiando",
   "kind": "defined in"
  },
  {
   "source": "fn:fatiando/fatiando:fatiando/utils.py#L322:dircos",
   "target": "repo:fatiando/fatiando",
   "kind": "defined in"
  },
  {
   "source": "fn:fatiando/fatiando:fatiando/utils.py#L508:gaussian",
   "target": "repo:fatiando/fatiando",
   "kind": "defined in"
  },
  {
   "source": "fn:franklinbaldo/digicomp:vendor/moira/coordinates_reference.py#L104:signed_angular_distance",
   "target": "repo:franklinbaldo/digicomp",
   "kind": "defined in"
  },
  {
   "source": "fn:glumpy/glumpy:examples/earth.py#L15:spheric_to_cartesian",
   "target": "repo:glumpy/glumpy",
   "kind": "defined in"
  },
  {
   "source": "fn:glumpy/glumpy:examples/tutorial/glut-cube.py#L72:perspective",
   "target": "repo:glumpy/glumpy",
   "kind": "defined in"
  },
  {
   "source": "fn:glumpy/glumpy:glumpy/graphics/collections/base_collection.py#L14:next_power_of_2",
   "target": "repo:glumpy/glumpy",
   "kind": "defined in"
  },
  {
   "source": "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart",
   "target": "repo:guaix-ucm/megara-tools",
   "kind": "defined in"
  },
  {
   "source": "fn:holodyne/slmsuite:slmsuite/holography/toolbox/phase/_zernike.py#L90:zernike_order_number",
   "target": "repo:holodyne/slmsuite",
   "kind": "defined in"
  },
  {
   "source": "fn:hopechen067/MapStage:mapstage/tuner/scripts/build-polar-ice.mjs#L42:closeRing",
   "target": "repo:hopechen067/MapStage",
   "kind": "defined in"
  },
  {
   "source": "fn:hopechen067/MapStage:mapstage/tuner/scripts/simplify-landcover-globe.mjs#L168:orient",
   "target": "repo:hopechen067/MapStage",
   "kind": "defined in"
  },
  {
   "source": "fn:hunterxiong2026/fm1-felucca-editor-2026:scripts/felucca_link.py#L238:v14enc",
   "target": "repo:hunterxiong2026/fm1-felucca-editor-2026",
   "kind": "defined in"
  },
  {
   "source": "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
   "target": "repo:hvasbath/beat",
   "kind": "defined in"
  },
  {
   "source": "fn:hvasbath/beat:beat/models/distributions.py#L225:cartesian_from_polar",
   "target": "repo:hvasbath/beat",
   "kind": "defined in"
  },
  {
   "source": "fn:ideoforms/isobar:isobar/util.py#L191:midi_semitones_to_frequency_ratio",
   "target": "repo:ideoforms/isobar",
   "kind": "defined in"
  },
  {
   "source": "fn:ideoforms/isobar:isobar/util.py#L204:frequency_ratio_to_midi_semitones",
   "target": "repo:ideoforms/isobar",
   "kind": "defined in"
  },
  {
   "source": "fn:ideoforms/isobar:isobar/util.py#L22:normalize",
   "target": "repo:ideoforms/isobar",
   "kind": "defined in"
  },
  {
   "source": "fn:interactive-sonification/pya:pya/helper/helpers.py#L189:next_pow2",
   "target": "repo:interactive-sonification/pya",
   "kind": "defined in"
  },
  {
   "source": "fn:interactive-sonification/pya:pya/helper/helpers.py#L208:round_half_up",
   "target": "repo:interactive-sonification/pya",
   "kind": "defined in"
  },
  {
   "source": "fn:interactive-sonification/pya:pya/helper/helpers.py#L46:normalize",
   "target": "repo:interactive-sonification/pya",
   "kind": "defined in"
  },
  {
   "source": "fn:isi-vista/VistaOCR:src/textutils.py#L264:edit_distance",
   "target": "repo:isi-vista/VistaOCR",
   "kind": "defined in"
  },
  {
   "source": "fn:jackson-waschura/bioacoustic-detection:src/bioacoustic_detection/utils/annot.py#L146:levenshteinDistanceDP",
   "target": "repo:jackson-waschura/bioacoustic-detection",
   "kind": "defined in"
  },
  {
   "source": "fn:jb3/meeple:web/audio/core.js#L57:smooth",
   "target": "repo:jb3/meeple",
   "kind": "defined in"
  },
  {
   "source": "fn:jb3/meeple:web/audio/music.js#L25:midi",
   "target": "repo:jb3/meeple",
   "kind": "defined in"
  },
  {
   "source": "fn:jessemelpolio/non-stationary_texture_syn:util/perlin2d.py#L20:lerp",
   "target": "repo:jessemelpolio/non-stationary_texture_syn",
   "kind": "defined in"
  },
  {
   "source": "fn:jojin1709/motion-canvas-studio-:app.js#L440:hexToRgb",
   "target": "repo:jojin1709/motion-canvas-studio-",
   "kind": "defined in"
  },
  {
   "source": "fn:kaist-ami/Paint-it:nvdiff_render/util.py#L68:mse_to_psnr",
   "target": "repo:kaist-ami/Paint-it",
   "kind": "defined in"
  },
  {
   "source": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
   "target": "repo:krischer/jane",
   "kind": "defined in"
  },
  {
   "source": "fn:lemmingapex/N-bodyGravitySimulation:planets.js#L505:componentToHex",
   "target": "repo:lemmingapex/N-bodyGravitySimulation",
   "kind": "defined in"
  },
  {
   "source": "fn:lemmingapex/N-bodyGravitySimulation:planets.js#L510:rgbToHex",
   "target": "repo:lemmingapex/N-bodyGravitySimulation",
   "kind": "defined in"
  },
  {
   "source": "fn:livingingroups/animal2vec:nn/modalities/base.py#L492:get_annealed_rate",
   "target": "repo:livingingroups/animal2vec",
   "kind": "defined in"
  },
  {
   "source": "fn:lmizrahi/etas:etas/inversion.py#L320:haversine",
   "target": "repo:lmizrahi/etas",
   "kind": "defined in"
  },
  {
   "source": "fn:lmizrahi/etas:etas/mc_b_est.py#L22:round_half_up",
   "target": "repo:lmizrahi/etas",
   "kind": "defined in"
  },
  {
   "source": "fn:marksweiss/tastywaves:tools/web/convert.js#L17:roundEven",
   "target": "repo:marksweiss/tastywaves",
   "kind": "defined in"
  },
  {
   "source": "fn:marksweiss/tastywaves:tools/web/convert.js#L186:naturalKey",
   "target": "repo:marksweiss/tastywaves",
   "kind": "defined in"
  },
  {
   "source": "fn:marksweiss/tastywaves:tools/web/vwlink.js#L60:latin1",
   "target": "repo:marksweiss/tastywaves",
   "kind": "defined in"
  },
  {
   "source": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L126:geomagnetic_latitude",
   "target": "repo:mbeher2200/DarkHours",
   "kind": "defined in"
  },
  {
   "source": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
   "target": "repo:mbeher2200/DarkHours",
   "kind": "defined in"
  },
  {
   "source": "fn:mbeher2200/DarkHours:darkhours/format_ctx.py#L115:cardinal",
   "target": "repo:mbeher2200/DarkHours",
   "kind": "defined in"
  },
  {
   "source": "fn:mbeher2200/DarkHours:darkhours/moonlight.py#L136:nelm_from_sqm",
   "target": "repo:mbeher2200/DarkHours",
   "kind": "defined in"
  },
  {
   "source": "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/plugins/utils.py#L24:normalized_to_uint16",
   "target": "repo:mesoSPIM/mesoSPIM-control",
   "kind": "defined in"
  },
  {
   "source": "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/utils/optimization.py#L53:gaussian_1d",
   "target": "repo:mesoSPIM/mesoSPIM-control",
   "kind": "defined in"
  },
  {
   "source": "fn:microsoft/SPARROW:sparrow/controller_settings.py#L130:volts_to_bytes",
   "target": "repo:microsoft/SPARROW",
   "kind": "defined in"
  },
  {
   "source": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
   "target": "repo:mnky9800n/Python-course-materials-for-seismology-students",
   "kind": "defined in"
  },
  {
   "source": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L98:spherical_to_cartesian",
   "target": "repo:mnky9800n/Python-course-materials-for-seismology-students",
   "kind": "defined in"
  },
  {
   "source": "fn:morganjwilliams/exploratory-geochemistry:src/compositions.py#L7:close",
   "target": "repo:morganjwilliams/exploratory-geochemistry",
   "kind": "defined in"
  },
  {
   "source": "fn:movsim/traffic-simulation-de:js/colormanip.js#L22:hslToRgb",
   "target": "repo:movsim/traffic-simulation-de",
   "kind": "defined in"
  },
  {
   "source": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L103:difference_between_geographic_angles",
   "target": "repo:mtomasini/PytheasSimulator",
   "kind": "defined in"
  },
  {
   "source": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
   "target": "repo:mtomasini/PytheasSimulator",
   "kind": "defined in"
  },
  {
   "source": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
   "target": "repo:muhammadfahas/lautscan",
   "kind": "defined in"
  },
  {
   "source": "fn:muhammadfahas/lautscan:web/_worker.js#L431:wrapLonDelta",
   "target": "repo:muhammadfahas/lautscan",
   "kind": "defined in"
  },
  {
   "source": "fn:muhammadfahas/lautscan:web/_worker.js#L574:computeGlobalSst",
   "target": "repo:muhammadfahas/lautscan",
   "kind": "defined in"
  },
  {
   "source": "fn:muhammadfahas/lautscan:web/_worker.js#L648:smoothstep",
   "target": "repo:muhammadfahas/lautscan",
   "kind": "defined in"
  },
  {
   "source": "fn:muhammadfahas/lautscan:web/_worker.js#L653:sstToRgba",
   "target": "repo:muhammadfahas/lautscan",
   "kind": "defined in"
  },
  {
   "source": "fn:nforrester/NexPlane:nexstar.py#L52:b24_to_rad",
   "target": "repo:nforrester/NexPlane",
   "kind": "defined in"
  },
  {
   "source": "fn:nforrester/NexPlane:nexstar.py#L71:from_hex",
   "target": "repo:nforrester/NexPlane",
   "kind": "defined in"
  },
  {
   "source": "fn:nu-radio/radiotools:radiotools/helper.py#L13:linear_to_dB",
   "target": "repo:nu-radio/radiotools",
   "kind": "defined in"
  },
  {
   "source": "fn:nu-radio/radiotools:radiotools/helper.py#L229:spherical_to_cartesian",
   "target": "repo:nu-radio/radiotools",
   "kind": "defined in"
  },
  {
   "source": "fn:nu-radio/radiotools:radiotools/helper.py#L241:cartesian_to_spherical",
   "target": "repo:nu-radio/radiotools",
   "kind": "defined in"
  },
  {
   "source": "fn:nu-radio/radiotools:radiotools/helper.py#L419:get_magnetic_field_vector_from_inc",
   "target": "repo:nu-radio/radiotools",
   "kind": "defined in"
  },
  {
   "source": "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
   "target": "repo:nu-radio/radiotools",
   "kind": "defined in"
  },
  {
   "source": "fn:nu-radio/radiotools:radiotools/helper.py#L882:covariance_to_correlation",
   "target": "repo:nu-radio/radiotools",
   "kind": "defined in"
  },
  {
   "source": "fn:nu-radio/radiotools:radiotools/plthelpers.py#L589:get_color",
   "target": "repo:nu-radio/radiotools",
   "kind": "defined in"
  },
  {
   "source": "fn:oscillr/LRRY:lrry/web/editor/proto.js#L10:rv14",
   "target": "repo:oscillr/LRRY",
   "kind": "defined in"
  },
  {
   "source": "fn:oscillr/LRRY:lrry/web/editor/proto.js#L11:asc",
   "target": "repo:oscillr/LRRY",
   "kind": "defined in"
  },
  {
   "source": "fn:oscillr/LRRY:lrry/web/editor/proto.js#L9:v14",
   "target": "repo:oscillr/LRRY",
   "kind": "defined in"
  },
  {
   "source": "fn:ovro-lwa/astrowidget:js/inline_widget.js#L1173:fmtRA",
   "target": "repo:ovro-lwa/astrowidget",
   "kind": "defined in"
  },
  {
   "source": "fn:ovro-lwa/astrowidget:js/inline_widget.js#L1177:fmtDec",
   "target": "repo:ovro-lwa/astrowidget",
   "kind": "defined in"
  },
  {
   "source": "fn:patrickscottbest/balloonwars:balloonwars.py#L13:reynolds_pipe",
   "target": "repo:patrickscottbest/balloonwars",
   "kind": "defined in"
  },
  {
   "source": "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine",
   "target": "repo:paudetseis/RfPy",
   "kind": "defined in"
  },
  {
   "source": "fn:pyrocko/pyrocko:src/moment_tensor.py#L248:magnitude_to_moment",
   "target": "repo:pyrocko/pyrocko",
   "kind": "defined in"
  },
  {
   "source": "fn:pyrocko/pyrocko:src/orthodrome.py#L969:angle_difference",
   "target": "repo:pyrocko/pyrocko",
   "kind": "defined in"
  },
  {
   "source": "fn:pyrocko/pyrocko:src/plot/beachball.py#L66:close_poly",
   "target": "repo:pyrocko/pyrocko",
   "kind": "defined in"
  },
  {
   "source": "fn:pyrocko/pyrocko:src/util.py#L2942:qjoin_s",
   "target": "repo:pyrocko/pyrocko",
   "kind": "defined in"
  },
  {
   "source": "fn:pysmo/pysmo:src/pysmo/lib/converters.py#L32:to_longitude",
   "target": "repo:pysmo/pysmo",
   "kind": "defined in"
  },
  {
   "source": "fn:quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control:6.ddpg_for_single/common/console_util.py#L42:colorize",
   "target": "repo:quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control",
   "kind": "defined in"
  },
  {
   "source": "fn:rabbit-ear/rabbit-ear:src/general/hashCode.js#L18:hashCode",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "defined in"
  },
  {
   "source": "fn:rabbit-ear/rabbit-ear:src/general/number.js#L10:countPlaces",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "defined in"
  },
  {
   "source": "fn:rabbit-ear/rabbit-ear:src/math/matrix4.js#L317:makePerspectiveMatrix4",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "defined in"
  },
  {
   "source": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L22:hslToRgb",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "defined in"
  },
  {
   "source": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L54:hexToRgb",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "defined in"
  },
  {
   "source": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L73:rgbToHex",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "defined in"
  },
  {
   "source": "fn:rabbit-ear/rabbit-ear:src/svg/constructor/extensions/arrow/makeArrowPaths.js#L16:pointsToPath",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "defined in"
  },
  {
   "source": "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart",
   "target": "repo:rabbit-ear/rabbit-ear",
   "kind": "defined in"
  },
  {
   "source": "fn:rewonc/pastalog:src/lib.js#L40:hashCode",
   "target": "repo:rewonc/pastalog",
   "kind": "defined in"
  },
  {
   "source": "fn:rewonc/pastalog:src/lib.js#L66:stringToColor",
   "target": "repo:rewonc/pastalog",
   "kind": "defined in"
  },
  {
   "source": "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
   "target": "repo:rsamer/lightning-radar",
   "kind": "defined in"
  },
  {
   "source": "fn:seisbench/seisbench:seisbench/util/torch_helpers.py#L23:min_max_normalization",
   "target": "repo:seisbench/seisbench",
   "kind": "defined in"
  },
  {
   "source": "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
   "target": "repo:seisman/HinetPy",
   "kind": "defined in"
  },
  {
   "source": "fn:simon0302010/shipwrecked-badge-meshtastic:bin/analyze_map.py#L25:human_size",
   "target": "repo:simon0302010/shipwrecked-badge-meshtastic",
   "kind": "defined in"
  },
  {
   "source": "fn:spacetelescope/jwst_coronagraph_visibility:jwst_coronagraph_visibility/skyvec2ins.py#L141:ei2lb",
   "target": "repo:spacetelescope/jwst_coronagraph_visibility",
   "kind": "defined in"
  },
  {
   "source": "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km",
   "target": "repo:strangeloopcanon/paleontology_analytics",
   "kind": "defined in"
  },
  {
   "source": "fn:superstar54/weas:src/io/parserXYZ.js#L6:unquote",
   "target": "repo:superstar54/weas",
   "kind": "defined in"
  },
  {
   "source": "fn:synetica/enlink-decoder:chirpstack/archive/enLink IAQ OAQ codec.js#L247:bytesToHex",
   "target": "repo:synetica/enlink-decoder",
   "kind": "defined in"
  },
  {
   "source": "fn:tferr/hIPNAT:src/main/resources/scripts/Analyze/Skeleton/Classify_Particles_Using_Skeleton.py#L85:distance",
   "target": "repo:tferr/hIPNAT",
   "kind": "defined in"
  },
  {
   "source": "fn:timpol/pysoplot:src/pysoplot/misc.py#L116:num_dec_places",
   "target": "repo:timpol/pysoplot",
   "kind": "defined in"
  },
  {
   "source": "fn:timpol/pysoplot:src/pysoplot/misc.py#L65:covmat_to_cormat",
   "target": "repo:timpol/pysoplot",
   "kind": "defined in"
  },
  {
   "source": "fn:timsainb/noisereduce:noisereduce/utils.py#L12:float32_to_int16",
   "target": "repo:timsainb/noisereduce",
   "kind": "defined in"
  },
  {
   "source": "fn:timsainb/noisereduce:noisereduce/utils.py#L4:int16_to_float32",
   "target": "repo:timsainb/noisereduce",
   "kind": "defined in"
  },
  {
   "source": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L33:equatorial_xyz",
   "target": "repo:tjyank/orrery-tui",
   "kind": "defined in"
  },
  {
   "source": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L62:luminosity",
   "target": "repo:tjyank/orrery-tui",
   "kind": "defined in"
  },
  {
   "source": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L67:format_ra",
   "target": "repo:tjyank/orrery-tui",
   "kind": "defined in"
  },
  {
   "source": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L74:format_dec",
   "target": "repo:tjyank/orrery-tui",
   "kind": "defined in"
  },
  {
   "source": "fn:topherchris420/nocturne:vdl7/skyglow.py#L65:cd_from_msas",
   "target": "repo:topherchris420/nocturne",
   "kind": "defined in"
  },
  {
   "source": "fn:topherchris420/nocturne:vdl7/skyglow.py#L77:nelm",
   "target": "repo:topherchris420/nocturne",
   "kind": "defined in"
  },
  {
   "source": "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
   "target": "repo:touchbr/Graphite",
   "kind": "defined in"
  },
  {
   "source": "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb",
   "target": "repo:touchbr/Graphite",
   "kind": "defined in"
  },
  {
   "source": "fn:waidyanatha/openeew-seismology:utils/plot_event.py#L27:globe_distance",
   "target": "repo:waidyanatha/openeew-seismology",
   "kind": "defined in"
  },
  {
   "source": "fn:xandergos/terrain-diffusion:terrain_diffusion/training/trainers/gan.py#L15:linear_warmup",
   "target": "repo:xandergos/terrain-diffusion",
   "kind": "defined in"
  },
  {
   "source": "fn:xaviermouy/ecosound:ecosound/core/spectrogram.py#L606:next_power_of_2",
   "target": "repo:xaviermouy/ecosound",
   "kind": "defined in"
  },
  {
   "source": "fn:xaviermouy/ecosound:ecosound/localization/archive/initial_tes.py#L185:cartesian2spherical",
   "target": "repo:xaviermouy/ecosound",
   "kind": "defined in"
  },
  {
   "source": "fn:xdas-dev/xdas:xdas/core/datacollection.py#L885:to_human",
   "target": "repo:xdas-dev/xdas",
   "kind": "defined in"
  },
  {
   "source": "fn:xizhonghua/origami:src/js/extension.js#L244:r2h",
   "target": "repo:xizhonghua/origami",
   "kind": "defined in"
  },
  {
   "source": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
   "target": "repo:xumi1993/seispy",
   "kind": "defined in"
  },
  {
   "source": "fn:xumi1993/seispy:seispy/geo.py#L234:spherical2cartesian",
   "target": "repo:xumi1993/seispy",
   "kind": "defined in"
  },
  {
   "source": "fn:xumi1993/seispy:seispy/geo.py#L272:rssq",
   "target": "repo:xumi1993/seispy",
   "kind": "defined in"
  },
  {
   "source": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
   "target": "repo:xumi1993/seispy",
   "kind": "defined in"
  },
  {
   "source": "fn:ymatterlab/ycrystal:src/ycrystal/core/export.py#L133:mm_from_pixels",
   "target": "repo:ymatterlab/ycrystal",
   "kind": "defined in"
  },
  {
   "source": "repo:AkshayTallikar/software-archaeology",
   "target": "shelf:Archaeology & digital heritage",
   "kind": "on shelf"
  },
  {
   "source": "repo:Alfredredbird/Open-Wrecks",
   "target": "shelf:Shipwrecks and maritime ghosts",
   "kind": "on shelf"
  },
  {
   "source": "repo:AshivDhondea/Satellite_Ground_Track_Plotting_Python",
   "target": "shelf:Satellites and orbital systems",
   "kind": "on shelf"
  },
  {
   "source": "repo:Augtumn/IsoLeadToolkit",
   "target": "shelf:Archaeology & digital heritage",
   "kind": "on shelf"
  },
  {
   "source": "repo:CassGut/Kinova-Gen-3-Robotic-Arm-Pick-and-Place-Controller-Tutorial",
   "target": "shelf:Robots and tactile mechanisms",
   "kind": "on shelf"
  },
  {
   "source": "repo:Chienlin1014/Orrery",
   "target": "shelf:Astronomical clocks and orreries",
   "kind": "on shelf"
  },
  {
   "source": "repo:DarkGeekMS/artistic-style-transfer-using-texture-synthesis",
   "target": "shelf:Textures and materials",
   "kind": "on shelf"
  },
  {
   "source": "repo:Evolving-AI-Lab/synthesizing",
   "target": "shelf:Graphs and networks",
   "kind": "on shelf"
  },
  {
   "source": "repo:Flowm/satvis",
   "target": "shelf:Satellites and orbital systems",
   "kind": "on shelf"
  },
  {
   "source": "repo:GRiMMBIENT/grimm",
   "target": "shelf:Small synthesizers and circuits",
   "kind": "on shelf"
  },
  {
   "source": "repo:GeoBen93/Viscosity_of_magmatic_melts",
   "target": "shelf:Geochemistry & materials",
   "kind": "on shelf"
  },
  {
   "source": "repo:IceCreamYou/THREE.Terrain",
   "target": "shelf:Procedural and generated worlds",
   "kind": "on shelf"
  },
  {
   "source": "repo:JonnyCarter/Delivery-Archaeology",
   "target": "shelf:Archaeology & digital heritage",
   "kind": "on shelf"
  },
  {
   "source": "repo:KilledByAPixel/VirtualPlotter",
   "target": "shelf:Plotters & drawing machines",
   "kind": "on shelf"
  },
  {
   "source": "repo:Kitware/light-viz",
   "target": "shelf:Scientific visualizations",
   "kind": "on shelf"
  },
  {
   "source": "repo:MGross21/armctl",
   "target": "shelf:Robots and tactile mechanisms",
   "kind": "on shelf"
  },
  {
   "source": "repo:MZaFaRM/TheLifeOfPy",
   "target": "shelf:Artificial life",
   "kind": "on shelf"
  },
  {
   "source": "repo:Ma-Weber/Tutorial-Deconvolution",
   "target": "shelf:Ocean hydrophones and acoustic ecology",
   "kind": "on shelf"
  },
  {
   "source": "repo:MercuryWorkshop/shipwrecked-pcb",
   "target": "shelf:Shipwrecks and maritime ghosts",
   "kind": "on shelf"
  },
  {
   "source": "repo:Molara-Lab/Molara",
   "target": "shelf:Molecular shapes and crystal lattices",
   "kind": "on shelf"
  },
  {
   "source": "repo:NCAR/music-box-interactive",
   "target": "shelf:Mechanical music boxes and organs",
   "kind": "on shelf"
  },
  {
   "source": "repo:NDilanka/orrery",
   "target": "shelf:Astronomical clocks and orreries",
   "kind": "on shelf"
  },
  {
   "source": "repo:PlotterClub/penplotPlayground",
   "target": "shelf:Plotters & drawing machines",
   "kind": "on shelf"
  },
  {
   "source": "repo:SafeRoboticsLab/VBD",
   "target": "shelf:Public transport and city motion",
   "kind": "on shelf"
  },
  {
   "source": "repo:TerjeRu/orrery",
   "target": "shelf:Astronomical clocks and orreries",
   "kind": "on shelf"
  },
  {
   "source": "repo:WebOrigami/origami",
   "target": "shelf:Origami, folds and paper",
   "kind": "on shelf"
  },
  {
   "source": "repo:adjtomo/pysep",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:agilescientific/bruges",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:agilescientific/in-bruges",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:alexteachey/MoonPy",
   "target": "shelf:Astronomical observation tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:amacias/octo-vave",
   "target": "shelf:Small synthesizers and circuits",
   "kind": "on shelf"
  },
  {
   "source": "repo:angrysky56/mycelium_network",
   "target": "shelf:Animal surveillance, plants and living-world computation",
   "kind": "on shelf"
  },
  {
   "source": "repo:aradfarahani/Seismology",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:bqpseismology/seismology",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:brodeau/gonzag",
   "target": "shelf:Satellites and orbital systems",
   "kind": "on shelf"
  },
  {
   "source": "repo:cepdnaclk/e19-3yp-beehive-monitoring-system",
   "target": "shelf:Beehives and unusual agriculture",
   "kind": "on shelf"
  },
  {
   "source": "repo:choisuyeon/sawh",
   "target": "shelf:Optical computing and holograms",
   "kind": "on shelf"
  },
  {
   "source": "repo:clips/pattern",
   "target": "shelf:Graphs and networks",
   "kind": "on shelf"
  },
  {
   "source": "repo:computational-imaging/neural-3d-holography",
   "target": "shelf:Optical computing and holograms",
   "kind": "on shelf"
  },
  {
   "source": "repo:david-rx/BioLingual",
   "target": "shelf:Animal acoustics",
   "kind": "on shelf"
  },
  {
   "source": "repo:davofis/computational_seismology",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:ericmjl/nxviz",
   "target": "shelf:Graphs and networks",
   "kind": "on shelf"
  },
  {
   "source": "repo:farjon/insect_detection",
   "target": "shelf:Moths insects and insect traps",
   "kind": "on shelf"
  },
  {
   "source": "repo:fatiando/fatiando",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:franklinbaldo/digicomp",
   "target": "shelf:Archaeology & digital heritage",
   "kind": "on shelf"
  },
  {
   "source": "repo:glumpy/glumpy",
   "target": "shelf:Scientific visualizations",
   "kind": "on shelf"
  },
  {
   "source": "repo:guaix-ucm/megara-tools",
   "target": "shelf:Astronomical observation tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:holodyne/slmsuite",
   "target": "shelf:Optical computing and holograms",
   "kind": "on shelf"
  },
  {
   "source": "repo:hopechen067/MapStage",
   "target": "shelf:Historic cartography",
   "kind": "on shelf"
  },
  {
   "source": "repo:hunterxiong2026/fm1-felucca-editor-2026",
   "target": "shelf:Small synthesizers and circuits",
   "kind": "on shelf"
  },
  {
   "source": "repo:hvasbath/beat",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:ideoforms/isobar",
   "target": "shelf:Sound sonification",
   "kind": "on shelf"
  },
  {
   "source": "repo:interactive-sonification/pya",
   "target": "shelf:Sound sonification",
   "kind": "on shelf"
  },
  {
   "source": "repo:isi-vista/VistaOCR",
   "target": "shelf:Handwriting and historical text",
   "kind": "on shelf"
  },
  {
   "source": "repo:jackson-waschura/bioacoustic-detection",
   "target": "shelf:Ocean hydrophones and acoustic ecology",
   "kind": "on shelf"
  },
  {
   "source": "repo:jb3/meeple",
   "target": "shelf:Peculiar interfaces, worlds, visual systems",
   "kind": "on shelf"
  },
  {
   "source": "repo:jessemelpolio/non-stationary_texture_syn",
   "target": "shelf:Textures and materials",
   "kind": "on shelf"
  },
  {
   "source": "repo:jojin1709/motion-canvas-studio-",
   "target": "shelf:Generative typography and glyphs",
   "kind": "on shelf"
  },
  {
   "source": "repo:kaist-ami/Paint-it",
   "target": "shelf:Textures and materials",
   "kind": "on shelf"
  },
  {
   "source": "repo:krischer/jane",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:lemmingapex/N-bodyGravitySimulation",
   "target": "shelf:Physics and space without tidy answers",
   "kind": "on shelf"
  },
  {
   "source": "repo:livingingroups/animal2vec",
   "target": "shelf:Animal acoustics",
   "kind": "on shelf"
  },
  {
   "source": "repo:lmizrahi/etas",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:marksweiss/tastywaves",
   "target": "shelf:Small synthesizers and circuits",
   "kind": "on shelf"
  },
  {
   "source": "repo:mbeher2200/DarkHours",
   "target": "shelf:Light pollution and night maps",
   "kind": "on shelf"
  },
  {
   "source": "repo:mesoSPIM/mesoSPIM-control",
   "target": "shelf:Microscopy & small worlds",
   "kind": "on shelf"
  },
  {
   "source": "repo:microsoft/SPARROW",
   "target": "shelf:Animal acoustics",
   "kind": "on shelf"
  },
  {
   "source": "repo:mnky9800n/Python-course-materials-for-seismology-students",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:morganjwilliams/exploratory-geochemistry",
   "target": "shelf:Geochemistry & materials",
   "kind": "on shelf"
  },
  {
   "source": "repo:movsim/traffic-simulation-de",
   "target": "shelf:Public transport and city motion",
   "kind": "on shelf"
  },
  {
   "source": "repo:mtomasini/PytheasSimulator",
   "target": "shelf:Archaeology & digital heritage",
   "kind": "on shelf"
  },
  {
   "source": "repo:muhammadfahas/lautscan",
   "target": "shelf:Ocean currents and fluid dynamics",
   "kind": "on shelf"
  },
  {
   "source": "repo:nforrester/NexPlane",
   "target": "shelf:Satellites and orbital systems",
   "kind": "on shelf"
  },
  {
   "source": "repo:nu-radio/radiotools",
   "target": "shelf:Sky, weather, satellites and unobservable phenomena",
   "kind": "on shelf"
  },
  {
   "source": "repo:oscillr/LRRY",
   "target": "shelf:Small synthesizers and circuits",
   "kind": "on shelf"
  },
  {
   "source": "repo:ovro-lwa/astrowidget",
   "target": "shelf:Astronomical observation tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:patrickscottbest/balloonwars",
   "target": "shelf:Weather balloon telemetry",
   "kind": "on shelf"
  },
  {
   "source": "repo:paudetseis/RfPy",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:pyrocko/pyrocko",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:pysmo/pysmo",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:quantumiracle/Reinforcement_Learning_for_Traffic_Light_Control",
   "target": "shelf:Public transport and city motion",
   "kind": "on shelf"
  },
  {
   "source": "repo:rabbit-ear/rabbit-ear",
   "target": "shelf:Origami, folds and paper",
   "kind": "on shelf"
  },
  {
   "source": "repo:rewonc/pastalog",
   "target": "shelf:Graphs and networks",
   "kind": "on shelf"
  },
  {
   "source": "repo:rsamer/lightning-radar",
   "target": "shelf:Physics and space without tidy answers",
   "kind": "on shelf"
  },
  {
   "source": "repo:seisbench/seisbench",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:seisman/HinetPy",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:simon0302010/shipwrecked-badge-meshtastic",
   "target": "shelf:Shipwrecks and maritime ghosts",
   "kind": "on shelf"
  },
  {
   "source": "repo:spacetelescope/jwst_coronagraph_visibility",
   "target": "shelf:Astronomical observation tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:strangeloopcanon/paleontology_analytics",
   "target": "shelf:Fossil measurements and paleontology",
   "kind": "on shelf"
  },
  {
   "source": "repo:superstar54/weas",
   "target": "shelf:Molecular shapes and crystal lattices",
   "kind": "on shelf"
  },
  {
   "source": "repo:synetica/enlink-decoder",
   "target": "shelf:Sensors and telemetry",
   "kind": "on shelf"
  },
  {
   "source": "repo:tferr/hIPNAT",
   "target": "shelf:Microscopy & small worlds",
   "kind": "on shelf"
  },
  {
   "source": "repo:timpol/pysoplot",
   "target": "shelf:Geochemistry & materials",
   "kind": "on shelf"
  },
  {
   "source": "repo:timsainb/noisereduce",
   "target": "shelf:Animal acoustics",
   "kind": "on shelf"
  },
  {
   "source": "repo:tjyank/orrery-tui",
   "target": "shelf:Astronomical clocks and orreries",
   "kind": "on shelf"
  },
  {
   "source": "repo:topherchris420/nocturne",
   "target": "shelf:Light pollution and night maps",
   "kind": "on shelf"
  },
  {
   "source": "repo:touchbr/Graphite",
   "target": "shelf:Molecular shapes and crystal lattices",
   "kind": "on shelf"
  },
  {
   "source": "repo:waidyanatha/openeew-seismology",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:xandergos/terrain-diffusion",
   "target": "shelf:Procedural and generated worlds",
   "kind": "on shelf"
  },
  {
   "source": "repo:xaviermouy/ecosound",
   "target": "shelf:Animal acoustics",
   "kind": "on shelf"
  },
  {
   "source": "repo:xdas-dev/xdas",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:xizhonghua/origami",
   "target": "shelf:Origami, folds and paper",
   "kind": "on shelf"
  },
  {
   "source": "repo:xumi1993/seispy",
   "target": "shelf:Earthquakes and seismic tools",
   "kind": "on shelf"
  },
  {
   "source": "repo:ymatterlab/ycrystal",
   "target": "shelf:Molecular shapes and crystal lattices",
   "kind": "on shelf"
  }
 ],
 "curated": {
  "about": "A small vocabulary written by hand around the plan's nine starting points: shared ideas, the quantities they deal in, the different ways of writing each quantity down, and the conversions between those ways. It was written from the sheet's rows and from reading each function's code. It is not part of the connections sheet, it has not been reviewed by the repository's owner, and build_graph.py never writes to it.",
  "written_by": "Claude",
  "written": "2026-11-30",
  "sources": {
   "concepts": {
    "file": "graph/data/concepts.json",
    "sha256": "a48a5bc0aa4e51169f05c45c4455e74504dc868bcc7de00aff3a906c94752081"
   },
   "checks": {
    "file": "graph/data/adapters.checked.json",
    "sha256": "dc7e1dd27709bc17ffead004b938fc5b22e9f40548beb9c8ef8adef721cdfc65"
   }
  },
  "note": "",
  "counts_not_counted_as_checked_records": {
   "quantities": 12,
   "conventions": 37,
   "concepts": 18,
   "adapters": 26,
   "functions_described": 65,
   "adapter_checks": 20,
   "by_verdict": {
    "agrees": 17,
    "agrees in part": 2,
    "close, not exact": 1,
    "not run": 0
   },
   "adapters_done_by_a_catalogue_function": 6,
   "convention_records_on_the_sheet": 30,
   "convention_records_with_an_adapter_check": 19
  },
  "convention_records_without_an_adapter": [
   "C013",
   "C014",
   "C028",
   "C035",
   "C038",
   "C051",
   "C062",
   "C074",
   "C077",
   "C095",
   "C100"
  ],
  "natures": {
   "unit": "a change of unit",
   "frame": "a change of axes or starting direction",
   "order": "a change of order",
   "constant": "a different constant",
   "sign": "a change of sign",
   "partial": "works only in part",
   "lossy": "close but never exact",
   "creative": "a mapping to play with, not a unit conversion"
  },
  "quantities": [
   {
    "id": "q:bearing",
    "type": "quantity",
    "label": "Direction along the ground",
    "dimension": "angle",
    "about": "Which way something lies, as an angle: a bearing, a heading, an azimuth. Every field writes it down differently: from north or from east, clockwise or anticlockwise, degrees or radians.",
    "conventions": [
     "cv:bearing.degrees-clockwise-from-north",
     "cv:bearing.radians-clockwise-from-north",
     "cv:bearing.radians-anticlockwise-from-east"
    ]
   },
   {
    "id": "q:places",
    "type": "quantity",
    "label": "Two places on the Earth",
    "dimension": "four angles",
    "about": "Two latitudes and two longitudes: what a distance or bearing function is given.",
    "conventions": [
     "cv:places.latitude-longitude-degrees",
     "cv:places.longitude-latitude-degrees",
     "cv:places.radians-latitudes-first"
    ]
   },
   {
    "id": "q:surface-distance",
    "type": "quantity",
    "label": "Distance over the Earth's surface",
    "dimension": "length, or angle at the Earth's centre",
    "about": "How far apart two places are along the ground. In kilometres it depends on which Earth radius the code assumes.",
    "conventions": [
     "cv:distance.km-radius-6371",
     "cv:distance.km-radius-6360",
     "cv:distance.km-radius-6371.0088",
     "cv:distance.km-radius-6373",
     "cv:distance.km-radius-6378.1",
     "cv:distance.degrees-of-arc"
    ]
   },
   {
    "id": "q:direction-3d",
    "type": "quantity",
    "label": "A direction in three dimensions",
    "dimension": "three numbers, or two angles",
    "about": "An arrow in space, as x, y, z or as two angles. Which axis is which, and where the angles start, is the convention.",
    "conventions": [
     "cv:direction.xyz-angle-from-x",
     "cv:direction.xyz-angle-from-y",
     "cv:direction.north-east-down",
     "cv:direction.east-north-up",
     "cv:angles.vertical-then-horizon-radians",
     "cv:angles.distance-vertical-horizon-half",
     "cv:angles.distance-horizon-degrees-vertical-radians"
    ]
   },
   {
    "id": "q:flat-point",
    "type": "quantity",
    "label": "A point on a flat sheet",
    "dimension": "two numbers",
    "about": "A point as across-and-up, or as a distance and an angle.",
    "conventions": [
     "cv:flat.x-y",
     "cv:flat.polar-from-x",
     "cv:flat.polar-from-vertical"
    ]
   },
   {
    "id": "q:perspective",
    "type": "quantity",
    "label": "The perspective of a 3-D view",
    "dimension": "sixteen numbers",
    "about": "The table of numbers that makes far things small on a screen.",
    "conventions": [
     "cv:perspective.degrees-four-rows",
     "cv:perspective.radians-flat-list"
    ]
   },
   {
    "id": "q:log-ratio",
    "type": "quantity",
    "label": "How many times bigger, on a logarithmic scale",
    "dimension": "none",
    "about": "A ratio turned into a number that adds where the ratio multiplies: decibels, semitones.",
    "conventions": [
     "cv:ratio.decibels",
     "cv:ratio.semitones",
     "cv:ratio.minus-decibels"
    ]
   },
   {
    "id": "q:sample",
    "type": "quantity",
    "label": "A value scaled to fill a 16-bit number",
    "dimension": "none",
    "about": "A sound sample or a pixel, stretched to use the whole range of a 16-bit whole number.",
    "conventions": [
     "cv:sample.signed-16",
     "cv:sample.unsigned-16"
    ]
   },
   {
    "id": "q:bell-width",
    "type": "quantity",
    "label": "Width of a bell curve",
    "dimension": "same as the curve's horizontal axis",
    "about": "How wide a bell curve is. There are two common meanings of the number, a factor of the square root of 2 apart.",
    "conventions": [
     "cv:width.e-fold",
     "cv:width.standard-deviation"
    ]
   },
   {
    "id": "q:light",
    "type": "quantity",
    "label": "Brightness of one colour channel",
    "dimension": "none (0 to 1)",
    "about": "How bright red, green or blue is: either as a physical amount of light, or as the number a screen is sent.",
    "conventions": [
     "cv:light.linear",
     "cv:light.screen-value"
    ]
   },
   {
    "id": "q:viscosity",
    "type": "quantity",
    "label": "Viscosity: how thick a fluid is",
    "dimension": "pressure times time",
    "about": "Resistance to flowing. Honey has more than water; cool magma has enormously more than hot.",
    "conventions": [
     "cv:viscosity.pascal-seconds",
     "cv:viscosity.as-the-constants-give"
    ]
   },
   {
    "id": "q:shear-stiffness",
    "type": "quantity",
    "label": "Shear stiffness of rock",
    "dimension": "pressure",
    "about": "How hard rock resists being sheared sideways: density times shear-wave speed squared.",
    "conventions": [
     "cv:stiffness.pascals",
     "cv:stiffness.gigapascals"
    ]
   }
  ],
  "conventions": [
   {
    "id": "cv:bearing.degrees-clockwise-from-north",
    "type": "convention",
    "label": "Degrees, clockwise from north",
    "quantity": "q:bearing",
    "about": "A compass bearing: 0 is north, 90 east, 180 south, 270 west.",
    "given_by": [
     "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
     "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
     "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth"
    ],
    "taken_by": [
     "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
     "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass"
    ],
    "adapters_from_here": [
     "ad:compass-to-maths-angle",
     "ad:degrees-to-radians"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:bearing.radians-clockwise-from-north",
    "type": "convention",
    "label": "Radians, clockwise from north",
    "quantity": "q:bearing",
    "about": "The same compass bearing in radians: 0 is north, a quarter turn (1.5708) is east.",
    "given_by": [],
    "taken_by": [
     "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p"
    ],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:degrees-to-radians"
    ]
   },
   {
    "id": "cv:bearing.radians-anticlockwise-from-east",
    "type": "convention",
    "label": "Radians, anticlockwise from east",
    "quantity": "q:bearing",
    "about": "The mathematician's angle: 0 is east, a quarter turn (1.5708) is north.",
    "given_by": [],
    "taken_by": [
     "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector"
    ],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:compass-to-maths-angle"
    ]
   },
   {
    "id": "cv:places.latitude-longitude-degrees",
    "type": "convention",
    "label": "Latitude then longitude, in degrees",
    "quantity": "q:places",
    "about": "First place's latitude, first place's longitude, second place's latitude, second place's longitude.",
    "given_by": [],
    "taken_by": [
     "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance",
     "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
     "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
     "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine",
     "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine",
     "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
     "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
     "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km",
     "fn:waidyanatha/openeew-seismology:utils/plot_event.py#L27:globe_distance"
    ],
    "adapters_from_here": [
     "ad:latitude-first-to-longitude-first",
     "ad:places-to-radians-latitudes-first"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:places.longitude-latitude-degrees",
    "type": "convention",
    "label": "Longitude then latitude, in degrees",
    "quantity": "q:places",
    "about": "The same four numbers with each pair the other way round.",
    "given_by": [],
    "taken_by": [
     "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth"
    ],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:latitude-first-to-longitude-first"
    ]
   },
   {
    "id": "cv:places.radians-latitudes-first",
    "type": "convention",
    "label": "Radians, both latitudes then both longitudes",
    "quantity": "q:places",
    "about": "The four numbers in radians, grouped by kind instead of by place.",
    "given_by": [],
    "taken_by": [
     "fn:lmizrahi/etas:etas/inversion.py#L320:haversine"
    ],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:places-to-radians-latitudes-first"
    ]
   },
   {
    "id": "cv:distance.km-radius-6371",
    "type": "convention",
    "label": "Kilometres, Earth radius 6371 km",
    "quantity": "q:surface-distance",
    "about": "The usual mean radius. Most of the catalogue's distance functions use it.",
    "given_by": [
     "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance",
     "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
     "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
     "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine",
     "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
     "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km"
    ],
    "taken_by": [
     "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg"
    ],
    "adapters_from_here": [
     "ad:earth-radius-6371-to-6360",
     "ad:earth-radius-6371-to-6373",
     "ad:earth-radius-6371-to-6378.1",
     "ad:kilometres-to-degrees-of-arc"
    ],
    "adapters_to_here": [
     "ad:degrees-of-arc-to-kilometres",
     "ad:earth-radius-6360-to-6371",
     "ad:earth-radius-6371.0088-to-6371"
    ]
   },
   {
    "id": "cv:distance.km-radius-6360",
    "type": "convention",
    "label": "Kilometres, Earth radius 6360 km",
    "quantity": "q:surface-distance",
    "about": "About 1 part in 580 shorter than the usual answer.",
    "given_by": [
     "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine"
    ],
    "taken_by": [],
    "adapters_from_here": [
     "ad:earth-radius-6360-to-6371"
    ],
    "adapters_to_here": [
     "ad:earth-radius-6371-to-6360"
    ]
   },
   {
    "id": "cv:distance.km-radius-6371.0088",
    "type": "convention",
    "label": "Kilometres, Earth radius 6371.0088 km",
    "quantity": "q:surface-distance",
    "about": "The mean radius to four more figures. About 1 part in 724,000 longer.",
    "given_by": [
     "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km"
    ],
    "taken_by": [],
    "adapters_from_here": [
     "ad:earth-radius-6371.0088-to-6371"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:distance.km-radius-6373",
    "type": "convention",
    "label": "Kilometres, Earth radius 6373 km",
    "quantity": "q:surface-distance",
    "about": "About 1 part in 3,200 longer than the usual answer.",
    "given_by": [
     "fn:waidyanatha/openeew-seismology:utils/plot_event.py#L27:globe_distance"
    ],
    "taken_by": [],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:earth-radius-6371-to-6373"
    ]
   },
   {
    "id": "cv:distance.km-radius-6378.1",
    "type": "convention",
    "label": "Kilometres, Earth radius 6378.1 km",
    "quantity": "q:surface-distance",
    "about": "The radius at the equator. About 1 part in 900 longer.",
    "given_by": [
     "fn:lmizrahi/etas:etas/inversion.py#L320:haversine"
    ],
    "taken_by": [],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:earth-radius-6371-to-6378.1"
    ]
   },
   {
    "id": "cv:distance.degrees-of-arc",
    "type": "convention",
    "label": "Degrees of arc",
    "quantity": "q:surface-distance",
    "about": "The angle the two places make at the Earth's centre. Seismologists measure distance this way; it needs no radius.",
    "given_by": [
     "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
     "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg"
    ],
    "taken_by": [
     "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
     "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km"
    ],
    "adapters_from_here": [
     "ad:degrees-of-arc-to-kilometres"
    ],
    "adapters_to_here": [
     "ad:kilometres-to-degrees-of-arc"
    ]
   },
   {
    "id": "cv:direction.xyz-angle-from-x",
    "type": "convention",
    "label": "x, y, z, with the horizon angle counted from x",
    "quantity": "q:direction-3d",
    "about": "x = sin(tilt) cos(turn), y = sin(tilt) sin(turn), z = cos(tilt). Angles in radians.",
    "given_by": [
     "fn:bqpseismology/seismology:src/seismology/source.py#L107:spherical_to_cartesian",
     "fn:hvasbath/beat:beat/models/distributions.py#L225:cartesian_from_polar",
     "fn:nu-radio/radiotools:radiotools/helper.py#L229:spherical_to_cartesian"
    ],
    "taken_by": [],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:swap-x-and-y"
    ]
   },
   {
    "id": "cv:direction.xyz-angle-from-y",
    "type": "convention",
    "label": "x, y, z, with the horizon angle counted from y",
    "quantity": "q:direction-3d",
    "about": "The same arrow with x and y changed over: x = sin(tilt) sin(turn), y = sin(tilt) cos(turn).",
    "given_by": [
     "fn:glumpy/glumpy:examples/earth.py#L15:spheric_to_cartesian"
    ],
    "taken_by": [],
    "adapters_from_here": [
     "ad:swap-x-and-y"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:direction.north-east-down",
    "type": "convention",
    "label": "North, east, down; angles in degrees",
    "quantity": "q:direction-3d",
    "about": "The geophysicist's frame for a magnetic field: dip counted downwards, compass angle from north.",
    "given_by": [
     "fn:fatiando/fatiando:fatiando/utils.py#L285:ang2vec",
     "fn:fatiando/fatiando:fatiando/utils.py#L322:dircos"
    ],
    "taken_by": [],
    "adapters_from_here": [
     "ad:north-east-down-to-east-north-up"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:direction.east-north-up",
    "type": "convention",
    "label": "East, north, up; angles in radians",
    "quantity": "q:direction-3d",
    "about": "The frame the cosmic-ray toolkit uses: x east, y north, and (to make its answer fit) dip counted upwards.",
    "given_by": [
     "fn:nu-radio/radiotools:radiotools/helper.py#L419:get_magnetic_field_vector_from_inc"
    ],
    "taken_by": [],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:north-east-down-to-east-north-up"
    ]
   },
   {
    "id": "cv:angles.vertical-then-horizon-radians",
    "type": "convention",
    "label": "Angle from the vertical, then angle round the horizon, in radians",
    "quantity": "q:direction-3d",
    "about": "Two angles, the horizon one good all the way round.",
    "given_by": [
     "fn:nu-radio/radiotools:radiotools/helper.py#L241:cartesian_to_spherical"
    ],
    "taken_by": [],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:drop-the-distance",
     "ad:reorder-angles"
    ]
   },
   {
    "id": "cv:angles.distance-vertical-horizon-half",
    "type": "convention",
    "label": "Distance, angle from the vertical, horizon angle for positive x only",
    "quantity": "q:direction-3d",
    "about": "Three numbers in radians. The horizon angle is worked out in a way that cannot tell the front from the back, so it is half a turn out when x is negative.",
    "given_by": [
     "fn:davofis/computational_seismology:Aki_Rich_sol/double_coupled.ipynb:cart2sph"
    ],
    "taken_by": [],
    "adapters_from_here": [
     "ad:drop-the-distance"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:angles.distance-horizon-degrees-vertical-radians",
    "type": "convention",
    "label": "Distance, horizon angle in degrees, angle from the vertical in radians",
    "quantity": "q:direction-3d",
    "about": "Three numbers, with the two angles in different units.",
    "given_by": [
     "fn:xaviermouy/ecosound:ecosound/localization/archive/initial_tes.py#L185:cartesian2spherical"
    ],
    "taken_by": [],
    "adapters_from_here": [
     "ad:reorder-angles"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:flat.x-y",
    "type": "convention",
    "label": "Across and up (x, y)",
    "quantity": "q:flat-point",
    "about": "Plain coordinates.",
    "given_by": [
     "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
     "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart",
     "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart"
    ],
    "taken_by": [
     "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar"
    ],
    "adapters_from_here": [
     "ad:x-y-to-polar"
    ],
    "adapters_to_here": [
     "ad:polar-to-x-y"
    ]
   },
   {
    "id": "cv:flat.polar-from-x",
    "type": "convention",
    "label": "Distance and angle, the angle anticlockwise from the x axis",
    "quantity": "q:flat-point",
    "about": "The usual polar coordinates, in radians.",
    "given_by": [
     "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar"
    ],
    "taken_by": [
     "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
     "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart"
    ],
    "adapters_from_here": [
     "ad:angle-from-vertical",
     "ad:polar-to-x-y"
    ],
    "adapters_to_here": [
     "ad:x-y-to-polar"
    ]
   },
   {
    "id": "cv:flat.polar-from-vertical",
    "type": "convention",
    "label": "Distance and angle, the angle from the vertical",
    "quantity": "q:flat-point",
    "about": "The telescope tool's version: the angle is counted from straight up.",
    "given_by": [],
    "taken_by": [
     "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart"
    ],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:angle-from-vertical"
    ]
   },
   {
    "id": "cv:perspective.degrees-four-rows",
    "type": "convention",
    "label": "View angle in degrees; answer as four rows of four",
    "quantity": "q:perspective",
    "about": "The view angle is always the up-and-down one.",
    "given_by": [
     "fn:glumpy/glumpy:examples/tutorial/glut-cube.py#L72:perspective"
    ],
    "taken_by": [],
    "adapters_from_here": [
     "ad:perspective-degrees-rows-to-radians-list"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:perspective.radians-flat-list",
    "type": "convention",
    "label": "View angle in radians; answer as one list of sixteen",
    "quantity": "q:perspective",
    "about": "On a view taller than it is wide, the angle is applied to the narrower side instead.",
    "given_by": [
     "fn:rabbit-ear/rabbit-ear:src/math/matrix4.js#L317:makePerspectiveMatrix4"
    ],
    "taken_by": [],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:perspective-degrees-rows-to-radians-list"
    ]
   },
   {
    "id": "cv:ratio.decibels",
    "type": "convention",
    "label": "Decibels",
    "quantity": "q:log-ratio",
    "about": "Ten times the base-10 logarithm of a power ratio. A doubling is 3.0103.",
    "given_by": [
     "fn:nu-radio/radiotools:radiotools/helper.py#L13:linear_to_dB"
    ],
    "taken_by": [],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:semitones-to-decibels",
     "ad:turn-the-sign-over"
    ]
   },
   {
    "id": "cv:ratio.semitones",
    "type": "convention",
    "label": "Semitones",
    "quantity": "q:log-ratio",
    "about": "Twelve times the base-2 logarithm of a frequency ratio. A doubling is 12, one octave.",
    "given_by": [
     "fn:ideoforms/isobar:isobar/util.py#L204:frequency_ratio_to_midi_semitones"
    ],
    "taken_by": [],
    "adapters_from_here": [
     "ad:semitones-to-decibels"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:ratio.minus-decibels",
    "type": "convention",
    "label": "Decibels with the sign turned over (PSNR)",
    "quantity": "q:log-ratio",
    "about": "An image-quality score: a smaller error gives a bigger number.",
    "given_by": [
     "fn:kaist-ami/Paint-it:nvdiff_render/util.py#L68:mse_to_psnr"
    ],
    "taken_by": [],
    "adapters_from_here": [
     "ad:turn-the-sign-over"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:sample.signed-16",
    "type": "convention",
    "label": "-32767 to 32767 (sound)",
    "quantity": "q:sample",
    "about": "Loudness from -1 to 1 times 32767, the fraction cut off.",
    "given_by": [
     "fn:david-rx/BioLingual:CLAP/src/laion_clap/training/data.py#L97:float32_to_int16",
     "fn:timsainb/noisereduce:noisereduce/utils.py#L12:float32_to_int16"
    ],
    "taken_by": [],
    "adapters_from_here": [
     "ad:signed-to-unsigned-16-bit"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:sample.unsigned-16",
    "type": "convention",
    "label": "0 to 65535 (image)",
    "quantity": "q:sample",
    "about": "Brightness from 0 to 1 times 65535, rounded to the nearest.",
    "given_by": [
     "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/plugins/utils.py#L24:normalized_to_uint16"
    ],
    "taken_by": [],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:signed-to-unsigned-16-bit"
    ]
   },
   {
    "id": "cv:width.e-fold",
    "type": "convention",
    "label": "Width where the curve is exp(-(x/width)²)",
    "quantity": "q:bell-width",
    "about": "At one width from the centre the curve has fallen to 0.368 of its height.",
    "given_by": [],
    "taken_by": [
     "fn:fatiando/fatiando:fatiando/utils.py#L508:gaussian"
    ],
    "adapters_from_here": [
     "ad:bell-width"
    ],
    "adapters_to_here": []
   },
   {
    "id": "cv:width.standard-deviation",
    "type": "convention",
    "label": "Standard deviation: the curve is exp(-x²/(2·width²))",
    "quantity": "q:bell-width",
    "about": "At one width from the centre the curve has fallen to 0.607 of its height.",
    "given_by": [],
    "taken_by": [
     "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/utils/optimization.py#L53:gaussian_1d"
    ],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:bell-width"
    ]
   },
   {
    "id": "cv:light.linear",
    "type": "convention",
    "label": "Linear light",
    "quantity": "q:light",
    "about": "Proportional to the physical amount of light. Twice the number is twice the light.",
    "given_by": [
     "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear"
    ],
    "taken_by": [
     "fn:Flowm/satvis:scripts/starmap/cubemap.py#L208:encode",
     "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
     "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb"
    ],
    "adapters_from_here": [
     "ad:light-to-screen-value"
    ],
    "adapters_to_here": [
     "ad:screen-value-to-light"
    ]
   },
   {
    "id": "cv:light.screen-value",
    "type": "convention",
    "label": "Screen value (sRGB)",
    "quantity": "q:light",
    "about": "The number stored in an image file and sent to a screen. It follows a curve, so half the number is about a fifth of the light.",
    "given_by": [
     "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
     "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb"
    ],
    "taken_by": [
     "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear"
    ],
    "adapters_from_here": [
     "ad:screen-value-to-light"
    ],
    "adapters_to_here": [
     "ad:light-to-screen-value"
    ]
   },
   {
    "id": "cv:viscosity.pascal-seconds",
    "type": "convention",
    "label": "Pascal-seconds",
    "quantity": "q:viscosity",
    "about": "The standard unit. Water is about 0.001.",
    "given_by": [],
    "taken_by": [
     "fn:patrickscottbest/balloonwars:balloonwars.py#L13:reynolds_pipe"
    ],
    "adapters_from_here": [],
    "adapters_to_here": []
   },
   {
    "id": "cv:viscosity.as-the-constants-give",
    "type": "convention",
    "label": "Whatever unit the model's constants are for",
    "quantity": "q:viscosity",
    "about": "The function does not state a unit. The sheet's record leaves it open.",
    "given_by": [
     "fn:GeoBen93/Viscosity_of_magmatic_melts:magmatic_melt_viscosity_caluclator.ipynb:calculate_viscosity"
    ],
    "taken_by": [],
    "adapters_from_here": [],
    "adapters_to_here": []
   },
   {
    "id": "cv:stiffness.pascals",
    "type": "convention",
    "label": "Pascals (from metres per second and kilograms per cubic metre)",
    "quantity": "q:shear-stiffness",
    "about": "Standard units in, standard unit out.",
    "given_by": [
     "fn:fatiando/fatiando:fatiando/seismic/elastic_moduli.py#L52:lame_mu"
    ],
    "taken_by": [],
    "adapters_from_here": [],
    "adapters_to_here": [
     "ad:rock-units-to-si"
    ]
   },
   {
    "id": "cv:stiffness.gigapascals",
    "type": "convention",
    "label": "Gigapascals (from kilometres per second and grams per cubic centimetre)",
    "quantity": "q:shear-stiffness",
    "about": "The units rock physicists usually type. The sum is the same; the answer is a thousand million times smaller as a number.",
    "given_by": [
     "fn:agilescientific/in-bruges:notebooks_dev/Fluidsubs_from_ezygeo-ai_for_checking.ipynb:msat"
    ],
    "taken_by": [],
    "adapters_from_here": [
     "ad:rock-units-to-si"
    ],
    "adapters_to_here": []
   }
  ],
  "concepts": [
   {
    "id": "k:bearing-between-places",
    "type": "concept",
    "label": "Bearing from one place to another",
    "about": "Which way to face at the first place to look along the shortest path to the second (seismologists call it the azimuth). The same formula turns up for earthquakes and their stations, for where to point a camera at the aurora, and for ships.",
    "quantities": [
     "q:bearing",
     "q:places"
    ],
    "functions": [
     {
      "id": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
      "role": "does"
     },
     {
      "id": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
      "role": "does"
     },
     {
      "id": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
      "role": "does"
     },
     {
      "id": "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
      "role": "uses"
     },
     {
      "id": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
      "role": "uses"
     },
     {
      "id": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
      "role": "uses"
     },
     {
      "id": "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
      "role": "uses"
     }
    ],
    "records": [
     "C001",
     "C002",
     "C003",
     "C044",
     "C045",
     "C046",
     "C065"
    ]
   },
   {
    "id": "k:great-circle-distance",
    "type": "concept",
    "label": "Distance between two places over the Earth",
    "about": "The shortest distance along the ground (the haversine formula). Nine versions are on the sheet, written for earthquakes, lightning, fossils, shipwrecks and satellite tracks over the ocean, and between them they use five different sizes for the Earth.",
    "quantities": [
     "q:surface-distance",
     "q:places"
    ],
    "functions": [
     {
      "id": "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance",
      "role": "does"
     },
     {
      "id": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
      "role": "does"
     },
     {
      "id": "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine",
      "role": "does"
     },
     {
      "id": "fn:lmizrahi/etas:etas/inversion.py#L320:haversine",
      "role": "does"
     },
     {
      "id": "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine",
      "role": "does"
     },
     {
      "id": "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
      "role": "does"
     },
     {
      "id": "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
      "role": "does"
     },
     {
      "id": "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km",
      "role": "does"
     },
     {
      "id": "fn:waidyanatha/openeew-seismology:utils/plot_event.py#L27:globe_distance",
      "role": "does"
     }
    ],
    "records": [
     "C019",
     "C020",
     "C021",
     "C022",
     "C023",
     "C024",
     "C047",
     "C070",
     "C071",
     "C072",
     "C073"
    ]
   },
   {
    "id": "k:arc-and-kilometres",
    "type": "concept",
    "label": "Degrees of arc and kilometres",
    "about": "Changing a distance between kilometres along the ground and the angle at the Earth's centre.",
    "quantities": [
     "q:surface-distance"
    ],
    "functions": [
     {
      "id": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
      "role": "does"
     },
     {
      "id": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
      "role": "does"
     },
     {
      "id": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
      "role": "does"
     }
    ],
    "records": [
     "C049",
     "C050"
    ]
   },
   {
    "id": "k:angles-to-xyz",
    "type": "concept",
    "label": "Two angles turned into x, y, z",
    "about": "The step from 'tilted this much, turned this much' to an arrow in space. Earthquake sources, cosmic-ray showers, the magnetic field, planets and a spinning globe all need it, and each picks its own axes.",
    "quantities": [
     "q:direction-3d"
    ],
    "functions": [
     {
      "id": "fn:bqpseismology/seismology:src/seismology/source.py#L107:spherical_to_cartesian",
      "role": "does"
     },
     {
      "id": "fn:fatiando/fatiando:fatiando/utils.py#L285:ang2vec",
      "role": "does"
     },
     {
      "id": "fn:fatiando/fatiando:fatiando/utils.py#L322:dircos",
      "role": "does"
     },
     {
      "id": "fn:glumpy/glumpy:examples/earth.py#L15:spheric_to_cartesian",
      "role": "does"
     },
     {
      "id": "fn:hvasbath/beat:beat/models/distributions.py#L225:cartesian_from_polar",
      "role": "does"
     },
     {
      "id": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L98:spherical_to_cartesian",
      "role": "does"
     },
     {
      "id": "fn:nu-radio/radiotools:radiotools/helper.py#L229:spherical_to_cartesian",
      "role": "does"
     },
     {
      "id": "fn:nu-radio/radiotools:radiotools/helper.py#L419:get_magnetic_field_vector_from_inc",
      "role": "does"
     },
     {
      "id": "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L33:equatorial_xyz",
      "role": "does"
     },
     {
      "id": "fn:xumi1993/seispy:seispy/geo.py#L234:spherical2cartesian",
      "role": "does"
     }
    ],
    "records": [
     "C004",
     "C005",
     "C006",
     "C009",
     "C010",
     "C041",
     "C066"
    ]
   },
   {
    "id": "k:xyz-to-angles",
    "type": "concept",
    "label": "x, y, z turned back into angles",
    "about": "The reverse step. The versions disagree on order, on units, and one of them on which side a point is.",
    "quantities": [
     "q:direction-3d"
    ],
    "functions": [
     {
      "id": "fn:davofis/computational_seismology:Aki_Rich_sol/double_coupled.ipynb:cart2sph",
      "role": "does"
     },
     {
      "id": "fn:nu-radio/radiotools:radiotools/helper.py#L241:cartesian_to_spherical",
      "role": "does"
     },
     {
      "id": "fn:xaviermouy/ecosound:ecosound/localization/archive/initial_tes.py#L185:cartesian2spherical",
      "role": "does"
     }
    ],
    "records": [
     "C017",
     "C018"
    ]
   },
   {
    "id": "k:polar-on-a-sheet",
    "type": "concept",
    "label": "Distance and angle on a flat sheet",
    "about": "A point as how far and which way, and back again: used to lay out a network diagram in a circle, to draw a fold pattern, and to describe a telescope's field.",
    "quantities": [
     "q:flat-point"
    ],
    "functions": [
     {
      "id": "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
      "role": "does"
     },
     {
      "id": "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
      "role": "does"
     },
     {
      "id": "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart",
      "role": "does"
     },
     {
      "id": "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart",
      "role": "does"
     }
    ],
    "records": [
     "C007",
     "C008",
     "C067"
    ]
   },
   {
    "id": "k:perspective",
    "type": "concept",
    "label": "Perspective for a 3-D scene",
    "about": "The table of sixteen numbers that makes distant things small.",
    "quantities": [
     "q:perspective"
    ],
    "functions": [
     {
      "id": "fn:glumpy/glumpy:examples/tutorial/glut-cube.py#L72:perspective",
      "role": "does"
     },
     {
      "id": "fn:rabbit-ear/rabbit-ear:src/math/matrix4.js#L317:makePerspectiveMatrix4",
      "role": "does"
     }
    ],
    "records": [
     "C080"
    ]
   },
   {
    "id": "k:log-ratio",
    "type": "concept",
    "label": "A ratio on a logarithmic scale",
    "about": "Decibels for a radio signal, semitones for a musical interval, a quality score for an image: all the logarithm of a ratio, times a constant.",
    "quantities": [
     "q:log-ratio"
    ],
    "functions": [
     {
      "id": "fn:ideoforms/isobar:isobar/util.py#L204:frequency_ratio_to_midi_semitones",
      "role": "does"
     },
     {
      "id": "fn:kaist-ami/Paint-it:nvdiff_render/util.py#L68:mse_to_psnr",
      "role": "does"
     },
     {
      "id": "fn:nu-radio/radiotools:radiotools/helper.py#L13:linear_to_dB",
      "role": "does"
     }
    ],
    "records": [
     "C075",
     "C076"
    ]
   },
   {
    "id": "k:fill-16-bits",
    "type": "concept",
    "label": "Scaling a value to fill a 16-bit number",
    "about": "Turning a fraction into the whole numbers a sound file or a camera image is stored in.",
    "quantities": [
     "q:sample"
    ],
    "functions": [
     {
      "id": "fn:david-rx/BioLingual:CLAP/src/laion_clap/training/data.py#L97:float32_to_int16",
      "role": "does"
     },
     {
      "id": "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/plugins/utils.py#L24:normalized_to_uint16",
      "role": "does"
     },
     {
      "id": "fn:timsainb/noisereduce:noisereduce/utils.py#L12:float32_to_int16",
      "role": "does"
     }
    ],
    "records": [
     "C078",
     "C079"
    ]
   },
   {
    "id": "k:stretch-0-to-1",
    "type": "concept",
    "label": "Stretching numbers to run from 0 to 1",
    "about": "Subtract the smallest, divide by the spread. Used on seismic traces, on sound and on a neural network's pictures.",
    "quantities": [],
    "functions": [
     {
      "id": "fn:Evolving-AI-Lab/synthesizing:patchShow.py#L3:normalize",
      "role": "does"
     },
     {
      "id": "fn:interactive-sonification/pya:pya/helper/helpers.py#L46:normalize",
      "role": "does"
     },
     {
      "id": "fn:seisbench/seisbench:seisbench/util/torch_helpers.py#L23:min_max_normalization",
      "role": "does"
     }
    ],
    "records": [
     "C081",
     "C082"
    ]
   },
   {
    "id": "k:shares-of-a-whole",
    "type": "concept",
    "label": "Scaling numbers so they add up to 1",
    "about": "A rock's chemistry as proportions, and a music sequencer's choices as probabilities: divide each by the total.",
    "quantities": [],
    "functions": [
     {
      "id": "fn:ideoforms/isobar:isobar/util.py#L22:normalize",
      "role": "does"
     },
     {
      "id": "fn:morganjwilliams/exploratory-geochemistry:src/compositions.py#L7:close",
      "role": "does"
     }
    ],
    "records": [
     "C096"
    ]
   },
   {
    "id": "k:covariance-to-correlation",
    "type": "concept",
    "label": "Covariance turned into correlation",
    "about": "A table of how measurements vary together, rescaled so every entry lies between -1 and 1.",
    "quantities": [],
    "functions": [
     {
      "id": "fn:nu-radio/radiotools:radiotools/helper.py#L882:covariance_to_correlation",
      "role": "does"
     },
     {
      "id": "fn:timpol/pysoplot:src/pysoplot/misc.py#L65:covmat_to_cormat",
      "role": "does"
     }
    ],
    "records": [
     "C097"
    ]
   },
   {
    "id": "k:next-power-of-two",
    "type": "concept",
    "label": "The next power of two",
    "about": "The length a sound or seismic record is padded to before its frequencies are worked out.",
    "quantities": [],
    "functions": [
     {
      "id": "fn:agilescientific/bruges:bruges/util/util.py#L180:next_pow2",
      "role": "does"
     },
     {
      "id": "fn:interactive-sonification/pya:pya/helper/helpers.py#L189:next_pow2",
      "role": "does"
     }
    ],
    "records": [
     "C101"
    ]
   },
   {
    "id": "k:root-mean-square",
    "type": "concept",
    "label": "Root mean square",
    "about": "Square everything, average, take the square root: the usual measure of how big a wobbling signal is.",
    "quantities": [],
    "functions": [
     {
      "id": "fn:agilescientific/bruges:bruges/util/util.py#L91:rms",
      "role": "does"
     },
     {
      "id": "fn:xumi1993/seispy:seispy/geo.py#L272:rssq",
      "role": "does"
     }
    ],
    "records": [
     "C104"
    ]
   },
   {
    "id": "k:screen-brightness-curve",
    "type": "concept",
    "label": "The screen brightness curve (sRGB)",
    "about": "The curve between a physical amount of light and the number a screen is sent, in both directions.",
    "quantities": [
     "q:light"
    ],
    "functions": [
     {
      "id": "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
      "role": "does"
     },
     {
      "id": "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
      "role": "does"
     },
     {
      "id": "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb",
      "role": "does"
     },
     {
      "id": "fn:Flowm/satvis:scripts/starmap/cubemap.py#L208:encode",
      "role": "uses"
     }
    ],
    "records": [
     "C053",
     "C086",
     "C115"
    ]
   },
   {
    "id": "k:viscosity-in-a-flow",
    "type": "concept",
    "label": "Viscosity, and what it does to a flow",
    "about": "One function works out how thick a melt is at a temperature; another needs a viscosity to say whether a pipe flow is smooth or turbulent. fieldlab/ has a model built on this pair.",
    "quantities": [
     "q:viscosity"
    ],
    "functions": [
     {
      "id": "fn:GeoBen93/Viscosity_of_magmatic_melts:magmatic_melt_viscosity_caluclator.ipynb:calculate_viscosity",
      "role": "does"
     },
     {
      "id": "fn:patrickscottbest/balloonwars:balloonwars.py#L13:reynolds_pipe",
      "role": "uses"
     }
    ],
    "records": [
     "C055"
    ]
   },
   {
    "id": "k:shear-stiffness",
    "type": "concept",
    "label": "Rock stiffness from wave speed and density",
    "about": "Density times shear-wave speed squared.",
    "quantities": [
     "q:shear-stiffness"
    ],
    "functions": [
     {
      "id": "fn:agilescientific/in-bruges:notebooks_dev/Fluidsubs_from_ezygeo-ai_for_checking.ipynb:msat",
      "role": "does"
     },
     {
      "id": "fn:fatiando/fatiando:fatiando/seismic/elastic_moduli.py#L52:lame_mu",
      "role": "does"
     }
    ],
    "records": [
     "C105"
    ]
   },
   {
    "id": "k:bell-curve",
    "type": "concept",
    "label": "A bell curve",
    "about": "The Gaussian curve, with two different meanings of its width.",
    "quantities": [
     "q:bell-width"
    ],
    "functions": [
     {
      "id": "fn:fatiando/fatiando:fatiando/utils.py#L508:gaussian",
      "role": "does"
     },
     {
      "id": "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/utils/optimization.py#L53:gaussian_1d",
      "role": "does"
     }
    ],
    "records": [
     "C112"
    ]
   }
  ],
  "adapters": [
   {
    "id": "ad:degrees-to-radians",
    "type": "adapter",
    "label": "Degrees to radians",
    "nature": "unit",
    "nature_plain": "a change of unit",
    "from": "cv:bearing.degrees-clockwise-from-north",
    "to": "cv:bearing.radians-clockwise-from-north",
    "quantity": "q:bearing",
    "rule": "Multiply by pi and divide by 180.",
    "about": "The same step is one part of the conversions for the magnetic field (C010) and for points in space (C018).",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C002",
     "C010",
     "C018"
    ]
   },
   {
    "id": "ad:compass-to-maths-angle",
    "type": "adapter",
    "label": "Compass bearing to mathematician's angle",
    "nature": "frame",
    "nature_plain": "a change of axes or starting direction",
    "from": "cv:bearing.degrees-clockwise-from-north",
    "to": "cv:bearing.radians-anticlockwise-from-east",
    "quantity": "q:bearing",
    "rule": "Take the bearing away from 90, then multiply by pi and divide by 180.",
    "about": "North is 0 on a compass and a quarter turn in mathematics, and the two count in opposite directions.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C003"
    ]
   },
   {
    "id": "ad:latitude-first-to-longitude-first",
    "type": "adapter",
    "label": "Swap latitude and longitude",
    "nature": "order",
    "nature_plain": "a change of order",
    "from": "cv:places.latitude-longitude-degrees",
    "to": "cv:places.longitude-latitude-degrees",
    "quantity": "q:places",
    "rule": "Give each place's two numbers the other way round.",
    "about": "Nothing is calculated. Getting it wrong still runs and gives a believable wrong answer.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C065"
    ]
   },
   {
    "id": "ad:places-to-radians-latitudes-first",
    "type": "adapter",
    "label": "Places to radians, latitudes first",
    "nature": "order",
    "nature_plain": "a change of order",
    "from": "cv:places.latitude-longitude-degrees",
    "to": "cv:places.radians-latitudes-first",
    "quantity": "q:places",
    "rule": "Multiply all four numbers by pi and divide by 180, then give both latitudes before both longitudes.",
    "about": "",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C024"
    ]
   },
   {
    "id": "ad:kilometres-to-degrees-of-arc",
    "type": "adapter",
    "label": "Kilometres to degrees of arc",
    "nature": "unit",
    "nature_plain": "a change of unit",
    "from": "cv:distance.km-radius-6371",
    "to": "cv:distance.degrees-of-arc",
    "quantity": "q:surface-distance",
    "rule": "Divide by 111.195 (one degree's worth of a circle of radius 6371 km).",
    "about": "A function in the catalogue already does this, so the conversion between two repositories can be done by a third.",
    "done_by": [
     "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg"
    ],
    "sheet_records": [
     "C048",
     "C050"
    ],
    "tried_on": [
     "C023"
    ]
   },
   {
    "id": "ad:degrees-of-arc-to-kilometres",
    "type": "adapter",
    "label": "Degrees of arc to kilometres",
    "nature": "unit",
    "nature_plain": "a change of unit",
    "from": "cv:distance.degrees-of-arc",
    "to": "cv:distance.km-radius-6371",
    "quantity": "q:surface-distance",
    "rule": "Multiply by 111.195.",
    "about": "The reverse step, also already in the catalogue twice.",
    "done_by": [
     "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
     "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km"
    ],
    "sheet_records": [
     "C049",
     "C050"
    ],
    "tried_on": []
   },
   {
    "id": "ad:earth-radius-6371-to-6360",
    "type": "adapter",
    "label": "Earth radius 6371 km to 6360 km",
    "nature": "constant",
    "nature_plain": "a different constant",
    "from": "cv:distance.km-radius-6371",
    "to": "cv:distance.km-radius-6360",
    "quantity": "q:surface-distance",
    "rule": "Multiply by 6360 and divide by 6371.",
    "about": "",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C022"
    ]
   },
   {
    "id": "ad:earth-radius-6360-to-6371",
    "type": "adapter",
    "label": "Earth radius 6360 km to 6371 km",
    "nature": "constant",
    "nature_plain": "a different constant",
    "from": "cv:distance.km-radius-6360",
    "to": "cv:distance.km-radius-6371",
    "quantity": "q:surface-distance",
    "rule": "Multiply by 6371 and divide by 6360.",
    "about": "",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C071"
    ]
   },
   {
    "id": "ad:earth-radius-6371.0088-to-6371",
    "type": "adapter",
    "label": "Earth radius 6371.0088 km to 6371 km",
    "nature": "constant",
    "nature_plain": "a different constant",
    "from": "cv:distance.km-radius-6371.0088",
    "to": "cv:distance.km-radius-6371",
    "quantity": "q:surface-distance",
    "rule": "Multiply by 6371 and divide by 6371.0088.",
    "about": "A change of about a metre and a half in a thousand kilometres.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C072"
    ]
   },
   {
    "id": "ad:earth-radius-6371-to-6373",
    "type": "adapter",
    "label": "Earth radius 6371 km to 6373 km",
    "nature": "constant",
    "nature_plain": "a different constant",
    "from": "cv:distance.km-radius-6371",
    "to": "cv:distance.km-radius-6373",
    "quantity": "q:surface-distance",
    "rule": "Multiply by 6373 and divide by 6371.",
    "about": "",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C073"
    ]
   },
   {
    "id": "ad:earth-radius-6371-to-6378.1",
    "type": "adapter",
    "label": "Earth radius 6371 km to 6378.1 km",
    "nature": "constant",
    "nature_plain": "a different constant",
    "from": "cv:distance.km-radius-6371",
    "to": "cv:distance.km-radius-6378.1",
    "quantity": "q:surface-distance",
    "rule": "Multiply by 6378.1 and divide by 6371.",
    "about": "",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C024"
    ]
   },
   {
    "id": "ad:swap-x-and-y",
    "type": "adapter",
    "label": "Swap x and y",
    "nature": "frame",
    "nature_plain": "a change of axes or starting direction",
    "from": "cv:direction.xyz-angle-from-y",
    "to": "cv:direction.xyz-angle-from-x",
    "quantity": "q:direction-3d",
    "rule": "Exchange the first two of the three numbers.",
    "about": "It is its own reverse.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C006"
    ]
   },
   {
    "id": "ad:north-east-down-to-east-north-up",
    "type": "adapter",
    "label": "North-east-down to east-north-up",
    "nature": "frame",
    "nature_plain": "a change of axes or starting direction",
    "from": "cv:direction.north-east-down",
    "to": "cv:direction.east-north-up",
    "quantity": "q:direction-3d",
    "rule": "Exchange the first two numbers and turn the sign of the third. On the way in, the dip angle changes sign as well as unit.",
    "about": "The geophysics library counts the dip of a magnetic field downwards; the cosmic-ray toolkit's answer only makes sense if it counts upwards.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C010"
    ]
   },
   {
    "id": "ad:drop-the-distance",
    "type": "adapter",
    "label": "Drop the distance, keep the two angles",
    "nature": "partial",
    "nature_plain": "works only in part",
    "from": "cv:angles.distance-vertical-horizon-half",
    "to": "cv:angles.vertical-then-horizon-radians",
    "quantity": "q:direction-3d",
    "rule": "Leave out the first of the three numbers. Only right for points with positive x.",
    "about": "For points with negative x the first function's own answer is half a turn out, and nothing done afterwards can tell which points those were.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C017"
    ]
   },
   {
    "id": "ad:reorder-angles",
    "type": "adapter",
    "label": "Reorder the angles",
    "nature": "order",
    "nature_plain": "a change of order",
    "from": "cv:angles.distance-horizon-degrees-vertical-radians",
    "to": "cv:angles.vertical-then-horizon-radians",
    "quantity": "q:direction-3d",
    "rule": "Leave out the distance, turn the horizon angle from degrees into radians, and put the angle from the vertical first.",
    "about": "",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C018"
    ]
   },
   {
    "id": "ad:angle-from-vertical",
    "type": "adapter",
    "label": "Angle from the x axis to angle from the vertical",
    "nature": "frame",
    "nature_plain": "a change of axes or starting direction",
    "from": "cv:flat.polar-from-x",
    "to": "cv:flat.polar-from-vertical",
    "quantity": "q:flat-point",
    "rule": "Replace the angle by a quarter turn (pi/2) minus the angle.",
    "about": "It is its own reverse.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C008"
    ]
   },
   {
    "id": "ad:polar-to-x-y",
    "type": "adapter",
    "label": "Distance and angle to x and y",
    "nature": "frame",
    "nature_plain": "a change of axes or starting direction",
    "from": "cv:flat.polar-from-x",
    "to": "cv:flat.x-y",
    "quantity": "q:flat-point",
    "rule": "x is distance times the cosine of the angle; y is distance times its sine.",
    "about": "Already in the catalogue twice, in a network-drawing library and an origami library.",
    "done_by": [
     "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
     "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart"
    ],
    "sheet_records": [
     "C007",
     "C067"
    ],
    "tried_on": []
   },
   {
    "id": "ad:x-y-to-polar",
    "type": "adapter",
    "label": "x and y to distance and angle",
    "nature": "frame",
    "nature_plain": "a change of axes or starting direction",
    "from": "cv:flat.x-y",
    "to": "cv:flat.polar-from-x",
    "quantity": "q:flat-point",
    "rule": "Distance by Pythagoras; angle from the two-argument arctangent, made positive.",
    "about": "Already in the catalogue.",
    "done_by": [
     "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar"
    ],
    "sheet_records": [
     "C007"
    ],
    "tried_on": []
   },
   {
    "id": "ad:perspective-degrees-rows-to-radians-list",
    "type": "adapter",
    "label": "Perspective: degrees and rows to radians and a flat list",
    "nature": "partial",
    "nature_plain": "works only in part",
    "from": "cv:perspective.degrees-four-rows",
    "to": "cv:perspective.radians-flat-list",
    "quantity": "q:perspective",
    "rule": "Turn the view angle into radians on the way in; read the four rows out one after another. Only for a view at least as wide as it is tall.",
    "about": "On a tall, narrow view the two differ on purpose, and no conversion makes them agree.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C080"
    ]
   },
   {
    "id": "ad:semitones-to-decibels",
    "type": "adapter",
    "label": "Semitones to decibels",
    "nature": "creative",
    "nature_plain": "a mapping to play with, not a unit conversion",
    "from": "cv:ratio.semitones",
    "to": "cv:ratio.decibels",
    "quantity": "q:log-ratio",
    "rule": "Multiply by 0.250858 (ten times the base-10 logarithm of 2, divided by 12).",
    "about": "The arithmetic is exact, but a musical interval is a ratio of frequencies and a decibel figure is a ratio of powers. This is a mapping to play with, not a unit conversion.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C075"
    ]
   },
   {
    "id": "ad:turn-the-sign-over",
    "type": "adapter",
    "label": "Turn the sign over",
    "nature": "sign",
    "nature_plain": "a change of sign",
    "from": "cv:ratio.minus-decibels",
    "to": "cv:ratio.decibels",
    "quantity": "q:log-ratio",
    "rule": "Multiply by -1.",
    "about": "It is its own reverse.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C076"
    ]
   },
   {
    "id": "ad:signed-to-unsigned-16-bit",
    "type": "adapter",
    "label": "Sound scale to image scale (16 bits)",
    "nature": "lossy",
    "nature_plain": "close but never exact",
    "from": "cv:sample.signed-16",
    "to": "cv:sample.unsigned-16",
    "quantity": "q:sample",
    "rule": "Add 32,767.",
    "about": "Never exact: one function cuts off the fraction and the other rounds, and the two scales differ in length by one step.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C079"
    ]
   },
   {
    "id": "ad:rock-units-to-si",
    "type": "adapter",
    "label": "Gigapascals to pascals",
    "nature": "unit",
    "nature_plain": "a change of unit",
    "from": "cv:stiffness.gigapascals",
    "to": "cv:stiffness.pascals",
    "quantity": "q:shear-stiffness",
    "rule": "Multiply by 1,000,000,000.",
    "about": "The two functions are the same sum. The difference is only in which units their comments tell you to type.",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C105"
    ]
   },
   {
    "id": "ad:bell-width",
    "type": "adapter",
    "label": "Bell-curve width to standard deviation",
    "nature": "constant",
    "nature_plain": "a different constant",
    "from": "cv:width.e-fold",
    "to": "cv:width.standard-deviation",
    "quantity": "q:bell-width",
    "rule": "Divide by the square root of 2.",
    "about": "",
    "done_by": [],
    "sheet_records": [],
    "tried_on": [
     "C112"
    ]
   },
   {
    "id": "ad:screen-value-to-light",
    "type": "adapter",
    "label": "Screen value to linear light",
    "nature": "unit",
    "nature_plain": "a change of unit",
    "from": "cv:light.screen-value",
    "to": "cv:light.linear",
    "quantity": "q:light",
    "rule": "The sRGB curve, decoded: a straight line near black, a power of 2.4 above it.",
    "about": "Already in the catalogue.",
    "done_by": [
     "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear"
    ],
    "sheet_records": [
     "C115"
    ],
    "tried_on": []
   },
   {
    "id": "ad:light-to-screen-value",
    "type": "adapter",
    "label": "Linear light to screen value",
    "nature": "unit",
    "nature_plain": "a change of unit",
    "from": "cv:light.linear",
    "to": "cv:light.screen-value",
    "quantity": "q:light",
    "rule": "The sRGB curve, encoded.",
    "about": "Already in the catalogue twice.",
    "done_by": [
     "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb",
     "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma"
    ],
    "sheet_records": [
     "C086",
     "C115"
    ],
    "tried_on": []
   }
  ],
  "functions": {
   "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance": {
    "named_as": "C047.A",
    "concept": "k:great-circle-distance",
    "role": "does",
    "takes": [
     "cv:places.latitude-longitude-degrees"
    ],
    "gives": "cv:distance.km-radius-6371",
    "fills": [],
    "note": "Takes the two places as two pairs rather than four separate numbers."
   },
   "fn:Evolving-AI-Lab/synthesizing:patchShow.py#L3:normalize": {
    "named_as": "C082.A",
    "concept": "k:stretch-0-to-1",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": ""
   },
   "fn:Flowm/satvis:scripts/starmap/cubemap.py#L208:encode": {
    "named_as": "C053.B",
    "concept": "k:screen-brightness-curve",
    "role": "uses",
    "takes": [
     "cv:light.linear"
    ],
    "gives": null,
    "fills": [
     "linear"
    ],
    "note": "Takes linear light and applies its own, simpler brightness curve (a power of 1/2.2 after a tone curve), not the sRGB one."
   },
   "fn:GeoBen93/Viscosity_of_magmatic_melts:magmatic_melt_viscosity_caluclator.ipynb:calculate_viscosity": {
    "named_as": "C055.A",
    "concept": "k:viscosity-in-a-flow",
    "role": "does",
    "takes": [],
    "gives": "cv:viscosity.as-the-constants-give",
    "fills": [],
    "note": "fieldlab/ runs this function with the notebook's own constants and treats the answer as pascal-seconds, because the notebook's chart marks the glass transition at 10 to the 12, which is its value in that unit. That is a reading of the notebook, not a statement in the code."
   },
   "fn:agilescientific/bruges:bruges/util/util.py#L180:next_pow2": {
    "named_as": "C101.A",
    "concept": "k:next-power-of-two",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": ""
   },
   "fn:agilescientific/bruges:bruges/util/util.py#L91:rms": {
    "named_as": "C104.B",
    "concept": "k:root-mean-square",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": ""
   },
   "fn:agilescientific/in-bruges:notebooks_dev/Fluidsubs_from_ezygeo-ai_for_checking.ipynb:msat": {
    "named_as": "C105.B",
    "concept": "k:shear-stiffness",
    "role": "does",
    "takes": [],
    "gives": "cv:stiffness.gigapascals",
    "fills": [],
    "note": ""
   },
   "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth": {
    "named_as": "C001.A",
    "concept": "k:bearing-between-places",
    "role": "does",
    "takes": [
     "cv:places.latitude-longitude-degrees"
    ],
    "gives": "cv:bearing.degrees-clockwise-from-north",
    "fills": [],
    "note": ""
   },
   "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine": {
    "named_as": "C019.A",
    "concept": "k:great-circle-distance",
    "role": "does",
    "takes": [
     "cv:places.latitude-longitude-degrees"
    ],
    "gives": "cv:distance.km-radius-6371",
    "fills": [],
    "note": ""
   },
   "fn:bqpseismology/seismology:src/seismology/source.py#L107:spherical_to_cartesian": {
    "named_as": "C005.A",
    "concept": "k:angles-to-xyz",
    "role": "does",
    "takes": [],
    "gives": "cv:direction.xyz-angle-from-x",
    "fills": [],
    "note": ""
   },
   "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine": {
    "named_as": "C022.B",
    "concept": "k:great-circle-distance",
    "role": "does",
    "takes": [
     "cv:places.latitude-longitude-degrees"
    ],
    "gives": "cv:distance.km-radius-6360",
    "fills": [],
    "note": ""
   },
   "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma": {
    "named_as": "C086.B",
    "concept": "k:screen-brightness-curve",
    "role": "does",
    "takes": [
     "cv:light.linear"
    ],
    "gives": "cv:light.screen-value",
    "fills": [
     "im_in"
    ],
    "note": ""
   },
   "fn:david-rx/BioLingual:CLAP/src/laion_clap/training/data.py#L97:float32_to_int16": {
    "named_as": "C078.A",
    "concept": "k:fill-16-bits",
    "role": "does",
    "takes": [],
    "gives": "cv:sample.signed-16",
    "fills": [],
    "note": ""
   },
   "fn:davofis/computational_seismology:Aki_Rich_sol/double_coupled.ipynb:cart2sph": {
    "named_as": "C017.A",
    "concept": "k:xyz-to-angles",
    "role": "does",
    "takes": [],
    "gives": "cv:angles.distance-vertical-horizon-half",
    "fills": [],
    "note": ""
   },
   "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar": {
    "named_as": "C007.A",
    "concept": "k:polar-on-a-sheet",
    "role": "does",
    "takes": [
     "cv:flat.x-y"
    ],
    "gives": "cv:flat.polar-from-x",
    "fills": [
     "x",
     "y"
    ],
    "note": ""
   },
   "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian": {
    "named_as": "C067.A",
    "concept": "k:polar-on-a-sheet",
    "role": "does",
    "takes": [
     "cv:flat.polar-from-x"
    ],
    "gives": "cv:flat.x-y",
    "fills": [
     "r",
     "theta"
    ],
    "note": ""
   },
   "fn:fatiando/fatiando:fatiando/seismic/elastic_moduli.py#L52:lame_mu": {
    "named_as": "C105.A",
    "concept": "k:shear-stiffness",
    "role": "does",
    "takes": [],
    "gives": "cv:stiffness.pascals",
    "fills": [],
    "note": ""
   },
   "fn:fatiando/fatiando:fatiando/utils.py#L285:ang2vec": {
    "named_as": "C066.A",
    "concept": "k:angles-to-xyz",
    "role": "does",
    "takes": [],
    "gives": "cv:direction.north-east-down",
    "fills": [],
    "note": ""
   },
   "fn:fatiando/fatiando:fatiando/utils.py#L322:dircos": {
    "named_as": "C010.A",
    "concept": "k:angles-to-xyz",
    "role": "does",
    "takes": [],
    "gives": "cv:direction.north-east-down",
    "fills": [],
    "note": ""
   },
   "fn:fatiando/fatiando:fatiando/utils.py#L508:gaussian": {
    "named_as": "C112.A",
    "concept": "k:bell-curve",
    "role": "does",
    "takes": [
     "cv:width.e-fold"
    ],
    "gives": null,
    "fills": [
     "std"
    ],
    "note": ""
   },
   "fn:glumpy/glumpy:examples/earth.py#L15:spheric_to_cartesian": {
    "named_as": "C006.A",
    "concept": "k:angles-to-xyz",
    "role": "does",
    "takes": [],
    "gives": "cv:direction.xyz-angle-from-y",
    "fills": [],
    "note": ""
   },
   "fn:glumpy/glumpy:examples/tutorial/glut-cube.py#L72:perspective": {
    "named_as": "C080.A",
    "concept": "k:perspective",
    "role": "does",
    "takes": [],
    "gives": "cv:perspective.degrees-four-rows",
    "fills": [],
    "note": ""
   },
   "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart": {
    "named_as": "C008.B",
    "concept": "k:polar-on-a-sheet",
    "role": "does",
    "takes": [
     "cv:flat.polar-from-vertical"
    ],
    "gives": "cv:flat.x-y",
    "fills": [
     "r",
     "theta"
    ],
    "note": ""
   },
   "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p": {
    "named_as": "C002.B",
    "concept": "k:bearing-between-places",
    "role": "uses",
    "takes": [
     "cv:bearing.radians-clockwise-from-north"
    ],
    "gives": null,
    "fills": [
     "azimuths"
    ],
    "note": "Its code only takes sines and cosines of the angle, so radians is certain; that the angle starts from north is the usual seismological reading, not something the code states."
   },
   "fn:hvasbath/beat:beat/models/distributions.py#L225:cartesian_from_polar": {
    "named_as": "C004.A",
    "concept": "k:angles-to-xyz",
    "role": "does",
    "takes": [],
    "gives": "cv:direction.xyz-angle-from-x",
    "fills": [],
    "note": ""
   },
   "fn:ideoforms/isobar:isobar/util.py#L204:frequency_ratio_to_midi_semitones": {
    "named_as": "C075.A",
    "concept": "k:log-ratio",
    "role": "does",
    "takes": [],
    "gives": "cv:ratio.semitones",
    "fills": [],
    "note": ""
   },
   "fn:ideoforms/isobar:isobar/util.py#L22:normalize": {
    "named_as": "C096.B",
    "concept": "k:shares-of-a-whole",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": ""
   },
   "fn:interactive-sonification/pya:pya/helper/helpers.py#L189:next_pow2": {
    "named_as": "C101.B",
    "concept": "k:next-power-of-two",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": ""
   },
   "fn:interactive-sonification/pya:pya/helper/helpers.py#L46:normalize": {
    "named_as": "C081.B",
    "concept": "k:stretch-0-to-1",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": ""
   },
   "fn:kaist-ami/Paint-it:nvdiff_render/util.py#L68:mse_to_psnr": {
    "named_as": "C076.A",
    "concept": "k:log-ratio",
    "role": "does",
    "takes": [],
    "gives": "cv:ratio.minus-decibels",
    "fills": [],
    "note": ""
   },
   "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km": {
    "named_as": "C049.A",
    "concept": "k:arc-and-kilometres",
    "role": "does",
    "takes": [
     "cv:distance.degrees-of-arc"
    ],
    "gives": "cv:distance.km-radius-6371",
    "fills": [
     "degrees"
    ],
    "note": ""
   },
   "fn:lmizrahi/etas:etas/inversion.py#L320:haversine": {
    "named_as": "C024.B",
    "concept": "k:great-circle-distance",
    "role": "does",
    "takes": [
     "cv:places.radians-latitudes-first"
    ],
    "gives": "cv:distance.km-radius-6378.1",
    "fills": [],
    "note": ""
   },
   "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing": {
    "named_as": "C001.B",
    "concept": "k:bearing-between-places",
    "role": "does",
    "takes": [],
    "gives": "cv:bearing.degrees-clockwise-from-north",
    "fills": [],
    "note": "Takes one place and always aims at the magnetic pole, so it is the same formula with the second place fixed."
   },
   "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/plugins/utils.py#L24:normalized_to_uint16": {
    "named_as": "C079.B",
    "concept": "k:fill-16-bits",
    "role": "does",
    "takes": [],
    "gives": "cv:sample.unsigned-16",
    "fills": [],
    "note": ""
   },
   "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/utils/optimization.py#L53:gaussian_1d": {
    "named_as": "C112.B",
    "concept": "k:bell-curve",
    "role": "does",
    "takes": [
     "cv:width.standard-deviation"
    ],
    "gives": null,
    "fills": [
     "sigma"
    ],
    "note": ""
   },
   "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth": {
    "named_as": "C065.B",
    "concept": "k:bearing-between-places",
    "role": "does",
    "takes": [
     "cv:places.longitude-latitude-degrees"
    ],
    "gives": "cv:bearing.degrees-clockwise-from-north",
    "fills": [],
    "note": ""
   },
   "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L98:spherical_to_cartesian": {
    "named_as": "C009.A",
    "concept": "k:angles-to-xyz",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": "Longitude, latitude and depth to kilometres from the Earth's centre."
   },
   "fn:morganjwilliams/exploratory-geochemistry:src/compositions.py#L7:close": {
    "named_as": "C096.A",
    "concept": "k:shares-of-a-whole",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": ""
   },
   "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy": {
    "named_as": "C045.B",
    "concept": "k:bearing-between-places",
    "role": "uses",
    "takes": [
     "cv:bearing.degrees-clockwise-from-north"
    ],
    "gives": null,
    "fills": [
     "angle"
    ],
    "note": "Turns a bearing into an east step and a north step for a simulated ship."
   },
   "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass": {
    "named_as": "C044.B",
    "concept": "k:bearing-between-places",
    "role": "uses",
    "takes": [
     "cv:bearing.degrees-clockwise-from-north"
    ],
    "gives": null,
    "fills": [
     "deg"
    ],
    "note": "Turns a bearing into one of sixteen compass names."
   },
   "fn:nu-radio/radiotools:radiotools/helper.py#L13:linear_to_dB": {
    "named_as": "C075.B",
    "concept": "k:log-ratio",
    "role": "does",
    "takes": [],
    "gives": "cv:ratio.decibels",
    "fills": [],
    "note": ""
   },
   "fn:nu-radio/radiotools:radiotools/helper.py#L229:spherical_to_cartesian": {
    "named_as": "C004.B",
    "concept": "k:angles-to-xyz",
    "role": "does",
    "takes": [],
    "gives": "cv:direction.xyz-angle-from-x",
    "fills": [],
    "note": ""
   },
   "fn:nu-radio/radiotools:radiotools/helper.py#L241:cartesian_to_spherical": {
    "named_as": "C017.B",
    "concept": "k:xyz-to-angles",
    "role": "does",
    "takes": [],
    "gives": "cv:angles.vertical-then-horizon-radians",
    "fills": [],
    "note": ""
   },
   "fn:nu-radio/radiotools:radiotools/helper.py#L419:get_magnetic_field_vector_from_inc": {
    "named_as": "C010.B",
    "concept": "k:angles-to-xyz",
    "role": "does",
    "takes": [],
    "gives": "cv:direction.east-north-up",
    "fills": [],
    "note": ""
   },
   "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector": {
    "named_as": "C003.B",
    "concept": "k:bearing-between-places",
    "role": "uses",
    "takes": [
     "cv:bearing.radians-anticlockwise-from-east"
    ],
    "gives": null,
    "fills": [
     "azimuth"
    ],
    "note": "A helper in the same file says x points east and y north."
   },
   "fn:nu-radio/radiotools:radiotools/helper.py#L882:covariance_to_correlation": {
    "named_as": "C097.A",
    "concept": "k:covariance-to-correlation",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": ""
   },
   "fn:patrickscottbest/balloonwars:balloonwars.py#L13:reynolds_pipe": {
    "named_as": "C055.B",
    "concept": "k:viscosity-in-a-flow",
    "role": "uses",
    "takes": [
     "cv:viscosity.pascal-seconds"
    ],
    "gives": null,
    "fills": [
     "viscosity"
    ],
    "note": ""
   },
   "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine": {
    "named_as": "C019.B",
    "concept": "k:great-circle-distance",
    "role": "does",
    "takes": [
     "cv:places.latitude-longitude-degrees"
    ],
    "gives": "cv:distance.km-radius-6371",
    "fills": [],
    "note": ""
   },
   "fn:rabbit-ear/rabbit-ear:src/math/matrix4.js#L317:makePerspectiveMatrix4": {
    "named_as": "C080.B",
    "concept": "k:perspective",
    "role": "does",
    "takes": [],
    "gives": "cv:perspective.radians-flat-list",
    "fills": [],
    "note": ""
   },
   "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart": {
    "named_as": "C007.B",
    "concept": "k:polar-on-a-sheet",
    "role": "does",
    "takes": [
     "cv:flat.polar-from-x"
    ],
    "gives": "cv:flat.x-y",
    "fills": [
     "a",
     "d"
    ],
    "note": "Takes the angle first, then the distance."
   },
   "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine": {
    "named_as": "C020.B",
    "concept": "k:great-circle-distance",
    "role": "does",
    "takes": [
     "cv:places.latitude-longitude-degrees"
    ],
    "gives": "cv:distance.km-radius-6371",
    "fills": [],
    "note": ""
   },
   "fn:seisbench/seisbench:seisbench/util/torch_helpers.py#L23:min_max_normalization": {
    "named_as": "C081.A",
    "concept": "k:stretch-0-to-1",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": ""
   },
   "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine": {
    "named_as": "C023.B",
    "concept": "k:great-circle-distance",
    "role": "does",
    "takes": [
     "cv:places.latitude-longitude-degrees"
    ],
    "gives": "cv:distance.degrees-of-arc",
    "fills": [],
    "note": ""
   },
   "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km": {
    "named_as": "C021.B",
    "concept": "k:great-circle-distance",
    "role": "does",
    "takes": [
     "cv:places.latitude-longitude-degrees"
    ],
    "gives": "cv:distance.km-radius-6371.0088",
    "fills": [],
    "note": ""
   },
   "fn:timpol/pysoplot:src/pysoplot/misc.py#L65:covmat_to_cormat": {
    "named_as": "C097.B",
    "concept": "k:covariance-to-correlation",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": ""
   },
   "fn:timsainb/noisereduce:noisereduce/utils.py#L12:float32_to_int16": {
    "named_as": "C078.B",
    "concept": "k:fill-16-bits",
    "role": "does",
    "takes": [],
    "gives": "cv:sample.signed-16",
    "fills": [],
    "note": ""
   },
   "fn:tjyank/orrery-tui:orrery/stellar/coords.py#L33:equatorial_xyz": {
    "named_as": "C041.A",
    "concept": "k:angles-to-xyz",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": "Two sky angles in degrees and a distance."
   },
   "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear": {
    "named_as": "C053.A",
    "concept": "k:screen-brightness-curve",
    "role": "does",
    "takes": [
     "cv:light.screen-value"
    ],
    "gives": "cv:light.linear",
    "fills": [
     "value"
    ],
    "note": ""
   },
   "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb": {
    "named_as": "C086.A",
    "concept": "k:screen-brightness-curve",
    "role": "does",
    "takes": [
     "cv:light.linear"
    ],
    "gives": "cv:light.screen-value",
    "fills": [
     "value"
    ],
    "note": ""
   },
   "fn:waidyanatha/openeew-seismology:utils/plot_event.py#L27:globe_distance": {
    "named_as": "C073.B",
    "concept": "k:great-circle-distance",
    "role": "does",
    "takes": [
     "cv:places.latitude-longitude-degrees"
    ],
    "gives": "cv:distance.km-radius-6373",
    "fills": [],
    "note": ""
   },
   "fn:xaviermouy/ecosound:ecosound/localization/archive/initial_tes.py#L185:cartesian2spherical": {
    "named_as": "C018.A",
    "concept": "k:xyz-to-angles",
    "role": "does",
    "takes": [],
    "gives": "cv:angles.distance-horizon-degrees-vertical-radians",
    "fills": [],
    "note": ""
   },
   "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km": {
    "named_as": "C049.B",
    "concept": "k:arc-and-kilometres",
    "role": "does",
    "takes": [
     "cv:distance.degrees-of-arc"
    ],
    "gives": "cv:distance.km-radius-6371",
    "fills": [
     "deg"
    ],
    "note": ""
   },
   "fn:xumi1993/seispy:seispy/geo.py#L234:spherical2cartesian": {
    "named_as": "C009.B",
    "concept": "k:angles-to-xyz",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": "Longitude, latitude and depth to kilometres from the Earth's centre."
   },
   "fn:xumi1993/seispy:seispy/geo.py#L272:rssq": {
    "named_as": "C104.A",
    "concept": "k:root-mean-square",
    "role": "does",
    "takes": [],
    "gives": null,
    "fills": [],
    "note": ""
   },
   "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg": {
    "named_as": "C048.B",
    "concept": "k:arc-and-kilometres",
    "role": "does",
    "takes": [
     "cv:distance.km-radius-6371"
    ],
    "gives": "cv:distance.degrees-of-arc",
    "fills": [
     "km"
    ],
    "note": ""
   }
  },
  "checks": {
   "C002": {
    "record": "C002",
    "adapters": [
     "ad:degrees-to-radians"
    ],
    "functions": [
     "calculate_azimuth (aradfarahani/Seismology)",
     "radiation_weights_p (hvasbath/beat)"
    ],
    "fed": "A station due north of the earthquake and one due east of it, where the six weights are known in advance, plus Tehran to Tabriz. Ray leaving at 60 degrees.",
    "without": "The due-east bearing of 90 fed straight in gives [0.1506, 0.5994, 0.25, -0.6009, -0.388, 0.7742]; the first weight should be 0. For Tehran to Tabriz, 5 of the 6 weights change and 2 change sign.",
    "with": "With degrees turned into radians both stations give the known weights, e.g. due east [0, 0.75, 0.25, 0, 0, 0.866].",
    "cases": 2,
    "closeness": "to 13 decimal places",
    "measure": "largest difference from the known weights",
    "verdict": "agrees",
    "note": "The known weights assume the second function's first axis is north, as is usual in seismology; its code does not say."
   },
   "C003": {
    "record": "C003",
    "adapters": [
     "ad:compass-to-maths-angle"
    ],
    "functions": [
     "calculate_azimuth (aradfarahani/Seismology)",
     "get_lorentzforce_vector (nu-radio/radiotools)"
    ],
    "fed": "A level direction pointing due north, then due east, with the magnetic field set straight up. In the second function's own frame (x east, y north) the push must then point due east, then due south.",
    "without": "The due-north bearing of 0 fed straight in gives a push of [0, -1, 0]: due south, which is wrong.",
    "with": "Converted (a quarter turn minus the bearing, in radians) the pushes are [1, 0, 0] and [0, -1, 0]: east, then south.",
    "cases": 2,
    "closeness": "to 13 decimal places",
    "measure": "largest difference from the known direction",
    "verdict": "agrees",
    "note": ""
   },
   "C006": {
    "record": "C006",
    "adapters": [
     "ad:swap-x-and-y"
    ],
    "functions": [
     "spheric_to_cartesian (glumpy/glumpy)",
     "cartesian_from_polar (hvasbath/beat)"
    ],
    "fed": "Six pairs of angles, radius 1, the same pair given to both.",
    "without": "Straight across they differ by up to 1.25. One pair gives [0.5334, -0.714, 0.4536] in the first and [-0.714, 0.5334, 0.4536] in the second.",
    "with": "With the first two numbers of the first answer swapped, all six agree.",
    "cases": 6,
    "closeness": "to 7 decimal places",
    "measure": "largest difference in any coordinate",
    "verdict": "agrees",
    "note": "The first function stores single-precision numbers, so agreement stops at about seven figures."
   },
   "C008": {
    "record": "C008",
    "adapters": [
     "ad:angle-from-vertical"
    ],
    "functions": [
     "to_polar (ericmjl/nxviz)",
     "polar2cart (guaix-ucm/megara-tools)"
    ],
    "fed": "Six points on a flat sheet, each turned into a distance and an angle by the first function, then back into x and y by the second.",
    "without": "Straight across, (-3, 4) comes back as [4, -3].",
    "with": "With the angle replaced by a quarter turn minus the angle, every point comes back where it started; (-3, 4) returns as [-3, 4].",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest distance from the starting point",
    "verdict": "agrees",
    "note": ""
   },
   "C010": {
    "record": "C010",
    "adapters": [
     "ad:degrees-to-radians",
     "ad:north-east-down-to-east-north-up"
    ],
    "functions": [
     "dircos (fatiando/fatiando)",
     "get_magnetic_field_vector_from_inc (nu-radio/radiotools)"
    ],
    "fed": "Six magnetic field directions given as a dip angle and a compass angle, in degrees.",
    "without": "For dip 67 and compass 2 the first gives [0.3905, 0.01364, 0.9205]. The second, given the same two numbers as radians, gives [0.01364, 0.3905, 0.9205]: the first two swapped, the third the same number with the opposite meaning.",
    "with": "Treating the first answer as north, east, down and the second as east, north, up, they describe the same arrow once the dip's sign is turned over on the way in: all six agree.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference in any coordinate",
    "verdict": "agrees",
    "note": "The second function does not say which way its dip angle counts. This check shows it must count upwards for its answer to be east, north, up."
   },
   "C017": {
    "record": "C017",
    "adapters": [
     "ad:drop-the-distance"
    ],
    "functions": [
     "cart2sph (davofis/computational_seismology)",
     "cartesian_to_spherical (nu-radio/radiotools)"
    ],
    "fed": "Six points in space: three with positive x, three with negative x.",
    "without": "The first answers distance, angle from the vertical, angle round the horizon; the second leaves the distance out.",
    "with": "With the distance dropped, the three points with positive x agree. The three with negative x do not: for (-1, 1, 1) the horizon angle is -0.7854 in the first and 2.356 in the second, exactly half a turn apart, and the same happens for the other two.",
    "cases": 3,
    "closeness": "exactly",
    "measure": "largest difference in either angle, positive x only",
    "verdict": "agrees in part",
    "note": "No adapter can repair the negative-x side: the first function cannot tell which side a point is on."
   },
   "C018": {
    "record": "C018",
    "adapters": [
     "ad:degrees-to-radians",
     "ad:reorder-angles"
    ],
    "functions": [
     "cartesian2spherical (xaviermouy/ecosound)",
     "cartesian_to_spherical (nu-radio/radiotools)"
    ],
    "fed": "Six points in space, on both sides of every axis.",
    "without": "For (-1, 1, 1) the first gives [1.732, 135, 0.9553] (distance, horizon angle in degrees, angle from the vertical in radians); the second gives [0.9553, 2.356].",
    "with": "With the distance dropped, the horizon angle turned into radians and the two angles put in the other order, all six agree.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference in either angle",
    "verdict": "agrees",
    "note": ""
   },
   "C022": {
    "record": "C022",
    "adapters": [
     "ad:earth-radius-6371-to-6360"
    ],
    "functions": [
     "haversine (aradfarahani/Seismology)",
     "Haversine (brodeau/gonzag)"
    ],
    "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
    "without": "London to Paris is 343.5561 km in the first and 342.9629 km in the second.",
    "with": "Multiplying the first answer by 6360 / 6371 (the two Earth radii) gives the second, for all six pairs.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference as a fraction of the distance",
    "verdict": "agrees",
    "note": ""
   },
   "C023": {
    "record": "C023",
    "adapters": [
     "ad:kilometres-to-degrees-of-arc"
    ],
    "functions": [
     "haversine (aradfarahani/Seismology)",
     "haversine (seisman/HinetPy)",
     "km2deg (xumi1993/seispy)"
    ],
    "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
    "without": "London to Paris is 343.556 (kilometres) in the first and 3.08967 (degrees of arc) in the second.",
    "with": "The converter is itself in the catalogue: km2deg (xumi1993/seispy). Passing the first answer through it gives the second, for all six pairs.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference as a fraction of the distance",
    "verdict": "agrees",
    "note": ""
   },
   "C024": {
    "record": "C024",
    "adapters": [
     "ad:places-to-radians-latitudes-first",
     "ad:earth-radius-6371-to-6378.1"
    ],
    "functions": [
     "haversine (aradfarahani/Seismology)",
     "haversine (lmizrahi/etas)"
    ],
    "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
    "without": "London to Paris is 343.556 km in the first. The second, given the same four numbers in the same order, says 12514.8.",
    "with": "With the places turned into radians and reordered (both latitudes, then both longitudes), and the first answer scaled by 6378.1 / 6371, all six agree.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference as a fraction of the distance",
    "verdict": "agrees",
    "note": ""
   },
   "C065": {
    "record": "C065",
    "adapters": [
     "ad:latitude-first-to-longitude-first"
    ],
    "functions": [
     "calculate_azimuth (aradfarahani/Seismology)",
     "azimuth (mnky9800n/Python-course-materials-for-seismology-students)"
    ],
    "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
    "without": "Tehran to Tabriz is 301.9893 degrees in the first. The second, given the numbers in the first one's order, says 161.87.",
    "with": "With each latitude and longitude swapped on the way in, the two agree for all six pairs.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference in degrees",
    "verdict": "agrees",
    "note": ""
   },
   "C071": {
    "record": "C071",
    "adapters": [
     "ad:earth-radius-6360-to-6371"
    ],
    "functions": [
     "Haversine (brodeau/gonzag)",
     "haversine (rsamer/lightning-radar)"
    ],
    "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
    "without": "London to Paris is 342.9629 km in the first and 343.5561 km in the second.",
    "with": "Multiplying the first answer by 6371 / 6360 (the two Earth radii) gives the second, for all six pairs.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference as a fraction of the distance",
    "verdict": "agrees",
    "note": ""
   },
   "C072": {
    "record": "C072",
    "adapters": [
     "ad:earth-radius-6371.0088-to-6371"
    ],
    "functions": [
     "haversine_km (strangeloopcanon/paleontology_analytics)",
     "haversine (rsamer/lightning-radar)"
    ],
    "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
    "without": "London to Paris is 343.5565 km in the first and 343.5561 km in the second.",
    "with": "Multiplying the first answer by 6371 / 6371.0088 (the two Earth radii) gives the second, for all six pairs.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference as a fraction of the distance",
    "verdict": "agrees",
    "note": ""
   },
   "C073": {
    "record": "C073",
    "adapters": [
     "ad:earth-radius-6371-to-6373"
    ],
    "functions": [
     "haversine (aradfarahani/Seismology)",
     "globe_distance (waidyanatha/openeew-seismology)"
    ],
    "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
    "without": "London to Paris is 343.5561 km in the first and 343.6639 km in the second.",
    "with": "Multiplying the first answer by 6373 / 6371 (the two Earth radii) gives the second, for all six pairs.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference as a fraction of the distance",
    "verdict": "agrees",
    "note": ""
   },
   "C075": {
    "record": "C075",
    "adapters": [
     "ad:semitones-to-decibels"
    ],
    "functions": [
     "frequency_ratio_to_midi_semitones (ideoforms/isobar)",
     "linear_to_dB (nu-radio/radiotools)"
    ],
    "fed": "Six ratios from a half to ten.",
    "without": "A doubling is 12 in the first (semitones) and 3.0103 in the second (decibels).",
    "with": "Multiplying the first answer by 0.250858 gives the second for all six ratios.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference in decibels",
    "verdict": "agrees",
    "note": "The numbers convert exactly, but a pitch interval and a power ratio are different things. Treat this as a mapping to play with, not a unit conversion."
   },
   "C076": {
    "record": "C076",
    "adapters": [
     "ad:turn-the-sign-over"
    ],
    "functions": [
     "mse_to_psnr (kaist-ami/Paint-it)",
     "linear_to_dB (nu-radio/radiotools)"
    ],
    "fed": "Six values from 0.003 to 2.",
    "without": "For 0.01 the first gives 20 and the second -20.",
    "with": "With the sign turned over, all six agree.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference in decibels",
    "verdict": "agrees",
    "note": ""
   },
   "C079": {
    "record": "C079",
    "adapters": [
     "ad:signed-to-unsigned-16-bit"
    ],
    "functions": [
     "float32_to_int16 (david-rx/BioLingual)",
     "normalized_to_uint16 (mesoSPIM/mesoSPIM-control)"
    ],
    "fed": "2,001 evenly spaced loudness values from -1 to 1. The second function was given the same values moved onto its own 0-to-1 range.",
    "without": "The first fills -32767 to 32767, the second 0 to 65535, so straight across they are about 32,767 apart.",
    "with": "Adding 32,767 to the first answer matches the second exactly for 749 of the 2,001 values, is one step out for 1,001 and two steps out for 251. It cannot be made exact: one function cuts off the fraction, the other rounds, and the two scales are 65,534 and 65,535 steps long.",
    "cases": 2001,
    "closeness": "to within 2",
    "measure": "largest difference in steps out of 65,535",
    "verdict": "close, not exact",
    "note": ""
   },
   "C080": {
    "record": "C080",
    "adapters": [
     "ad:perspective-degrees-rows-to-radians-list"
    ],
    "functions": [
     "perspective (glumpy/glumpy)",
     "makePerspectiveMatrix4 (rabbit-ear/rabbit-ear)"
    ],
    "fed": "Six views: four at least as wide as they are tall, two taller than wide. The second function runs in the blender's locked-down JavaScript runner.",
    "without": "For a 60 degree view, 3 wide to 2 tall, the first starts [1.155, 1.732]. The second, given 60 as if it were radians, starts [-0.1041, -0.1561].",
    "with": "With the angle turned into radians and the four rows read out one after another, all sixteen numbers agree for the four wide views. For the two tall views they differ, by 0.805 at least: the second function applies the angle to the narrower side on purpose.",
    "cases": 4,
    "closeness": "to 7 decimal places",
    "measure": "largest difference in any of the sixteen numbers, wide views only",
    "verdict": "agrees in part",
    "note": "The first function stores single-precision numbers, so agreement stops at about seven figures."
   },
   "C105": {
    "record": "C105",
    "adapters": [
     "ad:rock-units-to-si"
    ],
    "functions": [
     "lame_mu (fatiando/fatiando)",
     "msat (agilescientific/in-bruges)"
    ],
    "fed": "Six rocks, each given as a shear-wave speed and a density.",
    "without": "For 2.4 km/s and 2.65 g/cc the second gives 15.264. The first, given the same rock as 2400 m/s and 2650 kg/m3, gives 1.5264e+10.",
    "with": "They are the same sum. The second's answer is in gigapascals when fed km/s and g/cc; times 1,000,000,000 it equals the first's answer in pascals, for all six rocks.",
    "cases": 6,
    "closeness": "to 13 decimal places",
    "measure": "largest difference as a fraction of the stiffness",
    "verdict": "agrees",
    "note": ""
   },
   "C112": {
    "record": "C112",
    "adapters": [
     "ad:bell-width"
    ],
    "functions": [
     "gaussian (fatiando/fatiando)",
     "gaussian_1d (mesoSPIM/mesoSPIM-control)"
    ],
    "fed": "Three bell curves (different centres and widths), each sampled at 41 points.",
    "without": "Given the same width they differ by up to 0.25 of the curve's height.",
    "with": "With the first one's width divided by the square root of 2 before it goes into the second, the curves are the same.",
    "cases": 3,
    "closeness": "to 13 decimal places",
    "measure": "largest difference in the curve's height",
    "verdict": "agrees",
    "note": ""
   }
  }
 },
 "routes": {
  "about": "Where one function's answer could go next, worked out by rule from the sheet and the hand-written vocabulary. Only the links graded 'on the sheet' are checked connections. The rest are leads.",
  "grades": [
   {
    "grade": "sheet",
    "label": "On the sheet",
    "means": "The sheet has a record of one feeding the other."
   },
   {
    "grade": "pair",
    "label": "Tried on this pair",
    "means": "The sheet files these two as the same quantity written differently, and the adapter between them was tried on these two functions."
   },
   {
    "grade": "implied",
    "label": "Follows from two records",
    "means": "One sheet record says a function feeds the second; another says the first is the same calculation as that function. Nobody has fed these two together."
   },
   {
    "grade": "fits",
    "label": "Fits by the vocabulary",
    "means": "The hand-written vocabulary says the first one's answer is written the way the second expects. Nobody has fed these two together."
   },
   {
    "grade": "adapter",
    "label": "Fits with an adapter",
    "means": "It would fit after the named conversion. Nobody has fed these two together."
   }
  ],
  "counts_not_counted_as_checked_records": {
   "links": 76,
   "by_grade": {
    "sheet": 16,
    "pair": 3,
    "implied": 7,
    "fits": 19,
    "adapter": 31
   },
   "plain_links": 38,
   "flagged_links": 38,
   "new_plain_links_not_on_the_sheet": 20,
   "experiments": 14,
   "dead_ends": 22,
   "routes_of_three_or_more_functions": 156,
   "of_those_without_a_round_trip_or_repeat": 0,
   "trials": 20,
   "trials_by_verdict": {
    "agrees": 19,
    "agrees in part": 1,
    "fails": 0,
    "not run": 0
   }
  },
  "links": [
   {
    "from": "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C048"
      ],
      "why": "C048: Yes."
     },
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Kilometres, Earth radius 6371 km”."
     }
    ],
    "grade": "sheet",
    "id": "L:ba04ca6349",
    "records": [
     "C048"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "km",
      "optional": false
     }
    ],
    "fills": [
     "km"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
    "to": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C045"
      ],
      "why": "C045: Yes."
     },
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Degrees, clockwise from north”."
     }
    ],
    "grade": "sheet",
    "id": "L:9d8715bb36",
    "records": [
     "C045"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "angle",
      "optional": false
     }
    ],
    "fills": [
     "angle"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
    "to": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C044"
      ],
      "why": "C044: Yes."
     },
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Degrees, clockwise from north”."
     }
    ],
    "grade": "sheet",
    "id": "L:4fa65f6bc8",
    "records": [
     "C044"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:GeoBen93/Viscosity_of_magmatic_melts:magmatic_melt_viscosity_caluclator.ipynb:calculate_viscosity",
    "to": "fn:patrickscottbest/balloonwars:balloonwars.py#L13:reynolds_pipe",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C055"
      ],
      "why": "C055: Yes, as far as the code shows. The second asks for pascal-seconds; the first gives a plain viscosity, not its logarithm, in whatever unit its constants are for."
     }
    ],
    "grade": "sheet",
    "id": "L:1a4b9af40e",
    "records": [
     "C055"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "density",
      "optional": false
     },
     {
      "name": "velocity",
      "optional": false
     },
     {
      "name": "diameter",
      "optional": false
     },
     {
      "name": "viscosity",
      "optional": false
     }
    ],
    "fills": [
     "viscosity"
    ],
    "still_needed": [
     "density",
     "velocity",
     "diameter"
    ],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:GRiMMBIENT/grimm:tools/sampleio.py#L352:to_int16",
    "to": "fn:timsainb/noisereduce:noisereduce/utils.py#L4:int16_to_float32",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C052"
      ],
      "why": "C052: Yes, though it is not a round trip: the first rescales to its own peak."
     }
    ],
    "grade": "sheet",
    "id": "L:07f8b0af16",
    "records": [
     "C052"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "data",
      "optional": false
     }
    ],
    "fills": [
     "data"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
    "to": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C046"
      ],
      "why": "C046: Yes."
     },
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Degrees, clockwise from north”."
     }
    ],
    "grade": "sheet",
    "id": "L:159a47e1c0",
    "records": [
     "C046"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:microsoft/SPARROW:sparrow/controller_settings.py#L130:volts_to_bytes",
    "to": "fn:synetica/enlink-decoder:chirpstack/archive/enLink IAQ OAQ codec.js#L247:bytesToHex",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C057"
      ],
      "why": "C057: Yes."
     }
    ],
    "grade": "sheet",
    "id": "L:a2ff9525fc",
    "records": [
     "C057"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "bytes",
      "optional": false
     }
    ],
    "fills": [
     "bytes"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:movsim/traffic-simulation-de:js/colormanip.js#L22:hslToRgb",
    "to": "fn:xizhonghua/origami:src/js/extension.js#L244:r2h",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C036"
      ],
      "why": "C036: Yes."
     }
    ],
    "grade": "sheet",
    "id": "L:48fe4b1e88",
    "records": [
     "C036"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "rgb",
      "optional": false
     }
    ],
    "fills": [
     "rgb"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:NCAR/music-box-interactive:src/components/Plots/temperatureUnits.js#L7:toKelvin",
    "to": "fn:TerjeRu/orrery:ui/src/data-panel.js#L38:fmtTemp",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C012"
      ],
      "why": "C012: Yes."
     }
    ],
    "grade": "sheet",
    "id": "L:0eb9371d6d",
    "records": [
     "C012"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "kelvin",
      "optional": false
     }
    ],
    "fills": [
     "kelvin"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:nforrester/NexPlane:nexstar.py#L52:b24_to_rad",
    "to": "fn:MGross21/armctl:armctl/utils/units.py#L27:rad2deg",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C011"
      ],
      "why": "C011: Yes."
     }
    ],
    "grade": "sheet",
    "id": "L:d02f1d6878",
    "records": [
     "C011"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "radians",
      "optional": false
     }
    ],
    "fills": [
     "radians"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:pysmo/pysmo:src/pysmo/lib/converters.py#L32:to_longitude",
    "to": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L126:geomagnetic_latitude",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C026"
      ],
      "why": "C026: Yes."
     }
    ],
    "grade": "sheet",
    "id": "L:7ef69d4090",
    "records": [
     "C026"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "lat",
      "optional": false
     },
     {
      "name": "lon",
      "optional": false
     }
    ],
    "fills": [],
    "still_needed": null,
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:pysmo/pysmo:src/pysmo/lib/converters.py#L32:to_longitude",
    "to": "fn:muhammadfahas/lautscan:web/_worker.js#L574:computeGlobalSst",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C025"
      ],
      "why": "C025: Yes."
     }
    ],
    "grade": "sheet",
    "id": "L:8472fc0a8d",
    "records": [
     "C025"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "lat",
      "optional": false
     },
     {
      "name": "lon",
      "optional": false
     }
    ],
    "fills": [],
    "still_needed": null,
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:rewonc/pastalog:src/lib.js#L66:stringToColor",
    "to": "fn:Chienlin1014/Orrery:app.js#L108:withOpacity",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C034"
      ],
      "why": "C034: Yes."
     }
    ],
    "grade": "sheet",
    "id": "L:d383478578",
    "records": [
     "C034"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "hex",
      "optional": false
     },
     {
      "name": "alpha",
      "optional": false
     }
    ],
    "fills": [],
    "still_needed": null,
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:rewonc/pastalog:src/lib.js#L66:stringToColor",
    "to": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L54:hexToRgb",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C033"
      ],
      "why": "C033: Yes."
     }
    ],
    "grade": "sheet",
    "id": "L:099b01bb64",
    "records": [
     "C033"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "string",
      "optional": false
     }
    ],
    "fills": [
     "string"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
    "to": "fn:Flowm/satvis:scripts/starmap/cubemap.py#L208:encode",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C053"
      ],
      "why": "C053: Yes, though it is not a round trip."
     },
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Linear light”."
     }
    ],
    "grade": "sheet",
    "id": "L:9bdb74324f",
    "records": [
     "C053"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "linear",
      "optional": false
     },
     {
      "name": "exposure",
      "optional": false
     }
    ],
    "fills": [
     "linear"
    ],
    "still_needed": [
     "exposure"
    ],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:ymatterlab/ycrystal:src/ycrystal/core/export.py#L133:mm_from_pixels",
    "to": "fn:Augtumn/IsoLeadToolkit:application/use_cases/export_image.py#L198:mm_to_inch",
    "adapters": [],
    "bases": [
     {
      "grade": "sheet",
      "records": [
       "C058"
      ],
      "why": "C058: Yes."
     }
    ],
    "grade": "sheet",
    "id": "L:3945ecf32d",
    "records": [
     "C058"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "mm_value",
      "optional": false
     }
    ],
    "fills": [
     "mm_value"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
    "to": "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
    "adapters": [
     "ad:degrees-to-radians"
    ],
    "bases": [
     {
      "grade": "pair",
      "records": [
       "C002"
      ],
      "why": "C002 says these do not plug together as they are; the adapter was tried on these two and the verdict was: agrees."
     },
     {
      "grade": "adapter",
      "records": [],
      "why": "calculate_azimuth gives its answer as “Degrees, clockwise from north”; radiation_weights_p expects “Radians, clockwise from north”."
     }
    ],
    "grade": "pair",
    "id": "L:5aa06f75e5",
    "records": [
     "C002"
    ],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "takeoff_angles",
      "optional": false
     },
     {
      "name": "azimuths",
      "optional": false
     }
    ],
    "fills": [
     "azimuths"
    ],
    "still_needed": [
     "takeoff_angles"
    ],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
    "to": "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
    "adapters": [
     "ad:compass-to-maths-angle"
    ],
    "bases": [
     {
      "grade": "pair",
      "records": [
       "C003"
      ],
      "why": "C003 says these do not plug together as they are; the adapter was tried on these two and the verdict was: agrees."
     },
     {
      "grade": "adapter",
      "records": [],
      "why": "calculate_azimuth gives its answer as “Degrees, clockwise from north”; get_lorentzforce_vector expects “Radians, anticlockwise from east”."
     }
    ],
    "grade": "pair",
    "id": "L:7ce371f4af",
    "records": [
     "C003"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "zenith",
      "optional": false
     },
     {
      "name": "azimuth",
      "optional": false
     },
     {
      "name": "magnetic_field_vector",
      "optional": true
     }
    ],
    "fills": [
     "azimuth"
    ],
    "still_needed": [
     "zenith"
    ],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
    "to": "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart",
    "adapters": [
     "ad:angle-from-vertical"
    ],
    "bases": [
     {
      "grade": "pair",
      "records": [
       "C008"
      ],
      "why": "C008 says these do not plug together as they are; the adapter was tried on these two and the verdict was: agrees."
     },
     {
      "grade": "adapter",
      "records": [],
      "why": "to_polar gives its answer as “Distance and angle, the angle anticlockwise from the x axis”; polar2cart expects “Distance and angle, the angle from the vertical”."
     }
    ],
    "grade": "pair",
    "id": "L:17befca0f3",
    "records": [
     "C008"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "round trip: the second gives back what the first was given"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "r",
      "optional": false
     },
     {
      "name": "theta",
      "optional": false
     }
    ],
    "fills": [
     "r",
     "theta"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "adapters": [],
    "bases": [
     {
      "grade": "implied",
      "records": [
       "C047",
       "C048"
      ],
      "why": "C048: getDistance feeds km2deg. C047: haversine is the same calculation as getDistance. On using one in place of the other, the sheet says: “Yes. The first takes two pairs, the second four separate numbers.”"
     },
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Kilometres, Earth radius 6371 km”."
     }
    ],
    "grade": "implied",
    "id": "L:77984fd42d",
    "records": [
     "C047",
     "C048"
    ],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "km",
      "optional": false
     }
    ],
    "fills": [
     "km"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:77984fd42d",
     "functions": [
      "haversine (aradfarahani/Seismology)",
      "km2deg (xumi1993/seispy)",
      "haversine (seisman/HinetPy)"
     ],
     "adapters": [],
     "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
     "came_out": "London to Paris: 343.5561 km, then 3.089674 degrees of arc.",
     "compared_with": "haversine (seisman/HinetPy), which gives degrees of arc directly: 3.089674 for London to Paris.",
     "cases": 6,
     "closeness": "to 13 decimal places",
     "measure": "largest difference as a fraction of the distance",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
    "to": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
    "adapters": [],
    "bases": [
     {
      "grade": "implied",
      "records": [
       "C001",
       "C045"
      ],
      "why": "C045: calculate_azimuth feeds geographic_angle_to_xy. C001: look_bearing is the same calculation as calculate_azimuth. On using one in place of the other, the sheet says: “They are the same formula; either can stand in for the other.”"
     },
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Degrees, clockwise from north”."
     }
    ],
    "grade": "implied",
    "id": "L:ae5d3ff2aa",
    "records": [
     "C001",
     "C045"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "angle",
      "optional": false
     }
    ],
    "fills": [
     "angle"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:ae5d3ff2aa",
     "functions": [
      "look_bearing (mbeher2200/DarkHours)",
      "geographic_angle_to_xy (mtomasini/PytheasSimulator)",
      "calculate_azimuth (aradfarahani/Seismology)"
     ],
     "adapters": [],
     "fed": "Six places a camera might stand, from Tromso to Hobart. The first function says which way to face for the aurora.",
     "came_out": "A bearing (Tromso is 335.31 degrees), then a step for a simulated ship (east, north): Tromso gives [-0.4177, 0.9086].",
     "compared_with": "The same second function fed by calculate_azimuth (aradfarahani/Seismology), which the sheet did check. The two bearings themselves agree exactly (degrees).",
     "cases": 6,
     "closeness": "exactly",
     "measure": "largest difference in either part of the step",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:microsoft/SPARROW:sparrow/controller_settings.py#L130:volts_to_bytes",
    "to": "fn:amacias/octo-vave:web/app.js#L37:hex",
    "adapters": [],
    "bases": [
     {
      "grade": "implied",
      "records": [
       "C056",
       "C057"
      ],
      "why": "C057: volts_to_bytes feeds bytesToHex. C056: hex is the same calculation as bytesToHex. On using one in place of the other, the sheet says: “They are the same calculation.”"
     }
    ],
    "grade": "implied",
    "id": "L:450cac4baf",
    "records": [
     "C056",
     "C057"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "bytes",
      "optional": false
     }
    ],
    "fills": [
     "bytes"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:450cac4baf",
     "functions": [
      "volts_to_bytes (microsoft/SPARROW)",
      "hex (amacias/octo-vave)",
      "bytesToHex (synetica/enlink-decoder)"
     ],
     "adapters": [],
     "fed": "Six voltages from 0 to 12.",
     "came_out": "3.3 volts becomes the bytes [74, 1], shown as 4A 01.",
     "compared_with": "The same bytes through bytesToHex (synetica/enlink-decoder), the route the sheet checked (C057).",
     "cases": 6,
     "closeness": "exactly",
     "measure": "texts that differ",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:movsim/traffic-simulation-de:js/colormanip.js#L22:hslToRgb",
    "to": "fn:lemmingapex/N-bodyGravitySimulation:planets.js#L510:rgbToHex",
    "adapters": [],
    "bases": [
     {
      "grade": "implied",
      "records": [
       "C029",
       "C036"
      ],
      "why": "C036: hslToRgb feeds r2h. C029: rgbToHex is the same calculation as r2h. On using one in place of the other, the sheet says: “Yes. The first takes one list, the second three separate numbers.”"
     }
    ],
    "grade": "implied",
    "id": "L:4c373a9d25",
    "records": [
     "C029",
     "C036"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "r",
      "optional": false
     },
     {
      "name": "g",
      "optional": false
     },
     {
      "name": "b",
      "optional": false
     }
    ],
    "fills": [],
    "still_needed": null,
    "adapter_states": [],
    "trial": {
     "link": "L:4c373a9d25",
     "functions": [
      "hslToRgb (movsim/traffic-simulation-de)",
      "rgbToHex (lemmingapex/N-bodyGravitySimulation)",
      "r2h (xizhonghua/origami)"
     ],
     "adapters": [],
     "fed": "Six colours given as hue, saturation and lightness.",
     "came_out": "The first colour becomes [252, 0, 0], then #fc0000.",
     "compared_with": "The same three numbers through r2h (xizhonghua/origami), the route the sheet checked (C036).",
     "cases": 6,
     "closeness": "exactly",
     "measure": "texts that differ",
     "verdict": "agrees",
     "note": "Only with the three numbers handed over separately, as C029 says. Handed over as one list, the second function gives an error."
    }
   },
   {
    "from": "fn:movsim/traffic-simulation-de:js/colormanip.js#L22:hslToRgb",
    "to": "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L73:rgbToHex",
    "adapters": [],
    "bases": [
     {
      "grade": "implied",
      "records": [
       "C030",
       "C036"
      ],
      "why": "C036: hslToRgb feeds r2h. C030: rgbToHex is the same calculation as r2h. On using one in place of the other, the sheet says: “Yes. The first takes one list, the second three separate numbers.”"
     }
    ],
    "grade": "implied",
    "id": "L:a1b2695d45",
    "records": [
     "C030",
     "C036"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "red",
      "optional": false
     },
     {
      "name": "green",
      "optional": false
     },
     {
      "name": "blue",
      "optional": false
     },
     {
      "name": "alpha",
      "optional": false
     }
    ],
    "fills": [],
    "still_needed": null,
    "adapter_states": [],
    "trial": {
     "link": "L:a1b2695d45",
     "functions": [
      "hslToRgb (movsim/traffic-simulation-de)",
      "rgbToHex (rabbit-ear/rabbit-ear)",
      "r2h (xizhonghua/origami)"
     ],
     "adapters": [],
     "fed": "Six colours given as hue, saturation and lightness.",
     "came_out": "The first colour becomes [252, 0, 0], then #fc0000.",
     "compared_with": "The same three numbers through r2h (xizhonghua/origami), the route the sheet checked (C036).",
     "cases": 6,
     "closeness": "exactly",
     "measure": "texts that differ",
     "verdict": "agrees",
     "note": "Only with the three numbers handed over separately, as C030 says. Handed over as one list, the second function gives #aNaNaN."
    }
   },
   {
    "from": "fn:nforrester/NexPlane:nexstar.py#L52:b24_to_rad",
    "to": "fn:ericmjl/nxviz:nxviz/polcart.py#L52:to_degrees",
    "adapters": [],
    "bases": [
     {
      "grade": "implied",
      "records": [
       "C011",
       "C042"
      ],
      "why": "C011: b24_to_rad feeds rad2deg. C042: to_degrees is the same calculation as rad2deg. On using one in place of the other, the sheet says: “They are the same calculation.”"
     }
    ],
    "grade": "implied",
    "id": "L:52c885a2dd",
    "records": [
     "C011",
     "C042"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "theta",
      "optional": false
     }
    ],
    "fills": [
     "theta"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:52c885a2dd",
     "functions": [
      "b24_to_rad (nforrester/NexPlane)",
      "to_degrees (ericmjl/nxviz)",
      "rad2deg (MGross21/armctl)"
     ],
     "adapters": [],
     "fed": "Seven directions of a telescope mount, an eighth of a turn apart, in the mount's own 24-bit code.",
     "came_out": "Up to half a turn the answers match (4 of the 7). Beyond it they do not: 5 eighths of a turn gives 45 here and 225 in the checked route; 6 eighths of a turn gives 90 here and 270 in the checked route; 7 eighths of a turn gives 135 here and 315 in the checked route.",
     "compared_with": "The same first function into rad2deg (MGross21/armctl), the route the sheet checked (C011).",
     "cases": 7,
     "closeness": "to within 180",
     "measure": "largest difference in degrees",
     "verdict": "agrees in part",
     "note": "The second function first folds any angle beyond half a turn, and folds it by half a turn instead of a whole one, so the upper half of the mount's range comes out wrong. The sheet's record that the two are the same calculation (C042) was checked at one radian, where they are."
    }
   },
   {
    "from": "fn:rewonc/pastalog:src/lib.js#L66:stringToColor",
    "to": "fn:MZaFaRM/TheLifeOfPy:src/helper.py#L207:hex_to_rgb",
    "adapters": [],
    "bases": [
     {
      "grade": "implied",
      "records": [
       "C027",
       "C033"
      ],
      "why": "C033: stringToColor feeds hexToRgb. C027: hex_to_rgb is the same calculation as hexToRgb. On using one in place of the other, the sheet says: “Yes for six-digit colours. They disagree on the three-digit short form.”"
     }
    ],
    "grade": "implied",
    "id": "L:e74309a0a6",
    "records": [
     "C027",
     "C033"
    ],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "hex_color",
      "optional": false
     }
    ],
    "fills": [
     "hex_color"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:e74309a0a6",
     "functions": [
      "stringToColor (rewonc/pastalog)",
      "hex_to_rgb (MZaFaRM/TheLifeOfPy)",
      "hexToRgb (rabbit-ear/rabbit-ear)"
     ],
     "adapters": [],
     "fed": "Six words: moth, magma, aurora, origami, fossil, tide.",
     "came_out": "The word moth becomes #333b96, then [51, 59, 150].",
     "compared_with": "The same text through hexToRgb (rabbit-ear/rabbit-ear), the route the sheet checked (C033).",
     "cases": 6,
     "closeness": "exactly",
     "measure": "colours that differ",
     "verdict": "agrees",
     "note": "The two differ on three-digit colours such as #abc (the sheet's C027 says so), but the first function here always writes six digits."
    }
   },
   {
    "from": "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
    "to": "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Screen value (sRGB)”."
     }
    ],
    "grade": "fits",
    "id": "L:383b4aa45c",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "round trip: C115 files these two as an inverse pair"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "value",
      "optional": false
     }
    ],
    "fills": [
     "value"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
    "to": "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Across and up (x, y)”."
     }
    ],
    "grade": "fits",
    "id": "L:fd8d7dd246",
    "records": [],
    "cross_shelf": false,
    "same_repository": true,
    "flags": [
     "round trip: the second gives back what the first was given",
     "both are in the same repository"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "x",
      "optional": false
     },
     {
      "name": "y",
      "optional": false
     }
    ],
    "fills": [
     "x",
     "y"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
    "to": "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Distance and angle, the angle anticlockwise from the x axis”."
     }
    ],
    "grade": "fits",
    "id": "L:2f1ea80fdf",
    "records": [],
    "cross_shelf": false,
    "same_repository": true,
    "flags": [
     "round trip: the second gives back what the first was given",
     "both are in the same repository"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "r",
      "optional": false
     },
     {
      "name": "theta",
      "optional": false
     },
     {
      "name": "proper",
      "optional": true
     }
    ],
    "fills": [
     "r",
     "theta"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
    "to": "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Distance and angle, the angle anticlockwise from the x axis”."
     }
    ],
    "grade": "fits",
    "id": "L:7d50c88462",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "round trip: C007 files these two as an inverse pair"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "a",
      "optional": false
     },
     {
      "name": "d",
      "optional": false
     }
    ],
    "fills": [
     "a",
     "d"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart",
    "to": "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Across and up (x, y)”."
     }
    ],
    "grade": "fits",
    "id": "L:9d008fca3d",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "x",
      "optional": false
     },
     {
      "name": "y",
      "optional": false
     }
    ],
    "fills": [
     "x",
     "y"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:9d008fca3d",
     "functions": [
      "polar2cart (guaix-ucm/megara-tools)",
      "to_polar (ericmjl/nxviz)"
     ],
     "adapters": [],
     "fed": "Six points given the telescope tool's way: a distance, and an angle counted from straight up.",
     "came_out": "Distance 5 at angle 0.3 becomes x, y = [1.478, 4.777], then distance and angle [5, 1.271].",
     "compared_with": "An answer known in advance: the same distance, and a quarter turn minus the starting angle, because the second function counts its angle from the x axis.",
     "cases": 6,
     "closeness": "to 13 decimal places",
     "measure": "largest difference in the distance or the angle",
     "verdict": "agrees",
     "note": "It runs and means what it should, but the angle that comes back is not the one that went in. That is the convention difference of C008, seen from the other side."
    }
   },
   {
    "from": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Kilometres, Earth radius 6371 km”."
     }
    ],
    "grade": "fits",
    "id": "L:83dd32f5fe",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [
     "round trip: C050 files these two as an inverse pair"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "km",
      "optional": false
     }
    ],
    "fills": [
     "km"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
    "to": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Degrees, clockwise from north”."
     }
    ],
    "grade": "fits",
    "id": "L:02b92b4822",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "angle",
      "optional": false
     }
    ],
    "fills": [
     "angle"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:02b92b4822",
     "functions": [
      "azimuth (mnky9800n/Python-course-materials-for-seismology-students)",
      "geographic_angle_to_xy (mtomasini/PytheasSimulator)",
      "calculate_azimuth (aradfarahani/Seismology)"
     ],
     "adapters": [],
     "fed": "Six pairs of places, from London to Paris up to Quito to Singapore, each given longitude first as this function expects.",
     "came_out": "A bearing (London to Paris is 148.12 degrees), then a step for a simulated ship (east, north): London to Paris gives [0.5282, -0.8491].",
     "compared_with": "The same second function fed by calculate_azimuth (aradfarahani/Seismology), which the sheet did check. The two bearings themselves agree to 13 decimal places (degrees).",
     "cases": 6,
     "closeness": "to 13 decimal places",
     "measure": "largest difference in either part of the step",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
    "to": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Degrees, clockwise from north”."
     }
    ],
    "grade": "fits",
    "id": "L:b7a72bd310",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:b7a72bd310",
     "functions": [
      "azimuth (mnky9800n/Python-course-materials-for-seismology-students)",
      "degreesToCompass (muhammadfahas/lautscan)",
      "calculate_azimuth (aradfarahani/Seismology)"
     ],
     "adapters": [],
     "fed": "Six pairs of places, from London to Paris up to Quito to Singapore, each given longitude first as this function expects.",
     "came_out": "A bearing (London to Paris is 148.12 degrees), then one of sixteen compass names: London to Paris gives SSE.",
     "compared_with": "The same second function fed by calculate_azimuth (aradfarahani/Seismology), which the sheet did check. The two bearings themselves agree to 13 decimal places (degrees).",
     "cases": 6,
     "closeness": "exactly",
     "measure": "names that differ",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Kilometres, Earth radius 6371 km”."
     }
    ],
    "grade": "fits",
    "id": "L:76fa13e775",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "km",
      "optional": false
     }
    ],
    "fills": [
     "km"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:76fa13e775",
     "functions": [
      "haversine (paudetseis/RfPy)",
      "km2deg (xumi1993/seispy)",
      "haversine (seisman/HinetPy)"
     ],
     "adapters": [],
     "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
     "came_out": "London to Paris: 343.5561 km, then 3.089674 degrees of arc.",
     "compared_with": "haversine (seisman/HinetPy), which gives degrees of arc directly: 3.089674 for London to Paris.",
     "cases": 6,
     "closeness": "to 13 decimal places",
     "measure": "largest difference as a fraction of the distance",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart",
    "to": "fn:ericmjl/nxviz:nxviz/polcart.py#L21:to_polar",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Across and up (x, y)”."
     }
    ],
    "grade": "fits",
    "id": "L:13d25ef429",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "round trip: C007 files these two as an inverse pair"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "x",
      "optional": false
     },
     {
      "name": "y",
      "optional": false
     }
    ],
    "fills": [
     "x",
     "y"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Kilometres, Earth radius 6371 km”."
     }
    ],
    "grade": "fits",
    "id": "L:c61d299f05",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "km",
      "optional": false
     }
    ],
    "fills": [
     "km"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:c61d299f05",
     "functions": [
      "haversine (rsamer/lightning-radar)",
      "km2deg (xumi1993/seispy)",
      "haversine (seisman/HinetPy)"
     ],
     "adapters": [],
     "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
     "came_out": "London to Paris: 343.5561 km, then 3.089674 degrees of arc.",
     "compared_with": "haversine (seisman/HinetPy), which gives degrees of arc directly: 3.089674 for London to Paris.",
     "cases": 6,
     "closeness": "to 13 decimal places",
     "measure": "largest difference as a fraction of the distance",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
    "to": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Degrees of arc”."
     }
    ],
    "grade": "fits",
    "id": "L:c664d57747",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "degrees",
      "optional": false
     }
    ],
    "fills": [
     "degrees"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:c664d57747",
     "functions": [
      "haversine (seisman/HinetPy)",
      "deg2km (krischer/jane)",
      "haversine (aradfarahani/Seismology)"
     ],
     "adapters": [],
     "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
     "came_out": "London to Paris: 3.089674 degrees of arc, then 343.5561 km.",
     "compared_with": "haversine (aradfarahani/Seismology), which gives kilometres directly: 343.5561 for London to Paris.",
     "cases": 6,
     "closeness": "to 13 decimal places",
     "measure": "largest difference as a fraction of the distance",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Degrees of arc”."
     }
    ],
    "grade": "fits",
    "id": "L:0a0f909faa",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": {
     "link": "L:0a0f909faa",
     "functions": [
      "haversine (seisman/HinetPy)",
      "deg2km (xumi1993/seispy)",
      "haversine (aradfarahani/Seismology)"
     ],
     "adapters": [],
     "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
     "came_out": "London to Paris: 3.089674 degrees of arc, then 343.5561 km.",
     "compared_with": "haversine (aradfarahani/Seismology), which gives kilometres directly: 343.5561 for London to Paris.",
     "cases": 6,
     "closeness": "to 13 decimal places",
     "measure": "largest difference as a fraction of the distance",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb",
    "to": "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Screen value (sRGB)”."
     }
    ],
    "grade": "fits",
    "id": "L:35d739e371",
    "records": [],
    "cross_shelf": false,
    "same_repository": true,
    "flags": [
     "round trip: the second gives back what the first was given",
     "both are in the same repository"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "value",
      "optional": false
     }
    ],
    "fills": [
     "value"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
    "to": "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Linear light”."
     }
    ],
    "grade": "fits",
    "id": "L:2028485277",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "round trip: C115 files these two as an inverse pair"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "im_in",
      "optional": false
     }
    ],
    "fills": [
     "im_in"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:touchbr/Graphite:scripts/soften_colormap.py#L180:srgb_channel_to_linear",
    "to": "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Linear light”."
     }
    ],
    "grade": "fits",
    "id": "L:41174f006e",
    "records": [],
    "cross_shelf": false,
    "same_repository": true,
    "flags": [
     "round trip: the second gives back what the first was given",
     "both are in the same repository"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "value",
      "optional": false
     }
    ],
    "fills": [
     "value"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Kilometres, Earth radius 6371 km”."
     }
    ],
    "grade": "fits",
    "id": "L:9062151c99",
    "records": [],
    "cross_shelf": false,
    "same_repository": true,
    "flags": [
     "round trip: the second gives back what the first was given",
     "both are in the same repository"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "km",
      "optional": false
     }
    ],
    "fills": [
     "km"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "to": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Degrees of arc”."
     }
    ],
    "grade": "fits",
    "id": "L:45f32a4695",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [
     "round trip: C050 files these two as an inverse pair"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "degrees",
      "optional": false
     }
    ],
    "fills": [
     "degrees"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "adapters": [],
    "bases": [
     {
      "grade": "fits",
      "records": [],
      "why": "Both are written as “Degrees of arc”."
     }
    ],
    "grade": "fits",
    "id": "L:c1a8f40380",
    "records": [],
    "cross_shelf": false,
    "same_repository": true,
    "flags": [
     "round trip: the second gives back what the first was given",
     "both are in the same repository"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [],
    "trial": null
   },
   {
    "from": "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance",
    "to": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
    "adapters": [
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "getDistance gives its answer as “Kilometres, Earth radius 6371 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:6cf4334b48",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "degrees",
      "optional": false
     }
    ],
    "fills": [
     "degrees"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "adapters": [
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "getDistance gives its answer as “Kilometres, Earth radius 6371 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:afe311ec36",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
    "to": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
    "adapters": [
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "haversine gives its answer as “Kilometres, Earth radius 6371 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:06d7f44c96",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "degrees",
      "optional": false
     }
    ],
    "fills": [
     "degrees"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "adapters": [
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "haversine gives its answer as “Kilometres, Earth radius 6371 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:592e3cda04",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine",
    "to": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
    "adapters": [
     "ad:earth-radius-6360-to-6371",
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "Haversine gives its answer as “Kilometres, Earth radius 6360 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:956718c56b",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "degrees",
      "optional": false
     }
    ],
    "fills": [
     "degrees"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees",
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "adapters": [
     "ad:earth-radius-6360-to-6371",
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "Haversine gives its answer as “Kilometres, Earth radius 6360 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:301d07d26d",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees",
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "adapters": [
     "ad:earth-radius-6360-to-6371"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "Haversine gives its answer as “Kilometres, Earth radius 6360 km”; km2deg expects “Kilometres, Earth radius 6371 km”."
     }
    ],
    "grade": "adapter",
    "id": "L:7d62a3d28c",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "km",
      "optional": false
     }
    ],
    "fills": [
     "km"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": {
     "link": "L:7d62a3d28c",
     "functions": [
      "Haversine (brodeau/gonzag)",
      "km2deg (xumi1993/seispy)",
      "haversine (seisman/HinetPy)"
     ],
     "adapters": [
      "ad:earth-radius-6360-to-6371"
     ],
     "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
     "came_out": "London to Paris: 343.5561 km, then 3.089674 degrees of arc.",
     "compared_with": "haversine (seisman/HinetPy), which gives degrees of arc directly: 3.089674 for London to Paris.",
     "cases": 6,
     "closeness": "to 13 decimal places",
     "measure": "largest difference as a fraction of the distance",
     "verdict": "agrees",
     "note": "Without the change of Earth radius the answer is out by 0.00173 of the distance."
    }
   },
   {
    "from": "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
    "to": "fn:Flowm/satvis:scripts/starmap/cubemap.py#L208:encode",
    "adapters": [
     "ad:screen-value-to-light"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "srgb_lin2gamma gives its answer as “Screen value (sRGB)”; encode expects “Linear light”."
     }
    ],
    "grade": "adapter",
    "id": "L:35c41a3641",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter undoes what the first function did"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "linear",
      "optional": false
     },
     {
      "name": "exposure",
      "optional": false
     }
    ],
    "fills": [
     "linear"
    ],
    "still_needed": [
     "exposure"
    ],
    "adapter_states": [
     "catalogue"
    ],
    "trial": null
   },
   {
    "from": "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
    "to": "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb",
    "adapters": [
     "ad:screen-value-to-light"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "srgb_lin2gamma gives its answer as “Screen value (sRGB)”; linear_channel_to_srgb expects “Linear light”."
     }
    ],
    "grade": "adapter",
    "id": "L:7f3d041a6b",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back",
     "there and back: the adapter undoes what the first function did"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "value",
      "optional": false
     }
    ],
    "fills": [
     "value"
    ],
    "still_needed": [],
    "adapter_states": [
     "catalogue"
    ],
    "trial": null
   },
   {
    "from": "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
    "to": "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart",
    "adapters": [
     "ad:x-y-to-polar",
     "ad:angle-from-vertical"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "to_cartesian gives its answer as “Across and up (x, y)”; polar2cart expects “Distance and angle, the angle from the vertical”."
     }
    ],
    "grade": "adapter",
    "id": "L:01c23f51dc",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back",
     "there and back: the adapter undoes what the first function did"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "r",
      "optional": false
     },
     {
      "name": "theta",
      "optional": false
     }
    ],
    "fills": [
     "r",
     "theta"
    ],
    "still_needed": [],
    "adapter_states": [
     "catalogue",
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
    "to": "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart",
    "adapters": [
     "ad:x-y-to-polar"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "to_cartesian gives its answer as “Across and up (x, y)”; svg_polar_to_cart expects “Distance and angle, the angle anticlockwise from the x axis”."
     }
    ],
    "grade": "adapter",
    "id": "L:f87791b3f0",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back",
     "there and back: the adapter undoes what the first function did"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "a",
      "optional": false
     },
     {
      "name": "d",
      "optional": false
     }
    ],
    "fills": [
     "a",
     "d"
    ],
    "still_needed": [],
    "adapter_states": [
     "catalogue"
    ],
    "trial": null
   },
   {
    "from": "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart",
    "to": "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
    "adapters": [
     "ad:x-y-to-polar"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "polar2cart gives its answer as “Across and up (x, y)”; to_cartesian expects “Distance and angle, the angle anticlockwise from the x axis”."
     }
    ],
    "grade": "adapter",
    "id": "L:d5e550e272",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "r",
      "optional": false
     },
     {
      "name": "theta",
      "optional": false
     },
     {
      "name": "proper",
      "optional": true
     }
    ],
    "fills": [
     "r",
     "theta"
    ],
    "still_needed": [],
    "adapter_states": [
     "catalogue"
    ],
    "trial": null
   },
   {
    "from": "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart",
    "to": "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart",
    "adapters": [
     "ad:x-y-to-polar"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "polar2cart gives its answer as “Across and up (x, y)”; svg_polar_to_cart expects “Distance and angle, the angle anticlockwise from the x axis”."
     }
    ],
    "grade": "adapter",
    "id": "L:08ee426a0b",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "a",
      "optional": false
     },
     {
      "name": "d",
      "optional": false
     }
    ],
    "fills": [
     "a",
     "d"
    ],
    "still_needed": [],
    "adapter_states": [
     "catalogue"
    ],
    "trial": null
   },
   {
    "from": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "adapters": [
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "deg2km gives its answer as “Kilometres, Earth radius 6371 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:f14b5476f6",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back",
     "there and back: the adapter undoes what the first function did"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
    "to": "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
    "adapters": [
     "ad:degrees-to-radians"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "look_bearing gives its answer as “Degrees, clockwise from north”; radiation_weights_p expects “Radians, clockwise from north”."
     }
    ],
    "grade": "adapter",
    "id": "L:6e6590a2d2",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "takeoff_angles",
      "optional": false
     },
     {
      "name": "azimuths",
      "optional": false
     }
    ],
    "fills": [
     "azimuths"
    ],
    "still_needed": [
     "takeoff_angles"
    ],
    "adapter_states": [
     "agrees"
    ],
    "trial": {
     "link": "L:6e6590a2d2",
     "functions": [
      "look_bearing (mbeher2200/DarkHours)",
      "radiation_weights_p (hvasbath/beat)",
      "calculate_azimuth (aradfarahani/Seismology)"
     ],
     "adapters": [
      "ad:degrees-to-radians"
     ],
     "fed": "Six places a camera might stand, from Tromso to Hobart. The first function says which way to face for the aurora.",
     "came_out": "A bearing (Tromso is 335.31 degrees), then six seismic weights (ray leaving at 60 degrees): Tromso gives [0.6191, 0.1309, 0.25, -0.5693, 0.7869, -0.3617].",
     "compared_with": "The same second function fed by calculate_azimuth (aradfarahani/Seismology), which the sheet did check. The two bearings themselves agree exactly (degrees).",
     "cases": 6,
     "closeness": "exactly",
     "measure": "largest difference in any weight",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
    "to": "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
    "adapters": [
     "ad:compass-to-maths-angle"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "look_bearing gives its answer as “Degrees, clockwise from north”; get_lorentzforce_vector expects “Radians, anticlockwise from east”."
     }
    ],
    "grade": "adapter",
    "id": "L:10f74bdf68",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "zenith",
      "optional": false
     },
     {
      "name": "azimuth",
      "optional": false
     },
     {
      "name": "magnetic_field_vector",
      "optional": true
     }
    ],
    "fills": [
     "azimuth"
    ],
    "still_needed": [
     "zenith"
    ],
    "adapter_states": [
     "agrees"
    ],
    "trial": {
     "link": "L:10f74bdf68",
     "functions": [
      "look_bearing (mbeher2200/DarkHours)",
      "get_lorentzforce_vector (nu-radio/radiotools)",
      "calculate_azimuth (aradfarahani/Seismology)"
     ],
     "adapters": [
      "ad:compass-to-maths-angle"
     ],
     "fed": "Six places a camera might stand, from Tromso to Hobart. The first function says which way to face for the aurora.",
     "came_out": "A bearing (Tromso is 335.31 degrees), then the direction of the magnetic push on a shower (arriving 1 radian from overhead): Tromso gives [0.006969, 0.2243, -0.3128].",
     "compared_with": "The same second function fed by calculate_azimuth (aradfarahani/Seismology), which the sheet did check. The two bearings themselves agree exactly (degrees).",
     "cases": 6,
     "closeness": "exactly",
     "measure": "largest difference in any part of the direction",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
    "to": "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
    "adapters": [
     "ad:degrees-to-radians"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "azimuth gives its answer as “Degrees, clockwise from north”; radiation_weights_p expects “Radians, clockwise from north”."
     }
    ],
    "grade": "adapter",
    "id": "L:cb39329e88",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "takeoff_angles",
      "optional": false
     },
     {
      "name": "azimuths",
      "optional": false
     }
    ],
    "fills": [
     "azimuths"
    ],
    "still_needed": [
     "takeoff_angles"
    ],
    "adapter_states": [
     "agrees"
    ],
    "trial": {
     "link": "L:cb39329e88",
     "functions": [
      "azimuth (mnky9800n/Python-course-materials-for-seismology-students)",
      "radiation_weights_p (hvasbath/beat)",
      "calculate_azimuth (aradfarahani/Seismology)"
     ],
     "adapters": [
      "ad:degrees-to-radians"
     ],
     "fed": "Six pairs of places, from London to Paris up to Quito to Singapore, each given longitude first as this function expects.",
     "came_out": "A bearing (London to Paris is 148.12 degrees), then six seismic weights (ray leaving at 60 degrees): London to Paris gives [0.5407, 0.2093, 0.25, -0.6728, -0.7354, 0.4574].",
     "compared_with": "The same second function fed by calculate_azimuth (aradfarahani/Seismology), which the sheet did check. The two bearings themselves agree to 13 decimal places (degrees).",
     "cases": 6,
     "closeness": "to 13 decimal places",
     "measure": "largest difference in any weight",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
    "to": "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
    "adapters": [
     "ad:compass-to-maths-angle"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "azimuth gives its answer as “Degrees, clockwise from north”; get_lorentzforce_vector expects “Radians, anticlockwise from east”."
     }
    ],
    "grade": "adapter",
    "id": "L:be6b461d1d",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "zenith",
      "optional": false
     },
     {
      "name": "azimuth",
      "optional": false
     },
     {
      "name": "magnetic_field_vector",
      "optional": true
     }
    ],
    "fills": [
     "azimuth"
    ],
    "still_needed": [
     "zenith"
    ],
    "adapter_states": [
     "agrees"
    ],
    "trial": {
     "link": "L:be6b461d1d",
     "functions": [
      "azimuth (mnky9800n/Python-course-materials-for-seismology-students)",
      "get_lorentzforce_vector (nu-radio/radiotools)",
      "calculate_azimuth (aradfarahani/Seismology)"
     ],
     "adapters": [
      "ad:compass-to-maths-angle"
     ],
     "fed": "Six pairs of places, from London to Paris up to Quito to Singapore, each given longitude first as this function expects.",
     "came_out": "A bearing (London to Paris is 148.12 degrees), then the direction of the magnetic push on a shower (arriving 1 radian from overhead): London to Paris gives [-0.855, -0.2396, 0.3865].",
     "compared_with": "The same second function fed by calculate_azimuth (aradfarahani/Seismology), which the sheet did check. The two bearings themselves agree to 13 decimal places (degrees).",
     "cases": 6,
     "closeness": "to 13 decimal places",
     "measure": "largest difference in any part of the direction",
     "verdict": "agrees",
     "note": ""
    }
   },
   {
    "from": "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine",
    "to": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
    "adapters": [
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "haversine gives its answer as “Kilometres, Earth radius 6371 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:77d7c3497f",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "degrees",
      "optional": false
     }
    ],
    "fills": [
     "degrees"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "adapters": [
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "haversine gives its answer as “Kilometres, Earth radius 6371 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:599bd65c5f",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart",
    "to": "fn:ericmjl/nxviz:nxviz/polcart.py#L8:to_cartesian",
    "adapters": [
     "ad:x-y-to-polar"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "svg_polar_to_cart gives its answer as “Across and up (x, y)”; to_cartesian expects “Distance and angle, the angle anticlockwise from the x axis”."
     }
    ],
    "grade": "adapter",
    "id": "L:7b79dec8f0",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back",
     "there and back: the adapter undoes what the first function did"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "r",
      "optional": false
     },
     {
      "name": "theta",
      "optional": false
     },
     {
      "name": "proper",
      "optional": true
     }
    ],
    "fills": [
     "r",
     "theta"
    ],
    "still_needed": [],
    "adapter_states": [
     "catalogue"
    ],
    "trial": null
   },
   {
    "from": "fn:rabbit-ear/rabbit-ear:src/svg/general/algebra.js#L28:svg_polar_to_cart",
    "to": "fn:guaix-ucm/megara-tools:megaratools/atan_model.py#L368:polar2cart",
    "adapters": [
     "ad:x-y-to-polar",
     "ad:angle-from-vertical"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "svg_polar_to_cart gives its answer as “Across and up (x, y)”; polar2cart expects “Distance and angle, the angle from the vertical”."
     }
    ],
    "grade": "adapter",
    "id": "L:cf08f2743f",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back",
     "there and back: the adapter undoes what the first function did"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "r",
      "optional": false
     },
     {
      "name": "theta",
      "optional": false
     }
    ],
    "fills": [
     "r",
     "theta"
    ],
    "still_needed": [],
    "adapter_states": [
     "catalogue",
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
    "to": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
    "adapters": [
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "haversine gives its answer as “Kilometres, Earth radius 6371 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:3055d708ff",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "degrees",
      "optional": false
     }
    ],
    "fills": [
     "degrees"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "adapters": [
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "haversine gives its answer as “Kilometres, Earth radius 6371 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:f6178d73fc",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "adapters": [
     "ad:degrees-of-arc-to-kilometres"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "haversine gives its answer as “Degrees of arc”; km2deg expects “Kilometres, Earth radius 6371 km”."
     }
    ],
    "grade": "adapter",
    "id": "L:0b07760d89",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "km",
      "optional": false
     }
    ],
    "fills": [
     "km"
    ],
    "still_needed": [],
    "adapter_states": [
     "catalogue"
    ],
    "trial": null
   },
   {
    "from": "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km",
    "to": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
    "adapters": [
     "ad:earth-radius-6371.0088-to-6371",
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "haversine_km gives its answer as “Kilometres, Earth radius 6371.0088 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:c97ecb0f3a",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "degrees",
      "optional": false
     }
    ],
    "fills": [
     "degrees"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees",
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "adapters": [
     "ad:earth-radius-6371.0088-to-6371",
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "haversine_km gives its answer as “Kilometres, Earth radius 6371.0088 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:99b47e0166",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "deg",
      "optional": false
     }
    ],
    "fills": [
     "deg"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees",
     "agrees"
    ],
    "trial": null
   },
   {
    "from": "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km",
    "to": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "adapters": [
     "ad:earth-radius-6371.0088-to-6371"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "haversine_km gives its answer as “Kilometres, Earth radius 6371.0088 km”; km2deg expects “Kilometres, Earth radius 6371 km”."
     }
    ],
    "grade": "adapter",
    "id": "L:f610cb1c58",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [],
    "plain": true,
    "arguments": [
     {
      "name": "km",
      "optional": false
     }
    ],
    "fills": [
     "km"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": {
     "link": "L:f610cb1c58",
     "functions": [
      "haversine_km (strangeloopcanon/paleontology_analytics)",
      "km2deg (xumi1993/seispy)",
      "haversine (seisman/HinetPy)"
     ],
     "adapters": [
      "ad:earth-radius-6371.0088-to-6371"
     ],
     "fed": "Six pairs of places, from London to Paris up to Quito to Singapore.",
     "came_out": "London to Paris: 343.5561 km, then 3.089674 degrees of arc.",
     "compared_with": "haversine (seisman/HinetPy), which gives degrees of arc directly: 3.089674 for London to Paris.",
     "cases": 6,
     "closeness": "to 13 decimal places",
     "measure": "largest difference as a fraction of the distance",
     "verdict": "agrees",
     "note": "Without the change of Earth radius the answer is out by 1.38e-06 of the distance."
    }
   },
   {
    "from": "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb",
    "to": "fn:choisuyeon/sawh:utils/utils.py#L63:srgb_lin2gamma",
    "adapters": [
     "ad:screen-value-to-light"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "linear_channel_to_srgb gives its answer as “Screen value (sRGB)”; srgb_lin2gamma expects “Linear light”."
     }
    ],
    "grade": "adapter",
    "id": "L:e9338db281",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back",
     "there and back: the adapter undoes what the first function did"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "im_in",
      "optional": false
     }
    ],
    "fills": [
     "im_in"
    ],
    "still_needed": [],
    "adapter_states": [
     "catalogue"
    ],
    "trial": null
   },
   {
    "from": "fn:touchbr/Graphite:scripts/soften_colormap.py#L186:linear_channel_to_srgb",
    "to": "fn:Flowm/satvis:scripts/starmap/cubemap.py#L208:encode",
    "adapters": [
     "ad:screen-value-to-light"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "linear_channel_to_srgb gives its answer as “Screen value (sRGB)”; encode expects “Linear light”."
     }
    ],
    "grade": "adapter",
    "id": "L:508611d7d3",
    "records": [],
    "cross_shelf": true,
    "same_repository": false,
    "flags": [
     "there and back: the adapter undoes what the first function did"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "linear",
      "optional": false
     },
     {
      "name": "exposure",
      "optional": false
     }
    ],
    "fills": [
     "linear"
    ],
    "still_needed": [
     "exposure"
    ],
    "adapter_states": [
     "catalogue"
    ],
    "trial": null
   },
   {
    "from": "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km",
    "to": "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
    "adapters": [
     "ad:kilometres-to-degrees-of-arc"
    ],
    "bases": [
     {
      "grade": "adapter",
      "records": [],
      "why": "deg2km gives its answer as “Kilometres, Earth radius 6371 km”; deg2km expects “Degrees of arc”."
     }
    ],
    "grade": "adapter",
    "id": "L:8ce86f3c05",
    "records": [],
    "cross_shelf": false,
    "same_repository": false,
    "flags": [
     "there and back: the adapter converts the answer and the second function converts it back",
     "there and back: the adapter undoes what the first function did"
    ],
    "plain": false,
    "arguments": [
     {
      "name": "degrees",
      "optional": false
     }
    ],
    "fills": [
     "degrees"
    ],
    "still_needed": [],
    "adapter_states": [
     "agrees"
    ],
    "trial": null
   }
  ],
  "experiments": [
   {
    "id": "X:into:4aa8cc2553",
    "kind": "many into one",
    "centre": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
    "links": [
     "L:ba04ca6349",
     "L:77984fd42d",
     "L:76fa13e775",
     "L:c61d299f05",
     "L:7d62a3d28c",
     "L:f610cb1c58"
    ],
    "functions": [
     "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
     "fn:Alfredredbird/Open-Wrecks:open-wrecks/src/helpers/MathComponets.js#L2:getDistance",
     "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
     "fn:brodeau/gonzag:gonzag/utils.py#L296:Haversine",
     "fn:paudetseis/RfPy:rfpy/ccp.py#L1069:haversine",
     "fn:rsamer/lightning-radar:backend/app/core/utils.py#L8:haversine",
     "fn:strangeloopcanon/paleontology_analytics:thesis/_lib/__init__.py#L124:haversine_km"
    ],
    "score": {
     "functions": 7,
     "repositories": 7,
     "shelves": 5,
     "links": 6,
     "links_on_the_sheet": 1,
     "links_tried_on_the_pair": 0,
     "links_never_fed_together": 5,
     "adapters_needed": 2
    }
   },
   {
    "id": "X:from:95cebe933c",
    "kind": "one into many",
    "centre": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
    "links": [
     "L:159a47e1c0",
     "L:ae5d3ff2aa",
     "L:6e6590a2d2",
     "L:10f74bdf68"
    ],
    "functions": [
     "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
     "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
     "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
     "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
     "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector"
    ],
    "score": {
     "functions": 5,
     "repositories": 5,
     "shelves": 5,
     "links": 4,
     "links_on_the_sheet": 1,
     "links_tried_on_the_pair": 0,
     "links_never_fed_together": 3,
     "adapters_needed": 2
    }
   },
   {
    "id": "X:from:4b9fc7bdc4",
    "kind": "one into many",
    "centre": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
    "links": [
     "L:02b92b4822",
     "L:b7a72bd310",
     "L:cb39329e88",
     "L:be6b461d1d"
    ],
    "functions": [
     "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
     "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
     "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
     "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
     "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector"
    ],
    "score": {
     "functions": 5,
     "repositories": 5,
     "shelves": 4,
     "links": 4,
     "links_on_the_sheet": 0,
     "links_tried_on_the_pair": 0,
     "links_never_fed_together": 4,
     "adapters_needed": 2
    }
   },
   {
    "id": "X:from:f3e8ea4833",
    "kind": "one into many",
    "centre": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
    "links": [
     "L:9d8715bb36",
     "L:4fa65f6bc8",
     "L:5aa06f75e5",
     "L:7ce371f4af"
    ],
    "functions": [
     "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
     "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
     "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
     "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
     "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector"
    ],
    "score": {
     "functions": 5,
     "repositories": 5,
     "shelves": 4,
     "links": 4,
     "links_on_the_sheet": 2,
     "links_tried_on_the_pair": 2,
     "links_never_fed_together": 0,
     "adapters_needed": 2
    }
   },
   {
    "id": "X:from:5fb23a42f8",
    "kind": "one into many",
    "centre": "fn:rewonc/pastalog:src/lib.js#L66:stringToColor",
    "links": [
     "L:d383478578",
     "L:099b01bb64",
     "L:e74309a0a6"
    ],
    "functions": [
     "fn:rewonc/pastalog:src/lib.js#L66:stringToColor",
     "fn:Chienlin1014/Orrery:app.js#L108:withOpacity",
     "fn:MZaFaRM/TheLifeOfPy:src/helper.py#L207:hex_to_rgb",
     "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L54:hexToRgb"
    ],
    "score": {
     "functions": 4,
     "repositories": 4,
     "shelves": 4,
     "links": 3,
     "links_on_the_sheet": 2,
     "links_tried_on_the_pair": 0,
     "links_never_fed_together": 1,
     "adapters_needed": 0
    }
   },
   {
    "id": "X:from:c12e919789",
    "kind": "one into many",
    "centre": "fn:movsim/traffic-simulation-de:js/colormanip.js#L22:hslToRgb",
    "links": [
     "L:48fe4b1e88",
     "L:4c373a9d25",
     "L:a1b2695d45"
    ],
    "functions": [
     "fn:movsim/traffic-simulation-de:js/colormanip.js#L22:hslToRgb",
     "fn:lemmingapex/N-bodyGravitySimulation:planets.js#L510:rgbToHex",
     "fn:rabbit-ear/rabbit-ear:src/svg/colors/convert.js#L73:rgbToHex",
     "fn:xizhonghua/origami:src/js/extension.js#L244:r2h"
    ],
    "score": {
     "functions": 4,
     "repositories": 4,
     "shelves": 3,
     "links": 3,
     "links_on_the_sheet": 1,
     "links_tried_on_the_pair": 0,
     "links_never_fed_together": 2,
     "adapters_needed": 0
    }
   },
   {
    "id": "X:into:3a60a88f25",
    "kind": "many into one",
    "centre": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
    "links": [
     "L:9d8715bb36",
     "L:ae5d3ff2aa",
     "L:02b92b4822"
    ],
    "functions": [
     "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
     "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
     "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
     "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth"
    ],
    "score": {
     "functions": 4,
     "repositories": 4,
     "shelves": 3,
     "links": 3,
     "links_on_the_sheet": 1,
     "links_tried_on_the_pair": 0,
     "links_never_fed_together": 2,
     "adapters_needed": 0
    }
   },
   {
    "id": "X:into:d9e92c99a1",
    "kind": "many into one",
    "centre": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
    "links": [
     "L:4fa65f6bc8",
     "L:159a47e1c0",
     "L:b7a72bd310"
    ],
    "functions": [
     "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
     "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
     "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
     "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth"
    ],
    "score": {
     "functions": 4,
     "repositories": 4,
     "shelves": 3,
     "links": 3,
     "links_on_the_sheet": 2,
     "links_tried_on_the_pair": 0,
     "links_never_fed_together": 1,
     "adapters_needed": 0
    }
   },
   {
    "id": "X:into:e18a167e04",
    "kind": "many into one",
    "centre": "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
    "links": [
     "L:7ce371f4af",
     "L:10f74bdf68",
     "L:be6b461d1d"
    ],
    "functions": [
     "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
     "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
     "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
     "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth"
    ],
    "score": {
     "functions": 4,
     "repositories": 4,
     "shelves": 3,
     "links": 3,
     "links_on_the_sheet": 0,
     "links_tried_on_the_pair": 1,
     "links_never_fed_together": 2,
     "adapters_needed": 3
    }
   },
   {
    "id": "X:from:794d4d4273",
    "kind": "one into many",
    "centre": "fn:nforrester/NexPlane:nexstar.py#L52:b24_to_rad",
    "links": [
     "L:d02f1d6878",
     "L:52c885a2dd"
    ],
    "functions": [
     "fn:nforrester/NexPlane:nexstar.py#L52:b24_to_rad",
     "fn:MGross21/armctl:armctl/utils/units.py#L27:rad2deg",
     "fn:ericmjl/nxviz:nxviz/polcart.py#L52:to_degrees"
    ],
    "score": {
     "functions": 3,
     "repositories": 3,
     "shelves": 3,
     "links": 2,
     "links_on_the_sheet": 1,
     "links_tried_on_the_pair": 0,
     "links_never_fed_together": 1,
     "adapters_needed": 0
    }
   },
   {
    "id": "X:from:7f6ea49e64",
    "kind": "one into many",
    "centre": "fn:microsoft/SPARROW:sparrow/controller_settings.py#L130:volts_to_bytes",
    "links": [
     "L:a2ff9525fc",
     "L:450cac4baf"
    ],
    "functions": [
     "fn:microsoft/SPARROW:sparrow/controller_settings.py#L130:volts_to_bytes",
     "fn:amacias/octo-vave:web/app.js#L37:hex",
     "fn:synetica/enlink-decoder:chirpstack/archive/enLink IAQ OAQ codec.js#L247:bytesToHex"
    ],
    "score": {
     "functions": 3,
     "repositories": 3,
     "shelves": 3,
     "links": 2,
     "links_on_the_sheet": 1,
     "links_tried_on_the_pair": 0,
     "links_never_fed_together": 1,
     "adapters_needed": 0
    }
   },
   {
    "id": "X:from:9f810eb91d",
    "kind": "one into many",
    "centre": "fn:pysmo/pysmo:src/pysmo/lib/converters.py#L32:to_longitude",
    "links": [
     "L:7ef69d4090",
     "L:8472fc0a8d"
    ],
    "functions": [
     "fn:pysmo/pysmo:src/pysmo/lib/converters.py#L32:to_longitude",
     "fn:mbeher2200/DarkHours:darkhours/aurora.py#L126:geomagnetic_latitude",
     "fn:muhammadfahas/lautscan:web/_worker.js#L574:computeGlobalSst"
    ],
    "score": {
     "functions": 3,
     "repositories": 3,
     "shelves": 3,
     "links": 2,
     "links_on_the_sheet": 2,
     "links_tried_on_the_pair": 0,
     "links_never_fed_together": 0,
     "adapters_needed": 0
    }
   },
   {
    "id": "X:into:293e3aee3c",
    "kind": "many into one",
    "centre": "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
    "links": [
     "L:5aa06f75e5",
     "L:6e6590a2d2",
     "L:cb39329e88"
    ],
    "functions": [
     "fn:hvasbath/beat:beat/heart.py#L3891:radiation_weights_p",
     "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
     "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
     "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth"
    ],
    "score": {
     "functions": 4,
     "repositories": 4,
     "shelves": 2,
     "links": 3,
     "links_on_the_sheet": 0,
     "links_tried_on_the_pair": 1,
     "links_never_fed_together": 2,
     "adapters_needed": 3
    }
   },
   {
    "id": "X:from:aa2b6e826d",
    "kind": "one into many",
    "centre": "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
    "links": [
     "L:c664d57747",
     "L:0a0f909faa"
    ],
    "functions": [
     "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
     "fn:krischer/jane:src/jane/documents/utils.py#L6:deg2km",
     "fn:xumi1993/seispy:seispy/geo.py#L105:deg2km"
    ],
    "score": {
     "functions": 3,
     "repositories": 3,
     "shelves": 1,
     "links": 2,
     "links_on_the_sheet": 0,
     "links_tried_on_the_pair": 0,
     "links_never_fed_together": 2,
     "adapters_needed": 0
    }
   }
  ],
  "dead_ends": [
   {
    "function": "fn:bqpseismology/seismology:src/seismology/source.py#L107:spherical_to_cartesian",
    "gives": "cv:direction.xyz-angle-from-x",
    "why": "Nothing described so far expects “x, y, z, with the horizon angle counted from x”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:davofis/computational_seismology:Aki_Rich_sol/double_coupled.ipynb:cart2sph",
    "gives": "cv:angles.distance-vertical-horizon-half",
    "why": "Nothing described so far expects “Distance, angle from the vertical, horizon angle for positive x only”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:fatiando/fatiando:fatiando/utils.py#L285:ang2vec",
    "gives": "cv:direction.north-east-down",
    "why": "Nothing described so far expects “North, east, down; angles in degrees”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:fatiando/fatiando:fatiando/utils.py#L322:dircos",
    "gives": "cv:direction.north-east-down",
    "why": "Nothing described so far expects “North, east, down; angles in degrees”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:glumpy/glumpy:examples/earth.py#L15:spheric_to_cartesian",
    "gives": "cv:direction.xyz-angle-from-y",
    "why": "Nothing described so far expects “x, y, z, with the horizon angle counted from y”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:hvasbath/beat:beat/models/distributions.py#L225:cartesian_from_polar",
    "gives": "cv:direction.xyz-angle-from-x",
    "why": "Nothing described so far expects “x, y, z, with the horizon angle counted from x”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:nu-radio/radiotools:radiotools/helper.py#L241:cartesian_to_spherical",
    "gives": "cv:angles.vertical-then-horizon-radians",
    "why": "Nothing described so far expects “Angle from the vertical, then angle round the horizon, in radians”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:nu-radio/radiotools:radiotools/helper.py#L419:get_magnetic_field_vector_from_inc",
    "gives": "cv:direction.east-north-up",
    "why": "Nothing described so far expects “East, north, up; angles in radians”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:nu-radio/radiotools:radiotools/helper.py#L229:spherical_to_cartesian",
    "gives": "cv:direction.xyz-angle-from-x",
    "why": "Nothing described so far expects “x, y, z, with the horizon angle counted from x”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:xaviermouy/ecosound:ecosound/localization/archive/initial_tes.py#L185:cartesian2spherical",
    "gives": "cv:angles.distance-horizon-degrees-vertical-radians",
    "why": "Nothing described so far expects “Distance, horizon angle in degrees, angle from the vertical in radians”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:ideoforms/isobar:isobar/util.py#L204:frequency_ratio_to_midi_semitones",
    "gives": "cv:ratio.semitones",
    "why": "Nothing described so far expects “Semitones”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:kaist-ami/Paint-it:nvdiff_render/util.py#L68:mse_to_psnr",
    "gives": "cv:ratio.minus-decibels",
    "why": "Nothing described so far expects “Decibels with the sign turned over (PSNR)”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:nu-radio/radiotools:radiotools/helper.py#L13:linear_to_dB",
    "gives": "cv:ratio.decibels",
    "why": "Nothing described so far expects “Decibels”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:glumpy/glumpy:examples/tutorial/glut-cube.py#L72:perspective",
    "gives": "cv:perspective.degrees-four-rows",
    "why": "Nothing described so far expects “View angle in degrees; answer as four rows of four”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:rabbit-ear/rabbit-ear:src/math/matrix4.js#L317:makePerspectiveMatrix4",
    "gives": "cv:perspective.radians-flat-list",
    "why": "Nothing described so far expects “View angle in radians; answer as one list of sixteen”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:david-rx/BioLingual:CLAP/src/laion_clap/training/data.py#L97:float32_to_int16",
    "gives": "cv:sample.signed-16",
    "why": "Nothing described so far expects “-32767 to 32767 (sound)”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:mesoSPIM/mesoSPIM-control:mesoSPIM/src/plugins/utils.py#L24:normalized_to_uint16",
    "gives": "cv:sample.unsigned-16",
    "why": "Nothing described so far expects “0 to 65535 (image)”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:timsainb/noisereduce:noisereduce/utils.py#L12:float32_to_int16",
    "gives": "cv:sample.signed-16",
    "why": "Nothing described so far expects “-32767 to 32767 (sound)”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:agilescientific/in-bruges:notebooks_dev/Fluidsubs_from_ezygeo-ai_for_checking.ipynb:msat",
    "gives": "cv:stiffness.gigapascals",
    "why": "Nothing described so far expects “Gigapascals (from kilometres per second and grams per cubic centimetre)”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:fatiando/fatiando:fatiando/seismic/elastic_moduli.py#L52:lame_mu",
    "gives": "cv:stiffness.pascals",
    "why": "Nothing described so far expects “Pascals (from metres per second and kilograms per cubic metre)”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:lmizrahi/etas:etas/inversion.py#L320:haversine",
    "gives": "cv:distance.km-radius-6378.1",
    "why": "Nothing described so far expects “Kilometres, Earth radius 6378.1 km”, and no adapter leads from it to something that is expected."
   },
   {
    "function": "fn:waidyanatha/openeew-seismology:utils/plot_event.py#L27:globe_distance",
    "gives": "cv:distance.km-radius-6373",
    "why": "Nothing described so far expects “Kilometres, Earth radius 6373 km”, and no adapter leads from it to something that is expected."
   }
  ],
  "longer_routes_without_a_round_trip": [],
  "sources": {
   "tried": {
    "file": "graph/data/routes.tried.json",
    "sha256": "da2905d6bd279f7b7141ae25a1fddf917a1d3cb7068eaad4476fb94626d3e961"
   }
  },
  "note": ""
 },
 "experiments": {
  "about": "Models that can be opened in three dimensions. Each one names the catalogue functions it runs (as a sheet record and a side, like C001.A), what every argument of each function is fed, and the folder of results it writes for the field lab's viewer. Nothing here is a checked connection and nothing here is counted among the sheet's records.",
  "written_by": "Claude, by hand. Not reviewed by the owner.",
  "written": "2026-11-30",
  "sources": {
   "experiments": {
    "file": "graph/data/experiments.json",
    "sha256": "2109f496e945212285bda008787ccbc8a7a4e4ee7717d5b38ff7f21cedf12fac"
   }
  },
  "note": "",
  "counts_not_counted_as_checked_records": {
   "experiments": 3,
   "exported_from_the_graph": 1,
   "steps": 15,
   "steps_run_by_a_function_on_the_sheet": 10,
   "arguments_fed": 19,
   "joins_between_steps": 13,
   "joins_by_basis": {
    "Follows from two records": 1,
    "Joined by code written for the model": 6,
    "Joined by hand for this model": 2,
    "On the sheet": 3,
    "Tried on this pair": 1
   }
  },
  "items": [
   {
    "id": "x:magnetic-globe",
    "type": "experiment",
    "label": "The Earth as a bar magnet",
    "question": "If the Earth's magnetism were a plain bar magnet at its centre, which way would a compass needle point at every place, how steeply would it dip, and how hard would that field push a cosmic-ray shower sideways? And what do three convention mistakes recorded on the sheet do to the answer?",
    "state": "exported from the graph",
    "bundle": "fieldlab/bundles/magnetic_globe",
    "made_by": "graph/export_experiment.py",
    "open_with": "godot --path fieldlab/viewer -- --bundle=magnetic_globe",
    "settings": [
     {
      "name": "grid_step",
      "value": 2.5,
      "read": "",
      "of": "",
      "unit": "degrees",
      "from": "chosen here"
     },
     {
      "name": "pole_latitude",
      "value": null,
      "read": "GM_POLE_LAT",
      "of": "C001.B",
      "unit": "degrees north",
      "from": "a constant in the aurora planner's own file"
     },
     {
      "name": "pole_longitude",
      "value": null,
      "read": "GM_POLE_LON",
      "of": "C001.B",
      "unit": "degrees east",
      "from": "a constant in the aurora planner's own file"
     },
     {
      "name": "shower_tilt",
      "value": 45,
      "read": "",
      "of": "",
      "unit": "degrees from straight overhead",
      "from": "chosen here"
     },
     {
      "name": "depth",
      "value": 0,
      "read": "",
      "of": "",
      "unit": "km",
      "from": "chosen here: the surface"
     }
    ],
    "steps": [
     {
      "id": "bearing",
      "says": "Which way is the magnetic pole from here? On a bar-magnet Earth that is where a compass needle points.",
      "feeds": [
       {
        "argument": "lat1",
        "from": "grid:latitude",
        "through": [],
        "change": "",
        "basis": "every place on the grid"
       },
       {
        "argument": "lon1",
        "from": "grid:longitude",
        "through": [],
        "change": "",
        "basis": "every place on the grid"
       },
       {
        "argument": "lat2",
        "from": "setting:pole_latitude",
        "through": [],
        "change": "",
        "basis": "a stated value: a constant in the aurora planner's own file"
       },
       {
        "argument": "lon2",
        "from": "setting:pole_longitude",
        "through": [],
        "change": "",
        "basis": "a stated value: a constant in the aurora planner's own file"
       }
      ],
      "also_run": [
       {
        "function": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
        "named_as": "C001.B",
        "label": "look_bearing",
        "repository": "mbeher2200/DarkHours",
        "through": [],
        "why": "The aurora planner's own version of the same bearing. It aims at the nearer of the two magnetic poles, so it should agree in the northern half and be exactly half a turn away in the southern half."
       },
       {
        "function": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
        "named_as": "C065.B",
        "label": "azimuth",
        "repository": "mnky9800n/Python-course-materials-for-seismology-students",
        "through": [
         "ad:latitude-first-to-longitude-first"
        ],
        "why": "A second seismology course's version, which wants longitude first."
       }
      ],
      "function": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
      "named_as": "C001.A",
      "label": "calculate_azimuth",
      "repository": "aradfarahani/Seismology"
     },
     {
      "id": "distance",
      "says": "How far is the magnetic pole from here, over the surface?",
      "feeds": [
       {
        "argument": "lat1",
        "from": "grid:latitude",
        "through": [],
        "change": "",
        "basis": "every place on the grid"
       },
       {
        "argument": "lon1",
        "from": "grid:longitude",
        "through": [],
        "change": "",
        "basis": "every place on the grid"
       },
       {
        "argument": "lat2",
        "from": "setting:pole_latitude",
        "through": [],
        "change": "",
        "basis": "a stated value: a constant in the aurora planner's own file"
       },
       {
        "argument": "lon2",
        "from": "setting:pole_longitude",
        "through": [],
        "change": "",
        "basis": "a stated value: a constant in the aurora planner's own file"
       }
      ],
      "also_run": [],
      "function": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
      "named_as": "C019.A",
      "label": "haversine",
      "repository": "aradfarahani/Seismology"
     },
     {
      "id": "arc",
      "says": "That distance as an angle at the Earth's centre.",
      "feeds": [
       {
        "argument": "km",
        "from": "step:distance",
        "through": [],
        "change": "",
        "typed": true,
        "link": "L:77984fd42d",
        "basis": "Follows from two records",
        "records": [
         "C047",
         "C048"
        ],
        "trial": "agrees"
       }
      ],
      "also_run": [
       {
        "function": "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
        "named_as": "C023.B",
        "label": "haversine",
        "repository": "seisman/HinetPy",
        "through": [],
        "why": "A Japanese seismic-network tool that gives the angle directly, with no kilometres in between."
       }
      ],
      "function": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
      "named_as": "C048.B",
      "label": "km2deg",
      "repository": "xumi1993/seispy"
     },
     {
      "id": "dip",
      "says": "How steeply the field dips below level. The textbook rule for a bar magnet: the tangent of the dip is twice the tangent of the magnetic latitude.",
      "feeds": [
       {
        "argument": "",
        "from": "step:arc",
        "through": [],
        "change": "",
        "typed": false,
        "basis": "Joined by code written for the model"
       }
      ],
      "also_run": [],
      "own": "one line written here, from the textbook rule"
     },
     {
      "id": "field",
      "says": "The direction of the magnetic field as an arrow: so much east, so much north, so much up.",
      "feeds": [
       {
        "argument": "inclination",
        "from": "step:dip",
        "through": [],
        "change": "degrees to radians, and the sign turned over: this function counts a dip as upwards (the adapter trial for C010 found that)",
        "typed": false,
        "basis": "Joined by code written for the model"
       },
       {
        "argument": "declination",
        "from": "step:bearing",
        "through": [
         "ad:degrees-to-radians"
        ],
        "change": "",
        "typed": false,
        "basis": "Joined by hand for this model"
       }
      ],
      "also_run": [
       {
        "function": "fn:fatiando/fatiando:fatiando/utils.py#L322:dircos",
        "named_as": "C010.A",
        "label": "dircos",
        "repository": "fatiando/fatiando",
        "through": [
         "ad:north-east-down-to-east-north-up"
        ],
        "why": "A geophysics library's version, which takes degrees and answers north, east, down."
       }
      ],
      "function": "fn:nu-radio/radiotools:radiotools/helper.py#L419:get_magnetic_field_vector_from_inc",
      "named_as": "C010.B",
      "label": "get_magnetic_field_vector_from_inc",
      "repository": "nu-radio/radiotools"
     },
     {
      "id": "push",
      "says": "A cosmic-ray shower comes in from the direction of the magnetic pole, tilted 45 degrees from overhead. How hard does the field push its charged particles sideways, as a share of the most it could? That push is what makes the shower give off radio waves.",
      "feeds": [
       {
        "argument": "zenith",
        "from": "setting:shower_tilt",
        "through": [],
        "change": "degrees to radians",
        "basis": "a stated value: chosen here"
       },
       {
        "argument": "azimuth",
        "from": "step:bearing",
        "through": [
         "ad:compass-to-maths-angle"
        ],
        "change": "",
        "typed": true,
        "link": "L:7ce371f4af",
        "basis": "Tried on this pair",
        "records": [
         "C003"
        ],
        "trial": ""
       },
       {
        "argument": "magnetic_field_vector",
        "from": "step:field",
        "through": [],
        "change": "",
        "typed": false,
        "basis": "Joined by hand for this model"
       }
      ],
      "also_run": [],
      "function": "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
      "named_as": "C003.B",
      "label": "get_lorentzforce_vector",
      "repository": "nu-radio/radiotools"
     },
     {
      "id": "words",
      "says": "The bearing as one of sixteen compass names.",
      "feeds": [
       {
        "argument": "deg",
        "from": "step:bearing",
        "through": [],
        "change": "",
        "typed": true,
        "link": "L:4fa65f6bc8",
        "basis": "On the sheet",
        "records": [
         "C044"
        ],
        "trial": ""
       }
      ],
      "also_run": [],
      "function": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
      "named_as": "C044.B",
      "label": "degreesToCompass",
      "repository": "muhammadfahas/lautscan"
     },
     {
      "id": "needle",
      "says": "The bearing as an east step and a north step. Used as a check: it must point the same way as the level part of the field arrow.",
      "feeds": [
       {
        "argument": "angle",
        "from": "step:bearing",
        "through": [],
        "change": "",
        "typed": true,
        "link": "L:9d8715bb36",
        "basis": "On the sheet",
        "records": [
         "C045"
        ],
        "trial": ""
       }
      ],
      "also_run": [],
      "function": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
      "named_as": "C045.B",
      "label": "geographic_angle_to_xy",
      "repository": "mtomasini/PytheasSimulator"
     },
     {
      "id": "place",
      "says": "Where each place sits in space, in kilometres from the Earth's centre. Used to check that the viewer draws places where these two functions put them.",
      "feeds": [
       {
        "argument": "lons",
        "from": "grid:longitude",
        "through": [],
        "change": "",
        "basis": "every place on the grid"
       },
       {
        "argument": "lats",
        "from": "grid:latitude",
        "through": [],
        "change": "",
        "basis": "every place on the grid"
       },
       {
        "argument": "depths",
        "from": "setting:depth",
        "through": [],
        "change": "",
        "basis": "a stated value: chosen here: the surface"
       }
      ],
      "also_run": [
       {
        "function": "fn:xumi1993/seispy:seispy/geo.py#L234:spherical2cartesian",
        "named_as": "C009.B",
        "label": "spherical2cartesian",
        "repository": "xumi1993/seispy",
        "through": [],
        "why": "A research package's version of the same sum."
       }
      ],
      "function": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L98:spherical_to_cartesian",
      "named_as": "C009.A",
      "label": "spherical_to_cartesian",
      "repository": "mnky9800n/Python-course-materials-for-seismology-students"
     }
    ],
    "cases": [
     {
      "id": "converted",
      "label": "Converted properly",
      "note": "Every answer is converted before it is handed on."
     },
     {
      "id": "raw",
      "label": "Bearing fed raw",
      "note": "The compass bearing, in degrees clockwise from north, is handed to the cosmic-ray function as it stands. That function reads it as radians anticlockwise from east. It runs and gives no warning.",
      "record": "C003",
      "kind": "Same quantity, different convention",
      "step": "push"
     },
     {
      "id": "swapped",
      "label": "Lat and long swapped",
      "note": "The second seismology course's bearing function is given latitude first, the order the first one uses. It wants longitude first. It runs and gives no warning.",
      "record": "C065",
      "kind": "Same quantity, different convention",
      "step": "bearing"
     },
     {
      "id": "dip_sign",
      "label": "Dip sign left as it was",
      "note": "The dip is handed over counted downwards, the way the geophysics library counts it. The cosmic-ray toolkit counts it upwards, so the field comes out pointing into the sky where it should point into the ground.",
      "record": "C010",
      "kind": "Same quantity, different convention",
      "step": "field"
     }
    ],
    "functions": [
     {
      "id": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:calculate_azimuth",
      "step": "bearing",
      "as": "the step itself"
     },
     {
      "id": "fn:mbeher2200/DarkHours:darkhours/aurora.py#L136:look_bearing",
      "step": "bearing",
      "as": "run alongside, to compare"
     },
     {
      "id": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L31:azimuth",
      "step": "bearing",
      "as": "run alongside, to compare"
     },
     {
      "id": "fn:aradfarahani/Seismology:iran_seismicity_analysis.ipynb:haversine",
      "step": "distance",
      "as": "the step itself"
     },
     {
      "id": "fn:xumi1993/seispy:seispy/geo.py#L90:km2deg",
      "step": "arc",
      "as": "the step itself"
     },
     {
      "id": "fn:seisman/HinetPy:HinetPy/utils.py#L103:haversine",
      "step": "arc",
      "as": "run alongside, to compare"
     },
     {
      "id": "fn:nu-radio/radiotools:radiotools/helper.py#L419:get_magnetic_field_vector_from_inc",
      "step": "field",
      "as": "the step itself"
     },
     {
      "id": "fn:fatiando/fatiando:fatiando/utils.py#L322:dircos",
      "step": "field",
      "as": "run alongside, to compare"
     },
     {
      "id": "fn:nu-radio/radiotools:radiotools/helper.py#L430:get_lorentzforce_vector",
      "step": "push",
      "as": "the step itself"
     },
     {
      "id": "fn:muhammadfahas/lautscan:web/_worker.js#L29:degreesToCompass",
      "step": "words",
      "as": "the step itself"
     },
     {
      "id": "fn:mtomasini/PytheasSimulator:src/pytheas_simulator/utilities.py#L87:geographic_angle_to_xy",
      "step": "needle",
      "as": "the step itself"
     },
     {
      "id": "fn:mnky9800n/Python-course-materials-for-seismology-students:utilities/distance.py#L98:spherical_to_cartesian",
      "step": "place",
      "as": "the step itself"
     },
     {
      "id": "fn:xumi1993/seispy:seispy/geo.py#L234:spherical2cartesian",
      "step": "place",
      "as": "run alongside, to compare"
     }
    ],
    "records": [
     "C001",
     "C003",
     "C009",
     "C010",
     "C019",
     "C023",
     "C044",
     "C045",
     "C047",
     "C048",
     "C065"
    ],
    "assumed": [
     "The Earth's magnetism is a plain bar magnet at the centre (a centred dipole). The real field is lumpier: see the five sites.",
     "The magnetic pole is where the aurora planner's own file puts it.",
     "The shower comes from the direction of that pole, 45 degrees from overhead. One direction out of a whole sky.",
     "The push is given as a share of the most possible. The field's strength, which also varies from place to place, is left out.",
     "The Earth is a ball of radius 6371 km, as in the two functions that place points on it."
    ],
    "left_out": "The real lumpy field, the field's strength, every other arrival direction, the part of a shower's radio signal that does not come from the magnetic push, and height above the ground.",
    "pictures": [
     "../fieldlab/shots/magnetic_globe/01_converted_bearing.png",
     "../fieldlab/shots/magnetic_globe/02_converted_push.png",
     "../fieldlab/shots/magnetic_globe/03_raw_push.png",
     "../fieldlab/shots/magnetic_globe/04_dip_sign_push.png",
     "../fieldlab/shots/magnetic_globe/05_swapped_bearing.png",
     "../fieldlab/shots/magnetic_globe/06_converted_dip.png"
    ],
    "wrote": {
     "title": "The Earth as a bar magnet",
     "blurb": "A toy Earth with a bar magnet inside, worked out with functions from nine repositories. One right way to join them, and three mistakes the sheet records.",
     "fields": [
      {
       "id": "bearing",
       "label": "Needle bearing",
       "unit": "°",
       "kind": "real",
       "made_by": "aradfarahani/Seismology calculate_azimuth, run unmodified: the bearing from each place to the magnetic pole"
      },
      {
       "id": "dip",
       "label": "Dip below level",
       "unit": "°",
       "kind": "model",
       "made_by": "the bar-magnet rule, one line written here, on a distance from two catalogue functions"
      },
      {
       "id": "push",
       "label": "Sideways push, 0 to 1",
       "unit": "",
       "kind": "real",
       "made_by": "nu-radio/radiotools get_lorentzforce_vector, run unmodified, on a shower from the pole's direction 45° from overhead"
      },
      {
       "id": "off",
       "label": "Push points off by",
       "unit": "°",
       "kind": "model",
       "made_by": "the angle between this case's push and the properly converted one, worked out here"
      },
      {
       "id": "words",
       "label": "Bearing in words",
       "unit": "",
       "kind": "real",
       "made_by": "muhammadfahas/lautscan degreesToCompass, run unmodified on the bearing"
      }
     ],
     "cases": [
      {
       "id": "converted",
       "label": "Converted properly",
       "note": "Every answer is converted before it is handed on.",
       "record": "",
       "summary": [
        {
         "label": "Three bearing functions agree within",
         "value": 1e-09,
         "unit": "°",
         "kind": "real"
        },
        {
         "label": "Two distance routes agree within",
         "value": 1e-09,
         "unit": "° of arc",
         "kind": "real"
        },
        {
         "label": "Two field-arrow functions agree within",
         "value": 1e-09,
         "unit": "of its length",
         "kind": "real"
        },
        {
         "label": "Furthest from a measured field (Moore's Bay)",
         "value": 11.6,
         "unit": "°",
         "kind": "model"
        },
        {
         "label": "Push under 0.1 on",
         "value": 7.17,
         "unit": "% of globe",
         "kind": "model"
        }
       ]
      },
      {
       "id": "raw",
       "label": "Bearing fed raw",
       "note": "The compass bearing, in degrees clockwise from north, is handed to the cosmic-ray function as it stands. That function reads it as radians anticlockwise from east. It runs and gives no warning.",
       "record": "C003",
       "summary": [
        {
         "label": "Push wrong by over 0.1 on",
         "value": 67.6,
         "unit": "% of globe",
         "kind": "model"
        },
        {
         "label": "Largest push error",
         "value": 0.999,
         "unit": "",
         "kind": "model"
        },
        {
         "label": "Push direction over 10° off on",
         "value": 93.2,
         "unit": "% of globe",
         "kind": "model"
        },
        {
         "label": "Needle over 10° off on",
         "value": 0.0,
         "unit": "% of globe",
         "kind": "model"
        }
       ]
      },
      {
       "id": "swapped",
       "label": "Lat and long swapped",
       "note": "The second seismology course's bearing function is given latitude first, the order the first one uses. It wants longitude first. It runs and gives no warning.",
       "record": "C065",
       "summary": [
        {
         "label": "Push wrong by over 0.1 on",
         "value": 0.0,
         "unit": "% of globe",
         "kind": "model"
        },
        {
         "label": "Largest push error",
         "value": 0.0,
         "unit": "",
         "kind": "model"
        },
        {
         "label": "Push direction over 10° off on",
         "value": 80.8,
         "unit": "% of globe",
         "kind": "model"
        },
        {
         "label": "Needle over 10° off on",
         "value": 80.8,
         "unit": "% of globe",
         "kind": "model"
        }
       ]
      },
      {
       "id": "dip_sign",
       "label": "Dip sign left as it was",
       "note": "The dip is handed over counted downwards, the way the geophysics library counts it. The cosmic-ray toolkit counts it upwards, so the field comes out pointing into the sky where it should point into the ground.",
       "record": "C010",
       "summary": [
        {
         "label": "Push wrong by over 0.1 on",
         "value": 95.3,
         "unit": "% of globe",
         "kind": "model"
        },
        {
         "label": "Largest push error",
         "value": 1.0,
         "unit": "",
         "kind": "model"
        },
        {
         "label": "Push direction over 10° off on",
         "value": 55.2,
         "unit": "% of globe",
         "kind": "model"
        },
        {
         "label": "Needle over 10° off on",
         "value": 0.0,
         "unit": "% of globe",
         "kind": "model"
        }
       ]
      }
     ],
     "own_checks": 14,
     "own_checks_passed": 14,
     "viewer_checks": 31,
     "table": {
      "title": "This toy against the real field at five sites",
      "columns": [
       "",
       "Needle",
       "real",
       "Dip",
       "real",
       "Off by"
      ],
      "rows": [
       [
        "LOFAR",
        "344.6°",
        "1.4°",
        "69.8°",
        "67.8°",
        "6.4°"
       ],
       [
        "Auger",
        "359.4°",
        "2.5°",
        "-44.3°",
        "-35.6°",
        "9.0°"
       ],
       [
        "Summit",
        "332.0°",
        "333.6°",
        "84.4°",
        "81.1°",
        "3.3°"
       ],
       [
        "Moore's Bay",
        "51.1°",
        "147.1°",
        "-85.0°",
        "-80.1°",
        "11.6°"
       ],
       [
        "South Pole",
        "—",
        "—",
        "-85.4°",
        "-72.2°",
        "—"
       ]
      ],
      "note": "Real: the measured field written into the cosmic-ray toolkit's own file. Off by: the angle between the two whole arrows. The sites' positions were typed in here."
     },
     "sources": [
      {
       "repo": "aradfarahani/Seismology",
       "licence": "MIT",
       "used": "calculate_azimuth, haversine run unmodified"
      },
      {
       "repo": "mbeher2200/DarkHours",
       "licence": "MIT",
       "used": "look_bearing run unmodified"
      },
      {
       "repo": "mnky9800n/Python-course-materials-for-seismology-students",
       "licence": "MIT",
       "used": "azimuth, spherical_to_cartesian run unmodified"
      },
      {
       "repo": "xumi1993/seispy",
       "licence": "GPL-3.0",
       "used": "km2deg, spherical2cartesian run unmodified"
      },
      {
       "repo": "seisman/HinetPy",
       "licence": "MIT",
       "used": "haversine run unmodified"
      },
      {
       "repo": "nu-radio/radiotools",
       "licence": "GPL-3.0",
       "used": "get_magnetic_field_vector_from_inc, get_lorentzforce_vector run unmodified"
      },
      {
       "repo": "fatiando/fatiando",
       "licence": "BSD-3-Clause",
       "used": "dircos run unmodified"
      },
      {
       "repo": "muhammadfahas/lautscan",
       "licence": "MIT",
       "used": "degreesToCompass run unmodified"
      },
      {
       "repo": "mtomasini/PytheasSimulator",
       "licence": "MIT",
       "used": "geographic_angle_to_xy run unmodified"
      }
     ]
    },
    "bundle_state": "current"
   },
   {
    "id": "x:magma-conduit",
    "type": "experiment",
    "label": "Magma rising through a cold pipe",
    "question": "How does molten rock flow up a pipe whose wall is cold, when cooling makes it thicker?",
    "state": "built earlier in the field lab",
    "bundle": "fieldlab/bundles/magma_conduit",
    "made_by": "fieldlab/models/magma_conduit.py",
    "open_with": "godot --path fieldlab/viewer -- --bundle=magma_conduit",
    "settings": [],
    "steps": [
     {
      "id": "thickness",
      "says": "How thick the melt is at each temperature, by a geologist's notebook.",
      "feeds": [],
      "also_run": [],
      "function": "fn:GeoBen93/Viscosity_of_magmatic_melts:magmatic_melt_viscosity_caluclator.ipynb:calculate_viscosity",
      "named_as": "C055.A",
      "label": "calculate_viscosity",
      "repository": "GeoBen93/Viscosity_of_magmatic_melts"
     },
     {
      "id": "flow",
      "says": "A flow-and-heat solver for the pipe.",
      "feeds": [
       {
        "argument": "",
        "from": "step:thickness",
        "through": [],
        "change": "",
        "typed": false,
        "basis": "Joined by code written for the model"
       }
      ],
      "also_run": [],
      "own": "written for the field lab"
     },
     {
      "id": "smooth",
      "says": "Whether the flow is smooth or turbulent, by a weather-balloon project's pipe test.",
      "feeds": [
       {
        "argument": "",
        "from": "step:thickness",
        "through": [],
        "change": "",
        "typed": false,
        "link": "L:1a4b9af40e",
        "basis": "On the sheet",
        "records": [
         "C055"
        ],
        "trial": ""
       },
       {
        "argument": "",
        "from": "step:flow",
        "through": [],
        "change": "",
        "typed": false,
        "basis": "Joined by code written for the model"
       }
      ],
      "also_run": [],
      "function": "fn:patrickscottbest/balloonwars:balloonwars.py#L13:reynolds_pipe",
      "named_as": "C055.B",
      "label": "reynolds_pipe",
      "repository": "patrickscottbest/balloonwars"
     }
    ],
    "cases": [],
    "functions": [
     {
      "id": "fn:GeoBen93/Viscosity_of_magmatic_melts:magmatic_melt_viscosity_caluclator.ipynb:calculate_viscosity",
      "step": "thickness",
      "as": "the step itself"
     },
     {
      "id": "fn:patrickscottbest/balloonwars:balloonwars.py#L13:reynolds_pipe",
      "step": "smooth",
      "as": "the step itself"
     }
    ],
    "records": [
     "C055"
    ],
    "assumed": [],
    "left_out": "",
    "pictures": [
     "../fieldlab/shots/magma_conduit/01_fast_temperature.png",
     "../fieldlab/shots/magma_conduit/02_between_temperature.png",
     "../fieldlab/shots/magma_conduit/03_between_log_viscosity.png",
     "../fieldlab/shots/magma_conduit/04_slow_temperature.png",
     "../fieldlab/shots/magma_conduit/05_between_age.png",
     "../fieldlab/shots/magma_conduit/06_fast_speed_along.png"
    ],
    "wrote": {
     "title": "Magma rising through a cold pipe",
     "blurb": "One rock, one pipe, one push from below. The sums allow three different flows.",
     "fields": [
      {
       "id": "temperature",
       "label": "Temperature",
       "unit": "K",
       "kind": "model",
       "made_by": "this model's heat sum"
      },
      {
       "id": "log_viscosity",
       "label": "Thickness (viscosity)",
       "unit": "Pa s",
       "kind": "real",
       "made_by": "GeoBen93/Viscosity_of_magmatic_melts calculate_viscosity, run unmodified on the temperature here"
      },
      {
       "id": "speed_along",
       "label": "Speed up the pipe",
       "unit": "m/s",
       "kind": "model",
       "made_by": "this model's flow sum"
      },
      {
       "id": "age",
       "label": "Time since entering",
       "unit": "days",
       "kind": "model",
       "made_by": "this model"
      }
     ],
     "cases": [
      {
       "id": "slow",
       "label": "Slow and cold",
       "note": "The melt creeps. It is as cold as the wall a short way up and hundreds of times thicker than it went in.",
       "record": "",
       "summary": [
        {
         "label": "Melt passing",
         "value": 0.0004777,
         "unit": "m³/s",
         "kind": "model"
        },
        {
         "label": "Average speed",
         "value": 3.801e-05,
         "unit": "m/s",
         "kind": "model"
        },
        {
         "label": "Push needed",
         "value": 8.829,
         "unit": "MPa",
         "kind": "model"
        },
        {
         "label": "Temperature caught at the top",
         "value": 500.0,
         "unit": "°C",
         "kind": "model"
        },
        {
         "label": "Time to rise up the centre",
         "value": 404.0,
         "unit": "days",
         "kind": "model"
        },
        {
         "label": "Nine tenths of the melt passes within",
         "value": 1.65,
         "unit": "m of the centre at the top (1.65 m if nothing had cooled)",
         "kind": "model"
        },
        {
         "label": "Reynolds number at the bottom",
         "value": 0.00163,
         "unit": "",
         "kind": "real"
        },
        {
         "label": "Reynolds number at the top",
         "value": 8.17e-09,
         "unit": "",
         "kind": "real"
        }
       ]
      },
      {
       "id": "between",
       "label": "In between",
       "note": "A balance that cannot last: a little faster and it stays hotter, runnier and speeds up; a little slower and it cools and stalls.",
       "record": "",
       "summary": [
        {
         "label": "Melt passing",
         "value": 0.003779,
         "unit": "m³/s",
         "kind": "model"
        },
        {
         "label": "Average speed",
         "value": 0.0003007,
         "unit": "m/s",
         "kind": "model"
        },
        {
         "label": "Push needed",
         "value": 8.829,
         "unit": "MPa",
         "kind": "model"
        },
        {
         "label": "Temperature caught at the top",
         "value": 533.8,
         "unit": "°C",
         "kind": "model"
        },
        {
         "label": "Time to rise up the centre",
         "value": 12.2,
         "unit": "days",
         "kind": "model"
        },
        {
         "label": "Nine tenths of the melt passes within",
         "value": 1.53,
         "unit": "m of the centre at the top (1.65 m if nothing had cooled)",
         "kind": "model"
        },
        {
         "label": "Reynolds number at the bottom",
         "value": 0.0129,
         "unit": "",
         "kind": "real"
        },
        {
         "label": "Reynolds number at the top",
         "value": 3.58e-07,
         "unit": "",
         "kind": "real"
        }
       ]
      },
      {
       "id": "fast",
       "label": "Fast and hot",
       "note": "The melt outruns the cold. Only a thin skin against the wall has time to chill.",
       "record": "",
       "summary": [
        {
         "label": "Melt passing",
         "value": 41.61,
         "unit": "m³/s",
         "kind": "model"
        },
        {
         "label": "Average speed",
         "value": 3.311,
         "unit": "m/s",
         "kind": "model"
        },
        {
         "label": "Push needed",
         "value": 8.829,
         "unit": "MPa",
         "kind": "model"
        },
        {
         "label": "Temperature caught at the top",
         "value": 899.4,
         "unit": "°C",
         "kind": "model"
        },
        {
         "label": "Time to rise up the centre",
         "value": 5.42,
         "unit": "minutes",
         "kind": "model"
        },
        {
         "label": "Nine tenths of the melt passes within",
         "value": 1.33,
         "unit": "m of the centre at the top (1.65 m if nothing had cooled)",
         "kind": "model"
        },
        {
         "label": "Reynolds number at the bottom",
         "value": 142.0,
         "unit": "",
         "kind": "real"
        },
        {
         "label": "Reynolds number at the top",
         "value": 141.0,
         "unit": "",
         "kind": "real"
        }
       ]
      }
     ],
     "own_checks": 9,
     "own_checks_passed": 9,
     "viewer_checks": 12,
     "table": null,
     "sources": [
      {
       "repo": "GeoBen93/Viscosity_of_magmatic_melts",
       "licence": "MIT",
       "used": "calculate_viscosity run unmodified; rock analysis and constants read from its notebook"
      },
      {
       "repo": "patrickscottbest/balloonwars",
       "licence": "GPL-3.0",
       "used": "reynolds_pipe run unmodified"
      }
     ]
    },
    "bundle_state": "written by its own model in the field lab"
   },
   {
    "id": "x:pore-network",
    "type": "experiment",
    "label": "A rock under the microscope, as a network",
    "question": "Does the formula a well logger uses to tell water from oil hold on a rock it has never seen?",
    "state": "built earlier in the field lab",
    "bundle": "fieldlab/bundles/pore_network",
    "made_by": "fieldlab/models/pore_network.py",
    "open_with": "godot --path fieldlab/viewer -- --bundle=pore_network",
    "settings": [],
    "steps": [
     {
      "id": "rock",
      "says": "A made-up porous rock, cut into pores and throats, with current and oil worked out on it.",
      "feeds": [],
      "also_run": [],
      "own": "PoreSpy and OpenPNM, two installed scientific libraries, driven by the field lab's model"
     },
     {
      "id": "water",
      "says": "Archie's law: the share of water, from the rock's electrical resistance.",
      "feeds": [
       {
        "argument": "",
        "from": "step:rock",
        "through": [],
        "change": "",
        "typed": false,
        "basis": "Joined by code written for the model"
       }
      ],
      "also_run": [],
      "label": "archie_sw",
      "repository": "agilescientific/bruges",
      "not_on_the_sheet": true
     },
     {
      "id": "pores",
      "says": "The pore fraction, from the rock's density.",
      "feeds": [
       {
        "argument": "",
        "from": "step:rock",
        "through": [],
        "change": "",
        "typed": false,
        "basis": "Joined by code written for the model"
       }
      ],
      "also_run": [],
      "label": "density_to_porosity",
      "repository": "agilescientific/bruges",
      "not_on_the_sheet": true
     }
    ],
    "cases": [],
    "functions": [],
    "records": [],
    "assumed": [],
    "left_out": "",
    "pictures": [
     "../fieldlab/shots/pore_network/01_water_100_voltage.png",
     "../fieldlab/shots/pore_network/02_water_100_voltage_voxels.png",
     "../fieldlab/shots/pore_network/03_water_70_current.png",
     "../fieldlab/shots/pore_network/04_water_49_filled_with.png",
     "../fieldlab/shots/pore_network/05_water_49_current.png"
    ],
    "wrote": {
     "title": "A rock under the microscope, as a network",
     "blurb": "A made-up sandstone, its pores mapped as a network, then filled with oil step by step to test the formula oil-well loggers use.",
     "fields": [
      {
       "id": "voltage",
       "label": "Voltage, on the network",
       "unit": "V",
       "kind": "library",
       "made_by": "OpenPNM's conduction sum on the network PoreSpy cut from the picture"
      },
      {
       "id": "voltage_voxels",
       "label": "Voltage, on every voxel",
       "unit": "V",
       "kind": "library",
       "made_by": "PoreSpy's direct sum on the picture itself, no network"
      },
      {
       "id": "current",
       "label": "Current through each pore",
       "unit": "µA",
       "kind": "library",
       "made_by": "OpenPNM, from the voltages and each throat's conductance"
      },
      {
       "id": "filled_with",
       "label": "Filled with",
       "unit": "",
       "kind": "library",
       "made_by": "OpenPNM's invasion sum: oil enters the widest gaps first"
      }
     ],
     "cases": [
      {
       "id": "water_100",
       "label": "All water",
       "note": "Every pore holds salty water. Current threads through the whole network.",
       "record": "",
       "summary": [
        {
         "label": "Water's true share of the pore space",
         "value": 100.0,
         "unit": "%",
         "kind": "library"
        },
        {
         "label": "Rock's resistivity",
         "value": 1.508,
         "unit": "ohm m",
         "kind": "library"
        },
        {
         "label": "Times more resistant than when full of water",
         "value": 1.0,
         "unit": "",
         "kind": "library"
        },
        {
         "label": "Pore fraction, as a density log would give it",
         "value": 35.0,
         "unit": "%",
         "kind": "real"
        },
        {
         "label": "Water share by Archie's law, textbook settings",
         "value": 104.0,
         "unit": "%",
         "kind": "real"
        },
        {
         "label": "Water share by Archie's law, tuned on this rock full of water",
         "value": 100.0,
         "unit": "%",
         "kind": "real"
        }
       ]
      },
      {
       "id": "water_70",
       "label": "70% water",
       "note": "Oil has taken the widest pores, 30% of the space. Current has to squeeze through what water is left.",
       "record": "",
       "summary": [
        {
         "label": "Water's true share of the pore space",
         "value": 69.7,
         "unit": "%",
         "kind": "library"
        },
        {
         "label": "Rock's resistivity",
         "value": 3.27,
         "unit": "ohm m",
         "kind": "library"
        },
        {
         "label": "Times more resistant than when full of water",
         "value": 2.17,
         "unit": "",
         "kind": "library"
        },
        {
         "label": "Pore fraction, as a density log would give it",
         "value": 35.0,
         "unit": "%",
         "kind": "real"
        },
        {
         "label": "Water share by Archie's law, textbook settings",
         "value": 70.7,
         "unit": "%",
         "kind": "real"
        },
        {
         "label": "Water share by Archie's law, tuned on this rock full of water",
         "value": 67.9,
         "unit": "%",
         "kind": "real"
        }
       ]
      },
      {
       "id": "water_49",
       "label": "49% water",
       "note": "Oil has taken the widest pores, 51% of the space. Current has to squeeze through what water is left.",
       "record": "",
       "summary": [
        {
         "label": "Water's true share of the pore space",
         "value": 49.3,
         "unit": "%",
         "kind": "library"
        },
        {
         "label": "Rock's resistivity",
         "value": 6.317,
         "unit": "ohm m",
         "kind": "library"
        },
        {
         "label": "Times more resistant than when full of water",
         "value": 4.19,
         "unit": "",
         "kind": "library"
        },
        {
         "label": "Pore fraction, as a density log would give it",
         "value": 35.0,
         "unit": "%",
         "kind": "real"
        },
        {
         "label": "Water share by Archie's law, textbook settings",
         "value": 50.8,
         "unit": "%",
         "kind": "real"
        },
        {
         "label": "Water share by Archie's law, tuned on this rock full of water",
         "value": 48.9,
         "unit": "%",
         "kind": "real"
        }
       ]
      }
     ],
     "own_checks": 15,
     "own_checks_passed": 15,
     "viewer_checks": 32,
     "table": null,
     "sources": [
      {
       "repo": "agilescientific/bruges",
       "licence": "Apache-2.0",
       "used": "archie_sw and density_to_porosity, run unmodified (catalogue)"
      },
      {
       "repo": "PMEAL/porespy 3.3.1",
       "licence": "MIT",
       "used": "library: rock generator, SNOW2 network extraction, direct voxel solver"
      },
      {
       "repo": "PMEAL/OpenPNM 3.6.6",
       "licence": "MIT",
       "used": "library: conduction and oil invasion on the network"
      }
     ]
    },
    "bundle_state": "written by its own model in the field lab"
   }
  ]
 }
};
