cd /home/user/Claude_test/kahani-reels
D=/tmp/claude-0/s/221283305935/scratchpad/thumb3
Q=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$2")
node render.js gita-3d-full.html $D/$1.mp4 --size 960x540 --stills ${3:-2} --query "clean=1&tshot=$Q" > $D/$1.log 2>&1
cp $D/$1.mp4-${3:-2}.png $D/$1.png
