"""Cut the trailer's voice from the long video's recording.
python3 tools/aam_trailer_voice.py  -> voiceover/finance-aam-ka-baag-trailer/{voice.wav,timeline.json}"""
import json, subprocess, numpy as np
SR = 48000
SRC = "voiceover/finance-aam-ka-baag/finance-aam-ka-baag-voice.wav"
TL = json.load(open("voiceover/finance-aam-ka-baag/finance-aam-ka-baag-timeline.json"))["lines"]
PICK = [1, 2, 3, 4, 59, 6, 7, 64, 69, 70, 71, 75, 99, 103, 123]   # line numbers (1-based) in trailer order
GAP = {4: .25, 7: .2, 64: .25, 75: .15, 99: .2, 103: .15}          # extra silence after a line
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", SRC, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
V = np.frombuffer(raw, np.float32)
out, lines, t = [], [], 0.0
for n in PICK:
    L = TL[n - 1]; a, b = max(0, L["start"] - .06), L["end"] + .12
    seg = V[int(a * SR):int(b * SR)].copy(); f = int(.02 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    lines.append({"n": n, "start": round(t + L["start"] - a, 3), "end": round(t + L["end"] - a, 3), "text": L["text"]})
    out.append(seg); t += len(seg) / SR
    g = .08 + GAP.get(n, 0); out.append(np.zeros(int(g * SR), np.float32)); t += g
y = np.concatenate(out)
d = "voiceover/finance-aam-ka-baag-trailer/"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", d + "voice.wav"], input=y.tobytes(), check=True)
json.dump({"lines": lines, "voice_end": round(t, 3)}, open(d + "timeline.json", "w"), ensure_ascii=False, indent=1)
for l in lines: print(l["n"], l["start"], l["end"], l["text"][:40])
print("voice", round(t, 2))
