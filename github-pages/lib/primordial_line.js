/* The isolated flip, the line, and the traveling readings at a selected place. */
(() => {
  "use strict";
  const { $, fit, line, dot, poly, text, rgba, COL, TAU } = CC;
  const wavelength = 4;
  const halfWavelength = wavelength / 2;
  const extent = 8;
  const stages = {
    time: {
      title: "Time alone",
      caption: "One reading switches back and forth between two states.",
      observer: "What a flip does",
      observerCaption: "A flip swaps the two readings. Another flip brings back the original one.",
      prompt: "Press Flip state twice. The reading returns to the state you started in.",
      next: "Look at space alone →"
    },
    line: {
      title: "Space alone",
      caption: "The arrows extend the line in both directions. Move the white marker to choose a place.",
      observer: "The starting profile",
      observerCaption: "In this starting picture, the profile has the same value everywhere on the line.",
      prompt: "Move the white marker. Its position changes while the flat profile stays at zero.",
      next: "Put the flip on the line →"
    },
    flip: {
      title: "The traveling time square wave",
      caption: "The bottom ruler shows position. The two levels above it show the flip reading at each position.",
      observer: "Watch this one place",
      observerCaption: "One cycle at the white marker. The outlined dots in both panels show the same reading.",
      prompt: "Set Flip timing to Together and press Next flip. The whole line changes at once. Choose Staggered along the line and advance to see the boundaries travel.",
      next: "See how the line responds →"
    },
    response: {
      title: "The line’s response to the time wave",
      caption: "+1 drives an uphill slope and −1 a downhill slope along the line. Compare the two responses to that same input.",
      observer: "Read the response at one place",
      observerCaption: "As the profile moves right, the fixed marker reads it from right to left. This panel shows those readings in order.",
      prompt: "Compare Direct push and pull with Smoothed response. The first keeps a constant slope between flips. The second rounds the profile into a sinusoid while the flips stay at the crests and troughs.",
      next: "Add the mass and energy waves →"
    },
    waves: {
      title: "How the four waves line up",
      caption: "Mass and energy use shifted copies of the smoothed spatial profile. The time wave supplies a shared tick.",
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
  for (const id of ["view", "timing", "response"]) {
    const initial = settings.get(id), control = $(id);
    if (Array.from(control.options).some(option => option.value === initial)) control.value = initial;
  }
  for (const id of ["observer", "position", "offset"]) {
    const initial = settings.get(id);
    if (initial !== null && Number.isFinite(Number(initial))) $(id).value = initial;
  }

  let animation = null, origin, initialAdvance, isolatedReading = 1;
  const phase = (x, advance) => TAU * (x - advance) / wavelength;
  const smoothProfile = (x, advance) => Math.cos(phase(x, advance));
  function directProfile(x, advance) {
    const wrapped = ((x - advance) % wavelength + wavelength) % wavelength;
    return Math.abs(wrapped - halfWavelength) - 1;
  }
  function sign(x, advance) {
    // At an edge, use the reading immediately after it passes the observer.
    return Math.floor((advance - x) / halfWavelength) % 2 === 0 ? 1 : -1;
  }
  const signColor = reading => reading > 0 ? COL.GREEN : COL.CON;
  const fixed = n => n.toFixed(2);
  const signed = n => (Math.abs(n) < .005 ? 0 : n).toFixed(2);
  const signLabel = reading => reading > 0 ? "+1" : "−1";

  function getState() {
    const key = $("view").value, stage = names.indexOf(key);
    const together = key === "flip" && $("timing").value === "together";
    const halfAngle = Number($("offset").value) * Math.PI / 360;
    return {
      key, together,
      advance: Number($("position").value), place: Number($("observer").value),
      withResponse: stage >= names.indexOf("response"),
      withModes: stage >= names.indexOf("waves"),
      withSum: key === "confluence",
      direct: key === "response" && $("response").value === "direct",
      readFlip: (x, s) => sign(together ? 0 : x, s),
      mass: (x, s) => Math.cos(phase(x, s) + halfAngle),
      energy: (x, s) => Math.cos(phase(x, s) - halfAngle),
      sum: (x, s) => 2 * Math.cos(halfAngle) * smoothProfile(x, s),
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

  function traceResponse(ctx, low, high, X, Y, signal, corners) {
    if (corners === null) {
      trace(ctx, low, high, X, Y, signal, ink);
    } else {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.3;
      poly(ctx, [low, ...corners, high].map(value => [X(value), Y(signal(value))]));
      ctx.lineWidth = 1;
    }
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
    const edges = boundary === null ? [] : flipEdges(low, high, boundary);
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

  function drawStateBadge(ctx, x, y, radius, reading, active = true) {
    const color = signColor(reading);
    dot(ctx, [x, y], radius, rgba(color, active ? .18 : .07));
    ctx.strokeStyle = rgba(color, active ? 1 : .5);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
    ctx.stroke();
    text(ctx, signLabel(reading), x, y + radius * .28, {
      align: "center", color: rgba(color, active ? 1 : .75), font: "600 " + radius * .85 + "px system-ui",
    });
  }

  function drawRuler(ctx, w, X, marker, y) {
    const left = X(0), right = X(extent);
    ctx.strokeStyle = axis;
    line(ctx, [left - 8, y], [right + 8, y]);
    for (const end of [left - 8, right + 8]) {
      const direction = end < left ? 1 : -1;
      poly(ctx, [[end + direction * 6, y - 4], [end, y], [end + direction * 6, y + 4]]);
    }
    for (const tick of [0, 2, 4, 6, 8]) {
      const x = X(tick);
      line(ctx, [x, y], [x, y + 4]);
      text(ctx, tick, x, y + 18, { align: "center", color: secondary });
    }
    dot(ctx, [marker, y], 5, "white");
    text(ctx, "Position along the line", w / 2, y + 39, { align: "center", color: secondary });
  }

  function drawScene(state) {
    const { ctx, w, h } = fit($("scene"));
    if (w < 80 || h < 80) return;
    const { key, place, advance, together, readFlip, withResponse, withModes, withSum, direct, mass, energy, sum } = state;
    if (key === "time") {
      drawStateBadge(ctx, w / 2, h * .49, Math.min(58, h * .28), isolatedReading);
      return;
    }
    const left = 36, right = w - 25;
    const X = x => left + (right - left) * x / extent;
    const x = X(place);
    if (key === "line") {
      drawRuler(ctx, w, X, x, h * .48);
      return;
    }

    const bottom = h - 49, trackTop = 10;
    const trackCount = 1 + Number(withResponse) + Number(withModes) + Number(withSum);
    const trackHeight = (bottom - trackTop - 3) / trackCount;
    const center = track => trackTop + (track + .6) * trackHeight;
    const squareHeight = Math.min(30, .21 * trackHeight), waveScale = .28 * trackHeight;

    ctx.strokeStyle = faint;
    for (const tick of [0, 2, 4, 6, 8]) line(ctx, [X(tick), 26], [X(tick), bottom]);
    guide(ctx, x, 27, bottom + 3);
    text(ctx, "Time square wave", left, trackTop + 10, { color: secondary });
    drawSquareWave(ctx, 0, extent, X, center(0), squareHeight, together ? null : advance, a => readFlip(a, advance));
    const reading = readFlip(place, advance);
    readingMarker(ctx, x, center(0) - squareHeight * reading, reading);

    if (withResponse) {
      const midpoint = center(1), response = direct ? directProfile : smoothProfile;
      // Include the corners explicitly so that the direct profile meets the flip edges.
      const Y = q => midpoint - Math.min(44, waveScale) * q;
      ctx.strokeStyle = faint;
      line(ctx, [left, midpoint], [right, midpoint]);
      text(ctx, direct ? "Direct spatial response" : "Smoothed spatial response", left, trackTop + trackHeight + 10, { color: secondary });
      traceResponse(ctx, 0, extent, X, Y, a => response(a, advance), direct ? flipEdges(0, extent, advance) : null);
      dot(ctx, [x, Y(response(place, advance))], 4, ink);
    }

    if (withModes) {
      const waveY = center(2);
      ctx.strokeStyle = faint;
      line(ctx, [left, waveY], [right, waveY]);
      text(ctx, "Mass and energy waves", left, trackTop + 2 * trackHeight + 10, { color: secondary });
      trace(ctx, 0, extent, X, q => waveY - waveScale * q, a => mass(a, advance), rgba(COL.MASS, 1));
      trace(ctx, 0, extent, X, q => waveY - waveScale * q, a => energy(a, advance), rgba(COL.ENERGY, 1));
      dot(ctx, [x, waveY - waveScale * mass(place, advance)], 3, rgba(COL.MASS, 1));
      dot(ctx, [x, waveY - waveScale * energy(place, advance)], 3, rgba(COL.ENERGY, 1));
    }

    if (withSum) {
      const sumY = center(3);
      ctx.strokeStyle = faint;
      line(ctx, [left, sumY], [right, sumY]);
      text(ctx, "Confluence wave", left, trackTop + 3 * trackHeight + 10, { color: rgba(COL.GOLD, 1) });
      trace(ctx, 0, extent, X, q => sumY - waveScale * .55 * q, a => sum(a, advance), rgba(COL.GOLD, 1), 2.8);
      dot(ctx, [x, sumY - waveScale * .55 * sum(place, advance)], 4, rgba(COL.GOLD, 1));
    }
    drawRuler(ctx, w, X, x, bottom);
  }

  function drawObserver(state) {
    const { ctx, w, h } = fit($("observerPlot"));
    if (w < 90 || h < 80) return;
    const { key, place, advance, together, readFlip, withResponse, withModes, withSum, direct, mass, energy, sum, peak } = state;
    if (key === "time") {
      const radius = Math.min(33, w * .115, h * .19), y = h * .47;
      drawStateBadge(ctx, w * .25, y, radius, 1, isolatedReading === 1);
      drawStateBadge(ctx, w * .75, y, radius, -1, isolatedReading === -1);
      text(ctx, "⇄", w / 2, y + 9, { align: "center", color: ink, font: "28px system-ui" });
      $("observerReading").textContent = "Current reading " + signLabel(isolatedReading);
      return;
    }
    if (key === "line") {
      const y = h * .49;
      ctx.strokeStyle = faint;
      line(ctx, [28, y], [w - 28, y]);
      dot(ctx, [w / 2, y], 5, "white");
      text(ctx, "Flat profile", w / 2, y - 22, { align: "center", color: secondary });
      text(ctx, "0", w / 2, y + 34, { align: "center", color: ink, font: "600 18px system-ui" });
      $("observerReading").textContent = "Marker at x = " + fixed(place) + " · Profile 0.00";
      return;
    }
    const left = 32, right = w - 23, bottom = h - 39;
    const X = s => left + (right - left) * s / wavelength;
    const x = X(advance);
    const squareY = withResponse ? 27 : Math.round(bottom * .5);
    const squareHeight = withResponse ? 11 : Math.min(35, bottom * .22);
    const edges = drawSquareWave(ctx, 0, wavelength, X, squareY, squareHeight, together ? 0 : place, s => readFlip(place, s));
    guide(ctx, x, squareY - squareHeight - 8, bottom);
    const reading = readFlip(place, advance);
    readingMarker(ctx, x, squareY - squareHeight * reading, reading);
    if (withResponse) {
      const traceTop = squareY + squareHeight + 8;
      const middle = (traceTop + bottom) / 2;
      const scale = (bottom - traceTop) / (withSum ? 4.7 : 2.6);
      for (const edge of edges) guide(ctx, X(edge), traceTop, bottom, faint);
      const Y = v => middle - scale * v;
      ctx.strokeStyle = faint;
      line(ctx, [left, middle], [right, middle]);
      if (withModes) {
        trace(ctx, 0, wavelength, X, Y, s => mass(place, s), rgba(COL.MASS, withSum ? .65 : 1));
        trace(ctx, 0, wavelength, X, Y, s => energy(place, s), rgba(COL.ENERGY, withSum ? .65 : 1));
        for (const edge of edges) {
          dot(ctx, [X(edge), Y(mass(place, edge))], 2.7, rgba(COL.MASS, 1));
          dot(ctx, [X(edge), Y(energy(place, edge))], 2.7, rgba(COL.ENERGY, 1));
        }
        if (withSum) {
          trace(ctx, 0, wavelength, X, Y, s => sum(place, s), rgba(COL.GOLD, 1), 2.7);
          for (const edge of edges) dot(ctx, [X(edge), Y(sum(place, edge))], 2.7, rgba(COL.GOLD, 1));
          dot(ctx, [x, Y(sum(place, advance))], 4, rgba(COL.GOLD, 1));
        } else {
          dot(ctx, [x, Y(mass(place, advance))], 4, rgba(COL.MASS, 1));
          dot(ctx, [x, Y(energy(place, advance))], 4, rgba(COL.ENERGY, 1));
        }
      } else {
        const response = direct ? directProfile : smoothProfile;
        traceResponse(ctx, 0, wavelength, X, Y, s => response(place, s), direct ? edges : null);
        dot(ctx, [x, Y(response(place, advance))], 4, ink);
      }
    }
    ctx.strokeStyle = axis;
    line(ctx, [left, bottom], [right, bottom]);
    text(ctx, "Start", left, bottom + 14, { color: secondary });
    text(ctx, "One cycle", right, bottom + 14, { align: "right", color: secondary });
    text(ctx, "Progress through the cycle →", w / 2, h - 6, { align: "center", color: secondary });
    let summary = "Marker at x = " + fixed(place) + " · Time reading " + signLabel(reading);
    if (key === "response") {
      const response = direct ? directProfile : smoothProfile;
      summary = "Time reading " + signLabel(reading) + " · Profile " + signed(response(place, advance));
    }
    if (key === "waves") summary = "Mass " + signed(mass(place, advance)) + " · Energy " + signed(energy(place, advance));
    if (withSum) summary = "Sum at marker " + signed(sum(place, advance)) + " · Peak height " + signed(peak);
    $("observerReading").textContent = summary;
    if (withModes) {
      const lastFlip = place + Math.floor((advance - place) / halfWavelength) * halfWavelength;
      const massAtFlip = signed(mass(place, lastFlip)), energyAtFlip = signed(energy(place, lastFlip));
      const combined = withSum ? " · Sum " + signed(sum(place, lastFlip)) : "";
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
    const { withResponse, withModes, withSum } = getState();
    const hasLine = key !== "time", traveling = stage >= names.indexOf("flip");
    $("previous").disabled = !hasLine;
    $("next").hidden = withSum;
    $("next").textContent = content.next;
    $("scene").dataset.position = hasLine;
    $("observerReading").setAttribute("aria-live", hasLine ? "off" : "polite");
    $("flipState").hidden = hasLine;
    $("spatialControls").hidden = !hasLine;
    for (const id of ["legend", "legendFlip", "motionButtons", "positionControl"]) $(id).hidden = !traveling;
    $("legendProfile").hidden = !withResponse;
    $("timingControl").hidden = key !== "flip";
    $("responseControl").hidden = key !== "response";
    for (const id of ["legendModes", "offsetControl", "tickReading", "timingLink"]) $(id).hidden = !withModes;
    for (const id of ["legendSum", "compare"]) $(id).hidden = !withSum;
    if (!traveling) pause();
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
    if ($("view").value === "time") return;
    const bounds = $("scene").getBoundingClientRect();
    $("observer").value = extent * (event.clientX - bounds.left - 36) / (bounds.width - 61);
    render();
  });
  $("view").addEventListener("change", changeStage);
  $("flipState").addEventListener("click", () => {
    isolatedReading = -isolatedReading;
    render();
  });
  for (const id of ["timing", "response"]) {
    $(id).addEventListener("change", () => { pause(); render(); });
  }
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
    const { place, advance, together } = getState();
    const anchor = together ? 0 : place;
    const boundary = anchor + (Math.floor((advance - anchor) / halfWavelength) + 1) * halfWavelength;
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
