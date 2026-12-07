/* References: [section, [[citation, url or "", what it supports], ...]] */
"use strict";
const REFERENCES = [
  ["Time in quantum cosmology", [
    ["B. S. DeWitt, Quantum theory of gravity I: the canonical theory, Phys. Rev. 160, 1113 (1967)", "https://doi.org/10.1103/PhysRev.160.1113", "The Wheeler–DeWitt equation: a wavefunction of the universe with no time variable (chapter 9)."],
    ["C. Kiefer and H. D. Zeh, Arrow of time in a recollapsing quantum universe, Phys. Rev. D 51, 4145 (1995), arXiv gr-qc/9402036", "https://arxiv.org/abs/gr-qc/9402036", "Expanding and contracting branches and the direction of time in quantum cosmology (chapter 9)."],
    ["J. Barbour, T. Koslowski and F. Mercati, Identification of a gravitational arrow of time, Phys. Rev. Lett. 113, 181101 (2014), arXiv 1409.0917", "https://arxiv.org/abs/1409.0917", "The Janus point: time running outward in both directions from a central point (chapter 9)."],
    ["H. D. Zeh, Comment on ‘Identification of a gravitational arrow of time’, arXiv 1601.02790, and the authors’ reply, arXiv 1604.03956", "https://arxiv.org/abs/1601.02790", "The critique of the Janus reading, listed so both sides can be read."],
    ["L. Chataignier, P. A. Höhn et al., on relational observables with periodic clocks, arXiv 2409.06479", "https://arxiv.org/abs/2409.06479", "Winding numbers of a periodic clock give no invariant observables: why the spiral needs the balance (chapter 5)."]
  ]],
  ["The bounce", [
    ["A. Ashtekar, T. Pawlowski and P. Singh, Quantum nature of the big bang, Phys. Rev. Lett. 96, 141301 (2006), arXiv gr-qc/0602086", "https://arxiv.org/abs/gr-qc/0602086", "Loop quantum cosmology with a massless scalar field as clock: the big bang replaced by a bounce."],
    ["A. Ashtekar and P. Singh, Loop quantum cosmology: a status report, Class. Quantum Grav. 28, 213001 (2011), arXiv 1108.0893", "https://arxiv.org/abs/1108.0893", "The effective equation H² = (8πG/3)ρ(1 − ρ/ρ꜀) and its cosh / sech² solution (chapter 9)."]
  ]],
  ["Cyclic universes", [
    ["P. W. Graham, B. Horn, S. Kachru, S. Rajendran and G. Torroba, A simple harmonic universe, JHEP 02 (2014) 029, arXiv 1109.0282", "https://arxiv.org/abs/1109.0282", "The cyclic law of the side experiment: closed universe, negative Λ, w = −2/3 fluid."],
    ["A. T. Mithani and A. Vilenkin, Collapse of simple harmonic universe, JCAP 01 (2012) 028, arXiv 1110.4096; and Instability of an emergent universe, JCAP 05 (2014) 006, arXiv 1403.0818", "https://arxiv.org/abs/1110.4096", "The Simple Harmonic Universe can tunnel to zero size: quantum instability."]
  ]],
  ["Interference in space and time", [
    ["Particle Data Group, Review of Particle Physics (neutral kaon parameters)", "https://pdg.lbl.gov/", "Δm, K_S and K_L lifetimes and |η₊₋| used for the kaon beat and its pitch 0.950 (chapter 2)."],
    ["N. Katz et al., Coherent state evolution in a superconducting qubit from partial-collapse measurement, Science 312, 1498 (2006)", "https://doi.org/10.1126/science.1126475", "A partial measurement that shifts the balance between two amplitudes while their phase keeps turning (chapter 4)."]
  ]],
  ["Spinors, light rays and mass", [
    ["R. Penrose and W. Rindler, Spinors and Space-Time, vol. 1 (Cambridge University Press, 1984)", "", "Two-component spinors as null vectors; SL(2,C) as the double cover of the Lorentz group; loxodromic transformations (chapter 7)."],
    ["R. P. Feynman and A. R. Hibbs, Quantum Mechanics and Path Integrals (McGraw-Hill, 1965), problem 2-6", "", "The checkerboard model: a massive particle as a light-speed path that keeps reversing. Background for reading mass as two light rays (chapter 7)."]
  ]],
  ["Recurrences", [
    ["G. Rauzy, Nombres algébriques et substitutions, Bull. Soc. Math. France 110, 147 (1982)", "", "The tribonacci substitution and the Rauzy fractal; the word is equivalent to a rotation on a 2D torus (chapters 4 and 8)."],
    ["S. Ito and M. Kimura, On Rauzy fractal, Japan J. Indust. Appl. Math. 8, 461 (1991)", "", "The boundary of the Rauzy fractal is a fractal curve of dimension about 1.09 (chapter 8)."],
    ["W. Parry, On the β-expansions of real numbers, Acta Math. Acad. Sci. Hungar. 11, 401 (1960)", "", "Number systems with a non-integer base. In base τ the allowed digit strings are the history records of chapter 4 (chapter 8)."],
    ["W. D. Heiss, The physics of exceptional points, J. Phys. A 45, 444016 (2012), arXiv 1210.7536", "https://arxiv.org/abs/1210.7536", "Exceptional points: where two eigenvalues collide and change character, as in the merge (chapter 3)."]
  ]],
  ["Repeating patterns and the early universe", [
    ["Planck Collaboration, Planck 2018 results X: constraints on inflation, A&A 641, A10 (2020), arXiv 1807.06211", "https://arxiv.org/abs/1807.06211", "Searches for oscillations logarithmic in wavenumber in the primordial spectrum; no significant detection (chapter 8)."],
    ["A search for super-imposed oscillations to the primordial power spectrum in Planck and SPT-3G 2018 data, arXiv 2403.19575", "https://arxiv.org/abs/2403.19575", "Constant and damped log-oscillation templates fitted to the CMB (chapter 8)."],
    ["Constraints on primordial oscillatory features from the power spectrum and bispectrum of redshift-space galaxy clustering in DESI DR1, arXiv 2610.10530", "https://arxiv.org/abs/2610.10530", "Amplitude of log-spaced oscillations below about 3% (95%) with Planck 2018 chains (chapter 8)."],
    ["T. Kraemer et al., Evidence for Efimov quantum states in an ultracold gas of caesium atoms, Nature 440, 315 (2006)", "https://doi.org/10.1038/nature04626", "A measured log-periodic pattern: three-body states repeating at a fixed size ratio (chapter 8)."]
  ]],
  ["Earlier versions of this site", [
    ["The original teaching hub", "universe_model_hub.html", "The first guided hub, kept as an archive."],
    ["The confluence explorer before tribonacci", "confluence_explorer_before_tribonacci.html", "The Gaussian-only explorer, kept as an archive."],
    ["Animation loop of the confluence explorer", "confluence_explorer_loop.gif", "A recorded loop of an earlier version."]
  ]]
];
