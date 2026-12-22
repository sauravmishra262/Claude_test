#!/usr/bin/env python3
"""Sound effects for the Karna/Bhishma scene, placed from the stitched timeline.
python3 tools/mahabharata/karna_sfx.py <timeline.json> <dur> <out.wav>
Wind over the field, lamp crackle, a deep hit on the cold open, whooshes into and out of the flashback,
a murmuring court, footsteps, a soft thud when Karna falls at Bhishma's feet, a heartbeat under his first lines."""
import json, sys, wave, numpy as np
tl, dur, out = json.load(open(sys.argv[1])), float(sys.argv[2]), sys.argv[3]
sr = 48000; n = int(dur * sr); L = np.zeros(n); R = np.zeros(n); rng = np.random.default_rng(5)
P = {p["n"]: p for p in tl["paras"]}; S = lambda k: P[k]["start"]; E = lambda k: P[k]["end"]; T = lambda k, f: S(k) + f * (E(k) - S(k))
def tt(s): return np.arange(int(s * sr)) / sr
def norm(x): return x / (abs(x).max() + 1e-9)
def band(x, f0, bw): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / sr); X *= np.exp(-((f - f0) / bw) ** 2); return np.fft.irfft(X, len(x))
def lp(x, fc): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / sr); X /= (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x))
def put(sig, at, vol=1.0, pan=0.0):
    i = int(max(0, at) * sr); j = min(n, i + len(sig)); s = sig[: j - i] * vol
    L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))
def span(a, b, sig_fn, vol, fade=0.6):
    if b <= a: return
    x = sig_fn(b - a); t = tt(b - a)[: len(x)]; e = np.minimum(1, t / fade) * np.minimum(1, (b - a - t) / fade); put(x * e, a, vol)
wind = lambda s: norm(band(rng.standard_normal(int(s * sr)), 500, 420)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.13 * tt(s)))
def crackle(s):
    x = np.zeros(int(s * sr))
    for _ in range(int(s * 9)): i = rng.integers(0, len(x) - 900); x[i:i + 900] += band(rng.standard_normal(900), 3000, 2000) * np.exp(-np.arange(900) / 120) * rng.uniform(0.2, 1)
    return norm(x)
def boom(s=2.4): t = tt(s); f = 55 * np.exp(-t * 2) + 32; return norm(np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 1.8) + 0.2 * lp(rng.standard_normal(len(t)), 300) * np.exp(-t * 6))
def whoosh(s=1.2, up=True):
    t = tt(s); x = rng.standard_normal(len(t)); k = t / s if up else 1 - t / s
    y = np.zeros_like(x)
    for a in range(0, len(x), 2400): f0 = 400 + 2200 * k[a]; y[a:a + 2400] = band(x[a:a + 2400], f0, 600)
    return norm(y) * np.sin(np.pi * t / s) ** 1.5
murmur = lambda s: norm(sum(band(rng.standard_normal(int(s * sr)), f, 120) * (0.6 + 0.4 * np.sin(2 * np.pi * rng.uniform(1.5, 4) * tt(s) + rng.uniform(0, 6))) for f in (220, 330, 480, 650)))
def step(): t = tt(0.18); return norm(lp(rng.standard_normal(len(t)), 250) * np.exp(-t * 30) + 0.3 * band(rng.standard_normal(len(t)), 1800, 700) * np.exp(-t * 60))
def thud(): t = tt(0.6); return norm(np.sin(2 * np.pi * 60 * t) * np.exp(-t * 9) + 0.4 * lp(rng.standard_normal(len(t)), 400) * np.exp(-t * 14))
def beat(): t = tt(0.32); return norm(np.sin(2 * np.pi * 52 * t) * np.exp(-t * 22))
field = [(0, S(3) - 0.2), (S(5) - 0.2, dur)]
for a, b in field: span(a, b, wind, 0.10, 1.0); span(a, b, crackle, 0.05, 0.5)
span(S(4) - 0.2, S(5) - 0.2, wind, 0.07, 0.6)
put(boom(), 0.02, 0.55)
put(whoosh(1.3), S(3) - 1.2, 0.22); put(boom(1.8), S(3) - 0.2, 0.3)
span(S(3) - 0.2, S(4) - 0.2, murmur, 0.07, 0.5)
put(whoosh(1.0, False), S(5) - 0.9, 0.18)
for i in range(7): put(step(), S(5) - 0.1 + i * 0.46, 0.22, pan=0.2 * (-1) ** i)
put(thud(), T(5, 0.6) + 0.1, 0.4)
t = S(6) - 0.3
while t < E(7) + 0.3: put(beat(), t, 0.22); put(beat(), t + 0.22, 0.13); t += 0.95
st = np.stack([L, R], 1); st = np.clip(st, -1, 1)
with wave.open(out, "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((st * 32767).astype(np.int16).tobytes())
print("sfx", dur)
