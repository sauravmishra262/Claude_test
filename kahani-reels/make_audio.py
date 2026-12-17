"""Generates an original, royalty-free soundtrack for a kahani reel:
a soft tanpura-like drone, a plucked pentatonic melody, chimes and sound
effects timed to the animation.

Usage: python3 make_audio.py <story> <out.wav> [warp.json]   (story: a key of STORIES below)"""
import sys
import wave
import numpy as np

SR = 44100
STORY = sys.argv[1] if len(sys.argv) > 1 else "pyaasa-kauwa"
OUT = sys.argv[2] if len(sys.argv) > 2 else STORY + ".wav"
STORIES = {
    "pyaasa-kauwa": dict(dur=33.0, moral=29.5, chimes=[(0.25, 24), (16.6, 28), (16.8, 31)],
                         plops=[(19.0 + 1.55 * (i + 0.8875) + 0.28, 0.6) for i in range(4)] + [(x, 0.3) for x in (25.6, 26.2, 26.8)]),
    "monkey-crocodile": dict(dur=42.0, moral=37.5, chimes=[(0.25, 24), (25.7, 28), (25.9, 31)],
                             plops=[(10.7, 0.5), (12.1, 0.5)], splashes=[9.3, 19.5, 34.2], boings=[18.4, 33.2],
                             stings=[23.4]),
    "3d-test-squirrel": dict(dur=8.0, moral=7.0, chimes=[(0.2, 24), (0.45, 31)],
                             splashes=[5.5], boings=[3.4, 5.6, 6.2]),
    "2d-plus-test-squirrel": dict(dur=8.0, moral=7.0, chimes=[(0.2, 24), (0.45, 31), (3.05, 28)],
                                  splashes=[5.4], boings=[3.7, 5.6, 6.15]),
    "squirrel-ram-setu": dict(dur=44.0, moral=39.5,
                              chimes=[(0.25, 24), (0.5, 31), (4.0, 28), (13.0, 26), (31.8, 24), (33.1, 28), (34.4, 31), (36.3, 36)],
                              splashes=[10.78, 11.98, 13.18, 14.38, 15.58, 16.78, 17.98, 19.18, 20.38, 21.58, 22.78, 18.4],
                              boings=[28.0], plops=[(20.7, 0.25), (22.8, 0.25)]),
    # Hanuman's Journey to Lanka — the series ends each part on a cliffhanger card instead of a moral
    "hanuman-part1": dict(dur=42.0, moral=38.6, melody_end=34.6, moral_arp=False,
                          chimes=[(0.3, 24), (0.6, 31), (0.9, 28), (3.8, 28), (14.6, 31), (14.9, 36), (22.6, 24), (22.8, 28)],
                          whooshes=[(11.7, 0.6), (19.7, 0.6), (29.2, 1.0), (30.5, 0.8), (31.5, 1.6)],
                          rumbles=[(24.3, 3.2), (29.3, 1.2)], booms=[29.3], stings=[36.4],
                          sparkles=[(18.3, 1.0)], pulses=[(35.0, 38.6)]),
    "hanuman-part2": dict(dur=42.0, moral=38.4, melody_end=34.8, moral_arp=False,
                          chimes=[(0.25, 24), (3.8, 28), (19.5, 24), (19.7, 28), (19.9, 31), (26.8, 28)],
                          rumbles=[(0.2, 1.6), (7.4, 1.8), (11.6, 3.4)], stings=[0.5, 8.5, 35.3],
                          splashes=[7.6, 8.0], whooshes=[(3.7, 0.7), (16.3, 0.5), (17.25, 0.5), (22.7, 0.7), (26.7, 0.6), (30.9, 0.6)],
                          booms=[17.2], boings=[18.0], sparkles=[(15.4, 0.9), (33.2, 1.0)], pulses=[(35.2, 38.4)]),
    "hanuman-part3": dict(dur=41.5, moral=35.8,
                          chimes=[(0.25, 24), (0.5, 31), (3.8, 28), (31.9, 24), (32.1, 28), (32.3, 31)],
                          crackles=[(0.0, 3.8), (20.2, 3.4), (23.6, 5.0)], whooshes=[(3.7, 0.6), (7.5, 0.6), (19.5, 0.6), (23.05, 0.8), (28.5, 0.6), (29.0, 2.0), (31.7, 0.7)],
                          boings=[12.2, 13.0, 13.8], rumbles=[(15.7, 1.8)], booms=[15.9], stings=[16.0],
                          plops=[(24.0, 0.35), (24.85, 0.35), (25.7, 0.35), (26.55, 0.35), (27.4, 0.35)], splashes=[28.9],
                          sparkles=[(33.4, 1.0)]),
    "hanuman-leap-science": dict(dur=42.0, moral=38.6,
                          chimes=[(0.25, 24), (0.5, 31), (3.8, 28), (11.4, 31), (17.1, 24), (17.3, 28), (17.5, 31), (28.6, 36), (33.6, 31)],
                          whooshes=[(7.0, 0.9), (7.9, 0.6), (12.5, 0.6), (13.0, 1.0), (14.4, 1.0), (15.9, 1.1), (17.9, 1.0), (20.8, 1.6), (24.3, 0.6), (31.0, 0.6)],
                          splashes=[14.1, 15.5], rumbles=[(24.6, 4.0), (7.0, 0.8)], booms=[7.0, 31.5],
                          plops=[(8.5 + i * 0.145, 0.18) for i in range(20)] + [(31.4 + i * 0.25, 0.15) for i in range(9)],
                          sparkles=[(28.0, 1.2), (35.0, 1.0)]),
    "upi-free-money": dict(dur=50.0, moral=45.6,
                          chimes=[(0.25, 24), (1.1, 31), (1.25, 36), (4.0, 28), (12.55, 31), (12.7, 36), (17.5, 28), (22.5, 24), (23.2, 26), (23.9, 28),
                                  (29.6, 31), (33.0, 26), (41.4, 24), (41.6, 28), (41.8, 31)],
                          plops=[(4.15 + i * 0.2, 0.25) for i in range(8)] + [(14.9 + i * 0.18, 0.18) for i in range(6)] + [(19.8 + i * 0.16, 0.18) for i in range(6)]
                                + [(31.0 + i * 0.15, 0.18) for i in range(6)] + [(33.6 + i * 0.16, 0.15) for i in range(12)] + [(41.8 + i * 0.25, 0.15) for i in range(12)],
                          booms=[6.4], boings=[8.7, 9.1, 15.8, 20.6, 26.2, 30.6, 35.2],
                          whooshes=[(12.1, 0.5), (17.1, 0.5), (26.9, 0.5), (31.7, 0.5), (36.3, 0.6), (37.0, 3.0), (39.6, 0.9), (41.3, 0.5)],
                          crackles=[(27.5, 1.7)], sparkles=[(29.2, 1.0), (45.6, 1.2)]),
    # the 100-second Gita: a soft clock tick every second, a whoosh at every chapter
    "gita-100-seconds": dict(dur=100.0, moral=95.0,
                          chimes=[(0.25, 24), (0.5, 31), (5.0, 28), (11.0, 31), (55.0, 24), (55.3, 31), (90.0, 24), (90.2, 28), (90.4, 31), (92.4, 36)],
                          plops=[(5.0 + i, 0.07) for i in range(90)],
                          whooshes=[(4.9 + 5 * i, 0.4) for i in range(18)] + [(94.9, 0.6)],
                          booms=[55.1], rumbles=[(55.0, 3.0), (20.2, 1.6)], crackles=[(15.0, 5.0), (22.6, 2.2)],
                          sparkles=[(20.3, 1.2), (60.0, 1.0), (92.3, 1.6), (95.0, 1.2)], splashes=[26.6, 27.3, 28.0]),
}
CFG = dict(STORIES[STORY])
# optional time warp (a reel re-timed to a voiceover): a JSON list of [design_time, real_time] points
if len(sys.argv) > 3:
    import json
    PTS = json.load(open(sys.argv[3]))
    def W(x):
        for (d0, r0), (d1, r1) in zip(PTS, PTS[1:]):
            if x <= d1:
                return r0 + (x - d0) * (r1 - r0) / (d1 - d0)
        return PTS[-1][1] + x - PTS[-1][0]
    for k in ("dur", "moral", "melody_end"):
        if k in CFG:
            CFG[k] = W(CFG[k])
    for k in ("splashes", "boings", "stings", "booms"):
        CFG[k] = [W(x) for x in CFG.get(k, [])]
    for k in ("chimes", "plops", "whooshes", "rumbles", "sparkles", "crackles"):
        CFG[k] = [(W(x), v) for x, v in CFG.get(k, [])]
    CFG["pulses"] = [(W(x), W(y)) for x, y in CFG.get("pulses", [])]
