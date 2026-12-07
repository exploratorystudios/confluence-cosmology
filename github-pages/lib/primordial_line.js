/* Four readings of the same traveling profile, at the same selected place. */
(() => {
  "use strict";
  const { $, fit, line, dot, poly, text, rgba, COL, TAU } = CC;
  const wavelength = 4;
  const halfWavelength = wavelength / 2;
  const extent = 8;
  const stages = {
    line: {
      title: "A place on the line",
      caption: "The arrows extend the line in both directions. Tap the diagram or use the White marker slider to choose a place.",
      observer: "What does the marker tell you?",
      observerCaption: "One position is enough to locate the marker. The profile gives a separate reading at that place.",
      prompt: "Move the marker from the crest at x = 4 to the trough at x = 6. Its position tells you where you are. Its height gives the profile reading there.",
      next: "Add the time flip →"
    },
    flip: {
      title: "The time square wave",
      caption: "The time wave is +1 on a rising section and −1 on a falling section. Each crest or trough marks a flip in this illustration.",
      observer: "Watch this one place",
      observerCaption: "One cycle at the place you picked on the left. The outlined dot follows the same +1 or −1 reading in both panels.",
      prompt: "Advance to the next flip. Watch the square wave change levels at the white guide while the spatial profile passes smoothly through a crest or trough.",
      next: "Add the two waves →"
    },
    waves: {
      title: "How the four waves line up",
      caption: "This example gives the mass and energy modes the same smooth shape as the spatial profile, with different phases. The time wave supplies a shared tick.",
      observer: "What passes the marker?",
      observerCaption: "The square wave jumps while both mode heights stay smooth. Small dots mark what each mode reads at a flip.",
      prompt: "Change Relative phase to slide the two smooth readings past each other. Advance to the next flip to see the new readings at that tick.",
      next: "Show the confluence →"
    },
    confluence: {
      title: "The confluence is the combined wave",
      caption: "The spatial profile, time square wave and two smooth modes share the same position axis. The gold confluence wave adds the two mode heights at each place.",
      observer: "A local reading of the confluence",
      observerCaption: "The gold trace follows the sum past your marker. Dots on the time wave’s flip boundaries show when the model could take a reading for feedback.",
      prompt: "Try Align, then Oppose. The time wave still ticks while the gold wave goes from double height to cancellation. The feedback and bounce experiments test what the confluence could do with these readings.",
      next: ""
    }
  };
  const names = Object.keys(stages);
  const axis = "#8191af", faint = "#27354d", ink = "#dfe6f5", secondary = "#aebbd1";
  const settings = new URLSearchParams(location.hash.slice(1));
  const selectedView = settings.get("view");
  if (names.includes(selectedView)) $("view").value = selectedView;
  for (const id of ["observer", "position", "offset"]) {
    const initial = settings.get(id);
    if (initial !== null && Number.isFinite(Number(initial))) $(id).value = initial;
  }

  let animation = null, origin, initialAdvance;
  const phase = (x, advance) => TAU * (x - advance) / wavelength;
  const profile = (x, advance) => Math.cos(phase(x, advance));
  function sign(x, advance) {
    return Math.floor((x - advance) / halfWavelength) % 2 === 0 ? -1 : 1;
  }
  const signColor = reading => reading > 0 ? COL.GREEN : COL.CON;
  const fixed = n => n.toFixed(2);
  const signed = n => (Math.abs(n) < .005 ? 0 : n).toFixed(2);
  const signLabel = reading => reading > 0 ? "+1 · rising" : "−1 · falling";

  function getState() {
    const stage = names.indexOf($("view").value);
    const advance = stage === 0 ? 0 : Number($("position").value);
    const halfAngle = Number($("offset").value) * Math.PI / 360;
    return {
      stage, advance, place: Number($("observer").value),
      mass: (x, s) => Math.cos(phase(x, s) + halfAngle),
      energy: (x, s) => Math.cos(phase(x, s) - halfAngle),
      sum: (x, s) => 2 * Math.cos(halfAngle) * profile(x, s),
      peak: 2 * Math.cos(halfAngle)
    };
  }

  function trace(ctx, low, high, X, Y, signal, color, width = 2.3) {
    const points = Array.from({ length: 257 }, (_, i) => {
      const coordinate = low + (high - low) * i / 256;
      return [X(coordinate), Y(signal(coordinate))];
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    poly(ctx, points);
    ctx.lineWidth = 1;
  }

  function guide(ctx, x, top, bottom, color = "#dfe6f58c") {
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = color;
    line(ctx, [x, top], [x, bottom]);
    ctx.setLineDash([]);
  }

  function flipEdges(low, high, boundary) {
    const edges = [];
    const first = Math.floor((low - boundary) / halfWavelength) + 1;
    for (let index = first; boundary + index * halfWavelength < high; index++) {
      edges.push(boundary + index * halfWavelength);
    }
    return edges;
  }

  function drawSquareWave(ctx, low, high, X, middle, height, boundary, readingAt) {
    const edges = flipEdges(low, high, boundary);
    const ends = [low, ...edges, high];
    const top = middle - height, bottom = middle + height;
    const Y = value => middle - height * value;
    for (let i = 1; i < ends.length; i++) {
      const a = ends[i - 1], b = ends[i], value = readingAt((a + b) / 2);
      const color = signColor(value);
      ctx.fillStyle = rgba(color, .12);
      ctx.fillRect(X(a), top, X(b) - X(a), 2 * height);
      ctx.strokeStyle = rgba(color, 1);
      ctx.lineWidth = 2.4;
      line(ctx, [X(a), Y(value)], [X(b), Y(value)]);
    }
    ctx.strokeStyle = axis;
    ctx.lineWidth = 1;
    for (const edge of edges) line(ctx, [X(edge), top], [X(edge), bottom]);
    text(ctx, "+1", X(low) - 8, top + 3, { align: "right", color: rgba(COL.GREEN, 1) });
    text(ctx, "−1", X(low) - 8, bottom + 3, { align: "right", color: rgba(COL.CON, 1) });
    return edges;
  }

  function readingMarker(ctx, x, y, reading) {
    dot(ctx, [x, y], 5, "white");
    dot(ctx, [x, y], 3.25, rgba(signColor(reading), 1));
  }

  function drawScene(state) {
    const { ctx, w, h } = fit($("scene"));
    if (w < 80 || h < 80) return;
    const { stage, place, advance, mass, energy, sum } = state;
    const left = 32, right = w - 25, bottom = h - 49;
    const X = x => left + (right - left) * x / extent;
    const x = X(place), trackTop = 10;
    const trackCount = stage + 1;
    const trackHeight = (bottom - trackTop - 3) / trackCount;
    const center = track => trackTop + (track + .6) * trackHeight;
    const profileY = center(0), timeY = center(1), waveY = center(2), sumY = center(3);
    const radius = Math.min(stage === 0 ? 80 : 48, .29 * trackHeight);
    const squareHeight = Math.min(stage === 1 ? 28 : 16, .22 * trackHeight);
    const waveScale = .28 * trackHeight;
    const Q = a => profile(a, advance);

    ctx.strokeStyle = faint;
    for (const tick of [0, 2, 4, 6, 8]) {
      line(ctx, [X(tick), 26], [X(tick), bottom + 7]);
    }
    guide(ctx, x, 27, bottom + 3);
    ctx.strokeStyle = faint;
    line(ctx, [left, profileY], [right, profileY]);
    text(ctx, "Spatial profile", left, trackTop + 10, { color: secondary });
    trace(ctx, 0, extent, X, q => profileY - radius * q, Q, ink, stage < 2 ? 3 : 1.6);
    dot(ctx, [x, profileY - radius * Q(place)], 4.5, ink);

    if (stage >= 1) {
      text(ctx, "Time square wave", left, trackTop + trackHeight + 10, { color: secondary });
      drawSquareWave(ctx, 0, extent, X, timeY, squareHeight, advance, a => sign(a, advance));
      const reading = sign(place, advance);
      readingMarker(ctx, x, timeY - squareHeight * reading, reading);
    }

    if (stage >= 2) {
      ctx.strokeStyle = faint;
      line(ctx, [left, waveY], [right, waveY]);
      text(ctx, "Mass and energy waves", left, trackTop + 2 * trackHeight + 10, { color: secondary });
      trace(ctx, 0, extent, X, q => waveY - waveScale * q, a => mass(a, advance), rgba(COL.MASS, 1));
      trace(ctx, 0, extent, X, q => waveY - waveScale * q, a => energy(a, advance), rgba(COL.ENERGY, 1));
      dot(ctx, [x, waveY - waveScale * mass(place, advance)], 3, rgba(COL.MASS, 1));
      dot(ctx, [x, waveY - waveScale * energy(place, advance)], 3, rgba(COL.ENERGY, 1));
    }

    if (stage === 3) {
      ctx.strokeStyle = faint;
      line(ctx, [left, sumY], [right, sumY]);
      text(ctx, "Confluence wave", left, trackTop + 3 * trackHeight + 10, { color: rgba(COL.GOLD, 1) });
      trace(ctx, 0, extent, X, q => sumY - waveScale * .55 * q, a => sum(a, advance), rgba(COL.GOLD, 1), 2.8);
      dot(ctx, [x, sumY - waveScale * .55 * sum(place, advance)], 4, rgba(COL.GOLD, 1));
    }

    ctx.strokeStyle = axis;
    line(ctx, [left - 8, bottom], [right + 8, bottom]);
    for (const end of [left - 8, right + 8]) {
      const direction = end < left ? 1 : -1;
      poly(ctx, [[end + direction * 6, bottom - 4], [end, bottom], [end + direction * 6, bottom + 4]]);
    }
    for (const tick of [0, 2, 4, 6, 8]) {
      const tickX = X(tick);
      line(ctx, [tickX, bottom], [tickX, bottom + 4]);
      text(ctx, tick, tickX, bottom + 18, { align: "center", color: secondary });
    }
    dot(ctx, [x, bottom], 5, "white");
    text(ctx, "Position along the line", w / 2, h - 10, { align: "center", color: secondary });
  }

  function drawPosition(ctx, w, h, place, advance) {
    const left = 28, width = w - 56, middle = h * .54;
    const x = left + width * place / extent;
    ctx.strokeStyle = axis;
    line(ctx, [left, middle], [left + width, middle]);
    for (const tick of [0, 2, 4, 6, 8]) {
      const tickX = left + tick * width / extent;
      line(ctx, [tickX, middle - 4], [tickX, middle + 4]);
      text(ctx, tick, tickX, middle + 22, { align: "center", color: secondary });
    }
    guide(ctx, x, middle - 43, middle);
    dot(ctx, [x, middle], 6, "white");
    text(ctx, "Selected place", x < w / 2 ? Math.max(left + 24, x) : Math.min(w - left - 24, x), middle - 48,
      { align: "center", color: ink });
    text(ctx, "x = " + fixed(place), w / 2, Math.min(h - 20, middle + 58), { align: "center", color: ink, font: "bold 16px system-ui" });
    $("observerReading").textContent = "Profile at the marker: " + signed(profile(place, advance));
  }

  function drawObserver(state) {
    const { ctx, w, h } = fit($("observerPlot"));
    if (w < 90 || h < 80) return;
    const { stage, place, advance, mass, energy, sum, peak } = state;
    if (stage === 0) {
      drawPosition(ctx, w, h, place, advance);
      return;
    }
    const left = 32, right = w - 23, bottom = h - 39;
    const X = s => left + (right - left) * s / wavelength;
    const x = X(advance);
    const squareY = stage === 1 ? Math.round(bottom * .5) : 27;
    const squareHeight = stage === 1 ? Math.min(35, bottom * .22) : 11;
    const edges = drawSquareWave(ctx, 0, wavelength, X, squareY, squareHeight, place, s => sign(place, s));
    guide(ctx, x, squareY - squareHeight - 8, bottom);
    const reading = sign(place, advance);
    readingMarker(ctx, x, squareY - squareHeight * reading, reading);
    if (stage >= 2) {
      const traceTop = squareY + squareHeight + 8;
      const middle = (traceTop + bottom) / 2;
      const scale = (bottom - traceTop) / (stage === 3 ? 4.7 : 2.6);
      for (const edge of edges) guide(ctx, X(edge), traceTop, bottom, faint);
      const Y = v => middle - scale * v;
      ctx.strokeStyle = faint;
      line(ctx, [left, middle], [right, middle]);
      trace(ctx, 0, wavelength, X, Y, s => mass(place, s), rgba(COL.MASS, stage === 3 ? .65 : 1));
      trace(ctx, 0, wavelength, X, Y, s => energy(place, s), rgba(COL.ENERGY, stage === 3 ? .65 : 1));
      for (const edge of edges) {
        dot(ctx, [X(edge), Y(mass(place, edge))], 2.7, rgba(COL.MASS, 1));
        dot(ctx, [X(edge), Y(energy(place, edge))], 2.7, rgba(COL.ENERGY, 1));
      }
      if (stage === 3) {
        trace(ctx, 0, wavelength, X, Y, s => sum(place, s), rgba(COL.GOLD, 1), 2.7);
        for (const edge of edges) dot(ctx, [X(edge), Y(sum(place, edge))], 2.7, rgba(COL.GOLD, 1));
        dot(ctx, [x, Y(sum(place, advance))], 4, rgba(COL.GOLD, 1));
      } else {
        dot(ctx, [x, Y(mass(place, advance))], 4, rgba(COL.MASS, 1));
        dot(ctx, [x, Y(energy(place, advance))], 4, rgba(COL.ENERGY, 1));
      }
    }
    ctx.strokeStyle = axis;
    line(ctx, [left, bottom], [right, bottom]);
    text(ctx, "Start", left, bottom + 14, { color: secondary });
    text(ctx, "One cycle", right, bottom + 14, { align: "right", color: secondary });
    text(ctx, "Progress through the cycle →", w / 2, h - 6, { align: "center", color: secondary });
    const plusMinus = signLabel(sign(place, advance));
    let summary = "Time reading: " + plusMinus;
    if (stage === 2) summary = "Mass " + signed(mass(place, advance)) + " · Energy " + signed(energy(place, advance));
    if (stage === 3) summary = "Sum at marker " + signed(sum(place, advance)) + " · Peak height " + signed(peak);
    $("observerReading").textContent = summary;
    if (stage >= 2) {
      const lastFlip = place + Math.floor((advance - place) / halfWavelength) * halfWavelength;
      const massAtFlip = signed(mass(place, lastFlip)), energyAtFlip = signed(energy(place, lastFlip));
      const combined = stage === 3 ? " · Sum " + signed(sum(place, lastFlip)) : "";
      $("tickReading").textContent = "At the last flip · Mass " + massAtFlip + " · Energy " + energyAtFlip + combined;
    }
  }

  function render() {
    const state = getState();
    $("observerValue").textContent = fixed(state.place);
    $("positionValue").textContent = fixed(state.advance);
    $("offsetValue").textContent = $("offset").value + "°";
    drawScene(state);
    drawObserver(state);
  }

  function pause() {
    if (animation !== null) cancelAnimationFrame(animation);
    $("play").textContent = "Play";
    animation = null;
    origin = undefined;
  }

  function changeStage() {
    const key = $("view").value, stage = names.indexOf(key), content = stages[key];
    for (const [id, property] of [["sceneTitle", "title"], ["sceneCaption", "caption"],
      ["observerTitle", "observer"], ["observerCaption", "observerCaption"], ["prompt", "prompt"]]) {
      $(id).textContent = content[property];
    }
    $("previous").disabled = stage === 0;
    $("next").hidden = stage === names.length - 1;
    $("next").textContent = content.next;
    for (const id of ["legendFlip", "motionButtons", "positionControl"]) $(id).hidden = stage === 0;
    for (const id of ["legendModes", "offsetControl", "tickReading", "timingLink"]) $(id).hidden = stage < 2;
    for (const id of ["legendSum", "compare"]) $(id).hidden = stage < 3;
    if (stage === 0) pause();
    render();
  }

  function moveStage(direction) {
    const index = names.indexOf($("view").value) + direction;
    $("view").value = names[index];
    changeStage();
  }

  function animate(now) {
    if (origin === undefined) origin = now;
    $("position").value = (initialAdvance + (now - origin) / 1600) % wavelength;
    render();
    animation = requestAnimationFrame(animate);
  }

  $("scene").addEventListener("click", event => {
    const bounds = $("scene").getBoundingClientRect();
    $("observer").value = extent * (event.clientX - bounds.left - 32) / (bounds.width - 57);
    render();
  });
  $("view").addEventListener("change", changeStage);
  $("previous").addEventListener("click", () => moveStage(-1));
  $("next").addEventListener("click", () => {
    moveStage(1);
    if ($("next").hidden) $("view").focus();
  });
  $("position").addEventListener("input", () => { pause(); render(); });
  for (const id of ["observer", "offset"]) $(id).addEventListener("input", render);
  $("play").addEventListener("click", () => {
    if (animation !== null) {
      pause();
      return;
    }
    $("play").textContent = "Pause";
    initialAdvance = Number($("position").value);
    animation = requestAnimationFrame(animate);
  });
  $("advance").addEventListener("click", () => {
    pause();
    $("position").value = (Number($("position").value) + 1) % wavelength;
    render();
  });
  $("nextFlip").addEventListener("click", () => {
    pause();
    const { place, advance } = getState();
    const boundary = place + (Math.floor((advance - place) / halfWavelength) + 1) * halfWavelength;
    // Land just past the edge so the new level is visible.
    $("position").value = (boundary + .01) % wavelength;
    render();
  });
  for (const [id, angle] of [["align", 0], ["oppose", 180]]) {
    $(id).addEventListener("click", () => { $("offset").value = angle; render(); });
  }
  $("fs").addEventListener("click", CC.toggleFullscreen);
  const resize = new ResizeObserver(render);
  resize.observe($("scene"));
  resize.observe($("observerPlot"));
  changeStage();
})();
