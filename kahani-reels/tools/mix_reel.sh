#!/bin/bash
# Mix a reel voice with the soft synth bed, music clearly audible (owner: Barbarika's bed was too quiet).
# usage: tools/mix_reel.sh <voice.wav> <bed.wav> <out.wav>
# Bed at 0.75 (was 0.32) and gentler ducking (ratio 2, was 4), so the music stays audible under the voice.
ffmpeg -y -v error -i "$1" -i "$2" -filter_complex "[0:a]aresample=44100,pan=stereo|c0=c0|c1=c0,asplit=2[v][sc];[1:a]volume=0.75[b];[b][sc]sidechaincompress=threshold=0.05:ratio=2:attack=60:release=500[bd];[v][bd]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95[m]" -map "[m]" "$3"
