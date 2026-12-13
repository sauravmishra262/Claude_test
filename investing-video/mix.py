# Mixes music + voiceover, ducking the music under the voice. Usage: mix.py music.wav vo.wav out.wav
import sys, wave, numpy as np
def rd(p):
    with wave.open(p) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32767
        return a.reshape(-1, w.getnchannels())
m, v = rd(sys.argv[1]), rd(sys.argv[2])[:, 0]
n = min(len(m), len(v)); m, v = m[:n], v[:n]
SR = 44100; win = int(0.03 * SR)
env = np.sqrt(np.convolve(v ** 2, np.ones(win) / win, 'same'))
active = (env > 0.02).astype(float)
k = int(0.25 * SR); active = np.convolve(active, np.ones(k) / k, 'same').clip(0, 1)  # smooth attack/release
duck = 1 - 0.6 * active                       # about -8 dB under the voice
out = m * 0.8 * duck[:, None] + v[:, None] * 0.75
out = np.tanh(out * 1.2); out = out / np.abs(out).max() * 0.92
with wave.open(sys.argv[3], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes())
