"""A soft devotional bed for a long video: a warm string pad, a gentle bansuri melody, reverb,
and a few soft bells / low swells at the big moments only.

python3 tools/make_soft_bed.py <duration> <events.json> <out.wav>
events.json: {"bells": [t...], "booms": [t...]}  (both kept to 3-4 each)
"""
import json, sys, wave
import numpy as np

SR = 44100
dur, ev, out = float(sys.argv[1]), json.load(open(sys.argv[2])), sys.argv[3]
n = int(dur * SR)
rng = np.random.default_rng(11)
pad = np.zeros(n); flute = np.zeros(n); fx = np.zeros(n)

def add(buf, sig, at, gain=1.0):
    i = int(at * SR)
    if i < 0: sig, i = sig[-i:], 0               # a sound that starts before 0 s keeps its tail
    j = min(n, i + len(sig))
    if i < n and j > i: buf[i:j] += gain * sig[: j - i]

SA = 146.83                                   # D
semi = lambda s: SA * 2 ** (s / 12)
# chords (semitones from Sa): I, vi, IV, V, I, IV, ii, V -- 8 s each, slow and warm
CHORDS = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2], [0, 4, 7], [-7, -3, 0], [-10, -7, -3], [-5, -1, 2]]
CH = 8.0

def pad_note(f, L):
    tt = np.arange(int(L * SR)) / SR
    s = np.zeros_like(tt)
    for d in (-0.12, 0.0, 0.11):              # three detuned voices
        ff = f * 2 ** (d / 12)
        for k in range(1, 6):
            s += (1 / k ** 2) * np.sin(2 * np.pi * ff * k * tt + rng.random() * 6)
    env = np.minimum(1, tt / 2.5) * np.minimum(1, (L - tt) / 2.5)
    return s * np.clip(env, 0, 1)

t0, c = 0.0, 0
while t0 < dur:
    for s in CHORDS[c % len(CHORDS)]:
        add(pad, pad_note(semi(s), CH + 3), t0 - 1.5, 0.05)
    add(pad, pad_note(semi(CHORDS[c % len(CHORDS)][0] - 12), CH + 3), t0 - 1.5, 0.05)   # bass
    t0 += CH; c += 1

# bansuri: pentatonic (Sa Re Ga Pa Dha) phrases with breath, vibrato and glides; rests between phrases
SCALE = [0, 2, 4, 7, 9, 12, 14, 16]
def flute_phrase(notes):
    seg = []
    for i, (deg, L) in enumerate(notes):
        f1 = semi(SCALE[deg] + 12)
        f0 = semi(SCALE[notes[i - 1][0]] + 12) if i else f1
        tt = np.arange(int(L * SR)) / SR
        glide = f0 + (f1 - f0) * np.minimum(1, tt / 0.09)
        vib = 1 + 0.006 * np.sin(2 * np.pi * 5.2 * tt) * np.minimum(1, tt / 0.4)
        ph = 2 * np.pi * np.cumsum(glide * vib) / SR
        tone = np.sin(ph) + 0.25 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
        breath = rng.standard_normal(len(tt)) * 0.05
        env = np.minimum(1, tt / 0.06) * np.minimum(1, (L - tt) / 0.12)
        seg.append((tone + breath) * np.clip(env, 0, 1))
    return np.concatenate(seg)

MOTIFS = [[(4, 1.2), (3, 0.6), (2, 0.6), (3, 1.8)], [(2, 0.8), (3, 0.8), (4, 0.6), (5, 2.0)],
          [(5, 1.0), (4, 0.6), (3, 0.6), (2, 0.8), (0, 2.2)], [(3, 0.9), (4, 0.6), (3, 0.6), (2, 1.0), (1, 0.6), (2, 2.0)],
          [(0, 1.0), (1, 0.5), (2, 0.5), (3, 2.2)], [(7, 1.4), (6, 0.7), (5, 0.7), (4, 2.4)]]
t0, m = 4.0, 0
while t0 < dur - 6:
    ph = flute_phrase(MOTIFS[m % len(MOTIFS)])
    add(flute, ph, t0, 0.07)
    t0 += len(ph) / SR + 4.0 + 3.0 * rng.random(); m += 1

def bell(f=880, L=4.0):
    tt = np.arange(int(L * SR)) / SR
    return sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / d) for a, r, d in [(1, 1, 1.6), (0.5, 2.76, 0.8), (0.3, 5.4, 0.4)]) * np.minimum(1, tt / 0.004)
def swell(L=4.0):                                     # a soft low swell, not a hit
    tt = np.arange(int(L * SR)) / SR
    env = np.sin(np.pi * np.minimum(1, tt / L)) ** 2
    return (np.sin(2 * np.pi * 55 * tt) + 0.4 * np.sin(2 * np.pi * 82.4 * tt)) * env
for b in ev.get("bells", []): add(fx, bell(), b, 0.08)
for b in ev.get("booms", []): add(fx, swell(), b - 2.0, 0.22)

def reverb(x, L=2.6, wet=0.35):
    tt = np.arange(int(L * SR)) / SR
    ir = rng.standard_normal(len(tt)) * np.exp(-tt / 0.7); ir /= np.sqrt((ir ** 2).sum())
    B = 1 << 18; N = B + len(ir); F = np.fft.rfft(ir, N); y = np.zeros(len(x) + len(ir))
    for i in range(0, len(x), B):
        blk = x[i:i + B]; y[i:i + len(blk) + len(ir) - 1] += np.fft.irfft(np.fft.rfft(blk, N) * F, N)[: len(blk) + len(ir) - 1]
    return (1 - wet) * x + wet * y[: len(x)]

# a gentle low-pass on the pad (one-pole) for warmth
def lowpass(x, fc=1800):
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); s = 0.0
    # vectorised one-pole via blocks would be faster; this is fine for a few minutes of audio
    from itertools import accumulate
    return np.fromiter(accumulate(x * (1 - a), lambda p, v: v + a * p), float, len(x))

mix = reverb(lowpass(pad)) + reverb(flute, wet=0.45) + reverb(fx, wet=0.4)
fade = np.ones(n); f = int(3 * SR); fi = max(1, int(ev.get("fadein", 3) * SR)); fade[:fi] = np.linspace(0, 1, fi); fade[-f:] = np.linspace(1, 0, f)  # "fadein": 0.05 starts the music at full level (reel cold opens)
mix *= fade
mix = np.tanh(mix * 1.2) / 1.2
st = np.stack([mix, mix], 1)
with wave.open(out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).tobytes())
print("wrote", out)
