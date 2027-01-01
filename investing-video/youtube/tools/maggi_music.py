"""Music + voice mix for the two "पहाड़ों वाली मैगी" long videos from the owner's tracks (investing-video/youtube/music/, not in git).
python3 tools/maggi_music.py <voice.wav> <timeline.json> <yatra|cafe> <out.wav>     (run from investing-video/youtube)
Tracks at -33 dB rms (the level the owner accepted on the mango video), 2 s crossfades, gentle ducking under the voice (done in numpy,
no ffmpeg asplit graph, which can stall near the end), fade-out over the tail."""
import json, subprocess, sys, numpy as np
SR = 44100
voice, tlp, which, out = sys.argv[1:5]
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
def rms_db(a): return 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)
TL = json.load(open(tlp)); B = lambda i: TL["paras"][i]["start"]
total = TL["duration"] + 2.5; N = int(total * SR)
V = load(voice); V = np.pad(V, ((0, max(0, N - len(V))), (0, 0)))[:N]
T = {k: load(f"music/{f}") for k, f in [("calm", "calm_flute.mp3"), ("fast", "divine_fast_flute.mp3"), ("war", "war2.mp3")]}
for k in T: T[k] *= 10 ** ((-33 - rms_db(T[k])) / 20)
SEC = {  # (start, end, track, gain dB) by chapter
    "yatra": [(0, B(4), "fast", -1), (B(4), B(50), "calm", 0), (B(50), B(60), "war", -1), (B(60), total, "fast", -1)],
    "cafe": [(0, B(3), "war", -3), (B(3), B(34), "calm", 0), (B(34), B(50), "war", -1), (B(50), total, "fast", -1)],
}[which]
X = 2.0; bed = np.zeros((N + SR, 2), np.float32)
for i, (a, b, k, gdb) in enumerate(SEC):
    s0 = max(0, a - X / 2); s1 = min(total, b + X / 2); n = int((s1 - s0) * SR)
    src = T[k]; seg = np.concatenate([src] * (n // len(src) + 2))[:n] * 10 ** (gdb / 20)
    env = np.ones(n, np.float32); f = int(X * SR)
    if i > 0: env[:f] = np.linspace(0, 1, f)
    if i < len(SEC) - 1: env[-f:] = np.linspace(1, 0, f)
    else: env[-int(2.5 * SR):] = np.linspace(1, 0, int(2.5 * SR))
    bed[int(s0 * SR):int(s0 * SR) + n] += seg * env[:, None]
bed = bed[:N]
e = np.abs(V).mean(axis=1); k = int(0.3 * SR); envv = np.convolve(e, np.ones(k) / k, "same"); envv = np.clip(envv / (np.percentile(envv, 95) * 0.5 + 1e-9), 0, 1)
bed *= (1 - 0.3 * envv)[:, None]          # about -3 dB under speech
mix = V + bed; mix /= max(1.0, np.abs(mix).max() / 0.97)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", out], input=mix.astype(np.float32).tobytes(), check=True)
print("mix", round(total, 2), "s; voice", round(rms_db(V[np.abs(V[:, 0]) > 0.01]), 1), "dB; bed", round(rms_db(bed), 1), "dB")
