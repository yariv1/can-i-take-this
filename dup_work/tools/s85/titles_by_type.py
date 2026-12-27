import json,os,re,collections,statistics as st
o=json.load(open(os.environ['TEMP']+'/aud/t.json',encoding='utf8'))
def typ(p):
    a=p.split('/')
    if a[0]=='airline' and len(a)>2:return 'airline/'+a[2]
    if a[0]=='airline' and len(a)==2:return 'airline-hub'
    return a[0]
g=collections.defaultdict(list)
for x in o:g[typ(x['p'])].append(x)
for k,v in sorted(g.items(),key=lambda kv:-len(kv[1])):
    L=[len(x['t']) for x in v]
    dig=sum(1 for x in v if re.search(r'\d',x['t']))
    q=sum(1 for x in v if x['t'].strip().endswith('?') or '?' in x['t'])
    yr=sum(1 for x in v if '2026' in x['t'])
    brand=sum(1 for x in v if 'canitakethis' in x['t'])
    dup=sum(c for c in collections.Counter(x['t'] for x in v).values() if c>1)
    over=sum(1 for l in L if l>60)
    print(f"\n## {k} n={len(v)} len med={int(st.median(L))} min={min(L)} max={max(L)} >60={over} digits={dig} question={q} year={yr} brand={brand} dupTitles={dup}")
    for x in v[:2]+v[len(v)//2:len(v)//2+1]:print('  ',x['p'],'|',x['t'],'\n      D:',x['d'][:140])
