# Synthesises an original 120 BPM soundtrack + SFX synced to video.html.
import numpy as np, wave, sys
TS = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0   # time stretch: 30/27 slows the 27s cut to 30s
MUSIC = not (len(sys.argv) > 3 and sys.argv[3] == 'sfx')  # 'sfx' = sound effects only, no music
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 27.6 * TS; N = int(SR * DUR)
L = np.zeros(N); R = np.zeros(N)
rs = np.random.default_rng(3)
def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR); j = min(N, i + len(sig))
    if j <= i: return
    s = sig[:j - i] * gain
    L[i:j] += s * np.sqrt((1 - pan) / 2) * 1.414; R[i:j] += s * np.sqrt((1 + pan) / 2) * 1.414
def tt(d): return np.arange(int(d * SR)) / SR
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)

def kick():
    t = tt(0.45); f = 45 + 110 * np.exp(-t * 28); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 7) + 0.3 * np.exp(-t * 300) * rs.standard_normal(len(t))
def clap():
    t = tt(0.25); n = bp(rs.standard_normal(len(t)), 900, 3500)
    env = sum(np.exp(-np.clip(t - d, 0, None) * 60) * (t >= d) for d in (0, 0.012, 0.024)) / 2
    return n * env
def hat(): t = tt(0.06); return hp(rs.standard_normal(len(t)), 7000) * np.exp(-t * 70)
def pluck(f, d=0.9, bright=0.5):  # Karplus-Strong, a little sitar-like buzz
    n = int(SR / f); buf = rs.uniform(-1, 1, n); out = np.zeros(int(d * SR))
    for i in range(len(out)):
        out[i] = buf[i % n]; buf[i % n] = 0.996 * (bright * buf[i % n] + (1 - bright) * buf[(i + 1) % n])
    out = np.tanh(out * 1.8) * np.exp(-tt(d) * 2.5)
    return out
def bass(f, d=0.24):
    t = tt(d); s = 2 * (t * f % 1) - 1; s = lp(s, 300)
    return (s + 0.6 * np.sin(2 * np.pi * f * t)) * np.minimum(1, t * 200) * np.exp(-t * 6)
def boom():
    t = tt(1.4); f = 35 + 60 * np.exp(-t * 6)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3) + lp(rs.standard_normal(len(t)), 1500) * np.exp(-t * 12) * 0.6
def chime(base=1046.5):
    t = tt(1.8); s = sum(a * np.sin(2 * np.pi * base * r * t) * np.exp(-t * k) for r, a, k in ((1, 1, 2.5), (2.76, .5, 4), (5.4, .25, 7), (2, .4, 3)))
    return s
def ding(f): t = tt(0.3); return (np.sin(2*np.pi*f*t) + .4*np.sin(2*np.pi*f*2.7*t)) * np.exp(-t * 14)
def whoosh(d=0.55):
    t = tt(d + 0.25); n = rs.standard_normal(len(t)); env = np.where(t < d, (t / d) ** 2, np.exp(-(t - d) * 18))
    out = np.zeros_like(n); seg = 1024
    for i in range(0, len(n), seg):
        fc = 300 + 7000 * min(1, i / SR / d); out[i:i+seg] = bp(n[i:i+seg+2048], fc * 0.6, min(fc * 1.6, 20000))[:len(out[i:i+seg])]
    return out * env
def glitch():
    t = tt(0.5); f = np.repeat(rs.uniform(150, 1500, 25), len(t) // 25 + 1)[:len(t)]
    return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (rs.random(len(t)) > 0.3) * np.exp(-t * 5) * 0.5

beat = 0.5 * TS
CH = [(130.81, 65.41), (110.0, 55.0), (87.31, 87.31 / 2 * 2), (98.0, 49.0)]  # C Am F G (pluck ref, bass)
scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99]  # Bhoopali: S R G P D
mel = rs.integers(0, len(scale), 200)
transitions = [x * TS for x in (3.5, 8.5, 15.0, 21.5)]
for b in (range(54) if MUSIC else []):
    t = b * beat; st = t / TS; bar = int(st // 2) % 4; S2 = 3.5 <= st < 8.5
    pre = any(T - beat <= t < T for T in transitions)
    if not pre and (not S2 or b % 2 == 0) and st < 26.5: add(kick(), t, 0.9)
    if b % 2 == 1 and not pre and st < 26.5: add(clap(), t, 0.35, 0.1)
    add(hat(), t + beat / 2, 0.18, 0.4); add(hat(), t, 0.08, -0.4)
    bf = CH[bar][1]
    for k in (0, beat / 2):
        if st + k / TS < 26.5: add(bass(bf * (2 if S2 else 1) if bar != 2 else 43.65, 0.24 * TS), t + k + 0.02, 0.45 if not S2 else 0.3)
    # melody: 8th notes, sparser in the inflation scene
    for k in (0, beat / 2):
        idx = b * 2 + (1 if k else 0)
        if st + k / TS > 26.4: continue
        if S2 and idx % 3: continue
        if rs.random() < 0.25: continue
        f = scale[mel[idx]] * (0.5 if S2 else 1)
        add(pluck(f, 0.8, 0.5), t + k, 0.22, rs.uniform(-0.5, 0.5))
# tanpura drone (Sa-Pa)
t = tt(DUR)
drone = sum(np.sin(2*np.pi*f*h*t + h) / h**1.3 for f in (130.81, 196.0, 65.41) for h in range(1, 7))
drone *= 0.5 + 0.5 * np.sin(2 * np.pi * 0.5 * t) ** 2
drone = lp(drone, 2500) * 0.035 * np.minimum(1, t / 0.3) * np.clip((DUR - t) / 1.0, 0, 1)
if MUSIC: L += drone; R += drone
# SFX
for T in transitions: add(whoosh(0.55 * TS), T - 0.55 * TS, 0.35)
for T, g in ((0.0, 0.7), (1.3, 1.0), (4.0, 0.6), (7.8, 0.4), (13.5, 0.7), (19.5, 0.9), (23.0, 1.0)): add(boom(), T * TS, g)
for T in (x * TS for x in (1.3, 13.5, 23.0)):
    add(chime(1046.5), T, 0.25, -0.2); add(chime(1567.98), T + 0.08, 0.15, 0.2)
    for k in range(10): add(ding(rs.uniform(2200, 4200)), T + 0.1 + rs.uniform(0, 0.9), 0.12, rs.uniform(-0.8, 0.8))
add(glitch(), 4.0 * TS, 0.25)
# chai callback card pop + strike-through
add(boom(), 23.7 * TS, 0.45); add(chime(1318.5), 23.7 * TS, 0.3); add(whoosh(0.2), 24.1 * TS - 0.2, 0.25)
for k in range(28): add(ding(3000 + k * 40), (9.3 + k * 0.15) * TS, 0.05, 0.3)   # counter ticks
# final sustained chord
for f in ((261.63, 329.63, 392.0, 523.25) if MUSIC else ()): add(pluck(f, 2.5, 0.7), 26.0 * TS + 0.04 * scale.index(f), 0.25)
mix = np.stack([L, R], 1); mix = np.tanh(mix * 1.1); mix /= np.abs(mix).max() / 0.89
fade = np.clip((DUR - np.arange(N) / SR) / 0.8, 0, 1)[:, None]; mix *= fade
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
