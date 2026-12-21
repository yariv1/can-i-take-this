import re,base64
NEW='We always recommend confirming with the links above, as they are the source.'
def fix(t):
    a=t.count('Please confirm with the links above.')
    t=t.replace('Please confirm with the links above.',NEW)
    t,b=re.subn(r"(Not published by [^\n]{0,60}?|Not an official [^\n]{0,60}? source)\. Please confirm before you (fly|travel)\.",r"\1. We always recommend confirming before you \2.",t)
    return t,a,b
for f in ['airline_compensation.js','airline_medication.js','baggage_detail.js','build.js','canitakethis.html','food_detail.js']:
    s=open(f,encoding='utf-8',newline='').read()
    s,a,b=fix(s)
    if f=='build.js':
        m=re.search(r"(const TA_LIB=/\*v37\*/Buffer\.from\(')([A-Za-z0-9+/=]+)(')",s)
        t,c,d=fix(base64.b64decode(m.group(2)).decode('utf-8'))
        s=s[:m.start(2)]+base64.b64encode(t.encode('utf-8')).decode()+s[m.end(2):]
        print('TA_LIB',c,d)
    open(f,'w',encoding='utf-8',newline='').write(s)
    print(f,a,b)
