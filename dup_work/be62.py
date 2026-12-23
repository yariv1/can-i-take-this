import json
raw=open('country_unique.json',encoding='utf8',newline='').read()
d=json.loads(raw)
e=d['plants']['belgium']
e['p'].append('The Belgian food safety agency FASFC is stricter than a certificate for some items: travellers from outside the EU may not bring plants for planting at all in their luggage, meaning seeds, bulbs, tubers, cuttings, grafts and rooted plants. If found they are confiscated and destroyed. Fruit, vegetables, flowers and other plant products need a phytosanitary certificate from the country of origin, otherwise they are confiscated and destroyed on arrival; the certificate can be asked for through that country\'s IPPC contact point. The only fruit allowed without one are pineapples, coconuts, durian, bananas and dates.')
e['src']+=' Also read 23 November 2026: FASFC (Federal Agency for the Safety of the Food Chain), "Plants and plant products" (fasfc.be, English).'
open('country_unique.json','w',encoding='utf8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
k='country/belgium/plants-seeds'
x=l.get(k) or {'official':[],'reliable':[],'other':['none needed']}
x['official']=list(x.get('official',[]))+['read 2026-11-23: FASFC "Plants and plant products" (fasfc.be) in the browser pane']
x['date']='2026-11-23'
l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
