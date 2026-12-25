"""Music bed for the Bhagavad Gita 15-min video from the owner's 4 free tracks (same as the Mahabharata video):
divine for the teaching, war for the battlefield and the Vishwaroop, sad for Arjuna's grief. Same engine as tools/maha18_track_bed.py.

python3 tools/gita15_track_bed.py <timeline.json> <duration> <out.wav>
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

# paragraph index -> mood
CUES = [(0, "epic"), (5, "divine"), (8, "war0"), (11, "sad"), (15, "divine"), (31, "tension"), (35, "divine"), (52, "divine2"),
        (57, "tension"), (63, "divine"), (76, "tension"), (79, "epic"), (84, "divine"), (97, "tension"), (105, "divine"),
        (114, "tension"), (116, "divine"), (124, "divine"), (134, "epic"), (139, "divine")]
import os
if os.environ.get('O2N'):
    # v2 voice: cues by v2 paragraph index. calm = the owner's calm flute (soul, meditation, bhakti, moksha, ending).
    # The owner's tabla track was tried on karma yoga / vibhuti / gunas / food and rejected ("not sounding right"): not used.
    CUES = [(0, "epic"), (7, "divine"), (12, "war0"), (15, "sad"), (19, "calm"), (28, "divine"), (35, "tension"), (39, "divine"),
            (43, "calm"), (56, "divine2"), (61, "tension"), (67, "divine"), (81, "tension"), (84, "epic"),
            (90, "calm"), (103, "tension"), (111, "divine"), (120, "tension"), (122, "divine"), (130, "calm"),
            (134, "divine"), (140, "epic"), (146, "calm")]
DAYP = [i for i, p in enumerate(P) if p["text"].startswith("अध्याय ") and len(p["text"]) < 40]
def day_of(i): return sum(1 for d in DAYP if d <= i)
def pick(mood, day):            # (track, gain)
    if mood == "epic": return "war1", 1.0
    if mood == "war0": return "war2", 0.7
    if mood == "tension": return "war2", 0.45
    if mood == "divine2": return "sad", 0.75
    if mood == "calm": return "flute", 1.0
    return mood, 1.0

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
