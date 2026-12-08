/* Interactive views of the verified data from test_confluence_collective.py. */
(() => {
  "use strict";
  const { $, fit, frame2D, axes, line, poly, dot, text, rgba, COL, fmt, projector, attachRotate, readouts } = CC;
  const { echo, records, receivers, budgetError } = COLLECTIVE_DATA;
  const viewOrder = ["echo", "record", "control"];
  const radians = Math.PI / 180;
  const camera = { yaw: -30 * radians, pitch: 22 * radians };
  const white = rgba(COL.WHITE), gold = rgba(COL.GOLD), blue = rgba(COL.CON), green = rgba(COL.GREEN);
  const purple = rgba(COL.MASS), cyan = rgba(COL.ENERGY), faint = "rgba(140,155,190,.26)";
  const axisNames = ["X₁/T", "X₂/T", "X₃/T"];
  const choiceControls = ["view", "reflector", "policy", "seed", "interval", "receiver", "move", "carrier"];
  const settings = new URLSearchParams(location.hash.slice(1));
  for (const id of choiceControls) {
    const value = settings.get(id), el = $(id);
    if (Array.from(el.options).some(option => option.value === value)) el.value = value;
  }
  const tick = $("tick");
  const maximumTick = () => $("view").value === "record" ? records.probe.rays.length - 1 : echo.on.phase.length - 1;
  tick.max = maximumTick();
  if (settings.has("tick") && Number.isFinite(Number(settings.get("tick")))) tick.value = settings.get("tick");

  const valueAt = (row, i) => row[i + 1] / row[0];
  const direction = row => axisNames.map((_, i) => valueAt(row, i));
  const coordinateSummary = row => row ? "(" + direction(row).map(value => fmt(value, { fixed: 3 })).join(", ") + ")" : "Needs a full record";
  const series = values => values.map((value, index) => [index, value]);
  const formatted = value => value == null ? "Needs a full record" : fmt(value, { p: 5 });
  const logIntensity = intensity => Math.log10(intensity);
  const legend = entries => {
    $("legend").replaceChildren(...entries.map(([label, color]) => {
      const item = document.createElement("span"), marker = document.createElement("i");
      marker.className = "dot";
      marker.style.backgroundColor = color;
      item.append(marker, label);
      return item;
    }));
  };

  function plot(id, domain, labels) {
    const { ctx, w, h } = fit($(id));
    if (w < 90 || h < 65) return null;
    const F = frame2D(w, h, ...domain, { l: 51, r: 18, t: 9, b: 34 });
    axes(ctx, F, labels);
    return { ctx, ...F };
  }

  function curve(F, points, color, width = 2) {
    F.ctx.strokeStyle = color;
    F.ctx.lineWidth = width;
    poly(F.ctx, points.map(([x, y]) => [F.X(x), F.Y(y)]));
  }

  function mark(F, x, y, color = white) {
    const { ctx } = F;
    ctx.strokeStyle = "rgba(245,240,255,.4)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    line(ctx, [F.X(x), F.Y(F.y0)], [F.X(x), F.Y(F.y1)]);
    ctx.setLineDash([]);
    if (y != null) dot(ctx, [F.X(x), F.Y(y)], 4, color);
  }

  function drawEcho() {
    const thirdOn = $("reflector").value === "on", run = echo[$("reflector").value];
    const n = Number(tick.value), end = run.intensity.length - 1;
    const xticks = [0, 6, 12, 18, 24];
    const labels = ["Detected pulse", "Dominant mode", thirdOn ? "Turning mode" : "Flipping mode"];
    const intensities = [run.intensity, ...[0, 1].map(i => run.modeIntensities.map(pair => pair[i]))];
    const colors = [white, purple, cyan];
    const F = plot("signalPlot", [0, end, -24, 1], { xticks, yticks: [-24, -18, -12, -6, 0],
      xlabel: "Echo tick", ylabel: "log₁₀ intensity" });
    if (F) {
      intensities.forEach((intensity, i) => curve(F, series(intensity.map(logIntensity)), colors[i]));
      mark(F, n);
      intensities.forEach((intensity, i) => dot(F.ctx, [F.X(n), F.Y(logIntensity(intensity[n]))], 4, colors[i]));
    }
    const phase = plot("upperPlot", [0, end, -14, 374], { xticks, yticks: [0, 90, 180, 270, 360],
      xlabel: "Echo tick", ylabel: "degrees" });
    if (phase) {
      run.phase.forEach((angle, i) => dot(phase.ctx, [phase.X(i), phase.Y(angle)], 2.6, cyan));
      mark(phase, n, run.phase[n]);
    }
    const balance = plot("lowerPlot", [0, end, -1, 25], { xticks, yticks: [0, 6, 12, 18, 24],
      xlabel: "Echo tick", ylabel: "β" });
    if (balance) {
      curve(balance, series(run.balance), purple);
      mark(balance, n, run.balance[n]);
    }

    $("mainTitle").textContent = "The detected pulse and its two modes";
    $("mainCaption").textContent = "The white trace shows the intensity at the unused output. The colored traces come from decoding successive readings.";
    $("upperTitle").textContent = "Relative phase";
    $("upperCaption").textContent = thirdOn ?
      "Each dot is a reading around the dial. The angle advances by the same amount each tick." :
      "The two real modes give a sign flip. The angle alternates between two readings.";
    $("lowerTitle").textContent = "Log-amplitude balance";
    $("lowerCaption").textContent = "Both modes fade. Their ratio changes because one fades faster.";
    $("prompt").textContent = "Turn the third reflector off and compare the phase plot. Move Echo tick to follow the detected pulse as it fades.";
    legend(labels.map((label, i) => [label, colors[i]]));
    readouts($("readouts"), [
      ["Detected intensity", formatted(run.intensity[n])],
      ["Phase at this tick", run.phase[n].toFixed(3) + "°"],
      ["Balance β at this tick", fmt(run.balance[n], { fixed: 3 })],
      ["Turn per tick", run.turn.toFixed(3) + "°"],
      ["Balance change per tick", run.balanceStep.toFixed(6)],
      ["Ticks used to check the fit", echo.heldOut.join("–")],
    ]);
  }

  function projected(w, h) {
    const cameraProject = projector(w, h, camera.yaw, camera.pitch, { dist: 7, f: Math.min(w, h) * 2.58 });
    return ([x, y, z]) => cameraProject(x, z, y);
  }

  function drawCoordinateAxes(ctx, P, labelPrefix = "") {
    const origin = P([0, 0, 0]);
    for (let index = 0; index < 3; index++) {
      const point = [0, 0, 0];
      point[index] = 1.17;
      const end = P(point);
      ctx.strokeStyle = "rgba(170,183,205,.36)";
      ctx.lineWidth = 1;
      line(ctx, origin, end);
      text(ctx, labelPrefix + axisNames[index], end[0], end[1] - 6, { align: "center", color: "#c3cce3" });
    }
    return origin;
  }

  function drawSphere(ctx, P) {
    ctx.strokeStyle = faint;
    ctx.lineWidth = 1;
    const sweep = f => poly(ctx, Array.from({ length: 61 }, (_, i) => P(f(i * CC.TAU / 60))));
    for (const latitude of [-60, -30, 0, 30, 60]) {
      const z = Math.sin(latitude * radians), r = Math.cos(latitude * radians);
      sweep(phase => [r * Math.cos(phase), r * Math.sin(phase), z]);
    }
    for (const longitude of [0, 30, 60, 90, 120, 150]) {
      const x = Math.cos(longitude * radians), y = Math.sin(longitude * radians);
      sweep(t => [x * Math.sin(t), y * Math.sin(t), Math.cos(t)]);
    }
  }

  function spherePath(data, hi) {
    const [x, y, z] = direction(data.rays[0]);
    const phase = Math.atan2(y, x), balance = Math.atanh(z), mode = echo.on;
    return Array.from({ length: hi * 28 + 1 }, (_, index) => {
      const tick = index / 28, b = balance + tick * mode.balanceStep;
      const angle = phase + tick * mode.turn * radians, r = 1 / Math.cosh(b);
      return [r * Math.cos(angle), r * Math.sin(angle), Math.tanh(b)];
    });
  }

  function drawRecordShape(data, history, n) {
    const { ctx, w, h } = fit($("shapePlot"));
    if (w < 90 || h < 100) return;
    const P = projected(w, h);
    drawSphere(ctx, P);
    drawCoordinateAxes(ctx, P);

    const end = Math.max(3, n), points = data.rays.slice(end - 3, end + 1).map(direction);
    ctx.lineWidth = 2;
    ctx.strokeStyle = blue;
    poly(ctx, spherePath(data, end).map(P));
    ctx.strokeStyle = rgba(COL.MATTER, .9);
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 4]);
    points.forEach((point, i) => points.slice(i + 1).forEach(other => line(ctx, P(point), P(other))));
    ctx.setLineDash([]);
    points.forEach((point, i) => {
      const p = P(point);
      dot(ctx, p, end - 3 + i === n ? 5 : 3.5, blue);
      if (end <= 5) {
        const [dx, dy] = [[7, 12], [7, -5], [-12, 9], [7, -5]][i];
        text(ctx, end - 3 + i, p[0] + dx, p[1] + dy, { color: white });
      }
    });
    if (history[n]) {
      const point = P(direction(history[n]));
      dot(ctx, point, 7.5, "#0d1220");
      dot(ctx, point, 4.8, gold);
    }
  }

  function intervalBetween(history, n, ticks, cumulative) {
    const now = history[n], before = history[n - ticks];
    if (!before || !now) return null;
    const diff = now.map((value, i) => value - before[i]);
    if (cumulative && ticks === 1) return 0;
    return diff[0] ** 2 - diff.slice(1).reduce((sum, value) => sum + value ** 2, 0);
  }

  function drawRecord() {
    const n = Number(tick.value), span = Number($("interval").value), data = records[$("seed").value];
    const cumulative = $("policy").value === "cumulative", history = data[$("policy").value];
    drawRecordShape(data, history, n);
    legend([["Individual readings", blue], ["Four-point tetrahedron", rgba(COL.MATTER)], ["Selected record", gold]]);

    const last = history.length - 1, xticks = [0, 3, 6, 9, 12];
    const strength = history.map((row, i) => row && [i, row[0]]).filter(Boolean);
    const top = Math.max(...strength.map(row => row[1]));
    const fraction = plot("upperPlot", [0, last, 0, 1.06], {
      xticks, yticks: [[0, "0"], [0.5, "½"], [1, "1"]], xlabel: "Echo tick", ylabel: "T / peak T",
    });
    if (fraction) {
      curve(fraction, strength.map(([i, value]) => [i, value / top]), gold);
      mark(fraction, n, history[n] && history[n][0] / top);
    }

    const intervals = history.map((_, i) => intervalBetween(history, i, span, cumulative));
    const scale = Math.max(...intervals.filter(value => value != null).map(Math.abs));
    const extent = scale > 0 ? scale : 1;
    const intervalsPlot = plot("lowerPlot", [0, last, -1.14, 1.14], {
      xticks, yticks: [[-1, "−"], [0, "0"], [1, "+"]], xlabel: "Ending tick", ylabel: "signed interval",
    });
    if (intervalsPlot) {
      const { ctx, X, Y } = intervalsPlot;
      mark(intervalsPlot, n);
      intervals.forEach((value, i) => {
        if (value == null) return;
        const y = value / extent;
        if (Math.abs(y) > .018) {
          ctx.strokeStyle = y > 0 ? green : rgba(COL.EXP);
          ctx.lineWidth = i === n ? 5 : 2.5;
          line(ctx, [X(i), Y(0)], [X(i), Y(y)]);
        }
        dot(ctx, [X(i), Y(y)], i === n ? 4.5 : 2.8, i === n ? white : y > 0 ? green : y < 0 ? rgba(COL.EXP) : blue);
      });
    }

    $("mainTitle").textContent = "Individual readings and the collective record";
    $("mainCaption").textContent = $("seed").value === "equal" ?
      "The equal-start example puts the first reading on the equator. Orange connects four consecutive readings. Gold shows the normalized record." :
      "The blue points come from the decoded echoes. Orange connects four consecutive readings. Gold shows the normalized record inside the sphere.";
    $("upperTitle").textContent = "Record strength before normalization";
    $("upperCaption").textContent = cumulative ? "Every new reading adds to the total. The plot uses the largest total in view as its scale." :
      "The receiver drops an earlier reading as each new one arrives. The plot uses the largest total in view as its scale.";
    $("lowerTitle").textContent = "Interval between unnormalized records";
    $("lowerCaption").textContent = "Above zero is timelike, on zero is null, and below zero is spacelike. The plot scales the values to the largest magnitude in view.";
    $("prompt").textContent = "Choose Equal-start example and tick 3 to see a wider tetrahedron. At tick 6, compare Keep every reading with Keep only the last two.";
    const separation = intervals[n], before = history[n - span];
    const classification = separation == null ? "Needs two full records" :
      separation < 0 ? "Spacelike" : (history[n][0] < before[0] ? "Past-directed " : "Future-") + (separation > 0 ? "timelike" : "null");
    const end = Math.max(3, n);
    readouts($("readouts"), [
      ["Record strength T", formatted(history[n]?.[0])],
      ["Current reading X/T", coordinateSummary(data.rays[n])],
      ["Selected record X/T", coordinateSummary(history[n])],
      ["Interval before normalization", formatted(separation)],
      ["Interval type", classification],
      ["Tetrahedron sample ticks", (end - 3) + "–" + end],
      ["Tetrahedron volume", fmt(data.volumes[end - 3], { p: 5, small: 0.001 })],
    ]);
  }

  const receiverInstructions = {
    weighted: "Choose a replay direction and compare the five source pulses above. Each target changes one normalized coordinate while keeping input energy and final T fixed.",
    early: "The first eight readings retain three adjustable coordinates. Try a replay direction and compare with the full ordinary record.",
    ordinary: "The ordinary full record uses the same reference pulse train as the intensity-weighted receiver. Its third independent response vanishes when the entire tail is included.",
    shared: "Change the phase at the first flip. The source pulses change sign together and the normalized record shape stays fixed.",
  };

  function drawControl() {
    const key = $("receiver").value, receiver = receivers[key];
    const reference = receiver.preparations.reference ?? receiver.preparations.ahead;
    const selected = key === "shared" ? $("carrier").value : $("move").value;
    const current = receiver.preparations[selected] ?? reference;
    const differences = current.coordinates.map((value, i) => value - reference.coordinates[i]);
    const isReplay = (key === "weighted" || key === "early") && selected !== "reference";

    const { ctx, w, h } = fit($("shapePlot"));
    if (w >= 90 && h >= 100) {
    const P = projected(w, h);
      const origin = drawCoordinateAxes(ctx, P, "Δ");
      const scale = key === "early" ? .0001 : .001;
      const point = P(differences.map(value => value / scale * .9));
      dot(ctx, origin, 6, white);
      if (isReplay) {
        ctx.strokeStyle = gold;
        ctx.lineWidth = 2.5;
        line(ctx, origin, point);
        dot(ctx, point, 5.5, gold);
      }
    }

    const pulses = plot("upperPlot", [-.5, 4.5, -1.02, 1.02], {
      xticks: [0, 1, 2, 3, 4], yticks: [-1, 0, 1], xlabel: "Input tick", ylabel: "amplitude",
    });
    if (pulses) {
      const barWidth = pulses.W * .065;
      current.pulses.forEach((value, i) => {
        const zero = pulses.Y(0), y = pulses.Y(value);
        const baseline = pulses.Y(reference.pulses[i]);
        pulses.ctx.fillStyle = value >= 0 ? purple : cyan;
        pulses.ctx.fillRect(pulses.X(i) - barWidth / 2, Math.min(zero, y), barWidth, Math.abs(zero - y));
        pulses.ctx.strokeStyle = white;
        pulses.ctx.lineWidth = 1;
        line(pulses.ctx, [pulses.X(i) - barWidth * .69, baseline], [pulses.X(i) + barWidth * .69, baseline]);
      });
    }

    const strength = plot("lowerPlot", [.5, 3.5, -5, .1], {
      xticks: [1, 2, 3], yticks: [[-5, "floor"], [-4, "10⁻⁴"], [-2, "10⁻²"], [0, "1"]],
      xlabel: "Independent response, strongest first",
    });
    if (strength) {
      const barWidth = strength.W * .16;
      receiver.singular.forEach((value, i) => {
        const x = strength.X(i + 1);
        if (i >= receiver.rank) {
          text(strength.ctx, "0", x, strength.Y(-5) - 5, { align: "center", color: "#c3cce3" });
        } else {
          const y = strength.Y(Math.max(-5, Math.log10(value)));
          strength.ctx.fillStyle = green;
          strength.ctx.fillRect(x - barWidth / 2, y, barWidth, strength.Y(-5) - y);
        }
      });
    }

    $("mainTitle").textContent = "How the prepared record changes";
    $("mainCaption").textContent = "The white point is the reference. The gold displacement is magnified so you can compare tiny changes between separate preparations.";
    $("upperTitle").textContent = "Five input pulses";
    $("upperCaption").textContent = "White marks the reference amplitudes. Negative amplitude represents a half-turn in phase.";
    $("lowerTitle").textContent = "How many changes are independent?";
    $("lowerCaption").textContent = "Each bar shows the sensitivity to one independent change in the input, at fixed input energy and record strength.";
    $("prompt").textContent = receiverInstructions[key];
    legend([["Reference", white], ["Selected displacement", gold]]);
    const reported = key === "shared" ? "0 · fixed shape" : receiver.rank;
    readouts($("readouts"), [
      ["Independently adjustable coordinates", reported],
      ["Injected energy", current.energy.toFixed(6)],
      ["Final record T", fmt(current.strength, { p: 6, small: 1e-9 })],
      ...differences.map((value, i) => ["Change in " + axisNames[i], Math.abs(value) < 1e-10 ? "0" : fmt(value, { p: 3, small: 1e-9 })]),
      ["Passive flux-budget residual", fmt(budgetError)],
    ]);
  }

  function render() {
    const view = $("view").value;
    if (view === "echo") drawEcho();
    if (view === "record") drawRecord();
    if (view === "control") drawControl();
    $("tickValue").textContent = tick.value;
    $("yawValue").textContent = Math.round(camera.yaw / radians) + "°";
    $("pitchValue").textContent = Math.round(camera.pitch / radians) + "°";
  }

  function update() {
    const view = $("view").value, key = $("receiver").value;
    $("echoChoice").hidden = view !== "echo";
    $("recordChoice").hidden = view !== "record";
    $("controlChoice").hidden = view !== "control";
    $("tickControls").hidden = view === "control";
    $("signalPlot").hidden = view !== "echo";
    $("shapePlot").hidden = view === "echo";
    $("sphereControls").hidden = view !== "record";
    $("viewControls").hidden = view === "echo";
    $("moveControls").hidden = view !== "control" || !["early", "weighted"].includes(key);
    $("phaseControls").hidden = view !== "control" || key !== "shared";
    const selectedTick = Math.min(Number(tick.value), maximumTick());
    tick.max = maximumTick();
    tick.value = selectedTick;
    $("previous").disabled = view === "echo";
    $("next").hidden = view === "control";
    $("next").textContent = view === "echo" ? "Keep a record →" : "Change the preparation →";
    render();
  }

  for (const id of choiceControls) $(id).addEventListener("change", update);
  tick.addEventListener("input", render);
  $("previous").addEventListener("click", () => {
    $("view").value = viewOrder[viewOrder.indexOf($("view").value) - 1];
    update();
  });
  $("next").addEventListener("click", () => {
    $("view").value = viewOrder[viewOrder.indexOf($("view").value) + 1];
    update();
    if ($("next").hidden) $("view").focus();
  });
  $("fs").addEventListener("click", CC.toggleFullscreen);
  CC.bindRange("yaw", value => camera.yaw = value * radians, render);
  CC.bindRange("pitch", value => camera.pitch = value * radians, render);
  attachRotate($("shapePlot"), camera, { yawId: "yaw", pitId: "pitch", onChange: render });
  const resize = new ResizeObserver(render);
  for (const id of ["signalPlot", "shapePlot", "upperPlot", "lowerPlot"]) resize.observe($(id));
  update();
})();
