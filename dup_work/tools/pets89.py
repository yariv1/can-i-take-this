import re,html,glob,subprocess,collections
def c2(x): return re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',x))).strip()
def cards(s):
    m=s.split('<main',1)[-1].split('</main>')[0];m=re.sub(r'(?s)<(script|style|svg).*?</\1>','',m)
    out=[]
    for p in re.split(r'(?=<div class="pass )',m)[1:]:
        h=re.search(r'class="headline">(.*?)</p>',p,re.S);d=re.search(r'<ul class="detail">(.*?)</ul>',p,re.S)
        f=re.search(r'<div class="src">(.*?)</div>',p,re.S)
        out.append((c2(h.group(1)) if h else '',c2(d.group(1)) if d else '',c2(f.group(1))[:18] if f else '',re.findall(r'class="hitem" href="([^"]+)"',p)))
    return out
rows=[];tot=0;kinds=collections.Counter()
for g in sorted(glob.glob('pets/*/index.html')):
    g=g.replace(chr(92),'/');c=cards(open(g,encoding='utf8').read());
    if len(c)<2: kinds['one card']+=1;continue
    tot+=1
    same=c[0][:2]==c[1][:2]
    o=cards(subprocess.run(['git','show','8e764cd337:'+g],capture_output=True).stdout.decode('utf8'))
    osame=len(o)>1 and o[0][:2]==o[1][:2]
    kinds[(same,osame,c[0][2])]+=1
    if same: rows.append((g.split('/')[1],c[0]))
print('two-card pages',tot,'identical now',len(rows));print(kinds)
for n,c in rows: print(n,'|',c[2][:8],'|',len(c[1]),'|',c[0][:90])
