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
  }
};
const META = {
  'ana': { name: 'ANA', answer: 'Join “ANA WiFi Service”, then open portal.inflight.ana-panasonic.aero and tap “Connect Internet”.' },
  'gulf-air': { name: 'Gulf Air', answer: 'Join “Gulf Air Starlink” or “Falcon Wi-Fi”, depending on your aircraft.' },
  'etihad-airways': { name: 'Etihad', answer: 'Join “Etihad Wi-Fly”, open your browser, then pick a package or sign in to Etihad Guest.' },
  'saudia': { name: 'Saudia', answer: 'Unofficial guidance: join “SAUDIA_WIFI”, open your browser, then choose a package or enter a voucher code.' }
};
const { CSS } = require('./baggage_detail.js');
const PAGES = {};
for (const slug of Object.keys(DATA)) {
  const d = DATA[slug], m = META[slug];
  const h1 = 'How to Connect to ' + m.name + ' WiFi on Your Flight';
  PAGES[slug] = {
    h1: h1, ttl: h1 + ' (2026)',
    desc: ('How to connect to ' + m.name + ' WiFi: ' + m.answer).slice(0, 158),
    answer: m.answer, faq: [[d.q, d.faq]],
    render: () => '<div class="bd-wrap">' + CSS + '<section class="bd-sec"><h2>🔌 ' + d.h + '</h2><ol>' + d.steps.map(x => '<li>' + x + '</li>').join('') + '</ol><p>' + d.note + '</p><p class="bd-chk">' + d.src + ', read 16 December 2026.</p></section>' + '</div>'
  };
}
module.exports = { PAGES, urls: () => Object.keys(DATA).map(s => 'https://canitakethis.co/airline/' + s + '/wifi/connect/') };
