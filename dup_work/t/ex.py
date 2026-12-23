import re
t=open('w_specialservices-other.html',encoding='utf8',errors='ignore').read()
i=t.find('"text":"Traveling with medication"')
seg=t[i:i+9000]
txt=re.findall(r'"text":"([^"]*)"',seg)
print(' | '.join(txt)[:4500].encode('ascii','ignore').decode())
