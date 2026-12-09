/* Lesson text for every chapter, at three reading levels, plus the guided exercise and presets.
   Presets map explorer element ids to values (see lib/bridge.js). House style: short sentences,
   no em dashes, and every physical claim labelled in the ledger. */
"use strict";
const lessons = {
  primordial: {
    "plain": "Time alone flips between two states. Space alone starts as a flat line. Let neighboring places flip a little after one another and a square wave travels along the line. In this illustration its push and pull give the line a profile, and a smoothed response gives the shape used for the mass and energy waves. Their sum is the confluence.",
    "mid": "The explorer prescribes staggered flip phases along one open line. Each state drives one sign of the spatial slope. A direct response yields a triangle wave. Retaining the fundamental of the drive yields the smooth profile, and the two modes are drawn as shifted copies. The summed wave is a candidate for a pattern with its own internal volume and clock.",
    "math": "The drive is F = −sgn(sin[k(x−s)]), with k = π/2 and configuration advance s. Integrating ∂q/∂x = F gives the triangle. Keeping only the fundamental of F gives q = cos[k(x−s)] after normalization. The two shifted cosines sum to 2 cos(θ/2)q. Successive flip samples at one position are (−1)ⁿ times a constant. The collective-state explorer tests that input.",
    "look": "Press <b>Flip state</b> twice in Time alone, then move the marker in Space alone. In The traveling time wave, compare <b>Together</b> with <b>Staggered along the line</b>. In The spatial response, compare <b>Direct push and pull</b> with <b>Smoothed response</b>. Then add the two modes and see their sum.",
    "next": "The next chapter isolates relative phase and shows how it changes the result when two amplitudes are compared.",
    "presets": [
      ["Time alone", { pause: "play", view: "time" }],
      ["Space alone", { pause: "play", view: "line", observer: 4, position: 0.75 }],
      ["Watch the flip travel", { pause: "play", view: "flip", timing: "staggered", observer: 4, position: 0.75 }],
      ["Compare the direct response", { pause: "play", view: "response", response: "direct", observer: 4, position: 0.75 }],
      ["Show the smoothed response", { pause: "play", view: "response", response: "smooth", observer: 4, position: 0.75 }],
      ["See the four waves", { pause: "play", view: "waves", observer: 4, position: 0, offset: 45 }],
      ["Align the waves", { pause: "play", view: "confluence", observer: 4, position: 0, offset: 0 }],
      ["Oppose the waves", { pause: "play", view: "confluence", observer: 4, position: 0, offset: 180 }]
    ]
  },
  feedback: {
    plain: "At one place on the primordial line, the time square wave switches between + and −. Two flips bring the same sign back. Now suppose earlier wave readings can return right at the flips. On the move from tick 2 to tick 3, two returns carry 2 and 1, giving 3. A third return brings one more 1, giving 4. The schedule is the same in both cases. The wave readings carry the difference.",
    mid: "Each boundary of the time square wave cues an update. The colors show returns that have taken one, two, or three ticks to arrive. At full strength the third return gives tribonacci. When its strength follows the prescribed overlap, the fraction drops below 5/27 between ticks 2 and 3. An actual return path and its timing would have to come from a physical mechanism.",
    math: "The flip state is (−1)ⁿ at one sampling position. At the n → n+1 transition the trial adds xₙ + xₙ₋₁ + εₙxₙ₋₂. Compare εₙ = 0, 1 and sech(1.5n ln τ). The flip sets the cadence and the return paths set the lags. The threshold 5/27 belongs to the fixed polynomial λ³ − λ² − λ − ε. The fading trial uses a variable coefficient and a prescribed balance.",
    look: "Start with <b>Time flip alone</b> and press <b>Next flip</b> twice. Compare <b>Two returns</b> and <b>Three returns</b> at tick 2. Follow the arrows to tick 3 and check why the sum changes from 3 to 4. Then use <b>Compare fading at tick 3</b> to see how much of the third reading gets through.",
    next: "The Third Echo tests a switch that can keep the third route open after the overlap fades.",
    presets: [
      ["Time flip alone", { pause: "play", feedback: "flip", step: 0 }],
      ["Two returns", { pause: "play", feedback: "fib", step: 2 }],
      ["Three returns", { pause: "play", feedback: "trib", step: 2 }],
      ["Compare fading at tick 3", { pause: "play", feedback: "fade", step: 3 }]
    ]
  },
  echo: {
    plain: "When two strong waves pass the switch together, they can leave it in its second resting state. Send a fresh pulse after they pass. It comes back by three routes if the switch stayed on and by two if it stayed off. The numbers from the two cases follow different rules.",
    mid: "The pilot overlap writes a bistable reflector. A later probe tests it after the overlap has decayed. With two fixed routes and a third on, matched splitters return amplitudes delayed by one, two, and three ticks. The physical probe decays, and the scaled amplitude follows tribonacci when all three returns are in phase.",
    math: "The write law is ṁ = m − m³ + 0.9|uv|². For a latched reflector, the balanced reciprocal splitter tree gives aₙ = aₙ₋₁/2 + aₙ₋₂/4 + aₙ₋₃/8. The rescaling xₙ = 2ⁿaₙ makes all three coefficients 1. The passive recurrence has leading eigenvalue τ/2. The lasting state in this test is the reflector’s bit.",
    look: "Compare <b>Balanced collision</b> and <b>One mode</b>. On the left check the purple reflectivity at the dotted probe-launch line. Then compare the first eight readings. Under <b>Reverse the third echo</b>, the switch stays on and the numbers change.",
    next: "From Echoes to Collective States decodes the raw probe signal and tests what a separate receiver can keep from its readings.",
    presets: [
      ["Balanced collision", { background: "balanced", tick: 7 }],
      ["One mode", { background: "single", tick: 7 }],
      ["Unequal collision", { background: "unequal", tick: 7 }],
      ["No lasting switch", { background: "instant", tick: 7 }],
      ["Reverse the third echo", { background: "reverse", tick: 7 }],
      ["Delay the third echo", { background: "late", tick: 7 }],
      ["Read tick 100", { background: "balanced", tick: 100 }]
    ]
  },
  collective: {
    plain: "The echo arrives as a series of pulse readings. The detector uses three at a time to recover two modes and see how they turn and fade. A receiver can add the readings to a running record. With different prepared pulses and an intensity-weighted receiver, you can adjust three coordinates of that record independently.",
    mid: "The two decoded modes recover the Tribonacci phase and balance on held-out echo ticks. Accumulation gives positive future-directed increments in the unnormalized record. The ordinary full receiver permits two independent normalized changes at fixed incoming energy and record strength. Weighting by intensity permits three in the tested preparation. The shared carrier produces a fixed record shape at fixed energy.",
    math: "Let Kₙ = 2ψₙψₙ† for the decoded pair and Hₙ = Σⱼ≤ₙwⱼKⱼ. Normalize T = Tr(H)/2 to plot X/T. Use det(H′−H) for the interval between unnormalized records. The full ordinary lag Gram matrix has only three Toeplitz correlations. With T fixed that leaves at most two shape changes. The intensity-weighted full record has a rank-three shape Jacobian for the specified source.",
    look: "Try <b>Third reflector off</b>, then <b>Four readings on the sphere</b>. Compare <b>Keep every reading</b> with <b>Keep only the last two</b> at the same tick. Under Change the preparation, compare the ordinary receiver and the intensity-weighted receiver, then replay a change in one coordinate.",
    next: "Return to the light-cone chapter to compare the sphere with the Lorentz boost and pair-mass calculation.",
    presets: [
      ["Read a turning pair", { view: "echo", reflector: "on", tick: 12 }],
      ["Third reflector off", { view: "echo", reflector: "off", tick: 12 }],
      ["Four readings on the sphere", { view: "record", seed: "equal", policy: "cumulative", tick: 3, interval: "2" }],
      ["Keep every reading", { view: "record", seed: "probe", policy: "cumulative", tick: 6, interval: "2" }],
      ["Keep only the last two", { view: "record", seed: "probe", policy: "rolling", tick: 6, interval: "2" }],
      ["Ordinary full record", { view: "control", receiver: "ordinary", move: "reference" }],
      ["Change one coordinate", { view: "control", receiver: "weighted", move: "plus2" }],
      ["Shared-carrier control", { view: "control", receiver: "shared", carrier: "behind" }]
    ]
  },
  wavebounce: {
    "plain": "The two waves can reinforce or cancel as their alignment changes. This experiment gives an observer inside the combined wave a way to read its size. When the waves reach opposition, the volume bottoms out and starts growing again.",
    "mid": "At the threshold between locking and repeated slips, the trial yields exactly the effective free-scalar bounce. Moving the detuning off threshold leads to either a fixed relative phase or repeated slips with divergent trial volume at alignment. The summed brightness and the inferred volume also have different shapes.",
    "math": "For time in units of tᴮ, δ′ = cos δ − d, δ(0) = π and V/Vᴮ = 1/|sin(δ/2)|. At d = 1, cot(δ/2) = t/tᴮ. Thus V/Vᴮ = √[1+(t/tᴮ)²] and ρ/ρ꜀ = (Vᴮ/V)². The matching LQC calibration is tᴮ⁻² = 24πGρ꜀ in units c = 1.",
    "look": "Try the central bounce and the readings on either side. Move the detuning down or up one step and compare the phase-behavior readout.",
    "next": "Two branches, two clocks shows the scalar-field description of the same background at threshold.",
    "presets": [
      [
        "Bounce",
        {
          "detuning": 1,
          "time": 0
        }
      ],
      [
        "Phase locks",
        {
          "detuning": 0.99,
          "time": 8
        }
      ],
      [
        "Repeated phase slips",
        {
          "detuning": 1.01,
          "time": 8
        }
      ]
    ]
  },
  masscompare: {
    "plain": "Two waves can cancel in the sum while both still have full strength. If a small disturbance responds to their combined intensity, cancellation removes its mass in this test. If it responds to the pair overlap, it keeps its mass.",
    "mid": "The two probe laws agree at equal strengths and alignment. A 90° separation already divides the predictions by a factor of two. At 180° the pair law stays at its baseline and the intensity law reaches zero. The simulation measures motion at fixed momentum and obtains a phase rate separately by interference.",
    "math": "For a mode share s, g_pair = 2√[s(1−s)] and g_intensity = [1 + g_pair cos θ]/2. The assumed probe law gives E² = p² + g² and group speed p/E in units c = ℏ = 1. At p = 0, g is the phase rate relative to a coherent reference.",
    "look": "Compare balanced alignment, 90°, and exact cancellation. Then change the balance to see its separate effect on both couplings.",
    "next": "Does matter come out? tests a separate calibration linking the recurrence to an expanding background.",
    "presets": [
      [
        "Aligned",
        {
          "phase": 0,
          "share": 50
        }
      ],
      [
        "Quarter turn",
        {
          "phase": 90,
          "share": 50
        }
      ],
      [
        "Cancellation",
        {
          "phase": 180,
          "share": 50
        }
      ],
      [
        "90/10 shares",
        {
          "phase": 0,
          "share": 90
        }
      ]
    ]
  },
  map: {
    plain: "Start with one open line of space. Two waves travel along it and a local time reading flips back and forth. Their combined pattern is the confluence. The model asks whether a universe with three independent directions and a clock that keeps a record could arise within it. The tour follows that idea and marks which parts are calculations and which are proposals.",
    mid: "Begin with the primordial line and the phase and balance of the two modes. The recurrence chapters show what changes when a third reading returns. The echo receiver then measures the turning mode and tests which changes a collective record can store. The light-cone, bounce and matter chapters explore physical interpretations of these relationships.",
    math: "Two amplitudes Aₘ e^{iφₘ}, Aₑ e^{iφₑ} define a balance β = ln(Aₘ/Aₑ) and a relative phase θ. Under the tribonacci recurrence the ratio of its two root patterns changes by μ/τ per step, an SL(2,C) map with rapidity 1.5 ln τ = 0.914 and rotation arg μ = 124.69°. The normalized overlap is 2AₘAₑ = sech β = 1/γ, whose square equals the LQC effective bounce density ρ/ρ꜀ = sech²(√(12πG)φ). Physical mass per particle changes by det^(2/3) per step if a step counts Δ ln a = ln(λ/r)/3, so det = 1 gives dust-like matter and a ∝ t^(2/3).",
    look: "Click <b>The Primordial Line</b> to see what moves, what flips and what the two waves make together.",
    next: "Begin with the spatial line and the two-state temporal reading."
  },

  qphase: {
    plain: "At Align, a high point on one wave meets a high point on the other. Their heights add, so the teal wave gets taller and + is certain. At Oppose, a high point meets an equally low point. They add to zero all along the line, so the teal wave goes flat and + is impossible. Both waves kept exactly the same strength. Only the angle between them changed, and that angle alone decided the result.",
    mid: "Align sets the relative phase to 0°. Oppose sets it to 180°. A quantum Z gate makes that change by flipping the sign of |B⟩ while leaving |A⟩ as it is. Both components keep the same strength. The + measurement detects only their alignment. This is the first building block: a relationship between two modes that is real and measurable without either mode being anywhere.",
    math: "Write |ψ⟩ = (|A⟩ + e^{iθ}|B⟩)/√2 and use b for the measurement reference. The teal sum has peak magnitude |cos((θ − b)/2)|, so P(+) = [1 + cos(θ − b)]/2. The gate Z = diag(1, −1) adds π to θ and preserves both magnitudes. The Bloch sphere drawn here reappears in chapter 7 as the sky of light-ray directions: a two-component amplitude is a spinor.",
    look: "Look at the purple and amber waves at the top. Press <b>Align</b>, then <b>Oppose</b>. Watch the teal line underneath. Finish with <b>Quarter turn</b> to see the result halfway between the two settings.",
    presets: [["Align", { basis: 0, phase: 0 }], ["Quarter turn", { basis: 0, phase: 90 }], ["Oppose", { basis: 0, phase: 180 }]],
    next: "Next, give each mode a rotation of its own and see how two directionless patterns can make a direction."
  },

  orbit: {
    plain: "A single spinning mode is perfectly round, like a ring with no front or back. Add a second mode spinning the other way and the ring breaks into petals: bright where the two agree, dark where they cancel. That is where the shapes of electron orbitals come from. The more evenly the two modes share their strength, the sharper the petals. Lay the same two modes out in time instead of space and the petals become beats: brightening and dimming in rhythm.",
    mid: "In space, two counter-rotating modes with strengths A₊ and A₋ give 2ℓ lobes. Their contrast is set by the balance and equals sech β, and the relative phase decides where the lobes point. In time, two levels with different lifetimes give a decaying beat. The balance drifts as one mode dies away, while the phase turns. The ratio of those two rates, the pitch, is 2.381 for the tribonacci clock and 0.950 for neutral kaons. Time needs no closure, so any turn per step is allowed.",
    math: "ψ(φ) = A₊e^{iℓφ} + A₋e^{−iℓφ+iα} gives |ψ|² = A₊² + A₋² + 2A₊A₋ cos(2ℓφ − α). With β = ln(A₋/A₊), contrast = sech β and ⟨L_z⟩ = −ℓħ tanh β. For lifetimes, I(t) = A_L²e^{−Γ_L t} + A_S²e^{−Γ_S t} + 2A_LA_S e^{−Γ̄t} cos(Δω t − α), with pitch Δω/(ΔΓ/2). Tribonacci, relative to its growing part, has ΔΓ/2 = 1.5 ln τ = 0.914 and Δω = arg μ = 2.176 per step.",
    look: "Start in the left panel. Press <b>One mode dominates</b> and see the shape turn almost round. Press <b>Equal strengths</b> for full petals. Then compare the beats: <b>Tribonacci beat</b> and <b>Kaon beat</b>, and read the pitch in the readouts.",
    presets: [
      ["One mode dominates", { pause: "play", beta: 2.5, alpha: 0 }],
      ["Equal strengths", { pause: "play", beta: 0, alpha: 0 }],
      ["Lopsided", { pause: "play", beta: 0.9, alpha: 0 }],
      ["Tribonacci beat", { tm: "trib" }],
      ["Kaon beat", { tm: "kaon" }],
      ["Equal lifetimes", { tm: "equal" }]
    ],
    next: "So far the balance and the phase were set by hand. Next, ask which simple rules can change both on their own."
  },

  ladder: {
    plain: "Start with two familiar rules. The pure flip alternates between two values at fixed strength. Fibonacci has a growing pattern and a second pattern that flips each step. A rule that remembers three values can do something new: turn the second pattern by an in-between angle while the balance keeps moving. That is the first rule that flows. Slide the merge from Fibonacci to tribonacci and watch the moment the turning is born.",
    mid: "Each root of a rule is one pattern. Its size says how fast that pattern grows and its angle says how far it turns per step. A real negative root can only flip by 180°. A turn by any other angle needs a complex pair, and a pair has equal sizes, so the balance between the pair members never changes. To turn and progress at once you need a growing root plus a pair: three roots. In the merge rule, the flipping root of Fibonacci and a dormant root at zero slide together, collide at −1/3 when ε = 5/27, and leave the line as a pair that starts at 180° and opens to 124.69°.",
    math: "xₙ₊₁ = xₙ + xₙ₋₁ + εxₙ₋₂ has characteristic polynomial λ³ − λ² − λ − ε with discriminant 5 − 22ε − 27ε² = 0 at ε = 5/27, roots 5/3, −1/3, −1/3. Two real roots must collide before becoming a conjugate pair: an exceptional point. det = ε. The merge is invertible for ε > 0 and preserves oriented volume at ε = 1. Among xₙ = Σ_{i≤k} xₙ₋ᵢ, only k = 3 has exactly one growing root and one conjugate pair; k = 4 adds a flip at −0.7748 and has det −1.",
    look: "Press <b>Pure flip</b> and watch the right panel: two points, back and forth. Try <b>Fibonacci</b>: still a line, but now it moves toward the centre. Press <b>Merge, ε = 0.1</b>, then <b>Near the collision</b>, then <b>Tribonacci</b>, and watch the root plot in the middle.",
    presets: [
      ["Pure flip", { rule: "flip" }],
      ["Fibonacci", { rule: "fib" }],
      ["Merge, ε = 0.1", { rule: "merge", eps: 0.1 }],
      ["Near the collision", { rule: "merge", eps: 0.185 }],
      ["Merge, ε = 0.5", { rule: "merge", eps: 0.5 }],
      ["Tribonacci", { rule: "trib" }],
      ["Tetranacci", { rule: "tetra" }]
    ],
    next: "Three is the smallest rule that flows. Next, see a second way to arrive at the same rule: counting measurement histories."
  },

  trib: {
    plain: "At a cutoff of three, a surviving record with three or more checks can end in C, CQ, or CQQ. Take away that ending and you have a shorter surviving record. So the new count is the last three counts added together. That is the tribonacci rule. A cutoff of two gives Fibonacci instead. What would give the primordial waves that much memory is still open.",
    mid: "The three quiet-streak counts have a simple update. A click from any of the three streak lengths resets the count to zero. A quiet result advances the streak by one, until it reaches the cutoff. That produces the three-term rule, with growth factor 1.839 and turn 124.69° per step. Fibonacci’s two-state rule has a growth factor of 1.618 and its other component flips at each whole step, exactly as the ladder chapter showed.",
    math: "Fibonacci has roots Φ = (1 + √5)/2 and −1/Φ. Their relative phase advances by π each step. Tribonacci has roots τ, μ and μ̄ of λ³ − λ² − λ − 1 = 0. Their product gives |μ| = 1/√τ. Their sum gives cos(arg μ) = (1 − τ)√τ/2. Thus τ ≈ 1.83929 and |arg μ| ≈ 124.69°. The determinant τ|μ|² = 1 means the rule can be run backward exactly.",
    look: "Find <b>Looking straight down the spiral</b>. Press <b>Two terms</b> and look for points along a line. Press <b>Three terms</b> and watch how the points go around the center.",
    presets: [["Two terms", { kk: "2", rmode: "norm" }], ["Three terms", { kk: "3", rmode: "norm" }], ["True-scale spiral", { kk: "3", rmode: "true" }], ["Four terms", { kk: "4", rmode: "norm" }]],
    next: "The rule turns and progresses. Next, see why a clock needs both: a turn alone can’t tell one visit from the next."
  },

  spiral: {
    plain: "When the two waves stay in the same strength balance, each turn lies on top of the last. When that balance changes, each turn sits farther along the drawing. The gold angle can be the same on two turns, but the two waves will have different strengths relative to each other. The spiral shows both facts on one picture, and that pair of readings is what lets it work as a clock.",
    mid: "The pitch is how much the green balance reading changes over one full turn. In Hold balance fixed it is zero. In Let balance change it is about 0.524 on the logarithmic scale. A periodic phase repeats, so the angle alone cannot identify which lap you are on. Here the balance supplies a second reading. For tribonacci the turn per unit of balance is 2.381 radians.",
    math: "Use θ(s) for angle and β(s) = ln(Aₑ/Aₘ) for progression. With the Gaussian profiles in this explorer, β = ½ ln(pₑ/pₘ) + sd/σ². Each full turn spans 2π/Δk along s, so the pitch is Δβ = 2πd/(Δkσ²). For tribonacci the corresponding ratio is arg μ/(1.5 ln τ) = 2.381. Chataignier, Höhn and colleagues show that winding numbers of a periodic clock give no invariant relational observables, which is why the second reading matters.",
    look: "Look at the large 3D drawing. Press <b>Hold balance fixed</b>, then <b>Let balance change</b>. Look for turns that were on top of each other and now sit side by side.",
    presets: [["Hold balance fixed", { unb: false, bal: 50, pmode: "beta", rmode: "env", wid: 4, dk: 3, sep: 0 }], ["Let balance change", { unb: false, bal: 50, pmode: "beta", rmode: "env", wid: 4, dk: 3, sep: 4 }], ["Show phase pinches", { unb: false, bal: 50, pmode: "beta", rmode: "a", wid: 4, dk: 3, sep: 4 }]],
    next: "Next, take tribonacci’s own two patterns and use them as the two waves."
  },

  bridge: {
    plain: "At step 0 the two contributions add up to 1. At step 3 they add up to 4, just as the add-three rule gives. For the wave picture we use the lengths of both arrows as strengths and scale them so their squared lengths add up to one whole, like slices of one pie. One share grows as the other shrinks, and the overlap between them is largest when the shares are equal.",
    mid: "The decomposition is exact at integer steps. The growing component has one real coefficient. The rotating component needs a size and an angle. Together these account for the three starting values. Normalizing their strengths gives an overlap of ½ sech of the balance, which peaks at equal strengths. One step multiplies the ratio of the two parts by μ/τ: a size change of τ^(−1.5) and a turn of 124.69°.",
    math: "Write xₙ = Cτⁿ + 2 Re(Dμⁿ). The magnitude ratio r changes by τ³ᐟ² per step. Choosing normalized amplitudes r/√(1+r²) and 1/√(1+r²) gives product r/(1+r²) = ½ sech(ln r), maximal at r = 1. The map ζ → (μ/τ)ζ on the ratio is a Möbius transformation with determinant-one matrix diag((τ/μ)^½, (μ/τ)^½).",
    look: "Press <b>Inspect step 0</b> and look at the highlighted table row. Compare Growing part plus Turning part with Rule’s number. Repeat with <b>Inspect step 3</b>.",
    presets: [["Inspect step 0", { pause: "play", n: 0 }], ["Inspect step 3", { pause: "play", n: 3 }]],
    next: "The second view puts those strengths and the angle back into the overlap picture. Watch the envelope and the pinches inside it."
  },

  turn: {
    plain: "The dotted line shows how strongly the two waves overlap at each step. It is highest where their strengths are equal and fades on both sides. The solid line also takes their angle into account, so it pinches to zero whenever they point opposite ways. The tour used to call this curve the size of space. It now reads the dotted envelope as the amount of overlap available. The light-cone chapter reads it as a clock rate, and the bounce chapter uses its square for normalized density.",
    mid: "Two structures share this picture. The smooth envelope tracks how much overlap is available: ½ sech of the balance. The pinches inside it depend on the relative phase, one every 2.887 steps. Move the balance and the centre of the overlap shifts. The shaded window, about 8.56 steps wide, counts where the overlap clears a display threshold of 0.02. The envelope’s shape, sech, reappears as a boost’s clock rate in chapter 7. Squaring the normalized overlap gives the density profile in chapter 9.",
    math: "For amplitude ratio r, normalization gives P = AₘAₑ = 1/(r + 1/r) = ½ sech(ln r), and in tribonacci mode ln r grows by 1.5 ln τ per step. The phase-weighted overlap is w = P(1 + cos θ). The contrast 2P/(Aₘ² + Aₑ²) = sech β is the visibility of the interference. The width of P > 0.02 is 2 arccosh(25)/(1.5 ln τ) = 8.56 steps.",
    look: "Look at the dotted and solid gold lines in the graph beside the tube. Press <b>Equal starting weights</b>, then <b>Shift the balance</b>. Notice which part of the graph the dotted hill moves toward. Then compare <b>Tribonacci step 0</b> and <b>step 1</b> with the table below.",
    presets: [
      ["Equal starting weights", { src: "trib", pause: "flux", sTube: true, sClk: true, bal: 50, phi: 0 }],
      ["Shift the balance", { src: "trib", pause: "flux", sTube: true, sClk: true, bal: 85, phi: 0 }],
      ["Tribonacci step 0", { src: "trib", pause: "flux", sTube: true, sClk: true, sHel: false, sSum: false, bal: 50, phi: 0, prb: 0 }],
      ["Tribonacci step 1", { src: "trib", pause: "flux", sTube: true, sClk: true, sHel: false, sSum: false, bal: 50, phi: 0, prb: 2.5 }]
    ],
    next: "The envelope is sech of the balance. Next, see why that is exactly what special relativity calls 1/γ."
  },

  spinor: {
    plain: "Two complex numbers can describe a ray of light: which way it points across the sky, and how bright it is. Feed in the two primordial modes and you get such a ray. One tribonacci step does two things to it at once. It spins the sky by 124.69°, and it boosts it, the way the sky looks different to someone moving at 72% of light speed. Keep stepping and the ray spirals from one pole of the sky to the other. The balance between the modes turns out to be exactly the boost, and their overlap is how fast a clock moving at that speed ticks.",
    mid: "Two amplitudes form a spinor, and every spinor defines a null vector: a light ray. Normalized to t = 1, its direction has z = tanh β along the pole and a sideways part sech β at the relative-phase angle. One step multiplies the spinor ratio by μ/τ, which is a Lorentz transformation: a boost with rapidity 0.914 and a rotation by 124.69° about the same axis. So the balance β is a rapidity, γ = cosh β, and the overlap sech β is 1/γ. Two nonparallel rays add to a massive vector. Their m² grows by τ per step under the raw lift and stays constant under the Lorentz lift.",
    math: "For ψ = (a, b): t = |a|² + |b|², z = |a|² − |b|², x + iy = 2āb, with t² − |x|² = 0. The step diag(τ, μ) acts on ζ = b/a as ζ → (μ/τ)ζ, represented by diag((τ/μ)^½, (μ/τ)^½) ∈ SL(2,C). Its eigenvalue ratio τ/μ = τ^(3/2)e^{−i arg μ} gives rapidity ln τ^(3/2) = 0.914 (v = 0.723c) and rotation 124.69°: a loxodromic element. For k₁, k₂ null, (k₁ + k₂)² = 4|a₁b₂ − a₂b₁|² ∝ |τμ|²ⁿ = τⁿ under the raw lift. Dividing that lift by √(τμ) gives the same ratio and preserves m². The 3×3 companion matrix itself preserves no metric; the Lorentz structure lives on the two-mode ratio.",
    look: "Watch the gold ray on the sphere. Press <b>Rotation only</b>: the ray circles a latitude. Press <b>Boost only</b>: it slides along a meridian. Press <b>Boost and rotation</b>: a loxodrome. Then check the mass bars on the right: the raw mass squared grows by the same factor at each step.",
    presets: [
      ["Rotation only", { part: "rot" }],
      ["Boost only", { part: "boost" }],
      ["Boost and rotation", { part: "both" }],
      ["At equal strengths", { pause: "play", n: 0 }],
      ["Three steps on", { pause: "play", n: 3 }],
      ["Four readings", { pause: "play", part: "both", n: 3, b0: 0, p0: 0, tetra: true }]
    ],
    next: "The collective-state experiment tests what a receiver can make from several readings. Continue to Loop and Record to see how the phase and balance shape the spiral."
  },

  loop: {
    plain: "One tribonacci step turns the phase by 124.69° and shifts the balance by 0.914. The angle wraps on the dial, and the changing balance moves the point along the spiral. The exact whole-step angles never coincide. The Rauzy picture follows a different operation: taking the next letter of the substitution word. The primordial flip, the wave alignment used in the bounce trial and the internal turn are separate readings.",
    mid: "A rotation and boost along the same axis make a loxodromic spiral. Far from the bounce, each full turn reduces the overlap by a factor of about 0.0714. The Rauzy fractal comes from projecting letter counts onto the contracting plane. Its torus translation describes that symbolic walk. The Primordial Line gives the separate proposal for the waves’ physical setting.",
    math: "The SL(2,C) step factors into commuting rotation and boost. The substitution σ: 1 → 12, 2 → 13, 3 → 1 gives z(σ(u)) = μ z(u), while the next-letter walk corresponds to a translation on T². The history count grows by ln τ per step and the rapidity is 1.5 ln τ. With u = ln(a/a_B), the scalar bounce gives |β| = arcosh(e^(3u)). The phase rate per e-fold approaches 7.14 far from the bounce. The envelope is sech β = e^(−3u). In the same asymptotic regime, the frequency estimates per ln k are 14.3 in a matter era and 3.57 in a stiff era. The field-clock identity and the fixed e-fold calibration agree in slope far from the bounce. The Rauzy boundary dimension is about 1.09 and the spiral length is 3.90 in units of its widest radius per side.",
    look: "Press <b>The loop only</b> to put all the phase dots on one circle. Press <b>Loop and record</b> to make the radius depend on balance. Then press <b>The turned copy</b>: the white dots are the whole shape turned 124.69° and shrunk, and they cover exactly the purple piece. Then press <b>Finite area, endless edge</b>: the white outline is infinitely long but encloses a finite area. Last, the ripple presets show one estimate measured three ways.",
    presets: [
      ["The loop only", { rec: "loop" }],
      ["Loop and record", { rec: "spiral" }],
      ["The turned copy", { copy: true, walk: false, edge: false }],
      ["Walk the word", { copy: false, walk: true }],
      ["Ripple in size", { era: "a", scale: "lin" }],
      ["Same pattern every turn", { era: "a", scale: "log" }],
      ["Ripple, matter era", { era: "mat", scale: "lin" }],
      ["Finite area, endless edge", { edge: true, copy: false, walk: false }]
    ],
    next: "In relativity, a clock’s rate depends on how it moves. Next, read the overlap against a different clock and find a bounce."
  },

  clocks: {
    plain: "Without an outside clock, you tell time by watching one thing change against another. Here the clock is a smooth field, and the thing you watch is the size of the universe. The basic quantum equation gives two separate stories: one universe shrinking to nothing, one growing from nothing. A refined version joins them into one bounce. At the bounce, the overlap of the two modes peaks. And the two clocks trade places: the size clock stops, and the rate between them passes through 1/0. If you write that rate as a pair of numbers instead of dividing, it passes through 1/0 smoothly, like a hand passing the top of a dial. The proposal that records accumulate away from the bounce on both sides is a separate hypothesis.",
    mid: "The Wheeler–DeWitt equation for a universe with a massless field has expanding and contracting branches. Loop quantum cosmology’s effective equations connect them: v = v_B cosh φ and ρ/ρ꜀ = sech² φ in units where √(12πG) = 1. The project’s overlap 2AₘAₑ = sech β is exactly the square root of that density when β is the field clock. The size clock runs at tanh β relative to the field clock, so the inverse rate coth β passes through 1/0 at the bounce. Divide, and it jumps from −∞ to +∞. Keep it as the pair [cosh β : sinh β] instead, and it moves smoothly through a single point, +1/0, shared by both sides; −1/0 is a different point that would need the field clock itself to reverse. The rates obey field² = size² + (sech β · field)².",
    math: "∂²_φΨ = (4πG/3)∂²_αΨ with α = ln a; effective LQC: H² = (8πG/3)ρ(1 − ρ/ρ꜀), solved by v = v_B cosh(√(12πG)(φ − φ_B)). With n_size = ln v and n_field = √(12πG)φ: dn_size/dn_field = tanh β, dn_field/dn_size = coth β, and dn_field² = dn_size² + (sech β dn_field)². In the affinely extended reals the limits at β → 0± are distinct. On the oriented projective line (pairs [u : v] up to positive scaling) the path [cosh β : sinh β] is continuous and passes through [1 : 0] = +1/0; [−1 : 0] = −1/0 needs cosh β < 0 and is never reached. The extended tribonacci sequence with seeds 0, 0, 1 has example ratios +1/0, 0/0, 0/1, −1/0. Its exact zeros are at n = 0, 1, −3, −16. The 0/0 is only in the ratio: the full state (x₂, x₁, x₀) = (1, 0, 0) is never zero, because the rule is invertible.",
    look: "Press <b>Just before</b>, <b>At the bounce</b>, then <b>Just after</b>. On the extended line the gold dot jumps from one end to the other. On the middle circle, where nothing is divided, it slides straight through +1/0. Then compare <b>Tribonacci ratios</b> with <b>Fibonacci ratios</b> in the lower right, and find the 0/0 in the strip beneath them.",
    presets: [
      ["Long before the bounce", { pause: "play", phi: -2.5 }],
      ["Just before", { pause: "play", phi: -0.15 }],
      ["At the bounce", { pause: "play", phi: 0 }],
      ["Just after", { pause: "play", phi: 0.15 }],
      ["Tribonacci ratios", { rule: "trib" }],
      ["Fibonacci ratios", { rule: "fib" }]
    ],
    next: "The bounce gives a minimum of volume. Next, ask whether the rule’s mass behaves like dust as the background expands."
  },

  matter: {
    plain: "In a universe dominated by dust, particle masses stay constant and expansion dilutes their number density. Can the pair mass reproduce that expansion law? A step counted by the field gives fading physical mass. A step counted by size gives constant mass at determinant 1, the value for tribonacci.",
    mid: "The raw pair mass grows by √τ per step. Both runs start on an expanding background. With Clock A the field approaches a constant and the pair component eventually scales like radiation, giving a ∝ t^0.50. With Clock B at det = 1 the chosen comoving mass grows as a, so the physical mass stays constant and a ∝ t^0.667 at late times.",
    math: "H² = ρ(1 − ρ) with ρ = p²/(2a⁶) + K·M(n)/a⁴ and M(n) = (λρ_μ)ⁿ. Clock A: n = φ/Δφ with Δφ = ln(λ/ρ_μ)/√(12πG). Clock B: n = ln a/(ln(λ/ρ_μ)/3). In Clock B m_phys = M/a changes by (λρ_μ²)^(2/3) = det^(2/3) per step. Starting on the expanding branch, Clock B with det = 1 gives d ln a/d ln t → 0.667 and Clock A gives 0.500. The audit gives the asymptotic calculation and independent solver check.",
    look: "Read the left panel at the right edge: gold settles on the matter line, blue on the radiation line. Press <b>det = 0.9</b> and <b>det = 1.1</b> and watch the gold mass leave 1. Press <b>Tribonacci (det 1)</b> to return.",
    presets: [
      ["Tribonacci (det 1)", { det: 1 }],
      ["det = 0.9", { det: 0.9 }],
      ["det = 1.1", { det: 1.1 }],
      ["Read early (t = 1)", { cur: 0 }],
      ["Read late (t = 10⁸)", { cur: 8 }]
    ],
    next: "The ledger collects every result with its status, including the ones that failed."
  },

  ledger: {
    plain: "Here are three ways to read the table. Some rows are <b>derived</b>: they follow from the math once the starting choices are made. Some are <b>assumed</b>: choices or interpretations the model adds. Some are <b>refuted</b>: ideas we tested and that did not hold up, kept so you can see how the model changed. The biggest change is the first idea itself. The overlap used to be read as the size of space. The overlap can give a clock-rate ratio. Its square can give the normalized bounce density.",
    mid: "Read each row with its conditions. Normalizing the modes is a choice. A sech-shaped overlap that peaks at equal strengths is a consequence. The normalized overlap gives 1/γ for a rapidity. Its square matches the free-scalar bounce density under the field-clock identification. That the primordial modes really are a spinor of our spacetime, or that a rule step counts e-folds of size, are hypotheses. The refuted rows record readings that failed tests.",
    math: "Derived rows are statements about the recurrence, its root patterns, or standard equations once the model’s identifications are made. Assumed rows are those identifications. The decisive open item is a mechanism: why the step is Δ ln a = ½ ln τ, what drives and times a third return, and what fixes the reference pair density K.",
    look: "Find the row about the overlap and the row about the matter era. Read their status labels and what each depends on.",
    next: "What drives the merger from two terms to three? Why would a step count growth in size? What could be measured?"
  },

  refs: {
    plain: "These are the published papers the tour leans on. They establish the standard pieces: how quantum cosmology handles time, how loop quantum cosmology produces a bounce, how a cyclic universe with these properties behaves, and how real particles show the same beat structure. None of them is about this project’s hypothesis.",
    mid: "Each entry says what it supports. Where a source is a critique, it is listed too, because the time-symmetric picture used in chapter 9 is debated.",
    math: "The arXiv identifiers are given so the derivations can be checked directly.",
    look: "Open any reference in a new tab. The archive links at the bottom lead to earlier versions of this site.",
    next: "Return to the map or the ledger to follow any result back to its chapter."
  },

  modes: {
    plain: "With the peaks together, both waves are strong at the marked slice and point the same way, so the tube is widest there. Moving the peaks apart makes both waves weaker at that slice, so it narrows. At Phases opposed the waves are strong but point opposite ways, so the tube pinches to zero. The tube shows the phase-weighted overlap: how much the two waves share, weighted by how well they line up.",
    mid: "Here the two modes have chosen bell-shaped strength profiles. Their product is a Gaussian envelope centred between them, and the relative phase adds pinches inside it. This side experiment separates the two effects that make the overlap small: weak overlap (peaks apart) and poor alignment (phases opposed).",
    math: "With Aₘ = √pₘ e^{−(s+d/2)²/2σ²} and Aₑ = √pₑ e^{−(s−d/2)²/2σ²}, the product is √(pₘpₑ) e^{−d²/4σ²} e^{−s²/σ²}. The phase-weighted overlap is w = AₘAₑ(1 + cos θ) with θ = Δk s + φ.",
    look: "Use the box above the tube labeled <b>Phase-weighted overlap</b>. Press <b>Peaks together</b>, then <b>Peaks apart</b>, then <b>Phases opposed</b>.",
    presets: [
      ["Peaks together", { src: "gauss", pause: "flux", unb: false, sTube: true, sClk: false, sHel: true, sSum: false, bal: 50, wid: 4, phi: 0, prb: 0, sep: 0 }],
      ["Peaks apart", { src: "gauss", pause: "flux", unb: false, sTube: true, sClk: false, sHel: true, sSum: false, bal: 50, wid: 4, phi: 0, prb: 0, sep: 8 }],
      ["Phases opposed", { src: "gauss", pause: "flux", unb: false, sTube: true, sClk: false, sHel: true, sSum: false, bal: 50, wid: 4, phi: 180, prb: 0, sep: 0 }]
    ],
    next: "Back on the main path, the next chapter asks which rules can change the balance and the phase on their own."
  },

  bounce: {
    plain: "The turning part gets smaller as you move right from the left edge. Farther right, the growing part takes over. Measuring all three numbers together makes a broad valley between those two ends. With these starting values, the three numbers never all vanish, so the valley stays above zero.",
    mid: "Here the displayed quantity is the length of the rule’s full three-component state, a different measure from the normalized overlap. Switching on finite reach multiplies it by a bell-shaped envelope. A peak introduced by that switch depends on the extra envelope you supplied.",
    math: "The raw display uses a(t) = ‖g(t) + s(t)‖₂, where the growing component scales as τᵗ and the rotating component has factor |μ|ᵗ. With finite reach enabled, the displayed value is a(t) exp(−(t − n꜀)²/(2w²)). These are two distinct definitions of the plotted quantity.",
    look: "Press <b>Raw size</b> and look at the line under <b>Size over time</b>. Follow it from the tall left end, through the dip, to the tall right end.",
    presets: [["Raw size", { env: false }], ["Apply the envelope", { wd: 5, nc: -2, env: true }]],
    next: "Back in the tour, the lengths of the two parts become normalized wave strengths."
  },

  cyclic: {
    plain: "At the bottom of the dip, the same universe stops shrinking and starts growing. That’s the bounce. At the top of the hump, it stops growing and starts shrinking. That’s the turnaround. In this side experiment we choose the smallest and largest sizes by hand. The law turns out to be a known solution of general relativity, the Simple Harmonic Universe, which is unstable once quantum effects are included.",
    mid: "Follow one cycle on the size graph. Growth slows as the curve climbs to a peak, stops there, then changes into contraction. The minimum and maximum are settings you choose. Its expansion law is exactly a closed universe with a negative cosmological constant and a w = −2/3 fluid. Mithani and Vilenkin showed it can tunnel to zero size, so a quantum version needs extra physics to stay cyclic.",
    math: "At zero growth per iteration, a(θ) = aₘᵢₙ + (aₘₐₓ − aₘᵢₙ)(1 − cos θ)/2, which solves H² = ω²[−1 + (aₘᵢₙ + aₘₐₓ)/a − aₘᵢₙaₘₐₓ/a²]. The three terms are curvature k = +1, Λ < 0 and w = −2/3 (arXiv 1109.0282). The slope vanishes at θ = 0 and π, where H changes sign.",
    look: "Find the line under <b>Scale factor</b>. Press <b>At the bounce</b> to move the marker to the bottom of a dip. Then press <b>At the turnaround</b> to move it to the top.",
    presets: [["At the bounce", { pause: "play", gr: 0, ph: 0 }], ["At the turnaround", { pause: "play", gr: 0, ph: 180 }]],
    next: "The main tour’s bounce does not choose its limits. The next side experiment returns to the 1/0 circle."
  },

  inv: {
    plain: "As 0.1 gets ten times smaller, its reciprocal gets ten times larger. The same calculation with negative numbers sends the result far off the other end of the number line. Bending the line into a circle brings both far ends to the same point at the top. That point lets us keep following the drawing. At exactly zero, ordinary division still has no answer.",
    mid: "Watch the point on the number line and its partner on the circle. On the line the reciprocal leaves the visible range near zero. The circle represents the two ends of the line with one added point. The bounce chapter adds a third picture: keep the pair of numbers instead of dividing, and +1/0 and −1/0 become two ordinary, separate points.",
    math: "On the real projective line a point [u:v] has affine coordinate u/v when v ≠ 0. Reciprocal exchange sends [u:v] to [v:u], interchanging [0:1] and [1:0]. The affinely extended reals instead add two points, +∞ and −∞.",
    look: "Press <b>Show both markers</b>. On the circle, watch the hollow dot move toward the bottom, where zero is. See where the filled dot goes at the same moment.",
    presets: [["Follow the reciprocal", { src: "inv", recip: false }], ["Show both markers", { src: "inv", recip: true }]],
    next: "Now use the same circle to read what happens when two waves almost cancel."
  },

  pinch: {
    plain: "Imagine adding one arrow six units to the right and another nearly six units to the left. What’s left is a tiny arrow. If the left arrow gets slightly longer than the right, the tiny arrow points the other way. In the explorer, the two big arrows turn smoothly and their tiny sum swings sharply when they nearly cancel. The spike is the turning speed of that sum.",
    mid: "The graph follows the phase rate of the combined wave. At opposition the amplitude difference appears in the denominator. Compare a slight advantage for either mode. The narrow spike changes sign, while each off-balance example still has a finite peak.",
    math: "For two waves at opposition with fixed and unequal amplitudes, the rate of the sum’s phase is (ωₘAₘ − ωₑAₑ)/(Aₘ − Aₑ). This can diverge as β = ln(Aₑ/Aₘ) approaches zero if the frequencies differ. At exact cancellation the phase is undefined.",
    look: "Press <b>Mass slightly stronger</b> and look for the spike in the rate graph. Press <b>Energy slightly stronger</b> and see what happens to the direction of that spike.",
    presets: [["Mass slightly stronger", { src: "pinch", wM: 1, wE: 2, beta: -0.08 }], ["Energy slightly stronger", { src: "pinch", wM: 1, wE: 2, beta: 0.08 }]],
    next: "A rate can also become huge when a size gets close to zero. Next, see how the two infinities look then."
  },

  bnc: {
    plain: "Changing by one unit is a much bigger deal when your size is two units than when it’s a hundred. The expansion rate divides the change by the current size. Near zero the rate becomes very negative while shrinking and very positive while growing. The circle joins those two ends at one seam. With the extended-line option on, the seam is split again so you can see which end each crossing left from.",
    mid: "Compare the two history strips. The number-line plot has spikes. On the circle, both extremes approach the same added point. With the two infinities kept apart, each crossing exits at one end and re-enters at the other, and the readout counts them by direction. This toy assumes a zero-size bounce, unlike the smooth LQC bounce in chapter 9. Here the jump is real even for pairs: the size has a kink at zero, so (ȧ, a) leaps from (−1, 0) to (+1, 0). In chapter 9 the pair passes smoothly through one point.",
    math: "For a(t) = |sin(ωt)|, H = ȧ/a = ω cot(ωt) away from the zeros of a. At t₀ = kπ/ω the one-sided limits are −∞ and +∞. The projective line identifies them; the affinely extended line does not.",
    look: "Press <b>Slower cycles</b>. In the lower strip, find the filled dot where the rate leaves at −∞ and the hollow dot where it returns at +∞. Press <b>Faster cycles</b> to see those events come closer together.",
    presets: [["Slower cycles", { src: "bounce", wM: 1, affine: true }], ["Faster cycles", { src: "bounce", wM: 2, affine: true }], ["Join the ends", { src: "bounce", affine: false }]],
    next: "Return to the bounce chapter, where the same split marks the two arrows of time."
  },

  some: {
    plain: "The colored bar is one whole split into two shares. Giving energy more of that whole gives mass less. The total remains one because that’s how the shares are set up. The number zero plays a different role in the proposal. It stands for a setting with no measurable extent. That’s an interpretation of the starting idea.",
    mid: "The fixed total comes from how the amplitudes are normalized. Reciprocal limits supply another example of a fixed value. For any nonzero x, multiplying x by 1/x gives one, even when x is very small. The answer depends on the precise relation between the two factors.",
    math: "With β = ln(Aₑ/Aₘ), Aₘ² = 1/(1+e^{2β}) and Aₑ² = e^{2β}/(1+e^{2β}). Their sum is identically 1. Separately, limₓ→₀ x·(k/x) = k. An expression of the form 0·∞ requires a specified limit before it has a value.",
    look: "Find the two-colored share bar. Press <b>Split evenly</b>, then <b>Favor energy</b>. Watch where the two colors meet and check the total.",
    presets: [["Split evenly", { src: "pinch", beta: 0 }], ["Favor energy", { src: "pinch", beta: 1 }]],
    next: "Return to the ledger to see where normalization enters the model and which claims use it."
  }
};

