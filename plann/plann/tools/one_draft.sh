#!/bin/bash
# tools/one_draft.sh <short> <version dir>   framing, mix, half-size draft, every check
D=$1; V=$2; engine/node_modules/.bin/esbuild $D/shots.js --log-level=warning --outfile=/dev/null 2>&1 | grep -A8 ERROR && exit 1
node tools/shots_json.mjs $D | tail -1; echo '{}' > $D/fit.json; rm -rf $V/fit $V/shots; (node tools/mix.mjs $D $D/audio/mix 2>&1 | tail -1)& node tools/render.mjs $D stills $V/fit fit:0 0.33 > /dev/null 2>&1; cp $V/fit/fit.json $D/fit.json; wait
bash tools/draft.sh $D $V 0.5 2>&1 | tail -1; bash tools/check_all.sh $D $V $V/film.mp4
