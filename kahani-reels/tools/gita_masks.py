# Wind masks for the Gita images: only cloth of a chosen colour inside a box moves, and it moves more the farther it is
# from where it is tied. Writes assets/gita/mask/gNN.png (grey, white = full wind), half the image size.
# MASKS[name] = list of (box x0, y0, x1, y1 in 0..1, colour key, anchor (x, y) where the cloth is tied, ramp length)
import numpy as np
from scipy import ndimage
from PIL import Image, ImageFilter
MASKS = {
    "g04": [((0.19, 0.0, 0.45, 0.25), "red", (0.2, 0.0), 0.28)],   # Hanuman flag on the chariot, tied at the pillar
}
def key(a, k):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    if k == "red": return (r - np.maximum(g, b) > 0.22) & (r > 0.35)
    if k == "saffron": return (r > 0.6) & (g > 0.25) & (g < 0.6) & (b < 0.3)
    return np.ones(r.shape, bool)
for n, L in MASKS.items():
    im = Image.open(f"assets/gita/ai/{n}.jpg").convert("RGB"); W, H = im.size; im = im.resize((W // 2, H // 2)); w, h = im.size
    a = np.asarray(im, np.float32) / 255; ys, xs = np.mgrid[0:h, 0:w]; u, v = xs / w, ys / h; out = np.zeros((h, w), np.float32)
    for (x0, y0, x1, y1), k, (ax, ay), ln in L:
        m = key(a, k) & (u >= x0) & (u <= x1) & (v >= y0) & (v <= y1)
        lb, nl = ndimage.label(m); sz = ndimage.sum(m, lb, range(1, nl + 1)); m = lb == (1 + int(np.argmax(sz)))   # the cloth itself: biggest piece only
        mi = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.MinFilter(25))   # fill the gold figure inside
        mi = mi.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(4))   # a margin of sky so the edge can flutter outward
        ramp = np.clip(np.hypot((u - ax) * 1.78, v - ay) / ln, 0, 1) ** 1.3
        out = np.maximum(out, np.asarray(mi, np.float32) / 255 * ramp * ((u >= x0 - 0.01) & (u <= x1 + 0.03)))
    Image.fromarray((out * 255).astype(np.uint8)).save(f"assets/gita/mask/{n}.png"); print(n)
