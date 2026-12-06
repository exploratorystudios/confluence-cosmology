/* Chapter widgets: interactive pieces that live in the teaching card rather than in an explorer.
   Each entry may define exercise(printable), connection(), details(), comparison(printable),
   onPreset(i), reset(), enter() and onClick(button). They read the global MODE. */
"use strict";

/* ---------- ladder: what a phase flip changes (Fibonacci weights as amplitudes) ---------- */
const flipDescription = {
  plain: "Start with two equal parts pointing the same way. At each step, one part flips. The first bar keeps both strengths equal, like the pure flip rule. The second also lets one grow and the other shrink by the Fibonacci rule. Can you predict which bar will still swing all the way back to 100% on step two?",
  mid: "Both examples start at the + state and measure in the +/− basis. A Z gate flips one sign and preserves equal weights. For the second bar we treat the Fibonacci components as amplitudes and normalize them at each step. As one comes to dominate, the interference weakens and the + probability approaches 50%. The balance has progressed, but the phase can still only flip.",
  math: "Start with equal eigenmode coefficients. After n steps use u = Φⁿ and v = (−1/Φ)ⁿ, normalize by √(u² + v²), and project onto |+⟩: P(+) = (u + v)²/[2(u² + v²)]. The phase-only comparison uses u = 1, v = (−1)ⁿ. The Fibonacci rescaling is non-unitary and would need a physical mechanism to describe a quantum process."
};
let flipStep = 0;
const lastFlipStep = 8;
function flipReadingHTML() {
  const phi = (1 + Math.sqrt(5)) / 2, u = phi ** flipStep, v = (-1 / phi) ** flipStep;
  const phaseOnly = flipStep % 2 === 0 ? 1 : 0, fibonacci = (u + v) ** 2 / (2 * (u * u + v * v));
  const bar = (label, p, style) => { const pct = (100 * p).toFixed(1) + "%"; return `<label class="flip-bar ${style}"><span>${label}</span><strong>${pct}</strong><meter min="0" max="1" value="${p}">${pct}</meter></label>`; };
  return `<p><b>Step ${flipStep}</b> · relative phase ${phaseOnly ? 0 : 180}°</p>${bar("Pure flip · chance of +", phaseOnly, "flip-only")}${bar("Fibonacci weights · chance of +", fibonacci, "flip-fibonacci")}`;
}
function showFlipReading() {
  const el = $("flip-reading"); if (!el) return;
  el.innerHTML = flipReadingHTML();
  $("card").querySelector('[data-flip="-1"]').disabled = flipStep === 0;
  $("card").querySelector('[data-flip="1"]').disabled = flipStep === lastFlipStep;
}

