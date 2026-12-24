#!/bin/bash
# tools/check_all.sh <short> <version dir> <video>   every meter side by side, short summary
D=$1; V=$2; F=$3; mkdir -p $V/c
(python tools/check.py $D $F $V/check.json > $V/check.txt 2>&1)& (python tools/sync.py $D $F > $V/sync.txt 2>&1)& (python tools/clear.py $D > $V/clear.txt 2>&1)& (python tools/captions.py $D > $V/cap.txt 2>&1)& (ffmpeg -hide_banner -i $F -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2 > $V/loud.txt)& (bash tools/contact.sh $F $V/c > /dev/null)& wait
head -4 $V/check.txt | cut -c1-500; cat $V/clear.txt $V/cap.txt $V/loud.txt; tail -1 $V/sync.txt; grep "offset [+-]\([3-9]\|1[0-9]\)" $V/sync.txt
