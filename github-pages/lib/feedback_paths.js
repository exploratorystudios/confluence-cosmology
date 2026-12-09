/* Split the timing marks from the delayed readings in the feedback trial. */
(() => {
  "use strict";
  const { $, fit, frame2D, axes, line, poly, dot, text, rgba, COL, TRIB, fmt, readouts } = CC;
  const step = $("step"), choice = $("feedback"), play = $("play");
  const lastTick = Number(step.max), cutoff = 5 / 27;
  const returnColors = [COL.ENERGY, COL.MASS, COL.GOLD];
  const seriesColors = { fib: COL.ENERGY, trib: COL.GOLD, fade: COL.MASS };
  const sign = n => n % 2 === 0 ? "+" : "−";
  const readingFormat = new Intl.NumberFormat("en", { maximumFractionDigits: 3 });
  const number = x => x > 0 && x < .0005 ? fmt(x) : readingFormat.format(x);
  const weightLabel = x => x > 0 && x < .001 ? fmt(x) : x.toFixed(3);
  const tickLabel = n => String(n).replace("-", "−");
  const fadingWeight = n => 1 / Math.cosh(TRIB.rapidity * n);
  const weights = { fib: () => 0, trib: () => 1, fade: fadingWeight };

  function makeRecord(weight) {
    const values = [0, 0, 1];
    for (let n = 0; n <= lastTick; n++) {
      values.push(values[n + 2] + values[n + 1] + weight(n) * values[n]);
    }
    return values;
  }

  const records = Object.fromEntries(Object.entries(weights).map(([id, weight]) => [id, makeRecord(weight)]));
  let timer = null;

  function drawTimeline(n, mode, oldestWeight) {
    const { ctx, w, h } = fit($("timeline"));
    const F = frame2D(w, h, n - 2.4, n + 1.78, 0, 1, { l: 20, r: 12, t: 0, b: 0 });
    const next = n + 1;
    const high = 51, low = 94, labels = 125;
    const x = F.X;
    const colorOf = i => i % 2 === 0 ? COL.GREEN : COL.CON;

    text(ctx, "Time state at one place", 12, 22, { font: "600 12px system-ui", color: "#dfe6f5" });
    for (let tick = n - 3; tick <= next; tick++) {
      const y = sign(tick) === "+" ? high : low;
      const start = x(Math.max(tick, F.x0)), end = x(Math.min(tick + 1, F.x1));
      ctx.strokeStyle = rgba(colorOf(tick), 0.85);
      ctx.lineWidth = 4;
      line(ctx, [start + 2, y], [end - 2, y]);
      text(ctx, sign(tick), (start + end) / 2, y - 10, { align: "center", color: rgba(colorOf(tick)), font: "bold 13px system-ui" });
    }

    for (let tick = n - 2; tick <= next; tick++) {
      const current = tick === n, target = tick === next;
      const mark = current ? COL.WHITE : target ? COL.GOLD : COL.GREY;
      ctx.strokeStyle = rgba(mark, current || target ? 0.68 : 0.3);
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      line(ctx, [x(tick), high - 4], [x(tick), labels - 14]);
      ctx.setLineDash([]);
      const label = current ? "Now · " + n : target ? "Next · " + next : tickLabel(tick);
      text(ctx, label, x(tick), labels, { color: rgba(mark), align: "center" });
    }

    if (mode === "flip") {
      text(ctx, "Two flips bring the same state back.", w / 2, 180, { align: "center", color: "#c3cce3", font: "600 13px system-ui" });
      return;
    }

    const lane = age => 152 + (age - 1) * (h - 166) / 2;
    ctx.lineWidth = 1;
    ctx.strokeStyle = rgba(COL.GOLD, 0.44);
    line(ctx, [x(next), labels + 7], [x(next), lane(3)]);
    returnColors.forEach((color, i) => {
      const age = i + 1, from = x(next - age), to = x(next), y = lane(age);
      const disabled = age === 3 && oldestWeight === 0;
      ctx.strokeStyle = rgba(disabled ? COL.GREY : color, disabled ? 0.4 : 0.92);
      ctx.lineWidth = disabled ? 1 : 2;
      if (disabled) ctx.setLineDash([4, 4]);
      poly(ctx, [[from, labels + 7], [from, y], [to - 2, y]]);
      ctx.setLineDash([]);
      dot(ctx, [from, y], 2.8, ctx.strokeStyle);
      if (!disabled) poly(ctx, [[to - 9, y - 4], [to - 2, y], [to - 9, y + 4]]);
      const label = disabled ? "Third path off" : age === 1 ? "1 flip" : age + " flips";
      text(ctx, label, (from + to) / 2, y - 6, { align: "center", color: ctx.strokeStyle });
    });
  }

  function plot(id, end, height, labels) {
    const { ctx, w, h } = fit($(id));
    const F = frame2D(w, h, -.12, end + .3, ...height, { l: 49, r: 13, t: 11, b: 34 });
    axes(ctx, F, labels);
    return { ctx, X: F.X, Y: F.Y };
  }

  function drawRecord(n, mode) {
    const options = { xlabel: "Tick", xticks: [0, 2, 4, 6, 8, 10, 12] };
    const { ctx, X, Y } = plot("sequence", lastTick + 1, [-.08, 3.6], {
      ...options, yticks: [[0, "1"], [1, "10"], [2, "100"], [3, "1,000"]], ylabel: "Reading",
    });
    const order = Object.keys(records).filter(key => key !== mode).concat(mode);
    for (const key of order) {
      const selected = key === mode, color = rgba(seriesColors[key], selected ? 1 : .44);
      const points = records[key].slice(2).map((value, tick) => [X(tick), Y(Math.log10(value))]);
      ctx.strokeStyle = color;
      ctx.lineWidth = selected ? 2.25 : 1.25;
      poly(ctx, points);
      if (selected) {
        for (const point of points) dot(ctx, point, 2.1, color);
        dot(ctx, points[n + 1], 5, color);
        dot(ctx, points[n + 1], 2.3, rgba(COL.WHITE));
      }
    }
  }

  function drawWeight(n, mode) {
    const { ctx, X, Y } = plot("overlap", lastTick, [-.045, 1.08], {
      xlabel: "Current tick", xticks: [0, 2, 4, 6, 8, 10, 12],
      yticks: [0, [cutoff, "0.185"], [.5, "½"], 1], ylabel: "Third weight",
    });
    ctx.strokeStyle = rgba(COL.EXP, .9);
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 4]);
    line(ctx, [X(0), Y(cutoff)], [X(lastTick), Y(cutoff)]);
    ctx.setLineDash([]);
    text(ctx, "Threshold for a held weight", X(lastTick) - 2, Y(cutoff) - 6, { align: "right", color: rgba(COL.EXP) });
    const plotWeight = (key, opacity) => {
      const weight = weights[key], color = rgba(seriesColors[key], opacity);
      const points = Array.from({ length: lastTick + 1 }, (_, i) => [X(i), Y(weight(i))]);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      poly(ctx, points);
      for (const point of points) dot(ctx, point, 2, color);
    };
    if (mode !== "fade") plotWeight("fade", .52);
    plotWeight(mode, 1);
    const marker = [X(n), Y(weights[mode](n))];
    dot(ctx, marker, 5, rgba(seriesColors[mode]));
    dot(ctx, marker, 2.3, rgba(COL.WHITE));
  }

  function render() {
    const n = Number(step.value), mode = choice.value, next = n + 1, flipOnly = mode === "flip";
    const oldestWeight = flipOnly ? 0 : weights[mode](n);
    $("stepValue").textContent = n;
    $("back").disabled = n === 0;
    $("next").disabled = n === lastTick;
    $("timelineCaption").textContent = flipOnly ?
      "The upper and lower levels are the two readings of the square wave. At each boundary the reading swaps." :
      "The upper track is the square wave at one place. Each arrow shows when an earlier reading leaves and when it returns.";
    $("phase").textContent = `Time reading ${sign(n)} now, ${sign(next)} at the next flip, and ${sign(n)} again one flip later.`;
    $("comparisons").hidden = flipOnly;
    $("sources").hidden = flipOnly;
    $("cycle").hidden = flipOnly || n === 0;
    $("oldest").toggleAttribute("data-off", mode === "fib");
    $("sumTitle").textContent = flipOnly ? "What the flip remembers" : "Build the next reading";
    $("sumCaption").textContent = flipOnly ?
      "Advance twice and watch the same sign come back. The sign can tell the two states apart." :
      "The contributions arrive together at the next flip. Their sum becomes the new reading.";

    drawTimeline(n, mode, oldestWeight);
    if (flipOnly) {
      $("resultLabel").textContent = "Two successive flips";
      $("equation").textContent = `${sign(n)} → ${sign(next)} → ${sign(n)}`;
      $("conclusion").textContent = "The sign carries no count of how many cycles have passed. The tick numbers are labels we put on the drawing.";
      readouts($("readouts"), [["Time now", sign(n)], ["Time at next flip", sign(next)], ["Stored readings", "None"]]);
      return;
    }

    const record = records[mode];
    const recalled = [record[n + 2], record[n + 1], record[n]];
    const parts = [recalled[0], recalled[1], oldestWeight * recalled[2]];
    const total = record[n + 3];
    parts.forEach((amount, i) => {
      const id = i + 1, tick = next - id;
      $("sourceTick" + id).textContent = "From tick " + tickLabel(tick);
      $("contribution" + id).textContent = number(amount);
      $("weight" + id).textContent = i < 2 ? "Full return" : mode === "fib" ? "Path off" :
        mode === "trib" ? "Full return" : `${number(recalled[i])} × ${weightLabel(oldestWeight)}`;
    });
    $("resultLabel").textContent = "New reading at tick " + next + (mode === "fade" ? " · rounded" : "");
    $("equation").textContent = parts.map(number).join(" + ") + (mode === "fade" ? " ≈ " : " = ") + number(total);
    $("conclusion").textContent = mode === "fib" ?
      "Two earlier readings enter the sum. This is the Fibonacci rule. The time states still alternate." :
      mode === "trib" ?
        "Three earlier readings enter the sum. This is the tribonacci rule. The time states still alternate." :
        "The third path still returns a reading. In this trial its weight follows the overlap.";
    if (n > 0) $("cycle").textContent =
      `Ticks ${n - 1} and ${next} both have time state ${sign(next)}. Their wave readings are ${number(record[n + 1])} and ${number(total)}.`;
    const hasTurn = oldestWeight > cutoff;
    $("thresholdReading").textContent = mode === "fade" ?
      `At tick ${n}, the third weight is ${weightLabel(oldestWeight)}. Held at this value, the rule’s oscillating mode would ${hasTurn ? "turn by an angle each tick" : "alternate sign"}. The actual weight keeps changing.` :
      "The faint curve shows the fading trial. Holding the weight above the dashed line gives a mode that turns by an angle each tick.";
    readouts($("readouts"), [
      ["Current reading", number(record[n + 2])],
      ["Next reading", number(total)],
      ["Third contribution weight", weightLabel(oldestWeight)],
      ["Fixed-rule turning pair", hasTurn ? "Complex" : "Real"],
    ]);
    drawRecord(n, mode);
    drawWeight(n, mode);
  }

  function pause() {
    clearInterval(timer);
    timer = null;
    play.textContent = "Play";
  }

  function setTick(n) {
    step.value = n;
    render();
  }

  play.addEventListener("click", () => {
    if (timer !== null) {
      pause();
      return;
    }
    if (Number(step.value) === lastTick) setTick(0);
    play.textContent = "Pause";
    timer = setInterval(() => {
      const tick = Number(step.value) + 1;
      setTick(tick);
      if (tick === lastTick) pause();
    }, 850);
  });
  $("back").addEventListener("click", () => { pause(); setTick(Number(step.value) - 1); });
  $("next").addEventListener("click", () => { pause(); setTick(Number(step.value) + 1); });
  step.addEventListener("input", () => { pause(); render(); });
  choice.addEventListener("change", () => { pause(); render(); });
  $("fs").addEventListener("click", CC.toggleFullscreen);
  const settings = new URLSearchParams(location.hash.slice(1));
  const mode = settings.get("feedback"), tick = settings.get("step");
  if (Array.from(choice.options).some(option => option.value === mode)) choice.value = mode;
  if (tick !== null && Number.isFinite(Number(tick))) step.value = tick;
  const size = new ResizeObserver(render);
  for (const id of ["timeline", "sequence", "overlap"]) size.observe($(id));
  render();
})();
