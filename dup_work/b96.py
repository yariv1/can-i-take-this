import json, re, io

R = '17 December 2026'
def a(u, t): return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (u, t)
def off(u, t): return 'Official source: ' + a(u, t)

# slug, name, heading, steps, note, src, question, faq, read, answer, verdict, sub, why
P = [
 ('air-india', 'Air India', 'How to connect to Air India WiFi',
  ['Switch on airplane mode and find the “Air India Wi-Fi” network.', 'The Wi-Fi portal opens by itself. If it does not, go to wifi.airindia.com.', 'Sign in with your last name, booking reference (or the last 4 digits of your ticket number), email and phone, then verify.', 'Choose a plan and pay if asked: you are connected automatically.'],
  'Air India says Wi-Fi is on select flights, shown on the Flight Status page. It accepts UPI and international credit or debit cards without OTP. Link your Maharaja Club ID in Manage Booking or at web check-in to get your member benefits.',
  off('https://www.airindia.com/in/en/experience/in-air/whats-on-my-ai/inflight-wi-fi.html', 'Air India: Inflight Wi-Fi'),
  'How do I connect to Air India WiFi?', 'Turn on airplane mode, join “Air India Wi-Fi”, go to wifi.airindia.com if the portal does not open, sign in with your travel details and choose a plan.', R,
  'Join “Air India Wi-Fi”, then sign in at wifi.airindia.com with your travel details.', 'Join “Air India Wi-Fi”', 'Then sign in with your booking details', None),
 ('japan-airlines', 'Japan Airlines', 'How to connect to Japan Airlines (JAL) WiFi',
  ['Turn on airplane mode, then turn Wi-Fi on.', 'Choose the “Japan Airlines” or “JAL-WiFi” network, or use “Connect to Inflight Wi-Fi” in the JAL app.', 'If the portal does not open, go to jal-wifi.com.', 'Follow the instructions, and pay if you need a paid plan.'],
  'Two network names exist, so pick whichever of them your device lists.',
  off('https://www.jal.co.jp/en-us/jal-experience/wifi.html', 'Japan Airlines: Wi-Fi'),
  'How do I connect to Japan Airlines WiFi?', 'Turn on airplane mode and Wi-Fi, choose “Japan Airlines” or “JAL-WiFi” and go to jal-wifi.com if the portal does not open.', '14 October 2026',
  'Join “Japan Airlines” or “JAL-WiFi”, or open jal-wifi.com.', 'Join “JAL-WiFi”', 'Or use the JAL app', None),
 ('aer-lingus', 'Aer Lingus', 'How to connect to Aer Lingus WiFi',
  ['Turn Wi-Fi on and open your browser.', 'Starlink flight: connect to the Aer Lingus WiFi network and follow the prompts.', 'Other aircraft: buy a plan on the Aer Lingus WiFi page.'],
  'Business Class and AerClub Concierge members get it free. One purchased session works on one device at a time.',
  off('https://www.aerlingus.com/experience/onboard-features/wifi-in-the-sky/on-board-wifi/', 'Aer Lingus: On-board Wi-Fi') + '. Starlink: ' + a('https://www.aerlingus.com/experience/onboard-features/wifi-in-the-sky/starlink-wifi/', 'Aer Lingus: Starlink Wi-Fi'),
  'How do I connect to Aer Lingus WiFi?', 'Turn on Wi-Fi and open your browser. On Starlink flights join the Aer Lingus WiFi network; on other aircraft buy a plan on the Aer Lingus WiFi page.', '14 October 2026',
  'Join the Aer Lingus WiFi network, open your browser and follow the prompts.', 'Join Aer Lingus WiFi', 'Then open your browser', None),
 ('klm', 'KLM', 'How to connect to KLM WiFi',
  ['Once seated (in some countries shortly after take-off), switch your device to airplane mode.', 'Connect to KLM’s Wi-Fi network.', 'Follow the pop-up steps to the onboard portal.', 'In the portal, activate the Message Pass or buy a WiFi Pass.'],
  'Flying Blue members use the Message Pass free, and the WiFi Pass free on flights within Europe. You can join during the flight. Not every aircraft has Wi-Fi: check My Trip or the KLM app.',
  off('https://www.klm.com/information/travel-class-extra-options/inflight-wifi', 'KLM: Inflight WiFi'),
  'How do I connect to KLM WiFi?', 'Switch to airplane mode, connect to KLM’s Wi-Fi network and follow the pop-up steps to the onboard portal.', R,
  'Connect to KLM’s Wi-Fi network in airplane mode, then use the onboard portal.', 'Join KLM’s Wi-Fi', 'Then follow the pop-up steps', None),
 ('lufthansa', 'Lufthansa', 'How to connect to Lufthansa WiFi (FlyNet)',
  ['Turn on flight mode, then turn Wi-Fi on.', 'Connect to the “FlyNet” network.', 'Open your browser and go to www.lufthansa-flynet.com.', 'Log in with Miles & More for free messaging, or choose a paid package.'],
  'On aircraft with the newer Starlink service (Lufthansa Group Wi-Fi), access is free with a Travel ID or Miles & More login. It is only on selected aircraft so far.',
  'Unofficial guidance for the connection steps (Lufthansa’s own Wi-Fi page could not be read today): ' + a('https://wise.com/gb/hub/airline/lufthansa/wifi', 'Wise: Lufthansa Wi-Fi') + '. Official source for Starlink access: ' + a('https://www.lufthansa.com/de/en/during-your-trip/lhg-wifi', 'Lufthansa Group Wi-Fi'),
  'How do I connect to Lufthansa WiFi?', 'Unofficial guidance: turn on flight mode and Wi-Fi, join “FlyNet”, open www.lufthansa-flynet.com and log in or choose a package.', R,
  'Unofficial guidance: join “FlyNet”, then open www.lufthansa-flynet.com.', 'Join “FlyNet”', 'Then open lufthansa-flynet.com',
  'Lufthansa’s own Wi-Fi page could not be read, so the connection steps come from a named travel guide.'),
 ('turkish-airlines', 'Turkish Airlines', 'How to connect to Turkish Airlines WiFi',
  ['Turn on airplane mode, then turn Wi-Fi on.', 'Above 10,000 feet, connect to the “TurkTelekom” or “TK_WiFi” network.', 'Open your browser to load the inflight portal.', 'Sign in with Miles&Smiles for your free allowance, or buy a pass.'],
  'Not a member yet? Turkish says you can create a Miles&Smiles membership on the login page before or during the flight. Paid passes are sold only during the flight, and a help video with the connection steps is on the PLANET seatback system.',
  'Unofficial guidance for the network names (Turkish Airlines’ page does not give them): ' + a('https://wise.com/gb/hub/airline/turkish-airlines/wifi', 'Wise: Turkish Airlines Wi-Fi') + '. Official source for membership, passes and the help video: ' + a('https://www.turkishairlines.com/en-us/flights/fly-different/inflight-connectivity/', 'Turkish Airlines: Connectivity'),
  'How do I connect to Turkish Airlines WiFi?', 'Unofficial guidance: join “TurkTelekom” or “TK_WiFi” above 10,000 feet, open your browser and sign in with Miles&Smiles or buy a pass.', R,
  'Unofficial guidance: join “TurkTelekom” or “TK_WiFi”, then sign in on the portal.', 'Join “TK_WiFi”', 'Or “TurkTelekom”, then sign in',
  'Turkish Airlines’ page does not give the network names, so they come from a named travel guide.'),
 ('cathay-pacific', 'Cathay Pacific', 'How to connect to Cathay Pacific WiFi',
  ['Switch on airplane mode.', 'Turn Wi-Fi on and connect to the “Cathay Pacific” network.', 'A portal pops up. If it does not, type wifi.cathaypacific.com.', 'Choose your access and start browsing.'],
  'No connection yet? Cathay says it may not work below the minimum altitude, in poor weather, while the aircraft switches between satellite beams or over the northern polar region.',
  off('https://flights.cathaypacific.com/en_US/flying-with-us/wifi/connectivity.html', 'Cathay Pacific: Wi-Fi and connectivity'),
  'How do I connect to Cathay Pacific WiFi?', 'Turn on airplane mode and Wi-Fi, join “Cathay Pacific” and type wifi.cathaypacific.com if the portal does not pop up.', R,
  'Join “Cathay Pacific”, then open wifi.cathaypacific.com if no page pops up.', 'Join “Cathay Pacific”', 'Then use the pop-up portal', None),
 ('swiss', 'SWISS', 'How to connect to SWISS Connect WiFi',
  ['Turn on airplane mode, then turn Wi-Fi on.', 'At cruising altitude, connect to the “SWISS Connect” network.', 'Open your browser: the portal should load by itself.', 'Pick a package, or log in for the access your ticket or status includes.'],
  'On selected aircraft a Travel ID or Miles & More login may be required, so have it ready.',
  'Unofficial guidance for the connection steps (SWISS’s own page could not be read today): ' + a('https://wise.com/gb/hub/airline/swiss-international-air-lines/wifi', 'Wise: SWISS Wi-Fi') + '. Official source for the login rule: ' + a('https://www.swiss.com/us/en/fly/on-board/swiss-connect', 'SWISS: SWISS Connect'),
  'How do I connect to SWISS WiFi?', 'Unofficial guidance: turn on airplane mode and Wi-Fi, join “SWISS Connect” at cruising altitude and open your browser.', R,
  'Unofficial guidance: join “SWISS Connect”, then open your browser.', 'Join “SWISS Connect”', 'Then open your browser',
  'SWISS’s own page could not be read, so the connection steps come from a named travel guide.'),
 ('el-al', 'El Al', 'How to connect to El Al WiFi',
  ['Switch your device to flight mode.', 'Turn Wi-Fi on and log in to the “EL AL WI-FI” network.', 'Scan the code with your device’s camera.', 'Portal did not load? Type wifi.elal.com into your browser.', 'Choose a plan and continue to payment.'],
  'Warned that the connection is not private? El Al’s magazine says to open the advanced details and continue to the site. Still stuck: forget the EL AL network, rejoin it and type wifi.elal.com. To move your plan to another device, open wifi.elal.com on it and choose “Switch Wi-Fi to this device” with your purchase email. Redeeming points needs your Matmid login, so have it with you.',
  off('https://digitaler.cld.bz/atmosphere302/79', 'EL AL in-flight magazine Atmosphere: In-flight Internet Service') + '. Matmid login: ' + a('https://www.elal.com/eng/onboard/flight-entertainment', 'EL AL: In-flight entertainment'),
  'How do I connect to El Al WiFi?', 'Turn on flight mode, join “EL AL WI-FI”, scan the code or type wifi.elal.com, then choose a plan.', R,
  'Join “EL AL WI-FI”, then open wifi.elal.com if no page loads.', 'Join “EL AL WI-FI”', 'Then open wifi.elal.com', None),
 ('avianca', 'Avianca', 'How to connect to Avianca WiFi',
  ['Turn on airplane mode and connect to the onboard Wi-Fi network.', 'In your browser, go to aviancaonair.com.', 'Choose your content, and select a Wi-Fi package if you want internet.'],
  'Movies, series and music on Avianca On Air cost nothing extra; internet access is sold as packages. Wi-Fi is still being rolled out, so not every aircraft has it.',
  off('https://www.avianca.com/en/avianca-experience/onboard/connectivity', 'Avianca: Onboard connectivity'),
  'How do I connect to Avianca WiFi?', 'Turn on airplane mode, join the onboard network, go to aviancaonair.com and choose a package.', '14 October 2026',
  'Join the onboard network, then go to aviancaonair.com.', 'Open aviancaonair.com', 'After joining the onboard network', None),
 ('sas', 'SAS', 'How to connect to SAS WiFi',
  ['Turn on airplane mode, then turn Wi-Fi on.', 'At cruising altitude, connect to the “SAS_WiFi” network.', 'Open your browser: it should send you to the SAS portal.', 'Log in with EuroBonus for free access, or choose a paid option if you are not a member.'],
  'The network name can differ on aircraft with Starlink, which SAS is still installing, so check the list on your device and the seat-pocket instructions.',
  'Unofficial guidance for the connection steps (SAS’s own page could not be read today): ' + a('https://wise.com/gb/hub/airline/scandinavian-airlines/wifi', 'Wise: SAS Wi-Fi') + '. Official source for free Starlink access: ' + a('https://www.sasgroup.net/newsroom/press-releases/2026/sas-goes-live-with-starlink-high-speed-wifi/', 'SAS Group: Starlink Wi-Fi press release'),
  'How do I connect to SAS WiFi?', 'Unofficial guidance: turn on airplane mode and Wi-Fi, join “SAS_WiFi”, open your browser and log in with EuroBonus.', R,
  'Unofficial guidance: join “SAS_WiFi”, then log in with EuroBonus on the portal.', 'Join “SAS_WiFi”', 'Then log in with EuroBonus',
  'SAS’s own page could not be read, so the connection steps come from a named travel guide.'),
 ('norwegian', 'Norwegian', 'How to connect to Norwegian WiFi',
  ['Put your device into flight mode and turn Wi-Fi on.', 'Connect to the network “Norwegian Internet Access”.', 'Open your browser. If the portal does not load, search norwegianwifi.com.', 'Choose your package and enter your details.'],
  'Norwegian says its Boeing 737 MAX 8 aircraft have no WiFi equipment installed yet, so the network will not appear there.',
  off('https://www.norwegian.com/us/travel-info/on-board/wifi/', 'Norwegian: WiFi'),
  'How do I connect to Norwegian WiFi?', 'Turn on flight mode and Wi-Fi, join “Norwegian Internet Access”, open your browser and choose a package.', '13 October 2026',
  'Join “Norwegian Internet Access”, then open your browser.', 'Join “Norwegian Internet Access”', 'Then open your browser', None),
 ('indigo', 'IndiGo', 'How to connect to IndiGo WiFi (Hello6E)',
  ['Before you fly, download the IndiGo app.', 'Turn on airplane mode.', 'Turn Wi-Fi on and connect to “Hello6E”.', 'Start streaming movies and music.'],
  'Hello6E is an entertainment network on selected routes and fleets: IndiGo’s page does not mention internet access. It works on phones and tablets, not laptops.',
  off('https://www.goindigo.in/in-flight-entertainment.html', 'IndiGo: In-flight entertainment'),
  'How do I connect to IndiGo WiFi?', 'Download the IndiGo app, turn on airplane mode, then Wi-Fi, and connect to “Hello6E”.', '14 October 2026',
  'Get the IndiGo app, then join “Hello6E” in airplane mode.', 'Join “Hello6E”', 'With the IndiGo app', None),
]

