"""Sound effects for the 12 Jyotirlinga long video, timed from the voice timeline (same times as jyotirlinga-9min.html).
python3 tools/jyoti_long_sfx.py <timeline.json> <out.wav> [duration]
Opening: rumble, boom, fire roar, whooshes; montage taiko + damru; map: thunder per bolt, taiko + conch on the title;
Somnath: bells, sea, moon chime, hits on each attack, a rising shimmer on the rebuild, the arrow whoosh;
every journey on the map: a whoosh out and a soft boom on the dive."""
import json, sys, wave
import numpy as np
TL = json.load(open(sys.argv[1])); sr = 48000
D = float(sys.argv[3]) if len(sys.argv) > 3 else TL["duration"] + 2.5
n = int(D * sr); L = np.zeros(n); R = np.zeros(n); rng = np.random.default_rng(3)
P = TL["paras"]; S = lambda i: P[i]["start"]; E = lambda i: P[i]["end"]; SUB = lambda i, k: P[i]["subs"][k]["start"]
T = lambda s: np.arange(int(s * sr)) / sr
def lp(x, fc): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / sr); X /= (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x))
def band(x, f0, bw): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / sr); X *= np.exp(-((f - f0) / bw) ** 2); return np.fft.irfft(X, len(x))
def put(sig, at, vol=1.0, pan=0.0):
    i = int(max(0, at) * sr); j = min(n, i + len(sig))
    if j <= i: return
    s = sig[: j - i] * vol; L[i:j] += s * (1 - pan) ** 0.5 * 0.9; R[i:j] += s * (1 + pan) ** 0.5 * 0.9
def norm(x): return x / (abs(x).max() + 1e-9)
def boom(Ls=2.2):
    t = T(Ls); f = 55 * np.exp(-t * 2) + 30; x = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 1.6); x += 0.5 * band(rng.standard_normal(len(t)), 120, 120) * np.exp(-t * 4); return norm(x)
def crack(Ls=0.6): t = T(Ls); return norm(band(rng.standard_normal(len(t)), 2500, 2500) * np.exp(-t * 14))
def whoosh(Ls, up=True):
    t = T(Ls); m = len(t); x = rng.standard_normal(m); out = np.zeros(m); seg = 2048
    for k in range(0, m, seg // 2):
        u = k / m; fc = (300 + 3000 * u) if up else (3300 - 3000 * u); s = x[k:k + seg]
        if len(s) < 64: break
        out[k:k + len(s)] += band(s * np.hanning(len(s)), fc, fc * 0.6)
    return norm(out) * np.sin(np.linspace(0, np.pi, m)) ** 1.5
def taiko(Ls=1.4):
    t = T(Ls); f = 95 * np.exp(-t * 9) + 52; x = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 4.5); x += 0.35 * band(rng.standard_normal(len(t)), 400, 300) * np.exp(-t * 30); return norm(x)
def tick(f0=420): t = T(0.09); return norm(np.sin(2 * np.pi * f0 * t) * np.exp(-t * 55) + 0.4 * band(rng.standard_normal(len(t)), 1800, 900) * np.exp(-t * 80))
def conch(Ls=2.6):
    t = T(Ls); f0 = 233 * (1 + 0.04 * (1 - np.exp(-t * 6))) * (1 + 0.006 * np.sin(2 * np.pi * 5 * t)); ph = 2 * np.pi * np.cumsum(f0) / sr
    x = sum(a * np.sin(k * ph) for k, a in [(1, 1), (2, 0.55), (3, 0.35), (4, 0.2), (5, 0.12), (6, 0.06)]) + 0.08 * band(rng.standard_normal(len(t)), 1200, 900)
    return norm(x) * np.minimum(1, t / 0.35) * np.minimum(1, (Ls - t) / 0.9)
def bell(Ls=4.0, f0=520):
    t = T(Ls); return norm(sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * d) for r, a, d in [(1, 1, 0.9), (2.76, 0.5, 1.6), (5.4, 0.3, 2.6), (8.93, 0.15, 3.5)])) * np.minimum(1, t / 0.004)
def chime(Ls=3.0):
    out = np.zeros(int(Ls * sr))
    for k, f in enumerate([880, 1174, 1318, 1760, 2349]): b = bell(Ls - k * 0.12, f); out[int(k * 0.12 * sr):int(k * 0.12 * sr) + len(b)] += b * (0.7 ** k)
    return norm(out)
