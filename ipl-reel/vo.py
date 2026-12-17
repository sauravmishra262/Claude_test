"""Generates the voiceover with Kokoro (offline TTS), one clip per line -> out/vo/*.wav + out/vo/timeline.json
Model files: kokoro-v1.0.onnx + voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx releases (model-files-v1.0).
Usage: python3 vo.py <model_dir> [voice] [speed] [lang] [out_dir]
  e.g. male Indian-English: python3 vo.py <model_dir> hm_omega 1.08 en-gb out/vo_male"""
import sys, json, os
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

# (id, text spoken, gap after in seconds)
LINES = [
    ("hook1", "IPL teams spend up to one hundred and twenty crore on players, every season.", 0.15),
    ("hook2", "So how do the owners still make crazy money?", 0.35),
    ("tv1", "Secret one: TV rights.", 0.1),
    ("tv2", "Broadcasters paid BCCI over forty-eight thousand crore, for five years of IPL", 0.12),
    ("tv3", "Half of it is shared among all ten teams. That's their biggest income!", 0.3),
    ("sp1", "Secret two: sponsors. Every inch of the jersey is rented out to brands.", 0.3),
    ("tk1", "Secret three: tickets. Seven packed home games, and the home team keeps most of the gate money.", 0.3),
    ("mr1", "Secret four: merch. Fans happily pay for jerseys, caps and flags.", 0.3),
    ("win1", "Secret five: winning. Champions take home twenty crore.", 0.15),
    ("win2", "And team values keep exploding. Gujarat Titans was bought for over five thousand crore!", 0.3),
    ("out1", "So IPL isn't just cricket. It's a money machine!", 0.12),
    ("out2", "Follow for more money secrets!", 0.6),
]

model_dir = sys.argv[1]
voice = sys.argv[2] if len(sys.argv) > 2 else "af_heart"
speed = float(sys.argv[3]) if len(sys.argv) > 3 else 1.1
lang = sys.argv[4] if len(sys.argv) > 4 else "en-us"
OUT = sys.argv[5] if len(sys.argv) > 5 else "out/vo"
k = Kokoro(os.path.join(model_dir, "kokoro-v1.0.onnx"), os.path.join(model_dir, "voices-v1.0.bin"))
os.makedirs(OUT, exist_ok=True)
t = 0.35  # small lead-in
timeline = []
for lid, text, gap in LINES:
    audio, sr = k.create(text, voice=voice, speed=speed, lang=lang)
    # trim leading/trailing near-silence
    a = np.abs(audio); idx = np.where(a > 0.01)[0]
    audio = audio[max(0, idx[0] - 400): idx[-1] + 1200]
    sf.write(f"{OUT}/{lid}.wav", audio, sr)
    d = len(audio) / sr
    timeline.append({"id": lid, "start": round(t, 3), "dur": round(d, 3), "text": text})
    t += d + gap
json.dump({"sr": sr, "total": round(t, 3), "lines": timeline}, open(f"{OUT}/timeline.json", "w"), indent=1)
for x in timeline: print(f'{x["id"]:6s} {x["start"]:6.2f} {x["dur"]:5.2f}')
print("total", round(t, 2))
