import json
raw=open('topics_new.json',encoding='utf8',newline='').read()
d=json.loads(raw)
w=d['Etihad Airways']['liquids']
w['answer']="Cabin bag: liquids, aerosols, gels and creams must be in containers of 100 ml or less, in one transparent resealable bag of at most 1 litre, per Etihad's own prohibited-items page (read 23 November 2026). In checked baggage they are allowed, with Zamzam water up to 5 L and other liquids such as cooking oil up to 10 L. Medicines, baby milk and special diets are exempt in principle; check your departure airport."
sec=d['Etihad Airways']['liquids']['sections'][0]
sec['h']="💧 What Etihad says about liquids"
sec['p']="Etihad's own prohibited-items table lists drinks, soups, sauces, creams, lotions, perfumes, sprays, hair and shower gel, pressurised containers such as shaving foam and deodorant, and pastes such as toothpaste or mascara as allowed in cabin baggage only up to 100 ml per container, and allowed in checked baggage. Etihad adds that the limit you face depends on where you fly from, and that flights to or from the US and Australia have extra rules. The container and bag rule and the medicine, baby-food and special-diet exemption come from IATA, the airline industry body (unofficial). Airports can add stricter limits."
sec['table']['head']=["Question","What applies"]
sec['table']['rows']=[["Container size in cabin bag","Up to 100 ml each (Etihad)"],["Bag","One transparent resealable plastic bag, maximum 1 litre (IATA)"],["Liquids in checked baggage","Allowed (Etihad)"],["Zamzam water","Up to 5 L in checked baggage, up to 100 ml in cabin (Etihad)"],["Other liquids such as cooking oil","Up to 10 L in checked baggage, up to 100 ml in cabin (Etihad)"],["Medications, baby foods and special diets","In principle the restrictions do not apply, but consult your local airport to be sure (IATA)"],["Duty-free on US flights","Exempt only in a tamper-evident bag if bought after US Customs and Border Protection clearance in Abu Dhabi (Etihad)"]]
sec['list']=["<strong>Flights to or from Australia and the US:</strong> Etihad says extra rules apply for powders of 350 ml or 350 g and above; medicines and medically prescribed powders and formula are exempt when sealed and backed by supporting evidence."]
w['sources']=[["https://www.etihad.com/en/help/baggage-information/prohibited-items","Etihad Airways &mdash; Prohibited items and what you can take on board"]]+w['sources']
w['faq']=[["How much liquid can I take in my Etihad cabin bag?","Containers of 100 ml or less, in one transparent resealable bag of at most 1 litre. Liquids, aerosols, gels and creams can go in your checked baggage, with Zamzam water up to 5 L and other liquids up to 10 L."],["Does Etihad allow liquid medicine and baby food over the limit?","In principle the restrictions do not apply to medications, baby foods and special dietary requirements, but check your local airport. On flights to or from the US or Australia Etihad asks for supporting evidence and sealed packaging."]]
w['checked']='23 November 2026'
w['unofficial']=False
open('topics_new.json','w',encoding='utf8',newline='').write(json.dumps(d,indent=1,ensure_ascii=False)+('\n' if raw.endswith('\n') else ''))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
k='airline/etihad-airways/liquids'
x=l.get(k,{})
x['official']=['read 2026-11-23: Etihad prohibited items page (etihad.com/en/help/baggage-information) in the browser pane']
x.setdefault('reliable',['IATA travel and baggage page'])
x.setdefault('other',[])
x['date']='2026-11-23'
l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
