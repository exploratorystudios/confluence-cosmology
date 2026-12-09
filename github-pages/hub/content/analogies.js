// Each entry gives a familiar comparison and one concrete thing to try in the visualization.
const chapterAnalogies = {
  primordial: [
    "A wave through a row of seats",
    "One person can sit or stand. In a row, everyone can stand together, or each person can stand a moment after their neighbor. The stagger sends a wave down the row while everyone keeps their seat.",
    "In The traveling time wave, set Flip timing to Together and press Next flip. Then choose Staggered along the line and press Advance ¼ cycle. The white marker is one seat. Both panels show the reading at that seat."
  ],
  feedback: [
    "A blinking light beside a running score",
    "A light alternates green and blue. Each switch is a cue to write the next score. Add the last two scores to get a new one. If the rules also let you use the third-oldest score, the total can change while the light keeps the same beat.",
    "Choose Time flip alone and advance twice. Then compare Two returns and Three returns at tick 2. The same switch to − marks both updates. The third arrow changes the sum from 3 to 4."
  ],
  echo: [
    "A gate that stays open",
    "Picture a gate across the longest of three echo corridors. Two people arriving together can latch it open. Later a clap tests which corridors return an echo.",
    "Choose Two balanced modes, then One mode. The gray collision is over at the dotted line in both cases. The purple line shows whether the third corridor is still open when you clap. Compare the first eight readings in the two cases."
  ],
  collective: [
    "An echo recorder that keeps a running total",
    "Imagine a recorder hearing one clap and the echoes that come back. It can keep adding readings to its total, or overwrite the oldest reading whenever a new one arrives. A setting can also make louder echoes count more.",
    "In Keep a record, set echo tick 6 and compare both Record settings. Check the interval readout. Then in Change the preparation, choose Full record, weighted by intensity and Increase X₂/T. The input bars change and the readout shows which coordinate moved."
  ],
  wavebounce: [
    "Two guitar strings going in and out of step",
    "Play two strings tuned almost alike. Their sound swells when the vibrations line up and fades when they oppose each other.",
    "At Relative detuning 1.00, move Time through zero. The gold curve on the left shows the alignment fading and rising again. The green curve shows the trial volume going through its minimum."
  ],
  masscompare: [
    "A quiet spot between two speakers",
    "Two speakers can make a quiet spot where their sound waves cancel. The speakers themselves are both still playing.",
    "Set Mass-mode share to 50% and Relative phase to 180°. The gold sum on the left goes flat while the purple and cyan waves remain. On the right, the gold intensity-based mass falls to zero and the purple pair-based mass stays at one."
  ],
  map: [
    "A trail map with stops",
    "A trail map lets you see where the paths lead before you start walking. Each stop has something different to look at.",
    "Click The primordial line to see the two traveling waves. Use the arrows at the top to follow the tour from there. Open the Ledger to see which ideas are assumptions and which have calculations behind them."
  ],
  qphase: [
    "Two people pushing the same cart",
    "If both people push to the right, their pushes add. If they push equally in opposite directions, the pushes cancel.",
    "Set Measurement reference to 0°. Click 0° and then 180° under Relative phase. The purple and amber curves are the two pushes. The teal curve shows what they add up to."
  ],
  orbit: [
    "Ripples meeting around a round pond",
    "Send ripples both ways around the rim. They reinforce where two crests meet and cancel where a crest meets a trough.",
    "Set Balance β to zero and look at the left panel. The lobes are where the ripples reinforce. Move Balance away from zero so one wave dominates, and watch the lobes fade toward a circle."
  ],
  ladder: [
    "A two-sided sign and a clock hand",
    "An OPEN/CLOSED sign shows the same two faces over and over. A clock hand that advances by a third of a turn has a third place to land.",
    "Choose Pure flip under Rule and look at the right panel for two alternating points. Switch to Tribonacci. The points now turn through different angles as their distance from the center changes."
  ],
  trib: [
    "Stickers on a spinning lid",
    "Put stickers on a lid as it turns. Half-turns put stickers along one straight line. Smaller turns can carry them around the lid.",
    "Look at Looking straight down the spiral. Choose 2 terms and find the points along a line. Choose 3 terms to see points around the center. You are looking down the spiral like looking down at the lid."
  ],
  spiral: [
    "A spiral staircase",
    "After one full turn you face the same wall, one floor higher. Which way you face gives the angle. Which floor you reach gives the other reading.",
    "Set Initial separation of the modes to zero. Notice the turns overlap in the large 3D view. Increase separation and watch the turns spread out. The axis shows how the balance changes between turns."
  ],
  bridge: [
    "Two entries on a receipt",
    "A receipt gives you each item and the total. A refund can appear as a negative entry and reduce the total.",
    "Choose any Step n and read the highlighted row. Add Growing part and Turning part, keeping any minus sign. The result in Sum matches the rule’s number in that row."
  ],
  turn: [
    "Two equal pushes can cancel",
    "Two people on opposite sides of a cart can hold it still by pushing equally hard. One strong push and one weak push leave more motion.",
    "In Phasors at the probe point, place the probe where the two arrows have equal lengths. Change Relative phase offset so the arrows point opposite ways. The combined trace can pinch to zero while the dotted overlap envelope stays high."
  ],
  spinor: [
    "A pin on a globe",
    "A pin can go around at the same latitude or slide north toward a pole. Both movements change where it points from the center.",
    "Watch the gold direction on the sphere. Choose rotation only and move Step n to go around a latitude. Choose boost only and slide Step n again to move toward a pole."
  ],
  loop: [
    "A wheel and its lap counter",
    "A mark on a wheel comes back to the top every lap. A second reading, like the distance traveled, tells you how many laps have passed.",
    "Under Loop panel, choose the loop only and play. The gold dot stays on one circle. Choose loop and record. Its changing distance from the center now gives you a reading that distinguishes the turns."
  ],
  clocks: [
    "A ball reaching the bottom of a bowl",
    "A ball passes the same height on the way down and up. If you also look at a running stopwatch, you can tell which pass you’re seeing.",
    "Move Field clock φ across zero. The volume plot goes down to a minimum and comes back up. The field-clock slider is the stopwatch. Its reading changes through the turn in the volume."
  ],
  matter: [
    "Two ways to count a walk",
    "One person counts every second. Another counts every metre traveled. If you slow down, one count keeps going at the same rate while the other slows.",
    "Look at Physical mass of the rule’s matter. The blue curve uses steps counted by the field clock. The gold curve uses steps counted by growth in size. At determinant 1, gold stays level while blue drops."
  ],
  ledger: [
    "Notes in a recipe book",
    "You choose how much flour goes in. You calculate the total weight from the ingredients. You observe what happens in the oven. Those are three different kinds of statements.",
    "Find the row about the fixed growth in size per rule step. Its Assumed tag marks a choice, like choosing the flour. Then find the constant-mass result that follows from that choice."
  ],
  refs: [
    "Following a footnote",
    "A footnote tells you where one part of a story came from. Checking that one part helps you see what the author drew from the source.",
    "In The bounce, read the note next to Ashtekar and Singh. It points to the equation used in Two branches, two clocks. Use the notes in the references list to trace the other pieces the same way."
  ],
  modes: [
    "Two soft-edged flashlight beams",
    "Point two flashlights at a wall. When you move the beams apart, the patch both beams reach gets smaller.",
    "Choose Gaussian strength profiles and raise Separation of the modes. Watch the dotted envelope in Along the confluence axis. It shrinks like the patch reached by both beams."
  ],
  bounce: [
    "Measuring across a box",
    "A box has length, width, and height. Its corner-to-corner distance depends on all three. Flatten the box and the diagonal can still be long.",
    "Turn the envelope off and watch Size over time. The line is the combined length of three successive numbers. Near the dip the three-number state is small, while the single Mass value trace below shows just one of those numbers."
  ],
  cyclic: [
    "A swing going back and forth",
    "A swing reaches one end, turns, and passes through the middle on the way to the other end. At either turning point its motion pauses briefly.",
    "Drag Phase within iteration until the dot reaches the bottom or top of Scale factor a(t). The expansion-rate readout is zero at those turns. Between the turns the same size can occur once growing and once shrinking."
  ],
  inv: [
    "Dividing a chocolate bar by smaller pieces",
    "A bar has four quarters or eight eighths. Make the pieces smaller and more pieces fit into one bar. That is what 1/x does as x approaches zero from above.",
    "Select Plain 1/x and enable Show the flip. The hollow dot tracks x and the filled dot tracks 1/x. As the hollow dot nears zero, the filled dot approaches the top of the circle, where the graph places infinity."
  ],
  pinch: [
    "A tiny arrow left over",
    "Put two nearly equal arrows head to tail in almost opposite directions. The little arrow from start to finish is what’s left. A small move can swing that leftover arrow around sharply.",
    "In Phase rate of the combined wave, set Balance β just to either side of zero. The spike shows how fast the angle of the leftover arrow changes near cancellation. Compare which way it spikes when the stronger mode changes."
  ],
  bnc: [
    "A quick turn at a wall",
    "Walk toward a wall, turn at it and head away. Your distance gets smaller, reaches zero and then gets bigger. If you turn instantly, a plot of that distance has a sharp corner.",
    "Select Toy expansion rate and enable Keep +∞ and −∞ apart. The filled and hollow dots on the bottom strip show the rate approaching the shrinking side of the corner and emerging on the growing side."
  ],
  some: [
    "Sharing one chocolate bar",
    "Give one person a quarter of a bar and the other person three quarters. Slide the dividing line and their shares change. Together they still have one whole bar.",
    "Move Balance β and watch the dividing line in the two-color share bar. Check the total beside it. Purple and cyan trade space in the bar and still add up to one."
  ]
};
