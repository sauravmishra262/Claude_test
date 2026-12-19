#!/usr/bin/env python3
"""Cut characters out of a character sheet on a white background.
usage: cutout.py <sheet.png> <outdir> <prefix>  -> <prefix>-1.png ... (row by row), each cropped, transparent."""
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as nd
src, out, pre = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
im = np.asarray(Image.open(src).convert("RGB")).astype(np.int16)
mn, mx = im.min(2), im.max(2)
cand = (mn > 232) & (mx - mn < 22)                       # white-ish, unsaturated
lab, n = nd.label(cand)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(border))
# big, very pure white holes inside a figure (between arm and body, inside a tail curl) are background too
sizes = nd.sum(np.ones_like(lab), lab, index=np.arange(n + 1))
pure = nd.mean(mn, lab, index=np.arange(n + 1))
holes = [i for i in range(1, n + 1) if i not in border and sizes[i] > 1800 and pure[i] > 247]
bg |= np.isin(lab, holes)
fg = ~bg
fg = nd.binary_opening(fg, iterations=1)
fg = nd.binary_erosion(fg, iterations=1)                 # trims the white fringe
# group into figures: merge pieces that are close together
grp, m = nd.label(nd.binary_dilation(fg, iterations=6))
objs = nd.find_objects(grp)
items = []
for i, sl in enumerate(objs, 1):
    part = (grp[sl] == i) & fg[sl]
    if part.sum() < 4000: continue
    items.append((sl, part))
# row-major order
H = im.shape[0]
items.sort(key=lambda it: (round(((it[0][0].start + it[0][0].stop) / 2) / (H / 3)), it[0][1].start))
alpha_full = nd.gaussian_filter(fg.astype(np.float32), 0.8)
for k, (sl, part) in enumerate(items, 1):
    y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
    a = alpha_full[y0:y1, x0:x1] * nd.binary_dilation(part, iterations=2)
    rgba = np.dstack([im[y0:y1, x0:x1].astype(np.uint8), (np.clip(a, 0, 1) * 255).astype(np.uint8)])
    p = 8; canvas = np.zeros((y1 - y0 + 2 * p, x1 - x0 + 2 * p, 4), np.uint8); canvas[p:-p, p:-p] = rgba
    Image.fromarray(canvas).save(f"{out}/{pre}-{k}.png")
    print(f"{pre}-{k}", x0, y0, x1 - x0, y1 - y0)
