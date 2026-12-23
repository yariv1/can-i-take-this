import json
raw=open('country_unique.json',encoding='utf8',newline='').read()
d=json.loads(raw)
e=d['plants']['latvia']
e['p'].append('The Food and Veterinary Service\'s own infographic on what may enter Latvia from outside the EU lists what is prohibited for private individuals: plants of selected genera and species intended for planting, potatoes, soil and growing media (except clean peat and coconut fibre), and biological and chemical plant-protection products, and plants that are hosts of the Xylella fastidiosa bacterium from countries not declared free of it. With a phytosanitary certificate from the country of dispatch you may bring plants of other genera for planting, seeds for sowing and fresh unprocessed plant products, including shelled nuts. Bananas, durians, coconuts, dates and pineapples need no certificate.')
e['src']+=' Also read 23 November 2026: Latvian Food and Veterinary Service (pvd.gov.lv), infographic on products allowed and prohibited from outside the EU (English PDF).'
open('country_unique.json','w',encoding='utf8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
pp='ladder_log.json'
l=json.loads(open(pp,encoding='utf8',newline='').read())
k='country/latvia/plants-seeds'
x=l.get(k,{'reliable':[],'other':['none needed']})
x['official']=list(x.get('official',[]))+['read 2026-11-23: Latvian Food and Veterinary Service infographic PDF (pvd.gov.lv/en/media/10362) via curl']
x['date']='2026-11-23'
l[k]=x
open(pp,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
