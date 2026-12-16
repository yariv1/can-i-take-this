import io,json
f='wifi_connect.js'; s=io.open(f,encoding='utf8',newline='').read()
def sub(a,b):
    global s; assert s.count(a)==1,a; s=s.replace(a,b)
sub("tag: 'CONNECT TO WI-FI'","tag: 'WI-FI'")
sub("const h = COMP.__render(","let h = COMP.__render(")
sub("      // one way to connect = no picker","      if (unofficial) h = h.replace(/<small>Official guidance<\\/small>/g, '<small>Unofficial guidance</small>');\n      // one way to connect = no picker")
io.open(f,'w',encoding='utf8',newline='').write(s)
f='ladder_log.json'; t=io.open(f,encoding='utf8',newline='').read(); j=json.loads(t)
j['airline/saudia/wifi/connect']={"official":["tried 2026-12-16: saudia.com connectivity page: HTTP 403; saudia.com 2017 Wi-Fi press release: 'Work in Progress' page; no official connection steps read"],"reliable":["read 2026-12-16: Wise: Saudia Wi-Fi, availability, costs and how to connect https://wise.com/gb/hub/airline/saudia/wifi"],"other":["searched 2026-12-16: other guides give different network names; not used as a source"],"date":"2026-12-16"}
ind=1 if '\n "' in t.replace('\r\n','\n') else 2 if '\n  "' in t else None
out=json.dumps(j,indent=ind,ensure_ascii=False)+('\n' if t.endswith('\n') else '')
io.open(f,'w',encoding='utf8',newline='').write(out.replace('\n','\r\n') if '\r\n' in t else out)
