#!/bin/bash
# Voice + soft devotional bed (ducked under the voice) + sound effects for the 12 Jyotirlinga long video.
# usage: [BED=<bed.wav>] bash tools/mix_jyoti_long.sh <out.wav>
# BED: the owner's flute tracks, from tools/jyoti_track_bed.py (Dec 2026); without it, the old synth bed.
set -e
OUT=${1:-/tmp/jyoti-mix.wav}; T=$(mktemp -d); DIR=voiceover/jyotirlinga-9min
V=$DIR/jyotirlinga-9min-voice.wav; TLJ=$DIR/jyotirlinga-9min-timeline.json
DUR=$(python3 -c "import json;print(json.load(open('$TLJ'))['duration']+2.5)")
python3 -c "
import json;P=json.load(open('$TLJ'))['paras'];n=[p['start'] for p in P if p['text'].startswith('नंबर')]
json.dump({'bells':[P[5]['start'],n[6],P[-4]['start']],'booms':[P[5]['start'],P[33]['start']]},open('$T/ev.json','w'))"
if [ -n "$BED" ]; then cp "$BED" $T/bed.wav; else python3 tools/make_soft_bed.py $DUR $T/ev.json $T/bed.wav; fi
python3 tools/jyoti_long_sfx.py $TLJ $T/sfx.wav $DUR
ffmpeg -y -v error -i $V -i $T/bed.wav -i $T/sfx.wav -filter_complex "[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,apad,asplit=2[v][sc];[1:a]aresample=48000,volume=0.85[b];[b][sc]sidechaincompress=threshold=0.06:ratio=2:attack=60:release=500[bd];[2:a]volume=0.8[fx];[v][bd][fx]amix=inputs=3:duration=longest:normalize=0,atrim=0:$DUR,alimiter=limit=0.95[m]" -map "[m]" $OUT
echo "wrote $OUT ($DUR s)"
