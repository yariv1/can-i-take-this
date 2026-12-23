import json
raw=open('country_unique.json',encoding='utf8',newline='').read()
d=json.loads(raw)
e=d['plants']['austria']
e['p'].append('The Austrian Federal Ministry of Finance customs page fills the gaps. Goods that need a certificate must be declared on arrival at customs, with the certificate: at Vienna, Linz, Salzburg, Innsbruck, Graz and Klagenfurt airports that means the red channel, never the green one, and failing to declare can have tax and criminal consequences. Goods that also need official controls can enter only at the airports that offer them, Vienna, Graz and Linz. Plants for planting, seeds included, from non-EU countries other than Switzerland, Liechtenstein and Northern Ireland always need a certificate. Some invasive alien plants and their seeds, rooted cuttings and young plants are banned from the EU altogether.')
e['src']+=' Also read 23 November 2026: Austrian Federal Ministry of Finance (bmf.gv.at), "Plants, plant parts, fruit, vegetables, flowers and seed" (English).'
open('country_unique.json','w',encoding='utf8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
k='country/austria/plants-seeds'
x=l.get(k) or {'official':[],'reliable':[],'other':['none needed']}
x['official']=list(x.get('official',[]))+['read 2026-11-23: Austrian Federal Ministry of Finance, travelling with plants (bmf.gv.at/en) in the browser pane']
x['date']='2026-11-23'
l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
