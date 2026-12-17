import json, re, io

R = '17 December 2026'
def a(u, t): return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (u, t)
def off(u, t): return 'Official source: ' + a(u, t)
P = []
def add_(slug, name, h, steps, note, src, faq, answer, verdict, sub):
    P.append((slug, name, h, steps, note, src, 'How do I connect to %s WiFi?' % name, faq, R, answer, verdict, sub, None))

add_('air-new-zealand', 'Air New Zealand', 'How to connect to Air New Zealand WiFi',
 ['Switch your device to Flight Mode and wait a few minutes after take-off.', 'Turn Wi-Fi on while staying in Flight Mode.', 'Join the “AirNZ_InflightWiFi” network.', 'Go to wifi.airnz.com and follow the on-screen instructions.'],
 'Dropped off? Refresh the browser or go back to wifi.airnz.com. A VPN can get in the way: disconnect it, open a new browser and register again. To check your flight first, look for the Wi-Fi icon next to it in the Air NZ app.',
 off('https://www.airnewzealand.com/wifi', 'Air New Zealand: Inflight Wi-Fi'),
 'After take-off, stay in Flight Mode, turn on Wi-Fi, join “AirNZ_InflightWiFi” and go to wifi.airnz.com.',
 'Join “AirNZ_InflightWiFi”, then open wifi.airnz.com.', 'Join “AirNZ_InflightWiFi”', 'Then open wifi.airnz.com')
add_('virgin-australia', 'Virgin Australia', 'How to connect to Virgin Australia WiFi',
 ['In your device settings, switch to flight mode.', 'Turn Wi-Fi on and select the “VirginAustralia” network.', 'You are taken to the entertainment portal. If not, type wifi.virginaustralia.com.', 'Choose the free entertainment or buy an internet pass.'],
 'Page not loading? Use http, not https, switch off any VPN and use a supported browser.',
 off('https://www.virginaustralia.com/us/en/travel-info/onboard-experience/inflight-connectivity/', 'Virgin Australia: Inflight connectivity'),
 'Switch to flight mode, turn Wi-Fi on, select “VirginAustralia” and type wifi.virginaustralia.com if the portal does not load.',
 'Join “VirginAustralia”, then use the portal that opens.', 'Join “VirginAustralia”', 'The portal opens for you')
add_('tap-air-portugal', 'TAP Air Portugal', 'How to connect to TAP Air Portugal WiFi',
 ['Switch your device to flight mode, then enable Wi-Fi.', 'Connect to the TAP network.', 'If your browser does not open by itself, go to onboardwifi.flytap.com.', 'Check the package prices, pick one and pay if it costs money.'],
 'Wi-Fi is on TAP’s A330neo and A321LR neo aircraft, so other planes will not show the network.',
 off('https://www.flytap.com/en-us/on-board/wi-fi', 'TAP: Wi-Fi on board'),
 'Turn on flight mode and Wi-Fi, connect to the TAP network and open onboardwifi.flytap.com if no page appears.',
 'Connect to the TAP network, then open onboardwifi.flytap.com.', 'Join the TAP network', 'Then onboardwifi.flytap.com')
add_('malaysia-airlines', 'Malaysia Airlines', 'How to connect to Malaysia Airlines WiFi (MHconnect)',
 ['Turn on Airplane Mode before take-off.', 'At cruising altitude, open your Wi-Fi settings and connect to “MHconnect”.', 'Follow the steps on the screen and give your email address.'],
 'MHconnect is on all A350-900 and Boeing 737-8 aircraft and selected A330s.',
 off('https://www.malaysiaairlines.com/hq/en/experience/in-flight-offerings/wi-fi.html', 'Malaysia Airlines: Wi-Fi'),
 'Enable Airplane Mode, connect to “MHconnect” at cruising altitude and enter your email address.',
 'At cruising altitude join “MHconnect” and enter your email.', 'Join “MHconnect”', 'Then enter your email')
add_('ethiopian-airlines', 'Ethiopian Airlines', 'How to connect to Ethiopian Airlines WiFi (ShebaSkyConnect)',
 ['Go to settings and switch your device to Airplane mode.', 'Turn Wi-Fi on and select “ETInternet”.', 'You are redirected to the portal page.', 'Buy a pass, or use your free access.'],
 'A pass works on one device at a time. If the connection drops, reopen your browser. After an aircraft change, the access code still works on other Wi-Fi-equipped Ethiopian flights within its one-year validity.',
 off('https://www.ethiopianairlines.com/us/services/add-on-services/on-board-wifi', 'Ethiopian Airlines: On-board Wi-Fi'),
 'Turn on Airplane mode and Wi-Fi, select “ETInternet” and you are sent to the portal.',
 'Select “ETInternet” and the portal opens.', 'Select “ETInternet”', 'The portal opens for you')
