"""Independent numerical checks for evidence.html. Requires NumPy and SciPy."""
from itertools import product
from math import acosh, atan2, cosh, exp, log, pi, sqrt, tanh

import numpy as np
from scipy.integrate import quad, solve_ivp
from scipy.optimize import brentq

C = np.array([[1, 1, 1], [1, 0, 0], [0, 1, 0]])
ROOTS = np.roots([1, -1, -1, -1])
TAU = max(ROOTS.real)
MU = next(z for z in ROOTS if z.imag > 0)
GAP = log(TAU / abs(MU))
ANGLE = atan2(MU.imag, MU.real)


def check_interference():
    advance = np.linspace(-3.9, 3.9, 205)
    phase = (0.23 - advance) * pi / 2
    theta = 0.8
    left = np.cos(phase + theta / 2)
    right = np.cos(phase - theta / 2)
    np.testing.assert_allclose(left + right, 2 * np.cos(theta / 2) * np.cos(phase))
    flip = np.sign(-np.sin(phase))
    assert np.array_equal(flip, -np.sign(-np.sin(phase - pi)))
    assert np.array_equal(flip, np.sign(-np.sin(phase - 2 * pi)))

    states = np.array([[1, 1], [1, -1]]) / sqrt(2)
    chosen_phases = np.array([0, pi / 2, pi])
    incoming = np.vstack((np.ones(3), np.exp(1j * chosen_phases))) / sqrt(2)
    probabilities = abs(states @ incoming) ** 2
    np.testing.assert_allclose(probabilities[0], [1, 0.5, 0], atol=1e-15)
    np.testing.assert_allclose(probabilities.sum(axis=0), 1)

    sigma, separation = 4, 4
    u = np.exp(-(advance + separation / 2) ** 2 / (2 * sigma**2))
    v = np.exp(-(advance - separation / 2) ** 2 / (2 * sigma**2))
    np.testing.assert_allclose(u * v, np.exp(-(advance**2 + separation**2 / 4) / sigma**2))
    np.testing.assert_allclose(np.log(u / v), -advance * separation / sigma**2, atol=1e-15)
    np.testing.assert_allclose(2 * u * v / (u**2 + v**2), 1 / np.cosh(np.log(u / v)))

    short, long = 0.8954e-10, 5.116e-8
    decay_gap = (1 / short - 1 / long) / 2
    pitch = 0.5293e10 / decay_gap
    crossing = -log(0.002232) / (decay_gap * short)
    assert abs(pitch - 0.9495) < 1e-4 and abs(crossing - 12.2) < 0.1
    print(f"Interference, temporal sign and Gaussian checks passed. Kaon pitch {pitch:.6f}, crossing {crossing:.3f} short lifetimes.")


def check_recurrences():
    collision = 5 / 27
    merged = C.astype(float)
    merged[0, 2] = collision
    np.testing.assert_allclose(np.linalg.det(merged), collision)
    assert np.linalg.matrix_rank(merged + np.eye(3) / 3) == 2
    np.testing.assert_allclose(np.poly(merged), np.polymul([1, -5 / 3], np.polymul([1, 1 / 3], [1, 1 / 3])))
    np.testing.assert_allclose(TAU * abs(MU) ** 2, 1)
    np.testing.assert_allclose(GAP, 1.5 * log(TAU))

    by_state = np.array([1, 0, 0])
    for length in range(12):
        direct_count = sum("111" not in "".join(bits) for bits in product("01", repeat=length))
        assert direct_count == by_state.sum()
        by_state = C @ by_state
    instrument = C / 2
    eigenvalues, eigenvectors = np.linalg.eigh(instrument.T @ instrument)
    np.testing.assert_allclose(eigenvalues[-1], (2 + sqrt(3)) / 4)
    complement = eigenvectors @ np.diag(np.sqrt(1 - eigenvalues)) @ eigenvectors.T
    np.testing.assert_allclose(instrument.T @ instrument + complement.T @ complement, np.eye(3), atol=1e-15)

    values = {0: 0, 1: 0, 2: 1}
    for n in range(3, 51):
        values[n] = values[n - 1] + values[n - 2] + values[n - 3]
    for n in range(-1, -51, -1):
        values[n] = values[n + 3] - values[n + 2] - values[n + 1]
    assert {n for n, v in values.items() if v == 0} == {1, 0, -3, -16}
    assert (values[2], values[1], values[0], values[-1], values[-2], values[-3]) == (1, 0, 0, 1, -1, 0)
    folded_overlap = 1 / cosh(3 * GAP)
    assert abs(folded_overlap - 0.128) < 0.001 and folded_overlap < collision
    print("Recurrence spectrum, merge, word enumeration, quantum update and finite ratio checks passed.")


