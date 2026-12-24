#!/bin/bash
# tools/refit.sh <short> <version dir>   solve framing again and report geometry, no pictures
D=$1; V=$2; mkdir -p $V; node tools/shots_json.mjs $D | tail -1; rm -rf $V/fit; cp $D/fit.json $V/fit.old.json; echo '{}' > $D/fit.json; node tools/render.mjs $D stills $V/fit fit:0 0.33 > $V/fit.log 2>&1; if [ -f $V/fit/fit.json ]; then cp $V/fit/fit.json $D/fit.json; else cp $V/fit.old.json $D/fit.json; echo FIT FAILED; tail -3 $V/fit.log; fi
node tools/render.mjs $D stills $V/g geom:0 0.33 > /dev/null 2>&1; python tools/geom.py $V/g/geom.json | tail -9
