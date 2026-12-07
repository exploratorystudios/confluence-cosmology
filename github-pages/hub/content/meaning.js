/* What each chapter MEANS, as opposed to what is on the screen.
   sofar: where the argument stands on arrival (one or two sentences, all levels).
   means: "If the model is right..." at three reading levels. Always an interpretation: shown with the assumed tag.
   not:   what the chapter does not show, to head off overreading.
   ARGUMENT: the whole case in order, for the map. LEDGER_SUMMARY: the one-page verdict for the ledger. */
"use strict";
const meaning = {
  primordial: {
    "sofar": "The map starts with the primordial line and the relationship between two traveling modes.",
    "means": {
      "plain": "Imagine a single line of space. The two primordial waves move along it. At one marked spot, the reading of time flips back and forth as the pattern passes. Where the waves meet, they make a combined wave called the confluence. The proposal is that we experience its rise and fall as the expansion and contraction of our universe.",
      "mid": "The primordial setting assumes an open spatial line, an ordered two-state temporal reading and two traveling modes. The smooth profile in this picture is a property along the line. The flip labels the two slope signs as the profile passes. The combined wave is the confluence. A volume reading and a durable internal clock require further dynamics.",
      "math": "For the illustration let q(x,s) = cos[k(x−s)] with k = π/2. The temporal reading uses the sign of ∂q/∂x. The two modes are cos[k(x−s) ± θ/2], so their sum is 2 cos(θ/2) cos[k(x−s)]. The advance s labels configurations along the line. At fixed θ their alignment is constant in the moving frame."
    },
    "not": "What gives the line its profile and produces three independent distances inside the confluence remains open."
  },
  feedback: {
    "sofar": "The ladder supplies exact recurrences. Now give their stored values a possible physical interpretation.",
    "means": {
      "plain": "Picture an echo returning one tick later. At each flip add the two latest readings and you get Fibonacci. Let the meeting of the waves return one older reading too, at full strength, and you get tribonacci. The trial asks whether that oldest echo keeps coming back when the two modes become uneven.",
      "mid": "If the third feedback weight follows normalized overlap it starts at 1, then falls below 5/27 by the third update. At that weight the fixed-coefficient rule has real roots. An enduring tribonacci record would require continued feedback even as the overlap falls.",
      "math": "xₙ₊₁ = xₙ + xₙ₋₁ + εₙxₙ₋₂. Compare εₙ = 0, εₙ = 1 and εₙ = sech(1.5n ln τ). The threshold 5/27 belongs to the frozen polynomial λ³ − λ² − λ − ε. The feedback trial prescribes the evolving balance."
    },
    "not": "The storage, its timing and the continued strength of the third feedback path remain open."
  },
  wavebounce: {
    "sofar": "The effective scalar-field bounce gives us a reference shape to reproduce.",
    "means": {
      "plain": "The two waves can reinforce or cancel as their alignment changes. This experiment gives an observer inside the combined wave a way to read its size. When the waves reach opposition, the volume bottoms out and starts growing again.",
      "mid": "At the threshold between locking and repeated slips, the trial yields exactly the effective free-scalar bounce. Moving the detuning off threshold leads to either a fixed relative phase or repeated slips with divergent trial volume at alignment. The summed brightness and the inferred volume also have different shapes.",
      "math": "For time in units of tᴮ, δ′ = cos δ − d, δ(0) = π and V/Vᴮ = 1/|sin(δ/2)|. At d = 1, cot(δ/2) = t/tᴮ. Thus V/Vᴮ = √[1+(t/tᴮ)²] and ρ/ρ꜀ = (Vᴮ/V)². The matching LQC calibration is tᴮ⁻² = 24πGρ꜀ in units c = 1."
    },
    "not": "The interaction law, the volume calibration and its connection to the tribonacci record remain open."
  },
  masscompare: {
    "sofar": "The light-cone calculation supplies a pair invariant. The matter chapter models a separate expanding background.",
    "means": {
      "plain": "Two waves can cancel in the sum while both still have full strength. If a small disturbance responds to their combined intensity, cancellation removes its mass in this test. If it responds to the pair overlap, it keeps its mass.",
      "mid": "The two probe laws agree at equal strengths and alignment. A 90° separation already divides the predictions by a factor of two. At 180° the pair law stays at its baseline and the intensity law reaches zero. The simulation measures motion at fixed momentum and obtains a phase rate separately by interference.",
      "math": "For a mode share s, g_pair = 2√[s(1−s)] and g_intensity = [1 + g_pair cos θ]/2. The assumed probe law gives E² = p² + g² and group speed p/E in units c = ℏ = 1. At p = 0, g is the phase rate relative to a coherent reference."
    },
    "not": "The simulations compare consequences of supplied laws. A physical equation must select a coupling."
  },
  map: {
    heads: ["A note on 1/0 before you start.", "Later chapters write 1/0 and −1/0. Nobody here divides a number by zero; that stays undefined. Keep a ratio as two numbers instead, a pair [top : bottom]. Then 1/0 is just the pair [1 : 0]: a direction, like a vertical slope, and an ordinary point on a circle of ratios. Mathematicians have used this since the 1800s, under the name projective line."],
    sofar: "Nothing yet. The tour starts from as little as possible: two patterns and the relationship between them.",
    means: {
      plain: "The primordial line gives the waves room to travel. Their combined pattern is the confluence. The model asks whether rulers and clocks made from that pattern could experience three directions and a time that keeps a count.",
      mid: "The tour tests how much of the proposal follows from the phase and balance of two modes, the recurrence that might store their history, and candidate rules for volume and mass.",
      math: "Concretely: a balance β and a phase θ, evolved by the minimal recurrence that both rotates θ and shifts β, turn out to carry an SL(2,C) action, the sech profile of the LQC bounce, and (with one calibration) a dust-like equation of state. The open question is whether those identities are physics or coincidence."
    },
    not: "The links from the traveling waves to the recurrence and to three physical spatial directions remain open."
  },
  qphase: {
    sofar: "We start with the smallest possible relationship: two possibilities and the angle between them.",
    means: {
      plain: "A relationship can be real all by itself. Nothing about either wave changed, yet the result flipped from certain to impossible. So a universe that starts as ‘just a relationship’ is not starting from nothing: the relationship already decides outcomes.",
      mid: "Relative phase can be measured through interference. That illustrates how two primordial modes could have a shared effect even at fixed strengths.",
      math: "Only θ − b enters P(+). Global phase is unobservable, relative phase is not. The state space of the relationship is the Bloch sphere, which reappears in chapter 7 as the celestial sphere of null directions."
    },
    not: "It does not show that primordial modes exist, or that a qubit is a universe. It shows that ‘a relationship with no place’ is a coherent starting point."
  },
  orbit: {
    sofar: "A relationship between two modes is real and measurable. Next: can it make a direction, with no space to point in?",
    means: {
      plain: "Directions do not have to come first. Two patterns that point nowhere can together make a shape that points somewhere. And laid out in time instead of space, the same two patterns make a beat that fades in one direction only: the beginnings of a time that goes somewhere.",
      mid: "Space-like structure (lobes) and time-like structure (decaying beats) come from the same two ingredients: a balance and a phase. The difference is only that space needs the pattern to close around a circle and time does not. That asymmetry is why the model looks for time first.",
      math: "Contrast sech β and orientation α/2ℓ come from the same pair (β, α). Closure forces integer ℓ in space; in time the turn per step is free, so arg μ = 124.69° is natural there. The tribonacci beat and the kaon beat share one form, differing in pitch (2.381 vs 0.950)."
    },
    not: "It does not mean orbitals are tiny universes, or that kaons confirm the model. It shows the same two-mode mathematics already describes real directions and real decays."
  },
  ladder: {
    sofar: "Two modes can make directions and beats, but we set their balance and phase by hand. Now we ask which rules change them on their own.",
    means: {
      plain: "Time needs at least three. A rule that remembers two things can only flip back and forth: time that ticks but never goes anywhere. Three is the smallest memory that can turn and move forward at once. If time came from a rule, it had to be at least this rich, and tribonacci is the simplest that is.",
      mid: "The ladder turns a vague intuition into a count: flip-only (two states), flip plus progress (Fibonacci), turn plus progress (three terms). The merge shows the step from two to three is not gradual: the turning is born at one exact point, an exceptional point, like an overdamped spring that suddenly starts to ring.",
      math: "A real recurrence turns by a non-trivial angle only through a conjugate pair, which has equal moduli and so cannot shift the balance on its own; adding a dominant real root is the minimum. k = 3 is the unique clean case, and det = ε means only the full merge is reversible."
    },
    not: "It does not explain why the universe would follow a rule at all, or what pushes ε from 0 to 1. It shows what any such rule would minimally need."
  },
  trib: {
    sofar: "Three terms is the smallest rule that turns and progresses. Here is a second, independent way to arrive at the same rule.",
    means: {
      plain: "The same rule appears when you count histories that are allowed to remember a little. If the early universe kept a short record (‘how long since something happened’), the three-term rule is what you would expect to find. Two routes reaching the same rule makes it less arbitrary.",
      mid: "A cutoff of three quiet results gives tribonacci counts exactly, and the update can be realized as a real quantum measurement process. So the rule is not just numerology: it is what a simple kind of memory produces. Its three roots also split into two directions that only loop and one that only grows: the loop and the record of chapter 8.",
      math: "The count vector evolves by the tribonacci companion matrix, implementable as the K branch of a valid two-outcome instrument (K†K + L†L = I). τ, |μ| = 1/√τ and 124.69° follow from one cubic, and det = 1 makes the history exactly reversible."
    },
    not: "It does not say what physical system kept that record, or why the cutoff would be three. Those are open."
  },
  spiral: {
    sofar: "We have a rule that turns a phase and shifts a balance. Why does a clock need both?",
    means: {
      plain: "A clock that only goes round cannot tell you which lap you are on. The changing balance is the lap counter. Together they give every moment its own label, which is what ‘time passing’ minimally means when there is no outside clock.",
      mid: "In a timeless theory, time has to be read from the system itself. A periodic phase alone fails, because its readings repeat. A monotonic second reading (the balance) breaks the repeat. That is exactly the structure the tribonacci rule supplies on its own.",
      math: "Relational observables built on a periodic clock lose their winding information (Chataignier, Höhn et al.). Pairing θ with a monotone β restores an injective clock. For tribonacci the pitch dθ/dβ = arg μ/(1.5 ln τ) = 2.381."
    },
    not: "It does not give seconds. It gives an ordering. Calibrating it to physical time is a separate step (chapters 9 and 10)."
  },
  bridge: {
    sofar: "The rule has two parts, one growing and one turning. Here they become the two waves of the opening chapters.",
    means: {
      plain: "The rule’s numbers are exactly two waves added together. So everything we said about two modes now applies to the rule: it has a balance (which part is bigger) and a phase (where the turning part points). The rule is a two-mode relationship that runs itself.",
      mid: "This is the joint of the whole tour: the abstract recurrence becomes a concrete pair of interfering amplitudes. From here on, ‘balance’ and ‘phase’ are not chosen; they are computed from the rule, step by step.",
      math: "The eigen-split xₙ = Cτⁿ + 2 Re(Dμⁿ) is exact. Normalizing the two magnitudes gives amplitudes with overlap ½ sech(ln r), and one step acts on their ratio as ζ → (μ/τ)ζ."
    },
    not: "It does not prove that treating the parts as normalized quantum amplitudes is right. That is the link the model assumes."
  },
  turn: {
    sofar: "The rule now drives two waves by itself. What does their overlap look like, step by step?",
    means: {
      plain: "The two waves overlap most strongly at equal strength. In the bounce comparison, squaring this overlap gives the density profile, which is highest at the minimum volume. The combined pattern is the confluence throughout that history.",
      mid: "The overlap envelope sech β is one curve with two physical readings, both exact: the clock rate 1/γ of a boost (chapter 7) and the square root of the bounce density (chapter 9). The size reading failed because the overlap peaks exactly where the volume is smallest.",
      math: "2AₘAₑ = sech β is the interference visibility. sech β = 1/cosh β = 1/γ for rapidity β, and sech²β = ρ/ρ꜀ for the LQC effective bounce with β the scalar-field clock. The pinches, every 2.887 steps, are the phase."
    },
    not: "It does not mean the overlap is the size of anything. That reading is retired and kept in the ledger."
  },
  spinor: {
    sofar: "The overlap behaves like a clock rate. Here is why: one step of the rule is a transformation from special relativity.",
    means: {
      plain: "If the model is right, relativity’s time dilation is not added to the universe later. It is already in how unequal the two modes are. Where they are balanced, at the confluence, the inner clock runs at full rate. As one mode takes over, it slows, the way a fast-moving clock does. Each step of the rule is the same as speeding up to 72% of light speed and turning. And two light rays together make mass, which grows step by step in exactly the way the matter chapter needs.",
      mid: "The pair of amplitudes is a spinor, the most basic object of relativity, and one step is a Lorentz transformation of it. So the balance is a rapidity, the overlap is 1/γ, and ‘inner time’ (mass) can be built from light-like pieces. The model’s two modes are not just any two numbers: they transform like spacetime itself.",
      math: "ζ → (μ/τ)ζ is a loxodromic element of SL(2,C), the double cover of the Lorentz group: boost rapidity ln τ^(3/2) = 0.914, rotation 124.69° about the same axis. Null vectors from consecutive spinors sum to a timelike vector with m² ∝ τⁿ. The 3×3 matrix preserves no metric; the Lorentz structure lives on the ratio."
    },
    not: "It does not mean anything is literally moving at 0.723c, or that this has been shown to be our spacetime. The identification of the modes with a spinor of our spacetime is the bet."
  },
  loop: {
    sofar: "One step is a boost plus a rotation. Those are two very different kinds of motion. What does each one do?",
    means: {
      plain: "The fixed turn is the part of the internal rule that comes around again. The changing balance distinguishes one turn from the next.",
      mid: "The rotation and boost of the internal step commute. The boost rapidity is 1.5 times the growth rate of the counted histories. The Rauzy walk tracks prefix counts of the word, so its next-letter step and the recurrence step are distinct operations.",
      math: "Tribonacci gives dθ/dβ = 2.381 in the smooth interpolation. In the scalar bounce, d ln a/dβ = tanh β/3, so the phase per e-fold of size approaches 7.14 far from the bounce. The LQC size clock stalls at the bounce."
    },
    not: "A rule linking the primordial binary reading, the bounce alignment and this internal phase remains open."
  },
  clocks: {
    heads: ["Here is the 1/0 promised at the start.", "The size clock runs at tanh β = sinh β / cosh β compared with the field clock. The reverse rate would be cosh β / sinh β, and at the bounce sinh β = 0. The model never works out that quotient. It keeps the pair [cosh β : sinh β], which at the bounce is [1 : 0]: one clock momentarily standing still against the other. Nothing is divided and nothing becomes infinite."],
    sofar: "The overlap is a clock rate, and its square has the shape of a bounce density. Here we read it against a real cosmological clock.",
    means: {
      plain: "If the model is right, there was no first moment. The confluence is a bounce: the densest point, where a shrinking universe turns into a growing one. From either side, the bounce is in the past, so both sides have time running away from it. ‘Before the big bang’ is not nothing; it is another arrow of time pointing the other way. And at the bounce nothing breaks: kept as a pair, the clocks hand over as smoothly as a dial hand passing twelve.",
      mid: "The two-mode overlap matches loop quantum cosmology’s bounce density exactly when the balance is the field clock. That ties the project’s confluence to a standard, singularity-free picture. The 1/0 at the bounce is a change of clock, not a breakdown: as a pair it passes through +1/0 smoothly, and −1/0 would mean the other clock reversing.",
      math: "(2AₘAₑ)² = sech²β = ρ/ρ꜀ with β = √(12πG)φ. dn_size/dn_field = tanh β; as an oriented pair [cosh β : sinh β] the inverse rate is continuous through [1 : 0]. The Janus reading (time increasing away from the bounce on both sides) follows Kiefer–Zeh and Barbour–Koslowski–Mercati and is disputed."
    },
    not: "It does not show our universe bounced, or that loop quantum cosmology is right. It shows the model’s confluence and that bounce have the same shape. And it never divides by zero: 1/0 here is the pair [1 : 0]."
  },
  matter: {
    sofar: "The model gives a bounce and two clocks. The last test: does the rule’s mass behave like the matter we actually have?",
    means: {
      plain: "If one step of the rule means the universe grew by a fixed amount, then the rule produces matter that keeps its mass, and the universe grows the way ours did when matter dominated. That uses the volume-preserving determinant of tribonacci. So the same property that makes the rule reversible is what makes its matter stable.",
      mid: "This is the first place the model reproduces a quantitative cosmological fact, the t^(2/3) matter law, and it singles out det = 1 for a second, independent reason. The price is one calibration: a step must count e-folds of size, not ticks of the field.",
      math: "With n = ln a/(½ ln τ), m_phys = M/a changes by det^(2/3) per step, so det = 1 gives constant mass and w = 0, hence a ∝ t^(2/3) (RK4 and LSODA agree to 0.001). With n ∝ φ the field freezes, the mass redshifts like radiation, and a ∝ t^(1/2)."
    },
    not: "It does not produce a radiation era, dark energy, or the amount of matter. And nothing yet explains why a step should count growth in size: that is the main open question."
  },
  ledger: {
    title: "What it adds up to",
    sofar: "That is the whole chain. Here it is laid out claim by claim, with what holds and what is a bet.",
    means: {
      plain: "The honest verdict: the mathematics hangs together surprisingly well, and it lands on several real pieces of physics. But the step from ‘this mathematics’ to ‘our universe’ rests on a few assumptions that nobody has yet justified, and the model makes no prediction that could be checked.",
      mid: "Five identities are exact (minimal rule, Lorentz step, sech = 1/γ, sech² = bounce density, det = 1 ⇒ dust). Four bets turn them into physics. Three things are missing, the biggest being a mechanism for the step calibration.",
      math: "The derived rows are statements about the recurrence and standard equations under the model’s identifications. The model becomes testable only if the identifications fix a scale, which they currently do not."
    },
    not: "It is not a list of results proving the model. It is a map of where it stands."
  },
  refs: {
    title: "What these sources do and do not support",
    sofar: "The standard results the tour uses come from published work.",
    means: {
      plain: "The physics the model connects to is real and peer reviewed. The connections themselves are this project’s.",
      mid: "Every ‘standard physics’ tag in the ledger points here. None of these sources discusses this model.",
      math: "Use the arXiv numbers to check the equations directly."
    },
    not: "A citation here does not mean the source supports the hypothesis."
  },
  modes: {
    sofar: "Side experiment from chapter 2: what makes two modes share little?",
    means: {
      plain: "Two waves can fail to share in two different ways: by being in different places, or by being out of step. The first is about strength, the second about timing. The model needs both, because the balance and the phase are its two readings.",
      mid: "Separating weak overlap from poor alignment is what lets the later chapters treat balance and phase as independent clocks.",
      math: "The Gaussian product factorizes into an envelope e^{−d²/4σ²}e^{−s²/σ²} and an alignment factor 1 + cos θ."
    },
    not: "The Gaussian profiles are a chosen illustration, not derived from the rule."
  },
  bounce: {
    sofar: "Side experiment: does the rule’s full state have a low point?",
    means: {
      plain: "Measured a different way, the rule also has a ‘smallest moment’ between its two regimes. It is a reminder that what counts as the bounce depends on what you measure.",
      mid: "The state-length dip and the overlap peak are different quantities. The main tour uses the overlap because it matches the bounce density exactly.",
      math: "‖g + s‖ is minimized where the τⁿ and |μ|ⁿ components trade dominance; it is not normalized and has no LQC counterpart."
    },
    not: "This dip is not the main tour’s bounce."
  },
  cyclic: {
    sofar: "Side experiment: what if the universe’s smallest and largest sizes are chosen by hand?",
    means: {
      plain: "You can build a universe that bounces forever, but only by choosing its limits, and it turns out to be fragile. The main tour’s bounce needs no chosen limits, which is a point in its favour.",
      mid: "The cyclic law is exactly the Simple Harmonic Universe, a known solution that quantum effects can destroy. That identification is why the tour no longer leans on cycles.",
      math: "H² = ω²[−1 + (aₘᵢₙ + aₘₐₓ)/a − aₘᵢₙaₘₐₓ/a²]: curvature, Λ < 0 and w = −2/3, unstable to tunnelling (Mithani–Vilenkin)."
    },
    not: "It does not show the universe is cyclic."
  },
  inv: {
    heads: ["This page draws 1/x for real.", "At x = 0 there is no value, and the page does not pretend there is. The point where the circle’s ends meet is a picture of where 1/x heads from either side, not an answer to 1 ÷ 0."],
    sofar: "Side experiment: how can infinity be a place you pass through?",
    means: {
      plain: "Infinity is often a problem with the picture, not with the thing. Bend the line into a circle and ‘going off to infinity’ becomes passing a point. That is why the bounce chapter can treat 1/0 as a handover instead of a disaster.",
      mid: "Three pictures: the circle (one infinity), the extended line (two, kept apart) and the oriented pairs (two, as ordinary points, nothing divided). The bounce chapter uses the pairs.",
      math: "RP¹ identifies ±∞; the affinely extended reals separate them; the oriented projective line (pairs up to positive scaling) separates them as points of a circle."
    },
    not: "It does not make division by zero an ordinary number. It changes what is being tracked."
  },
  pinch: {
    sofar: "Side experiment: why does the phase spin so fast when two waves nearly cancel?",
    means: {
      plain: "When two big things almost cancel, a tiny change decides everything that is left. Near the confluence’s pinches, the leftover wave’s direction is extremely sensitive. That is where the model is most ‘undecided’.",
      mid: "The spike is real for the combined wave, with a sign that records which mode is slightly ahead. It is another place where an infinity carries information through its sign.",
      math: "(ωₘAₘ − ωₑAₑ)/(Aₘ − Aₑ) diverges as β → 0 with opposite signs on the two sides."
    },
    not: "It does not mean anything physical becomes infinite; the phase of a vanishing sum is ill defined."
  },
  bnc: {
    sofar: "Side experiment: what do the two infinities do when the size really reaches zero?",
    means: {
      plain: "If the universe’s size truly hit zero, its growth rate would jump from minus infinity to plus infinity, a genuine break. The smooth bounce of chapter 9 never reaches zero, so its clocks pass through 1/0 without breaking. The difference between those two is the difference between a singularity and a bounce.",
      mid: "Here the jump survives even with pairs, because the size has a corner at zero. That contrast is the cleanest way to see what the smooth bounce gains.",
      math: "For a = |sin ωt|, (ȧ, a) jumps from (−ω, 0) to (+ω, 0): a genuine discontinuity on the oriented line, unlike [cosh β : sinh β]."
    },
    not: "This toy is not a model of our universe; it is a contrast case."
  },
  some: {
    sofar: "Side experiment: what do the numbers zero and one stand for in the model?",
    means: {
      plain: "One is the fixed budget the two modes share. Zero is ‘no size at all’. The model’s starting picture is a relationship with a fixed budget and no extent.",
      mid: "Normalization is a choice that makes the shares meaningful; the interpretation of zero as ‘no extent’ is the model’s.",
      math: "Aₘ² + Aₑ² = 1 by construction; 0·∞ needs a specified limit before it has a value."
    },
    not: "It does not derive anything from zero itself."
  }
};

