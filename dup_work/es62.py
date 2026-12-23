import json
raw=open('country_unique.json',encoding='utf8',newline='').read()
d=json.loads(raw)
e=d['plants']['spain']
e['p'].append('The Spanish Ministry of Agriculture (MAPA) traveller page adds that the rules also apply if you reach Spain indirectly from another EU country but the goods come from a non-EU country. Seeds, wood, live plants, fruit, vegetables and flowers in your luggage need an official phytosanitary certificate from the country of origin, except coconut, date, durian, banana and pineapple. Live plants, bonsai and cuttings or grafts must be declared at Spanish customs for personal use and whatever the quantity, and must be free of soil. For the Canary Islands, the page says goods in Annex III of a 1987 Ministry order cannot be brought in at all, and Annex V goods only if declared at destination customs, with a certificate and free of soil. For Ceuta and Melilla, fruit and vegetables for your own use that are not a commercial shipment need not be declared.')
e['src']+=' Also read 23 November 2026: Ministerio de Agricultura, Pesca y Alimentación, "Información para viajeros para introducción de vegetales y productos vegetales" (mapa.gob.es, in Spanish).'
open('country_unique.json','w',encoding='utf8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
pp='ladder_log.json'
l=json.loads(open(pp,encoding='utf8',newline='').read())
k='country/spain/plants-seeds'
x=l.get(k,{'reliable':[],'other':['none needed']})
x['official']=list(x.get('official',[]))+['read 2026-11-23: MAPA travellers plant page (mapa.gob.es) via curl']
x['date']='2026-11-23'
l[k]=x
open(pp,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
