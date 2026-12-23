import json
raw=open('country_unique.json',encoding='utf8',newline='').read()
d=json.loads(raw)
e=d['hub']['luxembourg']
e['p'].append('The Luxembourg government portal Guichet.lu adds: between EU countries there is no limit on personal purchases, but amounts above 800 cigarettes, 400 cigarillos, 200 cigars or 1 kg of smoking tobacco, 10 litres of spirits, 20 litres of intermediate drinks, 90 litres of wine (60 sparkling) or 110 litres of beer are presumed commercial and excise becomes due. From outside the EU you must declare your goods at the customs office. Items bought on a trip that make up one multi-part set count as one item, whatever the number of invoices. Human medicines are banned unless they cover your own needs, and fuel is limited to the standard tank plus a 10-litre can. The portal page was last changed on 11 June 2018 and says it is being updated.')
e['src']='Official source read 23 November 2026: Guichet.lu, Government of Luxembourg, "Importation de marchandises vers le Luxembourg" (in French, translated by us; last modified 11 June 2018).'
e['link']=['https://guichet.public.lu/fr/citoyens/loisirs/tourisme/droits-voyageurs/transport-argent-marchandises/importation-marchandises-luxembourg.html','Guichet.lu: importing goods into Luxembourg (French)']
open('country_unique.json','w',encoding='utf8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
k='country/luxembourg'
x=l.get(k) or {'official':[],'reliable':[],'other':['none needed']}
x['official']=list(x.get('official',[]))+['read 2026-11-23: Guichet.lu, importing goods into Luxembourg (guichet.public.lu, French) in the browser pane']
x['date']='2026-11-23'
l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
