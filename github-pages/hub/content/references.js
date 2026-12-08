/* References: [group, [[citation, direct URL, locator and scope, fragment id], ...]]. */
"use strict";
const REFERENCES = [
  ["Time and a homogeneous cosmology", [
    ["B. S. DeWitt, Quantum Theory of Gravity. I. The Canonical Theory, Phys. Rev. 160, 1113–1148 (1967). DOI 10.1103/PhysRev.160.1113", "https://bpb-us-e2.wpmucdn.com/websites.umass.edu/dist/e/23826/files/2014/11/DeWitt-Quantum-gravity-1.pdf", "Canonical constraints and the wavefunction of geometry. See Ashtekar, Corichi and Singh §II for the specific flat free-scalar reduction used in the tour.", "dewitt"],
    ["A. Ashtekar, T. Pawłowski and P. Singh, Quantum Nature of the Big Bang, Phys. Rev. Lett. 96, 141301 (2006). DOI 10.1103/PhysRevLett.96.141301", "https://arxiv.org/abs/gr-qc/0602086", "Numerical loop quantum cosmology of a flat universe with a massless scalar as internal time.", "aps"],
    ["A. Ashtekar, A. Corichi and P. Singh, Robustness of key features of loop quantum cosmology, Phys. Rev. D 77, 024046 (2008). DOI 10.1103/PhysRevD.77.024046", "https://arxiv.org/pdf/0710.3565", "§II gives the Wheeler–DeWitt description. §IV A, Eq. (4.1) and its discussion give the sum of exponentials in the scalar clock and its nonzero volume minimum in the solvable LQC model.", "slqc"],
    ["A. Ashtekar and P. Singh, Loop Quantum Cosmology: A Status Report, Class. Quantum Grav. 28, 213001 (2011). DOI 10.1088/0264-9381/28/21/213001", "https://arxiv.org/pdf/1108.0893#page=71", "§V B 1 gives the flat-model effective Friedmann and Raychaudhuri equations, the density factor 1 − ρ/ρ꜀, and the low-density GR limit.", "lqc"],
    ["S. A. Hughes, MIT 8.962 General Relativity (2020), lecture notes", "https://web.mit.edu/sahughes/www/8.962/SP2020/index.html", "Lectures 16–17 give gravitational radiation in linearized GR. Lectures 18–19 give FLRW backgrounds and their relationship to observables.", "gr"],
    ["D. Baumann, TASI Lectures on Inflation, arXiv:0907.5424v2 (2012)", "https://arxiv.org/pdf/0907.5424#page=60", "§12.3.1, Eq. (208), gives the quadratic action for transverse-traceless metric perturbations on the expanding background. Its mode equation provides the tensor check.", "tensors"],
    ["L. Chataignier, P. A. Höhn, M. P. E. Lock and F. M. Mele, Relational Dynamics with Periodic Clocks, New J. Phys. 28, 034504 (2026), arXiv:2409.06479v3", "https://arxiv.org/html/2409.06479v3", "§II.4–6 discuss the periodic reading, the unwound clock and the gauge dependence of the cycle count in their constrained-clock framework.", "periodic"],
    ["C. Kiefer and H. D. Zeh, Arrow of time in a recollapsing quantum universe, Phys. Rev. D 51, 4145–4153 (1995). DOI 10.1103/PhysRevD.51.4145", "https://arxiv.org/abs/gr-qc/9402036", "Boundary conditions and arrows in a Wheeler–DeWitt treatment of recollapse. The discussion motivates a question about records in the Confluence bounce.", "kiefer"],
    ["J. Barbour, T. Koslowski and F. Mercati, Identification of a Gravitational Arrow of Time, Phys. Rev. Lett. 113, 181101 (2014). DOI 10.1103/PhysRevLett.113.181101", "https://arxiv.org/abs/1409.0917", "Janus point and increasing complexity in a Newtonian N-body system. The measured quantity there is gravitational complexity.", "janus"],
    ["H. D. Zeh, Comment on ‘Identification of a Gravitational Arrow of Time’, arXiv:1601.02790 (2016)", "https://arxiv.org/abs/1601.02790", "Critique of the connection to the thermodynamic arrow.", "zeh"],
    ["J. Barbour, T. Koslowski and F. Mercati, Janus Points and Arrows of Time, arXiv:1604.03956 (2016)", "https://arxiv.org/abs/1604.03956", "Response explaining the intended arrow and its relationship to other arrows of time.", "janus-reply"]
  ]],
  ["Cyclic background", [
    ["P. W. Graham, B. Horn, S. Kachru, S. Rajendran and G. Torroba, A Simple Harmonic Universe, JHEP 02, 029 (2014). DOI 10.1007/JHEP02(2014)029", "https://arxiv.org/pdf/1109.0282", "§2, Eqs. (1)–(4) give a closed homogeneous model with negative Λ and w = −2/3 and its sinusoidal scale factor.", "shu"],
    ["A. T. Mithani and A. Vilenkin, Collapse of Simple Harmonic Universe, JCAP 01, 028 (2012). DOI 10.1088/1475-7516/2012/01/028", "https://arxiv.org/pdf/1110.4096", "§II applies the Wheeler–DeWitt and WKB calculations to the simple harmonic model. The conclusion concerns its minisuperspace tunneling channel.", "tunnel"]
  ]],
  ["Interference, wave networks and mass", [
    ["G. Strang, MIT 18.085 Computational Science and Engineering I, Fourier Series", "https://ocw.mit.edu/courses/18-085-computational-science-and-engineering-i-fall-2008/f1da5a16ff5dfd980ef4dfeb46bd76b7_cse41.pdf#page=3", "§4.1, Example 1 gives the square wave’s odd sine harmonics, including its fundamental coefficient 4/π.", "square-wave"],
    ["A. Adams, MIT 8.04 Quantum Physics I (2013), lecture notes", "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-notes/", "The two-slit and wavefunction notes introduce adding amplitudes followed by the Born probability rule.", "born"],
    ["J. Preskill, Quantum Information and Computation, ch. 2, Foundations I: States and Ensembles (Caltech lecture notes)", "https://www.preskill.caltech.edu/ph219/chap2_15.pdf#page=21", "§2.3.2 gives the Bloch ball for normalized two-component density matrices. The pure states lie on its surface and mixtures can lie inside.", "bloch-ball"],
    ["Particle Data Group, Review of Particle Physics (2024), K-short listing", "https://pdg.lbl.gov/2024/listings/rpp2024-list-K-zero-S.pdf#page=1", "Mean life, p. 1: τ_S = (0.8954 ± 0.0004) × 10⁻¹⁰ s.", "ks"],
    ["Particle Data Group, Review of Particle Physics (2024), K-long listing", "https://pdg.lbl.gov/2024/listings/rpp2024-list-K-zero-L.pdf", "Mean life, p. 1. Search for the π⁺π⁻ amplitude ratio |η₊₋| and for Δm = 0.5293 × 10¹⁰ ℏ s⁻¹ in the CP violation and interference listings. These are inputs to the kaon comparison.", "kl"],
    ["N. Katz et al., Coherent State Evolution in a Superconducting Qubit from Partial-Collapse Measurement, Science 312, 1498–1500 (2006). DOI 10.1126/science.1126475", "https://web.physics.ucsb.edu/~martinisgroup/papers/Katz2006.pdf", "Figs. 2–3 report conditional state evolution for a partial measurement of a phase qubit. The recurrence instrument uses its own Kraus operators.", "katz"],
    ["S. J. Schlecht and E. A. P. Habets, Scattering in Feedback Delay Networks, IEEE/ACM Trans. Audio Speech Lang. Process. 28, 1915–1924 (2020). DOI 10.1109/TASLP.2020.3001395", "https://arxiv.org/abs/1912.08888", "The sections on feedback delays, scattering and paraunitary matrices give background for passive echo routing. The three delays and the write switch are specifications of this experiment.", "delay"],
    ["R. Penrose and W. Rindler, Spinors and Space-Time, vol. 1 (Cambridge University Press, 1984). DOI 10.1017/CBO9780511564048", "https://www.cambridge.org/core/books/spinors-and-space-time/B66766D4755F13B98F95D0EB6DF26526", "Ch. 3, The geometry of spinors. The spinor map to null directions and the spinor action on Lorentz vectors supply the framework for the light-cone calculation.", "penrose"],
    ["A. Bisio, G. M. D’Ariano and A. Tosini, Quantum Field as a quantum cellular automaton: the Dirac free evolution in one dimension, Ann. Phys. 354, 244–264 (2015)", "https://arxiv.org/abs/1212.2839", "The comparison with Dirac dynamics gives a separate example of a two-component evolution with a mass coupling.", "dirac"],
    ["S. Peil and C. R. Ekstrom, Analysis of atom-interferometer clocks, Phys. Rev. A 89, 014101 (2014). DOI 10.1103/PhysRevA.89.014101", "https://arxiv.org/abs/1402.6621", "Introduction and conclusion distinguish measured interferometer phase from the proposed interpretation as a clock at the rest-energy frequency.", "compton"]
  ]],
  ["Recurrence, substitution and geometry", [
    ["W. D. Heiss, The physics of exceptional points, J. Phys. A 45, 444016 (2012). DOI 10.1088/1751-8113/45/44/444016", "https://arxiv.org/abs/1210.7536", "Definition and examples of eigenvalue and eigenvector coalescence. The merge’s location follows from its own companion matrix.", "heiss"],
    ["G. Rauzy, Nombres algébriques et substitutions, Bull. Soc. Math. France 110, 147–178 (1982). DOI 10.24033/bsmf.1957", "https://www.numdam.org/articles/10.24033/bsmf.1957/", "The tribonacci substitution and symbolic coding of a two-dimensional torus translation. Substituting a whole prefix acts differently from moving on to the next letter.", "rauzy"],
    ["S. Ito and M. Kimura, On Rauzy fractal, Japan J. Indust. Appl. Math. 8, 461–486 (1991). DOI 10.1007/BF03167147", "https://link.springer.com/article/10.1007/BF03167147", "Boundary Hausdorff dimension of the tribonacci Rauzy tile.", "ito"],
    ["E. W. Weisstein, Rauzy Fractal, MathWorld", "https://mathworld.wolfram.com/RauzyFractal.html", "Eqs. (3)–(4) provide an accessible statement of the dimension formula and cite the original Ito–Kimura result.", "dimension"],
    ["W. Parry, On the β-expansions of real numbers, Acta Math. Acad. Sci. Hungar. 11, 401–416 (1960). DOI 10.1007/BF02020954", "https://link.springer.com/article/10.1007/BF02020954", "Admissibility for expansions in noninteger bases. Specializing the test to base τ gives the forbidden block 111.", "parry"],
    ["M. Mignotte and N. Tzanakis, Arithmetical study of recurrence sequences, Acta Arith. 57, 357–364 (1991). DOI 10.4064/aa-57-4-357-364", "https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/57/4/107045/arithmetical-study-of-recurrence-sequences", "Exact zero set for the ordinary tribonacci sequence extended to negative indices.", "zeros"],
    ["Y. Bilu, F. Luca, J. Nieuwveld, J. Ouaknine and J. Worrell, On the p-adic zeros of the Tribonacci sequence, arXiv:2210.16959", "https://arxiv.org/pdf/2210.16959#page=2", "§1 reports the exact Mignotte–Tzanakis zero set and gives the seed convention needed to translate its indices to this tour.", "zeros-index"]
  ]],
  ["Observational templates and scale repetition", [
    ["Planck Collaboration, Planck 2018 results. X. Constraints on inflation, Astron. Astrophys. 641, A10 (2020). DOI 10.1051/0004-6361/201833887", "https://arxiv.org/pdf/1807.06211#page=35", "§7.1.1 defines global oscillation models. Table 13 and the accompanying discussion give the fit improvements and significance assessment.", "planck"],
    ["A. Antony et al., A search for super-imposed oscillations to the primordial power spectrum in Planck and SPT-3G 2018 data, JCAP 03, 029 (2026). DOI 10.1088/1475-7516/2026/03/029", "https://arxiv.org/html/2403.19575v3", "§2, Eqs. (1)–(3), defines log and linear oscillation templates and their envelopes. §3 reports the fit comparisons and constraints.", "spt"],
    ["S.-F. Chen, A. Chudaykin, M. M. Ivanov, O. H. E. Philcox and M. Ballardini, Constraints on Primordial Oscillatory Features from the Power Spectrum and Bispectrum of Redshift-Space Galaxy Clustering in DESI DR1, arXiv:2610.10530v1 (2026), preprint", "https://arxiv.org/html/2610.10530v1", "Eq. (13) and Fig. 5 give 95% bounds for their constant-amplitude log template, with the baseline cosmology fixed or varied.", "desi"],
    ["T. Kraemer et al., Evidence for Efimov quantum states in an ultracold gas of caesium atoms, Nature 440, 315–318 (2006). DOI 10.1038/nature04626", "https://doi.org/10.1038/nature04626", "An Efimov resonance in ultracold caesium. A comparison for discrete scale invariance.", "efimov"],
    ["B. Huang, L. A. Sidorenkov, R. Grimm and J. M. Hutson, Observation of the Second Triatomic Resonance in Efimov’s Scenario, Phys. Rev. Lett. 112, 190401 (2014). DOI 10.1103/PhysRevLett.112.190401", "https://arxiv.org/abs/1402.6161", "A second resonance and a measured ratio of 21.0(1.3), compared with the Efimov factor 22.7.", "efimov2"]
  ]],
  ["Earlier versions of this site", [
    ["The original teaching hub", "universe_model_hub.html", "Archived version.", "archive-hub"],
    ["The confluence explorer before tribonacci", "confluence_explorer_before_tribonacci.html", "Archived Gaussian-only explorer.", "archive-explorer"],
    ["Animation loop of the confluence explorer", "confluence_explorer_loop.gif", "Recorded loop of an earlier version.", "archive-loop"]
  ]]
];

const AUDIT_TOPICS = {
  map: "overview", primordial: "line", qphase: "interference", orbit: "beats",
  ladder: "ladder", trib: "histories", spiral: "phase-clock", bridge: "two-modes",
  turn: "two-modes", spinor: "spinor", loop: "rauzy", clocks: "bounce", matter: "matter",
  ledger: "overview", refs: "sources", feedback: "feedback", echo: "echo", collective: "collective",
  wavebounce: "wave-bounce", masscompare: "mass-probe", modes: "gaussians",
  bounce: "state-dip", cyclic: "cyclic", inv: "ratios", pinch: "phase-rate",
  bnc: "zero-size", some: "ratios"
};

function referenceListHTML() {
  return REFERENCES.map(([section, entries]) => `<h3>${section}</h3><ul>${entries.map(([cite, url, locator, id]) =>
    `<li id="source-${id}"><a href="${url}">${cite}</a><span class="why">${locator}</span></li>`).join("")}</ul>`).join("");
}