def check_state_length():
    times = np.linspace(-16, 16, 901)
    offsets = np.arange(3)
    eigenvectors = ROOTS[np.newaxis, :] ** (-offsets[:, np.newaxis])
    amplitudes = np.linalg.solve(eigenvectors, [1, 0, 0])
    mode_values = np.exp(times[:, np.newaxis] * np.log(ROOTS)) * amplitudes
    vectors = mode_values @ eigenvectors.T
    np.testing.assert_allclose(vectors[np.argmin(abs(times))], [1, 0, 0], atol=1e-12)
    lengths = np.log(np.linalg.norm(vectors, axis=1))
    raw_min = times[np.argmin(lengths)]
    half_window = round(pi / ANGLE / (times[1] - times[0]))
    weights = np.ones(2 * half_window + 1) / (2 * half_window + 1)
    smooth_min = times[half_window + np.argmin(np.convolve(lengths, weights, mode="valid"))]
    assert abs(raw_min + 1.4) < 0.04 and abs(smooth_min + 0.5) < 0.04
    print(f"Three-coordinate state minimum at {raw_min:.3f}, smoothed minimum at {smooth_min:.3f}.")


def check_spinors():
    a = np.array([0.8 + 0.2j, 0.5 - 0.1j])
    d = np.diag([TAU, MU])
    b = d @ a
    lorentz_lift = d / np.sqrt(np.linalg.det(d))

    def null_matrix(psi):
        return 2 * np.outer(psi, psi.conj())

    pa, pb = null_matrix(a), null_matrix(b)
    np.testing.assert_allclose([np.linalg.det(pa), np.linalg.det(pb)], [0, 0], atol=1e-14)
    pair = np.linalg.det(pa + pb)
    np.testing.assert_allclose(pair, 4 * abs(np.linalg.det(np.column_stack((a, b)))) ** 2)
    raw_pair = np.linalg.det(null_matrix(d @ a) + null_matrix(d @ b))
    lorentz_pair = np.linalg.det(null_matrix(lorentz_lift @ a) + null_matrix(lorentz_lift @ b))
    np.testing.assert_allclose(raw_pair, TAU * pair)
    np.testing.assert_allclose(lorentz_pair, pair)
    np.testing.assert_allclose(np.linalg.det(lorentz_lift), 1)
    for roots in (ROOTS, np.roots([1, -1, -1, -1, -1])):
        moduli = abs(roots)
        assert min(abs(moduli - 1 / max(moduli))) > 0.1
    print("Null cone and pair mass checks passed for both lifts. Reciprocal modulus absent in both companions.")


def check_geometry():
    word = "1"
    substitution = {"1": "12", "2": "13", "3": "1"}
    for _ in range(11):
        word = "".join(substitution[letter] for letter in word)
    w = np.array([1, MU - 1, 1 / MU])
    np.testing.assert_allclose(w @ C, MU * w)

    counts = np.zeros(3, dtype=int)
    substituted_counts = np.zeros(3, dtype=int)
    for letter in word:
        np.testing.assert_allclose(w @ substituted_counts, MU * (w @ counts), atol=1e-12)
        counts[int(letter) - 1] += 1
        for new_letter in substitution[letter]:
            substituted_counts[int(new_letter) - 1] += 1
    dimension = brentq(lambda d: 2 * abs(MU)**(3 * d) + abs(MU)**(4 * d) - 1, 1, 2)
    pitch = ANGLE / GAP
    arc_length = quad(lambda b: sqrt(tanh(b)**2 + pitch**2) / cosh(b), 0, 60)[0]
    np.testing.assert_allclose([dimension, arc_length], [1.093364, 3.89964], atol=1e-5)
    frequency = 3 * pitch
    period = 2 * pi / frequency
    fade = exp(-3 * period)
    assert abs(frequency - 7.14) < 0.01 and abs(fade - 0.0714) < 0.0001
    visibility_width = 2 * acosh(25) / GAP
    assert abs(visibility_width - 8.56) < 0.01
    print(f"Prefix contraction, boundary exponent {dimension:.6f}, spiral length {arc_length:.6f} R and ripple estimates checked.")


