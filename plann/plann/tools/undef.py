# tools/undef.py <shots.js>   names used as calls but never defined or imported
import re,sys
s=open(sys.argv[1],encoding='utf8').read(); t=re.sub(r"'[^'\n]*'","''",s); t=re.sub(r"/\*.*?\*/|//[^\n]*","",t)
defs=set(re.findall(r"\b([A-Za-z_$][\w$]*)\b(?=\s*(?:=[^=>]|,|\}|:|\)|\]))",t))
calls=set(re.findall(r"(?<![.\w$])([A-Za-z_$][\w$]*)\(",t)); known={'if','for','return','function','while','switch','catch'}
decl=set(re.findall(r"(?:const|let|var|,|\(|\{|\[)\s*([A-Za-z_$][\w$]*)",t))
pat=lambda n: re.search(r"(?:\b(?:const|let|function)\s+|[,{(\[]\s*(?:const\s+)?|\.\.\.)"+re.escape(n)+r"\b(?!\s*\()",t)
print([c for c in sorted(calls-known) if not pat(c)])
base=set(re.findall(r"^\s{2}(\w+):",open('brand/characters/chars.js',encoding='utf8').read(),re.M))|set(re.findall(r"(\w+): \{(?:\.\.\.CAST|\.\.\.)",s))
used=set(n for m in re.findall(r"\b(?:men|mk|mkc|cast)\(C((?:, *'\w+')+)\)",s) for n in re.findall(r"'(\w+)'",m)); print('unknown characters:',sorted(used-base))
