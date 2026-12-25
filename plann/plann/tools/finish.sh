#!/bin/bash
# tools/finish.sh <short> <version dir>   mix, full-size render, every check, copy to final.mp4
D=$1; V=$2; mkdir -p $V; rm -rf $V/shots $V/*.mp4; node tools/mix.mjs $D $D/audio/mix | tail -1; bash tools/final.sh $D $V > $V/log.txt 2>&1; tail -4 $V/log.txt | head -3; bash tools/check_all.sh $D $V $V/final.mp4; node tools/render.mjs $D stills $V/g geom:0 0.33 > /dev/null 2>&1; python tools/geom.py $V/g/geom.json | tee $V/geom.txt | tail -9; cp $V/final.mp4 $D/final.mp4; ls -la $D/final.mp4
