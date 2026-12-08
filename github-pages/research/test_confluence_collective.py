"""Recover the spinor readout of the echo network and test collective states.

Run with Python 3, NumPy and SciPy. Keep test_confluence_feedback.py next to
this script. The additional model uses a passive
input coupler and a receiver that accumulates time-resolved modal correlations.
The drive specifies five real pulse amplitudes. Negative amplitudes represent
a phase shift of pi. We compare ordinary correlations with a receiver that
weights each contribution by the escaped pulse's intensity. Control rank is a
property of the prepared records at fixed input energy and record trace.
"""

import argparse
import json
from pathlib import Path

import numpy as np
from scipy.linalg import null_space, solve_discrete_lyapunov, toeplitz
from scipy.optimize import root

from test_confluence_feedback import (
    PROBE_START, evolve_switch, probe, reflectivity, splitter_matrix,
)

DRIVE_TICKS = 5
RECORD_TICKS = 8
DISPLAY_TICKS = 25
COUPLING = 0.35
SPLITTER = splitter_matrix(0.5)


def lag_vectors(samples):
    """Present and two past samples, using a quiet line before launch."""
    return np.lib.stride_tricks.sliding_window_view(np.pad(samples, (2, 0)), 3)[:, ::-1]


def modal_filter(spectrum):
    # At tick n each past sample carries the modal amplitude at n times an
    # inverse power of its root. Invert that short, causal filter.
    powers = -np.arange(len(spectrum))[:, np.newaxis]
    return np.linalg.inv(spectrum[np.newaxis, :] ** powers)[:2]


def echo_readings(samples, modal, step):
    ratio = modal[:DISPLAY_TICKS, 1] / modal[:DISPLAY_TICKS, 0]
    phase = np.degrees(np.angle(ratio)) % 360
    phase = np.where(np.isclose(phase, 360, atol=1e-9, rtol=0), 0, phase)
    return {
        "intensity": (samples[:DISPLAY_TICKS] ** 2).tolist(),
        "modeIntensities": (abs(modal[:DISPLAY_TICKS]) ** 2).tolist(),
        "phase": phase.tolist(),
        "balance": (-np.log(abs(ratio))).tolist(),
        "turn": float(np.degrees(np.angle(step))),
        "balanceStep": float(-np.log(abs(step))),
    }


def fit_readout():
    switch = evolve_switch((1, 1))

    def reflect(time):
        return float(reflectivity(switch(time)[0]))

    assert abs(reflect(PROBE_START + 1.5) - 1) < 1e-12
    pulse, budget = probe(reflect)
    assert budget < 1e-12
    # The unused outgoing port receives this fraction of the main pulse.
    samples = SPLITTER[3, 0] * pulse
    lags = lag_vectors(samples)

    # Infer the three return weights without using the known cubic or any
    # data from the test interval. The first three terms are already enough
    # to distinguish previously launched packets if the initial line is quiet.
    taps = np.linalg.lstsq(lags[2:11], samples[3:12], rcond=None)[0]
    np.testing.assert_allclose(taps, [1 / 2, 1 / 4, 1 / 8], atol=1e-12)
    np.testing.assert_allclose(lags[11:30] @ taps, samples[12:31], atol=1e-12)
    roots = np.roots(np.r_[1.0, -taps])
    growing = max(roots.real)
    turning = next(value for value in roots if value.imag > 0)
    spectrum = np.array([growing, turning, turning.conjugate()])

    # The unused row is the conjugate of the second row on real traces.
    readout = modal_filter(spectrum)
    modal = lags @ readout.T
    later = modal[12:23]
    ratio = later[:, 1] / later[:, 0]
    steps = ratio[1:] / ratio[:-1]
    np.testing.assert_allclose(steps, turning / growing, rtol=2e-6)
    angle = np.degrees(np.mean(np.angle(steps)))
    boost = -np.mean(np.log(abs(steps)))
    print(f"Held-out modal readings: {angle:.6f} degrees and {boost:.8f} log-balance per tick")
    print(f"Raw return multipliers: {growing:.9f}, {turning:.9f}, conjugate")

    off, _ = probe(lambda _: 0.0)
    off *= SPLITTER[3, 0]
    pairs = np.lib.stride_tricks.sliding_window_view(np.pad(off, (1, 0)), 2)[:, ::-1]
    off_taps = np.linalg.lstsq(pairs[1:11], off[2:12], rcond=None)[0]
    off_spectrum = np.sort(np.roots(np.r_[1, -off_taps]))[::-1]
    assert np.all(np.isreal(off_spectrum))
    np.testing.assert_allclose(pairs[11:30] @ off_taps, off[12:31], atol=1e-12)
    off_modes = pairs @ modal_filter(off_spectrum).T
    ratio_off = off_modes[12:23, 1] / off_modes[12:23, 0]
    np.testing.assert_allclose(ratio_off[1:] / ratio_off[:-1], off_spectrum[1] / off_spectrum[0], rtol=2e-6)
    print("With the third reflector off, the two return multipliers are real.")
    echo = {
        "on": echo_readings(samples, modal, turning / growing),
        "off": echo_readings(off, off_modes, off_spectrum[1] / off_spectrum[0]),
        "heldOut": [12, 22],
    }
    equal_start = spectrum[:2] ** np.arange(DISPLAY_TICKS)[:, np.newaxis]
    return taps, readout, modal, equal_start, echo


