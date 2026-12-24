# Depth maps for the Gita images (Depth Anything V2 small, ONNX). Usage: python3 tools/gita_depth.py <model.onnx> g04 g14 ...
# Writes assets/gita/depth/gNN.png: 8-bit grey, white = near, same size as the image / 2.
import sys, numpy as np, onnxruntime as ort
from PIL import Image, ImageFilter
sess = ort.InferenceSession(sys.argv[1], providers=["CPUExecutionProvider"]); inp = sess.get_inputs()[0]
for n in sys.argv[2:]:
    im = Image.open(f"assets/gita/ai/{n}.jpg").convert("RGB"); W, H = im.size
    w, h = 518, 518   # the model takes a fixed 518x518 input: squash, then stretch the depth back
    x = np.asarray(im.resize((w, h), Image.BICUBIC), np.float32) / 255
    x = (x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]
    d = sess.run(None, {inp.name: x.transpose(2, 0, 1)[None].astype(np.float32)})[0].squeeze()
    d = (d - np.percentile(d, 1)) / (np.percentile(d, 99.5) - np.percentile(d, 1)); d = np.clip(d, 0, 1)
    out = Image.fromarray((d * 255).astype(np.uint8)).resize((W // 2, H // 2), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.5))
    out.save(f"assets/gita/depth/{n}.png"); print(n, w, h)
