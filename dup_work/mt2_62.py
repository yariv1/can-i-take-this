import json
raw=open('country_unique.json',encoding='utf8',newline='').read()
d=json.loads(raw)
e=d['hub']['malta']
e['p'].append('Malta International Airport\'s customs page (the airport operator, repeating the customs rules) says arrivals from outside the EU use the green channel only if they carry no more cash or excise goods than allowed and no prohibited or restricted items; otherwise, or if in doubt, use the red channel. It lists as prohibited or restricted: smokeless tobacco (chewing tobacco, heets, snus, snuff), unbranded tobacco, flavoured tobacco, narcotics, protected animals, birds and bird skins, live plants and plant products, live animals, counterfeits, weapons and high-value items. Meat and dairy from outside the EU must be declared or you risk a fine, prosecution and confiscation; small personal amounts are allowed from the Faroe Islands and Greenland, and there is no limit from EU countries, Andorra, Iceland, Northern Ireland, Liechtenstein, Norway, San Marino and Switzerland.')
e['src']='Source read 23 November 2026: Malta International Airport, "Customs" page (maltairport.com). It is the airport operator, not the customs authority, whose own site was timing out.'
e['link']=['https://maltairport.com/practical-information/security-passport-control/customs/','Malta International Airport: customs']
t=d['tobacco']['malta']
t['p'].append('Malta International Airport\'s customs page adds that the allowance does not apply under 17, and that smokeless tobacco (chewing tobacco, heets, snus, snuff), unbranded tobacco and flavoured tobacco are on the prohibited or restricted list.')
t['src']+=' Also read 23 November 2026: Malta International Airport, Customs page (the airport operator).'
open('country_unique.json','w',encoding='utf8',newline='').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
p='ladder_log.json'
l=json.loads(open(p,encoding='utf8',newline='').read())
for k in ['country/malta','country/malta/tobacco']:
    x=l.get(k) or {'official':[],'reliable':[],'other':['none needed']}
    x['reliable']=list(x.get('reliable',[]))+['read 2026-11-23: Malta International Airport customs page (airport operator)']
    x['date']='2026-11-23'
    l[k]=x
open(p,'w',encoding='utf8',newline='').write(json.dumps(l,indent=1,ensure_ascii=False).replace('\n','\r\n'))