/* The whole argument, in order. Each step: [text, statuses...]. */
const ARGUMENT = [
  ["Start with two modes traveling along one open spatial line and a two-state temporal reading. Their combined wave is the confluence.", "ass"],
  ["A relationship like that is already real and can make directions, the way two counter-rotating waves make the petals of an orbital.", "std"],
  ["To change on their own, balance and phase need a rule. Two terms can only flip the phase. Three is the smallest rule that turns it and shifts the balance together: tribonacci.", "der"],
  ["In the tribonacci rule the phase winds and the balance keeps changing. The two readings distinguish successive turns.", "der"],
  ["Each tribonacci step is exactly a Lorentz transformation, a boost plus a rotation. So the balance behaves like speed, and the overlap like the tick rate of a moving clock.", "der", "ass"],
  ["Each internal step turns the phase and changes the balance. The phase winds repeatedly and the balance distinguishes successive turns.", "der", "ass"],
  ["The spinor map gives a null vector from two complex amplitudes. A physical geometry for three spatial directions remains to be derived.", "der", "ass"],
  ["Read against a field clock, the overlap squared is the density of loop quantum cosmology’s bounce. The bounce is the minimum-volume point in the confluence’s history. The two-arrow interpretation is a separate assumption.", "der", "ass"],
  ["If one step counts a fixed growth in size, the rule’s mass stays constant and the universe grows like one filled with matter. The calculation uses the volume-preserving determinant.", "der", "ass"],
  ["Still missing: why a step should count growth in size, what drives the change from two terms to three, and a prediction that could be checked.", "opn"]
];

