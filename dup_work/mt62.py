import json
raw=open('country_unique.json',encoding='utf8',newline='').read()
d=json.loads(raw)
e=d['plants']['malta']
e['p'].append('The Directorate\'s own inspection page says plant material entering Malta is checked at Border Control Posts, and that consignments from third countries get identity, physical and document checks. Malta also joined the EU #PlantHealth4Life campaign through its Food Safety and Security Authority: in January 2026 it reminded travellers that plants, seeds, soil or cuttings, even as gifts or souvenirs, can carry pests, so the safe choice is to leave them where they are.')
e['src']+=' Also read 23 November 2026: Plant Protection Directorate, "Inspectorate and enforcement" (Government of Malta), and Malta Daily, 6 January 2026, on the #PlantHealth4Life reminder (a news report, so a reliable but unofficial source).'
open('country_unique.json','w',encoding='utf8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
k='country/malta/plants-seeds'
x=l.get(k) or {'official':[],'reliable':[],'other':['none needed']}
x['official']=list(x.get('official',[]))+['read 2026-11-23: Plant Protection Directorate "Inspectorate and enforcement" page (Government of Malta)']
x['reliable']=list(x.get('reliable',[]))+['read 2026-11-23: Malta Daily, 6 Jan 2026, #PlantHealth4Life reminder']
x['date']='2026-11-23'
l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
