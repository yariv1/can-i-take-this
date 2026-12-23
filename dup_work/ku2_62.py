import json
raw=open('topics_new.json',encoding='utf8',newline='').read()
d=json.loads(raw)
SRC1=["https://www.kuwaitairways.com/Documents/pdf/Airline_passengers_and_batteries.pdf","Kuwait Airways &mdash; Batteries carried by airline passengers, FAQ (read from an archived copy)"]
SRC2=["https://www.kuwaitairways.com/en/is/free-baggage","Kuwait Airways &mdash; Baggage restrictions (read from an archived copy)"]
p=d['Kuwait Airways']['power']
p['answer']="Kuwait Airways hosts a battery FAQ (read 23 November 2026, archived copy, based on the US FAA rules): spare lithium batteries, including external battery packs, are banned from checked baggage and go in your carry-on. Consumer lithium-ion batteries up to 100 Wh are allowed; 101-160 Wh spares need airline approval and are limited to two, carry-on only. The ICAO rule from 27 March 2026 adds a limit of two power banks and no recharging in flight. The FAQ pre-dates that rule."
sec=p['sections'][0]
sec['h']="🔋 What Kuwait Airways says, and what ICAO adds"
sec['p']="The Kuwait Airways document is an older FAQ, so we mark the ICAO rule of 27 March 2026 separately. Confirm the current limit with Kuwait Airways."
sec['table']['head']=["Question","What applies"]
sec['table']['rows']=[["Power bank or spare lithium battery in checked baggage","Prohibited: spare lithium metal and lithium ion batteries, including external battery packs (Kuwait Airways FAQ)"],["Consumer lithium-ion batteries in carry-on","Allowed up to 100 Wh per battery; external chargers count as batteries (Kuwait Airways FAQ)"],["101-160 Wh batteries","Spares limited to two, carry-on only; devices containing them need airline approval (Kuwait Airways FAQ)"],["Damaged or recalled batteries","Not allowed, even inside a device (Kuwait Airways FAQ)"],["Spare protection","Protect terminals from short circuit; protect devices from accidental activation (Kuwait Airways FAQ)"],["Number of power banks","Two per passenger (ICAO, from 27 March 2026)"],["Recharging in flight","Prohibited (ICAO)"]]
sec['list']=["<strong>Note:</strong> e-cigarettes and vaporizers are also banned from checked baggage, per the same FAQ."]
p['faq']=[["How many power banks can I take on Kuwait Airways?","The ICAO standard from 27 March 2026 limits passengers to two. Kuwait Airways' older FAQ allows consumer lithium-ion batteries up to 100 Wh in carry-on and limits 101-160 Wh spares to two."],["Can I put a power bank in checked baggage on Kuwait Airways?","No. Kuwait Airways' FAQ says spare lithium batteries, including external battery packs, are prohibited in checked baggage."],["Can I charge my power bank on a Kuwait Airways flight?","Under the ICAO standard, passengers are prohibited from recharging power banks during flights."]]
p['sources']=[SRC1]+p['sources']
p['checked']='23 November 2026'
a=d['Kuwait Airways']['alcohol']
a['answer']="Kuwait Airways' baggage notice (read 23 November 2026, archived copy) gives no rule for spirits, wine or beer. It lists perfumes, hair sprays and medicines containing alcohol as allowed in limited amounts: 2 kg or 2 L in total, and 1 kg or 1 L per package, in hold or cabin. For drinks the IATA limit applies, 5 L per person for drinks above 24% up to 70%, and Kuwait itself bans importing alcohol."
s0=a['sections'][0]
s0['h']="🍷 What Kuwait Airways says about alcohol, and the industry rule"
s0['p']="Kuwait Airways' notice lists toiletries and medicines containing alcohol under dangerous goods carried in limited quantities, but names no rule for alcoholic drinks, so we show IATA, the airline industry body, for drinks. Airports and customs can add stricter limits. Full table: <a href=\"/plane/alcohol/\">alcohol on a plane</a>."
s0['table']['head']=["Question","What applies"]
s0['table']['rows']=[["Perfume, hair spray, medicine containing alcohol","2 kg or 2 L in total, 1 kg or 1 L per package, in hold or cabin (Kuwait Airways)"],["Up to 24% alcohol by volume","Not subject to any restrictions (IATA)"],["More than 24% and up to 70%","Retail packaging, receptacles not exceeding 5 L, total net quantity 5 L per person (IATA)"],["Cabin bag at security","100 ml containers in one 1-litre bag from Kuwait International Airport (Kuwait Airways)"]]
a['sources']=[SRC2]+a['sources']
a['checked']='23 November 2026'
a['unofficial']=False
open('topics_new.json','w',encoding='utf8',newline='').write(json.dumps(d,indent=1,ensure_ascii=False)+('\n' if raw.endswith('\n') else ''))
pp='ladder_log.json'
l=json.loads(open(pp,encoding='utf8',newline='').read())
for k in ['airline/kuwait-airways/power-bank','airline/kuwait-airways/alcohol']:
    x=l.get(k,{})
    x['official']=['read 2026-11-23: Kuwait Airways baggage restrictions page and batteries FAQ PDF via Wayback copies (live site blocks this IP)']
    x.setdefault('reliable',[]); x.setdefault('other',[])
    x['date']='2026-11-23'
    l[k]=x
open(pp,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
