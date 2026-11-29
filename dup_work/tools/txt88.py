import re,html,sys
s=open(sys.argv[1],encoding='utf8',errors='replace').read()
m=s.split('<main',1)[-1] if '<main' in s else s
m=re.sub(r'(?s)<(script|style|svg|nav|header|footer).*?</\1>',' ',m)
m=re.sub(r'(?i)</(p|li|h\d|tr|div)>','\n',m)
t=html.unescape(re.sub('<[^>]+>',' ',m));t=re.sub(r'[ \t]+',' ',t);t=re.sub(r'\n\s*\n+','\n',t)
print(t[:int(sys.argv[2])])