DUR = CFG["dur"]
t = np.arange(int(SR * DUR)) / SR
mix = np.zeros_like(t)

SA = 146.83  # D3 as "Sa"
def hz(semi): return SA * 2 ** (semi / 12)

# drone: Sa + Pa + upper Sa, slow breathing
for f, a in [(SA, 0.10), (hz(7), 0.06), (hz(12), 0.05), (SA / 2, 0.07)]:
    for h, ha in [(1, 1), (2, 0.4), (3, 0.2), (4, 0.1)]:
        mix += a * ha * np.sin(2 * np.pi * f * h * t) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.2 * t + f))

def add(start, sig):
    i = int(start * SR)
    if i >= len(mix):
        return
    j = min(len(mix), i + len(sig))
    mix[i:j] += sig[: j - i]

def pluck(f, length=1.2, amp=0.22):
    n = np.arange(int(SR * length)) / SR
    env = np.exp(-n * 4.5) * (1 - np.exp(-n * 300))
    s = sum(np.sin(2 * np.pi * f * h * n) * (0.6 ** (h - 1)) for h in range(1, 6))
    return amp * env * s

def chime(f, amp=0.25):
    n = np.arange(int(SR * 2.0)) / SR
    env = np.exp(-n * 2.5)
    return amp * env * (np.sin(2 * np.pi * f * n) + 0.5 * np.sin(2 * np.pi * f * 2.76 * n) + 0.25 * np.sin(2 * np.pi * f * 5.4 * n))

