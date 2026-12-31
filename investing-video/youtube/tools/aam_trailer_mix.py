"""Sound for the 9:16 trailer: owner's voice clips + War2 (hook to the cut mango) then the fast flute, booms on the numbers.
python3 tools/aam_trailer_mix.py <hits.json {hits,dur,flute}> <out.wav>   (run from investing-video/youtube)"""
import json, subprocess, sys, numpy as np
SR = 48000; d = json.load(open(sys.argv[1])); out = sys.argv[2]; dur = d["dur"]; n = int(dur * SR)
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
def rms(a): return np.sqrt(np.mean(a ** 2)) + 1e-9
V = load("voiceover/finance-aam-ka-baag-trailer/voice.wav"); V = np.pad(V, ((0, max(0, n - len(V))), (0, 0)))[:n]
V *= 10 ** (-15 / 20) / rms(V[np.abs(V[:, 0]) > 0.01])        # speech at about -15 dB rms
war, flute = load("music/war2.mp3"), load("music/divine_fast_flute.mp3")
def lvl(a, db): return a * 10 ** (db / 20) / rms(a)
war, flute = lvl(war, -25), lvl(flute, -26)
bed = np.zeros((n, 2), np.float32); x = int((d["flute"] - 0.4) * SR); f = int(0.8 * SR)
w = np.concatenate([war] * 2)[:x + f].copy(); w[-f:] *= np.linspace(1, 0, f)[:, None]; bed[:x + f] += w
fl = np.concatenate([flute] * 2)[:n - x].copy(); fl[:f] *= np.linspace(0, 1, f)[:, None]; bed[x:] += fl
bed[-int(1.2 * SR):] *= np.linspace(1, 0, int(1.2 * SR))[:, None]
# gentle ducking: music down 5 dB while the voice speaks (smoothed envelope)
e = np.abs(V[:, 0]); k = int(0.25 * SR); env = np.convolve(e, np.ones(k) / k, "same"); env = np.clip(env / (env.max() * 0.15), 0, 1)
bed *= (1 - 0.44 * env)[:, None]
rng = np.random.default_rng(7)
def boom(L=1.1):
    m = int(L * SR); t = np.arange(m) / SR; fr = 70 * np.exp(-t * 2.5) + 38; s = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 3.2)
    s += 0.25 * rng.standard_normal(m) * np.exp(-t * 18); return (0.5 * s / abs(s).max()).astype(np.float32)
for h in d["hits"]:
    b = boom(); i = int(h * SR); j = min(n, i + len(b)); bed[i:j] += b[:j - i, None]
mix = np.clip(V + bed, -0.98, 0.98)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", out], input=mix.astype(np.float32).tobytes(), check=True)
