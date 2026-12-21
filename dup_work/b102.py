import re,base64
s=open('build.js',encoding='utf-8',newline='').read()
m=re.search(r"(const TA_LIB=/\*v37\*/Buffer\.from\(')([A-Za-z0-9+/=]+)(')",s)
t=base64.b64decode(m.group(2)).decode('utf-8')
note='<div class="hnote">To be 100% sure, we always recommend confirming with the official channels.</div>'
tail='To be more sure and learn further, please check the links placed here above.'
ok='Please confirm with the links above.'
print('note',t.count(note),'tail',t.count(tail))
t=t.replace(note,'')
for x in re.findall(r".{0,200}"+re.escape(tail),t): print('...',x)
t=t.replace('The rule above is from the official rules. '+tail,ok).replace('The rule above is from the official airline rules. '+tail,ok)
t=re.sub(r"The rules above are taken from unofficial sources\. It doesn(’|\\u2019|\\')t mean that they are not correct, just not officially from '\+([^+]+?)\+'\. "+re.escape(tail),r"Not an official '+\2+' source. Please confirm before you travel.",t)
print('left',t.count(tail))
s=s[:m.start(2)]+base64.b64encode(t.encode('utf-8')).decode()+s[m.end(2):]
open('build.js','w',encoding='utf-8',newline='').write(s)
