"""Numerical two-background test. Run with Python 3 and NumPy. Units: c = hbar = 1."""
import numpy as np

# Two independently variable amplitudes: background B and probe wave packet.
def background_pair_mass(B, share=0.5, phase=0.0):
    roots = np.roots([1, -1, -1, -1])
    tau = max(roots.real)
    mu = next(root for root in roots if root.imag > 0)
    spinor = B * np.array([np.sqrt(share), np.sqrt(1-share)*np.exp(1j*phase)])
    step = np.diag([tau, mu]) / np.sqrt(tau * mu)
    return 2 * abs(np.linalg.det(np.column_stack((spinor, step @ spinor))))


def evolve(state, momentum, coupling, duration):
    """Exact two-component evolution at constant momentum over this interval."""
    r, l = state
    energy = np.hypot(momentum, coupling)
    cosine = np.cos(energy * duration)
    sine = -1j * duration * np.sinc(energy * duration / np.pi)
    return np.array([cosine*r + sine*(momentum*r + coupling*l),
                     cosine*l + sine*(coupling*r - momentum*l)])


def centroid(state, positions):
    waves = np.fft.fftshift(np.fft.ifft(state, axis=1), axes=1)
    density = np.sum(abs(waves)**2, axis=0)
    return np.average(positions, weights=density)


def drift(kick, coupling, probe_amplitude, width, dt):
    # A uniform weak force shifts kinetic momentum. Ramp smoothly to avoid
    # exciting the negative-energy branch, then measure free spatial motion.
    size, dx = 4096, 0.5
    positions = (np.arange(size) - size//2) * dx
    momenta = 2*np.pi*np.fft.fftfreq(size, d=dx)
    theta = np.arctan2(coupling, momenta)
    envelope = probe_amplitude * np.exp(-0.25*(momenta/width)**2)
    state = envelope * np.array([np.cos(theta/2), np.sin(theta/2)])
    ramp_time = 20
    intervals = round(ramp_time/dt)
    for i in range(intervals):
        u = (i + 0.5)/intervals
        shift = kick * (3*u**2 - 2*u**3)
        state = evolve(state, momenta + shift, coupling, ramp_time/intervals)
    start = centroid(state, positions)
    coast_time = 15
    state = evolve(state, momenta + kick, coupling, coast_time)
    return (centroid(state, positions) - start)/coast_time


def rest_phase_rate(coupling, probe_amplitude):
    # Recombine coherent rest-mode arms with prescribed duration differences.
    # Recover phase from two fringe quadratures rather than reading eigenvalues.
    ref = probe_amplitude*np.array([1,1], dtype=complex)/np.sqrt(2)
    reference = evolve(ref, 0, coupling, 1)
    delays = np.linspace(0, 2, 65)
    phase = []
    for delay in delays:
        arm = evolve(ref, 0, coupling, 1 + delay)
        in_phase = np.linalg.norm(reference+arm)**2 - np.linalg.norm(reference-arm)**2
        quadrature = np.linalg.norm(reference+1j*arm)**2 - np.linalg.norm(reference-1j*arm)**2
        phase.append(np.arctan2(quadrature, in_phase))
    return np.polyfit(delays, np.unwrap(phase), 1)[0]


def measure(g, probe, kick=0.025, width=0.012, dt=0.1):
    velocity_gap = drift(kick,g,probe,width,dt) - drift(-kick,g,probe,width,dt)
    return 2*kick/velocity_gap, rest_phase_rate(g,probe)


if __name__ == '__main__':
    baseline = background_pair_mass(1)
    print('law       B  probe   pair mass     g     kick mass   phase mass')
    for law, B, probe in [('coupled',1,1), ('coupled',2,1), ('coupled',2,3),
                          ('fixed',2,1), ('coupled',0.75,1)]:
        pair = background_pair_mass(B)
        g = pair/baseline if law=='coupled' else 1
        mech,phase = measure(g,probe)
        print(f'{law:7s} {B:4.2f} {probe:4d} {pair:11.6f} {g:7.4f} {mech:11.6f} {phase:12.6f}')
    print('Narrower packet, half kick and half timestep, B=1:', measure(1,1,.0125,.006,.05))
    print('Fixed background norm: share, relative phase, g, kick mass, phase mass')
    for share, angle in [(0.5, np.pi), (0.9, 0), (0.9, np.pi)]:
        g = background_pair_mass(1,share,angle)/baseline
        mech,phase = measure(g,1)
        print(f'{share:.2f} {np.degrees(angle):5.0f} {g:.6f} {mech:.6f} {phase:.6f}')
