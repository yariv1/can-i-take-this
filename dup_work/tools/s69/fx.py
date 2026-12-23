import sys,re,subprocess
url,kw=sys.argv[1],sys.argv[2:]
b=subprocess.run(['curl','-sL','-m','40','-A','Mozilla/5.0',url],capture_output=True).stdout
t=b.decode('utf-8','ignore')
t=re.sub(r'(?is)<(script|style|nav|footer)[^>]*>.*?</\1>','',t)
t=re.sub(r'<[^>]+>',' ',t);t=re.sub(r'&nbsp;',' ',t);t=re.sub(r'\s+',' ',t)
print('LEN',len(t),url)
for k in kw:
    for m in list(re.finditer(k,t,re.I))[:2]:
        print('>>',k,':',t[max(0,m.start()-300):m.start()+900]);print()