j = lambda v: json.dumps(v, ensure_ascii=False)
data, meta, one = [], [], []
for slug, name, h, steps, note, src, q, faq, read, answer, verdict, sub, why in P:
    d = {'h': h, 'steps': steps, 'note': note, 'src': src, 'q': q, 'faq': faq, 'read': read}
    if why: d['why'] = why
    data.append('  %s: %s' % (j(slug), j(d)))
    meta.append('  %s: %s' % (j(slug), j({'name': name, 'answer': answer})))
    one.append('  %s: %s' % (j(slug), j([verdict, sub])))

s = io.open('wifi_connect.js', encoding='utf-8', newline='').read()
nl = '\r\n' if '\r\n' in s else '\n'
s = s.replace('\r\n', '\n')
def add(before, block):
    global s
    assert s.count(before) == 1, before
    s = s.replace(before, ',\n' + ',\n'.join(block) + before)
add('\n};\nconst META', data)
add('\n};\nconst COMP', meta)
add('\n};\nconst PAGES', one)
old = "unofficial: unofficial ? (slug === 'saudia' ? "
i = s.index(old); k = s.index(' });', i)
s = s[:i] + "unofficial: unofficial ? (d.why || (slug === 'saudia' ? 'Saudia’s own Wi-Fi page could not be read, so these steps come from a named travel guide.' : 'Alaska’s own Wi-Fi page could not be read, so the network name and address come from a named travel guide.')) : undefined" + s[k:]
io.open('wifi_connect.js', 'w', encoding='utf-8', newline='').write(s.replace('\n', nl))

