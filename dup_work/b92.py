import io
def rd(f): return io.open(f,encoding='utf8',newline='').read().replace('\r\n','\n')
def wr(f,s): io.open(f,'w',encoding='utf8',newline='').write(s)
def sub(s,a,b):
    assert s.count(a)==1,a; return s.replace(a,b)
def E(slug,name,h,steps,note,url,label,faq,answer,read='16 December 2026'):
    j=lambda x:"'"+x.replace("\\","\\\\").replace("'","\\'")+"'"
    return ("  %s: {\n    h: %s,\n    steps: [%s],\n    note: %s,\n    src: 'Official source: ' + a(%s, %s),\n    q: %s,\n    faq: %s,\n    read: %s\n  }"
      %(j(slug),j(h),', '.join(map(j,steps)),j(note),j(url),j(label),j('How do I connect to %s WiFi?'%name),j(faq),j(read))), "  %s: { name: %s, answer: %s }"%(j(slug),j(name),j(answer))
rows=[
E('delta','Delta','How to connect to Delta WiFi',
 ['Once the boarding door closes, switch your device to airplane mode and turn Wi-Fi on.','Choose “DeltaWiFi.com” from the list of networks.','On a Delta Sync aircraft, log in to your SkyMiles account, join SkyMiles for free, or pay for a flight pass. On a Wi-Fi Onboard (formerly Gogo) aircraft, buy a flight pass or choose free messaging.','Page did not open? Type deltawifi.com into your browser.'],
 'Still stuck? Delta suggests “Forget This Network” in your device settings, then joining again. Using a VPN: connect to the Wi-Fi first, then log in to the VPN.',
 'https://www.delta.com/us/en/onboard/inflight-entertainment/onboard-wifi','Delta: Onboard Wi-Fi',
 'Turn on airplane mode and Wi-Fi, choose “DeltaWiFi.com”, then log in with SkyMiles (free to join) or pay for a flight pass.',
 'Join “DeltaWiFi.com”, then log in with your free SkyMiles account or pay for a flight pass.','13 and 16 December 2026'.replace('13 and 16 December 2026','16 December 2026 (steps first read 13 October 2026)')),
E('southwest','Southwest','How to connect to Southwest WiFi',
 ['Put your device in airplane mode, then turn Wi-Fi on.','Choose the Southwest WiFi network.','Use the portal that opens, or type SouthwestWiFi.com into your browser.','For free Wi-Fi, log in with your Rapid Rewards username or Member number. Without a membership, join free or pay $8 per device per flight where that is offered.'],
 'Forgot your Rapid Rewards login? Choose the “Confirmation #” tab on the Wi-Fi activation page and enter your 6-digit confirmation number with your first and last name. This works when your account is linked to the booking.',
 'https://support.southwest.com/helpcenter/article/connecting-to-wifi','Southwest: How do I connect to WiFi onboard my flight?',
 'Turn on airplane mode and Wi-Fi, choose the Southwest WiFi network, open SouthwestWiFi.com and log in with Rapid Rewards or pay $8.',
 'Join the Southwest WiFi network and open SouthwestWiFi.com. Rapid Rewards members log in for free Wi-Fi.'),
E('united','United','How to connect to United WiFi',
 ['Before boarding, download the United app.','After boarding, turn on airplane mode and connect to United’s Wi-Fi network.','Go to unitedwifi.com in your browser.','Pay with a credit card or miles, or sign in to your MileagePlus account.'],
 'Page will not load? United says to turn off private relay and try unitedwifi.com again. Wi-Fi subscribers on United Express flights can sign in to the United app before the flight and use its verification code (My Account, Account security).',
 'https://www.united.com/en/us/fly/travel-experience/inflight-wifi.html','United: In-flight Wi-Fi',
 'Turn on airplane mode, connect to United’s Wi-Fi network and go to unitedwifi.com. If it will not load, turn off private relay.',
 'Turn on airplane mode, connect to United’s Wi-Fi network and go to unitedwifi.com.'),
E('american-airlines','American Airlines','How to connect to American Airlines WiFi',
 ['On a phone or tablet, turn on airplane mode, then turn Wi-Fi on.','Connect to the “aainflight.com” Wi-Fi signal.','Open a browser and enter aainflight.com if you are not redirected.','Choose “Free Wi-Fi” and sign in with your AAdvantage login, or choose “View Wi-Fi plans”.'],
 'Not an AAdvantage member? American says you can sign up free and then use the free Wi-Fi on your flight. To check before you fly whether your flight has Wi-Fi, look at your boarding pass or online.',
 'https://www.aa.com/web/i18n/travel-info/experience/entertainment/wi-fi-and-connectivity.html','American Airlines: Wi-Fi and connectivity',
 'Turn on airplane mode, connect to “aainflight.com”, open aainflight.com and choose “Free Wi-Fi” or “View Wi-Fi plans”.',
 'Connect to the “aainflight.com” signal, open aainflight.com and choose Free Wi-Fi or a paid plan.'),
E('air-canada','Air Canada','How to connect to Air Canada WiFi',
 ['Turn on Wi-Fi and connect to the “ACWiFi.com” network.','Open your browser and type acwifi.com in the address bar.','Follow the prompts to connect.'],
 'For the free Wi-Fi for Aeroplan members, have your last name and seat number ready: Air Canada says you connect with them on flights that offer it. You can also buy Wi-Fi with Aeroplan points.',
 'https://www.aircanada.com/ca/en/aco/home/fly/onboard/in-flight-entertainment-and-connectivity.html','Air Canada: In-flight entertainment and connectivity',
 'Connect to the “ACWiFi.com” network, type acwifi.com in your browser and follow the prompts.',
 'Connect to “ACWiFi.com”, type acwifi.com in your browser and follow the prompts.'),
E('emirates','Emirates','How to connect to Emirates WiFi',
 ['Starlink flights: connect to the Starlink Wi-Fi on board. Emirates says it is free for everyone.','Other flights: connect to the “OnAir” Wi-Fi network after take-off.','Log in if you are an Emirates Skywards member.','Choose a Wi-Fi plan and pay online.'],
 'Skywards member? Add your membership number to your booking before the flight. For the free services you need your date of birth as written on your Skywards profile and the seat number on your boarding pass.',
 'https://www.emirates.com/english/experience/inflight-entertainment/onboard-wifi/','Emirates: Onboard Wi-Fi',
 'On Starlink flights connect to the Starlink Wi-Fi. On other flights connect to “OnAir” after take-off, log in if you are a Skywards member and choose a plan.',
 'Join Starlink Wi-Fi where your flight has it; otherwise join “OnAir” after take-off.'),
E('jetblue','JetBlue','How to connect to JetBlue WiFi (Fly-Fi)',
 ['Open your device’s Wi-Fi settings and choose the Fly-Fi network.','Go to www.flyfi.com in your browser.','Follow the on-screen steps, including a short ad from one of JetBlue’s partners.'],
 'Fly-Fi not working? JetBlue says: keep the device in airplane mode, type www.FlyFi.com by hand, log in as a guest or with TrueBlue and accept the terms. If that fails, clear your cache and cookies and start again. On Apple devices that keep dropping, turn on Auto-Join for the network.',
 'https://www.jetblue.com/flying-with-us/wifi','JetBlue: Wi-Fi',
 'Choose the Fly-Fi network, go to www.flyfi.com and follow the prompts, including a short ad.',
 'Choose the Fly-Fi network and go to www.flyfi.com. It is free.'),
E('qatar-airways','Qatar Airways','How to connect to Qatar Airways WiFi (Oryx Comms)',
 ['Once on board, connect to the “Oryx Comms” Wi-Fi network.','Join Privilege Club, or enter your email address if you are already a member.'],
 'Qatar Airways says access is 45 minutes, or the full flight for Privilege Club members. Starlink is on select routes flown by the B777, A350 and B787, and an aircraft change can affect it.',
 'https://www.qatarairways.com/en-us/onboard/connectivity.html','Qatar Airways: Starlink on board',
 'Connect to the “Oryx Comms” network on board, then join Privilege Club or enter your member email address.',
 'Join “Oryx Comms” on board, then sign up to or use Privilege Club.'),
]
f='wifi_connect.js'; s=rd(f)
s=sub(s,"\n  }\n};\nconst META = {\n","\n  },\n"+",\n".join(r[0] for r in rows)+"\n};\nconst META = {\n")
s=sub(s,"\n};\nconst { CSS }",",\n"+",\n".join(r[1] for r in rows)+"\n};\nconst { CSS }")
s=sub(s,"d.src + ', read 16 December 2026.</p>","d.src + ', read ' + (d.read || '16 December 2026') + '.</p>")
s=sub(s,"module.exports = {","""// The steps live only on the Connect tab: take them off the Wi-Fi page so nothing is duplicated.
const strip = p => {
  if (!p) throw new Error('wifi_connect: missing Wi-Fi page');
  const render = p.render;
  p.render = x => render(x).replace(/<section class="bd-sec"><h2>[^<]*[Hh]ow to connect[\\s\\S]*?<\\/section>/g, '');
  p.faq = p.faq.filter(q => !/how do i connect/i.test(q[0]));
  p.desc = p.desc.replace('How to connect, where it works', 'Where it works');
};
module.exports = { apply: pages => Object.keys(DATA).forEach(s => strip(pages[s])),""")
wr(f,s)
f='airline_wifi.js'; s=io.open(f,encoding='utf8',newline='').read()
s=sub(s,'module.exports = out;','require("./wifi_connect.js").apply(out);\r\nmodule.exports = out;' if '\r\n' in s else 'require("./wifi_connect.js").apply(out);\nmodule.exports = out;')
wr(f,s)
f='lastmod_overrides.json'; t=io.open(f,encoding='utf8',newline='').read()
import json; j=json.loads(t)
for sl in "delta southwest united american-airlines air-canada emirates jetblue qatar-airways".split():
    j['/airline/%s/wifi/'%sl]='2026-12-16'; j['/airline/%s/wifi/connect/'%sl]='2026-12-16'
wr(f,json.dumps(j,indent=1,ensure_ascii=False)+('\n' if t.endswith('\n') else ''))
