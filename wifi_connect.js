// "Connect to Wi-Fi" tab pages (/airline/<slug>/wifi/connect/) for airlines with a Wi-Fi page (user order 2026-12-16). Sources read 16 and 17 December 2026.
// Each entry is page-specific: heading, numbered steps, optional note, source line, FAQ answer.
const a = (u, t) => '<a href="' + u + '" target="_blank" rel="noopener">' + t + '</a>';
const DATA = {
  ana: {
    h: 'How to connect to ANA WiFi (international flights)',
    steps: ['Turn on airplane mode.', 'Turn on Wi-Fi and join the network “ANA WiFi Service”.', 'Scan the QR code, or open portal.inflight.ana-panasonic.aero in your browser.', 'Tap “Connect Internet”.'],
    note: 'Page will not open? ANA gives two other addresses to type: wifi.inflight.viasat.com or www.ana-inflight-wifi.com. On the A380, 787 and 777, have the voucher code from ANA’s email ready: it is sent at least two hours before departure to passengers who registered an email address.',
    src: 'Official source: ' + a('https://www.ana.co.jp/en/jp/guide/inflight/service/international/wifi/', 'ANA: Wi-Fi Service (International Flights)'),
    q: 'How do I connect to ANA WiFi?',
    faq: 'On international flights, turn on airplane mode, turn on Wi-Fi, join “ANA WiFi Service”, then scan the QR code or open portal.inflight.ana-panasonic.aero and tap “Connect Internet”.'
  },
  'gulf-air': {
    h: 'How to connect to Gulf Air WiFi (Starlink or Falcon Wi-Fi)',
    steps: ['Starlink aircraft: turn on Wi-Fi while in airplane mode, then select “Gulf Air Starlink” in your settings.', 'Falcon Wi-Fi aircraft: select the “Falcon Wi-Fi” network on board.', 'Falcon Wi-Fi opens a portal: choose “Get for Free”.'],
    note: 'Not sure which you have? The network name in your Wi-Fi list tells you.',
    src: 'Official source for Starlink: ' + a('https://www.gulfair.com/connectivity', 'Gulf Air: Connectivity') + '. Falcon Wi-Fi steps: ' + a('https://www.zawya.com/en/press-release/companies-news/gulf-air-elevates-travel-experience-with-complimentary-in-flight-wi-fi-falcon-wi-fi-537745', 'Gulf Air press release of 12 March 2024, published by Zawya'),
    q: 'How do I connect to Gulf Air WiFi?',
    faq: 'On Starlink aircraft, turn on Wi-Fi in airplane mode and select “Gulf Air Starlink”. On Falcon Wi-Fi aircraft, select the “Falcon Wi-Fi” network and choose “Get for Free” in the portal.'
  },
  'etihad-airways': {
    h: 'How to connect to Etihad WiFi (Etihad Wi-Fly)',
    steps: ['Turn on Wi-Fi on your phone or laptop. Airplane mode can stay on.', 'Join the network “Etihad Wi-Fly”.', 'Open your browser to reach the Wi-Fi portal.', 'Pick a package, or sign in to your Etihad Guest account for the free chat access.'],
    note: 'Paid packages can only be bought on board, after the seatbelt signs are switched off.',
    src: 'Official source: ' + a('https://www.etihad.com/en/plan/fly-with-etihad/onboard-services/wifi-and-entertainment', 'Etihad: Wi-Fi and entertainment'),
    q: 'How do I connect to Etihad WiFi?',
    faq: 'Turn on Wi-Fi, join the “Etihad Wi-Fly” network, open your browser, then pick a package or sign in to your Etihad Guest account.'
  },
  saudia: {
    h: 'How to connect to Saudia WiFi',
    steps: ['Turn on airplane mode, then turn Wi-Fi back on.', 'Above 10,000 feet, join the Saudia network, listed as “SAUDIA_WIFI”.', 'Open your browser: it should send you to the Saudia portal.', 'Choose a package and pay, or enter the voucher code if you were given one.'],
    note: 'Guides do not all give the same network name, so pick the Saudia one shown on your device. The guide says First, Business and AlFursan elite passengers often get a free code, printed on the boarding pass or handed out by crew.',
    src: 'Unofficial guidance (Saudia’s own Wi-Fi page could not be read): ' + a('https://wise.com/gb/hub/airline/saudia/wifi', 'Wise: Saudia Wi-Fi, availability, costs and how to connect'),
    q: 'How do I connect to Saudia WiFi?',
    faq: 'Unofficial guidance: turn on airplane mode and Wi-Fi, join the Saudia network (listed as “SAUDIA_WIFI”), open your browser, then choose a package or enter a voucher code.'
  },
  'delta': {
    h: 'How to connect to Delta WiFi',
    steps: ['Once the boarding door closes, switch your device to airplane mode and turn Wi-Fi on.', 'Choose “DeltaWiFi.com” from the list of networks.', 'On a Delta Sync aircraft, log in to your SkyMiles account, join SkyMiles for free, or pay for a flight pass. On a Wi-Fi Onboard (formerly Gogo) aircraft, buy a flight pass or choose free messaging.', 'Page did not open? Type deltawifi.com into your browser.'],
    note: 'Still stuck? Delta suggests “Forget This Network” in your device settings, then joining again. Using a VPN: connect to the Wi-Fi first, then log in to the VPN.',
    src: 'Official source: ' + a('https://www.delta.com/us/en/onboard/inflight-entertainment/onboard-wifi', 'Delta: Onboard Wi-Fi'),
    q: 'How do I connect to Delta WiFi?',
    faq: 'Turn on airplane mode and Wi-Fi, choose “DeltaWiFi.com”, then log in with SkyMiles (free to join) or pay for a flight pass.',
    read: '13 October 2026 (help with problems: 16 December 2026)'
  },
  'southwest': {
    h: 'How to connect to Southwest WiFi',
    steps: ['Put your device in airplane mode, then turn Wi-Fi on.', 'Choose the Southwest WiFi network.', 'Use the portal that opens, or type SouthwestWiFi.com into your browser.', 'For free Wi-Fi, log in with your Rapid Rewards username or Member number. Without a membership, join free or pay $8 per device per flight where that is offered.'],
    note: 'Forgot your Rapid Rewards login? Choose the “Confirmation #” tab on the Wi-Fi activation page and enter your 6-digit confirmation number with your first and last name. This works when your account is linked to the booking.',
    src: 'Official source: ' + a('https://support.southwest.com/helpcenter/article/connecting-to-wifi', 'Southwest: How do I connect to WiFi onboard my flight?'),
    q: 'How do I connect to Southwest WiFi?',
    faq: 'Turn on airplane mode and Wi-Fi, choose the Southwest WiFi network, open SouthwestWiFi.com and log in with Rapid Rewards or pay $8.',
    read: '16 December 2026'
  },
  'united': {
    h: 'How to connect to United WiFi',
    steps: ['Before boarding, download the United app.', 'After boarding, turn on airplane mode and connect to United’s Wi-Fi network.', 'Go to unitedwifi.com in your browser.', 'Pay with a credit card or miles, or sign in to your MileagePlus account.'],
    note: 'Page will not load? United says to turn off private relay and try unitedwifi.com again. Wi-Fi subscribers on United Express flights can sign in to the United app before the flight and use its verification code (My Account, Account security).',
    src: 'Official source: ' + a('https://www.united.com/en/us/fly/travel-experience/inflight-wifi.html', 'United: In-flight Wi-Fi'),
    q: 'How do I connect to United WiFi?',
    faq: 'Turn on airplane mode, connect to United’s Wi-Fi network and go to unitedwifi.com. If it will not load, turn off private relay.',
    read: '16 December 2026'
  },
  'american-airlines': {
    h: 'How to connect to American Airlines WiFi',
    steps: ['On a phone or tablet, turn on airplane mode, then turn Wi-Fi on.', 'Connect to the “aainflight.com” Wi-Fi signal.', 'Open a browser and enter aainflight.com if you are not redirected.', 'Choose “Free Wi-Fi” and sign in with your AAdvantage login, or choose “View Wi-Fi plans”.'],
    note: 'Not an AAdvantage member? American says you can sign up free and then use the free Wi-Fi on your flight. To check before you fly whether your flight has Wi-Fi, look at your boarding pass or online. Wi-Fi not working, or a billing question? Choose “Contact Us” in the Wi-Fi portal: American says the portal names the provider on your plane (Wi-Fi Onboard by Intelsat, Connected by Viasat or Panasonic), and each handles its own help.',
    src: 'Official source: ' + a('https://www.aa.com/web/i18n/travel-info/experience/entertainment/wi-fi-and-connectivity.html', 'American Airlines: Wi-Fi and connectivity'),
    q: 'How do I connect to American Airlines WiFi?',
    faq: 'Turn on airplane mode, connect to “aainflight.com”, open aainflight.com and choose “Free Wi-Fi” or “View Wi-Fi plans”.',
    read: '18 December 2026'
  },
  'air-canada': {
    h: 'How to connect to Air Canada WiFi',
    steps: ['Turn on Wi-Fi and connect to the “ACWiFi.com” network.', 'Open your browser and type acwifi.com in the address bar.', 'Follow the prompts to connect.'],
    note: 'For the free Wi-Fi for Aeroplan members, have your last name and seat number ready: Air Canada says you connect with them on flights that offer it. You can also buy Wi-Fi with Aeroplan points.',
    src: 'Official source: ' + a('https://www.aircanada.com/ca/en/aco/home/fly/onboard/in-flight-entertainment-and-connectivity.html', 'Air Canada: In-flight entertainment and connectivity'),
    q: 'How do I connect to Air Canada WiFi?',
    faq: 'Connect to the “ACWiFi.com” network, type acwifi.com in your browser and follow the prompts.',
    read: '16 December 2026'
  },
  'emirates': {
    h: 'How to connect to Emirates WiFi',
    steps: ['Starlink flights: connect to the Starlink Wi-Fi on board. Emirates says it is free for everyone.', 'Other flights: connect to the “OnAir” Wi-Fi network after take-off.', 'Log in if you are an Emirates Skywards member.', 'Choose a Wi-Fi plan and pay online.'],
    note: 'Skywards member? Add your membership number to your booking before the flight. For the free services you need your date of birth as written on your Skywards profile and the seat number on your boarding pass.',
    src: 'Official source: ' + a('https://www.emirates.com/english/experience/inflight-entertainment/onboard-wifi/', 'Emirates: Onboard Wi-Fi'),
    q: 'How do I connect to Emirates WiFi?',
    faq: 'On Starlink flights connect to the Starlink Wi-Fi. On other flights connect to “OnAir” after take-off, log in if you are a Skywards member and choose a plan.',
    read: '16 December 2026'
  },
  'jetblue': {
    h: 'How to connect to JetBlue WiFi (Fly-Fi)',
    steps: ['Open your device’s Wi-Fi settings and choose the Fly-Fi network.', 'Go to www.flyfi.com in your browser.', 'Follow the on-screen steps, including a short ad from one of JetBlue’s partners.'],
    note: 'Fly-Fi not working? JetBlue says: keep the device in airplane mode, type www.FlyFi.com by hand, log in as a guest or with TrueBlue and accept the terms. If that fails, clear your cache and cookies and start again. On Apple devices that keep dropping, turn on Auto-Join for the network.',
    src: 'Official source: ' + a('https://www.jetblue.com/flying-with-us/wifi', 'JetBlue: Wi-Fi'),
    q: 'How do I connect to JetBlue WiFi?',
    faq: 'Choose the Fly-Fi network, go to www.flyfi.com and follow the prompts, including a short ad.',
    read: '16 December 2026'
  },
  'qatar-airways': {
    h: 'How to connect to Qatar Airways WiFi (Oryx Comms)',
    steps: ['Once on board, connect to the “Oryx Comms” Wi-Fi network.', 'Join Privilege Club, or enter your email address if you are already a member.'],
    note: 'Qatar Airways says access is 45 minutes, or the full flight for Privilege Club members. Starlink is on select routes flown by the B777, A350 and B787, and an aircraft change can affect it.',
    src: 'Official source: ' + a('https://www.qatarairways.com/en-us/onboard/connectivity.html', 'Qatar Airways: Starlink on board'),
    q: 'How do I connect to Qatar Airways WiFi?',
    faq: 'Connect to the “Oryx Comms” network on board, then join Privilege Club or enter your member email address.',
    read: '16 December 2026'
  },
  "westjet": {
    h: "How to connect to WestJet WiFi",
    steps: ["Turn on airplane mode in your device settings.", "Connect to the WestJet Wi-Fi network.", "Sign in to the WestJet app, then select WestJet Wi-Fi.", "No app? Scan the QR code on the information card at your seat."],
    note: "WestJet Wi-Fi is for WestJet Rewards members, and you can sign up during the flight. To see if your flight has it, look it up in the WestJet Flight Guide within 72 hours of departure. It runs from boarding until you leave the plane.",
    src: 'Official source: ' + a('https://www.westjet.com/en-ca/help/westjet-wifi', "WestJet: WestJet Wi-Fi"),
    q: "How do I connect to WestJet WiFi?",
    faq: "Turn on airplane mode, connect to the WestJet Wi-Fi network, sign in to the WestJet app and select WestJet Wi-Fi.",
    read: "17 December 2026"
  },
  "virgin-atlantic": {
    h: "How to connect to Virgin Atlantic WiFi",
    steps: ["After take-off, keep your device on flight mode and turn Wi-Fi on.", "Connect to the Virgin Atlantic network.", "You are taken to virgin-atlantic-wifi.com.", "On Starlink flights, log in with your Flying Club details. On other flights, choose a package."],
    note: "Not a Flying Club member? Virgin Atlantic suggests joining before you fly.",
    src: 'Official source: ' + a('https://www.virginatlantic.com/en-EU/experience/inflight-entertainment/connectivity', "Virgin Atlantic: Wi-Fi and your electronic devices"),
    q: "How do I connect to Virgin Atlantic WiFi?",
    faq: "After take-off, turn on Wi-Fi in flight mode, join the Virgin Atlantic network and use virgin-atlantic-wifi.com.",
    read: "17 December 2026"
  },
  "alaska-airlines": {
    h: "How to connect to Alaska Airlines WiFi",
    steps: ["Switch your device to airplane mode and turn Wi-Fi on.", "Connect to the “AlaskaWiFi.com” or “Alaska_WiFi” network.", "Open your browser and go to alaskawifi.com.", "On a Starlink aircraft, sign in to Atmos Rewards, or join, to get free Wi-Fi."],
    note: "Alaska says joining Atmos Rewards is free and can be done before or during the trip. Guests under 18 can instead enter their reservation details.",
    src: 'Unofficial guidance for the network name and address (Alaska’s own Wi-Fi page could not be read): ' + a('https://wise.com/gb/hub/airline/alaska-airlines/wifi', "Wise: Alaska Airlines Wi-Fi") + '. Official source for the Atmos Rewards rule: ' + a('https://news.alaskaair.com/guest-experience/atmos-rewards-members-unlock-free-inflight-wi-fi-on-alaska-hawaiian-airlines-thanks-to-t-mobile/', "Alaska Airlines newsroom: free inflight Wi-Fi"),
    q: "How do I connect to Alaska Airlines WiFi?",
    faq: "Unofficial guidance: turn on airplane mode and Wi-Fi, join “AlaskaWiFi.com” or “Alaska_WiFi” and open alaskawifi.com. Free Starlink Wi-Fi needs Atmos Rewards.",
    read: "17 December 2026"
  },
  "hawaiian-airlines": {
    h: "How to connect to Hawaiian Airlines WiFi (Starlink)",
    steps: ["At the main aircraft door, look for the Starlink decal: it marks planes that have the service.", "Turn Wi-Fi on and choose the Starlink network in your list.", "In the onboard portal, sign in to Atmos Rewards, or join in a few taps."],
    note: "Atmos Rewards membership is free. Guests under 18 connect by entering their reservation details. Hawaiian does not plan Starlink on the Boeing 717 used for short inter-island flights.",
    src: 'Official source for the portal and membership: ' + a('https://news.alaskaair.com/guest-experience/atmos-rewards-members-unlock-free-inflight-wi-fi-on-alaska-hawaiian-airlines-thanks-to-t-mobile/', "Hawaiian and Alaska newsroom: free inflight Wi-Fi") + '. Decal: ' + a('https://news.alaskaair.com/blog/hawaiian-debuts-high-speed-starlink-internet-on-select-flights/', "Hawaiian: Starlink debut") + '. Boeing 717: ' + a('https://news.alaskaair.com/releases/hawaiian-airlines-now-offering-fast-and-free-starlink-wi-fi-across-entire-airbus-fleet/', "Hawaiian: Starlink across the Airbus fleet"),
    q: "How do I connect to Hawaiian Airlines WiFi?",
    faq: "On a plane with the Starlink decal, turn on Wi-Fi, choose the Starlink network and sign in to or join Atmos Rewards in the portal.",
    read: "17 December 2026"
  },
  "qantas": {
    h: "How to connect to Qantas WiFi",
    steps: ["Turn on flight mode.", "Select the “Qantas Free Wi-Fi” network in your device settings.", "Follow the prompts on the “You’re connected” screen.", "Page does not load? Type qantas.viasat.com into your browser."],
    note: "Qantas suggests checking 24 to 48 hours before you fly: open the Qantas app, add the flight to My Trips and select “View onboard experience”.",
    src: 'Official source: ' + a('https://www.qantas.com/en-us/onboard/entertainment/wifi', "Qantas: Wi-Fi"),
    q: "How do I connect to Qantas WiFi?",
    faq: "Turn on flight mode, select “Qantas Free Wi-Fi” and follow the prompts. If the page does not load, type qantas.viasat.com.",
    read: "17 December 2026"
  },
  "air-france": {
    h: "How to connect to Air France WiFi",
    steps: ["With airplane mode on, select the “AirFranceWifi” network in your device settings.", "Turn off any VPN.", "Go to the “AirFranceWifi” login portal. If it does not open by itself, type wifi.airfrance.com into your browser.", "Enter your Flying Blue email address or membership number and your password."],
    note: "The free high-speed Starlink Wi-Fi is for Flying Blue members, and joining is free. It is only on aircraft Air France has equipped so far.",
    src: 'Official source: ' + a('https://wwws.airfrance.us/information/prepare/divertissements-wifi-presse/wifi-a-bord', "Air France: Inflight Wi-Fi"),
    q: "How do I connect to Air France WiFi?",
    faq: "Select “AirFranceWifi” with airplane mode on, turn off your VPN, open wifi.airfrance.com and log in with Flying Blue.",
    read: "17 December 2026"
  },
  "british-airways": {
    h: "How to connect to British Airways WiFi",
    steps: ["Wait for the crew to say you can connect.", "Join the “BAWi-Fi” network in your Wi-Fi settings.", "Above 10,000 ft, turn on flight mode.", "Open your browser. If the page does not load by itself, type shop.ba.com.", "For free messaging, tap the “free messaging” banner and sign in to The British Airways Club. Otherwise, buy a package."],
    note: "Choose which device you want to use for the whole flight: BA says you cannot switch the connection between devices.",
    src: 'Official source: ' + a('https://www.britishairways.com/content/information/entertainment/wifi-on-board', "British Airways: On-board Wi-Fi"),
    q: "How do I connect to British Airways WiFi?",
    faq: "Join “BAWi-Fi”, turn on flight mode above 10,000 ft, open your browser or shop.ba.com, then use free messaging or buy a package.",
    read: "17 December 2026"
  },
  "singapore-airlines": {
    h: "How to connect to Singapore Airlines WiFi (KrisWorld)",
    steps: ["Before the flight, add your KrisFlyer number to your booking.", "At cruising altitude, connect to the KrisWorld network.", "On the Wi-Fi portal, enter your details under “Complimentary Wi-Fi”."],
    note: "Not a KrisFlyer member? You can join during the flight after connecting to KrisWorld, and you get a Wi-Fi code to use. In Premium Economy and Economy, the free plan works on one device at a time. The seat-pocket Wi-Fi card has more help.",
    src: 'Official source: ' + a('https://www.singaporeair.com/de_DE/de/flying-withus/entertainment/inflight-connectivity/', "Singapore Airlines: Inflight connectivity (German page)") + '. Joining on board: ' + a('https://krisworld.singaporeair.com/wifi/tips.html', "KrisWorld: Wi-Fi tips"),
    q: "How do I connect to Singapore Airlines WiFi?",
    faq: "Add your KrisFlyer number to the booking, connect to the KrisWorld network at cruising altitude and use “Complimentary Wi-Fi” in the portal.",
    read: "17 December 2026"
  },
  "air-india": {"h": "How to connect to Air India WiFi", "steps": ["Switch on airplane mode and find the “Air India Wi-Fi” network.", "The Wi-Fi portal opens by itself. If it does not, go to wifi.airindia.com.", "Sign in with your last name, booking reference (or the last 4 digits of your ticket number), email and phone, then verify.", "Choose a plan and pay if asked: you are connected automatically."], "note": "Air India says Wi-Fi is on select flights, shown on the Flight Status page. It accepts UPI and international credit or debit cards without OTP. Link your Maharaja Club ID in Manage Booking or at web check-in to get your member benefits.", "src": "Official source: <a href=\"https://www.airindia.com/in/en/experience/in-air/whats-on-my-ai/inflight-wi-fi.html\" target=\"_blank\" rel=\"noopener\">Air India: Inflight Wi-Fi</a>", "q": "How do I connect to Air India WiFi?", "faq": "Turn on airplane mode, join “Air India Wi-Fi”, go to wifi.airindia.com if the portal does not open, sign in with your travel details and choose a plan.", "read": "17 December 2026"},
  "japan-airlines": {"h": "How to connect to Japan Airlines (JAL) WiFi", "steps": ["Turn on airplane mode, then turn Wi-Fi on.", "Choose the “Japan Airlines” or “JAL-WiFi” network, or use “Connect to Inflight Wi-Fi” in the JAL app.", "If the portal does not open, go to jal-wifi.com.", "Follow the instructions, and pay if you need a paid plan."], "note": "Two network names exist, so pick whichever of them your device lists.", "src": "Official source: <a href=\"https://www.jal.co.jp/en-us/jal-experience/wifi.html\" target=\"_blank\" rel=\"noopener\">Japan Airlines: Wi-Fi</a>", "q": "How do I connect to Japan Airlines WiFi?", "faq": "Turn on airplane mode and Wi-Fi, choose “Japan Airlines” or “JAL-WiFi” and go to jal-wifi.com if the portal does not open.", "read": "14 October 2026"},
  "aer-lingus": {"h": "How to connect to Aer Lingus WiFi", "steps": ["Turn Wi-Fi on and open your browser.", "Starlink flight: connect to the Aer Lingus WiFi network and follow the prompts.", "Other aircraft: buy a plan on the Aer Lingus WiFi page."], "note": "Business Class and AerClub Concierge members get it free. One purchased session works on one device at a time.", "src": "Official source: <a href=\"https://www.aerlingus.com/experience/onboard-features/wifi-in-the-sky/on-board-wifi/\" target=\"_blank\" rel=\"noopener\">Aer Lingus: On-board Wi-Fi</a>. Starlink: <a href=\"https://www.aerlingus.com/experience/onboard-features/wifi-in-the-sky/starlink-wifi/\" target=\"_blank\" rel=\"noopener\">Aer Lingus: Starlink Wi-Fi</a>", "q": "How do I connect to Aer Lingus WiFi?", "faq": "Turn on Wi-Fi and open your browser. On Starlink flights join the Aer Lingus WiFi network; on other aircraft buy a plan on the Aer Lingus WiFi page.", "read": "14 October 2026"},
  "klm": {"h": "How to connect to KLM WiFi", "steps": ["Once seated (in some countries shortly after take-off), switch your device to airplane mode.", "Connect to KLM’s Wi-Fi network.", "Follow the pop-up steps to the onboard portal.", "In the portal, activate the Message Pass or buy a WiFi Pass."], "note": "Flying Blue members use the Message Pass free, and the WiFi Pass free on flights within Europe. You can join during the flight. Not every aircraft has Wi-Fi: check My Trip or the KLM app.", "src": "Official source: <a href=\"https://www.klm.com/information/travel-class-extra-options/inflight-wifi\" target=\"_blank\" rel=\"noopener\">KLM: Inflight WiFi</a>", "q": "How do I connect to KLM WiFi?", "faq": "Switch to airplane mode, connect to KLM’s Wi-Fi network and follow the pop-up steps to the onboard portal.", "read": "17 December 2026"},
  "lufthansa": {"h": "How to connect to Lufthansa WiFi (FlyNet)", "steps": ["Turn on flight mode, then turn Wi-Fi on.", "Connect to the “FlyNet” network.", "Open your browser and go to www.lufthansa-flynet.com.", "Log in with Miles & More for free messaging, or choose a paid package."], "note": "On aircraft with the newer Starlink service (Lufthansa Group Wi-Fi), access is free with a Travel ID or Miles & More login. It is only on selected aircraft so far.", "src": "Unofficial guidance for the connection steps (Lufthansa’s own Wi-Fi page could not be read today): <a href=\"https://wise.com/gb/hub/airline/lufthansa/wifi\" target=\"_blank\" rel=\"noopener\">Wise: Lufthansa Wi-Fi</a>. Official source for Starlink access: <a href=\"https://www.lufthansa.com/de/en/during-your-trip/lhg-wifi\" target=\"_blank\" rel=\"noopener\">Lufthansa Group Wi-Fi</a>", "q": "How do I connect to Lufthansa WiFi?", "faq": "Unofficial guidance: turn on flight mode and Wi-Fi, join “FlyNet”, open www.lufthansa-flynet.com and log in or choose a package.", "read": "17 December 2026", "why": "Lufthansa’s own Wi-Fi page could not be read, so the connection steps come from a named travel guide."},
  "turkish-airlines": {"h": "How to connect to Turkish Airlines WiFi", "steps": ["Turn on airplane mode, then turn Wi-Fi on.", "Above 10,000 feet, connect to the “TurkTelekom” or “TK_WiFi” network.", "Open your browser to load the inflight portal.", "Sign in with Miles&Smiles for your free allowance, or buy a pass."], "note": "Not a member yet? Turkish says you can create a Miles&Smiles membership on the login page before or during the flight. Paid passes are sold only during the flight, and a help video with the connection steps is on the PLANET seatback system.", "src": "Unofficial guidance for the network names (Turkish Airlines’ page does not give them): <a href=\"https://wise.com/gb/hub/airline/turkish-airlines/wifi\" target=\"_blank\" rel=\"noopener\">Wise: Turkish Airlines Wi-Fi</a>. Official source for membership, passes and the help video: <a href=\"https://www.turkishairlines.com/en-us/flights/fly-different/inflight-connectivity/\" target=\"_blank\" rel=\"noopener\">Turkish Airlines: Connectivity</a>", "q": "How do I connect to Turkish Airlines WiFi?", "faq": "Unofficial guidance: join “TurkTelekom” or “TK_WiFi” above 10,000 feet, open your browser and sign in with Miles&Smiles or buy a pass.", "read": "17 December 2026", "why": "Turkish Airlines’ page does not give the network names, so they come from a named travel guide."},
  "cathay-pacific": {"h": "How to connect to Cathay Pacific WiFi", "steps": ["Switch on airplane mode.", "Turn Wi-Fi on and connect to the “Cathay Pacific” network.", "A portal pops up. If it does not, type wifi.cathaypacific.com.", "Choose your access and start browsing."], "note": "No connection yet? Cathay says it may not work below the minimum altitude, in poor weather, while the aircraft switches between satellite beams or over the northern polar region.", "src": "Official source: <a href=\"https://flights.cathaypacific.com/en_US/flying-with-us/wifi/connectivity.html\" target=\"_blank\" rel=\"noopener\">Cathay Pacific: Wi-Fi and connectivity</a>", "q": "How do I connect to Cathay Pacific WiFi?", "faq": "Turn on airplane mode and Wi-Fi, join “Cathay Pacific” and type wifi.cathaypacific.com if the portal does not pop up.", "read": "17 December 2026"},
  "swiss": {"h": "How to connect to SWISS Connect WiFi", "steps": ["Turn on airplane mode, then turn Wi-Fi on.", "At cruising altitude, connect to the “SWISS Connect” network.", "Open your browser: the portal should load by itself.", "Pick a package, or log in for the access your ticket or status includes."], "note": "On selected aircraft a Travel ID or Miles & More login may be required, so have it ready.", "src": "Unofficial guidance for the connection steps (SWISS’s own page could not be read today): <a href=\"https://wise.com/gb/hub/airline/swiss-international-air-lines/wifi\" target=\"_blank\" rel=\"noopener\">Wise: SWISS Wi-Fi</a>. Official source for the login rule: <a href=\"https://www.swiss.com/us/en/fly/on-board/swiss-connect\" target=\"_blank\" rel=\"noopener\">SWISS: SWISS Connect</a>", "q": "How do I connect to SWISS WiFi?", "faq": "Unofficial guidance: turn on airplane mode and Wi-Fi, join “SWISS Connect” at cruising altitude and open your browser.", "read": "17 December 2026", "why": "SWISS’s own page could not be read, so the connection steps come from a named travel guide."},
  "el-al": {"h": "How to connect to El Al WiFi", "steps": ["Switch your device to flight mode.", "Turn Wi-Fi on and log in to the “EL AL WI-FI” network.", "Scan the code with your device’s camera.", "Portal did not load? Type wifi.elal.com into your browser.", "Choose a plan and continue to payment."], "note": "Warned that the connection is not private? El Al’s magazine says to open the advanced details and continue to the site. Still stuck: forget the EL AL network, rejoin it and type wifi.elal.com. To move your plan to another device, open wifi.elal.com on it and choose “Switch Wi-Fi to this device” with your purchase email. Redeeming points needs your Matmid login, so have it with you.", "src": "Official source: <a href=\"https://digitaler.cld.bz/atmosphere302/79\" target=\"_blank\" rel=\"noopener\">EL AL in-flight magazine Atmosphere: In-flight Internet Service</a>. Matmid login: <a href=\"https://www.elal.com/eng/onboard/flight-entertainment\" target=\"_blank\" rel=\"noopener\">EL AL: In-flight entertainment</a>", "q": "How do I connect to El Al WiFi?", "faq": "Turn on flight mode, join “EL AL WI-FI”, scan the code or type wifi.elal.com, then choose a plan.", "read": "17 December 2026"},
  "avianca": {"h": "How to connect to Avianca WiFi", "steps": ["Turn on airplane mode and connect to the onboard Wi-Fi network.", "In your browser, go to aviancaonair.com.", "Choose your content, and select a Wi-Fi package if you want internet."], "note": "Movies, series and music on Avianca On Air cost nothing extra; internet access is sold as packages. Wi-Fi is still being rolled out, so not every aircraft has it.", "src": "Official source: <a href=\"https://www.avianca.com/en/avianca-experience/onboard/connectivity\" target=\"_blank\" rel=\"noopener\">Avianca: Onboard connectivity</a>", "q": "How do I connect to Avianca WiFi?", "faq": "Turn on airplane mode, join the onboard network, go to aviancaonair.com and choose a package.", "read": "14 October 2026"},
  "sas": {"h": "How to connect to SAS WiFi", "steps": ["Turn on airplane mode, then turn Wi-Fi on.", "At cruising altitude, connect to the “SAS_WiFi” network.", "Open your browser: it should send you to the SAS portal.", "Log in with EuroBonus for free access, or choose a paid option if you are not a member."], "note": "The network name can differ on aircraft with Starlink, which SAS is still installing, so check the list on your device and the seat-pocket instructions.", "src": "Unofficial guidance for the connection steps (SAS’s own page could not be read today): <a href=\"https://wise.com/gb/hub/airline/scandinavian-airlines/wifi\" target=\"_blank\" rel=\"noopener\">Wise: SAS Wi-Fi</a>. Official source for free Starlink access: <a href=\"https://www.sasgroup.net/newsroom/press-releases/2026/sas-goes-live-with-starlink-high-speed-wifi/\" target=\"_blank\" rel=\"noopener\">SAS Group: Starlink Wi-Fi press release</a>", "q": "How do I connect to SAS WiFi?", "faq": "Unofficial guidance: turn on airplane mode and Wi-Fi, join “SAS_WiFi”, open your browser and log in with EuroBonus.", "read": "17 December 2026", "why": "SAS’s own page could not be read, so the connection steps come from a named travel guide."},
  "norwegian": {"h": "How to connect to Norwegian WiFi", "steps": ["Put your device into flight mode and turn Wi-Fi on.", "Connect to the network “Norwegian Internet Access”.", "Open your browser. If the portal does not load, search norwegianwifi.com.", "Choose your package and enter your details."], "note": "Norwegian says its Boeing 737 MAX 8 aircraft have no WiFi equipment installed yet, so the network will not appear there.", "src": "Official source: <a href=\"https://www.norwegian.com/us/travel-info/on-board/wifi/\" target=\"_blank\" rel=\"noopener\">Norwegian: WiFi</a>", "q": "How do I connect to Norwegian WiFi?", "faq": "Turn on flight mode and Wi-Fi, join “Norwegian Internet Access”, open your browser and choose a package.", "read": "13 October 2026"},
  "indigo": {"h": "How to connect to IndiGo WiFi (Hello6E)", "steps": ["Before you fly, download the IndiGo app.", "Turn on airplane mode.", "Turn Wi-Fi on and connect to “Hello6E”.", "Start streaming movies and music."], "note": "Hello6E is an entertainment network on selected routes and fleets: IndiGo’s page does not mention internet access. It works on phones and tablets, not laptops.", "src": "Official source: <a href=\"https://www.goindigo.in/in-flight-entertainment.html\" target=\"_blank\" rel=\"noopener\">IndiGo: In-flight entertainment</a>", "q": "How do I connect to IndiGo WiFi?", "faq": "Download the IndiGo app, turn on airplane mode, then Wi-Fi, and connect to “Hello6E”.", "read": "14 October 2026"},
  "air-new-zealand": {"h": "How to connect to Air New Zealand WiFi", "steps": ["Switch your device to Flight Mode and wait a few minutes after take-off.", "Turn Wi-Fi on while staying in Flight Mode.", "Join the “AirNZ_InflightWiFi” network.", "Go to wifi.airnz.com and follow the on-screen instructions."], "note": "Dropped off? Refresh the browser or go back to wifi.airnz.com. A VPN can get in the way: disconnect it, open a new browser and register again. To check your flight first, look for the Wi-Fi icon next to it in the Air NZ app.", "src": "Official source: <a href=\"https://www.airnewzealand.com/wifi\" target=\"_blank\" rel=\"noopener\">Air New Zealand: Inflight Wi-Fi</a>", "q": "How do I connect to Air New Zealand WiFi?", "faq": "After take-off, stay in Flight Mode, turn on Wi-Fi, join “AirNZ_InflightWiFi” and go to wifi.airnz.com.", "read": "17 December 2026"},
  "virgin-australia": {"h": "How to connect to Virgin Australia WiFi", "steps": ["In your device settings, switch to flight mode.", "Turn Wi-Fi on and select the “VirginAustralia” network.", "You are taken to the entertainment portal. If not, type wifi.virginaustralia.com.", "Choose the free entertainment or buy an internet pass."], "note": "Page not loading? Use http, not https, switch off any VPN and use a supported browser.", "src": "Official source: <a href=\"https://www.virginaustralia.com/us/en/travel-info/onboard-experience/inflight-connectivity/\" target=\"_blank\" rel=\"noopener\">Virgin Australia: Inflight connectivity</a>", "q": "How do I connect to Virgin Australia WiFi?", "faq": "Switch to flight mode, turn Wi-Fi on, select “VirginAustralia” and type wifi.virginaustralia.com if the portal does not load.", "read": "17 December 2026"},
  "tap-air-portugal": {"h": "How to connect to TAP Air Portugal WiFi", "steps": ["Switch your device to flight mode, then enable Wi-Fi.", "Connect to the TAP network.", "If your browser does not open by itself, go to onboardwifi.flytap.com.", "Check the package prices, pick one and pay if it costs money."], "note": "Wi-Fi is on TAP’s A330neo and A321LR neo aircraft, so other planes will not show the network.", "src": "Official source: <a href=\"https://www.flytap.com/en-us/on-board/wi-fi\" target=\"_blank\" rel=\"noopener\">TAP: Wi-Fi on board</a>", "q": "How do I connect to TAP Air Portugal WiFi?", "faq": "Turn on flight mode and Wi-Fi, connect to the TAP network and open onboardwifi.flytap.com if no page appears.", "read": "17 December 2026"},
  "malaysia-airlines": {"h": "How to connect to Malaysia Airlines WiFi (MHconnect)", "steps": ["Turn on Airplane Mode before take-off.", "At cruising altitude, open your Wi-Fi settings and connect to “MHconnect”.", "Follow the steps on the screen and give your email address."], "note": "MHconnect is on all A350-900 and Boeing 737-8 aircraft and selected A330s.", "src": "Official source: <a href=\"https://www.malaysiaairlines.com/hq/en/experience/in-flight-offerings/wi-fi.html\" target=\"_blank\" rel=\"noopener\">Malaysia Airlines: Wi-Fi</a>", "q": "How do I connect to Malaysia Airlines WiFi?", "faq": "Enable Airplane Mode, connect to “MHconnect” at cruising altitude and enter your email address.", "read": "17 December 2026"},
  "ethiopian-airlines": {"h": "How to connect to Ethiopian Airlines WiFi (ShebaSkyConnect)", "steps": ["Go to settings and switch your device to Airplane mode.", "Turn Wi-Fi on and select “ETInternet”.", "You are redirected to the portal page.", "Buy a pass, or use your free access."], "note": "A pass works on one device at a time. If the connection drops, reopen your browser. After an aircraft change, the access code still works on other Wi-Fi-equipped Ethiopian flights within its one-year validity.", "src": "Official source: <a href=\"https://www.ethiopianairlines.com/us/services/add-on-services/on-board-wifi\" target=\"_blank\" rel=\"noopener\">Ethiopian Airlines: On-board Wi-Fi</a>", "q": "How do I connect to Ethiopian Airlines WiFi?", "faq": "Turn on Airplane mode and Wi-Fi, select “ETInternet” and you are sent to the portal.", "read": "17 December 2026"},
  "ita-airways": {"h": "How to connect to ITA Airways WiFi", "steps": ["Put your device in Airplane mode and turn on Wi-Fi.", "When allowed, connect to “ITAAirwaysWIFI”.", "Open your browser: you are redirected to the ITA Airways portal.", "Choose your internet package and follow the instructions."], "note": "When you can connect depends on the aircraft: from boarding on the A330neo and A321neo, and above 10,000 feet on the A350-900.", "src": "Official source: <a href=\"https://www.ita-airways.com/us/en/world-of-ita-airways/services-on-board/connectivity-on-board\" target=\"_blank\" rel=\"noopener\">ITA Airways: Connectivity on board</a>", "q": "How do I connect to ITA Airways WiFi?", "faq": "Turn on Airplane mode and Wi-Fi, connect to “ITAAirwaysWIFI” and open your browser to reach the portal.", "read": "17 December 2026"},
  "vietnam-airlines": {"h": "How to connect to Vietnam Airlines WiFi (LotusConnect)", "steps": ["Turn Wi-Fi on and connect to “LotusConnect”.", "Wait for the login page, or scan the QR code on the seatback screen.", "No page? Enter lotusconnect.vietnamairlines.com.vn or wifi.inflight.viasat.com in your browser.", "Select a plan, or enter a voucher code."], "note": "Not every seat has a screen, so keep one of the two web addresses handy.", "src": "Official source: <a href=\"https://www.vietnamairlines.com/go/en/experience/wifi-onboard\" target=\"_blank\" rel=\"noopener\">Vietnam Airlines: Wi-Fi on board</a>", "q": "How do I connect to Vietnam Airlines WiFi?", "faq": "Connect to “LotusConnect”, let the login page pop up or enter lotusconnect.vietnamairlines.com.vn, then pick a plan.", "read": "17 December 2026"},
  "thai-airways": {"h": "How to connect to Thai Airways WiFi (THAI Sky Connect)", "steps": ["At check-in, find the Wi-Fi code on your boarding pass.", "On board, open the Wi-Fi portal.", "Log in with the code."], "note": "These are Thai’s steps for complimentary access. Join Royal Orchid Plus at least 24 hours before your flight to activate it. Thai’s pages do not give a network name, so look for it on board.", "src": "Official source: <a href=\"https://www.thaiairways.com/en-th/content/offers-Promotions/royal-orchid-plus/Complimentary-In-flight-Wi-Fi/\" target=\"_blank\" rel=\"noopener\">Thai Airways: Complimentary in-flight Wi-Fi</a>", "q": "How do I connect to Thai Airways WiFi?", "faq": "For complimentary access, take the Wi-Fi code from your boarding pass and log in on the on-board Wi-Fi portal.", "read": "17 December 2026"},
  "latam": {"h": "How to connect to LATAM WiFi (LATAM Play)", "steps": ["Turn on airplane mode, then Wi-Fi.", "Select the “LATAM Play” network.", "Open your browser and go to play.latam.com, or scan the QR code on your seat.", "Sign in with your LATAM Pass username and password, or choose a paid package."], "note": "Have your LATAM Pass password ready for free messaging. Not a member? Creating an account is free.", "src": "Official source: <a href=\"https://latampass.latam.com/cl/es/wifi-a-bordo\" target=\"_blank\" rel=\"noopener\">LATAM Pass: Wi-Fi a bordo (Spanish)</a>", "q": "How do I connect to LATAM WiFi?", "faq": "Turn on airplane mode and Wi-Fi, select “LATAM Play”, go to play.latam.com and sign in with LATAM Pass.", "read": "17 December 2026"},
  "finnair": {"h": "How to connect to Finnair WiFi (Nordic Sky)", "steps": ["Set your device to flight mode.", "Turn Wi-Fi on in your settings.", "Join the “NORDIC SKY” network.", "Go to wifi.finnair.com.", "Select and buy your internet package."], "note": "A package stays on the device where you activate it and cannot be paused, so pick the right phone or laptop first. Power banks may not be used on board, so charge before you fly.", "src": "Official source: <a href=\"https://www.finnair.com/en/in-flight-entertainment-and-wi-fi/wi-fi\" target=\"_blank\" rel=\"noopener\">Finnair: Onboard Wi-Fi</a>", "q": "How do I connect to Finnair WiFi?", "faq": "Turn on flight mode and Wi-Fi, join “NORDIC SKY” and go to wifi.finnair.com.", "read": "17 December 2026"},
  "iberia": {"h": "How to connect to Iberia WiFi", "steps": ["Enable Flight Mode on your device.", "Select the “Iberia WiFi” network.", "The portal should open by itself.", "If not, scan the QR code on your seat or type shop.iberia.com into your browser."], "note": "Iberia Club member? Check your password before you board: you cannot reset it in the air. Iberia Regional Air Nostrum aircraft have no Wi-Fi.", "src": "Official source: <a href=\"https://www.iberia.com/gb/on-board/wifi/\" target=\"_blank\" rel=\"noopener\">Iberia: WiFi on board</a>", "q": "How do I connect to Iberia WiFi?", "faq": "Enable flight mode, select “Iberia WiFi” and type shop.iberia.com if the portal does not open.", "read": "17 December 2026"},
  "aegean": {"h": "How to connect to Aegean WiFi", "steps": ["Switch to flight mode, enable Wi-Fi and connect to “Aegean Wi-Fi”.", "Scan the QR code on the seat in front of you, or open aegeanwifi.com.", "Click “Connect to Internet” and check the options.", "Log in with your seat number and surname, then activate your bundle."], "note": "Add your Miles+Bonus number to the booking before you fly, so your free access is recognised.", "src": "Official source: <a href=\"https://en.aegeanair.com/travel-info/travelling-with-aegean/on-board/wifi-onboard/\" target=\"_blank\" rel=\"noopener\">AEGEAN: Wi-Fi onboard</a>", "q": "How do I connect to Aegean WiFi?", "faq": "Connect to “Aegean Wi-Fi”, open aegeanwifi.com, click “Connect to Internet” and log in with seat number and surname.", "read": "17 December 2026"},
  "vueling": {"h": "How to connect to Vueling WiFi", "steps": ["Activate airplane mode.", "In Wi-Fi settings, connect to “Vueling Wi-Fi”.", "The portal opens automatically.", "Follow the steps in the portal: watch the ad for free time, or buy a package."], "note": "It works above 10,000 feet over mainland Europe and is limited over large bodies of water. Wi-Fi cannot be bought before the flight; on board you can pay with Google Pay, Apple Pay, Visa or Mastercard.", "src": "Official source: <a href=\"https://www.vueling.com/en/on-board/wifi\" target=\"_blank\" rel=\"noopener\">Vueling: Onboard Wi-Fi</a>", "q": "How do I connect to Vueling WiFi?", "faq": "Activate airplane mode, connect to “Vueling Wi-Fi” and follow the portal that opens.", "read": "17 December 2026"},
  "austrian": {"h": "How to connect to Austrian FlyNet WiFi", "steps": ["Set your device to flight mode before take-off.", "At cruising altitude, turn Wi-Fi on and select “Austrian FlyNet”.", "Open your browser: the FlyNet portal opens automatically.", "Click “Internet access” and choose a package, unless you bought one in advance."], "note": "For free messaging, log in with your Travel ID on the portal. FlyNet is only on selected flights: look for the Wi-Fi sign on the aircraft.", "src": "Official source: <a href=\"https://www.austrian.com/kr/en/internet-on-board\" target=\"_blank\" rel=\"noopener\">Austrian Airlines: FlyNet on board</a>", "q": "How do I connect to Austrian Airlines WiFi?", "faq": "Use flight mode, select “Austrian FlyNet” at cruising altitude and open your browser.", "read": "17 December 2026"},
  "icelandair": {"h": "How to connect to Icelandair WiFi", "steps": ["Keep your device in flight mode and turn Wi-Fi on.", "Choose the “Icelandair Internet Access” network.", "Airbus A321LR or Boeing 737 MAX: go to icelandair.viasat.com.", "Boeing 757 or 767: go to wifi.icelandairwifi.com."], "note": "The address depends on your aircraft, so try the other one if the first does not load. Wi-Fi works from boarding until you leave the plane, but not on domestic or Greenland flights.", "src": "Official source: <a href=\"https://www.icelandair.com/flights/internet/\" target=\"_blank\" rel=\"noopener\">Icelandair: Internet on your flight</a>", "q": "How do I connect to Icelandair WiFi?", "faq": "Join “Icelandair Internet Access”, then open icelandair.viasat.com (A321LR, 737 MAX) or wifi.icelandairwifi.com (757, 767).", "read": "17 December 2026"},
  "korean-air": {"h": "How to connect to Korean Air WiFi", "steps": ["Switch to airplane mode and turn Wi-Fi on.", "Starlink flight: select the “wifi.koreanair.com” network, then tap “Connect” (iOS) or “Copy Link” (Android) on the pop-up.", "Starlink: verify with the given name and seat number on your booking.", "Other flights: select “Korean Air In-Flight”, enter wifi.koreanair.com and buy a plan."], "note": "If no pop-up appears, type wifi.koreanair.com into the address bar. Paid Wi-Fi starts above 10,000 feet and cannot be bought before the flight.", "src": "Official source: <a href=\"https://www.koreanair.com/contents/plan-your-travel/in-flight-experience/wi-fi?hl=en\" target=\"_blank\" rel=\"noopener\">Korean Air: In-flight Wi-Fi</a>", "q": "How do I connect to Korean Air WiFi?", "faq": "Starlink flights use the “wifi.koreanair.com” network with your name and seat number; other flights use “Korean Air In-Flight” and a paid plan.", "read": "17 December 2026"}
};
const META = {
  'ana': { name: 'ANA', answer: 'Join “ANA WiFi Service”, then open portal.inflight.ana-panasonic.aero and tap “Connect Internet”.' },
  'gulf-air': { name: 'Gulf Air', answer: 'Join “Gulf Air Starlink” or “Falcon Wi-Fi”, depending on your aircraft.' },
  'etihad-airways': { name: 'Etihad', answer: 'Join “Etihad Wi-Fly”, open your browser, then pick a package or sign in to Etihad Guest.' },
  'saudia': { name: 'Saudia', answer: 'Unofficial guidance: join “SAUDIA_WIFI”, open your browser, then choose a package or enter a voucher code.' },
  'delta': { name: 'Delta', answer: 'Join “DeltaWiFi.com”, then log in with your free SkyMiles account or pay for a flight pass.' },
  'southwest': { name: 'Southwest', answer: 'Join the Southwest WiFi network and open SouthwestWiFi.com. Rapid Rewards members log in for free Wi-Fi.' },
  'united': { name: 'United', answer: 'Turn on airplane mode, connect to United’s Wi-Fi network and go to unitedwifi.com.' },
  'american-airlines': { name: 'American Airlines', answer: 'Connect to the “aainflight.com” signal, open aainflight.com and choose Free Wi-Fi or a paid plan.' },
  'air-canada': { name: 'Air Canada', answer: 'Connect to “ACWiFi.com”, type acwifi.com in your browser and follow the prompts.' },
  'emirates': { name: 'Emirates', answer: 'Join Starlink Wi-Fi where your flight has it; otherwise join “OnAir” after take-off.' },
  'jetblue': { name: 'JetBlue', answer: 'Choose the Fly-Fi network and go to www.flyfi.com. It is free.' },
  'qatar-airways': { name: 'Qatar Airways', answer: 'Join “Oryx Comms” on board, then sign up to or use Privilege Club.' },
  "westjet": { name: "WestJet", answer: "Connect to the WestJet Wi-Fi network, then sign in to the WestJet app and select WestJet Wi-Fi." },
  "virgin-atlantic": { name: "Virgin Atlantic", answer: "Join the Virgin Atlantic network after take-off; the Wi-Fi site virgin-atlantic-wifi.com opens." },
  "alaska-airlines": { name: "Alaska Airlines", answer: "Unofficial guidance: join “AlaskaWiFi.com” or “Alaska_WiFi”, then open alaskawifi.com." },
  "hawaiian-airlines": { name: "Hawaiian Airlines", answer: "Choose the Starlink network, then sign in to or join Atmos Rewards in the onboard portal." },
  "qantas": { name: "Qantas", answer: "Turn on flight mode, select “Qantas Free Wi-Fi” and follow the prompts." },
  "air-france": { name: "Air France", answer: "Select “AirFranceWifi”, open wifi.airfrance.com and log in with Flying Blue." },
  "british-airways": { name: "British Airways", answer: "Join “BAWi-Fi”, open your browser, then use free messaging or buy a package." },
  "singapore-airlines": { name: "Singapore Airlines", answer: "Connect to the KrisWorld network, then use “Complimentary Wi-Fi” in the portal." },
  "air-india": {"name": "Air India", "answer": "Join “Air India Wi-Fi”, then sign in at wifi.airindia.com with your travel details."},
  "japan-airlines": {"name": "Japan Airlines", "answer": "Join “Japan Airlines” or “JAL-WiFi”, or open jal-wifi.com."},
  "aer-lingus": {"name": "Aer Lingus", "answer": "Join the Aer Lingus WiFi network, open your browser and follow the prompts."},
  "klm": {"name": "KLM", "answer": "Connect to KLM’s Wi-Fi network in airplane mode, then use the onboard portal."},
  "lufthansa": {"name": "Lufthansa", "answer": "Unofficial guidance: join “FlyNet”, then open www.lufthansa-flynet.com."},
  "turkish-airlines": {"name": "Turkish Airlines", "answer": "Unofficial guidance: join “TurkTelekom” or “TK_WiFi”, then sign in on the portal."},
  "cathay-pacific": {"name": "Cathay Pacific", "answer": "Join “Cathay Pacific”, then open wifi.cathaypacific.com if no page pops up."},
  "swiss": {"name": "SWISS", "answer": "Unofficial guidance: join “SWISS Connect”, then open your browser."},
  "el-al": {"name": "El Al", "answer": "Join “EL AL WI-FI”, then open wifi.elal.com if no page loads."},
  "avianca": {"name": "Avianca", "answer": "Join the onboard network, then go to aviancaonair.com."},
  "sas": {"name": "SAS", "answer": "Unofficial guidance: join “SAS_WiFi”, then log in with EuroBonus on the portal."},
  "norwegian": {"name": "Norwegian", "answer": "Join “Norwegian Internet Access”, then open your browser."},
  "indigo": {"name": "IndiGo", "answer": "Get the IndiGo app, then join “Hello6E” in airplane mode."},
  "air-new-zealand": {"name": "Air New Zealand", "answer": "Join “AirNZ_InflightWiFi”, then open wifi.airnz.com."},
  "virgin-australia": {"name": "Virgin Australia", "answer": "Join “VirginAustralia”, then use the portal that opens."},
  "tap-air-portugal": {"name": "TAP Air Portugal", "answer": "Connect to the TAP network, then open onboardwifi.flytap.com."},
  "malaysia-airlines": {"name": "Malaysia Airlines", "answer": "At cruising altitude join “MHconnect” and enter your email."},
  "ethiopian-airlines": {"name": "Ethiopian Airlines", "answer": "Select “ETInternet” and the portal opens."},
  "ita-airways": {"name": "ITA Airways", "answer": "Join “ITAAirwaysWIFI”, then open your browser."},
  "vietnam-airlines": {"name": "Vietnam Airlines", "answer": "Join “LotusConnect” and the login page should pop up."},
  "thai-airways": {"name": "Thai Airways", "answer": "Log in on the portal with the code on your boarding pass."},
  "latam": {"name": "LATAM", "answer": "Join “LATAM Play”, then open play.latam.com."},
  "finnair": {"name": "Finnair", "answer": "Join “NORDIC SKY”, then go to wifi.finnair.com."},
  "iberia": {"name": "Iberia", "answer": "Join “Iberia WiFi”; shop.iberia.com is the backup address."},
  "aegean": {"name": "Aegean", "answer": "Join “Aegean Wi-Fi”, then open aegeanwifi.com."},
  "vueling": {"name": "Vueling", "answer": "Join “Vueling Wi-Fi” and the portal opens by itself."},
  "austrian": {"name": "Austrian Airlines", "answer": "Select “Austrian FlyNet”, then open your browser."},
  "icelandair": {"name": "Icelandair", "answer": "Join “Icelandair Internet Access”; the web address depends on your aircraft."},
  "korean-air": {"name": "Korean Air", "answer": "Network name differs: Starlink and paid Wi-Fi flights."}
};
const COMP = require('./airline_compensation.js');
// Pages with two different ways to connect get one card per case (chips), like every other card page.
const CARDS = {
  'gulf-air': [
    { id: 'starlink', label: 'Starlink aircraft', verdict: 'Join “Gulf Air Starlink”', sub: 'Aircraft with Starlink', head: DATA['gulf-air'].faq.split('. ')[0] + '.', lines: ['Step 1: turn on Wi-Fi while in airplane mode.', 'Step 2: select “Gulf Air Starlink” in your settings.', DATA['gulf-air'].note], src: [0] },
    { id: 'falcon', label: 'Falcon Wi-Fi aircraft', verdict: 'Join “Falcon Wi-Fi”', sub: 'Aircraft without Starlink yet', head: 'On Falcon Wi-Fi aircraft, select the “Falcon Wi-Fi” network and choose “Get for Free” in the portal.', lines: ['Step 1: select the “Falcon Wi-Fi” network on board.', 'Step 2: the portal opens. Choose “Get for Free”.', DATA['gulf-air'].note], src: [1] }
  ],
  emirates: [
    { id: 'starlink', label: 'Starlink flights', verdict: 'Join Starlink Wi-Fi', sub: 'Free for everyone', head: 'On Starlink flights, connect to the Starlink Wi-Fi on board.', lines: ['Step 1: connect to the Starlink Wi-Fi on board.', 'Emirates says it is free for everyone and is on selected flights.'] },
    { id: 'onair', label: 'Other flights', verdict: 'Join “OnAir”', sub: 'After take-off', head: 'On other flights, connect to the “OnAir” network after take-off and choose a plan.', lines: ['Step 1: connect to the “OnAir” Wi-Fi network after take-off.', 'Step 2: log in if you are an Emirates Skywards member.', 'Step 3: choose a Wi-Fi plan.', 'Step 4: pay online.', DATA.emirates.note] }
  ],
  'virgin-atlantic': [
    { id: 'starlink', label: 'Starlink flights', verdict: 'Log in with Flying Club', sub: 'A350 fleet', head: 'On Starlink flights, join the Virgin Atlantic network and log in with your Flying Club details.', lines: ['Step 1: after take-off, keep flight mode on and turn Wi-Fi on.', 'Step 2: connect to the Virgin Atlantic network.', 'Step 3: you are taken to virgin-atlantic-wifi.com.', 'Step 4: log in with your Flying Club details.', DATA['virgin-atlantic'].note], src: [0] },
    { id: 'other', label: 'Other flights', verdict: 'Choose a package', sub: 'Aircraft without Starlink', head: 'On other flights, join the Virgin Atlantic network and pick a package on virgin-atlantic-wifi.com.', lines: ['Step 1: after take-off, keep flight mode on and turn Wi-Fi on.', 'Step 2: connect to the Virgin Atlantic network.', 'Step 3: you are taken to virgin-atlantic-wifi.com.', 'Step 4: pick messaging only, one hour or the whole flight.'], src: [0] }
  ]
};
const ONE = { // verdict and subtitle for the single-card pages
  ana: ['Join “ANA WiFi Service”', 'International flights'], 'etihad-airways': ['Join “Etihad Wi-Fly”', 'Then pick a package or sign in'], saudia: ['Join “SAUDIA_WIFI”', 'Then open your browser'],
  delta: ['Join “DeltaWiFi.com”', 'Log in with SkyMiles or buy a pass'], southwest: ['Join Southwest WiFi', 'Then open SouthwestWiFi.com'], united: ['Join United’s Wi-Fi', 'Then open unitedwifi.com'],
  'american-airlines': ['Join “aainflight.com”', 'Then open aainflight.com'], 'air-canada': ['Join “ACWiFi.com”', 'Then open acwifi.com'], jetblue: ['Join Fly-Fi', 'Free, then open flyfi.com'], 'qatar-airways': ['Join “Oryx Comms”', 'Then use Privilege Club'],
  "westjet": ["Join WestJet Wi-Fi", "Then sign in to the WestJet app"],
  "alaska-airlines": ["Join Alaska’s Wi-Fi", "Then open alaskawifi.com"],
  "hawaiian-airlines": ["Join the Starlink network", "Then use Atmos Rewards"],
  "qantas": ["Join “Qantas Free Wi-Fi”", "Then follow the prompts"],
  "air-france": ["Join “AirFranceWifi”", "Then log in with Flying Blue"],
  "british-airways": ["Join “BAWi-Fi”", "Then open your browser"],
  "singapore-airlines": ["Join KrisWorld", "Then use Complimentary Wi-Fi"],
  "air-india": ["Join “Air India Wi-Fi”", "Then sign in with your booking details"],
  "japan-airlines": ["Join “JAL-WiFi”", "Or use the JAL app"],
  "aer-lingus": ["Join Aer Lingus WiFi", "Then open your browser"],
  "klm": ["Join KLM’s Wi-Fi", "Then follow the pop-up steps"],
  "lufthansa": ["Join “FlyNet”", "Then open lufthansa-flynet.com"],
  "turkish-airlines": ["Join “TK_WiFi”", "Or “TurkTelekom”, then sign in"],
  "cathay-pacific": ["Join “Cathay Pacific”", "Then use the pop-up portal"],
  "swiss": ["Join “SWISS Connect”", "Then open your browser"],
  "el-al": ["Join “EL AL WI-FI”", "Then open wifi.elal.com"],
  "avianca": ["Open aviancaonair.com", "After joining the onboard network"],
  "sas": ["Join “SAS_WiFi”", "Then log in with EuroBonus"],
  "norwegian": ["Join “Norwegian Internet Access”", "Then open your browser"],
  "indigo": ["Join “Hello6E”", "With the IndiGo app"],
  "air-new-zealand": ["Join “AirNZ_InflightWiFi”", "Then open wifi.airnz.com"],
  "virgin-australia": ["Join “VirginAustralia”", "The portal opens for you"],
  "tap-air-portugal": ["Join the TAP network", "Then onboardwifi.flytap.com"],
  "malaysia-airlines": ["Join “MHconnect”", "Then enter your email"],
  "ethiopian-airlines": ["Select “ETInternet”", "The portal opens for you"],
  "ita-airways": ["Join “ITAAirwaysWIFI”", "Then open your browser"],
  "vietnam-airlines": ["Join “LotusConnect”", "Then pick a plan"],
  "thai-airways": ["Code is on your boarding pass", "Enter it on the Wi-Fi portal"],
  "latam": ["Join “LATAM Play”", "Then open play.latam.com"],
  "finnair": ["Join “NORDIC SKY”", "Then wifi.finnair.com"],
  "iberia": ["Join “Iberia WiFi”", "Portal opens, or shop.iberia.com"],
  "aegean": ["Join “Aegean Wi-Fi”", "Log in with seat and surname"],
  "vueling": ["Join “Vueling Wi-Fi”", "Portal opens automatically"],
  "austrian": ["Join “Austrian FlyNet”", "Then open your browser"],
  "icelandair": ["Join “Icelandair Internet Access”", "Address depends on the aircraft"],
  "korean-air": ["Open wifi.koreanair.com", "Network name depends on the flight"]
};
// Numbered badges for steps, lamp icon for extra notes.
const NUM_CSS = '<style>.steps{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-direction:column;gap:12px}.steps li{display:flex;align-items:flex-start;gap:14px;line-height:1.5}.steps .n{flex:0 0 32px;width:32px;height:32px;border-radius:10px;background:#2FCF9B;color:#1F2430;font-weight:700;font-size:1rem;display:flex;align-items:center;justify-content:center}.steps .t{padding-top:4px}.tipbox{display:flex;gap:12px;align-items:flex-start;margin-top:16px;padding:12px 14px;border-radius:12px;background:rgba(47,207,155,.10);border:1px solid rgba(47,207,155,.35);line-height:1.5}.tipbox .ic{flex:0 0 auto;font-size:1.25rem;line-height:1.3}</style>';
const numbered = h => { let first = true; return h.replace(/<ul class="detail">([\s\S]*?)<\/ul>/g, (m, inner) => {
  const items = [...inner.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(x => x[1]);
  const steps = [], notes = [];
  items.forEach(t => { const k = t.match(/^Step (\d+): ([\s\S]*)$/); if (k) steps.push(k[2].replace(/^[a-z]/, c => c.toUpperCase())); else notes.push(t); });
  if (!steps.length) return m;
  const css = first ? NUM_CSS : ''; first = false;
  return css + '<ol class="steps">' + steps.map((t, i) => '<li><span class="n" aria-hidden="true">' + (i + 1) + '</span><span class="t">' + t + '</span></li>').join('') + '</ol>' +
    notes.map(t => '<div class="tipbox"><span class="ic" aria-hidden="true">💡</span><div>' + t + '</div></div>').join('');
}); };
const PAGES = {};
for (const slug of Object.keys(DATA)) {
  const d = DATA[slug], m = META[slug];
  const h1 = 'How to Connect to ' + m.name + ' WiFi on Your Flight';
  const unofficial = /^Unofficial/.test(d.src);
  const links = [...d.src.matchAll(/href="([^"]+)"[^>]*>([^<]+)</g)].map(x => [x[1], x[2]]);
  const cards = (CARDS[slug] || [{ id: 'connect', label: 'Connect', verdict: ONE[slug][0], sub: ONE[slug][1], head: m.answer.replace(/^Unofficial guidance: j/, 'J'), lines: d.steps.map((x, i) => 'Step ' + (i + 1) + ': ' + x).concat(d.note) }])
    .map((c, i) => ({ id: c.id, label: c.label, status: unofficial ? 'warn' : 'go', verdict: c.verdict, sub: c.sub, head: c.head, lines: c.lines, sources: c.src ? c.src.map(n => links[n]) : links, first: i === 0 }));
  PAGES[slug] = {
    h1: h1, ttl: h1 + ' (2026)',
    desc: ('How to connect to ' + m.name + ' WiFi: ' + m.answer).slice(0, 158),
    answer: m.answer, faq: [[d.q, d.faq]],
    render: a => {
      let h = COMP.__render(a, cards, 'Read ' + (d.read || '16 December 2026') + '.', { slab: 'Which flight are you on?', tag: 'WI-FI', legend: ' ', srcKind: unofficial ? 'unofficial' : 'official', unofficial: unofficial ? (d.why || (slug === 'saudia' ? 'Saudia’s own Wi-Fi page could not be read, so these steps come from a named travel guide.' : 'Alaska’s own Wi-Fi page could not be read, so the network name and address come from a named travel guide.')) : undefined });
      if (unofficial) h = h.replace(/<a [^>]*href="https:\/\/wise\.com[\s\S]*?<\/a>/g, x => x.replace('<small>Official guidance</small>', '<small>Unofficial guidance</small>'));
      h = numbered(h);
      // one way to connect = no picker
      return cards.length > 1 ? h : h.replace(/<div class="slab">[\s\S]*?<div class="chips cc-picker">[\s\S]*?<\/div>/, '');
    }
  };
}
// The steps live only on the Connect tab: take them off the Wi-Fi page so nothing is duplicated.
const strip = p => {
  if (!p) throw new Error('wifi_connect: missing Wi-Fi page');
  const render = p.render;
  p.render = x => render(x).replace(/<section class="bd-sec"><h2>[^<]*[Hh]ow to connect[\s\S]*?<\/section>/g, '');
  p.faq = p.faq.filter(q => !/how do i connect/i.test(q[0]));
  ['h1', 'ttl'].forEach(k => { if (p[k]) p[k] = p[k].replace('Cost, Starlink and How to Connect', 'Cost and Starlink'); });
  p.desc = p.desc.replace('How to connect, where it works', 'Where it works').replace('How to connect and check your flight', 'How to check your flight');
};
module.exports = { apply: pages => Object.keys(DATA).forEach(s => strip(pages[s])), PAGES, urls: () => Object.keys(DATA).map(s => 'https://canitakethis.co/airline/' + s + '/wifi/connect/') };