add_('ita-airways', 'ITA Airways', 'How to connect to ITA Airways WiFi',
 ['Put your device in Airplane mode and turn on Wi-Fi.', 'When allowed, connect to “ITAAirwaysWIFI”.', 'Open your browser: you are redirected to the ITA Airways portal.', 'Choose your internet package and follow the instructions.'],
 'When you can connect depends on the aircraft: from boarding on the A330neo and A321neo, and above 10,000 feet on the A350-900.',
 off('https://www.ita-airways.com/us/en/world-of-ita-airways/services-on-board/connectivity-on-board', 'ITA Airways: Connectivity on board'),
 'Turn on Airplane mode and Wi-Fi, connect to “ITAAirwaysWIFI” and open your browser to reach the portal.',
 'Join “ITAAirwaysWIFI”, then open your browser.', 'Join “ITAAirwaysWIFI”', 'Then open your browser')
add_('vietnam-airlines', 'Vietnam Airlines', 'How to connect to Vietnam Airlines WiFi (LotusConnect)',
 ['Turn Wi-Fi on and connect to “LotusConnect”.', 'Wait for the login page, or scan the QR code on the seatback screen.', 'No page? Enter lotusconnect.vietnamairlines.com.vn or wifi.inflight.viasat.com in your browser.', 'Select a plan, or enter a voucher code.'],
 'Not every seat has a screen, so keep one of the two web addresses handy.',
 off('https://www.vietnamairlines.com/go/en/experience/wifi-onboard', 'Vietnam Airlines: Wi-Fi on board'),
 'Connect to “LotusConnect”, let the login page pop up or enter lotusconnect.vietnamairlines.com.vn, then pick a plan.',
 'Join “LotusConnect” and the login page should pop up.', 'Join “LotusConnect”', 'Then pick a plan')
add_('thai-airways', 'Thai Airways', 'How to connect to Thai Airways WiFi (THAI Sky Connect)',
 ['At check-in, find the Wi-Fi code on your boarding pass.', 'On board, open the Wi-Fi portal.', 'Log in with the code.'],
 'These are Thai’s steps for complimentary access. Join Royal Orchid Plus at least 24 hours before your flight to activate it. Thai’s pages do not give a network name, so look for it on board.',
 off('https://www.thaiairways.com/en-th/content/offers-Promotions/royal-orchid-plus/Complimentary-In-flight-Wi-Fi/', 'Thai Airways: Complimentary in-flight Wi-Fi'),
 'For complimentary access, take the Wi-Fi code from your boarding pass and log in on the on-board Wi-Fi portal.',
 'Log in on the portal with the code on your boarding pass.', 'Code is on your boarding pass', 'Enter it on the Wi-Fi portal')
add_('latam', 'LATAM', 'How to connect to LATAM WiFi (LATAM Play)',
 ['Turn on airplane mode, then Wi-Fi.', 'Select the “LATAM Play” network.', 'Open your browser and go to play.latam.com, or scan the QR code on your seat.', 'Sign in with your LATAM Pass username and password, or choose a paid package.'],
 'Have your LATAM Pass password ready for free messaging. Not a member? Creating an account is free.',
 off('https://latampass.latam.com/cl/es/wifi-a-bordo', 'LATAM Pass: Wi-Fi a bordo (Spanish)'),
 'Turn on airplane mode and Wi-Fi, select “LATAM Play”, go to play.latam.com and sign in with LATAM Pass.',
 'Join “LATAM Play”, then open play.latam.com.', 'Join “LATAM Play”', 'Then open play.latam.com')
add_('finnair', 'Finnair', 'How to connect to Finnair WiFi (Nordic Sky)',
 ['Set your device to flight mode.', 'Turn Wi-Fi on in your settings.', 'Join the “NORDIC SKY” network.', 'Go to wifi.finnair.com.', 'Select and buy your internet package.'],
 'A package stays on the device where you activate it and cannot be paused, so pick the right phone or laptop first. Power banks may not be used on board, so charge before you fly.',
 off('https://www.finnair.com/en/in-flight-entertainment-and-wi-fi/wi-fi', 'Finnair: Onboard Wi-Fi'),
 'Turn on flight mode and Wi-Fi, join “NORDIC SKY” and go to wifi.finnair.com.',
 'Join “NORDIC SKY”, then go to wifi.finnair.com.', 'Join “NORDIC SKY”', 'Then wifi.finnair.com')
add_('iberia', 'Iberia', 'How to connect to Iberia WiFi',
 ['Enable Flight Mode on your device.', 'Select the “Iberia WiFi” network.', 'The portal should open by itself.', 'If not, scan the QR code on your seat or type shop.iberia.com into your browser.'],
 'Iberia Club member? Check your password before you board: you cannot reset it in the air. Iberia Regional Air Nostrum aircraft have no Wi-Fi.',
 off('https://www.iberia.com/gb/on-board/wifi/', 'Iberia: WiFi on board'),
 'Enable flight mode, select “Iberia WiFi” and type shop.iberia.com if the portal does not open.',
 'Join “Iberia WiFi”; shop.iberia.com is the backup address.', 'Join “Iberia WiFi”', 'Portal opens, or shop.iberia.com')