def splash(amp=0.35):
    n = np.arange(int(SR * 0.6)) / SR
    noise = np.random.default_rng(1).standard_normal(len(n))
    noise = np.convolve(noise, np.ones(6) / 6, mode="same")
    return amp * noise * np.exp(-n * 7) * (1 - np.exp(-n * 200))

def boing(amp=0.35):
    n = np.arange(int(SR * 0.5)) / SR
    f = 220 + 500 * n + 40 * np.sin(2 * np.pi * 14 * n)
    return amp * np.exp(-n * 5) * np.sin(2 * np.pi * np.cumsum(f) / SR)

def sting(amp=0.3):
    n = np.arange(int(SR * 1.4)) / SR
    env = np.exp(-n * 2.2) * (1 - np.exp(-n * 80))
    return amp * env * sum(np.sin(2 * np.pi * hz(x) * n) for x in (-12, -11, -6))

def plop(amp=0.6):
    n = np.arange(int(SR * 0.35)) / SR
    f = 900 * np.exp(-n * 18) + 180
    phase = 2 * np.pi * np.cumsum(f) / SR
    return amp * np.exp(-n * 14) * np.sin(phase)

def whoosh(length=0.8, amp=0.32):
    n = np.arange(int(SR * length)) / SR
    noise = np.random.default_rng(7).standard_normal(len(n))
    out, lp = np.zeros_like(noise), 0.0
    cut = 0.04 + 0.5 * np.sin(np.pi * n / length) ** 2      # filter opens and closes = swish
    for i in range(len(noise)):
        lp += cut[i] * (noise[i] - lp)
        out[i] = lp
    return amp * 2.5 * out * np.sin(np.pi * n / length) ** 2

