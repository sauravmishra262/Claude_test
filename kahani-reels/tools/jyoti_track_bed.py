"""Music bed for the 12 Jyotirlinga long video from the owner's two flute tracks (Dec 2026):
calm flute for the temple stories, the faster track ("tabla" file) for the opening, the dramatic stories and the ending.

python3 tools/jyoti_track_bed.py <timeline.json> <duration> <out.wav>
"""
import json, sys, wave
import numpy as np

SR = 44100
TL, dur, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
P = json.load(open(TL))["paras"]
n = int(dur * SR)
DIR = "assets/mahabharata/music/"

def load(name, rms_db, head=0):
    w = wave.open(DIR + name + ".wav"); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2) / 32768.0
    a = a[int(head * SR): len(a) - int(6 * SR)]                                  # drop the track's own fade-out tail
    return a * (10 ** (rms_db / 20) / np.sqrt((a ** 2).mean()))
TR = {"war1": load("war1", -27.5), "war2": load("war2", -27.5), "sad": load("sad", -27.5), "divine": load("divine", -28.5),
      "flute": load("flute_calm", -28.5), "tabla": load("tabla", -29.5, head=7)}   # owner's 2 extra tracks (Dec 2026)
POS = {k: 0 for k in TR}

# paragraph index -> mood (12 Jyotirlinga v1 timeline)
# owner: tabla is right for the opening, the demon scenes and Ravana; divine for the grand moments; calm flute elsewhere
CUES = [(0, "fast"), (7, "calm"), (9, "divine"), (13, "calm"), (25, "fast"), (29, "calm"), (31, "fast"), (32, "calm"),
        (40, "fast"), (41, "calm"), (43, "divine"), (47, "calm"), (51, "divine"), (56, "calm"), (60, "divine"), (63, "calm")]
def day_of(i): return 0
def pick(mood, day): return {"calm": "flute", "fast": "tabla", "divine": "divine"}[mood], 1.0

XF = 2.5; LX = int(3 * SR)
def take(name, L):              # L samples from the track, continuing where it left off, looping with a crossfade
    a = TR[name]; res = np.zeros((L, 2)); k = 0
    while k < L:
        p = POS[name]; m = min(L - k, len(a) - p); res[k:k + m] = a[p:p + m]; k += m; POS[name] = p + m
        if POS[name] >= len(a):
            POS[name] = LX; f = min(LX, k, L - k)
            if f > 0:  # blend the loop seam
                r = np.linspace(0, 1, f)[:, None]; res[k - f:k] = res[k - f:k] * (1 - r) + a[:f] * r
    return res

bed = np.zeros((n + SR * 4, 2))
for ci, (pi, mood) in enumerate(CUES):
    a = P[pi]["start"] - 0.4; b = P[CUES[ci + 1][0]]["start"] - 0.4 if ci + 1 < len(CUES) else dur
    name, g = pick(mood, day_of(pi)); L = int((b - a + XF) * SR); x = take(name, L) * g
    POS[name] -= int(XF * SR)                                      # the overlap is heard once
    f = int(XF * SR); w = np.ones(L)
    if ci: w[:f] = np.linspace(0, 1, f)
    w[-f:] = np.linspace(1, 0, f)
    i = max(0, int((a - (XF / 2 if ci else 0)) * SR)); j = min(len(bed), i + L)
    bed[i:j] += (x * w[:, None])[: j - i]
    print(f"{a:7.1f} {mood:8s} day {day_of(pi):2d} -> {name} x{g}", flush=True)
bed = bed[:n]
fi = int(1.5 * SR); bed[:fi] *= np.linspace(0, 1, fi)[:, None]
fo = int(3 * SR); bed[-fo:] *= np.linspace(1, 0, fo)[:, None]
bed = np.clip(bed, -0.98, 0.98)
with wave.open(out, "wb") as wv:
    wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR)
    wv.writeframes((bed * 32767).astype(np.int16).tobytes())
print("wrote", out)
