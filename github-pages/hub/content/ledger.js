/* The ledger: [claim, status, how, chapter id, group, optional revision note].
   Status: der derived · ass assumed · std standard physics · tst tested · ref refuted · opn open. */
"use strict";
const LEDGER_GROUPS = [
  ["core", "Two timeless modes"],
  ["rule", "The rule: two to flip, three to flow"],
  ["lorentz", "The light-cone reading and the loop"],
  ["bounce", "The confluence as a bounce"],
  ["matter", "Matter"],
  ["retired", "Tested and refuted"],
  ["open", "Open questions"]
];
const LEDGER = [
  ["Space and time come from the relationship between two primordial modes", "ass", "the central hypothesis", "map", "core"],
  ["Interference follows 1 + cos θ and probabilities total 100%", "std", "standard quantum mechanics", "qphase", "core"],
  ["The two modes are precursors of matter and energy", "ass", "a label: nothing in the mathematics picks which mode is which", "qphase", "core"],
  ["Two counter-rotating modes make 2ℓ lobes with contrast sech β", "std", "superposition of ±ℓ angular modes; ⟨L_z⟩ = −ℓħ tanh β", "orbit", "core"],
  ["Tribonacci has the structure of a decaying two-level beat, pitch 2.381", "der", "turn per step arg μ over log-balance change per step 1.5 ln τ", "orbit", "core"],
  ["Neutral kaons show the same beat structure, pitch 0.950", "std", "Δm/(ΔΓ/2) from measured kaon parameters", "orbit", "core"],
  ["Normalized modes have overlap 2AₘAₑ = sech β", "der", "from Aₘ² + Aₑ² = 1", "turn", "core"],
  ["The overlap is read as a density and as a clock rate", "ass", "an identification, supported by the exact identities in the light-cone and bounce chapters", "turn", "core", "Replaces the original reading of the phase-weighted overlap as the size of space."],
  ["Shares Aₘ² + Aₑ² = 1 by construction", "der", "normalization", "some", "core"],
  ["0 stands for zero extent, 1 for the fixed budget", "ass", "an interpretation laid on the arithmetic", "some", "core"],

  ["A two-term rule can only flip its second pattern", "der", "a real negative root turns by exactly 180°", "ladder", "rule"],
  ["Three terms is the minimum to turn and progress at once", "der", "a turn needs a conjugate pair, which has equal sizes; a change of balance needs a third root", "ladder", "rule"],
  ["Only k = 3 has one growing root and one turning pair with nothing extra", "der", "roots of xᵏ − xᵏ⁻¹ − … − 1 for k = 2 to 7", "ladder", "rule"],
  ["The merge: roots collide at −1/3 when ε = 5/27, the turn is born at 180° and opens to 124.69°", "der", "discriminant 5 − 22ε − 27ε² vanishes; a forced exceptional point", "ladder", "rule"],
  ["det = ε: irreversible at ε = 0, reversible and orientation-keeping at ε = 1", "der", "product of the roots", "ladder", "rule"],
  ["A three-result cutoff gives tribonacci counts", "der", "surviving records end in C, CQ or CQQ", "trib", "rule"],
  ["End a history after three quiet results", "ass", "the chosen cutoff", "trib", "rule"],
  ["τ = 1.83929, |μ| = 1/√τ = 0.73735, arg μ = 124.69°", "der", "roots of λ³ − λ² − λ − 1", "trib", "rule"],
  ["A changing balance distinguishes repeated phase readings", "der", "the balance is monotonic when the profiles differ", "spiral", "rule"],
  ["A periodic clock needs a second, non-periodic reading", "std", "windings of a periodic clock give no invariant observables (Chataignier, Höhn et al.)", "spiral", "rule"],
  ["Every rule number = growing part + turning part; their ratio changes ×τ^1.5 per step", "der", "eigen-decomposition of the rule", "bridge", "rule"],
  ["Treat the two parts as normalized, interfering modes", "ass", "the link from the rule to the wave picture", "bridge", "rule"],
  ["Overlap window 8.56 steps above 0.02; one pinch per 2.887 steps", "der", "½ sech(1.5 ln τ · n) and 360°/124.69°", "turn", "rule"],
  ["The three-number state length dips (smoothed minimum −0.50, raw −1.39)", "der", "different components dominate the two tails", "bounce", "rule"],

  ["Each normalized mode pair is a light-ray direction: z = tanh β, sideways sech β", "der", "spinor to null vector, t² = |x|²", "spinor", "lorentz"],
  ["One step is a Lorentz transformation: boost 0.914 (0.723c) plus rotation 124.69°", "der", "ζ → (μ/τ)ζ with matrix in SL(2,C)", "spinor", "lorentz"],
  ["The balance is a rapidity and the overlap is 1/γ", "der", "follows from the two rows above", "spinor", "lorentz"],
  ["Consecutive rays give m² growing by exactly τ per step", "der", "4|a₁b₂ − a₂b₁|² ∝ |τμ|²ⁿ = τⁿ", "spinor", "lorentz"],
  ["The primordial modes are a spinor of our spacetime", "ass", "the identification that turns the identities above into physics", "spinor", "lorentz"],
  ["Mass is an inner time, m² = t² − |x|²; for light the three space numbers fix t", "ass", "a reading of invariant mass", "spinor", "lorentz"],

  ["Each step is a rotation that repeats (elliptic) times a boost that never repeats (hyperbolic): a loxodromic spiral", "der", "the SL(2,C) step factors about one axis", "loop", "lorentz"],
  ["The tribonacci word winds through a bounded 2D shape and never repeats; the piece before each 1 is the whole shape turned 124.69° and shrunk to 0.737", "der", "Rauzy (1982); z(σ(u)) = μ z(u)", "loop", "lorentz"],
  ["The history count grows by ln τ per step and the boost is exactly 1.5 times that", "der", "det = 1 gives |μ|² = 1/τ, so ln τ − ln|μ| = 1.5 ln τ", "loop", "lorentz"],
  ["Each phase turn is a scaled copy of the last: overlap × 0.0714 per turn away from the bounce", "der", "e^(−2π × 0.914/2.176)", "loop", "lorentz"],
  ["The boost is the production of history", "ass", "an interpretation of the 1.5 identity", "loop", "lorentz"],
  ["The realm outside the universe is the 2D loop of relative phase", "ass", "a reading; the sphere and torus are state spaces, not places", "loop", "lorentz"],

  ["A massless-field universe has expanding and contracting Wheeler–DeWitt branches", "std", "a wave equation in ln a and φ", "clocks", "bounce"],
  ["Loop quantum cosmology joins them: v = v_B cosh φ, ρ = ρ꜀ sech² φ", "std", "effective LQC equations", "clocks", "bounce"],
  ["(Overlap)² is exactly the LQC density profile when β is the field clock", "der", "1/(AₘAₑ) = 2 cosh β", "clocks", "bounce"],
  ["The size clock runs at tanh β; the inverse rate passes through 1/0 at the bounce", "der", "d ln cosh φ / dφ = tanh φ", "clocks", "bounce"],
  ["field² = size² + (sech β · field)²", "der", "tanh² + sech² = 1", "clocks", "bounce"],
  ["Both sides grow away from the bounce: two arrows of time", "ass", "the Janus reading, used by Kiefer–Zeh and Barbour et al., disputed by Zeh", "clocks", "bounce"],
  ["Tribonacci ratios pass through +1/0, 0/0, 0/1, −1/0; Fibonacci only +1/0 and 0/1", "der", "extended sequences; tribonacci zeros at n = 0, 1, −3, −16", "clocks", "bounce"],
  ["Kept as a pair [cosh β : sinh β], the clock rate passes smoothly through the single point +1/0; both sides of the bounce share it, and −1/0 is never reached", "der", "oriented projective line: pairs up to positive scaling; cosh β > 0", "clocks", "bounce", "Revises the earlier reading that +∞ and −∞ are the two sides’ limits. The jump between them appears only after dividing."],
  ["The bounce is the size clock reversing while the field clock runs on; −1/0 would mean the field clock reverses", "ass", "an interpretation of the two oriented infinities", "clocks", "bounce"],
  ["The full tribonacci state never vanishes, so its direction is defined at every step; the 0/0 at n = 0 exists only in a two-number ratio", "der", "the rule is invertible, so a nonzero state stays nonzero; integer states keep length ≥ 1", "clocks", "bounce"],
  ["At a zero-size bounce the pair (ȧ, a) genuinely jumps from −1/0 to +1/0", "der", "|sin ωt| has a kink where a = 0, so ȧ changes sign while a = 0", "bnc", "bounce"],
  ["The cyclic law is the Simple Harmonic Universe, which is quantum unstable", "std", "arXiv 1109.0282 and 1110.4096", "cyclic", "bounce"],
  ["The phase rate near cancellation diverges with opposite signs on the two sides", "der", "(ωₘAₘ − ωₑAₑ)/(Aₘ − Aₑ) at opposition", "pinch", "bounce"],

  ["Step = ½ ln τ e-folds of size with det = 1: constant mass and a ∝ t^0.667", "der", "numerical solution; RK4 and scipy LSODA agree", "matter", "matter"],
  ["Step = a fixed field tick: mass fades and a ∝ t^0.50, no matter era", "der", "same calculation", "matter", "matter"],
  ["Physical mass changes by det^(2/3) per step", "der", "(λρ²)^(2/3) for growth λ and pair size ρ", "matter", "matter"],
  ["One rule step is Δ ln a = ½ ln τ", "ass", "the calibration that gives a matter era", "matter", "matter"],

  ["The phase-weighted overlap is the size of space", "ref", "it peaks where LQC’s density peaks and the volume is smallest", "turn", "retired", "The project’s founding reading; retired in this version."],
  ["Tetranacci supplies the fourth dimension of general relativity", "ref", "its 4×4 rule preserves no metric, even up to scale", "ladder", "retired"],
  ["Tetranacci’s extra flip supplies mass", "ref", "the flip pattern fades by 0.402 per step relative to growth and its pair invariant is erratic", "matter", "retired"],
  ["The rule’s 3×3 matrix preserves a spacetime metric", "ref", "it preserves no quadratic form; the Lorentz structure lives on the two-mode ratio", "spinor", "retired"],
  ["The size of the universe cycles forever", "ref", "the cyclic law is the unstable Simple Harmonic Universe, and an exact cycle keeps no record and no arrow", "loop", "retired"],
  ["The vortex view converts tribonacci to Fibonacci", "ref", "ratios and angles stay tribonacci", "trib", "retired"],

  ["Why would a rule step count e-folds of size?", "opn", "the main missing mechanism", "matter", "open"],
  ["What drives the merge from ε = 0 to ε = 1?", "opn", "no dynamics for ε yet", "ladder", "open"],
  ["What could keep a three-result record, and why that cutoff?", "opn", "needed for the counting route to tribonacci", "trib", "open"],
  ["Which frame is the cosmic rest frame for the pair mass?", "opn", "the confluence frame and the covariant frame give different answers", "spinor", "open"],
  ["Is the definiteness arrow (|β| grows, the overlap falls) tied to entropy?", "opn", "both sides become more one-sided away from the confluence", "clocks", "open"],
  ["A radiation era, dark energy, and matter’s starting share", "opn", "not modeled", "matter", "open"],
  ["Did the phase leave a ripple? Estimate: ω = 7.14 per e-fold of size (14.3 per ln k in a matter era, 3.57 in a stiff era), frequency ÷ damping 2.381", "opn", "the model does not yet fix the amplitude or where in k it sits; Planck and DESI allow about 3%", "loop", "open"],
  ["Is the outside a separate stage, or the same spiral read with the lap count ignored?", "opn", "the second needs no extra mechanism", "loop", "open"],
  ["What observation could test the model?", "opn", "the ripple estimate is a first candidate once its amplitude is fixed", "ledger", "open"]
];

