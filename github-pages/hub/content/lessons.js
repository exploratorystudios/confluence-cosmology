/* Lesson text for every chapter, at three reading levels, plus the guided exercise and presets.
   Presets map explorer element ids to values (see lib/bridge.js). House style: short sentences,
   no em dashes, and every physical claim labelled in the ledger. */
"use strict";
const lessons = {
  map: {
    plain: "Imagine two wave patterns that exist before our space and time. They are not anywhere in our universe yet. The model’s bet is that they sit on a simple two-dimensional loop, one direction of time and one of space, where time goes around and around and nothing progresses. All they have is a relationship: how strong each is compared with the other, and how their rhythms line up. This tour asks how much of space and time could come out of that relationship alone. Some of it turns out to be ordinary mathematics. Some of it matches known physics surprisingly well. And some of it is still a guess. Every step is labelled so you can tell which is which.",
    mid: "The tour builds up in six steps. Two modes with a relative phase can already pick out directions, like the lobes of an orbital. A rule that remembers two values can only flip that phase; a rule that remembers three can turn it and change the balance at once, and tribonacci is the simplest such rule. Each tribonacci step is a Lorentz transformation, a boost plus a rotation, so the balance between the modes behaves like a rapidity and their overlap like the rate of a moving clock. Read against a field clock, that overlap traces a bounce. With one more assumption, the rule’s invariant mass stays constant and the expansion follows the law of a matter-dominated universe. Chapter 8 then places the two modes on a two-dimensional loop where time circles without repeating, and shows how the rule’s record turns that loop into our time.",
    math: "Two amplitudes Aₘ e^{iφₘ}, Aₑ e^{iφₑ} define a balance β = ln(Aₑ/Aₘ) and a relative phase θ. Under the tribonacci recurrence the ratio of its two root patterns changes by μ/τ per step, an SL(2,C) map with rapidity 1.5 ln τ = 0.914 and rotation arg μ = 124.69°. The normalized overlap is 2AₘAₑ = sech β = 1/γ, whose square equals the LQC effective bounce density ρ/ρ꜀ = sech²(√(12πG)φ). Physical mass per particle changes by det^(2/3) per step if a step counts Δ ln a = ½ ln τ, so det = 1 gives dust-like matter and a ∝ t^(2/3).",
    look: "The map shows how the ideas lead to each other. Green boxes are derived, amber are assumptions, blue are standard physics the model connects to, and red dashed boxes are ideas that were tested and failed. Click <b>Two possibilities, one angle</b> to start, or any box to jump in.",
    next: "Start with the smallest possible relationship: two quantum possibilities and the angle between them."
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
    plain: "Picture a rule that only remembers the last two things that happened. The best it can do with a second pattern is flip it: up, down, up, down. With the pure flip nothing else changes, so time just toggles between two states and never gets anywhere. Fibonacci adds a little growth, so the balance moves, but the second pattern still only flips. A rule that remembers three values can do something new: turn the second pattern by an in-between angle while the balance keeps moving. That is the first rule that flows. Slide the merge from Fibonacci to tribonacci and watch the moment the turning is born.",
    mid: "Each root of a rule is one pattern. Its size says how fast that pattern grows and its angle says how far it turns per step. A real negative root can only flip by 180°. A turn by any other angle needs a complex pair, and a pair has equal sizes, so the balance between the pair members never changes. To turn and progress at once you need a growing root plus a pair: three roots. In the merge rule, the flipping root of Fibonacci and a dormant root at zero slide together, collide at −1/3 when ε = 5/27, and leave the line as a pair that starts at 180° and opens to 124.69°.",
    math: "xₙ₊₁ = xₙ + xₙ₋₁ + εxₙ₋₂ has characteristic polynomial λ³ − λ² − λ − ε with discriminant 5 − 22ε − 27ε² = 0 at ε = 5/27, roots 5/3, −1/3, −1/3. Two real roots must collide before becoming a conjugate pair: an exceptional point. det = ε, so ε = 0 is irreversible and ε = 1 is reversible and orientation preserving. Among xₙ = Σ_{i≤k} xₙ₋ᵢ, only k = 3 has exactly one growing root and one conjugate pair; k = 4 adds a flip at −0.7748 and has det −1.",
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
    mid: "The pitch is how much the green balance reading changes over one full turn. In Hold balance fixed it is zero. In Let balance change it is about 0.524 on the logarithmic scale. A periodic phase alone cannot be a clock in a timeless theory, because counting its windings gives nothing invariant. The balance is the needed second reading. For tribonacci the turn per unit of balance is 2.381 radians.",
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
    plain: "The dotted line shows how strongly the two waves overlap at each step. It is highest where their strengths are equal and fades on both sides. The solid line also takes their angle into account, so it pinches to zero whenever they point opposite ways. The tour used to call this curve the size of space. It now reads the dotted envelope as how dense the confluence is, and how fast a clock there ticks.",
    mid: "Two structures share this picture. The smooth envelope tracks how much overlap is available: ½ sech of the balance. The pinches inside it depend on the relative phase, one every 2.887 steps. Move the balance and the centre of the overlap shifts. The shaded window, about 8.56 steps wide, counts where the overlap clears a display threshold of 0.02. The envelope’s shape, sech, reappears as a boost’s clock rate in chapter 7 and as the bounce density in chapter 9.",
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
    mid: "Two amplitudes form a spinor, and every spinor defines a null vector: a light ray. Normalized to t = 1, its direction has z = tanh β along the pole and a sideways part sech β at the relative-phase angle. One step multiplies the spinor ratio by μ/τ, which is a Lorentz transformation: a boost with rapidity 0.914 and a rotation by 124.69° about the same axis. So the balance β is a rapidity, γ = cosh β, and the overlap sech β is 1/γ. Two consecutive rays add up to a massive vector whose m² grows by exactly τ per step.",
    math: "For ψ = (a, b): t = |a|² + |b|², z = |a|² − |b|², x + iy = 2āb, with t² − |x|² = 0. The step diag(τ, μ) acts on ζ = b/a as ζ → (μ/τ)ζ, represented by diag((τ/μ)^½, (μ/τ)^½) ∈ SL(2,C). Its eigenvalue ratio τ/μ = τ^(3/2)e^{−i arg μ} gives rapidity ln τ^(3/2) = 0.914 (v = 0.723c) and rotation 124.69°: a loxodromic element. For k₁, k₂ null, (k₁ + k₂)² = 4|a₁b₂ − a₂b₁|² ∝ |τμ|²ⁿ = τⁿ. The 3×3 companion matrix itself preserves no metric; the Lorentz structure lives on the two-mode ratio.",
    look: "Watch the gold ray on the sphere. Press <b>Rotation only</b>: the ray circles a latitude. Press <b>Boost only</b>: it slides along a meridian. Press <b>Boost and rotation</b>: a loxodrome. Then check the mass bars on the right: each is the same amount taller than the last.",
    presets: [
      ["Rotation only", { part: "rot" }],
      ["Boost only", { part: "boost" }],
      ["Boost and rotation", { part: "both" }],
      ["At equal strengths", { pause: "play", n: 0 }],
      ["Three steps on", { pause: "play", n: 3 }]
    ],
    next: "The step is two motions at once. Next, pull them apart: a rotation that loops and a boost that keeps the record."
  },

  loop: {
    plain: "Each step of the rule does two things. It turns the phase by 124.69°, which goes around and around like a clock hand. And it shifts the balance by 0.914, which only ever goes one way, like a calendar. The turning is a loop. The shift is the record of how far the loop has gone. A loop with a record is a spiral: every turn repeats the same pattern, but each turn is a smaller copy of the last, so no moment ever repeats. The big panel shows the same idea in the rule’s own sequence: it winds around one bounded shape forever and never lands on the same point twice. The lower panel asks a new question: if this repeating pattern were real, what ripple would it leave in the early universe? In this reading, the loop is the realm outside our universe: two dimensions, one of time and one of space, where time circles forever without repeating. The record adds the two strengths. Two phases plus two strengths are exactly the four numbers that make one point of our 3+1 spacetime.",
    mid: "One step is a rotation by 124.69° times a boost of rapidity 0.914 about the same axis. A pure rotation (elliptic) circles one latitude forever: a loop with no record, since lap 5 looks like lap 1. The boost is the lap counter. Together (loxodromic) they make a self-similar spiral: each phase turn is a scaled copy of the last, with the overlap falling by 0.0714 per turn. The Rauzy fractal shows the loop on its own: the tribonacci word winds through a bounded 2D shape without repeating, and one of its three pieces is the whole shape turned 124.69° and shrunk by 0.737. The record has a growth rate too: the chapter 4 history count grows by ln τ = 0.609 per step, and the boost is exactly 1.5 times that. The model reads the loop as a 1+1 torus outside our universe, with time looping around one direction. Two dimensions allow no rotation and no gravity, so the 124.69° turn and the 3D sky must appear inside, when the strengths switch on: two phases plus two strengths are the four numbers the spinor map turns into a 3+1 vector.",
    math: "The step diag((τ/μ)^½, (μ/τ)^½) factors into commuting elliptic and hyperbolic parts about one axis. The substitution σ: 1 → 12, 2 → 13, 3 → 1 has letter-count matrix with characteristic polynomial λ³ − λ² − λ − 1. With w the left eigenvector for μ, z(u) = w·c(u) satisfies z(σ(u)) = μ z(u), so the piece R₁ (prefixes followed by 1) equals μR. Rauzy (1982): the system is measurably a translation on T². The no-QQQ shift has entropy ln τ, and det = 1 gives |μ|² = 1/τ, so the rapidity ln τ − ln|μ| = 1.5 ln τ. Ripple: with Δ ln a = ½ ln τ per step (cosh β = (a/a_B)³ in LQC), the phase runs at ω = arg μ/(½ ln τ) = 7.14 per e-fold of a, and the envelope falls as (a_B/a)³, so frequency/damping = 2.381. In wavenumber, ω_k = ω/|d ln k/d ln a|: 7.14 (H nearly constant or radiation), 14.3 (matter), 3.57 (stiff). Outside: a Lorentzian T² with an irrational timelike flow, where G_μν ≡ 0 and SO(1,1) has no rotations. (a, b) ∈ C² gives four reals; the null vector uses three (global phase drops out) and a second spinor supplies m² > 0. The Rauzy boundary has Hausdorff dimension about 1.09 (finite area, infinite length); the spiral r = sech β, θ = 2.381β has length 3.90 per side despite infinitely many turns.",
    look: "Press <b>The loop only</b>: every step lands on one circle and nothing tells the laps apart. Press <b>Loop and record</b>: each turn lands on a smaller ring. Then press <b>The turned copy</b>: the white dots are the whole shape turned 124.69° and shrunk, and they cover exactly the purple piece. Then press <b>Finite area, endless edge</b>: the white outline is infinitely long but encloses a finite area. Last, the ripple presets show one estimate measured three ways.",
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
    plain: "Without an outside clock, you tell time by watching one thing change against another. Here the clock is a smooth field, and the thing you watch is the size of the universe. The basic quantum equation gives two separate stories: one universe shrinking to nothing, one growing from nothing. A refined version joins them into one bounce. At the bounce, the overlap of the two modes peaks. And the two clocks trade places: the size clock stops, and the rate between them passes through 1/0. If you write that rate as a pair of numbers instead of dividing, it passes through 1/0 smoothly, like a hand passing the top of a dial. Both sides grow away from the bounce: two arrows of time.",
    mid: "The Wheeler–DeWitt equation for a universe with a massless field has expanding and contracting branches. Loop quantum cosmology’s effective equations connect them: v = v_B cosh φ and ρ/ρ꜀ = sech² φ in units where √(12πG) = 1. The project’s overlap 2AₘAₑ = sech β is exactly the square root of that density when β is the field clock. The size clock runs at tanh β relative to the field clock, so the inverse rate coth β passes through 1/0 at the bounce. Divide, and it jumps from −∞ to +∞. Keep it as the pair [cosh β : sinh β] instead, and it moves smoothly through a single point, +1/0, shared by both sides; −1/0 is a different point that would need the field clock itself to reverse. The rates obey field² = size² + (sech β · field)².",
    math: "∂²_φΨ = (4πG/3)∂²_αΨ with α = ln a; effective LQC: H² = (8πG/3)ρ(1 − ρ/ρ꜀), solved by v = v_B cosh(√(12πG)(φ − φ_B)). With n_size = ln v and n_field = √(12πG)φ: dn_size/dn_field = tanh β, dn_field/dn_size = coth β, and dn_field² = dn_size² + (sech β dn_field)². In the affinely extended reals the limits at β → 0± are distinct. On the oriented projective line (pairs [u : v] up to positive scaling) the path [cosh β : sinh β] is continuous and passes through [1 : 0] = +1/0; [−1 : 0] = −1/0 needs cosh β < 0 and is never reached. The extended tribonacci sequence with seeds 0, 0, 1 has consecutive ratios +1/0, 0/0, 0/1, −1/0 around n = 0, and zeros at n = 0, 1, −3, −16. The 0/0 is only in the ratio: the full state (x₂, x₁, x₀) = (1, 0, 0) is never zero, because the rule is invertible.",
    look: "Press <b>Just before</b>, <b>At the bounce</b>, then <b>Just after</b>. On the extended line the gold dot jumps from one end to the other. On the middle circle, where nothing is divided, it slides straight through +1/0. Then compare <b>Tribonacci ratios</b> with <b>Fibonacci ratios</b> in the lower right, and find the 0/0 in the strip beneath them.",
    presets: [
      ["Long before the bounce", { pause: "play", phi: -2.5 }],
      ["Just before", { pause: "play", phi: -0.15 }],
      ["At the bounce", { pause: "play", phi: 0 }],
      ["Just after", { pause: "play", phi: 0.15 }],
      ["Tribonacci ratios", { rule: "trib" }],
      ["Fibonacci ratios", { rule: "fib" }]
    ],
    next: "The bounce gives a beginning for each side. Next, ask whether the rule’s mass behaves like real matter as the universe grows."
  },

  matter: {
    plain: "Real matter keeps its mass as the universe expands, and that makes the universe’s growth slow down in a particular way. Does the rule’s mass do the same? It depends on what one step of the rule means. If a step is a tick of the field clock, the mass fades and the universe never behaves like ours did after the early era. If a step is a fixed amount of growth in size, the mass stays exactly constant and the growth follows the matter law. Only a rule whose steps can be undone exactly, determinant 1, keeps the mass constant. Tribonacci is such a rule.",
    mid: "The pair mass from the light-cone chapter grows by τ per step in comoving units. Put it into the bounce equations as matter. With clock A (a step is a fixed field increment) the field freezes once matter dominates, the steps stop, and the matter behaves like radiation: a ∝ t^0.50. With clock B (a step is Δ ln a = ½ ln τ) the comoving mass grows exactly as a, the physical mass is constant, and a ∝ t^0.667. For a general rule the physical mass changes by det^(2/3) per step.",
    math: "H² = ρ(1 − ρ) with ρ = p²/(2a⁶) + K·M(n)/a⁴ and M(n) = (λρ_μ)ⁿ. Clock A: n = φ/Δφ with Δφ = ln(λ/ρ_μ)/√(12πG). Clock B: n = ln a/(ln(λ/ρ_μ)/3). Then m_phys = M/a changes by (λρ_μ²)^(2/3) = det^(2/3) per step. Numerically (RK4, checked against scipy LSODA), clock B with det = 1 gives d ln a/d ln t → 0.667 and clock A gives 0.500. Tetranacci’s flip pattern decays by 0.402 per step relative to growth and its pair invariant is not monotonic: no stable mass.",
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
    plain: "Here are three ways to read the table. Some rows are <b>derived</b>: they follow from the math once the starting choices are made. Some are <b>assumed</b>: choices or interpretations the model adds. Some are <b>refuted</b>: ideas we tested and that did not hold up, kept so you can see how the model changed. The biggest change is the first idea itself. The overlap used to be read as the size of space. It is now read as density and as a clock’s rate.",
    mid: "Read each row with its conditions. Normalizing the modes is a choice. A sech-shaped overlap that peaks at equal strengths is a consequence. That the same curve is LQC’s bounce density and a boost’s 1/γ is an identity. That the primordial modes really are a spinor of our spacetime, or that a rule step counts e-folds of size, are hypotheses. The refuted rows record readings that failed tests.",
    math: "Derived rows are statements about the recurrence, its root patterns, or standard equations once the model’s identifications are made. Assumed rows are those identifications. The decisive open item is a mechanism: why the step is Δ ln a = ½ ln τ, what drives ε from 0 to 1, and what fixes the matter’s initial share K.",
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
  ladder: "Start with the three badges above the readouts. Balance changes, phase turns, reversible: only tribonacci earns all three without an extra flip.",
  spiral: "Start with Pitch per revolution. At 0 the two arrow lengths keep the same ratio through a full turn. At about 0.524 on the balance scale, the energy arrow grows about 1.69 times larger relative to the mass arrow each turn.",
  trib: "Start with the sequence values 1, 1, 2, 4, 7. The value 1.839 is a multiplier for the growing component, and 124.69° is an angle for the turning component. The plotted sequence is made from both.",
  bounce: "Start with the solid size trace. A dip means the state is smaller there. The vertical axis is logarithmic, so equal spaces mark factors of size. The white marker locates a minimum of the smoothed trace.",
  bridge: "Start with one highlighted row of the table. Growing part plus turning contribution gives the rule’s number. The turning size further right is the length of that rotating arrow, so it can be positive even when the contribution in the sum is negative.",
  turn: "Start with the dotted and solid gold lines at the same step. The dotted height is the overlap envelope, 2AₘAₑ. The solid height also includes the alignment factor, so it pinches at opposition.",
  spinor: "Start with the readouts: balance β, γ = cosh β, and clock rate 1/γ. Check that the clock rate equals twice the overlap at every step.",
  loop: "Start with the readout ‘Boost / history growth’: exactly 1.5. Then watch ‘Phase (the loop)’ come back around while ‘Balance β (the record)’ keeps moving one way.",
  clocks: "Start with the triangle at the right. Its long side is always 1. The other two sides are the size clock and the inner time, and they trade length as you pass the bounce.",
  matter: "Start with the readout ‘Exponent: clock B · clock A’ at log t = 8: 0.667 and 0.500, the matter and radiation laws.",
  inv: "Start with x and its reciprocal. For x = 0.1, 1/x = 10. The circle gives each value an angle for display.",
  pinch: "Start with the phase rate at opposition. Its sign tells you which way the combined arrow is turning, and its magnitude tells you how fast in simulation units.",
  bnc: "Start with the readout ‘crossings in view’. With the ends kept apart it counts exits at +∞ and at −∞ separately.",
  some: "Start with the percent split. It uses the squares of the two arrow lengths. The total is 100% because the amplitudes are normalized to share one fixed total."
};
