/* Confluence Cosmology: shared helpers for every explorer.
   A classic script (not a module) so pages still work when opened from disk.
   Everything lives on one global, CC. */
"use strict";
(function () {
  const TAU = 2 * Math.PI;
  const $ = id => document.getElementById(id);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  // ---------- formatting ----------
  // fmt(x)            -> 3 significant figures, exponent outside [1e-3, 1e4)
  // fmt(x, {p:4, big:1e5, fixed:2})
  function fmt(x, o = {}) {
    if (x === Infinity) return "+∞";
    if (x === -Infinity) return "−∞";
    if (Number.isNaN(x)) return "undefined";
    const p = o.p ?? 3, big = o.big ?? 1e4, small = o.small ?? 1e-3, ax = Math.abs(x);
    if (ax !== 0 && (ax >= big || ax < small)) return x.toExponential(2).replace("-", "−");
    const s = o.fixed != null ? x.toFixed(o.fixed) : x.toPrecision(p);
    return s.replace(/^-/, "−");
  }
  const deg = (rad, d = 0) => (rad * 180 / Math.PI).toFixed(d) + "°";

  // ---------- colour ----------
  const COL = {
    MASS: [223, 165, 255], ENERGY: [91, 210, 239], GOLD: [255, 201, 77], WHITE: [245, 240, 255],
    GREEN: [123, 224, 176], GREY: [150, 160, 180], EXP: [245, 140, 121], CON: [130, 163, 255],
    CREAM: [241, 227, 176], LIGHT: [255, 236, 170], MATTER: [240, 179, 90], VIOLET: [197, 155, 255]
  };
  const rgba = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  const mix = (a, b, t) => [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * t));
  // signed rate -> colour: positive tints toward EXP, negative toward CON
  const rateColor = v => { const t = clamp(Math.abs(v), 0, 1); return mix(COL.WHITE, v >= 0 ? COL.EXP : COL.CON, t); };

  // ---------- canvas ----------
  // fit(canvas) sizes the backing store to the CSS box (pixel ratio capped at 3),
  // clears it, and returns {ctx, w, h} in CSS pixels.
  function fit(cv) {
    const dpr = Math.min(3, window.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
    const W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; cv._dirty = true; }
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    return { ctx, w, h };
  }
  const line = (ctx, a, b) => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  function poly(ctx, pts) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
  function dot(ctx, p, r, fill) { ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
  function text(ctx, s, x, y, o = {}) {
    ctx.font = o.font || "11px system-ui,sans-serif"; ctx.fillStyle = o.color || "#aab4cc";
    ctx.textAlign = o.align || "left"; ctx.textBaseline = o.base || "alphabetic"; ctx.fillText(s, x, y);
  }
  // 2D plot frame: maps data box [x0,x1]x[y0,y1] into a canvas rectangle with margins.
  function frame2D(w, h, x0, x1, y0, y1, m = { l: 44, r: 12, t: 12, b: 26 }) {
    const W = w - m.l - m.r, H = h - m.t - m.b;
    const X = x => m.l + (x - x0) / (x1 - x0) * W, Y = y => m.t + (1 - (y - y0) / (y1 - y0)) * H;
    return { X, Y, m, W, H, x0, x1, y0, y1, inv: px => x0 + (px - m.l) / W * (x1 - x0) };
  }
  function axes(ctx, F, o = {}) {
    ctx.strokeStyle = "rgba(140,155,190,0.28)"; ctx.lineWidth = 1;
    ctx.strokeRect(F.m.l, F.m.t, F.W, F.H);
    if (o.zeroY !== false && F.y0 < 0 && F.y1 > 0) { ctx.setLineDash([3, 4]); line(ctx, [F.m.l, F.Y(0)], [F.m.l + F.W, F.Y(0)]); ctx.setLineDash([]); }
    if (o.zeroX && F.x0 < 0 && F.x1 > 0) { ctx.setLineDash([3, 4]); line(ctx, [F.X(0), F.m.t], [F.X(0), F.m.t + F.H]); ctx.setLineDash([]); }
    if (o.xlabel) text(ctx, o.xlabel, F.m.l + F.W / 2, F.m.t + F.H + 24, { align: "center" });
    if (o.ylabel) { ctx.save(); ctx.translate(12, F.m.t + F.H / 2); ctx.rotate(-Math.PI / 2); text(ctx, o.ylabel, 0, 0, { align: "center" }); ctx.restore(); }
    const tk = v => String(+v.toPrecision(3)).replace("-", "−");
    (o.xticks || []).forEach(v => text(ctx, typeof v === "number" ? tk(v) : v[1], F.X(typeof v === "number" ? v : v[0]), F.m.t + F.H + 12, { align: "center", font: "10px system-ui" }));
    (o.yticks || []).forEach(v => text(ctx, typeof v === "number" ? tk(v) : v[1], F.m.l - 4, F.Y(typeof v === "number" ? v : v[0]) + 3, { align: "right", font: "10px system-ui" }));
  }

  // ---------- 3D ----------
  // projector(w, h, yaw, pitch, {dist, f, cx, cy}) -> P(x,y,z) = [px, py, depth]
  function projector(w, h, yaw, pitch, o = {}) {
    const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const DIST = o.dist ?? 11, F = o.f ?? Math.min(w * 1.1, h * 2.7), cx = o.cx ?? w / 2, cy = o.cy ?? h / 2;
    return (x, y, z) => {
      const x1 = x * cyw + z * syw, z1 = -x * syw + z * cyw, y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp, d = DIST + z2;
      return [cx + F * x1 / d, cy - F * y1 / d, z2];
    };
  }
  // Drag to rotate. state needs yaw and pitch (radians). Optional slider ids are kept in step.
  function attachRotate(cv, state, o = {}) {
    let drag = null;
    const k = o.speed ?? 0.008, lim = o.limit ?? 1.4;
    cv.style.touchAction = "none";
    cv.addEventListener("pointerdown", e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", e => {
      if (!drag) return;
      state.yaw += (e.clientX - drag[0]) * k;
      state.pitch = clamp(state.pitch + (e.clientY - drag[1]) * k, -lim, lim);
      if (state.yaw > Math.PI) state.yaw -= TAU; if (state.yaw < -Math.PI) state.yaw += TAU;
      drag = [e.clientX, e.clientY];
      if (o.yawId && $(o.yawId)) $(o.yawId).value = state.yaw * 180 / Math.PI;
      if (o.pitId && $(o.pitId)) $(o.pitId).value = state.pitch * 180 / Math.PI;
      o.onChange && o.onChange();
    });
    const end = () => { drag = null; };
    cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end); cv.addEventListener("lostpointercapture", end);
  }

  // ---------- complex numbers as [re, im] ----------
  const C = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    div: (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; },
    scale: (a, s) => [a[0] * s, a[1] * s], conj: a => [a[0], -a[1]],
    abs: a => Math.hypot(a[0], a[1]), arg: a => Math.atan2(a[1], a[0]),
    pow: (a, t) => { const r = Math.pow(Math.hypot(a[0], a[1]), t), th = Math.atan2(a[1], a[0]) * t; return [r * Math.cos(th), r * Math.sin(th)]; },
    polar: (r, th) => [r * Math.cos(th), r * Math.sin(th)]
  };
  // Roots of a monic-or-not real polynomial c[0] x^n + c[1] x^(n-1) + ... + c[n] (Durand–Kerner).
  // Returned sorted by modulus, largest first; tiny imaginary parts are cleaned to 0.
  function polyRoots(c) {
    const n = c.length - 1, a = c.map(v => v / c[0]);
    let z = []; for (let i = 0; i < n; i++) z.push(C.polar(0.9, TAU * i / n + 0.4));
    for (let it = 0; it < 800; it++) z = z.map((zi, i) => {
      let p = [1, 0]; for (let j = 1; j <= n; j++) p = C.add(C.mul(p, zi), [a[j], 0]);
      let q = [1, 0]; z.forEach((zj, j) => { if (j !== i) q = C.mul(q, C.sub(zi, zj)); });
      if (C.abs(q) < 1e-300) q = [1e-12, 0];
      return C.sub(zi, C.div(p, q));
    });
    return z.map(r => [r[0], Math.abs(r[1]) < 1e-9 ? 0 : r[1]]).sort((p, q) => C.abs(q) - C.abs(p) || q[1] - p[1]);
  }
  // k-bonacci: x^k - x^(k-1) - ... - 1
  const kRoots = k => polyRoots([1, ...Array(k).fill(-1)]);
  // complex Gaussian elimination, A is n×n of [re,im], b is n of [re,im]
  function solveComplex(A, b) {
    const n = b.length, m = A.map((r, i) => [...r.map(x => [...x]), [...b[i]]]);
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (C.abs(m[r][c]) > C.abs(m[p][c])) p = r;
      [m[c], m[p]] = [m[p], m[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const f = C.div(m[r][c], m[c][c]); for (let j = c; j <= n; j++) m[r][j] = C.sub(m[r][j], C.mul(f, m[c][j])); }
    }
    return m.map((r, i) => C.div(r[n], r[i]));
  }

  // ---------- the tribonacci constants (closed form) ----------
  const tau = (1 + Math.cbrt(19 + 3 * Math.sqrt(33)) + Math.cbrt(19 - 3 * Math.sqrt(33))) / 3;
  const muRe = (1 - tau) / 2, muIm = Math.sqrt(1 / tau - muRe * muRe);
  const TRIB = {
    tau, mu: [muRe, muIm], absMu: 1 / Math.sqrt(tau), argMu: Math.atan2(muIm, muRe),
    rapidity: 1.5 * Math.log(tau),              // ln |τ/μ| = boost rapidity per step
    ratio: Math.pow(tau, 1.5),                  // growing/turning size ratio per step
    stepsPerTurn: TAU / Math.atan2(muIm, muRe)
  };
  TRIB.speed = Math.tanh(TRIB.rapidity);       // 0.723 c
  TRIB.pitch = TRIB.argMu / TRIB.rapidity;     // radians of turn per unit of log-balance: 2.381

  // ---------- reduced motion ----------
  const reducedMotion = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- small UI helpers ----------
  // bindRange(id, fn): calls fn(number) on input, then the optional after().
  function bindRange(id, fn, after) { const el = $(id); el.addEventListener("input", e => { fn(parseFloat(e.target.value)); after && after(); }); return el; }
  // readouts(el, rows): rows are [label, value] or ["h", heading]
  function readouts(el, rows) {
    el.innerHTML = rows.map(([a, v]) => a === "h" ? `<div class="h">${v}</div>` : `<div class="k">${a}</div><div class="v">${v}</div>`).join("");
  }
  function toggleFullscreen() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }

  window.CC = { TAU, $, clamp, fmt, deg, COL, rgba, mix, rateColor, fit, line, poly, dot, text, frame2D, axes,
    projector, attachRotate, C, polyRoots, kRoots, solveComplex, TRIB, reducedMotion, bindRange, readouts, toggleFullscreen };
})();
