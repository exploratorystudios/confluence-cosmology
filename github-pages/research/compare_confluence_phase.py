"""Compare balanced coherent backgrounds at fixed total strength. Units c = hbar = 1."""
import numpy as np
from test_confluence_mass import background_pair_mass, centroid, evolve, rest_phase_rate


def packet_velocity(g, momentum, width=0.008):
    size, dx = 8192, 0.5
    x = (np.arange(size) - size//2) * dx
    k = 2*np.pi*np.fft.fftfreq(size, d=dx)
    angle = np.arctan2(g, k)
    envelope = np.exp(-0.25*((k-momentum)/width)**2)
    state = envelope * np.array([np.cos(angle/2), np.sin(angle/2)])
    time = 32
    final = evolve(state, k, g, time)
    return (centroid(final, x) - centroid(state, x)) / time


def compare():
    baseline = background_pair_mass(1)
    momentum = 0.12
    print('angle  law         g       phase rate   packet speed    mass from speed')
    for degrees in (0, 60, 90, 120, 150, 180):
        angle = np.deg2rad(degrees)
        # Balanced amplitudes. Normalize |u+v|^2 to its aligned value.
        intensity = abs(1 + np.exp(1j*angle))**2 / 4 if degrees != 180 else 0.0
        pair = background_pair_mass(1, phase=angle)/baseline
        for law,g in [('pair',pair), ('intensity',intensity)]:
            phase = rest_phase_rate(g,1)
            velocity = (packet_velocity(g,momentum)-packet_velocity(g,-momentum))/2
            # Magnitude inferred using the relativistic velocity-momentum relation.
            mass = momentum*np.sqrt(max(0,1/velocity**2-1))
            print(f'{degrees:3d}  {law:9s} {g:8.5f} {phase:12.6f} {velocity:13.7f} {mass:15.6f}')
            assert abs(phase-g)<1e-10
            if g==0:
                assert abs(velocity-1)<1e-9
            else:
                expected = momentum/np.hypot(momentum,g)
                refined = packet_velocity(g,momentum,width=0.004)
                assert abs(refined-expected)<abs(velocity-expected)
                assert abs(mass-g)<0.001


if __name__ == '__main__':
    compare()