def check_causal_record(modal, weights=None):
    matrices = 2 * np.einsum("ni,nj->nij", modal[:8], modal[:8].conj())
    if weights is not None:
        matrices *= weights[:8, None, None]
    record = np.concatenate((np.zeros((1, 2, 2)), np.cumsum(matrices, axis=0)))
    one_tick = record[1:] - record[:-1]
    two_ticks = record[2:] - record[:-2]
    assert np.all(np.trace(one_tick, axis1=1, axis2=2).real > 0)
    np.testing.assert_allclose(np.linalg.det(one_tick), 0, atol=1e-15)
    assert np.all(np.linalg.det(two_ticks).real > 0)

    if weights is None:
        # Discarding one ray whenever another arrives gives the earlier comparison.
        rolling = matrices[:-1] + matrices[1:]
        assert np.all(np.linalg.det(rolling[1:] - rolling[:-1]).real < 0)
        print("Cumulative record: one-tick increments are future-null and two-tick increments are future-timelike.")
        print("The rolling two-ray record still has spacelike increments.")


def sphere_records(modal):
    matrices = 2 * np.einsum("ni,nj->nij", modal[:13], modal[:13].conj())
    rays = np.array([coordinates(matrix) for matrix in matrices])
    points = rays[:, 1:] / rays[:, :1]
    np.testing.assert_allclose(np.linalg.norm(points, axis=1), 1)
    volumes = [abs(np.linalg.det(points[n + 1:n + 4] - points[n])) / 6
               for n in range(len(points) - 3)]
    return {
        "rays": rays.tolist(),
        "cumulative": np.cumsum(rays, axis=0).tolist(),
        "rolling": [None, *(rays[:-1] + rays[1:]).tolist()],
        "volumes": volumes,
    }


def drive_echoes(source, ticks):
    """Use the original matched delays with a lossless source coupler.

    During the five drive ticks, one port supplies new pulses. Its partner
    receives the reflected source component and the tapped return. The
    coupler opens after the drive to restore the original recurrence.
    """
    branch = SPLITTER[:, 0]
    samples = np.zeros(ticks)
    escaped = 0.0
    injected = 0.0
    budget_error = 0.0

    for tick in range(ticks):
        arrivals = np.zeros(4)
        for channel, lag in enumerate((1, 2, 3)):
            if tick >= lag:
                arrivals[channel] = branch[channel] * samples[tick - lag]
        returned, *leakage = SPLITTER.T @ arrivals
        driven = tick < len(source)
        coupling = COUPLING if driven else 0.0
        incoming = source[tick] if driven else 0.0
        through = np.sqrt(1 - coupling**2)
        forward = through * returned + coupling * incoming
        partner = -coupling * returned + through * incoming
        samples[tick] = forward

        escaped += np.dot(leakage, leakage) + partner**2 + (branch[3] * forward)**2
        injected += incoming**2
        in_flight = 0.0
        for channel, lag in enumerate((1, 2, 3)):
            recent = samples[max(0, tick - lag + 1):tick + 1]
            in_flight += branch[channel]**2 * np.dot(recent, recent)
        budget_error = max(budget_error, abs(injected - escaped - in_flight))

    assert budget_error < 1e-12
    return lag_vectors(branch[3] * samples), budget_error


def coordinates(matrix):
    """Read the four real coordinates of a Hermitian record matrix."""
    return np.array([
        np.trace(matrix).real / 2,
        matrix[1, 0].real,
        matrix[1, 0].imag,
        (matrix[0, 0] - matrix[1, 1]).real / 2,
    ])


