import json
raw=open('topics_new.json',encoding='utf8',newline='').read()
d=json.loads(raw)
t=json.dumps(d,indent=1,ensure_ascii=False)
print('roundtrip same:', t==raw.rstrip('\n'), len(t), len(raw))
w=d['Wizz Air']['alcohol']
w['answer']="Wizz Air's own pages (read 23 November 2026) say alcoholic beverages are an exception to its ban on flammable items, that liquids in cabin bags must be 100 ml or less, and that duty-free items bought airside after security can go on board at no extra cost. Wizz sets no litre limit, so the IATA limit applies: 5 L per person for drinks above 24% up to 70%."
sec=w['sections'][0]
sec['h']="🍷 What Wizz Air says about alcohol, and the industry rule"
sec['p']="Wizz Air's restricted-items page bans items containing flammable substances except alcoholic beverages, hair spray, perfume and cologne, so drinks are allowed in principle. Its cabin baggage page says liquids in your cabin bag must be in containers of 100 ml or less, in one transparent resealable 1-litre bag shown separately at security, and that anything else is thrown away at the checkpoint. It also lists duty-free items bought in the airside departure lounge after security as an extra free item on board. Wizz gives no litre figure, so we show IATA, the airline industry body, for the quantity. Airports and customs can add stricter limits. Full table: <a href=\"/plane/alcohol/\">alcohol on a plane</a>."
sec['table']['rows']=[["Drinks in general on Wizz Air","Allowed: alcoholic beverages are an exception to the flammable-items ban (Wizz restricted items)"],["Bottle bought before security, in a cabin bag","100 ml per container, in one 1-litre bag shown at security (Wizz cabin baggage)"],["Duty-free bought after security","Allowed on board as an extra free item (Wizz cabin baggage)"],["Up to 24% alcohol by volume","Not subject to any restrictions (IATA)"],["More than 24% and up to 70%","Retail packaging, receptacles not exceeding 5 L, total net quantity 5 L per person (IATA)"]]
w['sources']=[["https://www.wizzair.com/en-gb/help-centre/restricted-items","Wizz Air &mdash; Restricted items on board"],["https://www.wizzair.com/en-gb/help-centre/booking-information-and-services/baggage/baggage-allowance/cabin-baggage","Wizz Air &mdash; Cabin baggage (liquids and duty-free)"]]+w['sources']
w['checked']='23 November 2026'
w['unofficial']=False
open('topics_new.json','w',encoding='utf8',newline='').write(json.dumps(d,indent=1,ensure_ascii=False)+('\n' if raw.endswith('\n') else ''))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
k='airline/wizz-air/alcohol'
x=l.get(k,{})
x['official']=['read 2026-11-23: Wizz Air restricted items page and cabin baggage page (wizzair.com help centre) in the browser pane']
x['reliable']=x.get('reliable',[])
x['other']=x.get('other',[])
x['date']='2026-11-23'
l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
