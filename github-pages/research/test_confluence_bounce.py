"""Test a two-wave phase model of the Confluence bounce. Requires NumPy and SciPy."""
import numpy as np
from scipy.integrate import solve_ivp


def phase_solution(detuning, times):
    """Evolve the relative phase, with opposition placed at time zero."""
    def phase_rate(_, phase):
        return np.cos(phase) - detuning

    return solve_ivp(
        phase_rate, (0, times[-1]), [np.pi], t_eval=times,
        rtol=1e-11, atol=1e-12,
    ).y[0]


def check_bounce():
    # Time is measured in units of t_B. Volume is measured in units of V_B.
    times = np.linspace(0, 30, 1501)
    phase = phase_solution(1.0, times)
    volume = 1 / np.sin(phase / 2)
    density = 1 / volume**2  # In units of rho_c.
    # H t_B = (1/3) d ln(V/V_B) / d(t/t_B).
    hubble = -0.5 * (np.cos(phase) - 1) / (3 * np.tan(phase / 2))
    residual = 9 * hubble**2 - density * (1 - density)
    relative_volume_error = np.max(abs(volume / np.hypot(1, times) - 1))
    assert relative_volume_error < 1e-8
    assert max(abs(residual)) < 1e-12
    print(f'Bounce volume relative error: {relative_volume_error:.2e}')
    print(f'Modified Friedmann residual: {max(abs(residual)):.2e}')

    # With beta = asinh(t/t_B), the mode visibility is sech(beta).
    # Actual intensity is normalized by twice the total mode strength.
    intensity = (1 + np.cos(phase) / volume) / 2
    peak = np.argmax(intensity)
    assert abs(times[peak] - np.sqrt(5)) <= times[1]
    print(f'Actual normalized intensity peaks at t/t_B = {times[peak]:.2f}')
    print(f'Peak intensity = {intensity[peak]:.6f}, even as volume keeps increasing')


def check_detuning():
    times = np.linspace(0, 120, 3001)
    for detuning in (0.99, 1.01):
        phase = phase_solution(detuning, times)
        if detuning < 1:
            limit = np.arccos(detuning)
            assert abs(phase[-1] - limit) < 1e-7
            print(f'Detuning {detuning:.2f}: phase locks at {phase[-1]:.6f} rad')
        else:
            period = 2 * np.pi / np.sqrt(detuning**2 - 1)
            numerical_period = np.interp(np.pi, -phase, times)
            assert abs(period - numerical_period) < 1e-4
            print(f'Detuning {detuning:.2f}: phase slips every {numerical_period:.4f} t_B')


def compare_tribonacci():
    roots = np.roots([1, -1, -1, -1])
    tau = max(roots.real)
    mu = next(root for root in roots if root.imag > 0)
    beta_step = 1.5 * np.log(tau)

    beta = np.array([0.0, 1.0, 3.0, 8.0])
    phase = lambda b: np.pi - 2 * np.arctan(np.sinh(b))
    turn = phase(beta + beta_step) - phase(beta)
    # Hold |uv| and the rapidity increment fixed to compare the two phases.
    constant = np.cosh(beta_step) - np.cos(np.angle(mu))
    pair_mass_ratio = np.sqrt((np.cosh(beta_step) - np.cos(turn)) / constant)
    print(f'Tribonacci turn magnitude: {np.degrees(np.angle(mu)):.2f} deg')
    print('Starting beta | bounce turn (deg) | pair mass / tribonacci mass')
    for start, change, ratio in zip(beta, turn, pair_mass_ratio):
        print(f'{start:13.1f} | {abs(np.degrees(change)):17.3f} | {ratio:28.6f}')
    assert np.all(np.diff(pair_mass_ratio) < 0)


if __name__ == '__main__':
    check_bounce()
    check_detuning()
    compare_tribonacci()