add_('aegean', 'Aegean', 'How to connect to Aegean WiFi',
 ['Switch to flight mode, enable Wi-Fi and connect to “Aegean Wi-Fi”.', 'Scan the QR code on the seat in front of you, or open aegeanwifi.com.', 'Click “Connect to Internet” and check the options.', 'Log in with your seat number and surname, then activate your bundle.'],
 'Add your Miles+Bonus number to the booking before you fly, so your free access is recognised.',
 off('https://en.aegeanair.com/travel-info/travelling-with-aegean/on-board/wifi-onboard/', 'AEGEAN: Wi-Fi onboard'),
 'Connect to “Aegean Wi-Fi”, open aegeanwifi.com, click “Connect to Internet” and log in with seat number and surname.',
 'Join “Aegean Wi-Fi”, then open aegeanwifi.com.', 'Join “Aegean Wi-Fi”', 'Log in with seat and surname')
add_('vueling', 'Vueling', 'How to connect to Vueling WiFi',
 ['Activate airplane mode.', 'In Wi-Fi settings, connect to “Vueling Wi-Fi”.', 'The portal opens automatically.', 'Follow the steps in the portal: watch the ad for free time, or buy a package.'],
 'It works above 10,000 feet over mainland Europe and is limited over large bodies of water. Wi-Fi cannot be bought before the flight; on board you can pay with Google Pay, Apple Pay, Visa or Mastercard.',
 off('https://www.vueling.com/en/on-board/wifi', 'Vueling: Onboard Wi-Fi'),
 'Activate airplane mode, connect to “Vueling Wi-Fi” and follow the portal that opens.',
 'Join “Vueling Wi-Fi” and the portal opens by itself.', 'Join “Vueling Wi-Fi”', 'Portal opens automatically')
add_('austrian', 'Austrian Airlines', 'How to connect to Austrian FlyNet WiFi',
 ['Set your device to flight mode before take-off.', 'At cruising altitude, turn Wi-Fi on and select “Austrian FlyNet”.', 'Open your browser: the FlyNet portal opens automatically.', 'Click “Internet access” and choose a package, unless you bought one in advance.'],
 'For free messaging, log in with your Travel ID on the portal. FlyNet is only on selected flights: look for the Wi-Fi sign on the aircraft.',
 off('https://www.austrian.com/kr/en/internet-on-board', 'Austrian Airlines: FlyNet on board'),
 'Use flight mode, select “Austrian FlyNet” at cruising altitude and open your browser.',
 'Select “Austrian FlyNet”, then open your browser.', 'Join “Austrian FlyNet”', 'Then open your browser')
add_('icelandair', 'Icelandair', 'How to connect to Icelandair WiFi',
 ['Keep your device in flight mode and turn Wi-Fi on.', 'Choose the “Icelandair Internet Access” network.', 'Airbus A321LR or Boeing 737 MAX: go to icelandair.viasat.com.', 'Boeing 757 or 767: go to wifi.icelandairwifi.com.'],
 'The address depends on your aircraft, so try the other one if the first does not load. Wi-Fi works from boarding until you leave the plane, but not on domestic or Greenland flights.',
 off('https://www.icelandair.com/flights/internet/', 'Icelandair: Internet on your flight'),
 'Join “Icelandair Internet Access”, then open icelandair.viasat.com (A321LR, 737 MAX) or wifi.icelandairwifi.com (757, 767).',
 'Join “Icelandair Internet Access”; the web address depends on your aircraft.', 'Join “Icelandair Internet Access”', 'Address depends on the aircraft')
add_('korean-air', 'Korean Air', 'How to connect to Korean Air WiFi',
 ['Switch to airplane mode and turn Wi-Fi on.', 'Starlink flight: select the “wifi.koreanair.com” network, then tap “Connect” (iOS) or “Copy Link” (Android) on the pop-up.', 'Starlink: verify with the given name and seat number on your booking.', 'Other flights: select “Korean Air In-Flight”, enter wifi.koreanair.com and buy a plan.'],
 'If no pop-up appears, type wifi.koreanair.com into the address bar. Paid Wi-Fi starts above 10,000 feet and cannot be bought before the flight.',
 off('https://www.koreanair.com/contents/plan-your-travel/in-flight-experience/wi-fi?hl=en', 'Korean Air: In-flight Wi-Fi'),
 'Starlink flights use the “wifi.koreanair.com” network with your name and seat number; other flights use “Korean Air In-Flight” and a paid plan.',
 'Network name differs: Starlink and paid Wi-Fi flights.', 'Open wifi.koreanair.com', 'Network name depends on the flight')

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
new = {k: v for k, v in L.items() if k not in json.loads(s)}
blk = json.dumps(new, ensure_ascii=False, indent=2)[1:-2]
t = s.rstrip()
assert t.endswith('}')
io.open('ladder_log.json', 'w', encoding='utf-8', newline='').write(t[:-1].rstrip() + ',' + blk + '\n}' + s[len(t):])
print(len(P), 'airlines added')
