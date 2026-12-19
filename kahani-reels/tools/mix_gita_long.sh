#!/bin/bash
# Rebuild the voice + soft-music mix for the 10-minute Gita video.
# Usage: bash tools/mix_gita_long.sh /tmp/gita-mix.wav
set -e
OUT=${1:-/tmp/gita-mix.wav}; T=$(mktemp -d)
V=voiceover/gita-10min-v2/gita-10min-voice.wav
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V)
python3 tools/make_soft_bed.py $DUR voiceover/gita-10min-v2/soft-bed-events.json $T/soft.wav
ffmpeg -y -v error -i $V -i $T/soft.wav -filter_complex "[0:a]aresample=44100,pan=stereo|c0=c0|c1=c0,asplit=2[v][sc];[1:a]volume=0.32[b];[b][sc]sidechaincompress=threshold=0.02:ratio=4:attack=40:release=600[bd];[v][bd]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95[m]" -map "[m]" $OUT
echo "wrote $OUT"
