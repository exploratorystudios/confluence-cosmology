/* "A closer look": setup sections (how to read the picture) and read sections (what to notice).
   story: the question each chapter answers, shown at the top of the card. */
"use strict";
const walkthroughs = {
  collective: {
    setup: [
      ["Find the two modes in the pulse", "The receiver decodes three consecutive pulse readings into two modes. The white trace plots the raw intensity. The colored traces show the two decoded intensities. Switch the third reflector off to see the turning mode become a sign flip."],
      ["Read the sphere", "Blue marks individual normalized readings. Orange connects four consecutive blue points. Gold is the accumulated record with its total divided out. Choose Equal-start example to place the first reading on the equator."]
    ],
    read: [
      ["Check the interval", "Compare Keep every reading and Keep only the last two at tick 6. The two-tick interval changes sign. To see that one new reading is null in the cumulative case, select One tick."],
      ["Change the input", "Replay Increase X₂/T and compare the five pulse bars with their white reference marks. Check the readouts for the two fixed totals and the coordinate that changed."],
      ["Try the controls", "The ordinary full record loses its third independent response. With the shared carrier, changing the phase can change the sign of every pulse together while the record shape stays fixed. The intensity-weighted test supplies its pulse train separately."]
    ]
  },
  primordial: {
    "setup": [
      [
        "Start with the two parts",
        "The Time alone view swaps a single reading between two states. Space alone gives you a ruler. Any marker you pick has the same starting profile value."
      ],
      ["Let the flip travel", "Give neighboring places staggered timing. The square wave travels past the white marker. The left panel compares positions and the right panel follows one position through a cycle."]
    ],
    "read": [
      ["Compare two ways the line can respond", "Follow the slopes under Direct push and pull. Then select Smoothed response and see what changes between the same flip boundaries."],
      [
        "Where our universe fits",
        "The proposal identifies our universe with the confluence as experienced from within. Three independent spatial directions would require a rule for distances and directions inside that pattern."
      ]
    ]
  },
  feedback: {
    setup: [
      ["Follow one point on the line", "Start with Time flip alone. Green and blue are the two readings of the time square wave at a fixed place. Press Next flip twice. The sign returns to its starting value."],
      ["Follow the arrows", "Now select Three returns and set Current tick to 2. The arrows start at ticks 2, 1, and 0 and meet at 3. Match each arrow to its colored contribution card."]
    ],
    read: [
      ["Change the sum without changing the flip", "At tick 2, compare Two returns with Three returns. The third route changes 2 + 1 into 2 + 1 + 1. See how tick 1 and tick 3 share a time state but have different wave readings."],
      ["Find where the return weakens", "Choose Compare fading at tick 3. The oldest reading is multiplied by about 0.128. The plot compares it with the 0.185 threshold for a held weight. The arrow remains because the oldest reading still contributes."]
    ]
  },
  echo: {
    setup: [["Separate the collision and the probe", "Gray tracks the product of the arriving intensities during the collision. Purple tracks what the switch would reflect. The dotted line marks when the later probe is sent. In the balanced case the gray curve has faded and the purple curve is still high."]],
    read: [
      ["Read the two scales", "On the right, the upper graph multiplies amplitudes by 2ⁿ, making the count rule visible. The lower graph keeps the original probe intensity. Advance Probe reading to 100 and compare the large scaled reading with the small physical signal."],
      ["Change which echo returns", "In the late and reversed experiments the switch still reflects. The pulse arrives a tick later or comes back with its sign reversed. Either change alters the sequence, so the routing and relative phase matter."]
    ]
  },
  wavebounce: {
    "setup": [
      [
        "Read the two strengths",
        "Gold is a fraction of the available fringe. Purple is the actual summed intensity with changing balance."
      ]
    ],
    "read": [
      [
        "Compare the three regimes",
        "Only the threshold reproduces the reference bounce. The aligned limit reached by repeated phase slips makes this trial volume diverge."
      ]
    ]
  },
  masscompare: {
    "setup": [
      [
        "Hold the balance fixed",
        "Use the phase slider at equal strengths to change alignment while the pair overlap remains constant."
      ]
    ],
    "read": [
      [
        "Test a different measurement",
        "The speed comparison uses the same momentum for both probes. The phase readout uses zero momentum. At zero mass the moving packet travels at c."
      ]
    ]
  },
  map: {
    setup: [
      ["Start with a relationship", "If the model is meant to describe where space and time come from, it needs a starting point that can be described without metres or seconds. Two modes are enough. You can compare their strengths and the angle between their rhythms in a single still picture."],
      ["How the tour builds the model", "First you see how relative phase changes a measurement, and how two directionless modes make directions. Then you find the smallest rule that can turn the phase and change the balance at once. That rule’s step turns out to be a Lorentz transformation. Read against a field clock it gives a bounce, and with one more assumption it gives matter that keeps its mass."]
    ],
    read: [
      ["Read the map as a sequence of questions", "The arrows show which idea led to which experiment. For example, Two primordial modes leads to Directions from a relationship. That step says how the picture is constructed. The physical question is whether constructions like these describe our universe."],
      ["What changed in this version", "The original size interpretation is now retired. The normalized overlap gives a clock-rate ratio under the boost interpretation. Squaring it gives the density in the free-scalar bounce comparison."]
    ]
  },
  qphase: {
    setup: [
      ["What is moving in the picture?", "The purple and amber waves show the two contributions to a single measurement outcome. The slider changes their alignment while keeping their heights equal. The upper traces show the inputs and the teal trace shows their sum."],
      ["What the sphere represents", "The two basis states are the poles. The purple arrow stays on the equator, where the weights of those two states are equal. Moving it around the equator changes their relative phase. In chapter 7 the same sphere becomes the sky of light-ray directions."],
      ["What the measurement asks", "The amber axis sets the measurement reference. When the purple arrow agrees with it, + is certain. At a quarter turn the outcomes are equally likely. At a half turn the opposite outcome is certain."]
    ],
    read: [
      ["Compare the preset outcomes", "Try Align, Quarter turn, and Oppose. The + probability goes from 100% to 50% to 0%. The measurement probabilities change while the weights of the two basis states stay equal. That is what makes relative phase observable."],
      ["Carry the useful part forward", "A half-turn reverses the sign of one component relative to the other. Later the Fibonacci rule will supply exactly that sign pattern, and the ladder chapter shows why a rule needs three terms to turn by anything other than a half-turn."]
    ]
  },
  orbit: {
    setup: [
      ["Two rotations, opposite ways", "Each dashed ring is one mode with angular number ℓ, rotating one way or the other. On its own, its brightness is the same in every direction. The gold curve is the brightness when both are present."],
      ["Balance and phase", "The balance slider makes one mode stronger. The petals fade toward a round shape, and the contrast readout falls as sech β. The phase slider rotates the petals by α/2ℓ without changing their shape."],
      ["The same two modes in time", "The middle panel uses two lifetimes instead of two directions. The dashed lines are each mode alone, fading at its own rate. The gold line is both together: a fading beat. The right panel draws the same beat as a spiral: the angle is the relative phase and the radius is the short-lived mode’s share."]
    ],
    read: [
      ["Compare the pitches", "The pitch is how much phase turns per unit of balance change. Tribonacci turns 2.381 radians per unit; neutral kaons, which decay into two pions, turn 0.950. Equal lifetimes keep the balance fixed. The phase still turns at the chosen rate."],
      ["Why time is easier than space", "Lobes in space need a whole number of petals to close up around the circle. Beats in time have no such requirement, so a turn of 124.69° per step is natural. This is one reason the model reads the tribonacci phase as a clock."],
      ["Two phase readings", "Each of two phases is an angle. Together they can be plotted on a torus. The quantum measurement here responds to their difference. The Primordial Line uses position on an open line and a separate temporal flip."]
    ]
  },
  ladder: {
    setup: [
      ["Equal weight in every pattern", "Each rule starts with every root pattern at the same strength, so the sequence values are sums of powers of the roots. For tribonacci that gives 3, 1, 3, 7, 11, 21, 39 forward and 3, −1, −1, 5 backward. Negative values show the second pattern pulling against the first."],
      ["Reading the root plot", "Each dot is a root. Its distance from the centre is how much its pattern grows per step; the dashed circle marks size 1. Its angle is how far it turns per step. The violet trail is where the merge rule’s roots travel as ε goes from 0 to 1."],
      ["Reading the right panel", "This panel looks at the second pattern from the first one’s point of view. The angle is the relative phase and the radius is the second pattern’s share of the total. A line through the centre means flipping. A spiral means turning."]
    ],
    read: [
      ["Watch a pair being born", "Step the merge from ε = 0.1 toward 0.185. Two blue dots on the negative axis move toward each other and meet at −1/3. Past that point they leave the axis together as a turning pair. Right after the collision the pair turns by almost 180°, a flip that has just learned to bend. By ε = 1 it turns by 124.69°."],
      ["Why the collision is unavoidable", "Two real roots on one line can only become a complex pair by first meeting. That meeting is an exceptional point, the same kind of transition that turns an overdamped spring into a ringing one. It does not depend on details of the rule, only on there being a dormant third value to merge with."],
      ["What tetranacci adds", "Four terms give a growing root, a turning pair at 95.36°, and an extra flip at −0.7748, with determinant −1. The extra flip was tested as the source of mass or of the fourth dimension and did not hold up. The table on the right shows that every larger k adds more patterns."]
    ]
  },
  trib: {
    setup: [
      ["Make the first few terms by hand", "The explorer starts from the state (1, 0, 0). Add the three entries to get the next first entry, then keep the two most recent entries beside it. The first entries are 1, 1, 2, 4, 7, 13, 24."],
      ["What the ratio chart is measuring", "Divide each term by the one just before it. From 2 to 4 the multiplier is 2. From 4 to 7 it is 1.75. From 7 to 13 it is about 1.857. These ratios settle near 1.83929, the tribonacci constant."],
      ["Why the same rule makes a spiral", "The rule has another pattern with two coordinates, which you can draw as a turning arrow. After each step the arrow keeps about 73.7% of its length and turns about 124.69°. The growth factor, shrink factor, and turning angle are linked by the same cubic equation."]
    ],
    read: [
      ["Compare the two rules from above", "Use Two terms to see Fibonacci. The remaining part flips left, right, left along a line. Use Three terms and the points wrap around the centre."],
      ["Look at true scale", "Choose True-scale spiral to see the shrinking lengths. Running backward reverses the turn and makes the shrinking component grow. The determinant readout shows +1: the rule can be undone exactly."],
      ["What the fractal shows", "The fractal panel projects steps from a related substitution onto the shrinking plane. The points stay in a bounded pattern called the Rauzy fractal while the main sequence grows without bound. Chapter 8 returns to it."],
      ["Two to turn, one to grow", "The turning pair spans a plane and the growing root supplies a third direction in the recurrence state space. Fibonacci has a flip and a growing root. The feedback experiment asks what could retain a third reading."],
      ["Why this rule is a candidate", "Three means three values carried between steps. Identifying their growing and turning parts with physical precursors, or explaining what would keep that much memory, is a separate step."]
    ]
  },
  spiral: {
    setup: [
      ["A clock hand and a turn counter", "Suppose the hand points right, makes one complete turn, and points right again. The two pictures of the hand agree. If the strength balance changed during the turn, the balance tells us we are looking at a different arrangement."],
      ["Read the three dimensions of the picture", "The angle around the curve is the phase. The position along its axis is the balance. The radius is a separate choice: the smooth overlap envelope, or the phase-weighted overlap that pinches at opposition."]
    ],
    read: [
      ["Make the spiral flatten and stretch", "Start with Hold balance fixed. The turns pile up in one plane. Choose Let balance change. One profile now peaks earlier and the other later, the ratio changes as you move along, and the turns spread out."],
      ["Bring the pinches back in", "Choose Show phase pinches. The axis still tracks the changing balance, but the radius now shrinks to zero when the phases oppose."],
      ["Where the clock analogy ends", "The balance supplies a coordinate that can distinguish repeats. A calibration in seconds would require further physics. Chapter 9 gives one candidate: a field clock in quantum cosmology."]
    ]
  },
  bridge: {
    setup: [
      ["Find both contributions to one number", "On the top plot, one component becomes larger as you move right and the other gets smaller. The turning part’s contribution to the actual sequence is its projection along one axis, so it can add at one step and subtract at the next."],
      ["Give the components a common budget", "The lower plot uses their magnitudes as two wave strengths after dividing both by the same factor. Their squared strengths now sum to one. Equal strengths give a product of one-half."]
    ],
    read: [
      ["Trace one step through the panels", "Pick Inspect step 0 or Inspect step 3. Check the table first, where the two signed contributions sum to the recurrence value. Then use the arrow to see the turning part and look at the normalized strengths below."],
      ["Connect the balance to the phase", "The ratio of the growing strength to the turning strength is multiplied by about 2.49 each step. The turning arrow advances by 124.69° each step. The readouts name that pair: a boost of rapidity 0.914 and a rotation."]
    ]
  },
  turn: {
    setup: [
      ["Read two shapes in one picture", "The dotted gold line is the overlap envelope 2AₘAₑ. The solid gold line also includes the alignment factor (1 + cos θ). At opposition the solid line reaches zero while the envelope remains high."],
      ["Find the wide part of the envelope", "Start near equal strengths and move away in either direction. One mode takes over and the product fades. The shaded interval counts where the product is greater than 0.02."]
    ],
    read: [
      ["Slide the envelope and watch the pinches", "Compare Equal starting weights and Shift the balance. The centre moves because the equal-strength point moved. The phase still advances 124.69° per step."],
      ["What the envelope is", "For normalized modes the envelope is sech β. In chapter 7 that is the clock rate 1/γ of a boost with rapidity β. In chapter 9, its square is the density of a bouncing universe. Neither is a size, which is why the size reading was retired."]
    ]
  },
  spinor: {
    setup: [
      ["From two amplitudes to a light ray", "Write the two modes as a column of two complex numbers. Four combinations of them, t, x, y and z, always satisfy t² = x² + y² + z²: a vector on the light cone. Its direction is a point on the sphere, the same sphere as the qubit’s Bloch sphere in chapter 1."],
      ["Where the balance and phase go", "The balance sets the latitude: equal strengths sit on the equator, and a dominant growing part sits near the top pole. The relative phase sets the longitude."],
      ["Four readings", "Turn on Four consecutive readings. Boost and rotation give four points with nonzero tetrahedron volume. Turn either motion off and the four points lie in a plane. The collective-state experiment then varies how the records are prepared."],
      ["The boost on its own", "The upper-right panel strips away the rotation. The gold point sits on the hyperbola t² − z² = 1 at rapidity β. Its height is γ. The light cone is the dashed pair of lines."]
    ],
    read: [
      ["One step, two motions", "Each step turns the sky by 124.69° and boosts it with rapidity 0.914, which is 72.3% of light speed. Together they trace a loxodrome, the spiral a ship makes when it keeps a constant compass heading."],
      ["A clock rate from the overlap", "The readout clock rate 1/γ equals twice the overlap at every step. A moving clock ticks slower by 1/γ, so the overlap is the rate of the modes’ own time compared with the frame’s."],
      ["Mass from two light rays", "Two light rays heading in different directions give a positive invariant, m² = t² − |x|². The raw rule multiplies m² by τ at each step. Its determinant-one Lorentz lift preserves m². The matter chapter tests what the raw scaling means under a separate calibration."],
      ["What this does not show", "The three-by-three rule matrix itself preserves no spacetime metric; the Lorentz structure lives in the ratio of the two modes. Whether the primordial modes really are a spinor of our spacetime is an assumption."]
    ]
  },
  loop: {
    setup: [
      ["Two motions in one step", "The light-cone chapter showed each step is a boost plus a rotation about the same axis. This chapter pulls them apart. The rotation repeats; the boost does not."],
      ["The big panel", "Each dot is one prefix of the endless tribonacci word, placed in the turning plane and coloured by the letter that comes next. The white dot walks the word one letter at a time."],
      ["The ripple panel", "The horizontal axis is the change in the logarithm of size, with a minus sign to mark the contracting branch. The green curve is the overlap times the cosine of the phase. The dashed lines are the overlap alone."]
    ],
    read: [
      ["Reading angle and balance", "The continuous angle looks the same one full turn later. The exact angles sampled at whole tribonacci steps never coincide. Balance gives the spiral its changing radius. The receiver in the collective-state experiment keeps a separate record of previous samples."],
      ["A loop that never repeats", "The walker never leaves the shape and never lands on an earlier point. Rauzy proved the word is equivalent to winding around a 2D torus by an irrational amount: it loops forever, never repeats, and never grows. The growth lives in the one direction the drawing leaves out."],
      ["The same pattern at every scale", "On the log scale the envelope falls linearly with log size. The grey turn markers approach even spacing far from the bounce. The overlap ratio approaches 0.0714 per turn. The Efimov effect gives an independently measured example of discrete scale invariance."],
      ["The ripple estimate", "Far from the bounce the trial spacing tends to 0.880 e-folds of size, a factor 2.41. An illustrative conversion to wavenumber gives 7.14, 14.3 or 3.57 radians per unit of ln k depending on the era. The evidence page gives the exact observational templates and the inputs needed to compare with them."],
      ["Three different readings", "The primordial flip is binary. The bounce trial uses the changing alignment of the traveling waves. The tribonacci turn belongs to an internal recurrence. A law connecting them remains open."],
      ["A spinor gives a light-ray direction", "Two complex amplitudes map to a null vector. One shared phase drops out, leaving three independent values before normalization. The emergence of three physical directions requires additional geometry."],
      ["Infinite inside finite", "The Rauzy fractal encloses a finite area, but its edge is a fractal about 1.09-dimensional and infinitely long. The spiral turns infinitely many times, yet its total length is finite, 3.90 times its widest radius on each side. The tile and the spiral give two different examples of how size and length can behave."],
      ["Open connections", "The Rauzy torus describes the symbolic walk. The physical link between the traveling waves and the internal recurrence remains open. The scalar-field bounce describes one minimum in volume."]
    ]
  },
  clocks: {
    setup: [
      ["Time without an outside clock", "In quantum cosmology the wavefunction of the universe has no time variable. One part of the universe serves as the clock for the rest. Here the clock is a massless field φ and the thing it measures is the volume."],
      ["Two branches", "The dashed lines are the plain Wheeler–DeWitt picture: a shrinking branch and a growing branch that tend toward zero volume at opposite ends of scalar time. The green curve is loop quantum cosmology’s bounce, which joins them smoothly."],
      ["Overlap and density", "The lower-left panel draws the bounce density sech² and the overlap sech. The white dots are the square of the two-mode overlap: they sit on the density curve exactly."]
    ],
    read: [
      ["The handover", "Size per field runs at tanh β: negative before the bounce, zero at it, positive after. Field per size is coth β, which passes through 1/0. On the circle that is one point and nothing breaks. On the extended line the dot jumps from −∞ to +∞."],
      ["The arithmetic of the clock pair", "Split-complex numbers cosh β + j sinh β with j² = +1 represent the hyperbolic clock pair. The identity (1 + j)(1 − j) = 0 shows the existence of nonzero elements without inverses."],
      ["Keep the pair, skip the division", "The middle circle never divides. It keeps the rate as two numbers [cosh β : sinh β], and the dot’s slope is their ratio. The gold dot slides straight through +1/0 at the top: both sides of the bounce pass through the same point, and the side you are on is the direction you are moving. The jump on the extended line came from dividing. The red ring at the bottom, −1/0, is a different place: reaching it would mean the field clock runs backward."],
      ["Two arrows of time", "Volume grows in either direction away from the bounce. The Janus interpretation also assigns an outward arrow of records on each branch. The external papers consider arrows in other dynamical systems. A record or entropy law would test the assignment here."],
      ["Two normalized rates in one triangle", "The triangle shows tanh² + sech² = 1. The free-scalar equation separately gives a field rate relative to proper time proportional to sech β."],
      ["+1/0, 0/1 and −1/0", "Extend tribonacci backward from 0, 0, 1. The ratio graph contains examples of +1/0, 0/0, 0/1 and −1/0. The Fibonacci example uses its own seeds and has 1/0 and 0/1. The evidence page gives the index of each example."],
      ["The 0/0 is only in the ratio", "The strip under the ratios shows the whole three-number state, scaled to length 1. Where the ratio says 0/0, the state is (1, 0, 0): perfectly well defined. The rule can be run backward exactly, so a state that is not zero never becomes zero. The undefined step comes from looking at two numbers out of three."]
    ]
  },
  matter: {
    setup: [
      ["What is being solved", "The run starts on the expanding branch with most of its density in the clock field. It uses the effective Friedmann equation with a prescribed pair density."],
      ["Two meanings of a step", "Clock A ties one rule step to a fixed change of the field. Clock B ties one step to a fixed growth of size: a factor e^{½ ln τ} = 1.36 per step in length. The rule is the same; only the calibration differs."],
      ["How to read the exponent", "If a grows like tⁿ, the left panel shows n. A field-dominated universe has n = 1/3, radiation 1/2, and matter 2/3."]
    ],
    read: [
      ["Clock A: no matter era", "The field approaches a constant as expansion proceeds. The comoving mass approaches a constant too, so the physical mass falls as 1/a and the pair density falls like radiation."],
      ["Clock B: a matter era", "Each step grows the comoving mass by √τ and the length by the same factor, so the physical mass stays at exactly 1. The universe settles to a ∝ t^(2/3)."],
      ["Why only det = 1", "Move the determinant slider and the physical mass drifts by det^(2/3) per step. In this calibration the mass stays constant when the update preserves volume."],
      ["What is still missing", "A radiation sector, dark energy and a physical explanation of the step calibration are open. The reference pair density is a free input."]
    ]
  },
  ledger: {
    setup: [
      ["Read a claim with its premise", "Compare the choice to add three terms with the growth factor that follows. You can test that calculation within the recurrence. Then compare the choice to treat the modes as a spinor of spacetime. That claim would need a connection to physical measurements."],
      ["Refuted is useful", "The refuted rows record readings that were tested and failed: overlap as size, tetranacci as the fourth dimension or the mass, and the vortex view turning tribonacci into Fibonacci. They show where the model was corrected."]
    ],
    read: [
      ["What would make the model testable?", "A physical version would need to predict a measurable distance, duration, or expansion history, and say which observation would count against it. The open rows list what is missing."]
    ]
  },
  refs: {
    setup: [["How the sources are used", "Each source supports a standard result used in a chapter. The project’s identifications, such as reading the primordial modes as a spinor, are its own and are marked as assumptions in the ledger."]],
    read: [["Critiques are included", "The time-symmetric Janus picture is debated. Zeh’s critique and the authors’ reply are listed so you can read both sides."]]
  },
  modes: {
    setup: [["How to read the slice", "Start with the three readouts above the tube. Configuration tells you which slice you’re looking at. Angle tells you how the arrows line up. Phase-weighted overlap is the height of the solid gold line at the white probe."]],
    read: [["Two ways to get a narrow tube", "Small overlap means little is shared even when the arrows line up. Poor alignment can make a thin slice even when both modes are strong. Peaks apart weakens the overlap; Phases opposed keeps the strengths and changes the alignment to 180°."]]
  },
  bounce: {
    setup: [
      ["Turn the rule around", "The three-number update can be undone. If you see (24, 13, 7), the previous state must be (13, 7, 4), because 13 + 7 + 4 = 24."],
      ["Why the graph has a dip", "The tube uses the length of the full three-number state. The growing part dominates far forward and the turning part far backward, so the length has a low region in between."]
    ],
    read: [
      ["Raw and smoothed", "In Raw size the white minimum marker is near step −0.50. The raw trace has several dips, the deepest near step −1.39. The marker averages the log-size over about one turn."],
      ["A different measure", "This dip is a minimum of the state length. The main tour uses the normalized overlap instead, which peaks rather than dips at equal strengths."]
    ]
  },
  cyclic: {
    setup: [
      ["Separate size from change", "The size plot answers how big the modeled universe is. The expansion-rate plot answers how quickly its size is changing relative to how big it already is."],
      ["What makes the cycle", "The curve rises from a chosen minimum to a chosen maximum, then falls again. At the minimum it switches from shrinking to growing. At the maximum it switches back."]
    ],
    read: [
      ["Find the two crossings", "Try both presets. The growth rate is zero at both turning points, and its sign changes in opposite directions at the two crossings."],
      ["A known solution", "This law is the Simple Harmonic Universe. It needs a negative cosmological constant and an unusual fluid, and quantum tunnelling can end it. The main tour’s bounce needs neither chosen limits nor exotic fluids."]
    ]
  },
  inv: {
    setup: [
      ["Try a few reciprocals", "The reciprocals of 1, 0.1, and 0.01 are 1, 10, and 100. Close to zero the result becomes huge and its sign depends on which side you are on."],
      ["What ±s labels on the circle", "The circle has zero at the bottom and an added infinity point at the top. The side marks +s and −s show the values that land a quarter turn from zero."]
    ],
    read: [
      ["Follow a number and its reciprocal", "Choose Show both markers. When the input marker gets close to zero, its reciprocal approaches the top. At either end of the number line, the plot approaches that same point."],
      ["One point or two?", "The circle glues +∞ and −∞ together. The extended line keeps them apart. Chapter 9 adds a third way: keep the numerator and denominator as a pair and never divide. Then +1/0 and −1/0 are two ordinary points, and the bounce passes smoothly through one of them."]
    ]
  },
  pinch: {
    setup: [
      ["Watch the sum of two arrows", "Start with two almost equal arrows pointing opposite ways. Their sum is so short that a small change in either long arrow can give it a large change of direction."],
      ["What goes to zero", "At opposition, the length left over depends on the difference between the amplitudes. With different turning rates, this yields a large phase-rate spike."]
    ],
    read: [
      ["Compare the two sides of balance", "Use both presets. The peak is negative with mass slightly stronger and positive with energy slightly stronger for these frequency settings."],
      ["Read the infinity point correctly", "At fixed unequal balance the rate is finite. Approaching balance from the two sides takes the rate to opposite unbounded limits. At cancellation the summed wave has no defined phase."]
    ]
  },
  bnc: {
    setup: [
      ["Divide the growth by the current size", "The expansion rate compares how much the size changes with how small it already is. A modest change can be huge relative to a size close to zero."],
      ["Compare the two kinds of minimum", "In the LQC bounce the size stays positive and its rate passes smoothly through zero. Here the chosen size falls all the way to zero, so the rate runs off to −∞ and returns from +∞."]
    ],
    read: [
      ["Find the same event in two plots", "The number-line history shows one rate running off the bottom and the next entering from the top. The angular history places those limits at the two edges of the strip."],
      ["What the split records", "With the ends kept apart, every crossing in this toy leaves at −∞ and returns at +∞. Here the jump survives even if you keep pairs instead of dividing, because the size has a sharp corner at zero. The smooth bounce of chapter 9 has no corner, and its pair passes through a single point."]
    ]
  },
  some: {
    setup: [
      ["What the number one measures", "The colored shares are the squared strengths. Favor one mode and its share grows by the amount the other loses. The total is one because of how we scale the two strengths."],
      ["What the number zero can mean", "It can refer to a zero reading in the plot, zero extent in the starting picture, or a zero in the bottom of a fraction. Those meanings do different jobs."]
    ],
    read: [
      ["Keep track of the pair when taking limits", "For every nonzero x, the product x times 1/x equals one. Multiplying x by 2/x gives two instead. That is why the limit depends on how the factors change together."],
      ["Check the normalized shares", "Try Split evenly and Favor energy. The sum of the two shares stays one while the overlap changes. That is the same budget behind the overlap envelope in chapter 6."]
    ]
  }
};

