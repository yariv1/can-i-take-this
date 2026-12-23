import json
raw=open('topics_new.json',encoding='utf8',newline='').read()
d=json.loads(raw)
w=d['Malaysia Airlines']['perfume']
w['answer']="In your cabin bag, perfume and aerosols must follow Malaysia Airlines' liquids rule (read 23 November 2026): 100 ml per item, all in one transparent resealable bag of at most 1 litre, shown separately at screening. Perfume bought at airport duty free on the day or on board is allowed in sealed bags with the receipt visible. The airline sets no per-article limit of its own, so the IATA limit applies: 0.5 L or 0.5 kg per article and 2 L or 2 kg in total."
new={"h":"🧴 What Malaysia Airlines says about perfume and aerosols in your cabin bag","p":"Malaysia Airlines' cabin baggage page treats perfume, sprays and aerosols as liquids, aerosols and gels (LAGs). Its additional-restrictions page also bans compressed gases and flammable liquids from checked and cabin bags. It gives no per-article size or total for toiletries in checked baggage, so we show the IATA rule below for that. Airports can add stricter limits.","table":{"head":["Question","What applies"],"rows":[["Size per item in your cabin bag","100 ml maximum per item (Malaysia Airlines)"],["Bag","One re-sealable transparent plastic bag per person, up to 1 litre in total, presented separately at screening (Malaysia Airlines)"],["Perfume from airport duty free or on board","Allowed in the cabin if bought on the day, in sealed plastic bags with the proof of purchase in clear view (Malaysia Airlines)"],["Medicine, baby milk and special diets","Exempt, bring the documents that show the need (Malaysia Airlines)"],["Compressed gases, flammable liquids","Not allowed in checked or cabin bags (Malaysia Airlines)"]]}}
w['sections'].insert(0,new)
w['sections'][1]['h']="🧴 What the industry rule says about perfume and aerosols on Malaysia Airlines (quantity)"
w['sources']=[["https://www.malaysiaairlines.com/us/en/travel-info/baggage/cabin-baggage.html","Malaysia Airlines &mdash; Cabin baggage (liquids, aerosols and gels)"],["https://www.malaysiaairlines.com/hq/en/travel-info/baggage/additional-restrictions.html","Malaysia Airlines &mdash; Additional restrictions"]]+w.get('sources',[])
w['checked']='23 November 2026'
w['unofficial']=False
open('topics_new.json','w',encoding='utf8',newline='').write(json.dumps(d,indent=1,ensure_ascii=False)+('\n' if raw.endswith('\n') else ''))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
k='airline/malaysia-airlines/perfume-aerosols'
x=l.get(k,{})
x['official']=['read 2026-11-23: Malaysia Airlines cabin baggage page and additional restrictions page (malaysiaairlines.com) in the browser pane']
x.setdefault('reliable',['IATA Dangerous Goods Regulations, Table 2.3.A'])
x.setdefault('other',[])
x['date']='2026-11-23'
l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