def bed(Ls, fc, mod=0.18): x = lp(rng.standard_normal(int(Ls * sr)), fc); t = T(Ls); return norm(x) * (0.6 + 0.4 * np.sin(2 * np.pi * mod * t)) * np.minimum(1, t / 1.0) * np.minimum(1, (Ls - t) / 1.0)
def crackle(Ls):
    x = lp(rng.standard_normal(int(Ls * sr)), 300) * 0.5; m = int(Ls * 40)
    for _ in range(m): i = rng.integers(0, len(x) - 2000); x[i:i + 600] += band(rng.standard_normal(600), 3000, 2000) * np.exp(-np.arange(600) / 120) * rng.random()
    t = T(Ls); return norm(x) * np.minimum(1, t / 0.6) * np.minimum(1, (Ls - t) / 0.8)

# ---- opening (same times as the page)
b1, b2, m0 = S(1) - 0.3, S(2) - 0.3, S(3) - 0.25
put(norm(lp(rng.standard_normal(int(0.5 * sr)), 80)) * np.linspace(0, 1, int(0.5 * sr)), 0, 0.5)
put(boom(), 0.35, 1.0); put(crack(), 0.35, 0.55)
rl = m0 - 0.35; roar = norm(band(rng.standard_normal(int(rl * sr)), 260, 260)) * (0.75 + 0.25 * np.sin(2 * np.pi * 1.7 * T(rl))) * np.minimum(1, T(rl) / 0.6) * np.minimum(1, (rl - T(rl)) / 0.4); put(roar, 0.35, 0.26)
put(whoosh(1.6, True), b1 - 0.5, 0.5, -0.3); put(whoosh(1.6, False), b2 - 0.5, 0.5, 0.3)
cuts = [m0] + [SUB(3, k) - 0.12 for k in (1, 2, 3)]; MI = S(4) - 0.3
for c in cuts: put(taiko(), c, 0.85); put(whoosh(0.5, True), c - 0.3, 0.3)
k = 0
while m0 + k / 7 < MI: put(tick(420 if k % 2 else 520), m0 + k / 7, 0.18, -0.2 if k % 2 else 0.2); k += 1
# ---- map intro
put(whoosh(0.8, False), MI - 0.3, 0.4)
for i in range(12): at = S(4) + 1.2 + i * 0.17; put(crack(0.4), at, 0.4, (i % 3 - 1) * 0.4); put(boom(1.0), at, 0.3)
put(taiko(1.8), S(5), 1.0); put(boom(2.0), S(5), 0.55); put(conch(2.8), S(5) + 0.05, 0.5)
put(whoosh(3.0, True), S(6) + 0.5, 0.3); put(chime(2.5), SUB(6, 2), 0.25)
T1 = SUB(7, 1) - 0.4; put(whoosh(1.6, True), T1 - 1.5, 0.5); put(boom(1.6), T1, 0.55)
# ---- 1. Somnath
put(bell(4, 520), T1 + 0.3, 0.4, -0.3); put(bell(4, 690), T1 + 2.2, 0.3, 0.3)
put(bed(S(9) - T1, 500), T1, 0.1)                                              # the sea
put(chime(3.0), SUB(8, 4) - 0.1, 0.35)                                          # the moon's glow comes back
H = [SUB(9, 2) + 0.1, SUB(9, 4) + 0.1, SUB(9, 4) + 0.9, SUB(9, 4) + 1.7]
for h, vol in zip(H, [1.0, 0.7, 0.7, 0.8]): put(boom(1.8), h, vol); put(crack(0.5), h, 0.4 * vol); put(taiko(), h, 0.5 * vol)
put(crackle(E(10) + 0.3 - H[0]), H[0], 0.16)
reb = SUB(11, 1) - 0.4; put(whoosh(2.2, True), reb - 0.4, 0.45); put(chime(3.0), reb + 1.2, 0.35); put(bell(4, 520), reb + 1.8, 0.35)
put(taiko(1.6), SUB(11, 4), 0.8)
put(bed(E(12) - S(12), 500), S(12), 0.1)
put(whoosh(2.5, False), SUB(12, 1) - 0.1, 0.5); put(crack(0.3), SUB(12, 1), 0.3)
# ---- every journey on the map: whoosh out, soft boom on the dive
num = [i for i, p in enumerate(P) if p["text"].startswith("नंबर")]
for a, b in zip(num, num[1:]):
    t0, t1 = E(b - 1) + 0.3, E(b) + 0.35
    if t1 > D: break
    put(whoosh(1.4, True), t0 - 0.2, 0.4); put(whoosh(1.4, True), t1 - 1.6, 0.4); put(boom(1.4), t1, 0.45); put(bell(3.5, 600), t1 + 0.2, 0.25)
st = np.stack([L, R], 1); st = st / max(1.0, abs(st).max() / 0.95)
w = wave.open(sys.argv[2], "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((st * 32767).astype(np.int16).tobytes()); w.close()
print("sfx", round(D, 1), "s")
