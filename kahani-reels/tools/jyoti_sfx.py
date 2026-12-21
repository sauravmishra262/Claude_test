"""Sound design for the 12 Jyotirlinga opening sample (no voice): drone, boom, fire roar, whooshes, taiko hits, damru,
thunder per bolt, a conch on the title, temple bells and the sea.  python3 tools/jyoti_sfx.py <out.wav> [duration]"""
import sys, wave
import numpy as np
sr = 48000; D = float(sys.argv[2]) if len(sys.argv) > 2 else 32; n = int(D * sr); L = np.zeros(n); R = np.zeros(n); rng = np.random.default_rng(3)
T = lambda s: np.arange(int(s * sr)) / sr
def lp(x, fc):  # one-pole low-pass, run twice
    a = np.exp(-2 * np.pi * fc / sr); y = np.zeros_like(x); p = 0.0
    for _ in range(2):
        for i in range(len(x)): p = (1 - a) * x[i] + a * p; y[i] = p
        x = y.copy()
    return y
def band(x, f0, bw):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / sr); X *= np.exp(-((f - f0) / bw) ** 2); return np.fft.irfft(X, len(x))
def put(sig, at, vol=1.0, pan=0.0):
    i = int(max(0, at) * sr); j = min(n, i + len(sig)); s = sig[: j - i] * vol; L[i:j] += s * (1 - pan) ** 0.5 * 0.9; R[i:j] += s * (1 + pan) ** 0.5 * 0.9
def norm(x): return x / (abs(x).max() + 1e-9)
def boom(Ls=2.2):
    t = T(Ls); f = 55 * np.exp(-t * 2) + 30; x = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 1.6); x += 0.5 * band(rng.standard_normal(len(t)), 120, 120) * np.exp(-t * 4); return norm(x)
def crack(Ls=0.6):
    t = T(Ls); x = band(rng.standard_normal(len(t)), 2500, 2500) * np.exp(-t * 14); return norm(x)
def whoosh(Ls, up=True):
    t = T(Ls); m = len(t); x = rng.standard_normal(m); out = np.zeros(m); seg = 2048
    for k in range(0, m, seg // 2):
        u = k / m; fc = (300 + 3000 * u) if up else (3300 - 3000 * u); s = x[k:k + seg]
        if len(s) < 64: break
        w = np.hanning(len(s)); out[k:k + len(s)] += band(s * w, fc, fc * 0.6)
    return norm(out) * np.sin(np.linspace(0, np.pi, m)) ** 1.5
def taiko(Ls=1.4):
    t = T(Ls); f = 95 * np.exp(-t * 9) + 52; x = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 4.5); x += 0.35 * band(rng.standard_normal(len(t)), 400, 300) * np.exp(-t * 30); return norm(x)
def tick(f0=420):
    t = T(0.09); x = np.sin(2 * np.pi * f0 * t) * np.exp(-t * 55) + 0.4 * band(rng.standard_normal(len(t)), 1800, 900) * np.exp(-t * 80); return norm(x)
def conch(Ls=2.6):
    t = T(Ls); f0 = 233 * (1 + 0.04 * (1 - np.exp(-t * 6))) * (1 + 0.006 * np.sin(2 * np.pi * 5 * t)); ph = 2 * np.pi * np.cumsum(f0) / sr
    x = sum(a * np.sin(k * ph) for k, a in [(1, 1), (2, 0.55), (3, 0.35), (4, 0.2), (5, 0.12), (6, 0.06)])
    x += 0.08 * band(rng.standard_normal(len(t)), 1200, 900); env = np.minimum(1, t / 0.35) * np.minimum(1, (Ls - t) / 0.9); return norm(x) * env
def bell(Ls=4.0, f0=520):
    t = T(Ls); x = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * d) for r, a, d in [(1, 1, 0.9), (2.76, 0.5, 1.6), (5.4, 0.3, 2.6), (8.93, 0.15, 3.5)]); return norm(x) * np.minimum(1, t / 0.004)
# drone bed (D + A, soft, slow swell), all the way
t = np.arange(n) / sr; dr = sum(a * np.sin(2 * np.pi * f * t + p) for f, a, p in [(73.4, 1, 0), (110, 0.6, 1), (146.8, 0.35, 2), (220, 0.15, 3)])
dr *= (0.75 + 0.25 * np.sin(2 * np.pi * 0.11 * t)) * np.minimum(1, t / 0.4) * np.minimum(1, (D - t) / 1.5); L += 0.09 * dr; R += 0.09 * dr
# 1. pillar: rumble, boom + crack at 0.35, fire roar, whoosh up, whoosh down
put(norm(lp(rng.standard_normal(int(0.5 * sr)), 80)) * np.linspace(0, 1, int(0.5 * sr)), 0, 0.5)
put(boom(), 0.35, 1.0); put(crack(), 0.35, 0.55)
roar = norm(band(rng.standard_normal(int(6.9 * sr)), 260, 260)) * (0.75 + 0.25 * np.sin(2 * np.pi * 1.7 * T(6.9))); roar *= np.minimum(1, T(6.9) / 0.6) * np.minimum(1, (6.9 - T(6.9)) / 0.4); put(roar, 0.35, 0.28)
put(whoosh(1.6, True), 2.0, 0.5, -0.3); put(whoosh(1.6, False), 4.4, 0.5, 0.3)
# 2. montage: taiko on every cut, a damru roll under it
for c in [7.2, 8.7, 10.2, 11.7]: put(taiko(), c, 0.85); put(whoosh(0.5, True), c - 0.3, 0.3)
for k in range(int(6 * 14)): at = 7.2 + k / 14; put(tick(420 if k % 2 else 520), at, 0.22 * (0.7 + 0.3 * ((k % 4) == 0)), -0.2 if k % 2 else 0.2)
# 3. bolts on the map, then the title: taiko + conch
put(whoosh(0.8, False), 12.9, 0.4)
for i in range(12): at = 13.2 + 0.5 + 0.3 * i; put(crack(0.4), at, 0.45, (i % 3 - 1) * 0.4); put(boom(1.0), at, 0.35)
put(taiko(1.8), 17.1, 1.0); put(boom(2.0), 17.1, 0.6); put(conch(2.8), 17.15, 0.55)
put(whoosh(2.4, True), 18.6, 0.35); put(whoosh(2.4, True), 21.6, 0.5); put(boom(1.6), 24.0, 0.6); put(crack(), 24.0, 0.3)
# 4. Somnath: bells and the sea
put(bell(4, 520), 24.3, 0.45, -0.3); put(bell(4, 690), 27.2, 0.35, 0.3); put(tick(900), 27.2, 0.2)
sea = lp(rng.standard_normal(int(8 * sr)), 500); sea = norm(sea) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.18 * T(8))) * np.minimum(1, T(8) / 1.0); put(sea, 24.0, 0.12)
st = np.stack([L, R], 1); st = st / max(1.0, abs(st).max() / 0.95); w = wave.open(sys.argv[1], "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((st * 32767).astype(np.int16).tobytes()); w.close()
