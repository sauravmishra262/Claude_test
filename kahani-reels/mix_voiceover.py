"""Fits a reel to a recorded voiceover.

Each voice line gets its own shot: the reel's shots (the "design" times) are stretched so that every
shot lasts as long as its line, the music is regenerated on the new timeline and ducked under the
voice, and an SRT file is written from the real voice timings.

Usage: python3 mix_voiceover.py voiceover/<story>.json <out_dir>
Writes <out_dir>/warp.json, <story>.srt, <story>-vo-mix.wav and prints the warp points for the page.
The voice lines' spans (start/end seconds in the voice file) are found with ffmpeg silencedetect."""
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

SR = 44100
LEAD, GAP, TAIL, MIN_K = 0.12, 0.35, 1.2, 0.8   # voice starts LEAD after its shot; GAP of breath after it

cfg = json.load(open(sys.argv[1]))
out = Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
here = Path(__file__).parent
D, lines = cfg["design"], cfg["lines"]
assert len(D) == len(lines) + 1

# 1. new shot boundaries: each shot is as long as its line (never squeezed below MIN_K of the design)
R, place = [0.0], []
for i, ln in enumerate(lines):
    dur = ln["span"][1] - ln["span"][0]
    lead = 0.15 if i == 0 else LEAD
    length = max(lead + dur + (TAIL if i == len(lines) - 1 else GAP), MIN_K * (D[i + 1] - D[i]))
    place.append(R[-1] + lead)
    R.append(round(R[-1] + length, 3))
warp = [[d, r] for d, r in zip(D, R)]
json.dump(warp, open(out / "warp.json", "w"))

# 2. SRT from where each line is actually spoken
def ts(x):
    ms = int(round(x * 1000)); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
with open(out / f"{cfg['story']}.srt", "w") as f:
    for i, (ln, p) in enumerate(zip(lines, place)):
        f.write(f"{i + 1}\n{ts(p)} --> {ts(p + ln['span'][1] - ln['span'][0] + 0.15)}\n{ln['text']}\n\n")

# 3. voice track on the new timeline
def read(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64) / 32768
vo = read(here / cfg["voice"])
total = R[-1]
voice = np.zeros(int(total * SR) + SR)
for ln, p in zip(lines, place):
    a, b = int((ln["span"][0] - 0.04) * SR), int((ln["span"][1] + 0.08) * SR)
    seg = vo[max(0, a):b].copy()
    fade = int(0.02 * SR); seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
    at = int(p * SR) - 0.04 * SR
    at = int(max(0, at)); voice[at:at + len(seg)] += seg
voice = voice[:int(total * SR)]
voice *= 0.9 / np.max(np.abs(voice))

# 4. music on the same timeline, ducked under the voice
subprocess.run([sys.executable, str(here / "make_audio.py"), cfg["story"], str(out / "music.wav"), str(out / "warp.json")], check=True)
music = read(out / "music.wav")
music = np.pad(music, (0, max(0, len(voice) - len(music))))[:len(voice)]
win = int(0.05 * SR)
env = np.sqrt(np.convolve(voice ** 2, np.ones(win) / win, mode="same"))
talking = (env > 0.02).astype(float)
k = int(0.25 * SR)                                                          # smooth the ducking in and out
talking = np.convolve(talking, np.ones(k) / k, mode="same").clip(0, 1)
duck = 1 - 0.68 * talking                                                   # about -10 dB under the voice
mix = voice + music * 0.55 * duck
mix *= 0.89 / np.max(np.abs(mix))
pcm = (mix * 32767).astype(np.int16)
with wave.open(str(out / f"{cfg['story']}-vo-mix.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(np.column_stack([pcm, pcm]).ravel().tobytes())
print("warp", json.dumps(warp))
print("duration", total)
