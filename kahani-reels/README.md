# Kahani Reels

Animated short story reels (Hindi and English): vertical 1080×1920 MP4s, ready for Instagram Reels, YouTube Shorts and WhatsApp Status.

| Reel | Story | Length |
|------|-------|--------|
| `out/pyaasa-kauwa-reel.mp4` | प्यासा कौआ (The Thirsty Crow): moral "जहाँ चाह, वहाँ राह" | 33 s |
| `out/monkey-crocodile-reel.mp4` | The Monkey & the Crocodile (Panchatantra, English): moral "Keep calm, think smart!" | 42 s |
| `out/squirrel-ram-setu-reel.mp4` | The Little Squirrel of Ram Setu (Ramayana, English): moral "No help is too small!" | 43 s |

## How it works
- `pyaasa-kauwa.html`, `monkey-crocodile.html`, `squirrel-ram-setu.html`: each reel is an SVG scene animated by `render(t)`. Open it in a browser for a live, looping preview.
- `make_audio.py`: makes an original soundtrack (drone, plucked melody, chimes, pebble "plops") with numpy.
- `render.js`: steps through time frame by frame in headless Chromium (Playwright) and encodes the frames with ffmpeg.

```bash
python3 make_audio.py monkey-crocodile audio.wav      # or: pyaasa-kauwa, squirrel-ram-setu
node render.js monkey-crocodile.html out/monkey-crocodile-reel.mp4 --audio audio.wav
# quick check frames:
node render.js pyaasa-kauwa.html preview --stills 2,12,20
```

Font: Baloo 2 (SIL Open Font License), in `assets/`.
