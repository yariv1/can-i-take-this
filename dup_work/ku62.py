import json
raw=open('topics_new.json',encoding='utf8',newline='').read()
d=json.loads(raw)
w=d['Kuwait Airways']['liquids']
w['answer']="From Kuwait International Airport, Kuwait Airways' own baggage page (read 23 November 2026, from an archived copy) says each liquid, aerosol or gel container may hold at most 100 ml, even if partly full, in one resealable tamper-evident bag of at most 1 litre (20 x 20 cm) provided by the airport, one bag per passenger. Prescription medicine, infant food and milk, and health-diet food in reasonable quantities are exempt with proof, subject to security staff. Duty-free liquids are allowed in a sealed, tagged bag with the invoice."
sec=w['sections'][0]
sec['h']="💧 What Kuwait Airways says about liquids"
sec['p']="This is Kuwait Airways' own hand baggage notice, which applies to passengers boarding at or transiting through Kuwait International Airport, and says the airport authority (DGCA) may tighten it. Other airports on your route can set their own limits."
sec['table']['head']=["Question","What Kuwait Airways says"]
sec['table']['rows']=[["Container size","100 ml each, even if partially full"],["Bag","One resealable tamper-evident bag of at most 1 litre (20 x 20 cm), provided by the airport, one per passenger"],["Medicine, infant food and milk, diet food","Exempt in reasonable quantities for the whole flight including delays, with official proof on request and subject to security staff"],["Duty-free or on-board purchases","Allowed through transit if in a transparent tamper-evident bag marked with the country, airport or airline of origin and tagged with the purchase invoice"],["Crew in uniform","Exempt while on duty"],["Extra duty-free bag","You may carry one bag of duty-free items bought on the day of your flight on top of your hand baggage"]]
sec['list']=["<strong>Note:</strong> the notice warns the checks may stop you carrying duty-free liquids bought earlier, including on board, in your normal hand baggage, so check every transit airport."]
w['faq']=[["How much liquid can I take in my Kuwait Airways cabin bag?","From Kuwait International Airport: containers of 100 ml or less, even if partly full, in one resealable tamper-evident bag of at most 1 litre provided by the airport, one bag per passenger."],["Does Kuwait Airways allow liquid medicine and baby food over the limit?","Yes: prescription medicine, infant food and milk, and health-diet food in reasonable quantities for the flight are exempt, but security staff assess them and you must show official proof of the need if asked."],["Can I carry duty-free liquids on Kuwait Airways?","Yes, if they are in a transparent tamper-evident bag marked with the origin and tagged with the purchase invoice; the notice warns transit checks may still stop earlier purchases."]]
w['sources']=[["https://www.kuwaitairways.com/en/is/free-baggage","Kuwait Airways &mdash; Hand baggage and liquid restrictions (read from an archived copy)"]]+w.get('sources',[])
w['checked']='23 November 2026'
w['unofficial']=False
open('topics_new.json','w',encoding='utf8',newline='').write(json.dumps(d,indent=1,ensure_ascii=False)+('\n' if raw.endswith('\n') else ''))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
for k in ['airline/kuwait-airways/liquids']:
    x=l.get(k,{})
    x['official']=['read 2026-11-23: Kuwait Airways free baggage / hand baggage page (kuwaitairways.com) from a Wayback copy; the live site refuses connections from here']
    x.setdefault('reliable',[]); x.setdefault('other',[])
    x['date']='2026-11-23'
    l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
