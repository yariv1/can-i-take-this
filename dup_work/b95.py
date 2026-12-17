import json
R = '17 December 2026'
A = lambda u, t: "a('%s', %s)" % (u, json.dumps(t, ensure_ascii=False))

def q(s):
    return json.dumps(s, ensure_ascii=False)

def entry(slug, h, steps, note, src, qq, faq):
    return ("  %s: {\n    h: %s,\n    steps: [%s],\n    note: %s,\n    src: %s,\n    q: %s,\n    faq: %s,\n    read: %s\n  }" %
            (q(slug), q(h), ', '.join(q(x) for x in steps), q(note), src, q(qq), q(faq), q(R)))

D = []
D.append(entry('westjet', 'How to connect to WestJet WiFi',
    ['Turn on airplane mode in your device settings.', 'Connect to the WestJet Wi-Fi network.', 'Sign in to the WestJet app, then select WestJet Wi-Fi.', 'No app? Scan the QR code on the information card at your seat.'],
    'WestJet Wi-Fi is for WestJet Rewards members, and you can sign up during the flight. To see if your flight has it, look it up in the WestJet Flight Guide within 72 hours of departure. It runs from boarding until you leave the plane.',
    "'Official source: ' + " + A('https://www.westjet.com/en-ca/help/westjet-wifi', 'WestJet: WestJet Wi-Fi'),
    'How do I connect to WestJet WiFi?', 'Turn on airplane mode, connect to the WestJet Wi-Fi network, sign in to the WestJet app and select WestJet Wi-Fi.'))
D.append(entry('virgin-atlantic', 'How to connect to Virgin Atlantic WiFi',
    ['After take-off, keep your device on flight mode and turn Wi-Fi on.', 'Connect to the Virgin Atlantic network.', 'You are taken to virgin-atlantic-wifi.com.', 'On Starlink flights, log in with your Flying Club details. On other flights, choose a package.'],
    'Not a Flying Club member? Virgin Atlantic suggests joining before you fly.',
    "'Official source: ' + " + A('https://www.virginatlantic.com/en-EU/experience/inflight-entertainment/connectivity', 'Virgin Atlantic: Wi-Fi and your electronic devices'),
    'How do I connect to Virgin Atlantic WiFi?', 'After take-off, turn on Wi-Fi in flight mode, join the Virgin Atlantic network and use virgin-atlantic-wifi.com.'))
D.append(entry('alaska-airlines', 'How to connect to Alaska Airlines WiFi',
    ['Switch your device to airplane mode and turn Wi-Fi on.', 'Connect to the “AlaskaWiFi.com” or “Alaska_WiFi” network.', 'Open your browser and go to alaskawifi.com.', 'On a Starlink aircraft, sign in to Atmos Rewards, or join, to get free Wi-Fi.'],
    'Alaska says joining Atmos Rewards is free and can be done before or during the trip. Guests under 18 can instead enter their reservation details.',
    "'Unofficial guidance for the network name and address (Alaska’s own Wi-Fi page could not be read): ' + " + A('https://wise.com/gb/hub/airline/alaska-airlines/wifi', 'Wise: Alaska Airlines Wi-Fi') + " + '. Official source for the Atmos Rewards rule: ' + " + A('https://news.alaskaair.com/guest-experience/atmos-rewards-members-unlock-free-inflight-wi-fi-on-alaska-hawaiian-airlines-thanks-to-t-mobile/', 'Alaska Airlines newsroom: free inflight Wi-Fi'),
    'How do I connect to Alaska Airlines WiFi?', 'Unofficial guidance: turn on airplane mode and Wi-Fi, join “AlaskaWiFi.com” or “Alaska_WiFi” and open alaskawifi.com. Free Starlink Wi-Fi needs Atmos Rewards.'))
D.append(entry('hawaiian-airlines', 'How to connect to Hawaiian Airlines WiFi (Starlink)',
    ['At the main aircraft door, look for the Starlink decal: it marks planes that have the service.', 'Turn Wi-Fi on and choose the Starlink network in your list.', 'In the onboard portal, sign in to Atmos Rewards, or join in a few taps.'],
    'Atmos Rewards membership is free. Guests under 18 connect by entering their reservation details. Hawaiian does not plan Starlink on the Boeing 717 used for short inter-island flights.',
    "'Official source for the portal and membership: ' + " + A('https://news.alaskaair.com/guest-experience/atmos-rewards-members-unlock-free-inflight-wi-fi-on-alaska-hawaiian-airlines-thanks-to-t-mobile/', 'Hawaiian and Alaska newsroom: free inflight Wi-Fi') + " + '. Decal: ' + " + A('https://news.alaskaair.com/blog/hawaiian-debuts-high-speed-starlink-internet-on-select-flights/', 'Hawaiian: Starlink debut') + " + '. Boeing 717: ' + " + A('https://news.alaskaair.com/releases/hawaiian-airlines-now-offering-fast-and-free-starlink-wi-fi-across-entire-airbus-fleet/', 'Hawaiian: Starlink across the Airbus fleet'),
    'How do I connect to Hawaiian Airlines WiFi?', 'On a plane with the Starlink decal, turn on Wi-Fi, choose the Starlink network and sign in to or join Atmos Rewards in the portal.'))
