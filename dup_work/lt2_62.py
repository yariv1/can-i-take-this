import json
raw=open('country_unique.json',encoding='utf8',newline='').read()
d=json.loads(raw)
SRC='Official source read 23 November 2026: Lithuanian Customs (Lietuvos Respublikos muitine), "Coming from third countries" (muitine.lrv.lt, English; read from an archived copy because the live site refuses our reader). EU-travel figures from Hinterland Travel (unofficial, read 23 November 2026).'
LINK=['https://muitine.lrv.lt/en/for-passengers/coming-from-third-countries/','Lithuanian Customs: coming from third countries']
d['vaping']['lithuania']={'h':'What Lithuanian Customs says about vapes and heated tobacco','p':['Lithuanian Customs gives a duty-free allowance for e-cigarette liquid and heated tobacco to travellers over 17 arriving from outside the EU. By air: 50 ml of e-cigarette liquid and 200 heated-tobacco units. By any other transport (road, rail, sea), and for crew and border-zone residents: 20 ml of e-cigarette liquid and 40 heated-tobacco units. These sit beside the cigarette allowance and are counted separately.','The Lithuanian drug, tobacco and alcohol control department adds that the law treats nicotine-free liquid as an e-cigarette liquid too, and that flavoured liquids other than tobacco flavour may not be placed on the Lithuanian market since 1 July 2022, so a flavoured refill is a risk at the border even though it is for personal use. Imports of cigarettes and tobacco from Russia and Belarus are banned.'],'src':SRC+' Flavour ban: Narkotikų, tabako ir alkoholio kontrolės departamentas, "Electronic cigarettes and their refill containers" (ntakd.lrv.lt, archived copy).','link':LINK}
t=d['tobacco']['lithuania']
t['h']='What Lithuanian Customs says about tobacco'
t['p']=['Lithuanian Customs says one person over 17 arriving from outside the EU may bring duty-free, by air: 200 cigarettes, 100 cigarillos (cigars up to 3 g each), 50 cigars or 250 g of smoking tobacco, plus 200 heated-tobacco units and 50 ml of e-cigarette liquid. By any other transport, and for crew and border-zone residents: 40 cigarettes, 20 cigarillos, 10 cigars or 50 g, plus 40 heated-tobacco units and 20 ml of liquid.','Cigarettes and tobacco from Russia and Belarus are banned from import into Lithuania, and from 3 June 2024 so are many agricultural goods from those countries.','From another EU country, Hinterland Travel (unofficial) lists own-use amounts that customs does not treat as trade: 800 cigarettes, 400 cigarillos, 200 cigars or 1 kg of smoking tobacco, with excise already paid there. Above that you may be asked to prove personal use.']
t['src']=SRC
t['link']=LINK
a=d['alcohol']['lithuania']
a['h']='What Lithuanian Customs says about alcohol'
a['p']=['Lithuanian Customs says one person over 17 arriving from outside the EU by any transport may bring 1 litre of spirits above 22% vol or 2 litres of liqueur, sparkling wine, vermouth or cider up to 22%, plus 4 litres of still wine and 16 litres of beer. Crew and border-zone residents get only 0.5 litre of strong spirits or 0.75 litre of weaker drinks, plus 0.75 litre of still wine and 4 litres of beer. Spirits from Russia and Belarus are banned from import.','From another EU country, Hinterland Travel (unofficial) lists own-use amounts that customs does not treat as trade: 10 litres of spirits, 20 litres of other drinks under 22%, 90 litres of wine (60 of it sparkling) and 110 litres of beer, with excise already paid there.']
a['src']=SRC
a['link']=LINK
open('country_unique.json','w',encoding='utf8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
pp='ladder_log.json'
l=json.loads(open(pp,encoding='utf8',newline='').read())
for k in ['country/lithuania/vaping','country/lithuania/tobacco','country/lithuania/alcohol']:
    x=l.get(k,{})
    x['official']=['read 2026-11-23: Lithuanian Customs "Coming from third countries" page (muitine.lrv.lt/en, via Wayback copy; live site 403)']+([ 'read 2026-11-23: ntakd.lrv.lt e-cigarettes page (archived copy)' ] if 'vaping' in k else [])
    x.setdefault('reliable',['Hinterland Travel (unofficial), EU travel figures']); x.setdefault('other',[])
    x['date']='2026-11-23'
    l[k]=x
open(pp,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
