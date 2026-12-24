# python tools/thumb_sheet.py <out folder> <short>...   eight frames of each film in one row picture, to pick a thumbnail
import json, os, subprocess, sys
out = sys.argv[1]
os.makedirs(out, exist_ok=True)
rows = []
for d in sys.argv[2:]:
    s = json.load(open(d + '/audio/shots.json'))
    n = len(s)
    pick = sorted({0, 1, 2, n // 3, n // 2, 2 * n // 3, n - 3, n - 2})
    fr = [int(s[i]['a'] + (s[i]['b'] - s[i]['a']) * .85) for i in pick]
    e = '+'.join(f'eq(n\\,{f})' for f in fr)
    p = os.path.join(out, os.path.basename(d) + '.png')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', d + '/final.mp4', '-vf', f"select={e},scale=200:-1,tile=8x1", '-frames:v', '1', '-fps_mode', 'vfr', p], check=True)
    print(os.path.basename(d), fr)
    rows.append(p)
for k in range(0, len(rows), 5):
    part = rows[k:k + 5]
    cmd = ['ffmpeg', '-v', 'error', '-y']
    for p in part:
        cmd += ['-i', p]
    if len(part) > 1:
        subprocess.run(cmd + ['-filter_complex', f'vstack={len(part)}', os.path.join(out, f'sheet{k // 5}.png')], check=True)
