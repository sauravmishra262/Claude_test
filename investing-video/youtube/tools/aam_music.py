"""Music bed for the mango story from the owner's YouTube Audio Library tracks (music/, not in git).
python3 tools/aam_music.py <voice.wav> <out_mix.wav>
Sections follow the chapters; tracks loop if needed; 2 s crossfades; music sits ~10 dB under the voice with gentle ducking."""
import subprocess, sys, numpy as np, os
SR = 44100
voice, out = sys.argv[1], sys.argv[2]
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
def rms_db(a): return 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)
V = load(voice); total = len(V) / SR + 1.3
T = {k: load(f"music/{f}") for k, f in [("calm", "calm_flute.mp3"), ("fast", "divine_fast_flute.mp3"), ("war", "war2.mp3")]}
for k in T: T[k] *= 10 ** ((-33 - rms_db(T[k])) / 20)          # every track to the same loudness
# (start, end, track, gain dB)
SEC = [(0, 22.35, "war", -4), (22.35, 137.92, "calm", 0), (137.92, 242.76, "war", 0), (242.76, 468.57, "fast", -1), (468.57, total, "calm", 0)]
X = 2.0; bed = np.zeros((int(total * SR) + SR, 2), np.float32)
for i, (a, b, k, gdb) in enumerate(SEC):
    s0 = max(0, a - X / 2); s1 = min(total, b + X / 2); n = int((s1 - s0) * SR)
    src = T[k]; seg = np.concatenate([src] * (n // len(src) + 2))[:n] * 10 ** (gdb / 20)
    env = np.ones(n, np.float32); f = int(X * SR)
    if i > 0: env[:f] = np.linspace(0, 1, f)
    if i < len(SEC) - 1: env[-f:] = np.linspace(1, 0, f)
    else: env[-int(2.5 * SR):] = np.linspace(1, 0, int(2.5 * SR))
    bed[int(s0 * SR):int(s0 * SR) + n] += seg * env[:, None]
tmp = out + ".bed.wav"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", tmp], input=bed.tobytes(), check=True)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", voice, "-i", tmp, "-filter_complex",
    f"[0:a]aresample={SR},pan=stereo|c0=c0|c1=c0,apad=pad_dur=1.3,asplit=2[v][sc];[1:a]volume=1.0[b];"
    "[b][sc]sidechaincompress=threshold=0.05:ratio=2:attack=60:release=600[bd];"
    f"[v][bd]amix=inputs=2:duration=first:normalize=0,afade=t=out:st={total - 1.6:.2f}:d=1.4,alimiter=limit=0.95[m]", "-map", "[m]", out], check=True)
os.remove(tmp)
