import json
raw=open('country_unique.json',encoding='utf8',newline='').read()
d=json.loads(raw)
SRC='Official source read 23 November 2026: Israel Tax Authority, "Information for Israeli residents wishing to import goods in personal import" (gov.il, English, published 22 October 2025). The Travel Doc page (unofficial, read 16 November 2026) gives the age.'
LINK=['https://www.gov.il/en/pages/customs-personal-import-general-info','Israel Tax Authority: personal import, entering by airport or land border']
d['alcohol']['israel']={'h':'What the Israel Tax Authority says about alcohol','p':['The Israel Tax Authority says that when you enter Israel through an airport or a land border crossing after a stay of at least 3 days abroad, you may bring 1 litre of alcohol and 2 litres of wine tax-free, together with 250 ml of perfume and goods worth up to 200 US dollars. Anything above these amounts is taxed, and the rule is written for Israeli residents returning from abroad, not for tourists.','The Travel Doc customs page (unofficial) adds that the traveller must be 18 or over; the Tax Authority page does not state an age, so confirm it with customs if you are younger.'],'src':SRC,'link':LINK}
d['tobacco']['israel']={'h':'What the Israel Tax Authority says about tobacco','p':['The Israel Tax Authority says that entering Israel through an airport or land border after a stay of at least 3 days abroad you may bring 250 grams of tobacco (one pack) tax-free, on top of 1 litre of alcohol, 2 litres of wine, 250 ml of perfume and goods worth up to 200 US dollars. The page gives no cigarette count.','The Travel Doc customs page (unofficial) says 250 g of any tobacco product up to a maximum of 200 cigarettes, for travellers aged 18 and over. Confirm the age and the cigarette count with customs before you travel.'],'src':SRC,'link':LINK}
open('country_unique.json','w',encoding='utf8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
for k in ['country/israel/alcohol','country/israel/tobacco','airline/arkia/alcohol']:
    e=l.get(k) or {'reliable':['read: Travel Doc customs page for Israel (unofficial)'],'other':['none needed']}
    o=e.get('official',[])
    o.append('read 2026-11-23: Israel Tax Authority personal import page (gov.il/en) in the browser pane')
    e['official']=o
    e['date']='2026-11-23'
    l[k]=e
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
