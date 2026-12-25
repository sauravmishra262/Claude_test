# Depth maps for any image folder (Depth Anything V2 small, ONNX, from the GitHub release fabio-sim/Depth-Anything-ONNX v2.0.0).
# Usage: python3 tools/depth_maps.py <model.onnx> <dir> name1 name2 ...  reads <dir>/<name>.jpg, writes <dir>/depth/<name>.png
# (8-bit grey, white = near, half size, slightly blurred).
import sys, numpy as np, onnxruntime as ort
from PIL import Image, ImageFilter
sess = ort.InferenceSession(sys.argv[1], providers=["CPUExecutionProvider"]); inp = sess.get_inputs()[0]; D = sys.argv[2]
for n in sys.argv[3:]:
    im = Image.open(f"{D}/{n}.jpg").convert("RGB"); W, H = im.size
    x = np.asarray(im.resize((518, 518), Image.BICUBIC), np.float32) / 255
    x = (x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]
    d = sess.run(None, {inp.name: x.transpose(2, 0, 1)[None].astype(np.float32)})[0].squeeze()
    d = (d - np.percentile(d, 1)) / (np.percentile(d, 99.5) - np.percentile(d, 1)); d = np.clip(d, 0, 1)
    Image.fromarray((d * 255).astype(np.uint8)).resize((W // 2, H // 2), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.5)).save(f"{D}/depth/{n}.png"); print(n)
