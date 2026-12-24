#!/bin/bash
# tools/queue2.sh   renders tools/queue.txt line by line. A line is "<short>" (whole film) or "<short> 1,7,10" (redraw only those scenes of a finished film)
while true; do read -r D N < <(head -1 tools/queue.txt); [ -z "$D" ] && break; sed -i 1d tools/queue.txt; echo "== $D $N $(date +%H:%M)"
if [ -n "$N" ]; then bash tools/reshot.sh $D $D/v2 $N 2>&1 | grep -v Object3D | tail -6 | cut -c1-250
else bash tools/refit.sh $D $D/v1 2>&1 | grep -v Object3D | tail -8; bash tools/finish.sh $D $D/v2 2>&1 | grep -v Object3D | tail -4 | cut -c1-250; PYTHONIOENCODING=utf8 python tools/package.py $D $D/v2 | tail -1; bash tools/preview.sh $D; fi; echo "== done $D $(date +%H:%M)"; done