const story = {
  collective: ["What can we build from the returning pulse?", "Recover the two modes, accumulate their readings, and test which changes the resulting record can hold."],
  primordial: ["How do a flip and a line make a wave?", "Start with time and space separately. Follow the traveling flip, the line’s response and the sum of the two primordial modes."],
  feedback: ["What changes when the time state repeats?", "Follow the earlier wave readings into the next flip and see which returns shape the record."],
  echo: ["Can the meeting leave a switch on?", "Send a probe once the two waves have passed. Its echoes read the switch and show which recurrence the three routes implement."],
  wavebounce: ["Could the combined wave give a bounce?", "Compare the wave-alignment trial with the reference free-scalar bounce."],
  masscompare: ["Can mass survive cancellation?", "The two proposed probe laws give a measurable difference in their simulated motion."],
  map: ["Could space and time come from a relationship?", "Two traveling modes form a confluence. A recurrence, a bounce model and a mass comparison test parts of that proposal."],
  qphase: ["Can an angle between two possibilities be real?", "Relative phase changes a measurement even when both strengths stay equal."],
  orbit: ["How can two directionless modes make a direction?", "Two counter-rotating modes interfere into lobes in space and beats in time."],
  ladder: ["What does the third root add?", "A turn by any in-between angle needs a pair of roots, and progress needs one more."],
  trib: ["Where does a three-term rule come from?", "Counting measurement histories with a three-result cutoff gives tribonacci."],
  spiral: ["How can a clock tell one turn from the next?", "A repeating phase plus a changing balance gives a non-repeating reading."],
  bridge: ["What are the rule’s two waves?", "Every tribonacci number splits exactly into a growing part and a turning part."],
  turn: ["What does their overlap look like?", "A sech envelope with phase pinches. A normalized overlap and its square supply the clock rate and the trial density respectively."],
  spinor: ["What kind of transformation is one step?", "A Lorentz boost of rapidity 0.914 combined with a rotation of 124.69°."],
  loop: ["What repeats, and what keeps the record?", "The interpolated angle wraps. The changing balance separates the turns, and a receiver can also store past readings."],
  clocks: ["What happens at the confluence?", "Two branches meet in a bounce, the overlap peaks, and the clocks hand over through 1/0."],
  matter: ["Does the rule’s mass behave like real matter?", "Yes, if a step counts growth in size and the determinant is 1."],
  ledger: ["What is derived, what is assumed, what failed?", "Every claim with its status, including the readings that were retired."],
  refs: ["Where do the standard results come from?", "Published work on quantum cosmology, bounces, clocks and beats."],
  modes: ["What makes the overlap small?", "Either weak overlap or poor alignment, shown separately with Gaussian modes."],
  bounce: ["Does the rule’s full state have a dip?", "Its length is smallest between the two regimes, a different measure from the overlap."],
  cyclic: ["What if the limits are chosen by hand?", "A cyclic law that turns out to be the Simple Harmonic Universe."],
  inv: ["How can infinity be a place on a drawing?", "Bending the number line into a circle adds one point for both ends."],
  pinch: ["Why does the phase rate spike near cancellation?", "A tiny sum of two large arrows can swing direction quickly."],
  bnc: ["What do the two infinities record?", "At a zero-size bounce the rate leaves at one end and returns at the other."],
  some: ["What do zero and one stand for?", "One is a fixed budget; zero has different meanings that need to be kept apart."]
};
