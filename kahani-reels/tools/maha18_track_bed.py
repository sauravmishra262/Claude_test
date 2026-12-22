"""Music bed for the Mahabharata 18-days video from the owner's 4 free tracks (YouTube Audio Library):
war1 / war2 for the battle days (alternating by day), sad for the deaths, divine for Krishna's moments.
Each track keeps playing from where it stopped last time (so a cue never restarts the same bar), loops with a
crossfade, and every cue change crossfades over 2.5 s. Tracks live in assets/mahabharata/music/ (not in git).

python3 tools/maha18_track_bed.py <timeline.json> <duration> <out.wav>
"""
import json, sys, wave
import numpy as np

SR = 44100
TL, dur, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
P = json.load(open(TL))["paras"]
n = int(dur * SR)
DIR = "assets/mahabharata/music/"

def load(name, rms_db):
    w = wave.open(DIR + name + ".wav"); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2) / 32768.0
    a = a[: len(a) - int(6 * SR)]                                  # drop the track's own fade-out tail
    return a * (10 ** (rms_db / 20) / np.sqrt((a ** 2).mean()))
TR = {"war1": load("war1", -27.5), "war2": load("war2", -27.5), "sad": load("sad", -27.5), "divine": load("divine", -28.5)}
POS = {k: 0 for k in TR}

# paragraph index -> mood (same story cues as the old score)
CUES = [(0, "epic"), (6, "war0"), (10, "tension"), (12, "divine"), (17, "epic"), (18, "war"), (23, "sad"), (25, "war"),
        (36, "tension"), (39, "divine"), (43, "war"), (50, "tension"), (52, "war"), (55, "sad"), (58, "war"),
        (69, "sad"), (71, "war"), (73, "sad"), (75, "war"), (82, "tension"), (87, "war"), (92, "sad"), (99, "tension"),
        (104, "war"), (107, "tension"), (113, "war"), (115, "divine"), (117, "war"), (118, "tension"), (126, "war"),
        (129, "sad"), (135, "epic"), (136, "war"), (145, "tension"), (146, "divine"), (149, "war"), (152, "night"),
        (156, "sad"), (159, "war"), (162, "tension"), (165, "sad"), (170, "epic"), (175, "war"), (179, "tension"),
        (181, "war"), (187, "epic"), (190, "sad"), (196, "war"), (202, "tension"), (206, "war"), (212, "sad"),
        (214, "night"), (218, "sad"), (223, "divine")]
DAYP = [i for i, p in enumerate(P) if p["text"].startswith("दिन ") and len(p["text"]) < 16]
def day_of(i): return sum(1 for d in DAYP if d <= i)
def pick(mood, day):            # (track, gain)
    if mood == "epic": return "war1", 1.0
    if mood == "war": return ("war1" if day % 2 else "war2"), 1.0
    if mood == "war0": return "war2", 0.7
    if mood == "tension": return ("war2" if day % 2 else "war1"), 0.55
    if mood == "night": return "sad", 0.8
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
