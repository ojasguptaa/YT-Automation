#!/bin/bash
# tools/reshot.sh <short> <version dir> <shot,shot>   redraw only some scenes of a finished short, then join, check, package and preview again
D=$1; V=$2; for n in ${3//,/ }; do rm -f $V/shots/shot_$(printf %02d $n).mp4; done; rm -f $V/*.mp4; bash tools/final.sh $D $V > $V/log.txt 2>&1; tail -4 $V/log.txt | head -3; bash tools/check_all.sh $D $V $V/final.mp4; cp $V/final.mp4 $D/final.mp4; PYTHONIOENCODING=utf8 python tools/package.py $D $V | tail -1; bash tools/preview.sh $D
