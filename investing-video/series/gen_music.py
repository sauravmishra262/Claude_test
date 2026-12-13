# Background music bed for the series: Bhoopali (S R G P D) pluck melody, tanpura drone, soft beat.
# Usage: python3 gen_music.py out.wav <duration_s> <seed> <semitones> <bpm>
import sys, wave, numpy as np
from scipy.signal import butter, sosfilt
OUT, DUR, SEED, KEY, BPM = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5])
SR = 44100; N = int(SR * (DUR + 0.5)); L = np.zeros(N); R = np.zeros(N)
rs = np.random.default_rng(SEED); kf = 2 ** (KEY / 12)
def tt(d): return np.arange(int(d * SR)) / SR
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def add(sig, t, g=1.0, pan=0.0):
    i = int(t * SR); j = min(N, i + len(sig))
    if j > i: s = sig[:j - i] * g; L[i:j] += s * np.sqrt((1 - pan) / 2) * 1.414; R[i:j] += s * np.sqrt((1 + pan) / 2) * 1.414
def kick():
    t = tt(0.4); f = 45 + 100 * np.exp(-t * 28); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8)
def clap():
    t = tt(0.22); n = bp(rs.standard_normal(len(t)), 900, 3500)
    return n * sum(np.exp(-np.clip(t - d, 0, None) * 60) * (t >= d) for d in (0, 0.012, 0.024)) / 2
def hat(): t = tt(0.05); return hp(rs.standard_normal(len(t)), 7000) * np.exp(-t * 80)
def shaker(): t = tt(0.09); return bp(rs.standard_normal(len(t)), 4000, 9000) * np.sin(np.pi * t / 0.09)
def pluck(f, d=0.9, bright=0.5):
    n = int(SR / f); buf = rs.uniform(-1, 1, n); out = np.zeros(int(d * SR))
    for i in range(len(out)):
        out[i] = buf[i % n]; buf[i % n] = 0.996 * (bright * buf[i % n] + (1 - bright) * buf[(i + 1) % n])
    return np.tanh(out * 1.8) * np.exp(-tt(d) * 2.5)
def bass(f, d):
    t = tt(d); s = lp(2 * (t * f % 1) - 1, 280); return (s + 0.6 * np.sin(2 * np.pi * f * t)) * np.minimum(1, t * 200) * np.exp(-t * 5)
beat = 60 / BPM
prog = [(65.41, 0), (55.0, 1), (43.65, 2), (49.0, 3)]          # C Am F G roots
scale = np.array([261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25]) * kf
motif = rs.integers(0, len(scale), 16)                          # a repeating 2-bar motif, varied per seed
nb = int(DUR / beat)
for b in range(nb):
    t = b * beat; bar = (b // 4) % 4
    if b % 4 in (0, 2) or (b % 8 == 7): add(kick(), t, 0.75)
    if b % 4 in (1, 3): add(clap(), t, 0.22, 0.1)
    add(hat(), t + beat / 2, 0.14, 0.4); add(shaker(), t + beat / 4, 0.05, -0.5); add(shaker(), t + 3 * beat / 4, 0.05, -0.5)
    add(bass(prog[bar][0] * kf, beat * 0.9), t, 0.4)
    for k in (0, 0.5):
        idx = (b * 2 + int(k * 2)) % 16
        if rs.random() < 0.3: continue
        add(pluck(scale[motif[idx]] * (2 if (b // 16) % 2 and rs.random() < 0.3 else 1), 0.8), t + k * beat, 0.2, rs.uniform(-0.5, 0.5))
t = tt(DUR + 0.5)
drone = sum(np.sin(2 * np.pi * f * kf * h * t + h) / h ** 1.3 for f in (130.81, 196.0, 65.41) for h in range(1, 7))
drone = lp(drone * (0.5 + 0.5 * np.sin(2 * np.pi * 0.4 * t) ** 2), 2500) * 0.035
L += drone; R += drone
for f in (261.63, 329.63, 392.0, 523.25): add(pluck(f * kf, 2.0, 0.7), nb * beat, 0.22)   # closing chord
mix = np.tanh(np.stack([L, R], 1) * 1.1); mix /= np.abs(mix).max() / 0.85
env = np.minimum(1, np.arange(N) / SR / 0.3) * np.clip((DUR - np.arange(N) / SR) / 1.5, 0, 1)
mix = (mix * env[:, None])[:int(DUR * SR)]
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
