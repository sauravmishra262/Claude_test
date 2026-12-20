"""Synthesises the reel soundtrack (music bed + SFX synced to the animation) -> out/audio.wav"""
import numpy as np, wave, os

SR = 44100
DUR = 47.5
N = int(SR * DUR)
rng = np.random.default_rng(3)
L = np.zeros(N); Rr = np.zeros(N)


def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    sig = sig[: N - i] * gain
    L[i:i + len(sig)] += sig * (1 - max(0, pan))
    Rr[i:i + len(sig)] += sig * (1 + min(0, pan))


def env(n, a=0.002, d=0.2):
    t = np.arange(n) / SR
    e = np.exp(-t / d)
    ai = int(a * SR)
    if ai: e[:ai] *= np.linspace(0, 1, ai)
    return e


def lp(x, cutoff):  # one-pole low-pass
    a = np.exp(-2 * np.pi * cutoff / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a) * x[i] + a * s; y[i] = s
    return y


def hp(x, cutoff): return x - lp(x, cutoff)


def mtof(m): return 440 * 2 ** ((m - 69) / 12)


# ---------- instruments ----------
def kick():
    n = int(0.35 * SR); t = np.arange(n) / SR
    f = 45 + 110 * np.exp(-t * 30)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env(n, 0.001, 0.13) * 1.0 + rng.standard_normal(n) * env(n, 0.0005, 0.004) * 0.3

def clap():
    n = int(0.25 * SR); x = hp(rng.standard_normal(n), 900)
    e = env(n, 0.001, 0.07)
    for off in (0.0, 0.011, 0.022): e += env(n, 0.0005, 0.006) * (np.arange(n) >= off * SR)
    return x * e * 0.35

def hat(open_=False):
    n = int((0.18 if open_ else 0.05) * SR); x = hp(rng.standard_normal(n), 7000)
    return x * env(n, 0.0005, 0.06 if open_ else 0.015) * 0.22

def saw(f, n, detune=0.0):
    t = np.arange(n) / SR
    return 2 * ((t * f * (1 + detune)) % 1) - 1

def bass(m, length):
    n = int(length * SR); t = np.arange(n) / SR; f = mtof(m)
    s = np.sin(2 * np.pi * f * t) * 0.8 + lp(saw(f, n), 400) * 0.45
    e = np.minimum(1, t / 0.005) * np.exp(-t / 0.35); e[-200:] *= np.linspace(1, 0, 200)
    return s * e

def pluck(m, length=0.22):
    n = int(length * SR); f = mtof(m)
    s = saw(f, n) + saw(f, n, 0.006)
    s = lp(s, 2600)
    return s * env(n, 0.002, 0.09) * 0.13

def pad(chord, length):
    n = int(length * SR); s = np.zeros(n)
    for m in chord:
        for d in (-0.004, 0.004): s += saw(mtof(m), n, d)
    s = lp(s, 900) / (len(chord) * 2)
    t = np.arange(n) / SR; e = np.minimum(1, t / 0.25) * np.minimum(1, (length - t) / 0.3)
    return s * e * 0.16

# ---------- SFX ----------
def whoosh(length=0.5, up=True):
    n = int(length * SR); x = rng.standard_normal(n); t = np.linspace(0, 1, n)
    cut = (300 + 5000 * (t if up else 1 - t) ** 2)
    y = np.zeros(n); s = 0.0
    for i in range(n):
        a = np.exp(-2 * np.pi * cut[i] / SR); s = (1 - a) * x[i] + a * s; y[i] = s
    e = np.sin(np.pi * t) ** 1.5
    return y * e * 0.9

def pop(f=700):
    n = int(0.12 * SR); t = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(f * (1 + 1.2 * np.exp(-t * 60))) / SR
    return np.sin(ph) * env(n, 0.001, 0.035) * 0.5

def ding(f=1568):
    n = int(0.7 * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.01 * t) + 0.25 * np.sin(2 * np.pi * f * 3.02 * t)
    return s * env(n, 0.001, 0.18) * 0.22

def chaching():
    n = int(0.9 * SR); out = np.zeros(n)
    nz = hp(rng.standard_normal(int(0.08 * SR)), 3000) * env(int(0.08 * SR), 0.001, 0.02) * 0.5
    out[:len(nz)] += nz
    d1 = ding(2093); out[int(0.07 * SR):int(0.07 * SR) + len(d1)] += d1[: n - int(0.07 * SR)]
    d2 = ding(2637); o2 = int(0.13 * SR); out[o2:o2 + len(d2)] += d2[: n - o2]
    return out

def impact(strength=1.0):
    n = int(1.0 * SR); t = np.arange(n) / SR
    f = 38 + 80 * np.exp(-t * 12)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.35)
    crack = lp(rng.standard_normal(n), 2500) * env(n, 0.001, 0.08)
    return (boom * 0.9 + crack * 0.5) * strength

def tick(f=2400):
    n = int(0.03 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * f * t) * env(n, 0.0005, 0.006) * 0.25

def riser(length):
    n = int(length * SR); t = np.linspace(0, 1, n)
    f = 200 + 1400 * t ** 2
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.15 + hp(rng.standard_normal(n), 2000) * 0.12 * t
    return s * t ** 2


