"""Build a sound-effects track: a soft whoosh on every cut and an impact (boom + whoosh) on each hit.
python3 tools/sfx_track.py <times.json {cuts, hits, dur}> <out.wav>"""
import json, sys, wave
import numpy as np
d = json.load(open(sys.argv[1])); sr = 48000; n = int((d["dur"] + 1) * sr); out = np.zeros(n); rng = np.random.default_rng(7)
def whoosh(L=0.55, vol=0.25):
    m = int(L * sr); x = rng.standard_normal(m); X = np.fft.rfft(x); f = np.fft.rfftfreq(m, 1 / sr); X *= np.exp(-((f - 1600) / 1400) ** 2); x = np.fft.irfft(X, m)
    e = np.sin(np.linspace(0, np.pi, m)) ** 2; return vol * x / (abs(x).max() + 1e-9) * e
def boom(L=1.1, vol=0.9):
    m = int(L * sr); t = np.arange(m) / sr; f = 70 * np.exp(-t * 2.5) + 38; x = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 3.2)
    x += 0.25 * rng.standard_normal(m) * np.exp(-t * 18); return vol * x / abs(x).max()
def put(sig, at):
    i = int(max(0, at) * sr); j = min(n, i + len(sig)); out[i:j] += sig[: j - i]
for c in d["cuts"]:
    if not d.get("nowhoosh"): put(whoosh(), c - 0.12)
NOWH = d.get("nowhoosh")   # owner: whoosh/swipe sounds are unwanted on some reels
for h in d["hits"]:
    put(boom(), h)
    if not NOWH: put(whoosh(0.8, 0.45), h - 0.3)
out = np.clip(out, -1, 1); st = np.repeat((out * 32767).astype(np.int16)[:, None], 2, 1)
w = wave.open(sys.argv[2], "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes(st.tobytes()); w.close()