/* ---------- trib: count the histories ---------- */
let historyCutoff = 3;
function historyRecords(checks) { let r = [""]; for (let i = 0; i < checks; i++) r = r.flatMap(x => [x + "C", x + "Q"]); return r; }
function historyReadingHTML(cutoff) {
  const stop = "Q".repeat(cutoff), survives = r => !r.includes(stop);
  const sample = historyRecords(3), count = sample.filter(survives).length;
  const counts = Array.from({ length: 7 }, (_, n) => historyRecords(n).filter(survives).length);
  return `<p><b>${count} of ${sample.length}</b> records survive three checks with a cutoff of ${cutoff}.</p>
    <ul class="history-records" aria-label="All eight records after three checks">${sample.map(r => { const k = survives(r); return `<li class="${k ? "kept" : "ended"}"><b>${r}</b><small>${k ? "Survives" : "Ends"}</small></li>`; }).join("")}</ul>
    <p>Surviving records after 0 through 6 checks<br><strong class="history-counts">${counts.join(" · ")}</strong></p>`;
}
function setHistoryCutoff(cutoff) {
  historyCutoff = cutoff;
  const el = $("history-reading"); if (!el) return;
  el.innerHTML = historyReadingHTML(cutoff);
  $("card").querySelectorAll("[data-cutoff]").forEach(b => { const on = Number(b.dataset.cutoff) === cutoff; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
}

const WIDGETS = {
  ladder: {
    comparison(printable) {
      if (printable) return walkthroughSections([["What a phase flip changes", flipDescription[MODE] + " At step one the two probabilities are 0% and 16.7%. At step two they are 100% and 64.3%."]]);
      return `<section class="teach flip-experiment"><h4>What a phase flip changes</h4><p>${flipDescription[MODE]}</p>
        <div id="flip-reading" aria-live="polite" aria-atomic="true">${flipReadingHTML()}</div>
        <div class="guided"><button type="button" data-flip="-1" ${flipStep === 0 ? "disabled" : ""}>Step back</button>
        <button type="button" data-flip="1" ${flipStep === lastFlipStep ? "disabled" : ""}>Step forward</button>
        <button type="button" data-flip="0" aria-label="Restore the phase comparison to step zero">Default</button></div>
        <p class="hint">Both bars start at equal strength. Treating the two patterns as primordial quantum amplitudes is a hypothesis.</p></section>`;
    },
    reset() { flipStep = 0; showFlipReading(); },
    enter() { flipStep = 0; },
    onClick(b) {
      if (!b.hasAttribute("data-flip")) return;
      const d = Number(b.dataset.flip);
      flipStep = d ? Math.max(0, Math.min(lastFlipStep, flipStep + d)) : 0;
      showFlipReading();
    }
  },

  trib: {
    exercise(printable) {
      const options = printable ? "" : `<fieldset class="history-options"><legend>End the record after</legend><div class="guided">
        ${[2, 3, 4].map(n => `<button type="button" data-cutoff="${n}" class="${n === historyCutoff ? "on" : ""}" aria-pressed="${n === historyCutoff}">${n} quiet in a row</button>`).join("")}</div></fieldset>`;
      return `<div class="lesson-section lesson-experiment"><h4>Count the histories</h4>
        <p><b>C</b> is a click and <b>Q</b> is a quiet result. A click resets the streak. The cutoff is how many quiet results in a row end a history.</p>
        ${options}<div ${printable ? "" : 'id="history-reading" aria-live="polite"'}>${historyReadingHTML(printable ? 3 : historyCutoff)}</div></div>`;
    },
    connection() {
      const proof = MODE === "math" ? `<p>For a cutoff of three, the count vector stores records ending with zero, one, or two quiet results. Its update is <code>C = [[1,1,1],[1,0,0],[0,1,0]]</code>, so the total obeys <code>Nₙ = Nₙ₋₁ + Nₙ₋₂ + Nₙ₋₃</code>. With equally weighted outcomes the surviving probability is Nₙ/2ⁿ.</p>
        <p>The same matrix gives a coherent quantum implementation. Take K = C/2 and L = √(I − K†K). The largest eigenvalue of K†K is (2 + √3)/4, below 1, so L exists and K†K + L†L = I. The K branch gives 2⁻ⁿCⁿ, with probability ‖Kⁿψ‖² for a starting state ψ.</p>` : "";
      return `<div class="lesson-section"><h4>How this connects to collapse</h4>
        <p><b>Collapse</b> here means updating a quantum state for a particular measurement outcome. A partial measurement can shift the balance between two waves while their angle keeps turning. That combination has been observed in a laboratory qubit. <a href="https://doi.org/10.1126/science.1126475" target="_blank" rel="noopener">Katz et al., Science</a></p>
        <p>The three-result cutoff gives the same update as the tribonacci rule: one part grows and the other turns. This is a second route to the rule found in the ladder chapter. The primordial model still needs to explain what could keep such a record and why it would have this cutoff.</p>${proof}</div>`;
    },
    onPreset(i) { const kk = lessons.trib.presets[i][1].kk; if (kk) setHistoryCutoff(Number(kk)); },
    reset() { setHistoryCutoff(3); },
    enter() { historyCutoff = 3; },
    onClick(b) {
      if (!b.hasAttribute("data-cutoff")) return;
      const cutoff = Number(b.dataset.cutoff);
      setHistoryCutoff(cutoff);
      applyPreset(cutoff === 4 ? 3 : cutoff - 2);
    }
  },

  turn: {
    details() {
      return `<div class="lesson-section number-walkthrough"><h4>Where the numbers come from</h4>
        <table class="lesson-numbers"><caption>Expected readings with the two tribonacci step presets</caption>
          <thead><tr><th scope="col">Reading</th><th scope="col">Step 0</th><th scope="col">Step 1</th></tr></thead>
          <tbody>
            <tr><th scope="row">Angle between arrows</th><td>0°</td><td>124.7°</td></tr>
            <tr><th scope="row">Arrow lengths (growing / turning)</th><td>0.707 / 0.707</td><td>0.928 / 0.372</td></tr>
            <tr><th scope="row">Overlap</th><td>0.500</td><td>0.345</td></tr>
            <tr><th scope="row">Contrast = clock rate 1/γ</th><td>1.000</td><td>0.691</td></tr>
            <tr><th scope="row">Alignment multiplier</th><td>2.00</td><td>0.431</td></tr>
            <tr><th scope="row">Phase-weighted overlap w</th><td><b>1.00</b></td><td><b>0.149</b></td></tr>
          </tbody>
        </table>
        <p><b>Arrow lengths are amplitudes.</b> Their squares are the shares: 50% / 50% at step 0, about 86% / 14% at step 1. Multiplying the lengths gives the overlap; doubling it gives the contrast, sech β.</p>
        <p><b>One step is one boost.</b> From step 0 to step 1 the balance moves by 0.914, the rapidity of one tribonacci step, so the contrast falls from 1 to sech 0.914 = 0.691. A clock moving at 0.723c ticks at that rate.</p>
        <details class="onpage"><summary>Other readouts and labels</summary>
          <p><b>Phase cycle number</b> groups angles into turns. <b>Full width above cutoff</b> counts how many rule steps span the shaded window: about 8.56 at a cutoff of 0.02.</p>
          <p><b>Dotted gold line</b> is twice the overlap at each slice. <b>Pinches</b> are where the solid curve drops to zero inside the displayed window. The phasor panel also shows the summed arrow’s squared length |ψ|², which measures the combined wave.</p>
        </details></div>`;
    }
  }
};