def check_bounces():
    beta = np.linspace(-8, 8, 501)
    vol = np.cosh(beta)
    t_normalized = np.sinh(beta)
    density = vol**-2
    np.testing.assert_allclose(density, 1 / (1 + t_normalized**2), atol=1e-15)
    # H t_B for t_B^-2 = 24 pi G rho_c and V/V_B = sqrt(1 + (t/t_B)^2).
    hubble = t_normalized / (3 * (1 + t_normalized**2))
    np.testing.assert_allclose(9 * hubble**2, density * (1 - density), atol=1e-15)
    np.testing.assert_allclose(np.tanh(beta)**2 + density, 1)
    phase = pi - 2 * np.arctan(t_normalized)
    np.testing.assert_allclose(np.sin(phase / 2), 1 / vol, atol=1e-15)

    t = np.linspace(0, 2 * pi, 501)
    amin, amax = 0.3, 4.1
    a = amin + (amax - amin) * (1 - np.cos(t)) / 2
    speed = (amax - amin) * np.sin(t) / 2
    np.testing.assert_allclose(speed**2, (a - amin) * (amax - a), atol=1e-14)
    near_zero = np.array([-1e-6, 1e-6])
    absolute_sine_derivative = np.sign(np.sin(near_zero)) * np.cos(near_zero)
    np.testing.assert_allclose(absolute_sine_derivative, [-1, 1])

    balance = np.array([-1e-7, 1e-7])
    components = np.vstack((np.exp(balance), np.ones(2)))
    z = components[0] - components[1]
    derivative = 1j * (2 * components[0] - components[1])
    assert np.array_equal(np.sign((derivative / z).imag), [-1, 1])
    print("Proper-time bounce, normalized clock rates, cycle and cancellation limits checked.")


def solve_expansion(det, fraction, clock):
    """Integrate in log time using adaptive DOP853 independently of the browser."""
    radius = sqrt(det / TAU)
    rapidity = log(TAU / radius)
    log_growth = log(TAU * radius)
    momentum = sqrt(2 * (1 - fraction))

    def observables(log_a, phi):
        steps = sqrt(4.5) * phi / rapidity if clock == "A" else 3 * log_a / rapidity
        density = (1 - fraction) * exp(-6 * log_a) + fraction * exp(log_growth * steps - 4 * log_a)
        if not 0 < density < 1:
            raise ValueError(f"{clock}: density out of domain at {log_a=}, {phi=}")
        return sqrt(density * (1 - density)), exp(log_growth * steps - log_a)

    def rate(s, state):
        log_a, phi = state
        hubble, _ = observables(log_a, phi)
        return [exp(s) * hubble, momentum * exp(s - 3 * log_a)]

    start, end = log(1e-6), log(1e9)
    solution = solve_ivp(rate, (start, end), [log(1.01), 0], method="DOP853",
                         rtol=1e-11, atol=1e-13, max_step=0.15, dense_output=True)
    if not solution.success:
        raise RuntimeError(solution.message)
    state = solution.sol(end)
    hubble, mass = observables(*state)
    _, earlier_mass = observables(*solution.sol(end - log(10)))
    return np.exp(end) * hubble, mass, log(mass / earlier_mass) / log(10)


def check_matter():
    for det in (0.80, 1.00, 1.25):
        radius = sqrt(det / TAU)
        q = 4 - 3 * log(TAU * radius) / log(TAU / radius)
        np.testing.assert_allclose((TAU * radius) / (TAU / radius)**(1 / 3), det**(2 / 3))
        for fraction in (1e-5, 1e-3, 1e-1):
            exponent_a, _, mass_slope_a = solve_expansion(det, fraction, "A")
            exponent_b, mass_b, _ = solve_expansion(det, fraction, "B")
            if fraction == 1e-3 and det == 1:
                print(f"Independent expanding-branch solution, d ln a/d ln t: A = {exponent_a:.6f}, B = {exponent_b:.6f}.")
            assert abs(exponent_a - 0.5) < 0.006
            assert abs(exponent_b - 2 / q) < 0.006
            assert abs(mass_slope_a + 0.5) < 0.025
            if det == 1:
                np.testing.assert_allclose(mass_b, 1, atol=1e-12)


if __name__ == "__main__":
    check_interference()
    check_recurrences()
    check_state_length()
    check_spinors()
    check_geometry()
    check_bounces()
    check_matter()
