/* Baggage fees pages generated ONLY from each airline's already-verified baggage_detail entry (no new numbers).
   An airline qualifies when its entry holds at least one table with 3+ price cells. Hand-written entries in
   airline_baggage_fees.js win over these. Sharpening an airline = write its entry by hand there. */
const BD = require('./baggage_detail.js');
const CUR = /[€£$¥₺₱]|USD|EUR|GBP|CAD|AUD|NZD|JPY|R\$|MXN|TRY|CHF|PHP|ISK|NIS|₪|kr\b/g;
const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const strip = h => h.replace(/^[^A-Za-z0-9$€£]+/, '').trim();
const cnt = t => (JSON.stringify(t.rows || []).match(CUR) || []).length;
const sents = t => (t || '').split(/(?<=[.!?])\s+/);
function gen(name, e) {
  const tabs = (e.sections || []).filter(s => s.table && s.table.rows && s.table.rows.length && cnt(s.table) >= 3);
  if (!tabs.length) return null;
  const main = tabs.slice().sort((a, b) => cnt(b.table) - cnt(a.table))[0];
  const rest = tabs.filter(s => s !== main);
  const ok = main.table.rows.every(r => r.length === main.table.head.length);
  if (!ok) return null;
  const allLi = [].concat(...(e.sections || []).map(s => s.list || [])).map(x => x.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
  let tips = allLi.filter(x => /(cheaper|save|prepa|pre-pa|in advance|online|before you|cost more|more expensive|higher|at the airport|at the gate|after you)/i.test(x) && /[0-9]/.test(x) && !/wheelchair|mobility|infant|stroller/i.test(x)).slice(0, 4);
  if (tips.length < 2) tips.push('Check the price in your booking before you pay: fees depend on route, fare and date.');
  const fq = (e.faq || []).filter(q => /fee|cost|price|pay|charge|how much|extra|overweight/i.test(q[0]));
  const faq = (fq.length ? fq : e.faq || []).slice(0, 4);
  const intro = sents(e.answer).filter(x => CUR.test(x) && !(CUR.lastIndex = 0)).slice(0, 2).join(' ') || main.p || sents(e.answer).slice(0, 2).join(' ');
  const hs = [main].concat(rest).map(s => strip(s.h).replace(new RegExp('^' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*', 'i'), ''));
  return {
    ttl: name + ' Baggage Fees 2026: What Each Bag Costs',
    desc: (name + ' baggage fees 2026: ' + hs.slice(0, 3).map(h => h.charAt(0).toLowerCase() + h.slice(1)).join(', ') + ' and what each costs.').replace(/\s+/g, ' ').slice(0, 160),
    verdict: { label: 'Fees depend on your fare', sub: 'Baggage fees' },
    route: 'PER BAG, PER FLIGHT',
    headline: name + ' baggage fees 2026: what each bag costs.',
    intro: intro,
    h2: main.h,
    lead: main.p || '',
    head: main.table.head.slice(),
    filters: [],
    rows: main.table.rows.map(r => ['checked'].concat(r)),
    note: '',
    sections: rest.map(s => ({ h: s.h, p: s.p || '', table: s.table })),
    tips: tips,
    faq: faq,
    _auto: true
  };
}
const HOLD = ['frontier', 'turkish-airlines', 'austrian', 'tap-air-portugal', 'united']; /* fee table not complete: sharpen from the airline page first */
const TIPS = require('./airline_baggage_fees_tips.js');

/* Hand-written from the airline's own fee pages (read 27 December 2026). Winners over generated entries. */
const T = (a) => a;
const EXTRA = {
  'frontier': {
    ttl: 'Frontier Baggage Fees 2026: Oversize, Overweight, Special Items',
    desc: 'Frontier baggage fees 2026: what an oversize bag, an overweight bag of 41 to 99 lb, a bicycle and antlers cost per bag, each way, from Frontier\'s own fee page.',
    verdict: { label: 'Bags are paid, extras cost more', sub: 'Baggage fees' },
    route: 'PER BAG, EACH WAY',
    headline: 'Frontier baggage fees 2026: what extra and heavy bags cost.',
    intro: 'Frontier does not print one fixed price for a carry-on or a checked bag: you see the price for your trip while booking. What its fee page does fix are the charges for bags that are too heavy or too big, and for special items.',
    h2: '⚖️ Frontier overweight, oversize and special item fees',
    lead: 'Per bag, per direction, from Frontier\'s Optional services page. These fees are non-refundable.',
    head: ['Bag or item', 'Fee per bag, each way'],
    filters: [],
    rows: [
      ['checked', 'Overweight, 41 to 50 lb', '$75'],
      ['checked', 'Overweight, 51 to 99.99 lb (booked on or after 4 April 2026)', '$129'],
      ['checked', 'Overweight, 51 to 99.99 lb (booked before 4 April 2026)', '$100'],
      ['checked', 'Oversize, 63 to 110 linear inches', '$75'],
      ['checked', 'Bicycle (booked on or after 29 May 2026)', '$100'],
      ['checked', 'Bicycle (booked on or before 28 May 2026)', '$75'],
      ['checked', 'Antlers', '$100'],
      ['checked', 'Over 99.99 lb or over 110 linear inches', 'Not accepted (except assistive devices)']
    ],
    note: 'A standard checked bag is 62 linear inches and 40 lb (18.1 kg) or less, wheels and handles included.',
    sections: [],
    tips: ['Keep each checked bag at 40 lb or less: going to 41 to 50 lb costs $75 more per bag, each way.', 'Frontier says prices are typically higher at the airport, so it recommends buying baggage in advance.', 'If you bought a bundle, a carry-on and checked bags may already be included.', 'Elite members may bring a carry-on free, and Elite 100k bookings can also check one bag free.'],
    faq: [
      ['How much does an overweight bag cost on Frontier?', 'A bag of 41 to 50 lb costs $75 per bag, each way. A bag of 51 to 99.99 lb costs $129 if you booked on or after 4 April 2026 and $100 if you booked earlier. Frontier does not accept bags over 99.99 lb, except assistive devices.'],
      ['How much does an oversize bag cost on Frontier?', 'A bag of 63 to 110 linear inches costs $75 per bag, each way. Frontier does not accept bags over 110 linear inches, except assistive devices.'],
      ['How much does a bicycle cost on Frontier?', 'A bicycle is $100 per bag, each way, for bookings made on or after 29 May 2026, and $75 for bookings made on or before 28 May 2026.']
    ],
    checked: '27 December 2026'
  },
  'tap-air-portugal': {
    ttl: 'TAP Air Portugal Baggage Fees 2026: Extra, Heavy, Oversize Bags',
    desc: 'TAP Air Portugal baggage fees 2026: an extra piece from 30 EUR, and what excess weight, an oversized bag or both cost by route in low season.',
    verdict: { label: 'Extra bags and heavy bags are paid', sub: 'Baggage fees' },
    route: 'PER BAG, PER FLIGHT',
    headline: 'TAP Air Portugal baggage fees 2026: what extra and heavy bags cost.',
    intro: 'An extra piece of hold baggage bought online in advance starts at 30 EUR / 37 USD / 49 CAD. A bag over 23 kg or over 158 cm is charged by route, and a bag that is both costs double.',
    h2: '💶 TAP excess weight and oversized bag fees, low season',
    lead: 'Per bag, per flight, from TAP\'s hold baggage page. Excess weight means 23 to 32 kg (50 to 70 lb). Oversized means larger than 158 cm (62 in). TAP also publishes a separate high-season table, so check the season of your travel date on its page.',
    head: ['Route', 'Excess weight', 'Oversized', 'Both'],
    filters: [],
    rows: [
      ['checked', 'Portugal and Morocco', '€77 / $94', '€77 / $94', '€154 / $188'],
      ['checked', 'Within Portugal', '€70 / $86', '€70 / $86', '€140 / $172'],
      ['checked', 'Portugal / Morocco and Europe', '€75 / $92', '€75 / $92', '€150 / $183'],
      ['checked', 'Medium-haul Africa and Europe / Morocco', '€155 / $189', '€155 / $189', '€310 / $378'],
      ['checked', 'Long-haul Africa and Europe / Morocco', '€165 / $200', '€165 / $200', '€330 / $401'],
      ['checked', 'Israel and Portugal / Europe / Morocco', '€90 / $109', '€90 / $109', '€180 / $218'],
      ['checked', 'Israel and North America', '€105 / $131', '€105 / $131', '€210 / $262'],
      ['checked', 'Israel and Brazil / Venezuela / Mexico / Africa', '€145 / $177', '€145 / $177', '€290 / $355'],
      ['checked', 'Brazil / Venezuela / Mexico and Europe / Morocco', '€130 / $160', '€130 / $160', '€260 / $320'],
      ['checked', 'North America and Europe / Morocco', '€130 / $160', '€130 / $160', '€260 / $320'],
      ['checked', 'The Americas and medium-haul Africa', '€190 / $229', '€190 / $229', '€380 / $459'],
      ['checked', 'The Americas and long-haul Africa', '€190 / $229', '€190 / $229', '€380 / $459']
    ],
    note: 'TAP says extra baggage fees vary with the purchase channel, how far ahead you buy, the trip date and the flight\'s origin and destination. Your booking shows the exact price.',
    sections: [],
    tips: ['Buy extra hold baggage online and in advance: it starts at 30 EUR / 37 USD / 49 CAD per extra piece.', 'Weigh your bag at home: going over 23 kg costs from €70 on the shortest routes and €190 between the Americas and Africa.', 'A bag that is both heavy and oversized pays both fees, so keep it under 158 cm as well.'],
    faq: [
      ['How much is an extra bag on TAP Air Portugal?', 'Bought online and in advance, an extra piece of hold baggage is from 30 EUR / 37 USD / 49 CAD. The price varies with the purchase channel, how early you buy, the date and the route.'],
      ['How much is excess weight on TAP Air Portugal?', 'A bag of 23 to 32 kg costs from €70 within Portugal to €190 between the Americas and Africa in low season. Between North America and Europe it is €130 (about $160).'],
      ['What is oversize baggage on TAP Air Portugal?', 'A bag larger than 158 cm (62 in) pays the same fee as excess weight on that route. A bag that is both heavy and oversized pays double.']
    ],
    checked: '27 December 2026'
  }
};

EXTRA['royal-jordanian'] = {
  ttl: 'Royal Jordanian Baggage Fees 2026: Heavy and Extra Bags, USA and Canada',
  desc: 'Royal Jordanian baggage fees 2026 for the USA and Canada: what a heavy bag of 23 to 32 kg and an extra bag cost at the airport, online and at sales offices.',
  verdict: { label: 'Extra and heavy bags are paid', sub: 'Baggage fees' },
  route: 'PER BAG, USA AND CANADA',
  headline: 'Royal Jordanian baggage fees 2026: what heavy and extra bags cost.',
  intro: 'Royal Jordanian prints its heavy and extra bag fees for the USA and Canada by sales channel. Buying online is the cheapest: a heavy bag is $80 online against $110 at the airport.',
  h2: '💵 Heavy and extra bag fees for the USA and Canada',
  lead: 'Per bag, from Royal Jordanian\'s checked luggage page. A heavy bag weighs 23 to 32 kg.',
  head: ['Where you pay', 'Heavy bag (23 to 32 kg)', 'Extra bag'],
  filters: [],
  rows: [['checked', 'At the airport', '$110', '$275'], ['checked', 'Sales offices', '$90', '$255'], ['checked', 'Online', '$80', '$248']],
  note: 'Royal Jordanian lists other prices for other regions on the same page; open it for your route.',
  sections: [],
  tips: ['Buy online: Royal Jordanian says you can save up to 25% on excess baggage online, and up to 15% through its sales offices or a travel agent.', 'A heavy bag is $30 cheaper online than at the airport ($80 against $110), and an extra bag $27 cheaper ($248 against $275).'],
  faq: [
    ['How much is an extra bag on Royal Jordanian to the USA or Canada?', 'An extra bag is $275 at the airport, $255 at a sales office and $248 online.'],
    ['How much is a heavy bag on Royal Jordanian to the USA or Canada?', 'A bag of 23 to 32 kg is $110 at the airport, $90 at a sales office and $80 online.']
  ],
  checked: '27 December 2026'
};
EXTRA['middle-east-airlines'] = {
  ttl: 'Middle East Airlines Baggage Fees 2026: Extra Bags From Beirut',
  desc: 'Middle East Airlines baggage fees 2026: what a first extra bag, further extra bags and a 23 to 30 kg piece cost from Beirut, offline and online, by destination.',
  verdict: { label: 'Extra bags are paid', sub: 'Baggage fees' },
  route: 'PER EXTRA PIECE, FROM BEIRUT',
  headline: 'Middle East Airlines baggage fees 2026: what extra bags cost from Beirut.',
  intro: 'These are the piece-system charges for flights from Beirut as listed by the unofficial baggage-allowance.info guide. MEA\'s own site could not be read by us, so check the current fee with MEA.',
  h2: '💵 MEA extra bag charges from Beirut (piece system)',
  lead: 'Prices are per extra piece. Where two prices are shown, the first is offline (airport or office) and the second is online.',
  head: ['Flying from Beirut to', 'First extra piece, up to 23 kg', 'Second and further pieces, up to 23 kg', 'Piece of 23 to 30 kg'],
  filters: [],
  rows: [
    ['checked', 'Amsterdam', '$38 / $25', '$100 / $75', '$25'],
    ['checked', 'Cairo', '$150 / $100', '$150 / $100', '$50'],
    ['checked', 'Frankfurt and Dusseldorf', '$150 / $100', '$150 / $100', '$50'],
    ['checked', 'Jeddah, Riyadh, Dammam, Madinah', '$150 / $100', '$150 / $100', '$50'],
    ['checked', 'Kuwait', '$100 / $90', '$100 / $90', '$40'],
    ['checked', 'All other destinations', '$75 / $50', '$200 / $150', '$50']
  ],
  note: 'The guide also lists the reverse direction, to Beirut, in local currencies. We did not copy it because MEA does not confirm it on a page we could read.',
  sections: [],
  tips: ['Pay online where you can: on every listed route the online price is lower than offline, for example $50 against $75 for a first extra piece on most destinations.', 'A heavier piece of 23 to 30 kg is a separate charge, $25 to $50 on these routes, so keep each bag within 23 kg.'],
  faq: [
    ['How much is an extra bag on Middle East Airlines from Beirut?', 'On most destinations the first extra piece up to 23 kg is $75 offline and $50 online. Second and further pieces are $200 offline and $150 online.'],
    ['Where do these Middle East Airlines prices come from?', 'From the baggage-allowance.info guide, an unofficial source. MEA does not confirm them on a page we could read, so check your price with MEA.']
  ],
  checked: '27 December 2026'
};
Object.assign(EXTRA, require('./airline_baggage_fees_more.js'));
const out = {};
for (const k of Object.keys(BD.DETAIL)) { const g = gen(k, BD.DETAIL[k]); if (g && !HOLD.includes(slug(k)) && TIPS[slug(k)]) { g.tips = TIPS[slug(k)]; out[slug(k)] = g; } }
for (const k of Object.keys(EXTRA)) out[k] = EXTRA[k];
module.exports = { PAGES: out };
