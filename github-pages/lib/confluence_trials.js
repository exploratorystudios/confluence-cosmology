/* Explorers for the primordial line and its three numerical comparisons. */
(() => {
  "use strict";
  const { $, fit, frame2D, axes, line, dot, poly, rgba, COL, TAU, TRIB, readouts } = CC;
  const value = id => Number($(id).value);
  const label = (id, text) => { $(id + "Value").textContent = text; };
  const distance = [0, 8];
  const distanceTicks = [0, 2, 4, 6, 8];
  const timeTicks = [-16, -8, 0, 8, 16];
  const waveNumber = TAU / 4;
  const precision = n => n.toFixed(3);

  function plot(id, [xmin, xmax], [ymin, ymax], options) {
    const { ctx, w, h } = fit($(id));
    const frame = frame2D(w, h, xmin, xmax, ymin, ymax);
    axes(ctx, frame, options);
    return { ctx, ...frame };
  }

  function curve(graph, signal, color, width = 2) {
    const { ctx, x0, x1, X, Y, m, W, H } = graph;
    ctx.save();
    ctx.beginPath();
    ctx.rect(m.l, m.t, W, H);
    ctx.clip();
    ctx.strokeStyle = rgba(color, 1);
    ctx.lineWidth = width;
    const points = Array.from({ length: 481 }, (_, i) => {
      const x = x0 + (x1 - x0) * i / 480;
      return [X(x), Y(signal(x))];
    });
    poly(ctx, points);
    ctx.restore();
  }

  function marker(graph, x, y) {
    dot(graph.ctx, graph.X(x), graph.Y(y), 4, rgba(COL.WHITE, 1));
  }

  function primordial() {
    const position = value("position"), offset = value("offset");
    const angle = offset * Math.PI / 180;
    const phase = x => waveNumber * (x - position);
    const slope = x => Math.floor((x - position) / 2) % 2 === 0 ? -1 : 1;
    const first = x => Math.cos(phase(x) + angle / 2);
    const second = x => Math.cos(phase(x) - angle / 2);
    const spaceAxis = { xlabel: "Position along the open line", xticks: distanceTicks };
    const space = plot("left", distance, [-1.4, 1.4], { ...spaceAxis, yticks: [-1, 0, 1] });
    curve(space, x => Math.cos(phase(x)), COL.GREY, 1.5);
    for (let i = -2; i < 7; i++) {
      const start = position + 2 * i, end = start + 2;
      const a = Math.max(start, distance[0]), b = Math.min(end, distance[1]);
      if (a >= b) continue;
      const reading = i % 2 === 0 ? -1 : 1;
      space.ctx.strokeStyle = rgba(reading > 0 ? COL.GOLD : COL.CON, 1);
      line(space.ctx, [space.X(a), space.Y(reading)], [space.X(b), space.Y(reading)]);
      if (start > distance[0]) line(space.ctx, [space.X(start), space.Y(-1)], [space.X(start), space.Y(1)]);
    }
    marker(space, 4, slope(4));
    const modes = plot("right", distance, [-2.1, 2.1], { ...spaceAxis, yticks: [-2, -1, 0, 1, 2] });
    curve(modes, first, COL.MASS);
    curve(modes, second, COL.ENERGY);
    curve(modes, x => first(x) + second(x), COL.GOLD, 2.5);
    label("position", position.toFixed(2)); label("offset", offset + "°");
    readouts($("readouts"), [["Temporal reading at x = 4", slope(4) > 0 ? "+1" : "−1"],
      ["Phase separation", offset + "°"], ["Peak combined amplitude", precision(2 * Math.cos(angle / 2))]]);
  }

  function feedback() {
    const choice = $("feedback").value, step = value("step"), cutoff = 5 / 27;
    const weight = n => choice === "fib" ? 0 : choice === "trib" ? 1 : 1 / Math.cosh(TRIB.rapidity * n);
    const values = [0, 0, 1];
    for (let n = 0; n < 12; n++) values.push(values[n + 2] + values[n + 1] + weight(n) * values[n]);
    const options = { xlabel: "Update n", xticks: [0, 3, 6, 9, 12] };
    const count = plot("left", [0, 12], [0, 4], { ...options, yticks: [0, 1, 2, 3, 4], ylabel: "log₁₀ reading" });
    const points = values.slice(2).map((amount, n) => [count.X(n), count.Y(Math.log10(amount))]);
    count.ctx.strokeStyle = rgba(COL.GOLD, 1);
    poly(count.ctx, points);
    for (const [x, y] of points) dot(count.ctx, x, y, 2.5, rgba(COL.GOLD, 1));
    marker(count, step, Math.log10(values[step + 2]));
    const returns = plot("right", [0, 12], [-.03, 1.05], { ...options, yticks: [0, .25, .5, .75, 1], ylabel: "Feedback weight ε" });
    curve(returns, () => cutoff, COL.EXP);
    curve(returns, weight, COL.ENERGY);
    marker(returns, step, weight(step));
    label("step", step); label("feedback", precision(weight(step)));
    readouts($("readouts"), [["Current reading", CC.fmt(values[step + 2], { p: 5 })],
      ["Third contribution weight", precision(weight(step))],
      ["Fixed-rule turning pair", weight(step) > cutoff ? "Complex" : "Real"]]);
  }

  function bounceState(t, detuning) {
    const rate = Math.sqrt(Math.abs(detuning ** 2 - 1)) / 2;
    let cotangent = t;
    if (detuning < 1) cotangent = Math.sqrt((detuning + 1) / (1 - detuning)) * Math.tanh(rate * t);
    if (detuning > 1) cotangent = Math.sqrt((detuning + 1) / (detuning - 1)) * Math.tan(rate * t);
    const volume = Math.hypot(1, cotangent), density = 1 / volume ** 2;
    const fringe = 1 - density;
    return { volume, density, fringe, intensity: (1 + (2 * fringe - 1) / volume) / 2 };
  }

  function wavebounce() {
    const detuning = value("detuning"), time = value("time");
    const state = t => bounceState(t, detuning);
    const options = { xlabel: "Time / bounce timescale", xticks: timeTicks };
    const volumes = plot("left", [-16, 16], [0, 1.6], { ...options, yticks: [0, .5, 1, 1.5] });
    curve(volumes, t => Math.log10(state(t).volume), COL.GREEN);
    curve(volumes, t => state(t).fringe, COL.GOLD);
    marker(volumes, time, Math.log10(state(time).volume));
    const signals = plot("right", [-16, 16], [0, 1.05], { ...options, yticks: [0, .25, .5, .75, 1] });
    curve(signals, t => state(t).density, COL.ENERGY);
    curve(signals, t => state(t).intensity, COL.MASS);
    marker(signals, time, state(time).intensity);
    label("detuning", detuning.toFixed(2)); label("time", time.toFixed(2));
    const reading = state(time);
    readouts($("readouts"), [["Phase behavior", detuning < 1 ? "Locks" : detuning > 1 ? "Repeated slips" : "Single passage"],
      ["Volume / minimum", precision(reading.volume)], ["Density / critical", precision(reading.density)],
      ["Fringe fraction", precision(reading.fringe)], ["Summed intensity", precision(reading.intensity)]]);
  }

  function masscompare() {
    const phase = value("phase"), share = value("share") / 100;
    const radians = degrees => degrees * Math.PI / 180;
    const pair = 2 * Math.sqrt(share * (1 - share));
    const intensity = degrees => (1 + pair * Math.cos(radians(degrees))) / 2;
    const first = x => Math.sqrt(share) * Math.cos(x);
    const second = x => Math.sqrt(1 - share) * Math.cos(x + radians(phase));
    const waves = plot("left", [0, TAU], [-1.5, 1.5], { xlabel: "Position along one wavelength", yticks: [-1, 0, 1] });
    curve(waves, first, COL.MASS);
    curve(waves, second, COL.ENERGY);
    curve(waves, x => first(x) + second(x), COL.GOLD, 2.5);
    const masses = plot("right", [0, 180], [-.05, 1.05], { xlabel: "Relative phase (degrees)", xticks: [0, 45, 90, 135, 180], yticks: [0, .25, .5, .75, 1] });
    curve(masses, () => pair, COL.MASS);
    curve(masses, intensity, COL.GOLD);
    marker(masses, phase, pair);
    marker(masses, phase, intensity(phase));
    const speed = coupling => .12 / Math.hypot(.12, coupling);
    label("phase", phase + "°"); label("share", value("share") + "%");
    readouts($("readouts"), [["Pair law · mass and phase rate", precision(pair)],
      ["Intensity law · mass and phase rate", precision(intensity(phase))],
      ["Pair law · speed at p = 0.12", precision(speed(pair)) + " c"],
      ["Intensity law · speed at p = 0.12", precision(speed(intensity(phase))) + " c"]]);
  }

  const render = { primordial, feedback, wavebounce, masscompare }[document.body.dataset.explorer];
  const hash = new URLSearchParams(location.hash.slice(1));
  for (const control of document.querySelectorAll(".ctl input, .ctl select")) {
    const initial = hash.get(control.id);
    if (initial !== null && (control.tagName !== "SELECT" || Array.from(control.options).some(option => option.value === initial))) control.value = initial;
    control.addEventListener(control.tagName === "SELECT" ? "change" : "input", render);
  }
  const play = $("play");
  if (play) {
    let frame, previous;
    const position = $("position");
    function advance(now) {
      if (previous !== undefined) position.value = (Number(position.value) + (now - previous) / 1400) % 4;
      previous = now;
      render();
      frame = requestAnimationFrame(advance);
    }
    play.addEventListener("click", () => {
      if (frame === undefined) {
        play.textContent = "Pause";
        previous = undefined;
        frame = requestAnimationFrame(advance);
      } else {
        cancelAnimationFrame(frame);
        frame = undefined;
        play.textContent = "Play";
      }
    });
  }
  $("fs").addEventListener("click", CC.toggleFullscreen);
  window.addEventListener("resize", render);
  render();
})();
