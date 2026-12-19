# usage: cut.sh name 'json'
cd /home/user/Claude_test/kahani-reels
D=/tmp/claude-0/s/221283305935/scratchpad/thumb2
Q=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$2")
node render.js gita-3d-full.html $D/$1.mp4 --size 960x540 --stills ${3:-1} --query "clean=1&green=1&tshot=$Q" > $D/$1.log 2>&1
ffmpeg -y -v error -i $D/$1.mp4-${3:-1}.png -vf "colorkey=0x00ff00:0.32:0.08,despill=type=green" $D/$1.png