const firstReadings = {
  orbit: "Start with the dashed rings in the left panel. Each is one mode on its own: perfectly round. The gold petals appear only when both are present. Their number is 2ℓ and their sharpness is the contrast readout, sech β.",
  ladder: "Start with the three badges above the readouts. Compare the standard Fibonacci, tribonacci and tetranacci rules. Then try the merge slider to see where turning first appears.",
  spiral: "Start with Pitch per revolution. At 0 the two arrow lengths keep the same ratio through a full turn. At about 0.524 on the balance scale, the energy arrow grows about 1.69 times larger relative to the mass arrow each turn.",
  trib: "Start with the sequence values 1, 1, 2, 4, 7. The value 1.839 is a multiplier for the growing component, and 124.69° is an angle for the turning component. The plotted sequence is made from both.",
  bounce: "Start with the solid size trace. A dip means the state is smaller there. The vertical axis is logarithmic, so equal spaces mark factors of size. The white marker locates a minimum of the smoothed trace.",
  bridge: "Start with one highlighted row of the table. Growing part plus turning contribution gives the rule’s number. The turning size further right is the length of that rotating arrow, so it can be positive even when the contribution in the sum is negative.",
  turn: "Start with the dotted and solid gold lines at the same step. The dotted height is the overlap envelope, 2AₘAₑ. The solid height also includes the alignment factor, so it pinches at opposition.",
  spinor: "Start with the readouts: balance β, γ = cosh β, and clock rate 1/γ. Check that the clock rate equals twice the overlap at every step.",
  loop: "Start with the readout ‘Boost / history growth’: exactly 1.5. Then watch ‘Phase (the loop)’ come back around while ‘Balance β (the record)’ keeps moving one way.",
  clocks: "Start with the triangle at the right. Its long side is always 1. The other two sides represent the magnitude of the size-clock rate and the relative field rate against proper time.",
  matter: "Start with the readout ‘Exponent: clock B · clock A’ at log t = 8: 0.667 and 0.500, the matter and radiation laws.",
  inv: "Start with x and its reciprocal. For x = 0.1, 1/x = 10. The circle gives each value an angle for display.",
  pinch: "Start with the phase rate at opposition. Its sign tells you which way the combined arrow is turning, and its magnitude tells you how fast in simulation units.",
  bnc: "Start with the readout ‘crossings in view’. With the ends kept apart it counts exits at +∞ and at −∞ separately.",
  some: "Start with the percent split. It uses the squares of the two arrow lengths. The total is 100% because the amplitudes are normalized to share one fixed total."
};
