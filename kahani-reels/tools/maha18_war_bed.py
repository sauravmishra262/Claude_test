"""War score for the Mahabharata 18-days long video: war drums (nagara/dhol), low string ostinato, horn swells,
tanpura drone; a new key, tempo and drum pattern every day, and calmer cues (sad, tension, divine, night) at the
story moments, so the music follows the story instead of looping one bed.

python3 tools/maha18_war_bed.py <timeline.json> <duration> <out.wav>
"""
import json, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
TL, dur, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
P = json.load(open(TL))["paras"]
n = int(dur * SR)
rng = np.random.default_rng(7)

# cue sheet: paragraph index -> mood (and the day number for key/tempo/pattern)
CUES = [(0, "epic"), (6, "war0"), (10, "tension"), (12, "divine"), (17, "epic"), (18, "war"), (23, "sad"), (25, "war"),
        (36, "tension"), (39, "miracle"), (43, "war"), (50, "tension"), (52, "war"), (55, "sad"), (58, "war"),
        (69, "sad"), (71, "war"), (73, "sad"), (75, "war"), (82, "tension"), (87, "war"), (92, "sad"), (99, "tension"),
        (104, "war"), (107, "tension"), (113, "war"), (115, "miracle"), (117, "war"), (118, "tension"), (126, "war"),
        (129, "sad"), (135, "epic"), (136, "war"), (145, "tension"), (146, "miracle"), (149, "war"), (152, "night"),
        (156, "sad"), (159, "war"), (162, "tension"), (165, "sad"), (170, "epic"), (175, "war"), (179, "tension"),
        (181, "war"), (187, "epic"), (190, "sad"), (196, "war"), (202, "tension"), (206, "war"), (212, "sad"),
        (214, "night"), (218, "sad"), (223, "end")]
DAYP = [i for i, p in enumerate(P) if p["text"].startswith("दिन ") and len(p["text"]) < 16]   # day-card paragraphs
def day_of(i): return sum(1 for d in DAYP if d <= i)

def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], "bandpass", fs=SR, output="sos"), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, "lowpass", fs=SR, output="sos"), x)
def tt(L): return np.arange(int(L * SR)) / SR
def add(buf, sig, at, g=1.0):
    i = int(at * SR)
    if i < 0: sig, i = sig[-i:], 0
    j = min(len(buf), i + len(sig))
    if i < j: buf[i:j] += g * sig[: j - i]
def saw(f, t, det=(-0.08, 0, 0.07)):
    s = 0
    for d in det:
        ph = 2 * np.pi * f * 2 ** (d / 12) * t + rng.random() * 6
        s = s + sum(((-1) ** (k + 1)) / k * np.sin(k * ph) for k in range(1, 9))
    return s / len(det)
hz = lambda midi: 440 * 2 ** ((midi - 69) / 12)

# ---- instruments
def boom(f0=70, L=1.6):                      # nagara / taiko: pitch-dropping body + skin noise
    t = tt(L); f = f0 * (1 + 1.2 * np.exp(-t / 0.03)); ph = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-t / 0.45); skin = bp(rng.standard_normal(len(t)), 80, 900) * np.exp(-t / 0.05)
    return np.tanh(1.6 * (body + 0.5 * skin))
def tak(L=0.35):                             # dhol treble side / rim
    t = tt(L); return (bp(rng.standard_normal(len(t)), 400, 3500) * 0.8 + np.sin(2 * np.pi * 330 * t) * 0.5) * np.exp(-t / 0.06)
def tom(f0=120, L=0.8):
    t = tt(L); f = f0 * (1 + 0.6 * np.exp(-t / 0.04)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.22)
def horn(m, L, g=1.0):                       # brass-like swell
    t = tt(L); env = np.minimum(1, t / (L * 0.45)) * np.minimum(1, (L - t) / (L * 0.35))
    return lp(saw(hz(m), t) + 0.6 * saw(hz(m - 12), t), 900 + 700 * env.mean()) * env * g
def strings_ost(m, L, step):                 # driving low string 8ths
    out_ = np.zeros(int(L * SR)); k = 0
    while k * step < L:
        nt = tt(step * 0.9); e = np.minimum(1, nt / 0.01) * np.exp(-nt / (step * 0.6))
        add(out_, saw(hz(m + (12 if k % 8 == 6 else 0)), nt) * e, k * step, 1.0 if k % 2 == 0 else 0.7); k += 1
    return lp(out_, 1400)