const LEDGER_SUMMARY = {
  solid: [
    "Three terms is the smallest rule that turns and progresses; tribonacci is the only clean case.",
    "One tribonacci step is a boost of rapidity 0.914 plus a 124.69° rotation.",
    "The normalized overlap is sech of the balance, which is 1/γ; its square is the bounce density of loop quantum cosmology.",
    "The spinor map turns two complex amplitudes into a null four-vector with a shared phase removed.",
    "Each step is a loop (the rotation) plus a record (the boost); the boost is exactly 1.5 times the growth rate of the history count.",
    "Kept as a pair, the clock rate passes smoothly through +1/0 at the bounce.",
    "With det = 1 and steps counted in size, the mass is constant and the universe grows as t^(2/3)."
  ],
  bets: [
    "Space and time come from the relationship of two primordial modes.",
    "A primordial spatial line carries two smooth modes and a repeating temporal reading.",
    "Those modes are a spinor of our spacetime.",
    "The rule’s balance is the bounce’s field clock.",
    "One step is a fixed growth in size, ½ ln τ e-folds."
  ],
  missing: [
    "What sustains the third feedback path as the two traveling modes become unequal.",
    "A mechanism for that calibration, and for the merge from two terms to three.",
    "A radiation era, dark energy, and the matter’s starting share.",
    "A prediction that observation could test. The ripple estimate has a frequency but no amplitude yet."
  ],
  retired: [
    "The overlap as the size of space.",
    "Identifying the tested Simple Harmonic Universe with a stable eternal cycle.",
    "Gabriel’s horn as a literal part of the model.",
    "Tetranacci as the fourth dimension or as the source of mass.",
    "The rule’s 3×3 matrix as a spacetime metric."
  ]
};
