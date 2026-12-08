/* Confluence Cosmology hub: navigation, teaching card, notes, ledger, references and map.
   Content lives in hub/content/*.js (classic scripts that define global constants):
     CH, lessons, firstReadings, walkthroughs, story, sharedTerms, chapterTerms, CONTROLS,
     LEDGER, LEDGER_GROUPS, NODES, EDGES, REFERENCES, and the chapter widgets in experiments.js.
   Explorers are loaded by src (also from file://) and receive presets through lib/bridge.js. */
"use strict";
const $ = id => document.getElementById(id);
const T = (c, s) => `<span class="tag t-${c}">${s}</span>`;
const LBL = { der: "derived", ass: "assumed", tst: "tested", ref: "refuted", opn: "open", std: "standard physics" };

/* ------------------------------------------------------------------ chapters */
const chapterIndex = id => CH.findIndex(c => c.id === id);
const mainChapters = CH.filter(c => !c.side && !c.parent);
const chapterNumbers = Object.fromEntries(mainChapters.filter(c => !c.unnumbered && (!c.kind || c.kind === "map")).map((c, i) => [c.id, i]));
const chapterLabel = c => c.side || chapterNumbers[c.parent || c.id] == null ? c.title : `${chapterNumbers[c.parent || c.id]}. ${c.title}`;
const sideRoutes = id => CH.filter(c => c.side === id);
function adjacentChapter(i, direction) {
  if (i < 0) return direction > 0 ? 0 : -1;
  const c = CH[i];
  if (c.side) {
    const sibs = sideRoutes(c.side), k = sibs.indexOf(c);
    if (direction < 0) return k > 0 ? chapterIndex(sibs[k - 1].id) : chapterIndex(c.side);
    return k < sibs.length - 1 ? chapterIndex(sibs[k + 1].id) : -1;
  }
  for (let j = i + direction; j >= 0 && j < CH.length; j += direction) if (!CH[j].side) return j;
  return -1;
}

/* ------------------------------------------------------------------ reading level */
const modeNames = { plain: "Plain words", mid: "Explained", math: "With math" };
function storedMode() { try { return localStorage.getItem("confluenceReaderMode"); } catch { return null; } }
const requestedMode = new URLSearchParams(location.hash.slice(1)).get("mode") || storedMode();
let MODE = Object.hasOwn(modeNames, requestedMode) ? requestedMode : "plain";
function modeBar() {
  return '<div class="modes" role="group" aria-label="Reading level">' +
    Object.entries(modeNames).map(([key, name]) =>
      `<button type="button" data-mode="${key}" aria-pressed="${MODE === key}" class="${MODE === key ? "on" : ""}">${name}</button>`).join("") + "</div>";
}

/* ------------------------------------------------------------------ card pieces */
function experimentHTML(c) {
  const lesson = lessons[c.id];
  if (!lesson.presets) return "";
  const buttons = lesson.presets.map(([name], i) => `<button type="button" data-preset="${i}">${name}</button>`);
  return `<div class="guided">${buttons.join("")}<button type="button" data-default>Default</button></div>`;
}
function walkthroughSections(sections) {
  return sections.map(([title, paragraph]) => `<div class="lesson-section"><h4>${title}</h4><p>${paragraph}</p></div>`).join("");
}
function overviewHTML(c) {
  const [question, explanation] = story[c.id];
  return `<div class="lesson-section lesson-overview"><h4>${question}</h4><p>${explanation}</p></div>`;
}
function sofarHTML(c) {
  const m = meaning[c.id]; if (!m) return "";
  const heads = m.heads ? `<p class="headsup"><b>${m.heads[0]}</b> ${m.heads[1]}</p>` : "";
  if (!m.sofar || c.kind === "map") return heads;
  return `<p class="sofar"><b>The story so far.</b> ${m.sofar}</p>${heads}`;
}
function meaningHTML(c) {
  const m = meaning[c.id]; if (!m) return "";
  const arg = c.kind === "map" ? `<div class="lesson-section argument"><h4>The whole argument</h4><ol>${ARGUMENT.map(([t, ...st]) =>
    `<li><span>${t}</span> ${st.map(k => T(k, LBL[k])).join(" ")}</li>`).join("")}</ol></div>` : "";
  return `<div class="lesson-section meaning"><h4>${m.title || "What this means, if the model is right"}${m.title ? "" : " " + T("ass", "interpretation")}</h4><p>${m.means[MODE]}</p></div>
    <div class="lesson-section notmean"><h4>What it doesn’t mean</h4><p>${m.not}</p></div>${arg}`;
}
function definitionsHTML(c, printable = false) {
  const terms = chapterTerms[c.id] || [];
  if (!terms.length) return "";
  const list = `<dl class="term-list">${terms.map(([term, meaning]) => `<div><dt><dfn>${term}</dfn></dt><dd>${meaning}</dd></div>`).join("")}</dl>`;
  return printable ? `<div class="lesson-section"><h4>Definitions</h4>${list}</div>`
    : `<details class="onpage chapter-terms"><summary>Definitions for this chapter</summary>${list}</details>`;
}
function controlsHTML(id) {
  const c = CONTROLS[id];
  if (!c || !c.length) return "";
  return `<div class="ctrls"><h4>What the controls do</h4>${c.map(([n, w]) => `<div class="ctl"><div class="cn">${n}</div><div>${w}</div></div>`).join("")}</div>`;
}
// Chapter widgets (experiments.js) may supply: exercise(printable), connection(), details(), comparison(printable)
const widget = (c, key, ...args) => (WIDGETS[c.id] && WIDGETS[c.id][key]) ? WIDGETS[c.id][key](...args) : "";

