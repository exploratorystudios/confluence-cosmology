"""Test a persistent third wave return on an open line.

Run with Python 3, NumPy and SciPy. The optional --plot path uses Matplotlib.

Time is in intervals between temporal flips. The three echo routes are
counterpropagating wave channels along one coordinate. They reach reflectors
at distances v/2, v and 3v/2 from the junction, where v is the pulse speed.
Only the last reflector responds to the two incident background modes.

At the reflector, the backgrounds have smooth Gaussian envelopes. A local
degree of freedom m obeys dm/dt = m - m**3 + coupling * |mass * energy|**2.
For zero drive its two stable states are m = -1 and +1. They transmit and
reflect a weak probe, respectively. The drive envelopes are prescribed.
The probe itself uses passive scattering, with an explicit escape budget.

Three balanced splitters split the probe, and the matched reverse network
recombines the echoes. This script sends pulses through the actual delays
and reflectors before comparing the observed sequence with Fibonacci and
tribonacci. Reflector sites, splitter ratios and the bistable interaction are
inputs to the trial.
"""

import argparse
import json
from collections import defaultdict
from pathlib import Path

import numpy as np
from scipy.integrate import solve_ivp
from scipy.optimize import brentq


PROBE_START = 12
STEPS = 100
PULSE_WIDTH = 2
COUPLING = 0.9
STATIC_THRESHOLD = 2 / (3 * np.sqrt(3))


def overlap(time, strengths):
    """Product of the two intensities at the switch, with coincident peaks."""
    mass, energy = strengths
    return (abs(mass) * abs(energy)) ** 2 * np.exp(-2 * (time / PULSE_WIDTH) ** 2)


def evolve_switch(strengths, coupling=COUPLING, max_step=0.2):
    def rate(time, state):
        m = state[0]
        return [m - m**3 + coupling * overlap(time, strengths)]

    solution = solve_ivp(
        rate,
        (-12, PROBE_START + STEPS),
        [-1.0],
        dense_output=True,
        rtol=1e-10,
        atol=1e-12,
        max_step=max_step,
    )
    if not solution.success:
        raise RuntimeError(solution.message)
    return solution.sol


def reflectivity(state):
    # Complete this amplitude with a transmitted amplitude from the same
    # rotation. Squared reflected and transmitted amplitudes sum to one.
    return np.sin(np.pi * (np.clip(state, -1, 1) + 1) / 4)


def splitter_matrix(continue_fraction):
    """Three identical splitters, with the unsent fraction continuing onward."""
    stop = np.sqrt(1 - continue_fraction)
    onward = np.sqrt(continue_fraction)
    block = np.array([[stop, -onward], [onward, stop]])
    transfer = np.eye(4)
    for port in range(3):
        transfer[port:port + 2] = block @ transfer[port:port + 2]
    return transfer


def probe(reflection, delays=(1, 2, 3), continue_fraction=0.5):
    """Send one pulse, with ballistic one-way travel in half-tick steps."""
    split = splitter_matrix(continue_fraction)
    np.testing.assert_allclose(split.T @ split, np.eye(4), atol=1e-14)
    to_reflectors, to_junction = defaultdict(list), defaultdict(list)
    samples = []
    escaped = 0.0
    max_budget_error = 0.0

    for half_tick in range(2 * STEPS + 1):
        time = PROBE_START + half_tick / 2
        for port, amplitude in to_reflectors.pop(half_tick, []):
            r = reflection(time) if port == 2 else 1.0
            escaped += (1 - r**2) * amplitude**2
            to_junction[half_tick + delays[port]].append((port, r * amplitude))

        if half_tick % 2 == 0:
            arrivals = np.zeros(4)
            for port, amplitude in to_junction.pop(half_tick, []):
                arrivals[port] += amplitude
            common, *leakage = split.T @ arrivals
            escaped += np.dot(leakage, leakage)
            if half_tick == 0:
                common = 1.0  # The only injected probe pulse.
            samples.append(common)

            outgoing = common * split[:, 0]
            for port, amplitude in enumerate(outgoing[:3]):
                to_reflectors[half_tick + delays[port]].append((port, amplitude))
            escaped += outgoing[3] ** 2

        in_flight = sum(
            amplitude**2
            for queue in (to_reflectors, to_junction)
            for pulses in queue.values()
            for _, amplitude in pulses
        )
        max_budget_error = max(max_budget_error, abs(1 - escaped - in_flight))

    return np.array(samples), max_budget_error


def expected_counts(number_of_delays):
    counts = [1]
    for _ in range(STEPS):
        counts.append(sum(counts[-number_of_delays:]))
    return np.array(counts, dtype=float)