def rumble(length=2.0, amp=0.35):
    n = np.arange(int(SR * length)) / SR
    env = np.minimum(1, n / 0.4) * np.minimum(1, (length - n) / 0.6)
    f = 46 + 18 * n / length
    return amp * env * (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR))

def boom(amp=0.55):
    n = np.arange(int(SR * 1.2)) / SR
    f = 90 * np.exp(-n * 3) + 38
    noise = np.convolve(np.random.default_rng(3).standard_normal(len(n)), np.ones(40) / 40, mode="same")
    return amp * np.exp(-n * 3.5) * (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.6 * noise)

def sparkle(length=1.0, amp=0.12):
    out = np.zeros(int(SR * (length + 1.0)))
    for k in range(8):
        c = chime(hz([24, 28, 31, 36, 33, 28, 24, 19][k]), amp)
        i = int(k * length / 8 * SR)
        out[i:i + len(c)] += c[: len(out) - i]
    return out

def heartbeat(amp=0.4):
    n = np.arange(int(SR * 0.25)) / SR
    return amp * np.exp(-n * 22) * np.sin(2 * np.pi * 55 * n)

def crackle(length=2.0, amp=0.25):
    rng = np.random.default_rng(5)
    n = np.arange(int(SR * length)) / SR
    hiss = np.convolve(rng.standard_normal(len(n)), np.ones(3) / 3, mode="same") * 0.25
    pops = (rng.random(len(n)) > 0.9993) * rng.standard_normal(len(n)) * 4
    pops = np.convolve(pops, np.exp(-np.arange(200) / 30), mode="same")
    env = np.minimum(1, n / 0.3) * np.minimum(1, (length - n) / 0.5)
    return amp * env * (hiss + pops)

# melody: major pentatonic (Sa Re Ga Pa Dha), gentle and folk-like
scale = [0, 2, 4, 7, 9, 12, 14, 16]
phrase = [5, 4, 3, 4, 2, 3, 1, 0, 2, 3, 4, 3, 2, 1, 2, 0]
beat = 0.5
MORAL = CFG["moral"]
for k in range(int((CFG.get("melody_end", MORAL) - 0.3 - 1.0) / beat)):
    step = phrase[k % len(phrase)]
    if k % 8 == 7:
        continue  # breathing space
    add(1.0 + k * beat, pluck(hz(scale[step] + 12), amp=0.16))
# moral section: brighter arpeggio (or, for a cliffhanger, a rising "to be continued" motif)
end_notes = [0, 2, 4, 5, 7, 5, 4, 5] if CFG.get("moral_arp", True) else [0, 2, 3, 5, 7]
for k, s in enumerate(end_notes):
    add(MORAL + 0.1 + k * 0.4, pluck(hz(scale[s] + 12), length=1.6, amp=0.2))

for at, semi in CFG["chimes"] + [(MORAL, 24), (MORAL + 0.2, 31)]:
    add(at, chime(hz(semi)))
for at, a in CFG.get("plops", []):
    add(at, plop(a))
for at in CFG.get("splashes", []):
    add(at, splash())
for at in CFG.get("boings", []):
    add(at, boing())
for at in CFG.get("stings", []):
    add(at, sting())

for at, length in CFG.get("whooshes", []):
    add(at, whoosh(length))
for at, length in CFG.get("rumbles", []):
    add(at, rumble(length))
for at in CFG.get("booms", []):
    add(at, boom())
for at, length in CFG.get("sparkles", []):
    add(at, sparkle(length))
for at, length in CFG.get("crackles", []):
    add(at, crackle(length))
for a, b in CFG.get("pulses", []):
    x = a
    while x < b:
        add(x, heartbeat()); add(x + 0.28, heartbeat(0.28)); x += 1.0

# fade in/out and normalise
fade = np.minimum(1, t / 0.8) * np.minimum(1, (DUR - t) / 1.5)
mix *= fade
mix = mix / np.max(np.abs(mix)) * 0.85
pcm = (mix * 32767).astype(np.int16)
stereo = np.column_stack([pcm, pcm]).ravel()
with wave.open(OUT, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(stereo.tobytes())
print("wrote", OUT)