function analogyHTML(id) {
  const [title, example, activity] = chapterAnalogies[id];
  return `<section class="teach chapter-analogy"><h4>Analogies</h4><b>${title}</b><p>${example}</p><p>${activity}</p></section>`;
}
function lessonHTML(c, printable = false) {
  const lesson = lessons[c.id], guide = walkthroughs[c.id];
  const experiment = printable ? "" : experimentHTML(c);
  const exerciseHeading = MODE === "plain" ? "Try it" : "Follow the visualization";
  const pictureExercise = `<div class="lesson-section lesson-experiment"><h4>${exerciseHeading}</h4><p>${lesson.look}</p>${experiment}</div>`;
  const custom = widget(c, "exercise", printable);
  const exercise = pictureExercise + custom;
  const connection = widget(c, "connection");
  const comparison = widget(c, "comparison", printable);
  const firstReading = firstReadings[c.id];
  const explanation = `<p class="reader-text">${lesson[MODE]}</p>`;
  const setup = `${firstReading ? `<p class="read-first">${firstReading}</p>` : ""}${walkthroughSections(guide.setup)}`;
  const details = `${widget(c, "details")}${walkthroughSections(guide.read)}`;
  if (MODE === "plain") {
    const heading = c.kind === "map" ? "The idea in a minute" : "What you’re seeing";
    const main = `${exercise}<div class="lesson-section"><h4>${heading}</h4>${explanation}</div>${meaningHTML(c)}`;
    const more = printable ? setup + details : `<details class="onpage lesson-details"><summary>A closer look</summary>${setup}${details}</details>`;
    return `${main}${connection}${more}${comparison}`;
  }
  return `${explanation}${meaningHTML(c)}${setup}${exercise}${connection}${details}${comparison}`;
}
function evidenceLink(id, section = AUDIT_TOPICS[id]) {
  return `<a href="evidence.html#${section}">Derivation and sources</a>`;
}
function readerCard(c, i) {
  const controls = controlsHTML(c.id);
  const nextIndex = adjacentChapter(i, 1), next = CH[nextIndex];
  const group = c.parent || (CH.some(x => x.parent === c.id) ? c.id : null);
  const parts = group ? `<div class="chapter-parts" role="group" aria-label="Views in this chapter">${CH.map((p, index) =>
    (p.id === group || p.parent === group) ? `<button type="button" data-go="${index}" aria-pressed="${i === index}" class="${i === index ? "on" : ""}">${p.part}</button>` : "").join("")}</div>` : "";
  const related = [...sideRoutes(c.parent || c.id), ...(c.related || []).map(id => CH[chapterIndex(id)])];
  const optional = related.length ? `<div class="lesson-section"><h4>Side experiments</h4><div class="guided">${related.map(r =>
    `<button type="button" data-go="${chapterIndex(r.id)}">${r.title}</button>`).join("")}</div></div>` : "";
  const returnIndex = c.side ? chapterIndex(c.side) : -1;
  const nextHeading = next ? (next.parent ? "How the next view builds on this" : next.side ? "Next side experiment" : "How the next chapter builds on this") : c.side ? "Back to the tour" : "Open questions";
  const nextLabel = next ? (next.parent ? next.part : chapterLabel(next)) : "";
  return `<h2>${chapterLabel(c)}</h2>${parts}${sofarHTML(c)}${overviewHTML(c)}${modeBar()}${analogyHTML(c.id)}${definitionsHTML(c)}
    ${lessonHTML(c)}
    ${controls ? `<details class="onpage"><summary>Control reference</summary>${controls}</details>` : ""}
    <p class="hint">${evidenceLink(c.id)}</p>
    ${c.extras ? `<p class="hint extras">${c.extras}</p>` : ""}
    <div class="lesson-section lesson-next"><h4>${nextHeading}</h4><p>${lessons[c.id].next}</p>
    <div class="guided">${next ? `<button type="button" data-go="${nextIndex}">Next: ${nextLabel}</button>` : ""}
    ${c.side ? `<button type="button" data-go="${returnIndex}">Return to ${CH[returnIndex].title}</button>` : ""}</div></div>${optional}`;
}
function notesHTML() {
  return `<div class="notes"><div class="nhead"><h2>Teaching notes</h2><button type="button" onclick="window.print()">Print / save as PDF</button></div>
    ${modeBar()}${CH.map((c, i) => `<section><h3><a data-go="${i}">${chapterLabel(c)}${c.part ? ` · ${c.part}` : ""}</a></h3>
    ${sofarHTML(c)}${overviewHTML(c)}${analogyHTML(c.id)}${lessonHTML(c, true)}${definitionsHTML(c, true)}<p>${lessons[c.id].next}</p><p>${evidenceLink(c.id)}</p></section>`).join("")}</div>`;
}
function setMode(m) {
  MODE = m;
  try { localStorage.setItem("confluenceReaderMode", m); } catch {}
  const container = cur >= 0 ? $("card") : $("inner");
  if (cur >= 0) {
    const terms = container.querySelector(".chapter-terms"), open = terms && terms.open;
    container.innerHTML = readerCard(CH[cur], cur);
    const t2 = container.querySelector(".chapter-terms"); if (t2) t2.open = open;
  } else container.innerHTML = notesHTML();
  container.querySelector(`[data-mode="${m}"]`).focus({ preventScroll: true });
}

