import re
h=open('dup_work/h62.md',encoding='utf8').read()
f='BLOG_ROADMAP.md'
b=open(f,'rb').read();crlf=b'\r\n' in b
t=b.decode('utf8').replace('\r\n','\n')
if 'SESSION 62 HANDOFF' not in t:
    t=h+t
    if crlf:t=t.replace('\n','\r\n')
    open(f,'wb').write(t.encode('utf8'))
M='C:/Users/yariv/.claude/projects/C--Users-yariv-Utility-Website-can-i-take-this/memory/project_blog_roadmap.md'
b=open(M,'rb').read();crlf=b'\r\n' in b
t=b.decode('utf8').replace('\r\n','\n')
if 'SESSION 62 HANDOFF' not in t:
    i=t.index('## SESSION 61 HANDOFF')
    head=t[:i]
    d='description: "SESSION 62 HANDOFF (2026-11-23). READ FIRST. origin/main=320f6c6f5 (auto advisories commit); local s33-integrate 5d2ef4cf0 + ~36 UNCOMMITTED/UNDEPLOYED files, gate 39/39; pages >=60% 116->105, >=70% 24->11; two hard rules; NEVER stop at blocked: ladder official->unofficial->global, browser pane opens many sites curl cannot; next = 11 pages >=70% then 94 at 60-70%; deploy only on his word"\n'
    head=re.sub(r'description: ".*?"\n',lambda m:d,head,count=1)
    t=head+h+t[i:]
    if crlf:t=t.replace('\n','\r\n')
    open(M,'wb').write(t.encode('utf8'))
print('ok')
