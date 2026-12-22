"""Shorten long pauses in a voice recording (keeps every word and its speed).
python3 tools/tighten_pauses.py <in.wav> <out.wav> [max_pause=0.25] [noise_db=-35] [min_detect=0.3]
Each silence longer than min_detect is cut down to max_pause (its middle is removed with a 10 ms crossfade)."""
import re, subprocess, sys, wave
import numpy as np
src, dst = sys.argv[1:3]; MAXP = float(sys.argv[3]) if len(sys.argv) > 3 else 0.25
NDB = sys.argv[4] if len(sys.argv) > 4 else "-35"; MIND = float(sys.argv[5]) if len(sys.argv) > 5 else 0.3
err = subprocess.run(["ffmpeg", "-hide_banner", "-i", src, "-af", f"silencedetect=noise={NDB}dB:d={MIND}", "-f", "null", "-"], capture_output=True, text=True).stderr
sil = list(zip(map(float, re.findall(r"silence_start: ([\d.]+)", err)), map(float, re.findall(r"silence_end: ([\d.]+)", err))))
w = wave.open(src); sr, n, ch, sw = w.getframerate(), w.getnframes(), w.getnchannels(), w.getsampwidth(); assert sw == 2 and ch == 1
x = np.frombuffer(w.readframes(n), np.int16).astype(np.float32)
out, pos, X = [], 0, int(0.01 * sr); removed = 0
for a, b in sil:
    if b - a <= MAXP: continue
    keep = MAXP / 2; i, j = int((a + keep) * sr), int((b - keep) * sr)
    if j - i <= X: continue
    seg = x[pos:i].copy(); tail = x[j:j + X]
    if len(out) or True:
        fade = np.linspace(1, 0, X); seg[-X:] = seg[-X:] * fade + tail * (1 - fade)
    out.append(seg); pos = j + X; removed += (j - i) / sr
out.append(x[pos:]); y = np.concatenate(out)
o = wave.open(dst, "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(np.clip(y, -32768, 32767).astype(np.int16).tobytes()); o.close()
print(f"{n / sr:.2f} s -> {len(y) / sr:.2f} s (removed {removed:.1f} s of pause)")
