import json
raw=open('topics_new.json',encoding='utf8',newline='').read()
d=json.loads(raw)
w=d['Saudia']['alcohol']
w['answer']="No. Saudia's own terms (read 23 November 2026) say it does not serve or permit guests to carry or drink alcoholic beverages on its flights. The IATA limit of 5 L per person for drinks above 24% up to 70% is the general industry rule, but Saudia's rule is stricter, and Saudi Arabia also bans importing alcohol."
sec=w['sections'][0]
sec['h']="🍷 What Saudia says about alcohol, and the industry rule"
sec['p']="Saudia's passenger advice and notices page says it does not serve or permit guests to carry or drink alcoholic beverages on its flights, so do not pack alcohol in your cabin or checked bags on Saudia. The IATA table below is the general airline-industry rule, which other airlines follow, and does not override Saudia's ban. Full table: <a href=\"/plane/alcohol/\">alcohol on a plane</a>."
sec['table']['head']=["Question","What applies"]
sec['table']['rows']=[["Carrying alcohol on Saudia","Not permitted (Saudia terms)"],["Drinking alcohol on board","Not permitted, and not served (Saudia terms)"],["Up to 24% alcohol by volume","Not subject to restrictions under IATA, but Saudia does not permit it"],["More than 24% and up to 70%","IATA: retail packaging, receptacles not exceeding 5 L, 5 L per person, but Saudia does not permit it"],["Cabin bag at security","Liquid limits also apply at the checkpoint; see the liquids rule for Saudia"]]
w['sources']=[["https://www.saudia.com/pages/help/useful-links/legal-and-terms-and-conditions/saudia-terms-conditions-passenger-advice-notices-and-liability","Saudia &mdash; Terms, passenger advice, notices and liability (no alcohol carried or drunk)"]]+w['sources']
w['checked']='23 November 2026'
w['unofficial']=False
open('topics_new.json','w',encoding='utf8',newline='').write(json.dumps(d,indent=1,ensure_ascii=False)+('\n' if raw.endswith('\n') else ''))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
k='airline/saudia/alcohol'
x=l.get(k,{})
x['official']=['read 2026-11-23: Saudia terms, passenger advice, notices and liability page (saudia.com) in the browser pane']
x.setdefault('reliable',[]); x.setdefault('other',[])
x['date']='2026-11-23'
l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
