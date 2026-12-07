/* What each chapter MEANS, as opposed to what is on the screen.
   sofar: where the argument stands on arrival (one or two sentences, all levels).
   means: "If the model is right..." at three reading levels. Always an interpretation: shown with the assumed tag.
   not:   what the chapter does not show, to head off overreading.
   ARGUMENT: the whole case in order, for the map. LEDGER_SUMMARY: the one-page verdict for the ledger. */
"use strict";
const meaning = {
  map: {
    heads: ["A note on 1/0 before you start.", "Later chapters write 1/0 and −1/0. Nobody here divides a number by zero; that stays undefined. Keep a ratio as two numbers instead, a pair [top : bottom]. Then 1/0 is just the pair [1 : 0]: a direction, like a vertical slope, and an ordinary point on a circle of ratios. Mathematicians have used this since the 1800s, under the name projective line."],
    sofar: "Nothing yet. The tour starts from as little as possible: two patterns and the relationship between them.",
    means: {
      plain: "If this works, space and time are not the stage the universe plays on. They are what a relationship between two things looks like from the inside. The two things live on a loop with two dimensions, one of time and one of space, where time goes around without going anywhere. Our time is that loop plus a record of how far it has gone. The tour checks how far that idea gets before it needs help.",
      mid: "The claim is that the familiar structure of physics (directions, a flowing time, relativity’s clocks, a bounce instead of a big bang, matter that keeps its mass) can be read off a two-mode relationship plus one simple rule. Each chapter adds one piece and says what it costs.",
      math: "Concretely: a balance β and a phase θ, evolved by the minimal recurrence that both rotates θ and shifts β, turn out to carry an SL(2,C) action, the sech profile of the LQC bounce, and (with one calibration) a dust-like equation of state. The open question is whether those identities are physics or coincidence."
    },
    not: "It does not mean the model is established. Several pieces are exact mathematics; the step from that mathematics to our universe is a set of labelled bets."
  },
  qphase: {
    sofar: "We start with the smallest possible relationship: two possibilities and the angle between them.",
    means: {
      plain: "A relationship can be real all by itself. Nothing about either wave changed, yet the result flipped from certain to impossible. So a universe that starts as ‘just a relationship’ is not starting from nothing: the relationship already decides outcomes.",
      mid: "Relative phase is physical even though no single component has it. That is the license for the whole project: two primordial modes outside our space and time can still carry a definite, measurable relationship. In chapter 8 their shared loop of phase is what lets them interact at all.",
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
      plain: "The two waves share the most where they are equal, and less and less as one takes over. The project first read that as the size of space. It turned out to behave like something else: how dense things are, and how fast an inner clock ticks. The confluence is the moment of most sharing, the densest and most ‘in time’ moment.",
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
      plain: "If the model is right, the two modes meet on a loop with two dimensions, one of time and one of space. Time there goes around and around, and that shared loop is what lets the modes interact at all. But a loop alone keeps no record, so it cannot be time. Time is the loop plus a counter. The universe then repeats the same pattern at every scale without ever repeating a moment. There is no first step, because the rule runs backward too, and no exact cycle, because the counter never comes back. And the count works out: two phases from the loop plus two strengths from the record are the four numbers that make one point of our spacetime.",
      mid: "The step’s rotation half is elliptic: it loops, and it supplies the shared phase that interference needs. The boost half is the record: it never repeats, and it grows at exactly 1.5 times the rate at which the chapter 4 history count grows. Their product is a self-similar spiral. That gives ‘eternal’ without ‘cyclical’: the pattern recurs, the state does not. Outside, read as a 1+1 torus, there is no gravity and no rotation, so both must appear with the record. The spinor map then turns two phases and two strengths into a 3+1 vector. It also gives the model its first estimate of something observable, a log-spaced ripple with frequency/damping 2.381.",
      math: "Loxodromic = elliptic × hyperbolic about one axis. The elliptic part alone is the period-free winding of Rauzy’s T² translation; the hyperbolic part adds the expanding direction with entropy ln τ, and rapidity = 1.5 h_top because det = 1. The resulting discrete scale invariance predicts, under Δ ln a = ½ ln τ, a damped log-periodic feature with ω = 7.14 per e-fold of a and envelope (a_B/a)³."
    },
    not: "It does not prove a realm outside the universe; reading the torus as a 1+1 spacetime is the bet, and what switches on the record is open. It does not make the size of the universe cycle; that version is the unstable Simple Harmonic Universe. And the ripple is an estimate with no amplitude yet, so it is not a test until the model fixes one."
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
      plain: "If one step of the rule means the universe grew by a fixed amount, then the rule produces matter that keeps its mass, and the universe grows the way ours did when matter dominated. That only works because tribonacci can be run backward exactly. So the same property that makes the rule reversible is what makes its matter stable.",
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
  ["Start with two modes outside our space and time, on a two-dimensional loop where time circles without progressing. All they have is a relationship: how strong each is compared with the other (the balance) and how their rhythms line up (the phase).", "ass"],
  ["A relationship like that is already real and can make directions, the way two counter-rotating waves make the petals of an orbital.", "std"],
  ["To change on their own, balance and phase need a rule. Two terms can only flip the phase. Three is the smallest rule that turns it and shifts the balance together: tribonacci.", "der"],
  ["The phase repeats and the balance never does, so together they label every step uniquely. That is what a clock needs when there is no outside time.", "der"],
  ["Each tribonacci step is exactly a Lorentz transformation, a boost plus a rotation. So the balance behaves like speed, and the overlap like the tick rate of a moving clock.", "der", "ass"],
  ["Each step is a rotation that loops plus a boost that keeps the record. Together they repeat the same pattern at every scale and never the same moment: no first step, and no exact cycle.", "der", "ass"],
  ["Two complex modes are four real numbers. The loop supplies two (the phases) and the record two (the strengths), and the spinor map turns the four into a vector of 3+1 spacetime.", "der", "ass"],
  ["Read against a field clock, the overlap squared is the density of loop quantum cosmology’s bounce. The confluence is the bounce: the densest moment, with an arrow of time pointing away from it on each side.", "der", "ass"],
  ["If one step counts a fixed growth in size, the rule’s mass stays constant and the universe grows like one filled with matter. That works only because the rule can be undone exactly.", "der", "ass"],
  ["Still missing: why a step should count growth in size, what drives the change from two terms to three, and a prediction that could be checked.", "opn"]
];

const LEDGER_SUMMARY = {
  solid: [
    "Three terms is the smallest rule that turns and progresses; tribonacci is the only clean case.",
    "One tribonacci step is a boost of rapidity 0.914 plus a 124.69° rotation.",
    "The normalized overlap is sech of the balance, which is 1/γ; its square is the bounce density of loop quantum cosmology.",
    "Two complex modes are four numbers, and the spinor map makes them a 3+1 vector: two phases from the loop, two strengths from the record.",
    "Each step is a loop (the rotation) plus a record (the boost); the boost is exactly 1.5 times the growth rate of the history count.",
    "Kept as a pair, the clock rate passes smoothly through +1/0 at the bounce.",
    "With det = 1 and steps counted in size, the mass is constant and the universe grows as t^(2/3)."
  ],
  bets: [
    "Space and time come from the relationship of two primordial modes.",
    "Outside our universe the modes sit on a 2D torus of one time and one space direction.",
    "Those modes are a spinor of our spacetime.",
    "The rule’s balance is the bounce’s field clock.",
    "One step is a fixed growth in size, ½ ln τ e-folds."
  ],
  missing: [
    "What switches on the record: the two strengths that turn the loop into our time.",
    "A mechanism for that calibration, and for the merge from two terms to three.",
    "A radiation era, dark energy, and the matter’s starting share.",
    "A prediction that observation could test. The ripple estimate has a frequency but no amplitude yet."
  ],
  retired: [
    "The overlap as the size of space.",
    "A universe whose size cycles forever.",
    "Gabriel’s horn as a literal part of the model.",
    "Tetranacci as the fourth dimension or as the source of mass.",
    "The rule’s 3×3 matrix as a spacetime metric."
  ]
};
