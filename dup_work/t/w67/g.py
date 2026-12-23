import re,html,subprocess
for s,w in [('finnair','finnair'),('iberia','iberia'),('austrian','austrian-airlines'),('latam','latam-airlines'),('eurowings','eurowings'),('icelandair','icelandair'),('aegean','aegean-airlines'),('vueling','vueling'),('korean-air','korean-air'),('lot-polish','lot-polish-airlines'),('philippine-airlines','philippine-airlines')]:
    r=subprocess.run(['curl','-sL','--compressed','-m','25','-A','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36','-w','\n@@%{http_code}','https://wise.com/gb/hub/airline/%s/wifi'%w],capture_output=True)
    b,code=r.stdout.decode('utf8','replace').rsplit('@@',1)
    t=re.sub(r'(?is)<(script|style)[^>]*>.*?</\1>',' ',b)
    t=' '.join(html.unescape(re.sub(r'<[^>]+>',' ',t)).split())
    open(s+'.wise.txt','w',encoding='utf8').write(t)
    i=re.search(r'(?i)how (do i|to) connect|how can I connect',t)
    print('==',s,code,len(t))
    if code=='200':
        for m in list(re.finditer(r'(?i)airplane mode|flight mode|connect to (the )?[“"A-Z]',t))[:3]:
            print('  -',t[max(0,m.start()-150):m.start()+350])
