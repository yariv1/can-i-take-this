import re,html,subprocess,sys,json
U={
'air-new-zealand':'https://www.airnewzealand.com/wifi',
'latam':'https://www.latamairlines.com/gb/en/experience/during-flight/onboard-entertainment/onboard-connectivity',
'finnair':'https://www.finnair.com/us-en/in-flight-entertainment-and-wi-fi/wi-fi',
'iberia':'https://www.iberia.com/us/on-board/wifi/',
'virgin-australia':'https://www.virginaustralia.com/us/en/travel-info/onboard-experience/inflight-connectivity/',
'austrian':'https://www.austrian.com/us/en/internet-on-board',
'eurowings':'https://www.eurowings.com/en/information/on-board/in-flight-entertainment.html',
'tap-air-portugal':'https://www.flytap.com/en-us/on-board/wi-fi',
'thai-airways':'https://www.thaiairways.com/en-au/content/in-flight-experience/in-flight-connectivity/',
'malaysia-airlines':'https://www.malaysiaairlines.com/hq/en/experience/in-flight-offerings/wi-fi.html',
'vueling':'https://www.vueling.com/en/on-board/wifi-and-entertainment/',
'ethiopian-airlines':'https://www.ethiopianairlines.com/us/services/add-on-services/on-board-wifi',
'ita-airways':'https://www.ita-airways.com/us/en/world-of-ita-airways/services-on-board/connectivity-on-board',
'vietnam-airlines':'https://www.vietnamairlines.com/go/en/experience/wifi-onboard',
'icelandair':'https://www.icelandair.com/flights/internet/',
'aegean':'https://en.aegeanair.com/travel-info/travelling-with-aegean/on-board/wifi-onboard/',
'lot-polish':'https://www.lot.com/us/en/journey/on-board/inflight-wifi',
'philippine-airlines':'https://www.philippineairlines.com/ph/en/mypal-travel-boost/mypal-wifi.html',
}
for s,u in U.items():
    r=subprocess.run(['curl','-sL','--compressed','-m','25','-A','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36','-H','Accept-Language: en','-w','\n@@%{http_code}',u],capture_output=True)
    b,code=r.stdout.decode('utf8','replace').rsplit('@@',1)
    t=re.sub(r'(?is)<(script|style)[^>]*>.*?</\1>',' ',b)
    t=html.unescape(re.sub(r'<[^>]+>','\n',t))
    lines=[l.strip() for l in t.split('\n') if l.strip()]
    open('dup_work/t/w67/%s.txt'%s,'w',encoding='utf8').write('\n'.join(lines))
    txt=' '.join(lines)
    hits=[m.start() for m in re.finditer(r'(?i)airplane mode|aeroplane mode|flight mode|connect to the|network|browser|portal|SSID',txt)]
    print('==',s,code,len(txt))
    last=-999
    n=0
    for h in hits:
        if h-last<250: continue
        print('  -',txt[max(0,h-100):h+220]); last=h; n+=1
        if n>=6: break
