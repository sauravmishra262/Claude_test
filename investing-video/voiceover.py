# Hindi voiceover with Meta MMS-TTS (VITS). Each phrase is synthesised separately and
# placed at a timestamp synced to video.html. Output: 44.1 kHz mono WAV.
# Usage: python3 voiceover.py <vits_repo> <mms_hin_dir> <out.wav>
import sys, json, unicodedata, types, wave
import numpy as np, torch
from scipy.signal import resample_poly, butter, sosfilt
VITS, MODEL, OUT = sys.argv[1:4]
sys.modules['monotonic_align'] = types.ModuleType('monotonic_align')  # training-only dependency
sys.path.insert(0, VITS)
import utils, commons
from models import SynthesizerTrn

# (start time s, latest end s, text). Slots are tuned to land on the on-screen slams.
SCRIPT = [
    (0.05, 1.30, "आपकी सौ रुपये की चाय"),
    (1.30, 2.85, "आपको एक करोड़ की पड़ रही है"),
    (2.85, 3.45, "देखिए कैसे"),
    (3.80, 4.60, "महंगाई"),
    (4.65, 5.90, "हर साल छह प्रतिशत चुपचाप"),
    (5.95, 7.55, "बीस साल में एक लाख की कीमत"),
    (7.55, 8.45, "सिर्फ़ इकतीस हज़ार"),
    (8.65, 10.10, "इसका इलाज है कंपाउंडिंग"),
    (10.15, 12.50, "हर महीने तीन हज़ार की एस आई पी तीस साल तक"),
    (12.55, 14.90, "बन जाती है एक करोड़ से भी ज़्यादा"),
    (15.15, 16.50, "टाइमिंग नहीं टाइम ज़रूरी है"),
    (16.55, 18.90, "आरव ने पच्चीस में शुरू किया दिया ने पैंतीस में"),
    (18.95, 19.75, "दस साल की देरी"),
    (19.75, 21.40, "यानी दो करोड़ तीस लाख कम"),
    (21.65, 22.95, "पैसा सिर्फ़ बचाओ मत"),
    (22.98, 23.90, "बढ़ाओ"),
    (24.00, 26.80, "आज ही एस आई पी शुरू कीजिए पाँच सौ रुपये से भी"),
]
hps = utils.get_hparams_from_file(f"{MODEL}/config.json")
vocab = [l.rstrip('\n') for l in open(f"{MODEL}/vocab.txt", encoding='utf-8')]
sym = {s: i for i, s in enumerate(vocab)}
net = SynthesizerTrn(len(vocab), hps.data.filter_length // 2 + 1, hps.train.segment_size // hps.data.hop_length, **hps.model)
net.eval(); utils.load_checkpoint(f"{MODEL}/G_100000.pth", net, None)

def ids(text):
    text = unicodedata.normalize('NFD', text.lower())
    seq = [sym[c] for c in text if c in sym]
    return commons.intersperse(seq, 0) if hps.data.add_blank else seq

def synth(text, ls=1.0, seed=0):
    torch.manual_seed(seed)
    x = torch.LongTensor(ids(text)).unsqueeze(0)
    with torch.no_grad():
        y = net.infer(x, torch.LongTensor([x.size(1)]), noise_scale=0.5, noise_scale_w=0.7, length_scale=ls)[0][0, 0].numpy()
    nz = np.where(np.abs(y) > 0.02)[0]          # trim silence
    return y[max(0, nz[0] - 160): nz[-1] + 800] if len(nz) else y

SR_IN, SR = 16000, 44100
total = np.zeros(int(27.6 * SR)); report = []
for start, end, text in SCRIPT:
    slot = end - start; ls = 0.92                  # slightly brisk, energetic delivery
    y = synth(text, ls)
    while len(y) / SR_IN > slot and ls > 0.62:     # speed up only if it overruns its slot
        ls -= 0.04; y = synth(text, ls)
    y = resample_poly(y, 441, 160)
    y = y / (np.abs(y).max() + 1e-9)
    i = int(start * SR); total[i:i + len(y)] += y[:len(total) - i]
    report.append((start, round(len(y) / SR, 2), round(slot, 2), round(ls, 2), text))
# voice polish: remove rumble, add presence, gentle compression
total = sosfilt(butter(2, 90, 'high', fs=SR, output='sos'), total)
pres = sosfilt(butter(2, [2500, 6000], 'band', fs=SR, output='sos'), total)
total = np.tanh((total + 0.35 * pres) * 1.6) / np.tanh(1.6)
total = total / np.abs(total).max() * 0.95
with wave.open(OUT, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((total * 32767).astype('<i2').tobytes())
for r in report: print(*r)
