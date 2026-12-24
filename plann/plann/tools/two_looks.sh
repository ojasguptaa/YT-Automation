#!/bin/bash
# tools/two_looks.sh <short> ...   wait for each voice, then preview each short in turn
for s in "$@"; do until grep -q '^1[0-9][0-9]:.*@' $s/voice.log 2>/dev/null; do sleep 5; done; sleep 4; bash tools/look3.sh $s $s/v1 2>&1 | grep -v Object3D | tail -14 | cut -c1-300; echo "== looked $s"; done
