import io
f='wifi_connect.js'; s=io.open(f,encoding='utf8',newline='').read().replace('\r\n','\n')
a=s.index("const { CSS } = require('./baggage_detail.js');"); b=s.index("// The steps live only on the Connect tab")
new='''const COMP = require('./airline_compensation.js');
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
      const h = COMP.__render(a, cards, 'Read ' + (d.read || '16 December 2026') + '.', { slab: 'Which flight are you on?', tag: 'CONNECT TO WI-FI', legend: ' ', srcKind: unofficial ? 'unofficial' : 'official', unofficial: unofficial ? 'Saudia’s own Wi-Fi page could not be read, so these steps come from a named travel guide.' : undefined });
      // one way to connect = no picker
      return cards.length > 1 ? h : h.replace(/<div class="slab">[\\s\\S]*?<div class="chips cc-picker">[\\s\\S]*?<\\/div>/, '');
    }
  };
}
'''
s=s[:a]+new+s[b:]
io.open(f,'w',encoding='utf8',newline='').write(s)
