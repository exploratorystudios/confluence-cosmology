/* Draw the data exported by research/test_confluence_feedback.py. */
(() => {
  "use strict";
  const { $, fit, frame2D, axes, line, poly, dot, rgba, COL, readouts } = CC;
  const { cases, times, ticks, probeStart } = ECHO_DATA;
  const background = $("background"), tick = $("tick");
  const settings = new URLSearchParams(location.hash.slice(1));
  if (Object.hasOwn(cases, settings.get("background"))) background.value = settings.get("background");
  if (settings.has("tick") && Number.isFinite(Number(settings.get("tick")))) tick.value = settings.get("tick");

  function plot(id, xRange, yRange, labels) {
    const { ctx, w, h } = fit($(id));
    if (w < 90 || h < 90) return null;
    const frame = frame2D(w, h, ...xRange, ...yRange, { l: 56, r: 16, t: 13, b: 30 });
    axes(ctx, frame, labels);
    return { ctx, ...frame };
  }

  function curve(graph, x, y, color) {
    const { ctx, X, Y } = graph;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    poly(ctx, x.map((point, index) => [X(point), Y(y[index])]));
    ctx.lineWidth = 1;
  }

  function mark(graph, x, y) {
    const { ctx, X, Y, y0, y1 } = graph;
    ctx.strokeStyle = rgba(COL.WHITE, .4);
    ctx.setLineDash([4, 4]);
    line(ctx, [X(x), Y(y0)], [X(x), Y(y1)]);
    ctx.setLineDash([]);
    if (y !== undefined) dot(ctx, [X(x), Y(y)], 4, rgba(COL.WHITE, 1));
  }

  function render() {
    const record = cases[background.value], n = Number(tick.value);
    const gate = plot("gate", [-6, 15], [-.05, 1.08], {
      xticks: [-5, 0, 5, 10, 15], yticks: [0, .25, .5, .75, 1], xlabel: "Time in flip intervals",
    });
    if (gate) {
      curve(gate, times, record.overlap, rgba(COL.GREY, .9));
      curve(gate, times, record.reflection, rgba(COL.MASS, 1));
      mark(gate, probeStart);
    }
    const corrected = record.scaled.map(value => Math.log10(Math.abs(value)));
    const intensity = record.raw.map(value => Math.log10(value ** 2));
    const scaled = plot("scaled", [0, 100], [-1, 28], {
      xticks: [0, 25, 50, 75, 100], yticks: [0, 10, 20], xlabel: "Flip reading n", ylabel: "log₁₀ |2ⁿaₙ|",
    });
    const raw = plot("raw", [0, 100], [-60, 2], {
      xticks: [0, 25, 50, 75, 100], yticks: [-60, -40, -20, 0], xlabel: "Flip reading n", ylabel: "log₁₀ intensity",
    });
    if (scaled) {
      curve(scaled, ticks, corrected, rgba(COL.GOLD, 1));
      mark(scaled, n, corrected[n]);
    }
    if (raw) {
      curve(raw, ticks, intensity, rgba(COL.CON, 1));
      mark(raw, n, intensity[n]);
    }
    const atLaunch = times.findIndex(time => time >= probeStart);
    const thirdWeight = record.reflection[atLaunch] < 0.5 ? "off" : background.value === "reverse" ? "weight −⅛" : "weight ⅛";
    $("thirdRoute").textContent = (background.value === "late" ? "4" : "3") + " ticks · " + thirdWeight;
    $("tickValue").textContent = n;
    readouts($("readouts"), [
      ["Third reflector at probe launch", record.reflection[atLaunch].toFixed(4)],
      ["First eight scaled readings", record.scaled.slice(0, 8).map(value => Math.round(value)).join(", ")],
      ["Scaled amplitude at tick " + n, record.scaled[n].toPrecision(5)],
      ["Probe intensity at tick " + n, (record.raw[n] ** 2).toExponential(3)],
      ["Maximum flux-budget residual", record.budgetError.toExponential(2)],
    ]);
  }

  background.addEventListener("change", render);
  tick.addEventListener("input", render);
  $("fs").addEventListener("click", CC.toggleFullscreen);
  window.addEventListener("resize", render);
  render();
})();
