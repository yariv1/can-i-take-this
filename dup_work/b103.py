p='audit_source_label.js'
s=open(p,encoding='utf-8',newline='').read()
A=r'((?:<a class="hitem"(?:(?!<\/a>)[\s\S])*<\/a>)'
o=r'<div class="help"><div class="help-h">([^<]*)<\/div>([\s\S]*?)<div class="hnote">/g'
assert s.count(o)==1
s=s.replace(o, r'<div class="help"><div class="help-h">([^<]*)<\/div>'+A+r'*)/g')
o=r'((?:<a class="hitem"[\s\S]*?<\/a>)+)<div class="hnote">[^<]*<\/div><\/div>'
assert s.count(o)==1
s=s.replace(o, A+r'+)(?:<div class="hnote">[^<]*<\/div>)?<\/div>')
open(p,'w',encoding='utf-8',newline='').write(s)
