# English voiceover with Kokoro TTS (kokoro-onnx). Phrases are placed at timestamps synced to
# video.html (given on the original 27 s timeline, multiplied by TS). Output: 44.1 kHz mono WAV.
# Indian-accented English: Kokoro's Hindi-speaker voices (hf_alpha female, hm_omega male) with en-gb phonemes.
# Usage: python3 voiceover_en.py <kokoro.onnx> <voices.bin> <out.wav> [TS] [voice] [lang]
import sys, wave
import numpy as np
from scipy.signal import resample_poly, butter, sosfilt
from kokoro_onnx import Kokoro
MODEL, VOICES, OUT = sys.argv[1:4]
TS = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
VOICE = sys.argv[5] if len(sys.argv) > 5 else 'hf_alpha'
LANG = sys.argv[6] if len(sys.argv) > 6 else 'en-gb'

SCRIPT = [  # (start, latest end, text) on the 27 s timeline
    (0.05, 1.30, "Your hundred-rupee chai..."),
    (1.45, 3.40, "is costing you one crore!"),
    (3.75, 4.60, "Inflation."),
    (4.60, 5.95, "Six percent, every year."),
    (6.06, 8.50, "One lakh rupees... becomes thirty-one thousand."),
    (8.65, 10.15, "The cure? Compounding."),
    (10.15, 12.55, "Three thousand a month, for thirty years..."),
    (12.55, 14.90, "becomes over one crore rupees!"),
    (15.15, 16.55, "Time beats timing."),
    (16.55, 18.80, "Start at twenty-five... or thirty-five?"),
    (18.85, 21.40, "Ten years late... two point three crore less."),
    (21.65, 22.95, "Don't just save money..."),
    (22.98, 23.95, "grow it!"),
    (23.80, 26.95, "Skip a few chais... start your S.I.P. today."),
]
tts = Kokoro(MODEL, VOICES)
SR = 44100
total = np.zeros(int(27.6 * TS * SR))
def synth(text, speed):
    y, sr = tts.create(text, voice=VOICE, speed=speed, lang=LANG)
    nz = np.where(np.abs(y) > 0.01)[0]
    y = y[max(0, nz[0] - 200): nz[-1] + 2000] if len(nz) else y
    return resample_poly(y, SR // 100, sr // 100) if sr != SR else y
for start, end, text in SCRIPT:
    start, slot, speed = start * TS, (end - start) * TS, 1.0
    y = synth(text, speed)
    while len(y) / SR > slot and speed < 1.15:   # speed up gently only if it overruns
        speed += 0.05; y = synth(text, speed)
    y = y / (np.abs(y).max() + 1e-9)
    i = int(start * SR); total[i:i + len(y)] += y[:len(total) - i]
    flag = '  <-- overruns' if len(y) / SR > slot else ''
    print(f"{start:6.2f}s  {len(y)/SR:4.2f}/{slot:4.2f}s  speed {speed:.2f}  {text}{flag}")
total = sosfilt(butter(2, 80, 'high', fs=SR, output='sos'), total)
total = np.tanh(total * 1.4) / np.tanh(1.4); total = total / np.abs(total).max() * 0.95
with wave.open(OUT, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((total * 32767).astype('<i2').tobytes())
