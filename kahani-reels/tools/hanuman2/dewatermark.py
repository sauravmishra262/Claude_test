"""Remove the AI-image watermark star (bottom-right) from backgrounds that all share one size.
Usage: python3 tools/hanuman2/dewatermark.py <in_dir> <out_dir> name1 name2 ...   (JPGs, e.g. 1080x1920)
Finds the star from the images together, measures its transparency, reverses the blend, then smooths the hairline edge.
Needs opencv-python-headless and scipy. Box below fits 1080x1920 backgrounds made from 756x1344 images."""
import sys, cv2, numpy as np
from scipy import ndimage as nd
src, dst, names = sys.argv[1], sys.argv[2], sys.argv[3:]
x0, y0, x1, y1 = 800, 1630, 1020, 1850
I = [cv2.imread(f"{src}/{n}.jpg").astype(float) for n in names]
C = [im[y0:y1, x0:x1] for im in I]
D = np.mean([c.mean(2) - nd.median_filter(c.mean(2), 61) for c in C], 0)
lab, n = nd.label(D > 6); sz = nd.sum(D > 6, lab, range(1, n + 1)); k = np.argmax(sz) + 1
star = nd.binary_dilation(nd.binary_fill_holes(lab == k), iterations=5); mk = (star * 255).astype(np.uint8)
A = []
for c in C:
    B0 = cv2.inpaint(c.astype(np.uint8), mk, 9, cv2.INPAINT_TELEA).astype(float)
    A.append(((c - B0) / np.maximum(255 - B0, 20)).mean(2))
alpha = np.clip(np.median(A, 0), 0, 0.9); alpha[~star] = 0; alpha = cv2.GaussianBlur(alpha, (3, 3), 0)
ring = nd.binary_dilation(alpha > 0.05, iterations=3) & ~nd.binary_erosion(alpha > 0.05, iterations=4)
for nm, im, c in zip(names, I, C):
    a = alpha[..., None]; B = np.clip((c - 255 * a) / (1 - a), 0, 255).astype(np.uint8)
    B = cv2.inpaint(B, (ring * 255).astype(np.uint8), 4, cv2.INPAINT_TELEA)
    out = im.astype(np.uint8); out[y0:y1, x0:x1] = B
    cv2.imwrite(f"{dst}/{nm}.jpg", out, [cv2.IMWRITE_JPEG_QUALITY, 92])