D.append(entry('qantas', 'How to connect to Qantas WiFi',
    ['Turn on flight mode.', 'Select the “Qantas Free Wi-Fi” network in your device settings.', 'Follow the prompts on the “You’re connected” screen.', 'Page does not load? Type qantas.viasat.com into your browser.'],
    'Qantas suggests checking 24 to 48 hours before you fly: open the Qantas app, add the flight to My Trips and select “View onboard experience”.',
    "'Official source: ' + " + A('https://www.qantas.com/en-us/onboard/entertainment/wifi', 'Qantas: Wi-Fi'),
    'How do I connect to Qantas WiFi?', 'Turn on flight mode, select “Qantas Free Wi-Fi” and follow the prompts. If the page does not load, type qantas.viasat.com.'))
D.append(entry('air-france', 'How to connect to Air France WiFi',
    ['With airplane mode on, select the “AirFranceWifi” network in your device settings.', 'Turn off any VPN.', 'Go to the “AirFranceWifi” login portal. If it does not open by itself, type wifi.airfrance.com into your browser.', 'Enter your Flying Blue email address or membership number and your password.'],
    'The free high-speed Starlink Wi-Fi is for Flying Blue members, and joining is free. It is only on aircraft Air France has equipped so far.',
    "'Official source: ' + " + A('https://wwws.airfrance.us/information/prepare/divertissements-wifi-presse/wifi-a-bord', 'Air France: Inflight Wi-Fi'),
    'How do I connect to Air France WiFi?', 'Select “AirFranceWifi” with airplane mode on, turn off your VPN, open wifi.airfrance.com and log in with Flying Blue.'))
D.append(entry('british-airways', 'How to connect to British Airways WiFi',
    ['Wait for the crew to say you can connect.', 'Join the “BAWi-Fi” network in your Wi-Fi settings.', 'Above 10,000 ft, turn on flight mode.', 'Open your browser. If the page does not load by itself, type shop.ba.com.', 'For free messaging, tap the “free messaging” banner and sign in to The British Airways Club. Otherwise, buy a package.'],
    'Choose which device you want to use for the whole flight: BA says you cannot switch the connection between devices.',
    "'Official source: ' + " + A('https://www.britishairways.com/content/information/entertainment/wifi-on-board', 'British Airways: On-board Wi-Fi'),
    'How do I connect to British Airways WiFi?', 'Join “BAWi-Fi”, turn on flight mode above 10,000 ft, open your browser or shop.ba.com, then use free messaging or buy a package.'))
D.append(entry('singapore-airlines', 'How to connect to Singapore Airlines WiFi (KrisWorld)',
    ['Before the flight, add your KrisFlyer number to your booking.', 'At cruising altitude, connect to the KrisWorld network.', 'On the Wi-Fi portal, enter your details under “Complimentary Wi-Fi”.'],
    'Not a KrisFlyer member? You can join during the flight after connecting to KrisWorld, and you get a Wi-Fi code to use. In Premium Economy and Economy, the free plan works on one device at a time. The seat-pocket Wi-Fi card has more help.',
    "'Official source: ' + " + A('https://www.singaporeair.com/de_DE/de/flying-withus/entertainment/inflight-connectivity/', 'Singapore Airlines: Inflight connectivity (German page)') + " + '. Joining on board: ' + " + A('https://krisworld.singaporeair.com/wifi/tips.html', 'KrisWorld: Wi-Fi tips'),
    'How do I connect to Singapore Airlines WiFi?', 'Add your KrisFlyer number to the booking, connect to the KrisWorld network at cruising altitude and use “Complimentary Wi-Fi” in the portal.'))

