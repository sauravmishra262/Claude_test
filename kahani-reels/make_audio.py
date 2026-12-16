"""Generates an original, royalty-free soundtrack for a kahani reel:
a soft tanpura-like drone, a plucked pentatonic melody, chimes and sound
effects timed to the animation.

Usage: python3 make_audio.py <story> <out.wav>   (story: a key of STORIES below)"""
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
    "squirrel-ram-setu": dict(dur=43.0, moral=38.5,
                              chimes=[(0.25, 24), (12.6, 26), (31.6, 24), (32.9, 28), (34.2, 31), (36.2, 36)],
                              splashes=[round(8.0 + 2.4 * k + 1.68 + 0.7, 2) for k in range(6)]
                                       + [round(9.2 + 2.4 * k + 1.68 + 0.7, 2) for k in range(5)] + [18.0],
                              boings=[28.0], plops=[(20.5, 0.25), (23.0, 0.25)]),
}
CFG = STORIES[STORY]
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

# melody: major pentatonic (Sa Re Ga Pa Dha), gentle and folk-like
scale = [0, 2, 4, 7, 9, 12, 14, 16]
phrase = [5, 4, 3, 4, 2, 3, 1, 0, 2, 3, 4, 3, 2, 1, 2, 0]
beat = 0.5
MORAL = CFG["moral"]
for k in range(int((MORAL - 0.3 - 1.0) / beat)):
    step = phrase[k % len(phrase)]
    if k % 8 == 7:
        continue  # breathing space
    add(1.0 + k * beat, pluck(hz(scale[step] + 12), amp=0.16))
# moral section: brighter arpeggio
for k, s in enumerate([0, 2, 4, 5, 7, 5, 4, 5]):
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
