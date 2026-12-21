p='audit_medication_dup.js'
s=open(p,encoding='utf-8',newline='').read()
o=r'<div class="help">[\s\S]*?<div class="hnote">[^<]*<\/div><\/div>/g'
assert s.count(o)==1
s=s.replace(o, r'<div class="help"><div class="help-h">[^<]*<\/div>(?:<a class="hitem"(?:(?!<\/a>)[\s\S])*<\/a>)*(?:<div class="hnote">[^<]*<\/div>)?<\/div>/g')
open(p,'w',encoding='utf-8',newline='').write(s)
