// "Connect to Wi-Fi" tab pages (/airline/<slug>/wifi/connect/) for airlines with a Wi-Fi page (user order 2026-12-16). Sources read 16 December 2026.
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
    note: 'Not an AAdvantage member? American says you can sign up free and then use the free Wi-Fi on your flight. To check before you fly whether your flight has Wi-Fi, look at your boarding pass or online.',
    src: 'Official source: ' + a('https://www.aa.com/web/i18n/travel-info/experience/entertainment/wi-fi-and-connectivity.html', 'American Airlines: Wi-Fi and connectivity'),
    q: 'How do I connect to American Airlines WiFi?',
    faq: 'Turn on airplane mode, connect to “aainflight.com”, open aainflight.com and choose “Free Wi-Fi” or “View Wi-Fi plans”.',
    read: '16 December 2026'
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
  }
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
  'qatar-airways': { name: 'Qatar Airways', answer: 'Join “Oryx Comms” on board, then sign up to or use Privilege Club.' }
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
  ]
};
const ONE = { // verdict and subtitle for the single-card pages
  ana: ['Join “ANA WiFi Service”', 'International flights'], 'etihad-airways': ['Join “Etihad Wi-Fly”', 'Then pick a package or sign in'], saudia: ['Join “SAUDIA_WIFI”', 'Then open your browser'],
  delta: ['Join “DeltaWiFi.com”', 'Log in with SkyMiles or buy a pass'], southwest: ['Join Southwest WiFi', 'Then open SouthwestWiFi.com'], united: ['Join United’s Wi-Fi', 'Then open unitedwifi.com'],
  'american-airlines': ['Join “aainflight.com”', 'Then open aainflight.com'], 'air-canada': ['Join “ACWiFi.com”', 'Then open acwifi.com'], jetblue: ['Join Fly-Fi', 'Free, then open flyfi.com'], 'qatar-airways': ['Join “Oryx Comms”', 'Then use Privilege Club']
};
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
      let h = COMP.__render(a, cards, 'Read ' + (d.read || '16 December 2026') + '.', { slab: 'Which flight are you on?', tag: 'WI-FI', legend: ' ', srcKind: unofficial ? 'unofficial' : 'official', unofficial: unofficial ? 'Saudia’s own Wi-Fi page could not be read, so these steps come from a named travel guide.' : undefined });
      if (unofficial) h = h.replace(/<small>Official guidance<\/small>/g, '<small>Unofficial guidance</small>');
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
