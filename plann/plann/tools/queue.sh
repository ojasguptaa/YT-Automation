#!/bin/bash
# tools/queue.sh   renders every short named in tools/queue.txt, one after another: framing, full size, checks, upload text, phone copy
while true; do D=$(head -1 tools/queue.txt); [ -z "$D" ] && break; sed -i 1d tools/queue.txt; echo "== $D $(date +%H:%M)"; bash tools/refit.sh $D $D/v1 2>&1 | grep -v Object3D | tail -8; bash tools/finish.sh $D $D/v2 2>&1 | grep -v Object3D | tail -4 | cut -c1-250; PYTHONIOENCODING=utf8 python tools/package.py $D $D/v2 | tail -1; bash tools/preview.sh $D; echo "== done $D $(date +%H:%M)"; done