/* Concept map: x, y as fractions of the stage; c is the status colour key. */
const NODES = [
  { k: "qph", t: "Relative phase", s: "an angle is measurable", x: .12, y: .14, c: "std", ch: "qphase" },
  { k: "pm",  t: "Two timeless modes", s: "the hypothesis", x: .12, y: .45, c: "ass", ch: "map" },
  { k: "orb", t: "Lobes and beats", s: "contrast = sech β", x: .29, y: .22, c: "std", ch: "orbit" },
  { k: "lad", t: "Two flip, three flow", s: "a turn needs a pair", x: .29, y: .52, c: "der", ch: "ladder" },
  { k: "ep",  t: "The merge", s: "collision at ε = 5/27", x: .29, y: .78, c: "der", ch: "ladder" },
  { k: "tri", t: "Why three?", s: "τ and 124.69°", x: .49, y: .62, c: "der", ch: "trib" },
  { k: "spi", t: "Spiral clock", s: "phase + balance", x: .49, y: .30, c: "der", ch: "spiral" },
  { k: "brg", t: "Rule → two waves", s: "overlap ½ sech", x: .49, y: .86, c: "der", ch: "bridge" },
  { k: "lor", t: "Boost + rotation", s: "0.914 and 124.69°", x: .69, y: .16, c: "der", ch: "spinor" },
  { k: "ov",  t: "Overlap = 1/γ", s: "a clock rate", x: .69, y: .42, c: "ass", ch: "turn" },
  { k: "siz", t: "Overlap = size", s: "retired", x: .69, y: .68, c: "ref", ch: "turn" },
  { k: "lop", t: "Loop + record", s: "same pattern, every scale", x: .87, y: .09, c: "der", ch: "loop" },
  { k: "lqc", t: "A bounce", s: "density sech²", x: .87, y: .30, c: "std", ch: "clocks" },
  { k: "clk", t: "Clock handover", s: "smooth through +1/0", x: .87, y: .54, c: "der", ch: "clocks" },
  { k: "mat", t: "Matter era", s: "det = 1 → t^(2/3)", x: .87, y: .76, c: "der", ch: "matter" },
  { k: "opn", t: "Why a step = e-folds?", s: "open", x: .69, y: .92, c: "opn", ch: "ledger" }
];
const EDGES = [["qph", "pm"], ["qph", "orb"], ["pm", "orb"], ["pm", "lad"], ["lad", "ep"], ["ep", "tri"], ["lad", "tri"], ["orb", "spi"], ["tri", "spi"],
  ["tri", "brg"], ["brg", "ov"], ["spi", "lor"], ["lor", "ov"], ["ov", "siz"], ["ov", "lqc"], ["lqc", "clk"], ["tri", "clk"], ["lor", "mat"], ["lor", "lop"], ["clk", "mat"], ["mat", "opn"]];
