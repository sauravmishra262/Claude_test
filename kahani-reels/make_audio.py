"""Generates a royalty-free soundtrack for the Pyaasa Kauwa reel:
a soft tanpura-like drone, a plucked pentatonic melody, a chime on the idea
and the moral, and a 'plop' each time a pebble lands in the pot."""
import sys
import wave
import numpy as np

SR = 44100
DUR = 33.0
OUT = sys.argv[1] if len(sys.argv) > 1 else "pyaasa-kauwa.wav"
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

def plop(amp=0.6):
    n = np.arange(int(SR * 0.35)) / SR
    f = 900 * np.exp(-n * 18) + 180
    phase = 2 * np.pi * np.cumsum(f) / SR
    return amp * np.exp(-n * 14) * np.sin(phase)

# melody: major pentatonic (Sa Re Ga Pa Dha), gentle and folk-like
scale = [0, 2, 4, 7, 9, 12, 14, 16]
phrase = [5, 4, 3, 4, 2, 3, 1, 0, 2, 3, 4, 3, 2, 1, 2, 0]
beat = 0.5
for k in range(int((29.2 - 1.0) / beat)):
    step = phrase[k % len(phrase)]
    if k % 8 == 7:
        continue  # breathing space
    add(1.0 + k * beat, pluck(hz(scale[step] + 12), amp=0.16))
# moral section: brighter arpeggio
for k, s in enumerate([0, 2, 4, 5, 7, 5, 4, 5]):
    add(29.6 + k * 0.4, pluck(hz(scale[s] + 12), length=1.6, amp=0.2))

add(0.25, chime(hz(24)))
add(16.6, chime(hz(28)))
add(16.8, chime(hz(31)))
add(29.5, chime(hz(24)))
add(29.7, chime(hz(31)))

TRIP_START, TRIP_LEN = 19.0, 1.55
for i in range(4):
    add(TRIP_START + TRIP_LEN * (i + 0.85 + 0.0375) + 0.28, plop())
for x in (25.6, 26.2, 26.8):  # sips
    add(x, plop(0.3))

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