def pad(ms, L):
    t = tt(L); env = np.minimum(1, t / 2.0) * np.minimum(1, (L - t) / 2.0)
    return lp(sum(saw(hz(m), t) for m in ms) / len(ms), 1100) * env
def drone(root, L):                          # tanpura: Pa Sa Sa Sa plucks
    out_ = np.zeros(int(L * SR)); k = 0
    for k, x in enumerate(np.arange(0, L, 0.75)):
        m = [root - 5, root, root, root - 12][k % 4]; t = tt(3.0)
        add(out_, saw(hz(m), t, (0,)) * np.exp(-t / 1.4) * np.minimum(1, t / 0.02), x)
    return lp(out_, 2200)
def bowed(notes, root):                      # sarangi-like lament
    seg = []
    for d, L in notes:
        t = tt(L); vib = 1 + 0.008 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.5)
        ph = 2 * np.pi * np.cumsum(hz(root + 12 + d) * vib) / SR
        tone = sum(((-1) ** (k + 1)) / k * np.sin(k * ph) for k in range(1, 7))
        seg.append(bp(tone, 300, 3000) * np.minimum(1, t / 0.25) * np.minimum(1, (L - t) / 0.3))
    return np.concatenate(seg)
def bell(f=880, L=4.0):
    t = tt(L); return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for a, r, d in [(1, 1, 1.6), (0.5, 2.76, 0.8), (0.3, 5.4, 0.4)])
def choir(ms, L):
    t = tt(L); env = np.minimum(1, t / 2.5) * np.minimum(1, (L - t) / 2.5); s = 0
    for m in ms:
        for k in range(1, 14):
            f = hz(m) * k; g = np.exp(-((f - 750) / 300) ** 2) + 0.6 * np.exp(-((f - 1150) / 350) ** 2) + 0.3 * np.exp(-((f - 2600) / 500) ** 2)
            s = s + g * np.sin(2 * np.pi * f * t * (1 + 0.004 * np.sin(2 * np.pi * 5 * t + m)) + rng.random() * 6)
    return s * env / len(ms)

KEYS = [38, 40, 41, 43, 38, 36, 40, 41, 43, 38, 40, 36, 41, 43, 38, 40, 36, 38, 38]   # root midi (D2..) per day
PROG = [[0, -4, -2, -5], [0, 3, -2, -4], [0, -4, 3, -2]]                               # minor progressions (semitones)
PATS = [  # 16-step drum patterns: B = boom, T = tak, o = tom, . = rest
    "B..T..B.B..T..T.", "B.T.B.T.B..TB.T.", "B...T.B.B.T...TT", "B..TB..TB..TBoTo", "B.B.T..BB.B.T.TT", "B..T.oB.B..To.T."]