/* ------------------------------------------------------------------ explorers and presets */
let loadN = 0, frameReady = false, pendingPreset = null;
function explorerURL(c, forHub = true) {
  return c.src + (forHub ? "?hub=" + (++loadN) : "") + (c.hash ? "#" + c.hash : "");
}
function loadExplorer(c) {
  const frame = $("frame");
  frameReady = false; pendingPreset = null;
  frame.dataset.ch = c.id; frame.title = c.title;
  frame.src = explorerURL(c);
}
function sendPreset(settings) {
  const w = $("frame").contentWindow;
  if (w) w.postMessage({ target: "cc-explorer", type: "preset", settings }, "*");
}
function applyPreset(index) {
  const c = CH[cur];
  if (!c || !lessons[c.id].presets || $("frame").dataset.ch !== c.id) return;
  const settings = lessons[c.id].presets[index][1];
  if (frameReady) sendPreset(settings); else pendingPreset = settings;
}
window.addEventListener("message", e => {
  const d = e.data;
  if (!d || d.source !== "cc-explorer" || e.source !== $("frame").contentWindow) return;
  if (d.type === "ready") { frameReady = true; if (pendingPreset) { sendPreset(pendingPreset); pendingPreset = null; } }
  if (d.type === "applied" && d.missing && d.missing.length) console.warn("[hub] preset ids missing in", CH[cur] && CH[cur].src, d.missing);
});

document.addEventListener("click", event => {
  const b = event.target.closest("button,a");
  if (!b) return;
  if (b.hasAttribute("data-mode")) setMode(b.dataset.mode);
  if (b.closest("#card,.notes,.ledger,.refs") && b.hasAttribute("data-go")) { event.preventDefault(); go(+b.dataset.go); }
  if (b.hasAttribute("data-preset")) { const i = Number(b.dataset.preset); if (WIDGETS[CH[cur].id] && WIDGETS[CH[cur].id].onPreset) WIDGETS[CH[cur].id].onPreset(i); applyPreset(i); }
  if (b.hasAttribute("data-default")) { if (WIDGETS[CH[cur].id] && WIDGETS[CH[cur].id].reset) WIDGETS[CH[cur].id].reset(); loadExplorer(CH[cur]); }
  for (const w of Object.values(WIDGETS)) if (w.onClick) w.onClick(b);
});

