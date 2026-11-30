// The page's behaviour. Data comes from data/graph.generated.js (built by build_graph.py)
// and data/seeds.js (curated by hand). Text from the sheet is only ever placed with
// textContent, never as HTML.
"use strict";

(function () {
  const G = window.F_ROUND_GRAPH;
  const SEEDS = window.F_ROUND_SEEDS || [];
  const $ = (id) => document.getElementById(id);
  if (!G) {
    $("inspector").textContent = "The graph data is missing. Run: python -I graph/build_graph.py";
    return;
  }

  const KINDS = {
    "Feeds directly": { css: "feeds", colour: "#5fd38d", line: "solid", sign: "→", plain: "One's output is the other's input" },
    "Same calculation": { css: "same", colour: "#6aa9ff", line: "solid", sign: "=", plain: "Two versions of the same sum" },
    "Same quantity, different convention": { css: "convention", colour: "#f2b84b", line: "dashed", sign: "≈", plain: "Same thing, different units or order" },
    "Inverse pair": { css: "inverse", colour: "#b58cf2", line: "solid", sign: "⇄", plain: "One undoes the other" },
    "Same word, different quantity": { css: "word", colour: "#ff6b6b", line: "dotted", sign: "≠", plain: "Same name, different meaning: a trap" },
  };
  const PLUG = { yes: "yes", no: "no", conditional: "only with a condition", interchangeable: "either can replace the other", unclear: "see the wording" };
  const STORE = "f-round-graph-kept-v1";

  const nodeById = new Map(G.nodes.map((n) => [n.id, n]));
  const recordById = new Map(G.edges.map((e) => [e.id, e]));
  const shelfNames = G.nodes.filter((n) => n.type === "shelf").map((n) => n.label);

  // The hand-written vocabulary (data/concepts.json, folded in by build_graph.py). It is kept apart
  // from the sheet's records everywhere on this page: its own views, its own thin grey lines, its own cards.
  const C = G.curated || null;
  const HOME = { concept: "concepts", quantity: "conventions", convention: "conventions", adapter: "conventions" };
  const WORD = { concept: "shared idea", quantity: "quantity", convention: "way of writing", adapter: "adapter" };
  const CURATED_COLOUR = { concept: "#d5dbe8", quantity: "#e9d8a6", convention: "#8f9bb3", adapter: "#1b1e25" };
  const TIES = {
    member: "belongs to (not a checked connection)",
    does: "hand-written, not a checked connection: this function works this out",
    uses: "hand-written, not a checked connection: this function needs this as its input",
    way: "hand-written: one way of writing this quantity down",
    gives: "hand-written, not a checked connection: the function's answer is written this way",
    takes: "hand-written, not a checked connection: the function expects its input written this way",
    adapt: "hand-written: a conversion between two ways of writing the same thing",
  };
  const ADAPTER_STATE = {
    agrees: "agreed when tried on the real functions", part: "works only in part", close: "close but never exact",
    notrun: "not run here", catalogue: "done by a function already in the catalogue", none: "not tried",
  };
  if (C) for (const list of [C.concepts, C.quantities, C.conventions, C.adapters]) for (const item of list) nodeById.set(item.id, item);
  const described = (id) => (C && C.functions[id]) || null;
  const curatedView = () => state.view === "concepts" || state.view === "conventions";
  const short = (repo) => repo.split("/").pop();

  function adapterState(adapter) {
    const verdicts = adapter.tried_on.map((record) => C.checks[record].verdict);
    if (!verdicts.length) return adapter.done_by.length ? "catalogue" : "none";
    if (verdicts.includes("agrees in part")) return "part";
    if (verdicts.includes("close, not exact")) return "close";
    if (verdicts.every((v) => v === "not run")) return "notrun";
    return "agrees";
  }

  const defaults = () => ({ view: "repos", shelves: false, kinds: new Set(Object.keys(KINDS)), run: true, read: true, cross: false, shelf: "", focus: null, only: null, table: false });
  let state = defaults();
  let selected = null;            // { type: "node" | "records", id, records }
  let query = "";
  const positionsByView = {};     // each view keeps its own layout
  const positions = () => (positionsByView[state.view] = positionsByView[state.view] || new Map());
  const pinned = new Set();
  let kept = loadKept();
  let cy = null;
  let lastBuilt = null;

  // ---- small helpers -----------------------------------------------------------------------------

  function el(tag, props, children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props || {})) {
      if (key === "text") node.textContent = value;
      else if (key === "class") node.className = value;
      else if (key === "on") for (const [name, fn] of Object.entries(value)) node.addEventListener(name, fn);
      else node.setAttribute(key, value);
    }
    for (const child of children || []) if (child) node.append(child);
    return node;
  }

  function link(text, url) {
    // Only addresses on GitHub, or files inside this repository, become links.
    if (!/^https:\/\/github\.com\/[\w.\-/%#]+$/.test(url) && !/^\.\.\/blender\/berries\/[\w.$-]+$/.test(url)) return el("span", { text });
    return el("a", { text, href: url, target: "_blank", rel: "noopener noreferrer" });
  }

  function shelfColour(shelf) {
    const turn = (Math.max(0, shelfNames.indexOf(shelf)) * 137.508) % 360;
    const f = (n) => {
      const k = (n + turn / 30) % 12, a = 0.5 * Math.min(0.64, 0.36);
      return Math.round(255 * (0.64 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0");
    };
    return "#" + f(0) + f(8) + f(4);
  }

  function hash(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    return (h >>> 0) / 4294967296;
  }

  // ---- which records pass the filters ----------------------------------------------------------------

  function passes(record) {
    if (state.only && !state.only.has(record.id)) return false;
    if (!state.kinds.has(record.kind)) return false;
    if (record.evidence.status === "run" ? !state.run : !state.read) return false;
    if (state.cross && !record.cross_shelf) return false;
    if (state.shelf && record.record["Shelf A"] !== state.shelf && record.record["Shelf B"] !== state.shelf) return false;
    return true;
  }

  function buildElements() {
    const records = G.edges.filter(passes);
    const nodes = new Map();
    const edges = [];
    const curated = curatedView() && C;
    const addNode = (id) => {
      if (nodes.has(id)) return;
      const n = nodeById.get(id);
      const data = { id, label: n.label, type: n.type, full: n.repository || n.label,
        colour: CURATED_COLOUR[n.type] || (n.type === "shelf" ? "#3a4050" : shelfColour(n.shelf)) };
      if (n.type === "function" && curated) data.label = n.label + " · " + short(n.repository);
      if (n.type === "adapter") data.state = adapterState(n);
      nodes.set(id, { data });
    };
    const tie = (id, source, target, css) => edges.push({ data: { id, source, target, css, width: 1.2 } });
    let shown = records;
    if (curated) {
      if (state.view === "concepts") {
        for (const k of C.concepts) {
          addNode(k.id);
          for (const f of k.functions) { addNode(f.id); tie("idea:" + k.id + ">" + f.id, k.id, f.id, f.role); }
        }
      } else {
        for (const q of C.quantities) addNode(q.id);
        for (const c of C.conventions) {
          addNode(c.id);
          tie("way:" + c.id, c.quantity, c.id, "way");
          for (const f of c.given_by) { addNode(f); tie("gives:" + f + ">" + c.id, f, c.id, "gives"); }
          for (const f of c.taken_by) { addNode(f); tie("takes:" + c.id + ">" + f, c.id, f, "takes"); }
        }
        for (const a of C.adapters) {
          addNode(a.id);
          tie("from:" + a.id, a.from, a.id, "adapt");
          tie("to:" + a.id, a.id, a.to, "adapt");
        }
      }
      // Only the sheet's records between functions that are in the vocabulary are drawn here.
      shown = records.filter((r) => nodes.has(r.source) && nodes.has(r.target));
      for (const r of shown) edges.push({ data: { id: r.id, source: r.source, target: r.target, kind: r.kind, records: [r.id], width: 2.5, css: KINDS[r.kind].css } });
    } else if (state.view === "repos") {
      const lines = new Map();
      for (const r of records) {
        let a = r.repository_a, b = r.repository_b;
        if (r.direction === "none" && b < a) [a, b] = [b, a];
        const key = "R:" + a + "|" + b + "|" + r.kind;
        if (!lines.has(key)) lines.set(key, { id: key, source: "repo:" + a, target: "repo:" + b, kind: r.kind, records: [] });
        lines.get(key).records.push(r.id);
      }
      for (const line of lines.values()) {
        addNode(line.source);
        addNode(line.target);
        edges.push({ data: { ...line, width: 2 + 1.5 * Math.min(4, line.records.length - 1), css: KINDS[line.kind].css } });
      }
    } else {
      for (const r of records) {
        for (const id of [r.source, r.target]) {
          addNode(id);
          const repo = "repo:" + nodeById.get(id).repository;
          addNode(repo);
          const tie = "in:" + id;
          if (!edges.some((e) => e.data.id === tie)) edges.push({ data: { id: tie, source: id, target: repo, css: "member" } });
        }
        edges.push({ data: { id: r.id, source: r.source, target: r.target, kind: r.kind, records: [r.id], width: 2.5, css: KINDS[r.kind].css } });
      }
    }
    if (state.shelves && !curated) {
      for (const [id, n] of [...nodes]) {
        if (n.data.type !== "repository") continue;
        const shelf = "shelf:" + nodeById.get(id).shelf;
        addNode(shelf);
        edges.push({ data: { id: "on:" + id, source: id, target: shelf, css: "member" } });
      }
    }
    if (state.focus && nodes.has(state.focus.id)) {
      const near = new Set([state.focus.id]);
      for (let step = 0; step < state.focus.hops; step++) {
        for (const e of edges) {
          if (near.has(e.data.source) !== near.has(e.data.target)) e.data.reach = true;
        }
        for (const e of edges) if (e.data.reach) { near.add(e.data.source); near.add(e.data.target); e.data.reach = false; }
      }
      for (const id of [...nodes.keys()]) if (!near.has(id)) nodes.delete(id);
    }
    const kept_edges = edges.filter((e) => nodes.has(e.data.source) && nodes.has(e.data.target));
    return { nodes: [...nodes.values()], edges: kept_edges, records: shown };
  }

  // ---- the web itself ---------------------------------------------------------------------------------

  const STYLE = [
    { selector: "node", style: {
      "background-color": "data(colour)", label: "data(label)", color: "#dfe2ea", "font-size": 11, "min-zoomed-font-size": 8,
      "text-outline-color": "#14161b", "text-outline-width": 2, "text-valign": "bottom", "text-margin-y": 3, width: 22, height: 22,
      "border-width": 1, "border-color": "#14161b" } },
    { selector: 'node[type = "function"]', style: { shape: "round-rectangle", width: 14, height: 14, "font-size": 10, "font-family": "ui-monospace, Consolas, monospace" } },
    { selector: 'node[type = "shelf"]', style: { shape: "hexagon", width: 30, height: 30, color: "#9aa1ad", "font-size": 12, "border-color": "#9aa1ad" } },
    // The hand-written vocabulary: its own shapes, so it is never taken for a repository or a function.
    { selector: 'node[type = "concept"]', style: { shape: "round-octagon", width: 34, height: 34, color: "#ffffff", "font-size": 17, "font-weight": "bold", "min-zoomed-font-size": 4,
      "text-wrap": "wrap", "text-max-width": 230, "text-valign": "center", "text-outline-width": 3 } },
    { selector: 'node[type = "quantity"]', style: { shape: "diamond", width: 38, height: 38, color: "#ffffff", "font-size": 19, "font-weight": "bold", "min-zoomed-font-size": 4,
      "text-wrap": "wrap", "text-max-width": 200, "text-valign": "center", "text-outline-width": 3 } },
    { selector: 'node[type = "convention"]', style: { shape: "barrel", width: 28, height: 18, color: "#dfe2ea", "font-size": 11, "min-zoomed-font-size": 6, "text-wrap": "wrap", "text-max-width": 150 } },
    { selector: 'node[type = "adapter"]', style: { shape: "round-triangle", width: 20, height: 20, color: "#b9c0cf", "font-size": 10, "min-zoomed-font-size": 6, "border-width": 3, "border-color": "#9aa1ad",
      "text-wrap": "wrap", "text-max-width": 130 } },
    { selector: 'node[state = "agrees"]', style: { "border-color": "#5fd38d" } },
    { selector: 'node[state = "catalogue"]', style: { "border-color": "#6aa9ff" } },
    { selector: 'node[state = "part"], node[state = "close"]', style: { "border-color": "#f2b84b", "border-style": "dashed" } },
    { selector: 'node[state = "notrun"], node[state = "none"]', style: { "border-color": "#9aa1ad", "border-style": "dotted" } },
    { selector: "node.pinned", style: { "border-width": 3, "border-color": "#ffd166" } },
    { selector: "node.match", style: { "border-width": 4, "border-color": "#ffffff" } },
    { selector: "edge", style: { width: "data(width)", "curve-style": "bezier", "line-color": "#555c66", opacity: 0.85, "arrow-scale": 1.1 } },
    { selector: 'edge[css = "member"]', style: { width: 1, "line-style": "dotted", "line-color": "#555c66", opacity: 0.55 } },
    { selector: 'edge[css = "does"]', style: { width: 1.2, "line-color": "#8a93a3", opacity: 0.6 } },
    { selector: 'edge[css = "uses"]', style: { width: 1.2, "line-color": "#8a93a3", "line-style": "dashed", opacity: 0.6 } },
    { selector: 'edge[css = "way"]', style: { width: 1, "line-color": "#6c7484", "line-style": "dotted", opacity: 0.7 } },
    { selector: 'edge[css = "gives"], edge[css = "takes"]', style: { width: 1.3, "line-color": "#8a93a3", "target-arrow-shape": "vee", "target-arrow-color": "#8a93a3", opacity: 0.7 } },
    { selector: 'edge[css = "adapt"]', style: { width: 1.6, "line-color": "#d5dbe8", "line-style": "dashed", "target-arrow-shape": "triangle", "target-arrow-color": "#d5dbe8", opacity: 0.8 } },
    { selector: 'edge[css = "feeds"]', style: { "line-color": "#5fd38d", "target-arrow-color": "#5fd38d", "target-arrow-shape": "triangle" } },
    { selector: 'edge[css = "same"]', style: { "line-color": "#6aa9ff" } },
    { selector: 'edge[css = "convention"]', style: { "line-color": "#f2b84b", "line-style": "dashed" } },
    { selector: 'edge[css = "inverse"]', style: { "line-color": "#b58cf2", "target-arrow-color": "#b58cf2", "source-arrow-color": "#b58cf2",
      "target-arrow-shape": "triangle", "source-arrow-shape": "triangle" } },
    { selector: 'edge[css = "word"]', style: { "line-color": "#ff6b6b", "line-style": "dotted" } },
    { selector: ".faded", style: { opacity: 0.16, "text-opacity": 0 } },
    { selector: ":selected", style: { "border-width": 4, "border-color": "#ffd166", "overlay-color": "#ffd166", "overlay-opacity": 0.18, "overlay-padding": 4 } },
  ];

  function startPosition(id) {
    if (positions().has(id)) return { ...positions().get(id) };
    const n = nodeById.get(id);
    if (HOME[n.type]) {
      const turn = hash(id) * 2 * Math.PI, out = 120 + 320 * hash(id + "r");
      return { x: Math.cos(turn) * out, y: Math.sin(turn) * out };
    }
    const shelf = n.type === "shelf" ? n.label : n.shelf;
    const angle = (Math.max(0, shelfNames.indexOf(shelf)) / shelfNames.length) * 2 * Math.PI;
    const reach = n.type === "shelf" ? 260 : 420 + 220 * hash(id);
    return { x: Math.cos(angle + (hash(id + "a") - 0.5) * 0.5) * reach, y: Math.sin(angle + (hash(id + "b") - 0.5) * 0.5) * reach };
  }

  // The vocabulary views are laid out by rule, not by a force simulation: one cluster per shared idea,
  // or one per quantity with its ways of writing it on a ring, the functions outside and the adapters between.
  function vocabularyLayout() {
    const at = new Map();
    const ring = (cx, cy0, r, angle) => ({ x: cx + r * Math.cos(angle), y: cy0 + r * Math.sin(angle) });
    // As many columns as make the whole grid roughly the shape of the drawing area.
    const shape = ($("cy").clientWidth || 900) / ($("cy").clientHeight || 700);
    const across = (count, wide, tall) => Math.max(2, Math.min(count, Math.round(Math.sqrt(count * shape * (tall / wide)))));
    if (state.view === "concepts") {
      const wide = 370, tall = 340, columns = across(C.concepts.length, wide, tall);
      C.concepts.forEach((k, i) => {
        const cx = (i % columns) * wide, cy0 = Math.floor(i / columns) * tall;
        at.set(k.id, { x: cx, y: cy0 });
        k.functions.forEach((f, j) => at.set(f.id, ring(cx, cy0, 115, -Math.PI / 2 + (2 * Math.PI * j) / k.functions.length)));
      });
      return at;
    }
    const quantityOf = (convention) => nodeById.get(convention).quantity;
    const homeOf = (f) => { const d = described(f); return quantityOf(d.gives || d.takes[0]); };
    const wide = 820, tall = 760, columns = across(C.quantities.length, wide, tall);
    C.quantities.forEach((q, i) => {
      const cx = (i % columns) * wide, cy0 = Math.floor(i / columns) * tall;
      const count = q.conventions.length, inner = 70 + 25 * count;
      at.set(q.id, { x: cx, y: cy0 });
      const angle = new Map(q.conventions.map((id, j) => [id, -Math.PI / 2 + (2 * Math.PI * j) / count]));
      for (const id of q.conventions) at.set(id, ring(cx, cy0, inner, angle.get(id)));
      const groups = new Map();           // functions that live here, grouped by which of these conventions they touch
      for (const id of q.conventions) {
        const c = nodeById.get(id);
        for (const f of [...c.given_by, ...c.taken_by]) {
          if (homeOf(f) !== q.id) continue;
          const touched = q.conventions.filter((x) => nodeById.get(x).given_by.includes(f) || nodeById.get(x).taken_by.includes(f)).join("|");
          if (!groups.has(touched)) groups.set(touched, new Set());
          groups.get(touched).add(f);
        }
      }
      for (const [touched, members] of groups) {
        const ids = touched.split("|");
        const middle = Math.atan2(ids.reduce((s, id) => s + Math.sin(angle.get(id)), 0), ids.reduce((s, id) => s + Math.cos(angle.get(id)), 0));
        const fan = Math.min(Math.PI / count, 0.8) * 0.85;
        [...members].forEach((f, j, all) => at.set(f, ring(cx, cy0, inner + (ids.length > 1 ? 70 : 115) + (j % 2) * 34,
          middle + (all.length === 1 ? 0 : (j / (all.length - 1) - 0.5) * 2 * fan))));
      }
      const between = new Map();
      for (const a of C.adapters.filter((x) => x.quantity === q.id)) {
        const key = [a.from, a.to].sort().join("|"), nth = between.get(key) || 0;
        between.set(key, nth + 1);
        // Half way between the two ways of writing, nudged clear of the quantity's name in the middle
        // and of a second adapter between the same pair.
        const p = at.get(a.from), r = at.get(a.to), dx = r.x - p.x, dy = r.y - p.y, length = Math.hypot(dx, dy) || 1;
        const mx = (p.x + r.x) / 2, my = (p.y + r.y) / 2, out = Math.hypot(mx - cx, my - cy0);
        const side = (nth % 2 ? -1 : 1) * (out < 20 ? 85 : 30) * (1 + Math.floor(nth / 2));
        const push = out < 20 ? 0 : 38;
        at.set(a.id, { x: mx + ((mx - cx) / (out || 1)) * push - (dy / length) * (out < 20 || nth ? side : 0),
          y: my + ((my - cy0) / (out || 1)) * push + (dx / length) * (out < 20 || nth ? side : 0) });
      }
    });
    return at;
  }

  function draw(relayout) {
    const built = buildElements();
    lastBuilt = built;
    const byRule = curatedView() && C ? vocabularyLayout() : null;
    const fresh = byRule ? 0 : built.nodes.filter((n) => !positions().has(n.data.id)).length;
    for (const n of built.nodes) n.position = byRule && !positions().has(n.data.id) && byRule.has(n.data.id) ? byRule.get(n.data.id) : startPosition(n.data.id);
    if (!cy) {
      cy = cytoscape({ container: $("cy"), elements: [], style: STYLE, minZoom: 0.08, maxZoom: 4 });
      window.fRoundCy = cy;      // for looking at the page from the browser's console
      cy.on("tap", "node", (event) => choose({ type: "node", id: event.target.id() }));
      cy.on("tap", "edge", (event) => {
        const records = event.target.data("records");
        if (records) choose({ type: "records", id: event.target.id(), records });
      });
      cy.on("tap", (event) => { if (event.target === cy) choose(null); });
      cy.on("dragfree", "node", (event) => { pinned.add(event.target.id()); event.target.addClass("pinned"); remember(); });
      cy.on("dbltap", "node", (event) => { pinned.delete(event.target.id()); event.target.removeClass("pinned"); });
      cy.on("mouseover", "node, edge", (event) => { $("status").textContent = describe(event.target); });
      cy.on("mouseout", "node, edge", () => status(lastBuilt));
    }
    cy.elements().remove();
    cy.add(built.nodes);
    cy.add(built.edges);
    cy.nodes().forEach((n) => { if (pinned.has(n.id())) n.addClass("pinned"); });
    if (byRule) {
      cy.fit(undefined, 40);
      remember();
    } else if (relayout || fresh > 0) {
      cy.nodes(".pinned").lock();
      const layout = cy.layout({ name: "cose", animate: "end", animationDuration: 500, randomize: false, fit: true, padding: 40,
        nodeRepulsion: () => 16000, idealEdgeLength: (edge) => (edge.data("css") === "member" ? 55 : edge.data("records") ? 120 : 75), gravity: 0.3, numIter: 2000,
        nodeOverlap: 20, componentSpacing: 70, nodeDimensionsIncludeLabels: true });
      layout.one("layoutstop", () => { cy.nodes().unlock(); remember(); mark(); });
      layout.run();
    } else {
      cy.fit(undefined, 40);
    }
    mark();
    status(built);
    renderTable(built.records);
  }

  function remember() {
    const held = positions();
    cy.nodes().forEach((n) => held.set(n.id(), { ...n.position() }));
  }

  function describe(target) {
    if (target.isNode()) {
      const n = nodeById.get(target.id());
      if (n.type === "repository") return n.repository + " · " + n.shelf + " · " + n.connections.length + " connections";
      if (n.type === "function") return n.label + " in " + n.repository + " · " + n.file;
      if (n.type === "concept") return "Shared idea (hand-written): " + n.label + " · " + n.functions.length + " functions";
      if (n.type === "quantity") return "Quantity (hand-written): " + n.label + " · written down " + n.conventions.length + " ways";
      if (n.type === "convention") return "One way of writing “" + nodeById.get(n.quantity).label + "”: " + n.label;
      if (n.type === "adapter") return "Adapter (hand-written): " + n.label + " · " + ADAPTER_STATE[adapterState(n)];
      return "Shelf: " + n.label + " · " + n.repositories.length + " repositories here";
    }
    const records = target.data("records");
    if (!records) return TIES[target.data("css")] || TIES.member;
    return target.data("kind") + " · " + records.join(", ");
  }

  function status(built) {
    const lines = built.edges.filter((e) => e.data.records).length;
    const about = state.view === "concepts" ? " Octagons are hand-written shared ideas; thin grey lines are not checked connections."
      : state.view === "conventions" ? " Diamonds are quantities, barrels the ways of writing them, triangles the adapters between: all hand-written."
      : "";
    $("status").textContent = built.records.length + " of " + G.edges.length + " checked connections shown, as " + lines + " lines between " + built.nodes.length + " dots."
      + about + (state.only ? " Showing one starting point only." : "") + " Drag a dot to pin it; double-click to let it go.";
  }

  // Dim everything that is not the selection, its neighbours, or a search match.
  function mark() {
    if (!cy) return;
    cy.elements().removeClass("faded match");
    cy.elements().unselect();
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    let lit = null;
    if (selected) {
      const chosen = selected.type === "node" ? cy.getElementById(selected.id)
        : cy.edges().filter((e) => (e.data("records") || []).some((id) => selected.records.includes(id)));
      if (chosen.nonempty()) {
        chosen.select();
        lit = chosen.union(chosen.connectedNodes ? chosen.connectedNodes() : cy.collection()).union(chosen.closedNeighborhood ? chosen.closedNeighborhood() : cy.collection());
      }
    } else if (words.length) {
      const hits = cy.nodes().filter((n) => matches(nodeText(nodeById.get(n.id())), words));
      const lines = cy.edges().filter((e) => (e.data("records") || []).some((id) => matches(recordText(recordById.get(id)), words)));
      hits.addClass("match");
      lit = hits.union(lines).union(lines.connectedNodes());
    }
    if (lit) cy.elements().not(lit).addClass("faded");
  }

  // ---- choosing things -------------------------------------------------------------------------------

  function choose(what, centre) {
    selected = what;
    if (what && what.type === "node") {
      // If the thing asked for is not in the current view, go to the view it lives in.
      const type = nodeById.get(what.id).type;
      const present = lastBuilt && lastBuilt.nodes.some((n) => n.data.id === what.id);
      const home = HOME[type] || (state.view === "repos" && type !== "function" ? "repos" : "functions");
      if (!present && home !== state.view) {
        state.view = home;
        state.focus = null;
        if (HOME[type]) state.only = null;
        syncControls();
        draw(true);
      }
    }
    if (what && cy && centre) {
      const target = what.type === "node" ? cy.getElementById(what.id)
        : cy.edges().filter((e) => (e.data("records") || []).some((id) => what.records.includes(id)));
      if (target.nonempty()) cy.animate({ center: { eles: target }, zoom: Math.max(cy.zoom(), 0.9) }, { duration: 300 });
    }
    mark();
    inspect();
    document.querySelectorAll("#table tbody tr").forEach((row) => row.classList.toggle("current", !!what && what.type === "records" && what.records.includes(row.dataset.id)));
    const name = what ? (what.type === "node" ? what.id : what.records[0]) : "";
    try { history.replaceState(null, "", name ? "#" + encodeURIComponent(name) : location.pathname + location.search); } catch (problem) { /* some browsers refuse this for a page opened from disk */ }
    $("focus-note").textContent = what && what.type === "node" ? "Around " + nodeById.get(what.id).label + "." : "Pick a dot first, then choose how far to look.";
  }

  function chooseRecord(id, centre) {
    if (!passes(recordById.get(id))) {            // a record hidden by the filters is shown anyway when asked for by name
      state = { ...defaults(), view: state.view, shelves: state.shelves, table: state.table };
      syncControls();
      draw(true);
    }
    if (lastBuilt && !lastBuilt.records.some((r) => r.id === id)) {   // not in the vocabulary views: show it among the functions
      state.view = "functions";
      state.focus = null;
      syncControls();
      draw(true);
    }
    choose({ type: "records", id, records: [id] }, centre);
  }

  // ---- the details panel -------------------------------------------------------------------------------

  function chip(kind) {
    return el("span", { class: "chip kind-" + KINDS[kind].css, text: KINDS[kind].sign + " " + kind });
  }

  function endBox(record, side) {
    const fn = nodeById.get(side === "A" ? record.source : record.target);
    return el("div", { class: "end" }, [
      el("button", { type: "button", text: fn.label, title: "Show this function", on: { click: () => choose({ type: "node", id: fn.id }, true) } }),
      el("div", { class: "small" }, [el("button", { type: "button", class: "muted", text: fn.repository, title: "Show this repository",
        on: { click: () => choose({ type: "node", id: "repo:" + fn.repository }, true) } })]),
      el("div", { class: "muted small", text: record.record["Shelf " + side] }),
    ]);
  }

  function sourceLine(record, side) {
    const fn = nodeById.get(side === "A" ? record.source : record.target);
    const where = fn.file + (fn.line ? ", line " + fn.line : fn.notebook ? " (notebook)" : "");
    return el("div", {}, [
      el("span", { class: "muted", text: side + ": " }), link(where, fn.source_url),
      fn.berry ? el("span", { class: "muted", text: " · " }) : null,
      fn.berry ? link("copy kept here", "../" + fn.berry) : null,
    ]);
  }

  function card(record) {
    const r = record.record;
    const arrow = record.direction === "A_to_B" ? "→" : record.direction === "A_then_B" ? "⇄" : "·";
    const row = (title, text) => (text ? [el("dt", { text: title }), el("dd", { text })] : []);
    const isKept = kept.items.some((k) => k.id === record.id);
    return el("div", { class: "card" }, [
      el("h4", {}, [el("span", { text: record.id }), chip(record.kind)]),
      el("div", { class: "muted small", text: KINDS[record.kind].plain + "." + (record.cross_shelf ? " Crosses shelves." : "") + (record.cross_language ? " Crosses programming languages." : "") }),
      el("div", { class: "ends" }, [endBox(record, "A"), el("div", { class: "arrow kind-" + KINDS[record.kind].css, text: arrow }), endBox(record, "B")]),
      el("dl", {}, [
        ...row("What they share", r["What they share"]),
        ...row("Plug together as-is? (" + PLUG[record.plug] + ")", r["Plug together as-is?"]),
        ...row("What was checked", r["What was checked"]),
        ...row("Why it matters", r["Why it matters"]),
        ...row("Found by", r["Found by"]),
        ...row("Checked", r["Checked"] + (record.evidence.status === "read" ? "  (read, not run: weaker evidence)" : "")),
        ...row("Your notes (from the sheet)", r["Your notes"]),
        el("dt", { text: "Where the code is" }), el("dd", {}, [sourceLine(record, "A"), sourceLine(record, "B")]),
        el("dt", { text: "Can a chain follow this link?" }),
        el("dd", { text: record.data_flow ? (record.kind === "Inverse pair" ? "As a round trip, within what was tested." : "Yes, in the case that was tested.")
          : "No. It says how two things relate; it is not output going into input." }),
      ]),
      checkCard(record.id),
      el("button", { type: "button", class: "keep", text: isKept ? "Stop keeping" : "Keep for later",
        on: { click: () => { toggleKept(record.id); inspect(); } } }),
    ]);
  }

  // ---- cards for the hand-written vocabulary ---------------------------------------------------------

  const pick = (id, text) => el("button", { type: "button", text: text || nodeById.get(id).label, on: { click: () => choose({ type: "node", id }, true) } });
  const functionList = (ids) => el("ul", { class: "results" }, ids.map((id) => {
    const n = nodeById.get(id);
    return el("li", {}, [el("button", { type: "button", on: { click: () => choose({ type: "node", id }, true) } },
      [el("code", { text: n.label }), el("span", { class: "muted small", text: "  " + n.repository + " · " + n.shelf })])]);
  }));
  const pickList = (ids, extra) => el("ul", { class: "results" }, ids.map((id) => el("li", {}, [el("button", { type: "button",
    on: { click: () => choose({ type: "node", id }, true) } }, [el("span", { text: nodeById.get(id).label }), el("span", { class: "muted small", text: extra ? "  " + extra(nodeById.get(id)) : "" })])])));
  const byHand = () => el("p", { class: "muted small", text: "Hand-written by " + C.written_by + " on " + C.written
    + ", from the sheet and from reading the functions' code. Not part of the checked sheet, and not reviewed by the repository's owner." });

  function checkCard(record) {
    const check = C && C.checks[record];
    if (!check) return null;
    const ran = check.verdict !== "not run";
    const row = (title, text) => (text ? [el("dt", { text: title }), el("dd", { text })] : []);
    return el("div", { class: "card proposed" }, [
      el("h4", {}, [el("span", { text: "Adapter tried on " + record }), el("span", { class: "chip verdict-" + check.verdict.replace(/[^a-z]+/g, "-"), text: check.verdict })]),
      el("div", { class: "muted small", text: "Not on the sheet. A hand-written conversion, tried on the two real functions by graph/check_adapters.py." }),
      el("div", { class: "row adapters" }, check.adapters.map((id) => pick(id))),
      el("dl", {}, [
        ...row("What was fed in", check.fed),
        ...row("Fed straight across", check.without),
        ...row("With the adapter", check.with),
        ...(ran ? row("How closely they agree", check.closeness + " (" + check.measure + "), over " + check.cases + (check.cases === 1 ? " case" : " cases")) : []),
        ...row(ran ? "Note" : "Why not", check.note),
      ]),
    ]);
  }

  function functionVocabulary(id) {
    const d = described(id);
    if (!d) return [];
    const line = (lead, ids) => el("p", {}, [el("span", { class: "muted", text: lead }), ...ids.map((x) => pick(x))]);
    return [
      el("h3", { text: "In the hand-written vocabulary" }),
      d.concept ? line(d.role === "uses" ? "Needs, as its input: " : "Works out: ", [d.concept]) : null,
      d.takes.length ? line("Expects its input written as: ", d.takes) : null,
      d.gives ? line("Gives its answer written as: ", [d.gives]) : null,
      d.note ? el("p", { text: d.note }) : null,
      byHand(),
    ];
  }

  function inspectCurated(n, box) {
    if (n.type === "concept") {
      const ids = (role) => n.functions.filter((f) => f.role === role).map((f) => f.id);
      const shelves = new Set(n.functions.map((f) => nodeById.get(f.id).shelf));
      const repos = new Set(n.functions.map((f) => nodeById.get(f.id).repository));
      box.append(
        el("h2", { text: n.label }),
        el("p", { class: "muted", text: "A shared idea · " + n.functions.length + " functions from " + repos.size + " repositories on " + shelves.size + (shelves.size === 1 ? " shelf" : " shelves") }),
        el("p", { text: n.about }),
        byHand(),
        n.quantities.length ? el("h3", { text: "Deals in" }) : null,
        n.quantities.length ? pickList(n.quantities, (q) => "written down " + q.conventions.length + " ways") : null,
        el("h3", { text: "Functions that work it out" }), functionList(ids("does")),
        ids("uses").length ? el("h3", { text: "Functions that need it as input" }) : null,
        ids("uses").length ? functionList(ids("uses")) : null,
        el("h3", { text: n.records.length + (n.records.length === 1 ? " checked connection" : " checked connections") + " among these functions" }),
      );
      for (const id of n.records) box.append(card(recordById.get(id)));
    } else if (n.type === "quantity") {
      box.append(
        el("h2", { text: n.label }),
        el("p", { class: "muted", text: "A quantity" + (n.dimension ? " · " + n.dimension : "") }),
        el("p", { text: n.about }),
        byHand(),
        el("h3", { text: "Written down " + n.conventions.length + (n.conventions.length === 1 ? " way" : " ways") }),
        pickList(n.conventions, (c) => (c.given_by.length + c.taken_by.length) + (c.given_by.length + c.taken_by.length === 1 ? " function" : " functions")),
      );
    } else if (n.type === "convention") {
      box.append(
        el("h2", { text: n.label }),
        el("p", {}, [el("span", { class: "muted", text: "One way of writing: " }), pick(n.quantity)]),
        el("p", { text: n.about }),
        byHand(),
        n.given_by.length ? el("h3", { text: "Functions whose answer comes out this way" }) : null,
        n.given_by.length ? functionList(n.given_by) : null,
        n.taken_by.length ? el("h3", { text: "Functions that expect their input this way" }) : null,
        n.taken_by.length ? functionList(n.taken_by) : null,
        n.adapters_from_here.length ? el("h3", { text: "Conversions from here" }) : null,
        n.adapters_from_here.length ? pickList(n.adapters_from_here, (a) => "to: " + nodeById.get(a.to).label) : null,
        n.adapters_to_here.length ? el("h3", { text: "Conversions to here" }) : null,
        n.adapters_to_here.length ? pickList(n.adapters_to_here, (a) => "from: " + nodeById.get(a.from).label) : null,
      );
    } else {
      const state = adapterState(n);
      box.append(
        el("h2", { text: n.label }),
        el("p", {}, [el("span", { class: "chip state-" + state, text: ADAPTER_STATE[state] })]),
        el("p", { class: "muted", text: "An adapter · " + n.nature_plain + " · for: " + nodeById.get(n.quantity).label }),
        el("div", { class: "ends plain" }, [el("div", { class: "end" }, [pick(n.from)]), el("div", { class: "arrow", text: "→" }), el("div", { class: "end" }, [pick(n.to)])]),
        el("h3", { text: "The rule" }),
        el("p", { text: n.rule }),
        n.about ? el("p", { text: n.about }) : null,
        byHand(),
        n.done_by.length ? el("h3", { text: "Already done by, in the catalogue" }) : null,
        n.done_by.length ? functionList(n.done_by) : null,
        n.sheet_records.length ? el("p", { class: "row" }, [el("span", { class: "muted", text: "The sheet's own records of these: " }),
          ...n.sheet_records.map((id) => el("button", { type: "button", text: id, on: { click: () => chooseRecord(id, true) } }))]) : null,
        n.tried_on.length ? el("h3", { text: "Tried on " + n.tried_on.length + (n.tried_on.length === 1 ? " record" : " records") }) : null,
      );
      for (const record of n.tried_on) {
        box.append(checkCard(record), el("p", {}, [el("button", { type: "button", text: "Open record " + record + ": " + recordById.get(record).record["What they share"],
          on: { click: () => chooseRecord(record, true) } })]));
      }
    }
  }

  function setView(view) {
    state.view = view;
    state.focus = null;
    if (curatedView()) state.only = null;
    selected = null;
    syncControls();
    draw(true);
    inspect();
  }

  function inspect() {
    const panel = $("inspector");
    panel.replaceChildren();
    const box = { append: (...items) => panel.append(...items.filter(Boolean)) };   // parts that do not apply are left out
    if (!selected) {
      const n = C && C.counts_not_counted_as_checked_records;
      box.append(
        el("h2", { text: "Pick anything" }),
        el("p", { class: "muted", text: "Each line is a connection someone actually checked. Click a dot or a line to see what was tested, what came out and why it matters." }),
        C ? el("div", { class: "card proposed" }, [
          el("h4", {}, [el("span", { text: "Shared ideas, units and adapters" })]),
          el("div", { class: "muted small", text: "A second layer, written by hand and kept apart from the sheet: " + n.concepts + " shared ideas, " + n.quantities
            + " quantities written down " + n.conventions + " ways, and " + n.adapters + " conversions between those ways. Of " + n.adapter_checks
            + " trials of a conversion on the real functions, " + n.by_verdict.agrees + " agreed outright." }),
          el("div", { class: "row" }, [
            el("button", { type: "button", class: "keep", text: "Show shared ideas", on: { click: () => setView("concepts") } }),
            el("button", { type: "button", class: "keep", text: "Show units and conventions", on: { click: () => setView("conventions") } }),
          ]),
        ]) : null,
        el("h3", { text: "Starting points" }),
        ...SEEDS.map((seed) => el("div", { class: "card" }, [
          el("h4", {}, [el("span", { text: seed.title })]),
          el("div", { class: "muted small", text: seed.note }),
          el("button", { type: "button", class: "keep", text: "Show these " + seed.records.length + (seed.records.length === 1 ? " record" : " records"),
            on: { click: () => showOnly(seed) } }),
        ])),
        el("h3", { text: "Reading the lines" }),
        ...Object.entries(KINDS).map(([kind, k]) => el("p", { class: "small" }, [chip(kind), el("span", { class: "muted", text: "  " + k.plain + "." })])),
        el("p", { class: "muted small", text: "Thin grey lines only say what belongs to what, or come from the hand-written layer. They are not checked connections and are never counted as one." }),
      );
      return;
    }
    if (selected.type === "records") {
      const records = selected.records.map((id) => recordById.get(id));
      box.append(el("h2", { text: records.length === 1 ? "Connection " + records[0].id : records.length + " connections on this line" }));
      for (const record of records) box.append(card(record));
      return;
    }
    const n = nodeById.get(selected.id);
    if (HOME[n.type]) { inspectCurated(n, box); return; }
    if (n.type === "repository") {
      box.append(
        el("h2", { text: n.repository }),
        el("p", {}, [link("Open on GitHub", n.url)]),
        el("p", { class: "muted", text: n.shelf + " · " + [n.language, n.licence && "licence: " + n.licence, n.stars && n.stars + " stars"].filter(Boolean).join(" · ") }),
        el("p", { text: n.description || n.purpose || "" }),
        el("h3", { text: "Functions on the sheet" }),
        el("ul", { class: "results" }, n.functions.map((id) => el("li", {}, [el("button", { type: "button",
          on: { click: () => choose({ type: "node", id }, true) } }, [el("code", { text: nodeById.get(id).label }), el("span", { class: "muted small", text: "  " + nodeById.get(id).file })])]))),
      );
    } else if (n.type === "function") {
      box.append(
        el("h2", {}, [el("code", { text: n.label })]),
        el("p", {}, [el("span", { class: "muted", text: "in " }), el("button", { type: "button", text: n.repository,
          on: { click: () => choose({ type: "node", id: "repo:" + n.repository }, true) } })]),
        el("p", { class: "muted", text: n.shelf + " · " + n.language }),
        el("p", {}, [link(n.file + (n.line ? ", line " + n.line : ""), n.source_url), n.berry ? el("span", { class: "muted", text: " · " }) : null, n.berry ? link("copy kept here", "../" + n.berry) : null]),
        el("p", { class: "muted small", text: "The line number is where the function was when it was copied; the project may have moved on since." }),
        ...functionVocabulary(n.id),
      );
    } else {
      box.append(el("h2", { text: n.label }), el("p", { class: "muted", text: "A shelf of the catalogue. " + n.repositories.length + " repositories on it have checked connections." }),
        el("ul", { class: "results" }, n.repositories.map((repo) => el("li", {}, [el("button", { type: "button", text: repo,
          on: { click: () => choose({ type: "node", id: "repo:" + repo }, true) } })]))));
      return;
    }
    box.append(el("h3", { text: n.connections.length + (n.connections.length === 1 ? " checked connection" : " checked connections") }));
    for (const id of n.connections) box.append(card(recordById.get(id)));
  }

  function showOnly(seed) {
    state = { ...defaults(), view: "functions", table: state.table, only: new Set(seed.records) };
    selected = null;
    syncControls();
    draw(true);
    inspect();
    $("focus-note").textContent = "Showing “" + seed.title + "” only. Press Everything to see the rest.";
  }

  // ---- search ----------------------------------------------------------------------------------------

  const nodeText = (n) => [n.label, n.repository, n.shelf, n.file, n.description, n.about, n.rule, n.dimension].filter(Boolean).join(" ").toLowerCase();
  const recordText = (r) => Object.values(r.record).join(" ").toLowerCase();
  const matches = (text, words) => words.every((w) => text.includes(w));

  function search() {
    query = $("search").value.trim();
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const list = $("results");
    list.replaceChildren();
    if (!words.length) { mark(); return; }
    const add = (what, text, action) => list.append(el("li", {}, [el("button", { type: "button", on: { click: action } },
      [el("span", { class: "what", text: what }), el("span", { text })])]));
    let shown = 0;
    for (const type of ["repository", "function", "shelf"]) {
      for (const n of G.nodes.filter((x) => x.type === type && matches(nodeText(x), words)).slice(0, 8)) {
        add(type, type === "function" ? n.label + "  (" + n.repository + ")" : n.repository || n.label, () => {
          if (type === "shelf") { state.shelves = true; syncControls(); draw(true); }
          choose({ type: "node", id: n.id }, true);
        });
        shown++;
      }
    }
    for (const r of G.edges.filter((x) => matches(recordText(x), words)).slice(0, 12)) {
      add(r.id, r.record["What they share"], () => chooseRecord(r.id, true));
      shown++;
    }
    if (C) {
      for (const list of [C.concepts, C.quantities, C.conventions, C.adapters]) {
        for (const n of list.filter((x) => matches(nodeText(x), words)).slice(0, 5)) {
          add(WORD[n.type], n.label, () => choose({ type: "node", id: n.id }, true));
          shown++;
        }
      }
    }
    if (!shown) list.append(el("li", { class: "muted small", text: "Nothing on the sheet matches." }));
    selected = null;
    inspect();
    mark();
  }

  // ---- the list view -----------------------------------------------------------------------------------

  function renderTable(records) {
    const body = el("tbody", {}, records.map((r) => {
      const pick = () => choose({ type: "records", id: r.id, records: [r.id] });
      return el("tr", { tabindex: "0", "data-id": r.id, on: { click: pick, keydown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } } } }, [
        el("td", { text: r.id }), el("td", {}, [chip(r.kind)]),
        el("td", {}, [el("code", { text: r.record["Function A"] }), el("div", { class: "muted small", text: r.record["Repo A"] })]),
        el("td", {}, [el("code", { text: r.record["Function B"] }), el("div", { class: "muted small", text: r.record["Repo B"] })]),
        el("td", { text: r.record["What they share"] }),
      ]);
    }));
    $("table").replaceChildren(el("table", {}, [
      el("thead", {}, [el("tr", {}, ["ID", "Kind", "From", "To", "What they share"].map((t) => el("th", { text: t, scope: "col" })))]), body]));
  }

  // ---- kept for later ----------------------------------------------------------------------------------

  function loadKept() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "null");
      if (saved && Array.isArray(saved.items)) return { schema: 1, items: saved.items.filter((k) => k && typeof k.id === "string") };
    } catch (problem) { /* a blocked or broken store just means nothing is kept yet */ }
    return { schema: 1, items: [] };
  }

  function saveKept() {
    try { localStorage.setItem(STORE, JSON.stringify(kept)); } catch (problem) { $("kept-note").textContent = "This browser will not store them; save to a file before closing."; }
    renderKept();
  }

  function toggleKept(id) {
    const at = kept.items.findIndex((k) => k.id === id);
    if (at >= 0) kept.items.splice(at, 1);
    else kept.items.push({ id, added: new Date().toISOString().slice(0, 10) });
    saveKept();
  }

  function renderKept() {
    const list = $("kept");
    list.replaceChildren();
    if (!kept.items.length) list.append(el("li", { class: "muted small", text: "Nothing yet. Each connection has a Keep for later button." }));
    for (const item of kept.items) {
      const record = recordById.get(item.id);
      list.append(el("li", {}, [el("button", { type: "button", on: { click: () => record && chooseRecord(item.id, true) } },
        [el("span", { class: "what", text: item.id }), el("span", { text: record ? record.record["What they share"] : "(no longer on the sheet)" })])]));
    }
  }

  function exportKept() {
    const blob = new Blob([JSON.stringify({ ...kept, exported: new Date().toISOString(), sheet: G.sources.connections.sha256 }, null, 1)], { type: "application/json" });
    const a = el("a", { href: URL.createObjectURL(blob), download: "f-round-kept.json" });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function importKept(file) {
    file.text().then((text) => {
      const loaded = JSON.parse(text);
      if (!loaded || !Array.isArray(loaded.items)) throw new Error("not a kept-list file");
      let added = 0;
      for (const item of loaded.items) {
        if (item && typeof item.id === "string" && !kept.items.some((k) => k.id === item.id)) { kept.items.push({ id: item.id, added: String(item.added || "") }); added++; }
      }
      saveKept();
      $("kept-note").textContent = "Loaded " + added + " new; what was already kept is untouched.";
    }).catch(() => { $("kept-note").textContent = "That file could not be read as a kept list. Nothing was changed."; });
  }

  // ---- controls ----------------------------------------------------------------------------------------

  function syncControls() {
    document.querySelectorAll('input[name="view"]').forEach((r) => { r.checked = r.value === state.view; });
    $("shelves").checked = state.shelves;
    $("shelves").disabled = curatedView();
    $("cross").checked = state.cross;
    $("ev-run").checked = state.run;
    $("ev-read").checked = state.read;
    $("shelf").value = state.shelf;
    document.querySelectorAll("#kinds input").forEach((box) => { box.checked = state.kinds.has(box.value); });
    $("tab-graph").setAttribute("aria-pressed", String(!state.table));
    $("tab-table").setAttribute("aria-pressed", String(state.table));
    $("cy").hidden = state.table;
    $("table").hidden = !state.table;
  }

  function wire() {
    $("counts").textContent = G.counts.checked_records + " checked connections between " + G.counts.repositories + " repositories on " + G.counts.shelves
      + " shelves. " + G.counts.cross_shelf + " cross shelves.";
    $("n-run").textContent = "(" + G.counts.run + ")";
    $("n-read").textContent = "(" + G.counts.read + ")";
    for (const [kind, k] of Object.entries(KINDS)) {
      $("kinds").append(el("label", { title: k.plain }, [
        el("input", { type: "checkbox", value: kind, checked: "", on: { change: (e) => { e.target.checked ? state.kinds.add(kind) : state.kinds.delete(kind); draw(false); } } }),
        el("span", { class: "swatch " + k.line + " kind-" + k.css }), el("span", { text: kind + " " }), el("span", { class: "muted", text: "(" + G.counts.by_kind[kind] + ")" }),
      ]));
    }
    for (const name of shelfNames) $("shelf").append(el("option", { value: name, text: name }));
    document.querySelectorAll('input[name="view"]').forEach((r) => {
      if (!C && (r.value === "concepts" || r.value === "conventions")) r.disabled = true;
      r.addEventListener("change", () => setView(r.value));
    });
    if (C) {
      const n = C.counts_not_counted_as_checked_records;
      $("vocabulary-note").textContent = "The last two are a hand-written layer, not checked records: " + n.concepts + " ideas, " + n.conventions + " ways of writing "
        + n.quantities + " quantities, " + n.adapters + " adapters.";
    }
    $("shelves").addEventListener("change", (e) => { state.shelves = e.target.checked; draw(true); });
    $("cross").addEventListener("change", (e) => { state.cross = e.target.checked; draw(false); });
    $("ev-run").addEventListener("change", (e) => { state.run = e.target.checked; draw(false); });
    $("ev-read").addEventListener("change", (e) => { state.read = e.target.checked; draw(false); });
    $("shelf").addEventListener("change", (e) => { state.shelf = e.target.value; draw(false); });
    $("search").addEventListener("input", search);
    const hop = (hops) => () => {
      if (hops && selected && selected.type === "node") state.focus = { id: selected.id, hops };
      else { state.focus = null; state.only = null; }
      draw(true);
    };
    $("hop1").addEventListener("click", hop(1));
    $("hop2").addEventListener("click", hop(2));
    $("hopall").addEventListener("click", hop(0));
    $("fit").addEventListener("click", () => cy.fit(undefined, 40));
    $("relayout").addEventListener("click", () => { positions().clear(); draw(true); });
    $("unpin").addEventListener("click", () => { pinned.clear(); cy.nodes().removeClass("pinned"); });
    $("reset").addEventListener("click", () => {
      state = defaults(); selected = null; for (const view of Object.keys(positionsByView)) delete positionsByView[view]; pinned.clear(); $("search").value = ""; query = ""; $("results").replaceChildren();
      syncControls(); draw(true); choose(null);
    });
    $("tab-graph").addEventListener("click", () => { state.table = false; syncControls(); cy.resize(); cy.fit(undefined, 40); });
    $("tab-table").addEventListener("click", () => { state.table = true; syncControls(); });
    $("export").addEventListener("click", exportKept);
    $("import").addEventListener("click", () => $("import-file").click());
    $("import-file").addEventListener("change", (e) => { if (e.target.files[0]) importKept(e.target.files[0]); e.target.value = ""; });
    document.addEventListener("keydown", (e) => {
      const typing = /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName);
      if (e.key === "/" && !typing) { e.preventDefault(); $("search").focus(); }
      if (e.key === "Escape") { if (typing) document.activeElement.blur(); choose(null); }
    });
  }

  wire();
  syncControls();
  renderKept();
  draw(true);
  function fromAddress() {
    let asked = "";
    try { asked = decodeURIComponent(location.hash.slice(1)); } catch (problem) { /* a mangled address selects nothing */ }
    if (recordById.has(asked)) chooseRecord(asked, true);
    else if (nodeById.has(asked)) choose({ type: "node", id: asked }, true);
    else choose(null);
  }
  fromAddress();
  window.addEventListener("hashchange", fromAddress);
})();
