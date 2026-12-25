"""python tools/gallery.py   writes WATCH_ALL.html: every finished Short with its cover, title and upload text"""
import json, glob, os, html
R=[]
for m in sorted(glob.glob('shorts/*/pack.json')):
    d=os.path.dirname(m).replace('\\','/')
    if not os.path.exists(d+'/final.mp4'): continue
    p=json.load(open(m,encoding='utf8')); x=json.load(open(d+'/metadata.json',encoding='utf8')) if os.path.exists(d+'/metadata.json') else {}
    desc=x.get('description') or p['hook']+'\n\n'+' '.join(p['hashtags']); weak=[f'{c[0]}: {c[2]}' for c in p.get('claims',[]) if len(c)>2 and not c[2].startswith('Good')]+[str(s) for s in list(p.get('short',[]))+list(p.get('notes',[]))]
    e=html.escape; poster=f' poster="{d}/thumb.png"' if os.path.exists(d+'/thumb.png') else ''
    R.append(f'''<article><video controls preload="none"{poster} src="{d}/final.mp4"></video><div><small>{e(d.split("/")[-1])}</small><h2>{e(x.get("title") or p["title"])}</h2>
<label>Description<textarea readonly rows="7">{e(desc)}</textarea></label><label>Tags<textarea readonly rows="2">{e(", ".join((x.get("tags") or p.get("tags",[]))))}</textarea></label><p>Other titles: {e(" / ".join(p.get("alts",[])))}</p><details><summary>Weaker facts to know about ({len(weak)})</summary><ul>{"".join(f"<li>{e(w)}</li>" for w in weak)}</ul></details></div></article>''')
open('WATCH_ALL.html','w',encoding='utf8').write(f'''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>All finished Shorts</title><style>body{{font:16px/1.5 Segoe UI,sans-serif;margin:0;padding:32px 20px;background:#f6f1e7;color:#2b2436}}main{{max-width:900px;margin:auto}}article{{display:flex;flex-wrap:wrap;gap:24px;padding:28px 0;border-top:1px solid #cdbfa8}}video{{width:252px;height:448px;background:#2b2436;border-radius:8px}}article>div{{flex:1;min-width:280px}}h2{{margin:4px 0 12px;font-size:22px}}label{{display:block;font-size:13px;margin:0 0 10px}}textarea{{width:100%;box-sizing:border-box;font:14px/1.45 Segoe UI,sans-serif;padding:8px;border:1px solid #cdbfa8;border-radius:6px;background:#fffdf8;color:inherit}}</style><main><h1>{len(R)} finished Shorts</h1><p>Nothing is uploaded. Click a video to play it. The text boxes hold what goes on YouTube.</p>{"".join(R)}</main></html>''')
print(len(R),'Shorts in WATCH_ALL.html')