/* ------------------------------------------------------------------ ledger and references */
function ledgerHTML() {
  const groups = LEDGER_GROUPS.map(([key, title]) => {
    const rows = LEDGER.filter(r => r[4] === key);
    return `<tr class="group"><td colspan="4">${title}</td></tr>` + rows.map(([claim, s, how, ch, , rev, section]) => {
      const i = chapterIndex(ch);
      return `<tr><td>${claim}${rev ? `<span class="rev">${rev}</span>` : ""}</td><td>${T(s, LBL[s])}</td><td class="hint">${how}</td><td><a href="#ch=${ch}" data-go="${i}">${CH[i].part || chapterLabel(CH[i])}</a><br>${evidenceLink(ch, section)}</td></tr>`;
    }).join("");
  }).join("");
  return `<div class="ledger"><h2>Ledger: what is derived, what is assumed</h2>
  <div class="hint">Claims from the guided tour with links to their evidence and the corresponding explorer. <a href="evidence.html">Read the full audit</a>.</div>
  <div class="legend-row">${Object.entries(LBL).map(([k, v]) => T(k, v)).join("")}</div>
  <div class="summary">${[["solid", "Solid", "follows from the mathematics, or is standard physics"], ["bets", "Bets", "assumptions that turn the mathematics into physics"], ["missing", "Missing", "needed before the model can be tested"], ["retired", "Retired", "tested and dropped"]].map(([k, t, sub]) =>
    `<div class="sum-${k}"><h3>${t}</h3><p class="hint">${sub}</p><ul>${LEDGER_SUMMARY[k].map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>
  <div class="callout"><b>Revised claim.</b> The original size reading was retired. The normalized overlap gives the clock-rate ratio 1/γ when the balance is interpreted as a rapidity. Its square gives the normalized bounce density when the balance is identified with the free-scalar clock.</div>
  <table><thead><tr><th>Claim</th><th>Status</th><th>How</th><th>See</th></tr></thead><tbody>${groups}</tbody></table></div>`;
}
function refsHTML() {
  return `<div class="refs"><h2>References and further reading</h2>
    <p class="hint"><a href="evidence.html">Read the derivations, evidence notes and reproduction commands</a>. The bibliography gives a locator and the claim each source supports.</p>
    ${referenceListHTML()}</div>`;
}

/* ------------------------------------------------------------------ concept map */
const CC = { der: "#7fd69a", ass: "#f0b35a", tst: "#7cc4ff", ref: "#ef7f7f", opn: "#c59bff", std: "#9fb4ff" };
let mapHover = -1, mapT0 = performance.now(), mapBoxes = [], mapRunning = false;
function drawMap(now) {
  const c = $("map");
  const d = devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
  if (w < 40 || h < 40) return;          // hidden (notes, print, collapsed): nothing to draw
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
  const t = (now - mapT0) / 1000;
  g.save(); g.translate(w * .5, h * .5); g.strokeStyle = "rgba(241,211,107,0.06)"; g.lineWidth = 1.2; g.beginPath();
  for (let i = 0; i <= 900; i++) { const a = i * 0.06 + t * 0.15, r = 4 + i * 0.55 * (Math.min(w, h) / 900); const x = r * Math.cos(a), y = r * Math.sin(a) * 0.62; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke(); g.restore();
  const P = k => { const n = NODES.find(n => n.k === k); return [n.x * w, n.y * h]; };
  EDGES.forEach(([a, b], ei) => {
    const [x1, y1] = P(a), [x2, y2] = P(b);
    const hl = mapHover >= 0 && (NODES[mapHover].k === a || NODES[mapHover].k === b);
    g.strokeStyle = hl ? "rgba(241,211,107,0.55)" : "rgba(140,155,190,0.22)"; g.lineWidth = hl ? 1.8 : 1.2;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    for (let k = 0; k < 3; k++) {
      const f = ((t * 0.22 + k / 3 + ei * 0.137) % 1); const x = x1 + (x2 - x1) * f, y = y1 + (y2 - y1) * f;
      g.beginPath(); g.arc(x, y, hl ? 2.6 : 1.9, 0, Math.PI * 2); g.fillStyle = hl ? "rgba(241,211,107,0.95)" : "rgba(200,210,240,0.55)"; g.fill();
    }
  });
  mapBoxes = [];
  NODES.forEach((n, i) => {
    const [x, y] = [n.x * w, n.y * h]; g.font = "600 13px system-ui"; const tw = g.measureText(n.t).width;
    g.font = "11.5px system-ui"; const sw = g.measureText(n.s).width; const bw = Math.max(tw, sw) + 24, bh = 42;
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.6 + i); const col = CC[n.c];
    g.fillStyle = i === mapHover ? "#16203a" : "#0d1322"; g.strokeStyle = col; g.lineWidth = i === mapHover ? 2.2 : 1.2;
    g.shadowColor = col; g.shadowBlur = i === mapHover ? 16 : 4 + 4 * pulse;
    const rx = x - bw / 2, ry = y - bh / 2; g.beginPath(); g.roundRect ? g.roundRect(rx, ry, bw, bh, 9) : g.rect(rx, ry, bw, bh); g.fill();
    if (n.c === "ref") g.setLineDash([4, 3]); g.stroke(); g.setLineDash([]); g.shadowBlur = 0;
    g.textAlign = "center"; g.fillStyle = "#eef1f8"; g.font = "600 13px system-ui"; g.fillText(n.t, x, y - 3);
    g.fillStyle = col; g.font = "11.5px system-ui"; g.fillText(n.s, x, y + 13);
    mapBoxes.push([rx, ry, bw, bh, i]);
  });
  g.textAlign = "left"; g.fillStyle = "#69728a"; g.font = "12px system-ui";
  g.fillText("Click a box to open its chapter.  Colours: green derived · amber assumed · blue standard physics · red dashed refuted · violet open", 16, h - 14);
}
function animateMap(now) {
  if ($("map").style.display === "none") { mapRunning = false; return; }
  drawMap(now); requestAnimationFrame(animateMap);
}
function startMap() { if (!mapRunning) { mapRunning = true; requestAnimationFrame(animateMap); } }
function mapHit(e) {
  const r = $("map").getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  for (const [bx, by, bw, bh, i] of mapBoxes) if (x >= bx && x <= bx + bw && y >= by && y <= by + bh) return i;
  return -1;
}
$("map").addEventListener("mousemove", e => { mapHover = mapHit(e); $("map").style.cursor = mapHover >= 0 ? "pointer" : "default"; });
$("map").addEventListener("click", e => { const i = mapHit(e); if (i >= 0) go(chapterIndex(NODES[i].ch)); });

/* ------------------------------------------------------------------ navigation */
let cur = -1; const seen = new Set();
function buildNav() {
  let h = "", act = "";
  CH.forEach((c, i) => {
    if (c.parent) return;
    if (c.act !== act) { act = c.act; h += `<div class="act">${act}</div>`; }
    const n = chapterNumbers[c.id];
    h += `<a href="#ch=${c.id}" data-i="${i}" id="nav${i}" class="${c.side ? "side-route" : ""}">${n == null ? "" : `<span class="n">${n}</span>`}<span>${c.title}</span></a>`;
  });
  $("nav").innerHTML = h;
  $("nav").querySelectorAll("a").forEach(a => a.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); go(+a.dataset.i);
  });
}
function updateTourButtons() {
  $("prev").disabled = adjacentChapter(cur, -1) < 0;
  $("next").disabled = adjacentChapter(cur, 1) < 0;
}
function showStage(kind) {
  $("map").style.display = kind === "map" ? "block" : "none";
  $("inner").style.display = kind === "inner" ? "block" : "none";
  $("frameWrap").style.display = kind === "frame" ? "block" : "none";
  if (kind !== "frame") { $("frame").src = "about:blank"; $("frame").dataset.ch = ""; frameReady = false; }
  if (kind === "map") startMap();
}
let pending = -1;                       // chapter a go() is fading toward, so quick presses chain
const here = () => pending >= 0 ? pending : cur;
function go(i) {
  if (!CH[i] || i === here()) return;
  const c = CH[i], st = $("stage"); if (cur >= 0) st.classList.add("fade");
  pending = i;
  setTimeout(() => {
    if (pending !== i) return;           // superseded by a later go()
    pending = -1; cur = i; history.replaceState(null, "", "#ch=" + c.id);
    if (WIDGETS[c.id] && WIDGETS[c.id].enter) WIDGETS[c.id].enter();
    const navIndex = c.parent ? chapterIndex(c.parent) : i;
    seen.add(navIndex);
    document.querySelectorAll("nav a").forEach(a => {
      const k = +a.dataset.i;
      a.classList.toggle("cur", k === navIndex);
      a.classList.toggle("seen", seen.has(k) && k !== navIndex);
      if (k === navIndex) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    $("nav" + navIndex).scrollIntoView({ block: "nearest" });
    $("crumb").textContent = `${c.act} · ${chapterLabel(c)}${c.part ? ` · ${c.part}` : ""}`;
    updateTourButtons();
    if (c.src) { showStage("frame"); loadExplorer(c); }
    else if (c.kind === "map") showStage("map");
    else {
      showStage("inner");
      $("inner").innerHTML = c.kind === "ledger" ? ledgerHTML() : refsHTML();
      $("inner").scrollTop = 0;
    }
    $("openBtn").disabled = !c.src;
    $("card").innerHTML = readerCard(c, i);
    $("card").scrollTop = 0;
    layout(); st.classList.remove("fade");
  }, cur < 0 ? 0 : 300);
}
function showNotes(instant) {
  pending = -1;
  const st = $("stage"); if (cur >= 0 && instant !== true) st.classList.add("fade");
  setTimeout(() => {
    cur = -1; history.replaceState(null, "", "#notes");
    updateTourButtons();
    document.querySelectorAll("nav a").forEach(a => { a.classList.remove("cur"); a.removeAttribute("aria-current"); });
    $("crumb").textContent = "Teaching notes · the whole tour";
    showStage("inner"); $("inner").innerHTML = notesHTML(); $("inner").scrollTop = 0;
    $("openBtn").disabled = true;
    $("card").innerHTML = `<h2>Teaching notes</h2><p class="lead">Every chapter’s notes on one page.</p><p>Use <b>Print / save as PDF</b> for a handout: the printout contains only the notes, in black on white.</p><p class="hint">Click any chapter title, or use the list on the left, to go back to the live tour.</p>`;
    st.classList.remove("fade");
  }, instant === true ? 0 : 300);
}
$("notesBtn").onclick = () => showNotes();
$("prev").onclick = () => go(adjacentChapter(here(), -1));
$("next").onclick = () => go(adjacentChapter(here(), 1));
$("openBtn").onclick = () => { const c = CH[cur]; if (c && c.src) window.open(explorerURL(c, false), "_blank", "noopener"); };

/* ------------------------------------------------------------------ layout / fit */
const PAGE_W = 1400;
let fitOn = true;
function layout() {
  const m = $("main"), W = m.clientWidth, H = m.clientHeight, f = $("frame"), wrap = $("frameWrap");
  const pageWidth = CH[cur]?.fitWidth || PAGE_W;
  if (fitOn && W < pageWidth) { const s = W / pageWidth; wrap.style.transform = `scale(${s})`; f.style.width = pageWidth + "px"; f.style.height = (H / s) + "px"; }
  else { wrap.style.transform = "none"; f.style.width = W + "px"; f.style.height = H + "px"; }
}
window.addEventListener("resize", layout);
$("fitBtn").onclick = () => { fitOn = !fitOn; $("fitBtn").classList.toggle("on", fitOn); layout(); };
function toggleCard() { const a = $("app"); a.classList.remove("focus"); a.classList.toggle("nocard"); $("cardBtn").classList.toggle("on", !a.classList.contains("nocard")); $("focusBtn").classList.remove("on"); setTimeout(layout, 0); }
function toggleFocus() { const a = $("app"); a.classList.toggle("focus"); $("focusBtn").classList.toggle("on", a.classList.contains("focus")); setTimeout(layout, 0); }
$("cardBtn").onclick = toggleCard; $("focusBtn").onclick = toggleFocus; $("cardBtn").classList.add("on");

/* ------------------------------------------------------------------ keys + start */
document.addEventListener("keydown", e => {
  if (["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "ArrowRight") go(adjacentChapter(here(), 1)); else if (e.key === "ArrowLeft") go(adjacentChapter(here(), -1));
  else if (e.key === "c" || e.key === "C") toggleCard(); else if (e.key === "n" || e.key === "N") showNotes(true); else if (e.key === "f" || e.key === "F") toggleFocus();
});
buildNav();
{
  const m = location.hash.match(/ch=(\w+)/), i = m ? chapterIndex(m[1]) : 0;
  if (location.hash.startsWith("#notes")) { go(0); setTimeout(() => showNotes(true), 50); } else go(i < 0 ? 0 : i);
}
