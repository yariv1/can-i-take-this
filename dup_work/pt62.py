import json
raw=open('country_unique.json',encoding='utf8',newline='').read()
d=json.loads(raw)
e=d['plants']['portugal']
e['p'].append('The Portuguese Tax and Customs Authority\'s traveller guide (February 2026) fills the gap on seeds: it lists plant products, including fruit, plants and seeds, among the goods whose import from non-EU countries is prohibited or restricted, next to protected species and food of animal origin. It does not give a quantity or a fine, so the DGAV certificate rule above is the one to follow.')
e['src']+=' Also read 23 November 2026: Autoridade Tributária e Aduaneira, "Guia do viajante" (February 2026, in Portuguese).'
open('country_unique.json','w',encoding='utf8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
k='country/portugal/plants-seeds'
x=l.get(k) or {'official':[],'reliable':[],'other':['none needed']}
x['official']=list(x.get('official',[]))+['read 2026-11-23: Autoridade Tributária e Aduaneira Guia do viajante, February 2026 (info.portaldasfinancas.gov.pt PDF)']
x['date']='2026-11-23'
l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