# lastmod: new pages and the Wi-Fi pages they were split from
s = io.open('lastmod_overrides.json', encoding='utf-8', newline='').read()
nl = '\r\n' if '\r\n' in s else '\n'
for p in P:
    for key in ('/airline/%s/wifi/connect/' % p[0], '/airline/%s/wifi/' % p[0]):
        pat = re.compile(r'("%s": ")[0-9-]+(")' % re.escape(key))
        if pat.search(s): s = pat.sub(r'\g<1>2026-12-17\2', s)
        else: s = s.replace('"/airline/ana/wifi/connect/": "2026-12-16",', '"/airline/ana/wifi/connect/": "2026-12-16",' + nl + '  "%s": "2026-12-17",' % key)
json.loads(s)
io.open('lastmod_overrides.json', 'w', encoding='utf-8', newline='').write(s)

# ladder log
s = io.open('ladder_log.json', encoding='utf-8', newline='').read()
L = json.loads(s)
for p in P:
    slug, why, src, read = p[0], p[12], p[5], p[8]
    links = re.findall(r'href="([^"]+)"', src)
    e = {'official': [], 'reliable': [], 'other': [], 'date': '2026-12-17'}
    for u in links:
        (e['reliable'] if 'wise.com' in u else e['official']).append('read %s: %s' % (read, u))
    if why: e['official'].append('tried 2026-12-17: own Wi-Fi page refused or gives no steps / network name')
    L['airline/%s/wifi/connect' % slug] = e
ind = 2 if '\n  "' in s else 1
out = json.dumps(L, ensure_ascii=False, indent=ind)
if '\r\n' in s: out = out.replace('\n', '\r\n')
io.open('ladder_log.json', 'w', encoding='utf-8', newline='').write(out + ('\n' if s.endswith('\n') else ''))
print(len(P), 'airlines added')
