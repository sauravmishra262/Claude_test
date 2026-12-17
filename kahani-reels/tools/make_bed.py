"""A devotional music bed for a long video: tanpura-style drone, soft pad, bells, booms, whooshes, heartbeat.

python3 tools/make_bed.py <duration> <events.json> <out.wav>
events.json: {"bells": [t...], "booms": [t...], "whooshes": [t...], "heart": [t0, t1]}
"""
import json, sys, wave
import numpy as np

SR = 44100
dur, ev, out = float(sys.argv[1]), json.load(open(sys.argv[2])), sys.argv[3]
n = int(dur * SR); t = np.arange(n) / SR
mix = np.zeros(n)
rng = np.random.default_rng(7)

def add(sig, at, gain=1.0):
    i = int(at * SR); j = min(n, i + len(sig))
    if i < n: mix[i:j] += gain * sig[: j - i]

# tanpura: Pa, Sa', Sa', Sa plucks every 1.2 s, rich harmonics with a buzzing "jawari"
F0 = 146.83
def pluck(f, L=4.5):
    tt = np.arange(int(L * SR)) / SR
    s = sum((1 / k) * np.sin(2 * np.pi * f * k * tt + rng.random() * 6) * (1 + 0.3 * np.sin(2 * np.pi * (0.7 + k * 0.13) * tt)) for k in range(1, 12))
    return s * np.exp(-tt / 1.8) * np.minimum(1, tt / 0.02)
cycle = [F0 * 1.5, F0 * 2, F0 * 2, F0]
k = 0; x = 0.0
while x < dur:
    add(pluck(cycle[k % 4]), x, 0.05 if k % 4 != 3 else 0.065); x += 1.2; k += 1
# pad: low Sa and Pa with a slow swell
pad = 0.035 * (np.sin(2 * np.pi * F0 / 2 * t) + 0.6 * np.sin(2 * np.pi * F0 * 0.75 * t)) * (0.7 + 0.3 * np.sin(2 * np.pi * t / 11))
mix += pad
# bells
def bell(f=880, L=3.5):
    tt = np.arange(int(L * SR)) / SR
    return sum(a * np.sin(2 * np.pi * f * m * tt) * np.exp(-tt / d) for a, m, d in [(1, 1, 1.4), (0.5, 2.76, 0.6), (0.3, 5.4, 0.3), (0.2, 2.0, 1.0)])
for b in ev.get("bells", []): add(bell(), b, 0.16)
# booms
def boom(L=3.0):
    tt = np.arange(int(L * SR)) / SR
    s = np.sin(2 * np.pi * (48 + 30 * np.exp(-tt * 6)) * tt) * np.exp(-tt / 0.9)
    nz = rng.standard_normal(len(tt)); nz = np.convolve(nz, np.ones(60) / 60, "same") * np.exp(-tt / 0.4)
    return s + 0.6 * nz
for b in ev.get("booms", []): add(boom(), b, 0.5)
# whooshes (filtered noise swelling up into the cut)
def whoosh(L=0.7):
    tt = np.arange(int(L * SR)) / SR
    nz = rng.standard_normal(len(tt)); k = 40
    nz = np.convolve(nz, np.ones(k) / k, "same")
    return nz * np.sin(np.pi * tt / L) ** 2
for w in ev.get("whooshes", []): add(whoosh(), max(0, w - 0.5), 0.35)
# heartbeat (cold open tension)
if "heart" in ev:
    a0, a1 = ev["heart"]; x = a0
    def thump(L=0.35):
        tt = np.arange(int(L * SR)) / SR
        return np.sin(2 * np.pi * 62 * tt) * np.exp(-tt / 0.08)
    while x < a1:
        add(thump(), x, 0.45); add(thump(), x + 0.22, 0.3); x += 0.95
# fade in / out, then normalise to about -14 dBFS peak (the voice is ducked against it later)
fade = np.minimum(1, t / 2.0) * np.minimum(1, (dur - t) / 3.0)
mix *= fade
mix = mix / (np.abs(mix).max() + 1e-9) * 0.2
st = np.stack([mix, mix], 1)
with wave.open(out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print("wrote", out)
