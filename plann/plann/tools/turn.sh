#!/bin/bash
# tools/turn.sh <voice|look> <command ...>   waits for a free slot, then runs the command, so many shorts can be made at once without filling the memory
K=$1; shift; mkdir -p work/turn; [ "$K" = voice ] && N="1 2" || N="1 2 3"
while true; do for i in $N; do if mkdir "work/turn/$K$i" 2>/dev/null; then trap "rmdir work/turn/$K$i" EXIT; "$@"; exit $?; fi; done; sleep 4; done
