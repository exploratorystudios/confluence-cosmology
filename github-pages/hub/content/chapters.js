/* The tour. Main chapters are numbered in order; `parent` makes a second view of a chapter;
   `side` hangs a side experiment off a chapter (its prev/next run through the siblings). */
"use strict";
const CH = [
  { id: "map", act: "Start here", title: "The map of the idea", kind: "map" },
  { id: "primordial", act: "Start here", title: "The Primordial Line", src: "primordial_line.html", unnumbered: true, fitWidth: 1060, related: ["feedback"] },

  { id: "qphase", act: "I · Two primordial modes", title: "Two possibilities, one angle", src: "quantum_phase_explorer_v3.html" },
  { id: "orbit", act: "I · Two primordial modes", title: "Directions from a relationship", src: "orbital_bridge.html", hash: "tm=trib" },

  { id: "ladder", act: "II · Two to flip, three to flow", title: "The ladder and the merge", src: "flip_ladder.html", hash: "rule=flip" },
  { id: "trib", act: "II · Two to flip, three to flow", title: "Why three?", src: "tribonacci_emergence.html" },

  { id: "spiral", act: "III · The spiral clock", title: "The time spiral", src: "spiral_time_explorer.html" },
  { id: "bridge", act: "III · The spiral clock", title: "Back to the two waves", src: "rule_to_waves_bridge.html", part: "Build the waves", related: ["collective"] },
  { id: "turn", act: "III · The spiral clock", title: "Back to the two waves", src: "confluence_explorer.html", hash: "src=trib&clk=1&hel=0", part: "Read the overlap", parent: "bridge" },

  { id: "spinor", act: "IV · The light cone and the loop", title: "The light-cone reading", src: "spinor_lightcone.html" },
  { id: "loop", act: "IV · The light cone and the loop", title: "The loop and the record", src: "loop_record.html", hash: "n=-4" },

  { id: "clocks", act: "V · The confluence as a bounce", title: "Two branches, two clocks", src: "bounce_clocks.html" },

  { id: "matter", act: "VI · Matter", title: "Does matter come out?", src: "friedmann_matter.html" },

  { id: "ledger", act: "Summary", title: "Ledger: derived and assumed", kind: "ledger" },
  { id: "refs", act: "Summary", title: "References", kind: "refs" },

  { id: "feedback", act: "Side experiments", title: "Feedback and the record", src: "feedback_paths.html", side: "ladder" },
  { id: "echo", act: "Side experiments", title: "The Third Echo", src: "echo_memory.html", side: "ladder", related: ["collective"] },
  { id: "collective", act: "Side experiments", title: "From Echoes to Collective States", src: "collective_states.html", side: "spinor" },
  { id: "wavebounce", act: "Side experiments", title: "A bounce from wave alignment", src: "wave_bounce.html", side: "clocks" },
  { id: "masscompare", act: "Side experiments", title: "Mass at cancellation", src: "mass_at_cancellation.html", side: "matter" },
  { id: "modes", act: "Side experiments", title: "Two Gaussian modes", src: "confluence_explorer.html", hash: "src=gauss&clk=0&hel=1&flux=0", side: "orbit",
    extras: '<a href="confluence_explorer_before_tribonacci.html">Earlier confluence explorer (archive)</a> · <a href="confluence_explorer_loop.gif">Animation loop</a>' },
  { id: "bounce", act: "Side experiments", title: "A dip in the three-number state", src: "tribonacci_bounce.html", side: "bridge" },
  { id: "cyclic", act: "Side experiments", title: "A cycle with chosen limits", src: "cyclic_universe_explorer.html", side: "clocks" },
  { id: "inv", act: "Side experiments", title: "Zero and infinity on a circle", src: "one_over_zero_explorer.html", hash: "src=inv&recip=1", side: "clocks" },
  { id: "pinch", act: "Side experiments", title: "Phase rate near cancellation", src: "one_over_zero_explorer.html", hash: "src=pinch&beta=0.12", side: "clocks" },
  { id: "bnc", act: "Side experiments", title: "Two infinities at a zero-size bounce", src: "one_over_zero_explorer.html", hash: "src=bounce&affine=1", side: "clocks" },
  { id: "some", act: "Side experiments", title: "What zero and one stand for", src: "one_over_zero_explorer.html", hash: "src=pinch&beta=0.3&analogy=some", side: "ledger" }
];
