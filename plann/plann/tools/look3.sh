#!/bin/bash
# tools/look3.sh <short> <version dir> [shots]   solve framing, geometry report, three frames per shot on two sheets
D=$1; V=$2; mkdir -p $V; engine/node_modules/.bin/esbuild $D/shots.js --log-level=warning --outfile=/dev/null 2>&1 | grep -A8 ERROR && exit 1
node tools/shots_json.mjs $D | tail -1; echo '{}' > $D/fit.json; rm -rf $V/fit; node tools/render.mjs $D stills $V/fit fit:0 0.33 > $V/fit.log 2>&1; [ -f $V/fit/fit.json ] || { grep -iE "error" $V/fit.log | head -5 | cut -c1-600; exit 1; }; cp $V/fit/fit.json $D/fit.json
node tools/render.mjs $D stills $V/g geom:0 0.33 > /dev/null 2>&1; python tools/geom.py $V/g/geom.json | tail -9
F=$(node tools/triptych.mjs $D 0.12,0.55,0.93 $3); n=$(echo $F | tr ',' '\n' | wc -l); h=45; bash tools/look.sh $D $V/la "$(echo $F | cut -d, -f1-$h)" 0.33 9 220; [ $n -gt $h ] && bash tools/look.sh $D $V/lb "$(echo $F | cut -d, -f$((h+1))-)" 0.33 9 220
