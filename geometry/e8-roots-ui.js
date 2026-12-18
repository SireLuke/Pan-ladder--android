"use strict";
(() => {
  const by = id => document.getElementById(id);
  const x = by("axis-x"), y = by("axis-y");
  for (let k = 0; k < 8; k++) {
    x.add(new Option("x" + (k + 1), k));
    y.add(new Option("x" + (k + 1), k));
  }
  y.value = "1";
  const plot = by("plot");
  const ctx = plot.getContext("2d");
  function render() {
    const projection = by("projection").value;
    by("axes").hidden = projection !== "coordinate";
    try {
      const r = PANE8Roots.evaluate({projection, axes: [Number(x.value), Number(y.value)],
        family: by("family").value, showEdges: by("edges").checked});
      by("root-count").textContent = r.rootCount;
      by("edge-count").textContent = r.edgeCount.toLocaleString("en-US");
      const minDegree = Math.min(...r.degrees), maxDegree = Math.max(...r.degrees);
      by("degree").textContent = minDegree === maxDegree ? minDegree : minDegree + "–" + maxDegree;

      if (ctx) {
        const w = plot.width, h = plot.height, s = Math.min(w, h) / 6.8;
        const px = v => w / 2 + s * v[0], py = v => h / 2 - s * v[1];
        ctx.clearRect(0, 0, w, h);
        // Every projection is within the full 8D root radius sqrt(8).
        ctx.strokeStyle = "#214635"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(w / 2, h / 2, Math.sqrt(8)*s, 0, 2*Math.PI);
        ctx.moveTo(w/2, 0); ctx.lineTo(w/2, h);
        ctx.moveTo(0, h/2); ctx.lineTo(w, h/2); ctx.stroke();
        ctx.strokeStyle = "rgba(116, 226, 173, 0.18)"; ctx.lineWidth = .85;
        ctx.beginPath();
        for (const [i, j] of r.frame.edges) {
          ctx.moveTo(px(r.points[i]), py(r.points[i]));
          ctx.lineTo(px(r.points[j]), py(r.points[j]));
        }
        ctx.stroke();
        // Draw each family in its own pass; overlapping markers are expected.
        for (const [family, color] of [["integer", "#77f1b1"], ["half-integer", "#ffce76"]]) {
          ctx.fillStyle = color; ctx.beginPath();
          r.points.forEach((v, i) => {
            if (r.families[i] !== family) return;
            ctx.moveTo(px(v)+3.4, py(v));
            ctx.arc(px(v), py(v), 3.4, 0, 2*Math.PI);
          });
          ctx.fill();
        }
      }
      by("result").textContent = [
        "Selected roots: " + r.selectedRootCount,
        "Selected graph edges: " + r.selectedEdgeCount.toLocaleString("en-US"),
        "Drawn edges: " + r.displayedEdgeCount.toLocaleString("en-US"),
        "Full graph antipodal pairs: " + r.antipodalPairs,
        ctx ? "" : "Canvas unavailable; numerical results still valid."
      ].filter(Boolean).join("\n");
    } catch (error) {
      if (ctx) ctx.clearRect(0, 0, plot.width, plot.height);
      by("result").textContent = "Display error: " + error.message;
    }
  }
  // Keep both axes distinct, preserving the axis most recently changed.
  function distinct(changed, other) {
    if (changed.value === other.value) other.value = String((Number(changed.value)+1)%8);
  }
  x.addEventListener("change", () => { distinct(x,y); render(); });
  y.addEventListener("change", () => { distinct(y,x); render(); });
  for (const id of ["projection","family","edges"]) by(id).addEventListener("change", render);
  render();
})();
