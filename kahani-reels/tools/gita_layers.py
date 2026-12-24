# Clean back layers for the living-image parallax: from each image, erase the front layer (and then the middle layer) and
# paint the background in behind them, so a moving character reveals real background instead of a smeared copy of itself.
# Usage: python3 tools/gita_layers.py g04:0.12,0.6 g14:0.38,0.38 ...   (depth thresholds between bg|mid|front)
# Writes assets/gita/layers/gNN-1.jpg (front erased) and gNN-0.jpg (front and middle erased).
import sys, numpy as np, cv2
for arg in sys.argv[1:]:
    n, th = arg.split(":"); t1, t2 = map(float, th.split(","))
    im = cv2.imread(f"assets/gita/ai/{n}.jpg"); H, W = im.shape[:2]
    d = cv2.resize(cv2.imread(f"assets/gita/depth/{n}.png", 0), (W, H)).astype(np.float32) / 255
    cur = im.copy()
    for t, tag in ((t2, "1"), (t1, "0")):
        m = (d > t - 0.03).astype(np.uint8) * 255
        m = cv2.dilate(m, np.ones((15, 15), np.uint8))   # erase a margin so no edge colour of the person is left behind
        small = cv2.resize(cur, (W // 3, H // 3), interpolation=cv2.INTER_AREA); ms = cv2.resize(m, (W // 3, H // 3), interpolation=cv2.INTER_NEAREST)
        fill = cv2.inpaint(small, ms, 9, cv2.INPAINT_TELEA); fill = cv2.resize(fill, (W, H), interpolation=cv2.INTER_CUBIC)
        fill = cv2.GaussianBlur(fill, (0, 0), 2.5)
        a = cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), 3)[..., None]
        cur = (cur * (1 - a) + fill * a).astype(np.uint8)
        cv2.imwrite(f"assets/gita/layers/{n}-{tag}.jpg", cur, [cv2.IMWRITE_JPEG_QUALITY, 90])
    print(n)