META = {
 'westjet': ('WestJet', 'Connect to the WestJet Wi-Fi network, then sign in to the WestJet app and select WestJet Wi-Fi.'),
 'virgin-atlantic': ('Virgin Atlantic', 'Join the Virgin Atlantic network after take-off; the Wi-Fi site virgin-atlantic-wifi.com opens.'),
 'alaska-airlines': ('Alaska Airlines', 'Unofficial guidance: join “AlaskaWiFi.com” or “Alaska_WiFi”, then open alaskawifi.com.'),
 'hawaiian-airlines': ('Hawaiian Airlines', 'Choose the Starlink network, then sign in to or join Atmos Rewards in the onboard portal.'),
 'qantas': ('Qantas', 'Turn on flight mode, select “Qantas Free Wi-Fi” and follow the prompts.'),
 'air-france': ('Air France', 'Select “AirFranceWifi”, open wifi.airfrance.com and log in with Flying Blue.'),
 'british-airways': ('British Airways', 'Join “BAWi-Fi”, open your browser, then use free messaging or buy a package.'),
 'singapore-airlines': ('Singapore Airlines', 'Connect to the KrisWorld network, then use “Complimentary Wi-Fi” in the portal.'),
}
ONE = {
 'westjet': ['Join WestJet Wi-Fi', 'Then sign in to the WestJet app'], 'alaska-airlines': ['Join Alaska’s Wi-Fi', 'Then open alaskawifi.com'],
 'hawaiian-airlines': ['Join the Starlink network', 'Then use Atmos Rewards'], 'qantas': ['Join “Qantas Free Wi-Fi”', 'Then follow the prompts'],
 'air-france': ['Join “AirFranceWifi”', 'Then log in with Flying Blue'], 'british-airways': ['Join “BAWi-Fi”', 'Then open your browser'],
 'singapore-airlines': ['Join KrisWorld', 'Then use Complimentary Wi-Fi'],
}
VA = """,
  'virgin-atlantic': [
    { id: 'starlink', label: 'Starlink flights', verdict: 'Log in with Flying Club', sub: 'A350 fleet', head: 'On Starlink flights, join the Virgin Atlantic network and log in with your Flying Club details.', lines: ['Step 1: after take-off, keep flight mode on and turn Wi-Fi on.', 'Step 2: connect to the Virgin Atlantic network.', 'Step 3: you are taken to virgin-atlantic-wifi.com.', 'Step 4: log in with your Flying Club details.', DATA['virgin-atlantic'].note], src: [0] },
    { id: 'other', label: 'Other flights', verdict: 'Choose a package', sub: 'Aircraft without Starlink', head: 'On other flights, join the Virgin Atlantic network and pick a package on virgin-atlantic-wifi.com.', lines: ['Step 1: after take-off, keep flight mode on and turn Wi-Fi on.', 'Step 2: connect to the Virgin Atlantic network.', 'Step 3: you are taken to virgin-atlantic-wifi.com.', 'Step 4: pick messaging only, one hour or the whole flight.'], src: [0] }
  ]
};"""

p = 'wifi_connect.js'
s = open(p, encoding='utf-8', newline='').read()
nl = '\r\n' if '\r\n' in s else '\n'
s = s.replace('\r\n', '\n')

def sub(old, new):
    global s
    assert s.count(old) == 1, old
    s = s.replace(old, new)

sub("\n  }\n};\nconst META = {", "\n  },\n" + ",\n".join(D) + "\n};\nconst META = {")
sub("answer: 'Join “Oryx Comms” on board, then sign up to or use Privilege Club.' }\n};",
    "answer: 'Join “Oryx Comms” on board, then sign up to or use Privilege Club.' },\n" +
    ",\n".join("  %s: { name: %s, answer: %s }" % (q(k), q(v[0]), q(v[1])) for k, v in META.items()) + "\n};")
sub("    { id: 'onair',", "    { id: 'onair',")
sub("DATA.emirates.note] }\n  ]\n};", "DATA.emirates.note] }\n  ]" + VA)
sub("'qatar-airways': ['Join “Oryx Comms”', 'Then use Privilege Club']\n};",
    "'qatar-airways': ['Join “Oryx Comms”', 'Then use Privilege Club'],\n" +
    ",\n".join("  %s: %s" % (q(k), json.dumps(v, ensure_ascii=False)) for k, v in ONE.items()) + "\n};")
sub("unofficial: unofficial ? 'Saudia’s own Wi-Fi page could not be read, so these steps come from a named travel guide.' : undefined });",
    "unofficial: unofficial ? (slug === 'saudia' ? 'Saudia’s own Wi-Fi page could not be read, so these steps come from a named travel guide.' : 'Alaska’s own Wi-Fi page could not be read, so the network name and address come from a named travel guide.') : undefined });")
sub("Sources read 16 December 2026.", "Sources read 16 and 17 December 2026.")
open(p, 'w', encoding='utf-8', newline='').write(s.replace('\n', nl))

L = 'ladder_log.json'
t = open(L, encoding='utf-8', newline='').read()
rec = {"official": "https://www.alaskaair.com/content/travel-info/flight-experience/inflight-entertainment/wifi (HTTP 406, 17 Dec 2026); https://news.alaskaair.com/guest-experience/atmos-rewards-members-unlock-free-inflight-wi-fi-on-alaska-hawaiian-airlines-thanks-to-t-mobile/ read: Atmos rule, no network name or steps",
       "reliable": "https://wise.com/gb/hub/airline/alaska-airlines/wifi read 17 Dec 2026: network name, address, steps", "other": "not needed", "date": "2026-12-17"}
i = t.rindex('}')
body = t[:i].rstrip()
t = body + ',\n  "airline/alaska-airlines/wifi/connect": ' + json.dumps(rec) + '\n}' + t[i+1:]
json.loads(t)
open(L, 'w', encoding='utf-8', newline='').write(t)

M = 'lastmod_overrides.json'
t = open(M, encoding='utf-8').read()
d = json.loads(t)
for k in META:
    for u in ('/wifi/', '/wifi/connect/'):
        full = 'https://canitakethis.co/airline/' + k + u
        key = full
        if d and not next(iter(d)).startswith('http'):
            key = full.replace('https://canitakethis.co', '')
        d[key] = '2026-12-17'
open(M, 'w', encoding='utf-8').write(json.dumps(d, indent=1) + '\n')