def run_experiment():
    backgrounds = {
        "One mode": (np.sqrt(2), 0),
        "Two modes, 90/10 shares": (np.sqrt(1.8), np.sqrt(0.2)),
        "Two modes, balanced": (1, 1),
    }
    controls = {}
    for name, strengths in backgrounds.items():
        np.testing.assert_allclose(np.vdot(strengths, strengths), 2)
        state = evolve_switch(strengths)
        controls[name] = (strengths, state, lambda t, state=state: float(reflectivity(state(t)[0])))

    controls["Instantaneous overlap"] = (
        (1, 1), None, lambda t: float(overlap(t, (1, 1))),
    )
    ticks = np.arange(STEPS + 1)
    results = {}
    print("Background or control        Reflector at first probe   First eight scaled readings")
    for name, (_, _, reflect) in controls.items():
        raw, budget_error = probe(reflect)
        scaled = np.exp2(ticks) * raw
        expected = expected_counts(3 if name == "Two modes, balanced" else 2)
        np.testing.assert_allclose(scaled, expected, rtol=5e-9, atol=1e-12)
        assert budget_error < 1e-12
        first = ", ".join(str(round(value)) for value in scaled[:8])
        print(f"{name:<28} {reflect(PROBE_START + 1.5):>12.6f}              {first}")
        results[name] = (raw, scaled, budget_error)

    pair = "Two modes, balanced"
    raw, _, _ = results[pair]
    gain = (raw[-1] / raw[-2]) ** 2
    tau = max(np.roots([1, -1, -1, -1]).real)
    np.testing.assert_allclose(gain, (tau / 2)**2, rtol=1e-10)
    print(f"Overlap when probe launched: {overlap(PROBE_START, (1, 1)):.3g}")
    history = np.column_stack([raw[2:19], raw[1:18], raw[:17]])
    taps = np.linalg.lstsq(history, raw[3:20], rcond=None)[0]
    np.testing.assert_allclose(taps, np.exp2(-np.arange(1.0, 4.0)), atol=1e-12)
    roots = np.roots(np.r_[1.0, -taps])
    turn = np.degrees(np.angle(next(root for root in roots if root.imag > 0)))
    print(f"Turn inferred from pulse readings: {turn:.4f} degrees per tick")
    print(f"Late probe intensity ratio per tick: {gain:.6f}")
    print(f"Probe intensity at tick {STEPS}, relative to the injected pulse: {raw[-1]**2:.3g}")

    # The third path can stay open even when offsets in the hardware spoil
    # the exact recurrence. This separates writing the memory from timing it.
    reflect = controls[pair][2]
    shifted, shifted_error = probe(reflect, delays=(1, 2, 4))
    shifted_scaled = shifted * np.exp2(ticks)
    first_difference = np.flatnonzero(~np.isclose(shifted_scaled, results[pair][1]))[0]
    assert first_difference == 3 and shifted_error < 1e-12
    print(f"Moving the third reflector from 3 to 4 ticks changes the readings first at tick {first_difference}.")

    # A pi phase shift at the last reflector preserves the return energy
    # and timing while reversing its contribution at recombination.
    reversed_phase, reversed_error = probe(lambda t: -reflect(t))
    reversed_scaled = reversed_phase * np.exp2(ticks)
    np.testing.assert_allclose(reversed_scaled, 1 + ticks // 2, rtol=5e-9, atol=1e-12)
    assert reversed_error < 1e-12
    first = ", ".join(str(round(value)) for value in reversed_scaled[:8])
    print(f"Reversing just the third echo phase gives: {first}")
    largest_error = max(shifted_error, reversed_error, *(result[2] for result in results.values()))
    print(f"Largest wave-energy budget error: {largest_error:.2e}")

    # The static criterion is necessary for a switch starting in the lower
    # well. Finite pulses must also stay strong for long enough.
    threshold = brentq(
        lambda strength: evolve_switch((1, 1), coupling=strength)(PROBE_START)[0],
        STATIC_THRESHOLD,
        COUPLING,
        xtol=1e-7,
    )
    refined = brentq(
        lambda strength: evolve_switch((1, 1), coupling=strength, max_step=0.1)(PROBE_START)[0],
        STATIC_THRESHOLD,
        COUPLING,
        xtol=1e-7,
    )
    assert threshold > STATIC_THRESHOLD and abs(refined - threshold) < 1e-6
    print(f"Balanced Gaussian pulse switch threshold: {refined:.6f} (static threshold {STATIC_THRESHOLD:.6f})")

    # At fixed total squared amplitude 2, changing the shares rescales the
    # drive by 4s(1-s). Check the threshold against independently integrated
    # unequal pulses on either side of the predicted share boundary.
    share_limit = (1 + np.sqrt(1 - refined / COUPLING)) / 2
    for offset in (-0.01, 0.01):
        share = share_limit + offset
        strengths = (np.sqrt(2 * share), np.sqrt(2 * (1 - share)))
        state = evolve_switch(strengths)(PROBE_START)[0]
        assert (state > 0) == (offset < 0)
    print(f"At fixed combined strength, predicted switching shares: {1 - share_limit:.3f} to {share_limit:.3f}")
    return ticks, controls, results


def save_browser_data(path, ticks, controls, results):
    """Export the same pulse experiment for the offline teaching explorer."""
    times = np.linspace(-6, PROBE_START + 3, 421)
    paired = "Two modes, balanced"
    cases = [
        ("balanced", "Two balanced modes", paired),
        ("single", "One mode", "One mode"),
        ("unequal", "Two modes, 90/10 shares", "Two modes, 90/10 shares"),
        ("instant", "Instantaneous overlap only", "Instantaneous overlap"),
        ("reverse", "Third return with opposite phase", paired),
        ("late", "Third return one tick late", paired),
    ]
    experiment = {"probeStart": PROBE_START, "times": times.tolist(), "ticks": ticks.tolist(), "cases": {}}
    for key, label, name in cases:
        strengths, _, reflection = controls[name]
        raw, scaled, error = results[name]
        if key in ("reverse", "late"):
            raw, error = (
                probe(lambda t: -reflection(t)) if key == "reverse"
                else probe(reflection, delays=(1, 2, 4))
            )
            scaled = raw * np.exp2(ticks)
        experiment["cases"][key] = {
            "name": label,
            "overlap": overlap(times, strengths).tolist(),
            "reflection": [reflection(t) for t in times],
            "raw": raw.tolist(),
            "scaled": scaled.tolist(),
            "budgetError": error,
        }
    path.write_text(
        "/* Generated by test_confluence_feedback.py. */\n"
        + "const ECHO_DATA = " + json.dumps(experiment, separators=(",", ":")) + ";\n"
    )


def save_figure(path, ticks, controls, results):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt

    colors = {"Two modes, balanced": "#923e70", "One mode": "#226a99"}
    paired = "Two modes, balanced"
    plt.rcParams.update({
        "font.size": 10,
        "axes.spines.top": False,
        "axes.spines.right": False,
        "axes.labelcolor": "#24364a",
        "text.color": "#24364a",
        "xtick.color": "#42586d",
        "ytick.color": "#42586d",
    })
    fig, axes = plt.subplot_mosaic(
        [["switch", "switch"], ["scaled", "energy"]],
        figsize=(10.4, 6.6),
        layout="constrained",
    )
    fig.suptitle("The modeled wave collision leaves a third echo", x=.045, ha="left", weight="bold", fontsize=16)

    t = np.linspace(-6, 17, 700)
    ax = axes["switch"]
    ax.fill_between(t, overlap(t, (1, 1)), color="#aab9c7", alpha=.45)
    for name, color in colors.items():
        state = controls[name][1](t)[0]
        ax.plot(t, reflectivity(state), color=color, lw=2)
    ax.plot(t, overlap(t, (1, 1)), color="#6d7e90", lw=1, linestyle="--")
    ax.annotate("Overlap and\ninstantaneous control", xy=(-1, .59), xytext=(-5.4, .83),
                arrowprops={"arrowstyle": "-", "color": "#6d7e90"}, fontsize=9)
    ax.text(4, .87, "Third reflector stays on · two balanced modes", fontsize=9, color=colors[paired])
    ax.text(4, .065, "Third reflector stays off · one mode", fontsize=9, color=colors["One mode"])
    ax.axvline(PROBE_START, color="#2c425a", ls=":", lw=1)
    ax.text(PROBE_START + .25, .36, "Probe sent after\noverlap fades", fontsize=9)
    ax.set(xlabel="Time in flip intervals", ylabel="Reflectivity (amplitude)\nand relative overlap",
           ylim=(-.035, 1.065), xlim=(-6, 17))

    ax = axes["scaled"]
    for name, color in colors.items():
        ax.semilogy(ticks[:19], results[name][1][:19], "o-", ms=3, color=color, label=name)
    ax.set(title="The sequence in scaled readings", xlabel="Flip reading", ylabel="Probe amplitude × 2ⁿ", xlim=(0, 18))
    ax.grid(axis="y", alpha=.2)
    ax.legend(loc="upper left", frameon=False, fontsize=9)
    ax.text(0.98, .05, "Balanced: tribonacci\nOne mode: Fibonacci", transform=ax.transAxes,
            fontsize=9, ha="right", color="#42586d")

    ax = axes["energy"]
    for name, color in colors.items():
        ax.semilogy(ticks, results[name][0]**2, color=color, lw=2, label=name)
    ax.set(title="The physical probe fades", xlabel="Flip reading", ylabel="Fraction of injected intensity", xlim=(0, 100))
    ax.grid(axis="y", alpha=.2)
    fig.savefig(path, dpi=185, facecolor="white")
    plt.close(fig)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--plot", type=Path, help="Save a summary figure here (requires Matplotlib).")
    parser.add_argument("--data", type=Path, help="Export browser data as a classic JS script.")
    args = parser.parse_args()
    experiment = run_experiment()
    if args.plot:
        save_figure(args.plot, *experiment)
    if args.data:
        save_browser_data(args.data, *experiment)
