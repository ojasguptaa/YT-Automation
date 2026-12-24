"""python tools/geom.py <geom.json>   safe zones, cut-off heads, faces under captions, hidden faces, floating feet, cards that cut through each other. Checks every frame."""
import sys, json
from collections import defaultdict
G = json.load(open(sys.argv[1])); bad = defaultdict(list)
CAP = (1300/1920+.012, 1450/1920-.012)   # caption band
path = defaultdict(list)
for f, n, row, cam in G:
    path[n].append(cam)
    for name,x0,x1,y0,y1,py,foot,x,z,wide,face,hid in row:
        cx, w = (x0+x1)/2, x1-x0
        if x1 < 0 or x0 > 1: continue                      # off screen on purpose (entering or leaving)
        if x0 < 0 or x1 > 1: bad['head cut at side'].append((n,name,f))
        if y0 < 0: bad['head cut at top'].append((n,name,f))
        if cx + w*.36 > .89 and (y0+y1)/2 > .45: bad['face under the buttons'].append((n,name,f))
        if y1 > .85: bad['face in the bottom 15%'].append((n,name,f))
        if y0+(y1-y0)*.35 < CAP[1] and y1 > CAP[0]+.01: bad['face under the caption'].append((n,name,f))
        if hid and face != 'facepalm': bad['hand over face'].append((n,name,f))
        if foot < -.02: bad['foot below floor'].append((n,name,f))
    for i,a in enumerate(row):
        for b in row[i+1:]:
            if abs(a[7]-b[7]) < .3 and abs(a[8]-b[8]) < .12: bad['cards touch'].append((n,a[0]+'+'+b[0],f))
print('frames checked', len(G))
import numpy as np
odd, rest = [], 0
for n, c in path.items():
    c = np.array(c); v = np.linalg.norm(np.diff(c[:, :3], axis=0), axis=1) + 4*np.linalg.norm(np.diff(c[:, 3:], axis=0), axis=1); s = np.convolve(v, np.ones(3)/3, 'valid'); up = np.sign(np.diff(s)) * (np.abs(np.diff(s)) > 1e-4); up = up[up != 0]
    peaks = int(((up[:-1] > 0) & (up[1:] < 0)).sum()) + (len(up) > 0 and up[0] < 0) + (len(up) > 0 and up[-1] > 0 and not ((up[:-1] > 0) & (up[1:] < 0)).any()); run = 0
    if peaks > 1 or np.abs(np.diff(v)).max() > .02: odd.append((n, peaks, round(float(np.abs(np.diff(v)).max()), 4)))
    for x in v: run = run+1 if x < 1e-4 else 0; rest = max(rest, run)
print('camera: shots with more than one speed peak or a jump:', odd or 'none', '| longest dead rest', rest, 'frames')
for k in ('head cut at side','head cut at top','face under the buttons','face in the bottom 15%','face under the caption','hand over face','foot below floor','cards touch'):
    d = defaultdict(list)
    for n,name,f in bad[k]: d[(n,name)].append(f)
    print(f'{k}:', 'none' if not d else '; '.join(f'shot {n} {m} {len(v)}f ({v[0]}-{v[-1]})' for (n,m),v in sorted(d.items())))
