"""Recompute every number the hub quotes and check the content files show it as computed.
usage: .venv/bin/python tools/verify_math.py
"""
import pathlib, sys, numpy as np
from math import log, sqrt, acosh, atan2, pi, degrees, cosh
ROOT = pathlib.Path(__file__).resolve().parent.parent / "github-pages"
TEXT = "\n".join(p.read_text() for p in (ROOT / "hub" / "content").glob("*.js"))
TEXT += "\n".join((ROOT / f).read_text() for f in ["flip_ladder.html", "spinor_lightcone.html", "bounce_clocks.html", "orbital_bridge.html", "friedmann_matter.html", "loop_record.html"])

r = np.roots([1, -1, -1, -1]); tau = max(r.real); mu = [z for z in r if z.imag > 0][0]
argmu = degrees(np.angle(mu)); rap = 1.5 * log(tau)
checks = []
def q(label, value, shown, tol=None, alt=()):
    tol = tol if tol is not None else 0.5 * 10 ** -(len(shown.split(".")[1]) if "." in shown else 0)
    ok = abs(value - float(shown)) <= tol * 1.0001
    present = any(f in TEXT for f in (shown, shown.replace("-", "\u2212"), *alt))
    checks.append((label, value, shown, ok, present))

q("tau", tau, "1.83929")
q("|mu|", abs(mu), "0.73735")
q("|mu| = 1/sqrt(tau)", 1 / sqrt(tau), "0.73735")
q("arg mu (deg)", argmu, "124.69")
q("steps per pinch", 360 / argmu, "2.887")
q("rapidity 1.5 ln tau", rap, "0.914")
q("speed tanh(rapidity)", np.tanh(rap), "0.723")
q("clock rate sech(rapidity)", 1 / cosh(rap), "0.691")
q("ratio per step tau^1.5", tau ** 1.5, "2.49", 0.005)
q("pitch arg mu / rapidity", np.angle(mu) / rap, "2.381")
q("window above 0.02", 2 * acosh(25) / rap, "8.56")
q("merge collision eps", 5 / 27, "0.185", 0.0005)
q("merge root", np.roots([1, -1, -1, -5 / 27]).real.min(), "-0.333", 0.001, alt=("\u22121/3",))
q("arg mu per step (rad)", np.angle(mu), "2.176")
q("half ln tau (e-folds per step)", 0.5 * log(tau), "0.305")
q("length factor per step sqrt tau", sqrt(tau), "1.36", 0.005)
t4 = np.roots([1, -1, -1, -1, -1]); flip = min(z.real for z in t4 if abs(z.imag) < 1e-9)
q("tetranacci flip root", flip, "-0.7748")
q("tetranacci pair angle", max(degrees(np.angle(z)) for z in t4 if z.imag > 1e-9), "95.36")
q("tetranacci flip decay vs growth", abs(flip) / max(t4.real), "0.402")
# kaon pitch from PDG-style parameters
dm, tS, tL = 0.5293e10, 0.8954e-10, 5.116e-8
q("kaon pitch", dm / (0.5 * (1 / tS - 1 / tL)), "0.950", 0.002)
# pitch per revolution (spiral explorer defaults d=4, sigma=4, dk=3): 2 pi d/(dk sigma^2)
q("spiral pitch per revolution", 2 * pi * 4 / (3 * 16), "0.524")
q("energy growth per turn e^0.524", np.exp(2 * pi * 4 / (3 * 16)), "1.69", 0.005)
# confluence step 1 table
r1 = tau ** 1.5; Am, Ae = 1 / sqrt(1 + r1 ** -2), 1 / sqrt(1 + r1 ** 2)
q("step-1 growing amplitude", Am, "0.928"); q("step-1 turning amplitude", Ae, "0.372")
q("step-1 overlap", Am * Ae, "0.345"); q("step-1 align", 1 + np.cos(np.angle(mu)), "0.431")
q("step-1 w", Am * Ae * (1 + np.cos(np.angle(mu))), "0.149")
q("step-1 share", Am ** 2 * 100, "86", 0.5)
# Fibonacci flip-meter probabilities
P = lambda n: ((1.618033988749895 ** n + (-0.6180339887498949) ** n) ** 2) / (2 * (1.618033988749895 ** (2 * n) + 0.6180339887498949 ** (2 * n)))
q("flip meter step 1", 100 * P(1), "16.7"); q("flip meter step 2", 100 * P(2), "64.3")
# K†K largest eigenvalue for K = C/2
C = np.array([[1, 1, 1], [1, 0, 0], [0, 1, 0]]) / 2
q("K†K max eigenvalue (2+sqrt3)/4", max(np.linalg.eigvalsh(C.T @ C)), str(round((2 + sqrt(3)) / 4, 4)), 1e-4, alt=("(2 + \u221a3)/4",))
# extended tribonacci zeros
seq = {0: 0, 1: 0, 2: 1}
for n in range(-1, -40, -1): seq[n] = seq[n + 3] - seq[n + 2] - seq[n + 1]
zeros = sorted(n for n, v in seq.items() if v == 0)
ok = zeros == [-16, -3, 0, 1]
checks.append(("extended tribonacci zeros", zeros, "0, 1, −3, −16", ok, "n = 0, 1, −3, −16" in TEXT))
# loop chapter: ripple estimate and the 1.5 identity
q("phase per e-fold of size", np.angle(mu) / (0.5 * log(tau)), "7.14")
q("one turn in e-folds of size", 2 * pi * 0.5 * log(tau) / np.angle(mu), "0.880")
q("size factor per turn", np.exp(2 * pi * 0.5 * log(tau) / np.angle(mu)), "2.41")
q("envelope per turn", np.exp(-2 * pi * rap / np.angle(mu)), "0.0714")
q("ripple per ln k, matter era", 2 * np.angle(mu) / (0.5 * log(tau)), "14.3")
q("ripple per ln k, stiff era", 0.5 * np.angle(mu) / (0.5 * log(tau)), "3.57")
q("history growth ln tau", log(tau), "0.609")
q("boost / history growth", rap / log(tau), "1.5")
from scipy.integrate import quad
q("spiral length per side", quad(lambda t: np.hypot(rap * np.tanh(rap * t) / np.cosh(rap * t), np.angle(mu) / np.cosh(rap * t)), 0, 60)[0], "3.90")
# Friedmann exponents from the JS port are verified in the browser test; here we restate the targets
bad = 0
for label, value, shown, ok, present in checks:
    flag = "ok" if ok and present else ("WRONG VALUE" if not ok else "not in content")
    if flag != "ok": bad += 1
    print(f"{flag:15s} {label:36s} computed {(str(value) if isinstance(value, list) else f'{value:.6g}'):>12}  shown {shown}")
print(f"{len(checks)} numbers, {bad} problems"); sys.exit(1 if bad else 0)