def accumulate_lags(samples, perturbations, tail, intensity_weighted):
    """Sum the lag correlations and their variations through a free tail."""
    if intensity_weighted:
        signal = samples[:, :1]
        signals = perturbations[:, :, :1]
        vectors = signal * samples
        variations = signals * samples + signal * perturbations
    else:
        vectors = samples
        variations = perturbations
    gram = vectors.T @ vectors
    gradients = variations.transpose(0, 2, 1) @ vectors + vectors.T @ variations

    if tail is not None:
        # Include all ticks following the supplied window, via the discrete
        # Lyapunov sum. For the intensity-weighted receiver, use the tensor
        # square of the state since (y_n * lag_vector) is quadratic.
        last = tail @ samples[-1]
        diffs = perturbations[:, -1] @ tail.T
        if intensity_weighted:
            state = np.kron(last, last)
            variations = np.array([np.kron(diff, last) + np.kron(last, diff) for diff in diffs])
            transition = np.kron(tail, tail)
        else:
            state, variations, transition = last, diffs, tail
        gram += solve_discrete_lyapunov(transition, np.outer(state, state))[:3, :3]
        for derivative, diff in zip(gradients, variations):
            rhs = np.outer(diff, state) + np.outer(state, diff)
            derivative += solve_discrete_lyapunov(transition, rhs)[:3, :3]
        if not intensity_weighted:
            # A time shift in the full sum leaves each diagonal unchanged.
            np.testing.assert_allclose(gram, toeplitz(gram[0]), atol=1e-12)
    return gram, gradients


def record_map(pulses, trials, readout, tail=None, intensity_weighted=False):
    """Return source intensity, record strength, normalized direction and the Jacobian."""
    samples = trials @ pulses
    gram, gradients = accumulate_lags(samples, trials.transpose(2, 0, 1), tail, intensity_weighted)
    value = coordinates(2 * readout @ gram @ readout.conj().T)
    jac = np.column_stack([coordinates(2 * readout @ derivative @ readout.conj().T)
                           for derivative in gradients])
    relative = value[1:] / value[0]
    shape_jac = (jac[1:] - np.outer(relative, jac[0])) / value[0]
    return np.r_[pulses @ pulses, value[0], relative], np.vstack([2 * pulses, jac[0], shape_jac])


def strengths_fixed(jac):
    changes = jac[2:] @ null_space(jac[:2])
    return np.linalg.svd(changes, compute_uv=False)


def replay_moves(baseline, window, readout, displacement, tail=None, intensity_weighted=False):
    def shape(pulses):
        return record_map(pulses, window, readout, tail, intensity_weighted)

    start, _ = shape(baseline)
    residual = 0.0
    moves = {"reference": preparation(baseline, start)}
    for index, direction in enumerate(np.vstack([np.eye(3), -np.eye(3)])):
        target = start + np.r_[0, 0, displacement * direction]
        drive = root(
            lambda pulses: shape(pulses)[0] - target,
            baseline,
            jac=lambda pulses: shape(pulses)[1],
            tol=1e-10,
        )
        np.testing.assert_allclose(drive.fun, 0, atol=1e-11)
        if np.all(baseline > 0):
            assert np.all(drive.x > 0)

        # Run the recovered input through the actual couplers and delays again.
        # When integrating over the full weighted tail, an explicit 96 ticks
        # give an independent check of the Lyapunov sum.
        ticks = len(window) if tail is None else 96
        observed, budget = drive_echoes(drive.x, ticks)
        residual = max(residual, budget)
        measured, _ = record_map(np.array([1]), observed[..., np.newaxis], readout,
                                 intensity_weighted=intensity_weighted)
        measured[0] = drive.x @ drive.x
        np.testing.assert_allclose(measured, target, atol=1e-11)
        key = ("plus" if index < 3 else "minus") + str(index % 3 + 1)
        moves[key] = preparation(drive.x, measured)
    return moves, residual


def preparation(pulses, reading):
    return {"pulses": pulses.tolist(), "energy": float(reading[0]),
            "strength": float(reading[1]), "coordinates": reading[2:].tolist()}


