#!/bin/bash
# Voice + soft bed (ducked under the voice) + war sound effects for the Mahabharata 18-days long video.
# usage: [BED=bed.wav] bash tools/mix_maha18.sh <out.wav>   (run inside kahani-reels/)
set -e
OUT=${1:-/tmp/maha18-mix.wav}; T=$(mktemp -d); DIR=voiceover/mahabharata-18days
V=$DIR/mahabharata-18days-voice.wav; TLJ=$DIR/mahabharata-18days-timeline.json
DUR=$(python3 -c "import json;print(json.load(open('$TLJ'))['duration']+2.5)")
python3 -c "
import json;P=json.load(open('$TLJ'))['paras'];s=lambda i:P[i]['start']
json.dump({'bells':[s(13),s(92),s(195),s(221)],'booms':[s(0),s(17),s(218)]},open('$T/ev.json','w'))"
if [ -n "$BED" ]; then cp "$BED" $T/bed.wav; else python3 tools/make_soft_bed.py $DUR $T/ev.json $T/bed.wav; fi   # soft bed (owner rejected the code war score tools/maha18_war_bed.py)
python3 tools/maha18_sfx.py $TLJ $T/sfx.wav $DUR
ffmpeg -y -v error -i $V -i $T/bed.wav -i $T/sfx.wav -filter_complex "[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,apad,asplit=2[v][sc];[1:a]aresample=48000,volume=1.1[b];[b][sc]sidechaincompress=threshold=0.06:ratio=2:attack=60:release=500[bd];[2:a]volume=0.8[fx];[v][bd][fx]amix=inputs=3:duration=longest:normalize=0,atrim=0:$DUR,alimiter=limit=0.95[m]" -map "[m]" $OUT
echo "wrote $OUT ($DUR s)"
