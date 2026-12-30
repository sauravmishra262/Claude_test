"""Synthesised shankh (conch) blasts placed on a timeline.
usage: python3 conch_sfx.py <out.wav> <total_seconds> t:dur:f0 [t:dur:f0 ...]
A conch is a horn-like tone: a strong fundamental with bright, slightly brassy harmonics, a breathy attack,
a small pitch rise as the blower presses, slow vibrato, and a drooping tail."""
import sys, numpy as np, wave
SR = 48000
def blast(dur, f0, seed):
    rng = np.random.default_rng(seed); n = int(dur * SR); t = np.arange(n) / SR
    rise = np.clip(t / 0.35, 0, 1); tail = np.clip((dur - t) / 0.6, 0, 1)
    pitch = f0 * (0.94 + 0.06 * (1 - np.exp(-t / 0.25))) * (1 - 0.05 * (1 - tail) ** 2) * (1 + 0.006 * np.sin(2 * np.pi * 5.2 * t) * rise)
    ph = 2 * np.pi * np.cumsum(pitch) / SR
    bright = 0.35 + 0.65 * rise * tail  # harmonics bloom while the blast is held
    sig = np.zeros(n)
    for k, a in enumerate([1.0, 0.55, 0.42, 0.25, 0.18, 0.12, 0.08, 0.05, 0.035], 1):
        sig += a * (bright ** (0.5 * (k - 1))) * np.sin(k * ph + rng.uniform(0, 6.28))
    breath = np.convolve(rng.standard_normal(n), np.ones(24) / 24, "same") * 0.06 * (0.4 + rise)
    env = (rise ** 1.6) * (tail ** 1.3) * (0.92 + 0.08 * np.sin(2 * np.pi * 0.7 * t))
    return (sig * 0.3 + breath) * env
out, total = sys.argv[1], float(sys.argv[2]); buf = np.zeros(int(total * SR) + SR)
for i, spec in enumerate(sys.argv[3:]):
    t0, dur, f0 = map(float, spec.split(":")); b = blast(dur, f0, i); s = int(t0 * SR); buf[s:s + len(b)] += b
buf /= max(1e-9, np.abs(buf).max()); buf *= 0.9
with wave.open(out, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((buf * 32767).astype("<i2").tobytes())