def cue(mood, day, L, seed):
    root = KEYS[day % len(KEYS)]; x = np.zeros(int(L * SR))
    prog = PROG[day % 3]; bar_ch = 4
    if mood in ("war", "war0", "epic"):
        bpm = [96, 100, 104, 92, 108, 98][day % 6] if mood != "epic" else 72
        st = 60 / bpm / 4; pat = PATS[day % len(PATS)] if mood != "epic" else "B.......B...B..."
        k = 0
        while k * st < L:
            ch = pat[k % 16]; at = k * st
            if ch == "B": add(x, boom(62 if mood == "epic" else 75), at, 0.55 if mood != "war0" else 0.35)
            elif ch == "T" and mood != "epic": add(x, tak(), at, 0.22)
            elif ch == "o": add(x, tom(110 + 30 * ((k // 2) % 2)), at, 0.3)
            k += 1
        bar = st * 16
        for b, t0 in enumerate(np.arange(0, L, bar * bar_ch / 2)):
            s = prog[b % 4]
            if mood != "war0": add(x, strings_ost(root + 12 + s, min(bar * bar_ch / 2, L - t0) + 0.1, st * 2), t0, 0.16)
            add(x, pad([root + 12 + s, root + 15 + s, root + 19 + s], bar * bar_ch / 2 + 2), t0 - 1, 0.10)
            if b % 2 == 1 or mood == "epic": add(x, horn(root + 24 + s, bar * bar_ch / 2), t0, 0.16 if mood == "epic" else 0.11)
        add(x, drone(root + 12, L), 0, 0.06)
    elif mood == "tension":
        k = 0
        while k * 0.85 < L: add(x, boom(55, 1.2), k * 0.85, 0.35 if k % 2 == 0 else 0.22); k += 1     # heartbeat
        t = tt(L); trem = 0.6 + 0.4 * np.sin(2 * np.pi * 7 * t)
        x += lp(saw(hz(root + 12), t) + saw(hz(root + 13), t), 700) * trem * 0.09 * np.minimum(1, t / 2)
        add(x, drone(root + 12, L), 0, 0.05)
    elif mood == "sad":
        for b, t0 in enumerate(np.arange(0, L, 8)): s = prog[b % 4]; add(x, pad([root + 12 + s, root + 15 + s, root + 19 + s], 10), t0 - 1, 0.12)
        mot = [[(7, 1.6), (5, 0.8), (3, 0.8), (5, 2.4)], [(3, 1.2), (2, 0.6), (0, 0.6), (-2, 1.0), (0, 2.6)], [(10, 1.4), (8, 0.8), (7, 1.0), (5, 2.6)]]
        t0, m = 1.5, seed
        while t0 < L - 4: ph = bowed(mot[m % 3], root + 12); add(x, ph, t0, 0.10); t0 += len(ph) / SR + 2.5; m += 1
        for t0 in np.arange(0, L, 4.0): add(x, boom(50, 2.0), t0, 0.18)                              # slow funeral drum
    elif mood == "divine" or mood == "miracle" or mood == "end":
        for b, t0 in enumerate(np.arange(0, L, 8)):
            s = [0, 5, 7, 5][b % 4]; add(x, choir([root + 24 + s, root + 28 + s, root + 31 + s], 10), t0 - 1, 0.14)
        for t0 in np.arange(1, L, 3.5): add(x, bell(hz(root + 48 + [0, 7, 12, 7][int(t0) % 4])), t0, 0.05)
        if mood == "miracle":
            t = tt(L); add(x, horn(root + 24, L), 0, 0.12); add(x, boom(60), 0, 0.6)
    elif mood == "night":
        t = tt(L); x += lp(saw(hz(root), t) + saw(hz(root + 7), t), 400) * 0.10 * np.minimum(1, t / 2)
        x += np.sin(2 * np.pi * hz(root + 60) * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.3 * t)) * 0.02
        k = 0
        while k * 1.2 < L: add(x, tom(80, 1.0), k * 1.2, 0.3 if k % 4 == 0 else 0.15); k += 1
    return x

bed = np.zeros(n + SR * 4); XF = 2.0
for ci, (pi, mood) in enumerate(CUES):
    a = P[pi]["start"] - 0.3; b = P[CUES[ci + 1][0]]["start"] - 0.3 if ci + 1 < len(CUES) else dur
    L = b - a + XF; x = cue(mood, day_of(pi), L, ci)
    w = np.ones(len(x)); f = int(XF * SR); w[:f] = np.linspace(0, 1, f) if ci else 1; w[-f:] = np.linspace(1, 0, f)
    add(bed, x * w, a - (XF / 2 if ci else 0))
    print(f"{a:7.1f} {mood:8s} day {day_of(pi)}", flush=True)
bed = bed[:n]
ir = rng.standard_normal(int(2.2 * SR)) * np.exp(-tt(2.2) / 0.6); ir /= np.sqrt((ir ** 2).sum())
bed = 0.72 * bed + 0.28 * fftconvolve(bed, ir)[:n]
fade = np.ones(n); f = int(3 * SR); fade[-f:] = np.linspace(1, 0, f); bed *= fade
bed = np.tanh(bed * 1.3) / 1.3
bed *= 0.085 / np.sqrt(np.mean(bed ** 2))       # a little above the old soft bed (0.07 rms)
bed = np.clip(bed, -0.98, 0.98)
with wave.open(out, "wb") as wv:
    wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR)
    wv.writeframes((np.stack([bed, bed], 1) * 32767).astype(np.int16).tobytes())
print("wrote", out)
