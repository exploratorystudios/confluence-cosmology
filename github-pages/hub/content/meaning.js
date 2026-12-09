/* What each chapter MEANS, as opposed to what is on the screen.
   sofar: where the argument stands on arrival (one or two sentences, all levels).
   means: "If the model is right..." at three reading levels. Always an interpretation: shown with the assumed tag.
   not:   what the chapter does not show, to head off overreading.
   ARGUMENT: the whole case in order, for the map. LEDGER_SUMMARY: the one-page verdict for the ledger. */
"use strict";
const meaning = {
  collective: {
    sofar: "The Third Echo supplies a fading pulse with three return times. We can now ask which properties of that pulse a receiver can read and keep.",
    title: "What the experiment establishes",
    means: {
      plain: "The receiver finds the spiral in the pulse readings. By keeping earlier readings, it can build up a record, and changing the prepared pulses can change that record in three independent ways in the weighted receiver.",
      mid: "The prescribed echo network supplies the phase and balance to a causal filter. A separate receiver accumulates positive ray matrices. The three independently adjustable coordinates belong to records prepared across separate runs.",
      math: "The fitted roots τ/2 and μ/2 give the relative multiplier μ/τ. Hₙ = Σⱼ≤ₙwⱼKⱼ has positive semidefinite increments for wⱼ ≥ 0. Intensity weighting gives a rank-three Jacobian for X/T at fixed injected energy and T under the tested source controls."
    },
    not: "The model still needs a dynamics that supplies the pulse preparations internally and allows collective states to exchange signals."
  },
  primordial: {
    "sofar": "The map starts with a flip for Time and an open line for Space.",
    "means": {
      "plain": "The model asks whether the pattern made by the two waves could be experienced from within as a universe. In that proposal, the expansion and contraction would be an internal reading of the pattern.",
      "mid": "The flip supplies a repeated reading and a possible input to the spatial profile. The confluence combines the two smooth modes. Interpreting that sum as an evolving volume requires a dynamical rule for what an observer inside measures.",
      "math": "The displayed modes share k and configuration advance s. At fixed phase offset their alignment is constant in the moving frame. The volume and record experiments introduce separate dynamics."
    },
    "not": "A physical law must still explain the stagger, the smoothing response and the emergence of three independent internal directions."
  },
  feedback: {
    "sofar": "The Primordial Line gives a repeating time reading. The ladder gives rules that use the previous two or three numbers. This trial puts the two ideas together at one place.",
    "means": {
      "plain": "The time state repeats after two flips. The wave reading can differ when that state comes back because earlier values feed into the new sum. The trial asks whether the oldest return stays strong enough to keep the three-return rule.",
      "mid": "A fixed-position flip gives the schedule. A delay and a weight determine what each route adds when the flip occurs. In the fading trial the third weight starts at 1 and is 0.128 at tick 3. Holding it there gives real roots. The Third Echo tests a separate way to keep that route open.",
      "math": "xₙ₊₁ = xₙ + xₙ₋₁ + εₙxₙ₋₂. Compare εₙ = 0, εₙ = 1 and εₙ = sech(1.5n ln τ). The threshold 5/27 belongs to the frozen polynomial λ³ − λ² − λ − ε. The feedback trial prescribes the evolving balance."
    },
    "not": "A physical model still has to generate the delayed returns, match them to the flip boundaries, and explain what keeps the third path open."
  },
  echo: {
    sofar: "The fading-feedback trial asks what could keep the third route available. This trial puts a switch at its end and tests it with a fresh pulse.",
    title: "What the experiment establishes",
    means: {
      plain: "The meeting can leave a trace that a later pulse can read. In this experiment the trace is the state of a single reflector.",
      mid: "The prescribed bistability keeps one bit after the pump has gone. The matched delay network then converts that bit into a change of recurrence. The decay in raw intensity limits how long the probe can be read.",
      math: "For unit reflectivities and aligned phases, the characteristic roots of the passive probe are τ/2 and μ/2 with its conjugate. They give a late intensity ratio τ²/4 ≈ 0.845744. Scaling the amplitude by 2ⁿ restores the recurrence coefficients."
    },
    not: "An application to the primordial setting needs a wave law that generates the switch, route geometry, and matching phases."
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
      mid: "The tour checks what the phase and balance can describe. It follows a pulse through the echo network, then tests the collective states a receiver can build. A physical law for local signals would determine whether those changes act like spatial directions.",
      math: "The prescribed echoes recover the two-mode ratio with an SL(2,C) lift. A receiver can accumulate null matrices and give three controlled changes of its normalized record. The LQC density profile and dust-like expansion use separate clock and matter identifications."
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
      plain: "Fibonacci flips one pattern each step. A pair of complex roots can turn by an angle between a flip and a full turn. A third root can grow at a different rate, so the turn and the balance can both change.",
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
    sofar: "The ratio of the recurrence’s two amplitudes gives a particular boost and rotation on the spinor sphere.",
    means: {
      plain: "The two amplitudes can be drawn as a light-ray direction. Changing their strengths tips the ray toward a pole, and changing their alignment turns it around that pole. Two rays can have mass together. Its value depends on how the model assigns their energies.",
      mid: "A determinant-one lift of the amplitude ratio gives a Lorentz transformation. Interpreting the balance as a relative rapidity gives a clock-rate ratio 1/γ. Pair mass is invariant under this lift. The raw recurrence lift instead gives growing pair mass.",
      math: "ζ → (μ/τ)ζ has an SL(2,C) lift with rapidity 1.5 ln τ = 0.914 and axial rotation 124.69°. The raw lift det D = τμ gives m² ∝ τⁿ for consecutive rays. Dividing D by √(τμ) preserves the ratio and pair invariant."
    },
    not: "It does not mean anything is literally moving at 0.723c, or that this has been shown to be our spacetime. The identification of the modes with a spinor of our spacetime is the bet."
  },
  loop: {
    sofar: "One step is a boost plus a rotation. Those are two very different kinds of motion. What does each one do?",
    means: {
      plain: "The angle wraps around the dial, and the changing balance distinguishes the interpolated turns. The echo receiver also stores a separate record by accumulating past samples.",
      mid: "The rotation and boost of the internal step commute. The boost rapidity is 1.5 times the growth rate of the counted histories. The Rauzy walk tracks prefix counts of the word, so its next-letter step and the recurrence step are distinct operations.",
      math: "Tribonacci gives dθ/dβ = 2.381 in the smooth interpolation. In the scalar bounce, d ln a/dβ = tanh β/3, so the phase per e-fold of size approaches 7.14 far from the bounce. The LQC size clock stalls at the bounce."
    },
    not: "A rule linking the primordial binary reading, the bounce alignment and this internal phase remains open."
  },
  clocks: {
    heads: ["Here is the 1/0 promised at the start.", "The size clock runs at tanh β = sinh β / cosh β compared with the field clock. The reverse rate would be cosh β / sinh β, and at the bounce sinh β = 0. The model never works out that quotient. It keeps the pair [cosh β : sinh β], which at the bounce is [1 : 0]: one clock momentarily standing still against the other. Nothing is divided and nothing becomes infinite."],
    sofar: "The square of the overlap has the shape of the effective free-scalar bounce density when the balance serves as the scalar clock.",
    means: {
      plain: "The compared universe is densest at its smallest size. Its size briefly stops changing while the field clock keeps going. The clock pair shows this as a dial hand passing twelve. The idea that observers on both sides would remember the bounce as their past is a further proposal.",
      mid: "The squared overlap matches loop quantum cosmology’s normalized density in the flat free-scalar model under the field-clock identification. The oriented inverse rate passes continuously through +1/0 at the minimum volume.",
      math: "(2AₘAₑ)² = sech²β = ρ/ρ꜀ with β = √(12πG)(φ − φ_B). With n_size = ln(V/V_B), dn_size/dβ = tanh β. The oriented inverse rate passes through [1 : 0]. The Janus interpretation adds an arrow of records to the geometric bounce."
    },
    not: "It does not show our universe bounced, or that loop quantum cosmology is right. It shows the model’s confluence and that bounce have the same shape. And it never divides by zero: 1/0 here is the pair [1 : 0]."
  },
  matter: {
    sofar: "The free-scalar comparison gives a bounce and two clocks. This test asks what the separately calibrated pair invariant does to expansion.",
    means: {
      plain: "Counting each step by a fixed change in size gives constant mass for tribonacci under the chosen mass rule. As the pair density takes over, the expansion approaches the dust law.",
      mid: "The expanding-branch calculation recovers the t^(2/3) law when det = 1 and the step counts growth in size. The result uses an assigned density and a separate effective Friedmann equation.",
      math: "With n = 3 ln a/ln(λ/r), m_phys = M/a changes by det^(2/3) per step. For det = 1, ρ_pair ∝ a⁻³ and a ∝ t^(2/3) at late times. In the n ∝ φ run, M approaches a constant and ρ_pair ∝ a⁻⁴."
    },
    not: "It does not produce a radiation era, dark energy, or the amount of matter. And nothing yet explains why a step should count growth in size: that is the main open question."
  },
  ledger: {
    title: "What it adds up to",
    sofar: "That is the whole chain. Here it is laid out claim by claim, with what holds and what is a bet.",
    means: {
      plain: "Several calculations work with their stated inputs. The next physical question is whether one law for the traveling waves can supply the echoes, distances, clocks and matter behavior together.",
      mid: "The audit gives exact identities, numerical checks, and source locators for comparisons with standard physics. The echo network, wave alignment and matter prescription use separate dynamics.",
      math: "The imported effective Friedmann equation gives a homogeneous GR limit at low density. The proposed microscopic variables still require an internal metric, dynamical stress tensor and perturbation limit."
    },
    not: "It is not a list of results proving the model. It is a map of where it stands."
  },
  refs: {
    title: "What these sources do and do not support",
    sofar: "The standard results the tour uses come from published work.",
    means: {
      plain: "The physics the model connects to is real and peer reviewed. The connections themselves are this project’s.",
      mid: "The ledger points to the relevant derivations. Each bibliography entry names the part of the source used for the comparison.",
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
  ["With real constant coefficients, a rotation and a separate growth rate need at least three roots. Tribonacci is the three-term example with equal recurrence weights.", "der"],
  ["A trial switch can hold a third echo route open after two waves pass. The preset delays and phases give the three-term rule in the scaled probe readings.", "tst", "ass"],
  ["The simulated output recovers the tribonacci turn and balance increment through a filter on three successive pulse readings.", "tst"],
  ["The two-mode ratio of the recurrence has a Lorentz lift with a boost and a rotation. Interpreting the balance as rapidity makes the overlap a clock-rate ratio.", "der", "ass"],
  ["The spinor map gives a null vector. Four consecutive normalized readings span a tetrahedron.", "der"],
  ["An intensity-weighted receiver gives three independent changes in the prepared record under specified source controls. Propagation among collective states remains open.", "tst", "ass"],
  ["Read against a field clock, the overlap squared is the density of loop quantum cosmology’s bounce. The bounce is the minimum-volume point in the confluence’s history. The two-arrow interpretation is a separate assumption.", "der", "ass"],
  ["With the size-clock and mass prescriptions, det = 1 gives constant physical mass and a late dust expansion law.", "der", "ass"],
  ["Derive the delay paths, clock calibration and internal metric from a common wave law. A perturbation calculation would enable a test against observations.", "opn"]
];

const LEDGER_SUMMARY = {
  solid: [
    "A real linear recurrence needs at least three roots for a turning pair and a separate growth rate.",
    "The amplitude ratio has a Lorentz lift with rapidity 0.914 and rotation 124.69°.",
    "The normalized overlap gives 1/γ under the rapidity reading. Its square gives the LQC free-scalar bounce density under the field-clock reading.",
    "The spinor map turns two complex amplitudes into a null four-vector with a shared phase removed.",
    "Each step turns the phase and shifts the balance. The boost is exactly 1.5 times the growth rate of the history count.",
    "Kept as a pair, the clock rate passes smoothly through +1/0 at the bounce.",
    "With det = 1 and the size-clock calibration, the assigned mass is constant and the late expansion follows t^(2/3).",
    "The switch and matched delay network produce the three-term recurrence and recover its turn and balance from the raw probe.",
    "With controlled inputs, the intensity-weighted receiver retains three independently adjustable coordinates."
  ],
  bets: [
    "Space and time come from the relationship of two primordial modes.",
    "A primordial spatial line carries two smooth modes and a repeating temporal reading.",
    "Those modes are a spinor of our spacetime.",
    "The rule’s balance is the bounce’s field clock.",
    "The raw lift supplies a comoving mass and Clock B sets the size increase per step.",
    "Two given waves write a bistable switch and three specified routes return the probe.",
    "Five prepared pulses and a time-resolved receiver supply the collective-record experiment."
  ],
  missing: [
    "A law that generates the third return, the controlled pulse shapes, and the clock calibration.",
    "An internal spatial geometry, a dynamical stress tensor and a continuum perturbation limit.",
    "A radiation sector, dark energy, and the reference pair density.",
    "A primordial spectrum that fixes the amplitude and scale of the proposed ripple."
  ],
  retired: [
    "The overlap as the size of space.",
    "Identifying the tested Simple Harmonic Universe with a stable eternal cycle.",
    "Gabriel’s horn as a literal part of the model.",
    "Tetranacci as the fourth dimension or as the source of mass.",
    "The rule’s 3×3 matrix as a spacetime metric."
  ]
};
