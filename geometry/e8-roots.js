/* Exact E8 root adjacency; computation and projection independent of the DOM. */
const e8FrameAPI = typeof module !== "undefined" && module.exports
  ? require("./frame-v1.js") : PANGeometryFrame;
const e8RootAPI = typeof module !== "undefined" && module.exports
  ? require("./rotation-cycle.js") : PANRotationCycle;

const PANE8Roots = (() => {
  "use strict";
  const roots = e8RootAPI.roots();
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const familyOf = r => r.every(x => Math.abs(x) === 1) ? "half-integer" : "integer";
  const families = roots.map(familyOf);
  const edges = [];
  const degrees = Array(roots.length).fill(0);
  // Squared norm 8 in doubled units; dot 4 iff squared distance 8.
  for (let i = 0; i < roots.length; i++) {
    for (let j = i + 1; j < roots.length; j++) {
      if (dot(roots[i], roots[j]) === 4) {
        edges.push([i, j]); degrees[i]++; degrees[j]++;
      }
    }
  }
  const axesFor = (projection, axes) => projection === "fourier"
    ? [Array.from({length: 8}, (_, k) => Math.cos(k * Math.PI / 4) / 2),
       Array.from({length: 8}, (_, k) => Math.sin(k * Math.PI / 4) / 2)]
    : axes.map(k => Array.from({length: 8}, (_, i) => Number(i === k)));
  function evaluate({showEdges = true, projection = "fourier", axes = [0, 1],
                     family = "all"} = {}) {
    if (typeof showEdges !== "boolean" ||
        !["fourier", "coordinate"].includes(projection) ||
        !["all", "integer", "half-integer"].includes(family) ||
        !Array.isArray(axes) || axes.length !== 2 ||
        !axes.every(x => Number.isInteger(x) && x >= 0 && x < 8) ||
        axes[0] === axes[1]) throw new RangeError("Invalid E8 display parameters");

    const indices = roots.map((_, i) => i).filter(i => family === "all" || families[i] === family);
    const remap = new Map(indices.map((old, i) => [old, i]));
    const induced = edges.filter(([i, j]) => remap.has(i) && remap.has(j))
      .map(([i, j]) => [remap.get(i), remap.get(j)]);
    const frame = e8FrameAPI.validate({
      schema: e8FrameAPI.schema, dimension: 8,
      units: "doubled E8 root coordinates",
      coordinates: "lexicographically ordered Cartesian roots; edges are exact nearest neighbors",
      source: {url: e8RootAPI.source,
        revision: "f49ffe5fbd8dd7cc22a9f70bad79073687682b5d",
        attribution: "PANoRAMic.os RGGE-001 contributors; PAN View Ladder adjacency adapter"},
      parameters: {showEdges, projection, axes: [...axes], family},
      vertices: indices.map(i => [...roots[i]]),
      edges: showEdges ? induced : []
    });
    const basis = axesFor(projection, axes);
    return {
      schema: "pan.geometry.e8-roots/v1", frame, basis,
      points: e8FrameAPI.project2(frame, basis),
      families: indices.map(i => families[i]),
      rootCount: roots.length, edgeCount: edges.length,
      antipodalPairs: roots.filter((r, i) =>
        i < roots.length / 2 && r.every((x, k) => x === -roots[roots.length - 1 - i][k])).length,
      degrees: [...degrees], selectedRootCount: indices.length,
      selectedEdgeCount: induced.length,
      displayedEdgeCount: frame.edges.length
    };
  }
  return {evaluate};
})();
if (typeof module !== "undefined" && module.exports) module.exports = PANE8Roots;
