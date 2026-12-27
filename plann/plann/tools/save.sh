#!/bin/bash
# tools/save.sh "<message>"   copies scripts and text (no videos, sound, secrets or logs) into the git clone, commits and pushes the branch
set -e
R=../YT-Automation; B=claude/overnight-shorts; [ "$(git -C $R branch --show-current)" = $B ] || { echo "wrong branch"; exit 1; }
{ ls HANDOVER.md PLAN.md SKILL.md channel_log.md shorts.config.json batch_report.md 2>/dev/null || true; find tools brand engine/src -type f -not -path "*/node_modules/*" -not -path "*/__pycache__/*" -size -400k; ls engine/*.json engine/*.js engine/*.mjs 2>/dev/null || true; find shorts/ -maxdepth 2 -type f \( -name "*.md" -o -name "*.js" -o -name "*.mjs" -o -name "*.json" -o -name "script.txt" -o -name "*.tsv" \); } | grep -viE "secret|token|credential|queue.txt" | sort -u > ../files.lst
if grep -v '^tools/save.sh$' ../files.lst | tr '\n' '\0' | xargs -0 grep -lE "@gmail|C:.Users|AIza[0-9A-Za-z_-]{20}|GOCSPX-|\"client_secret\"|\"refresh_token\"" ; then echo "private details found, not saved"; exit 1; fi
tar cf - -T ../files.lst | tar xf - -C $R/plann/plann; cd $R; git add -A 2>/dev/null; git diff --cached --name-only | grep -iE "secret|token|\.(mp4|wav|png)$" && { echo "stop: bad file staged"; exit 1; }
git diff --cached --quiet && { echo "nothing new"; exit 0; }
git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "$1" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; git push -q -u origin $B 2>&1 | tail -3; git log --oneline -1; git status -sb | head -2
