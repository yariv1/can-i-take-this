import json
raw=open('country_unique.json',encoding='utf8',newline='').read()
d=json.loads(raw)
d['vaping']['costa-rica']={'h':'Vapes in Costa Rica: Law 10066 and the 2024 import ban','p':['The WHO FCTC secretariat records Costa Rica\'s Law No. 10066, in force since 20 January 2022. It covers nicotine and non-nicotine e-cigarettes and heated tobacco, bans their use wherever smoking is banned (with signs and fines), bans selling them to under-18s, and adds a 20% excise tax on devices, accessories and liquids, local or imported, charged on the import (CIF) value.','La Nación reported on 14 May 2024 that the Ministry of Health published a resolution in the official gazette banning the import, use and sale of products with synthetic nicotine while a technical regulation is drawn up. The article was behind a paywall, so we read only its headline and summary: a traveller carrying such a product could face confiscation, so ask the Ministry of Health or Costa Rican customs before packing any device or liquid. No customs page on traveller quantities was readable.'],'src':'Source read 23 November 2026: WHO FCTC implementation database, "Costa Rica regulates the use and taxation on ENDS, ENNDS and HTPs" (24 January 2022), and La Nación (nacion.com), 14 May 2024 (headline and summary only). Both are unofficial for Costa Rica; its customs and Ministry of Health sites refused our reader.','link':['https://extranet.who.int/fctcapps/fctcapps/fctc/implementation-database/news/costa-rica-regulates-use-and-taxation-ends-ennds-and','WHO FCTC: Costa Rica Law 10066 on ENDS, ENNDS and heated tobacco']}
open('country_unique.json','w',encoding='utf8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
k='country/costa-rica/vaping'
x=l.get(k) or {'official':[],'reliable':[],'other':[]}
x['official']=list(x.get('official',[]))+['tried 2026-11-23: Ministerio de Salud Costa Rica (403 in browser pane and curl)']
x['reliable']=list(x.get('reliable',[]))+['read 2026-11-23: WHO FCTC implementation database, Costa Rica Law 10066','read 2026-11-23: La Nacion 14 May 2024 headline (paywalled)']
x['other']=['WHO country profile on the card']
x['date']='2026-11-23'
l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
