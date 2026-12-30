"""Bakes tiling noise: 64^3 RG cloud volume + 256^2 RGBA (wave normal xz, wave height, fbm). Usage: bake_noise.py public/data/noise.pak"""
import sys, gzip, numpy as np
from scipy.spatial import cKDTree
rng = np.random.default_rng(3)
def norm(a, lo=1, hi=99): a = (a-np.percentile(a, lo))/(np.percentile(a, hi)-np.percentile(a, lo)); return np.clip(a, 0, 1)
def spectral(shape, power, kmin=1):
    k = np.sqrt(sum(f**2 for f in np.meshgrid(*[np.fft.fftfreq(n)*n for n in shape], indexing='ij')))
    amp = np.where(k >= kmin, np.maximum(k, 1)**(-power), 0)
    return np.fft.ifftn(np.fft.fftn(rng.normal(size=shape))*amp).real
N = 64
G = np.stack(np.meshgrid(*[np.arange(N)/N]*3, indexing='ij'), -1).reshape(-1, 3)
def worley(n):
    d, _ = cKDTree(rng.random((n**3, 3)), boxsize=1).query(G); return 1-np.clip(d.reshape(N, N, N)*n*1.05, 0, 1)
w1 = .6*worley(4)+.28*worley(8)+.12*worley(14)
r = norm(.55*norm(spectral((N,)*3, 2.4))+.45*norm(w1)); g = norm(.6*worley(7)+.4*worley(15))
vol = np.stack([r, g], -1)
M = 256
kx, kz = np.meshgrid(np.fft.fftfreq(M)*M, np.fft.fftfreq(M)*M); k = np.hypot(kx, kz)+1e-6
cosw = (kx*.8+kz*.6)/k                       # wind-aligned chop with a storm-sea spectrum
amp = np.exp(-(5/k)**2)*k**-1.9*(.25+.75*cosw**2); amp[k > 100] = 0
F = np.fft.fft2(rng.normal(size=(M, M)))*amp
h = np.fft.ifft2(F).real; nx = np.fft.ifft2(1j*kx*F).real; nz = np.fft.ifft2(1j*kz*F).real
s = 3.2*np.std(nx)
tex = np.stack([np.clip(nx/s*.5+.5, 0, 1), np.clip(nz/s*.5+.5, 0, 1), norm(h, .1, 99.9), norm(spectral((M, M), 1.9))], -1)
open(sys.argv[1], 'wb').write(gzip.compress((vol*255).round().astype(np.uint8).tobytes()+(tex*255).round().astype(np.uint8).tobytes(), 9, mtime=0))