def controls(taps, readout):
    baseline = np.array([1, 2, 1, 1, 2], dtype=float)
    baseline /= np.linalg.norm(baseline)
    trajectories, budgets = zip(*(drive_echoes(v, 96) for v in np.eye(DRIVE_TICKS)))
    trials = np.stack(trajectories, axis=2)
    residual = max(budgets)

    print("Window                   Singular values at fixed input and record strength")
    sensitivities = {}
    cases = [
        ("First 8 ticks", trials[:RECORD_TICKS], None),
        ("First 16 ticks", trials[:16], None),
        ("First 44 ticks", trials[:44], None),
        ("After the drive", trials[DRIVE_TICKS:], None),
    ]
    companion = np.vstack([taps, [1, 0, 0], [0, 1, 0]])
    cases.append(("All ticks, exact tail", trials[:DRIVE_TICKS], companion))
    for label, window, tail in cases:
        _, jac = record_map(baseline, window, readout, tail)
        singular = strengths_fixed(jac)
        sensitivities[label] = singular.tolist()
        print(f"{label:25} " + "   ".join(f"{value:.8e}" for value in singular))
        if label in ("After the drive", "All ticks, exact tail"):
            assert singular[1] > 1e-4 and singular[2] < 1e-10
        elif label == "First 8 ticks":
            assert singular[2] > 1e-3

    window = trials[:RECORD_TICKS]
    early_moves, error = replay_moves(baseline, window, readout, 1e-4)
    residual = max(residual, error)
    print("First 8 ticks: replayed six signed coordinate moves of 0.0001 using positive pulses.")

    # The receiver can also weight each contribution by the local sample
    # intensity. This changes only the readout and needs no stop time.
    phase_shaped = np.array([0.45, 0.7, -0.35, 0.6, -0.4])
    phase_shaped /= np.linalg.norm(phase_shaped)
    driven = trials[:DRIVE_TICKS]
    value, jac = record_map(phase_shaped, driven, readout, companion, intensity_weighted=True)
    singular = strengths_fixed(jac)
    assert singular[2] > 1e-2
    explicit, _ = record_map(phase_shaped, trials, readout, intensity_weighted=True)
    np.testing.assert_allclose(explicit, value, atol=1e-12)
    rescaled, _ = record_map(2 * phase_shaped, driven, readout, companion, intensity_weighted=True)
    np.testing.assert_allclose(rescaled[2:], value[2:], atol=1e-12)
    np.testing.assert_allclose(rescaled[1], 16 * value[1])
    print("Full intensity-weighted record " + "   ".join(f"{value:.8e}" for value in singular))
    weighted_moves, error = replay_moves(phase_shaped, driven, readout, 1e-3,
                                         tail=companion, intensity_weighted=True)
    residual = max(residual, error)
    ordinary, ordinary_jac = record_map(phase_shaped, driven, readout, companion)
    ordinary_singular = strengths_fixed(ordinary_jac)
    assert ordinary_singular[1] > 1e-4 and ordinary_singular[2] < 1e-10
    driven_lags = driven @ phase_shaped
    next_lags = driven_lags[-1]
    for _ in range(3):
        next_lags = companion @ next_lags
        driven_lags = np.vstack([driven_lags, next_lags])
    check_causal_record(driven_lags @ readout.T, weights=driven_lags[:, 0]**2)
    print("Full weighted record: replayed six signed coordinate moves of 0.001 with controlled source phases.")
    print("The weighted record also gives future-null one-tick and future-timelike two-tick increments.")

    # In The Primordial Line, the shared spatial carrier advances by half a
    # wavelength between flips. At a fixed observer, sampling either mode at
    # the flips gives (-1)^n times a constant, even with a phase offset.
    openings = np.arange(DRIVE_TICKS)
    alternate = (-1.0)**openings / np.sqrt(DRIVE_TICKS)
    reference, _ = record_map(alternate, driven, readout, companion, intensity_weighted=True)
    phase_controls = {}
    for key, phase in [("ahead", 0.15), ("behind", 1.85)]:
        source = np.cos(np.pi * openings + phase)
        source /= np.linalg.norm(source)
        sampled, _ = record_map(source, driven, readout, companion, intensity_weighted=True)
        np.testing.assert_allclose(sampled, reference, atol=1e-12)
        phase_controls[key] = preparation(source, sampled)
    print("Shared-carrier waves sampled at the flips give one fixed record shape at fixed drive energy.")
    print(f"Largest passive flux-budget residual: {residual:.2e}")
    return {
        "budgetError": residual,
        "receivers": {
            "early": {"rank": 3, "singular": sensitivities["First 8 ticks"], "preparations": early_moves},
            "ordinary": {"rank": 2, "singular": ordinary_singular.tolist(),
                         "preparations": {"reference": preparation(phase_shaped, ordinary)}},
            "weighted": {"rank": 3, "singular": singular.tolist(), "preparations": weighted_moves},
            "shared": {"rank": 0, "singular": [0, 0, 0], "preparations": phase_controls},
        },
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, help="Export data for the offline explorer.")
    args = parser.parse_args()
    fitted_taps, filter_matrix, impulse_modes, equal_start_modes, echo_data = fit_readout()
    check_causal_record(impulse_modes)
    records = {"probe": sphere_records(impulse_modes), "equal": sphere_records(equal_start_modes)}
    np.testing.assert_allclose(records["equal"]["volumes"][:3],
                               [0.06482409769, 0.003346417968, 0.0001003140817], rtol=1e-8)
    preparations = controls(fitted_taps, filter_matrix)
    if args.data:
        data = {"echo": echo_data, "records": records, **preparations}
        args.data.write_text("/* Generated by test_confluence_collective.py. */\nconst COLLECTIVE_DATA = "
                             + json.dumps(data, allow_nan=False, separators=(",", ":")) + ";\n")
