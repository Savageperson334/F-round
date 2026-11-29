// Starting points, written by hand from docs/SEMANTIC_GRAPH_PLAN.md section 6.
// This file is curated, not generated: build_graph.py never touches it.
// Each seed only names records that are already on the checked sheet.
window.F_ROUND_SEEDS = [
  { title: "Magma and balloons", records: ["C055"],
    note: "A melt-thickness function feeding a pipe-flow function. fieldlab/ has the model built on it." },
  { title: "Bearings and navigation", records: ["C001", "C002", "C003", "C044", "C045", "C046", "C065"],
    note: "The same compass bearing in earthquake, aurora, sea and cosmic-ray code, and the convention traps between them." },
  { title: "Vectors on a planet", records: ["C004", "C005", "C006", "C009", "C010", "C017", "C018", "C041", "C066"],
    note: "Angles turned into x, y, z across seismology, astronomy, geophysics and acoustics." },
  { title: "Distance over the Earth", records: ["C019", "C020", "C021", "C022", "C023", "C024", "C047", "C048", "C049", "C050", "C070", "C071", "C072", "C073"],
    note: "Different Earth radii, angular distances and round trips." },
  { title: "Network drawing and origami", records: ["C007", "C008", "C067", "C080"],
    note: "Polar coordinates and perspective. C007 is a coordinate round trip, not proof that a graph layout can be folded." },
  { title: "Chemistry and music", records: ["C096"],
    note: "A rock composition scaled to proportions, and a music sequencer's probabilities: the same sum." },
  { title: "Seismic and radio signals", records: ["C075", "C076", "C078", "C079", "C080", "C081", "C082", "C097", "C101", "C104"],
    note: "Logarithmic ratios, normalising, correlation and sample conversion." },
  { title: "Light, colour and holograms", records: ["C053", "C054", "C086", "C115"],
    note: "Linear light, the screen brightness curve, and a false friend." },
  { title: "Rock stiffness and growth curves", records: ["C105", "C112", "C114"],
    note: "Candidate models only: nothing here is a demonstrated coupled simulation." }
];