# ---------- music bed: 120 BPM, Am - F - C - G ----------
BPM = 120; beat = 60 / BPM; bar = beat * 4
prog = [(57, [69, 72, 76]), (53, [65, 69, 72]), (48, [67, 72, 76]), (55, [67, 71, 74])]  # roots (A3,F3,C3,G3) + triads
music_L = np.zeros(N); music_R = np.zeros(N)
def madd(sig, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    sig = sig[: N - i] * g
    music_L[i:i + len(sig)] += sig * (1 - max(0, pan)); music_R[i:i + len(sig)] += sig * (1 + min(0, pan))

K, C, HH, HO = kick(), clap(), hat(), hat(True)
DROP = 2.95
nbars = int(DUR / bar) + 1
for b in range(nbars):
    t0 = b * bar; root, chord = prog[b % 4]
    madd(pad(chord, bar + 0.2), t0, 1.0 if t0 >= DROP else 0.7)
    for s in range(16):  # 16th notes
        t = t0 + s * beat / 4
        if t >= DUR - 0.6: break
        full = t >= DROP
        if s % 4 == 0: madd(K, t, 0.9 if full else 0.55)
        if full and s in (4, 12): madd(C, t, 1.0)
        if full: madd(HO if s % 4 == 2 else HH, t, 0.9 if s % 2 == 0 else 0.5, 0.3 if s % 2 else -0.3)
        elif s % 2 == 0: madd(HH, t, 0.5)
        if s % 2 == 0:  # bass 8ths, octave bounce
            m = root - 12 + (12 if s % 8 == 6 else 0)
            madd(bass(m, beat / 2), t + 0.01, 0.55 if full else 0.35)
        arp = (chord + [chord[0] + 12])[(s * 3) % 4]
        madd(pluck(arp), t, (1.0 if full else 0.6), -0.4 if s % 2 else 0.4)

# sidechain duck from kicks
duck = np.ones(N)
for b in range(int(DUR / beat) + 1):
    i = int(b * beat * SR); n = int(0.25 * SR)
    if i >= N: break
    seg = 1 - 0.45 * np.exp(-np.arange(min(n, N - i)) / SR / 0.07)
    duck[i:i + len(seg)] = np.minimum(duck[i:i + len(seg)], seg)
music_L *= duck; music_R *= duck
# riser into the drop + fade out
add(riser(2.0), DROP - 2.0, 0.8)
fade = np.ones(N); fo = int(1.6 * SR); fade[-fo:] = np.linspace(1, 0, fo) ** 1.5
L += music_L * 0.55 * fade; Rr += music_R * 0.55 * fade

# ---------- SFX timeline (mirrors reel.html) ----------
cuts = [5.2, 7.4, 15.6, 21.6, 27.4, 32.2, 39.4, 44.0]
W = whoosh(0.5)
for c in cuts: add(W, c - 0.27, 0.55)
add(whoosh(0.45, False), 2.6, 0.45)
add(whoosh(0.55), 17.65, 0.4)                      # jersey flip
add(impact(0.6), 0.33, 0.6)                         # price tag slam
add(impact(1.0), DROP, 0.9)                         # MONEY?
add(impact(0.8), 19.95, 0.8)                        # SOLD stamp
add(impact(0.7), 32.85, 0.7)                        # trophy
for t, g in [(1.27, .5), (9.4, .6), (34.0, .6), (45.0, .55), (37.6, .45)]: add(chaching(), t, g)
for i in range(18): add(tick(2200 + i * 40), 0.35 + i * 0.05, 0.8)       # 0 -> 120 counter
for i in range(24): add(tick(2200 + i * 30), 8.1 + i * 0.054, 0.8)      # 48,390 counter
for i in range(14): add(tick(2400 + i * 40), 33.2 + i * 0.057, 0.8)     # 20 crore counter
for t in [5.25, 7.45, 15.65, 21.65, 27.45, 32.25]: add(pop(520), t + 0.05, 0.6)  # chips
for i in range(5): add(pop(600 + i * 90), 5.2 + 0.35 + i * 0.13, 0.7, (i - 2) * 0.25)
for i in range(10): add(ding(1568 * 2 ** (i / 12)), 7.4 + 4.25 + i * 0.09 + 0.5, 0.45, (i % 5 - 2) * 0.2)
add(pop(450), 7.4 + 3.1, 0.7); add(pop(380), 7.4 + 3.75, 0.6)
add(pop(500), 7.4 + 5.75, 0.6)
for t in [0.6, 1.1, 1.25, 1.5, 2.95]: add(pop(760), 15.6 + t, 0.7); add(ding(2349), 15.6 + t + 0.05, 0.35)
add(pop(500), 21.6 + 0.05, 0.6)
for i in range(12): add(tick(1500), 21.6 + 0.45 + i * 0.16 + 0.75, 1.2, (i % 2 - 0.5))
for i in range(7): add(pop(520 * 2 ** (i * 2 / 12)), 21.6 + 0.9 + i * 0.18, 0.65)
add(impact(0.4), 21.6 + 2.1, 0.5); add(pop(900), 21.6 + 2.1, 0.7)
for i in range(4): add(pop(650 + i * 80), 27.4 + 0.15 + i * 0.15, 0.7, (i % 2 - 0.5) * 0.6)
add(pop(400), 27.4 + 2.9, 0.6)
add(riser(1.4), 32.2 + 3.7, 0.6)
add(pop(700), 32.2 + 5.35, 0.7)
for i in range(4): add(pop(500 + i * 120), 39.4 + 0.45 + i * 0.4, 0.7)
add(pop(800), 44.0 + 1.0, 0.6); add(pop(650), 44.0 + 1.85, 0.8); add(ding(2093), 44.0 + 1.9, 0.4)

# ---------- master ----------
mix = np.stack([L, Rr], 1)
mix = np.tanh(mix * 1.1) / np.tanh(1.1)
mix /= np.max(np.abs(mix)) / 0.95
os.makedirs('out', exist_ok=True)
with wave.open('out/audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('ok')
