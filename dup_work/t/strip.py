import re,sys,html
t=open(sys.argv[1],encoding='utf8',errors='ignore').read()
t=re.sub(r'(?s)<(script|style|noscript)[^>]*>.*?</\1>',' ',t)
t=re.sub(r'<[^>]+>',' ',t);t=html.unescape(t);t=re.sub(r'\s+',' ',t)
kw=sys.argv[2]
for m in re.finditer(kw,t,re.I):
    print('...',t[max(0,m.start()-200):m.start()+500]);print()
