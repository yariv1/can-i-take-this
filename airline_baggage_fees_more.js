/* Fee pages written by hand from pages read in the source ladder (official first, named unofficial guide second).
   Each entry states its source in `unofficial` (label + footer) or is official. Never copy a number we did not read. */
const BAI = 'https://www.baggage-allowance.info/';
module.exports = {
  'british-airways': {
    ttl: 'British Airways Baggage Fees 2026: Extra Bags and Overweight From London',
    desc: 'British Airways baggage fees 2026 from London: what a first, second, third and fourth checked bag cost online and at the airport, and an overweight bag.',
    verdict: { label: 'Extra bags are paid, online is cheaper', sub: 'Baggage fees' },
    route: 'PER BAG, ONE WAY, FROM LONDON',
    headline: 'British Airways baggage fees 2026: what extra bags cost from London.',
    intro: 'Adding a bag online before check-in is cheaper than paying at the airport on every route: a first bag on a Basic fare to North America is £55 online and £75 at the airport. An overweight bag of 23 to 32 kg is £65 per bag, one way.',
    h2: '💷 British Airways extra checked bag prices from London',
    lead: 'Per bag, one way, for flights starting in London, in pounds. Each bag is up to 23 kg (Economy, Premium Economy) or 32 kg (Business, First).',
    head: ['Bag or item', 'Booked online in advance', 'At the airport'],
    filters: [],
    rows: [
      ['checked', 'Europe, Basic fare: 1st bag', '£40 Paris, £65 Athens', '£75'],
      ['checked', 'Europe: 2nd bag', '£65', '£75'],
      ['checked', 'Europe: 3rd and 4th bag', '£80', '£95'],
      ['checked', 'North America, Basic fare: 1st bag', '£55', '£75'],
      ['checked', 'North America: 2nd bag', '£65', '£90'],
      ['checked', 'North America: 3rd and 4th bag', '£130', '£175'],
      ['checked', 'Middle East, India, Asia, Africa, Latin America, Caribbean, Basic fare: 1st and 2nd bag', '£80', '£95'],
      ['checked', 'Same routes, Economy: 2nd bag', '£80', '£95'],
      ['checked', 'Same routes: 3rd and 4th bag', '£140', '£165']
    ],
    note: 'Overweight bag, over 23 kg and up to 32 kg (when over your allowance): £65 per bag, per one-way journey. Bags over 32 kg are refused in the hold. If you fly from another country, the pound amount is converted to local currency and local taxes can apply.',
    sections: [],
    tips: ['Add extra bags online before check-in: you pay the lower online price by card, with Avios or both, for up to 10 extra bags.', 'Once you have checked in, extra bags can only be added at the airport, at the higher price and with no Avios.', 'Prepaid extra bags are refundable when cancelled online or with British Airways, though not after take-off.', 'Heavy-bag charges at many airports, including Heathrow and Gatwick, can only be paid by credit or debit card.'],
    faq: [
      ['How much is an extra bag on British Airways?', 'From London, a second bag is £65 online to Europe and North America and £80 to Asia, Africa, the Middle East, India and Latin America. At the airport it is £75, £90 and £95.'],
      ['How much is the first bag on British Airways Basic?', 'On a Basic fare the first bag costs £40 to Paris and £65 to Athens online, £55 to North America and £80 to Asia, Africa and the other long-haul regions. At the airport it is £75 to Europe and North America, and £95 long-haul.'],
      ['How much is an overweight bag on British Airways?', 'A bag over 23 kg and up to 32 kg costs £65 per bag, per one-way journey, when it is over your allowance. Bags over 32 kg are refused in the hold.']
    ],
    unofficial: 'britishairways.com could not be read by our reader, so these figures come from the baggage-allowance.info guide for British Airways (a third-party guide, last updated 29 October 2026 on its page, which says the prices are from the airline\'s calculator for flights starting in London).',
    sources: [[BAI + 'british-airways-baggage-allowance', 'baggage-allowance.info &mdash; British Airways (unofficial guide)']],
    checked: '27 December 2026'
  }
};

const UN = (name, date) => name + ' could not be read by our reader or has no readable fee table, so these figures come from the baggage-allowance.info guide for ' + name + ' (a third-party guide' + (date ? '; its page is marked last updated ' + date : '') + ').';
const SRC = (slug, name) => [[BAI + slug + '-baggage-allowance', 'baggage-allowance.info &mdash; ' + name + ' (unofficial guide)']];
Object.assign(module.exports, {
  'united': {
    ttl: 'United Airlines Baggage Fees 2026: Checked Bags, Overweight, Oversize',
    desc: 'United Airlines baggage fees 2026: first and second checked bag prices by region, prepaid vs airport, and the third bag, overweight and oversize charges.',
    verdict: { label: 'Fees depend on your route and fare', sub: 'Baggage fees' },
    route: 'PER BAG, EACH WAY, FROM THE US',
    headline: 'United baggage fees 2026: what each checked bag costs.',
    intro: 'Domestic, Canada, Mexico, Caribbean and Central America: $50 for the first bag and $60 for the second, $5 less each when you prepay online. On most long-haul routes the first bag in Economy is free, but not on Basic Economy ($90).',
    h2: '🧳 United first and second checked bag, Economy and Basic Economy',
    lead: 'Fees for general (non-member) customers on United and United Express flights from the US, in US dollars. Prepaid prices are in brackets.',
    head: ['Route', 'Economy 1st bag', 'Economy 2nd bag', 'Basic Economy 1st bag', 'Basic Economy 2nd bag'],
    filters: [],
    rows: [
      ['checked', 'US domestic, Canada, Mexico, Caribbean, Central America', '$50 ($45 prepaid)', '$60 ($55 prepaid)', '$50 ($45)', '$60 ($55)'],
      ['checked', 'South America (Bogota)', 'Free', '$120', '$90', '$120'],
      ['checked', 'South America (Sao Paulo)', 'Free', '$100', '$90', '$100'],
      ['checked', 'Europe (London, Paris)', 'Free', '$120', '$90', '$120'],
      ['checked', 'Middle East (Tel Aviv)', 'Free', '$120', '$90', '$120'],
      ['checked', 'Middle East (Dubai)', 'Free', 'Free', 'Free', 'Free'],
      ['checked', 'Africa (Johannesburg)', 'Free', '$120', '$90', '$120'],
      ['checked', 'India (Delhi)', 'Free', '$240', '$90', '$240'],
      ['checked', 'Japan and Singapore', 'Free', 'Free', 'Free', '$120'],
      ['checked', 'Australia and New Zealand', 'Free', '$120', 'Free', '$120']
    ],
    note: 'Fees rose for tickets bought on or after 3 April 2026 (domestic, Canada, Mexico, Caribbean), 12 May 2026 (many flights to Africa, Asia, Europe, South America) and 21 July 2026 (Japan, Hong Kong, the Philippines, within Asia). Business, First and Premium Economy include checked bags.',
    sections: [{ h: '⚖️ United third bag, oversize and overweight', p: 'Per bag, in US dollars. If a bag is both oversize and overweight, each fee applies.', table: { head: ['Route', 'Third and later bag', 'Oversize 63 to 115 in', 'Overweight 51 to 70 lb', 'Overweight 71 to 100 lb'], rows: [
      ['US, Canada, Costa Rica, Honolulu', '$200', '$200 extra', '$100 (Costa Rica $200)', '$200 (Costa Rica $400)'],
      ['Mexico', '$200', 'Not shown', '$100', '$200'],
      ['Caribbean (Jamaica)', '$200', 'Not shown', '$200', '$400'],
      ['Europe, South America, Africa, Middle East, Japan, Singapore', '$300', '$200 extra', '$200', '$400'],
      ['Australia and New Zealand', '$300', '$200 extra', '$200', 'Not shown'],
      ['India', '$300', '$300 extra', '$300', '$400']
    ] } }],
    tips: ['Prepay online up to 24 hours before departure: on domestic and short Latin America flights it saves $5 on each of the first two bags.', 'Upgrade before check-in: Business, First and Polaris seats come with free checked bags, and you do not pay if you upgrade before check-in.', 'Keep each bag to 50 lb (23 kg) and 62 in: a bag of 51 to 70 lb costs $100 to $300 extra.', 'MileagePlus Premier Silver, Gold, Platinum and 1K members get free bags on United and United Express flights.'],
    faq: [
      ['How much is the first checked bag on United?', 'On US domestic, Canada, Mexico, Caribbean and Central America flights it is $50, or $45 prepaid. On most long-haul routes it is free in Economy and $90 in Basic Economy.'],
      ['How much is the second checked bag on United?', 'It is $60 ($55 prepaid) on domestic and short routes, and $100 to $120 to Europe, South America, the Middle East and Africa. To India it is $240.'],
      ['How much is an overweight bag on United?', 'A bag of 51 to 70 lb costs $100 on US domestic flights and $200 to $300 on most international routes. A bag of 71 to 100 lb costs $200 to $400. Bags over 100 lb are not accepted.']
    ],
    unofficial: UN('United', '29 October 2026'),
    sources: SRC('united-airlines', 'United Airlines'),
    checked: '27 December 2026'
  },
  'qatar-airways': {
    ttl: 'Qatar Airways Baggage Fees 2026: Extra Weight and Extra Pieces',
    desc: 'Qatar Airways baggage fees 2026: price per extra kilo by route region, and the cost of an extra, overweight or oversize piece on Africa and Americas routes.',
    verdict: { label: 'Extra baggage is paid', sub: 'Baggage fees' },
    route: 'PER EXTRA KILO OR EXTRA PIECE',
    headline: 'Qatar Airways baggage fees 2026: what extra baggage costs.',
    intro: 'Qatar Airways charges extra baggage per kilo on most routes and per piece to and from Africa and the Americas. Prices are shown in the currency of your departure country.',
    h2: '⚖️ Qatar Airways extra weight, price per kilo from Europe',
    lead: 'US dollars per kilo, extra baggage on weight routes. Qatar Airways uses its own region groups for these prices.',
    head: ['From Europe to', 'Price per extra kilo'],
    filters: [],
    rows: [
      ['checked', 'Europe', '$40'], ['checked', 'India subcontinent (ISC) and Pakistan', '$40'], ['checked', 'South East Asia', '$40'], ['checked', 'Central Asia', '$40'], ['checked', 'Japan and Korea', '$50'], ['checked', 'Australasia', '$60'], ['checked', 'GCC (Gulf)', '$25'], ['checked', 'Levant', '$30'], ['checked', 'Iran', '$30'], ['checked', 'Qatar', '$30']
    ],
    note: 'Qatar Airways prices other departure regions (for example Australasia to Europe is $60 per kilo and GCC to Europe is $25) and, for purchases made in Qatar on trips starting from Doha, prices in Qatari riyals (for example QAR 80 per kilo to Europe). Between Auckland and Adelaide it is $15 per kilo.',
    sections: [{ h: '🧳 Qatar Airways extra pieces, Africa and the Americas', p: 'Per piece, in US dollars (Canadian dollars where shown).', table: { head: ['Piece', 'Africa and Qatar', 'Africa and China', 'All other piece routes'], rows: [
      ['Additional bag up to 23 kg', '$130', '$255', '$255 / CAD 350'],
      ['Additional bag up to 32 kg', '$205', '$345', '$330 / CAD 450'],
      ['Overweight bag (23 to 32 kg)', '$75', '$90', '$75 / CAD 105'],
      ['Oversize bag (158 to 300 cm)', '$75', '$90', '$75 / CAD 105'],
      ['Additional oversize bag (158 to 300 cm)', '$205', '$345', '$330 / CAD 450'],
      ['Additional oversize and overweight piece', '$280', '$435', '$405 / CAD 550']
    ] } }],
    tips: ['Buy extra baggage online in advance: it is sold per piece or in 10 kg bundles, and the minimum on weight routes is 5 kg.', 'Prices differ by region: from the Gulf (GCC) to Europe it is $25 per kilo against $40 from Europe, so check your direction.', 'Extra baggage bought online is non-refundable and lost if you change your itinerary.'],
    faq: [
      ['How much is extra baggage on Qatar Airways?', 'On weight routes it is charged per kilo, for example $40 per kilo from Europe to Europe or India and $60 to Australasia. On Africa and Americas routes an extra bag up to 23 kg is $255 on most routes.'],
      ['How much is an overweight bag on Qatar Airways?', 'On piece routes an overweight bag of 23 to 32 kg costs $75 on most routes and $90 between Africa and China.']
    ],
    unofficial: UN('Qatar Airways', '29 October 2026'),
    sources: SRC('qatar-airways', 'Qatar Airways'),
    checked: '27 December 2026'
  },
  'lufthansa': {
    ttl: 'Lufthansa Baggage Fees 2026: Extra, Overweight and Oversize Bags',
    desc: 'Lufthansa baggage fees 2026: discounted first bag on Basic and Light fares, flat rates for overweight or oversize bags and additional bag prices by route zone.',
    verdict: { label: 'Fees depend on your fare and route', sub: 'Baggage fees' },
    route: 'PER BAG, EACH WAY',
    headline: 'Lufthansa baggage fees 2026: what each bag costs.',
    intro: 'On Basic (short and medium-haul) and Light fares the first hold bag can be added at a reduced price: within Germany €20-35 online and €55 at check-in. Overweight or oversize bags pay a flat rate by route.',
    h2: '🧳 Lufthansa discounted first bag, Economy Basic and Light',
    lead: 'Per direction and bag, in euros and US dollars. Online means lufthansa.com.',
    head: ['Route', 'Online', 'At check-in'],
    filters: [],
    rows: [
      ['checked', 'Within Germany', '€20-35 / $30-45', '€55 / $70'],
      ['checked', 'Europe', '€35-50 / $45-60', '€65 / $80'],
      ['checked', 'Intercontinental, USA and Canada', '€80 / $90', '€80 / $90'],
      ['checked', 'Other intercontinental', '€70-85 / $85-100', '€105 / $120']
    ],
    note: 'On some intercontinental routes the Economy fare also gives a discounted second bag. Between the USA, Canada, Mexico or Central America and anywhere else: €110 / $120 online, €120 / $130 at check-in.',
    sections: [{ h: '⚖️ Lufthansa overweight or oversize bag, flat rates', p: 'Per piece, when your bags match your allowance but one exceeds the weight (over 23 kg, up to 32 kg) or size (over 158 cm), or you check more pieces than your allowance.', table: { head: ['Route', 'Overweight OR oversized', 'Overweight AND oversized'], rows: [
      ['Within Germany', '€40 / $50', '€80 / $95'],
      ['Europe', '€50 / $65', '€100 / $125'],
      ['Levant and North Africa', '€75 / $90', '€150 / $180'],
      ['Short-haul intercontinental', '€100 / $120', '€200 / $240'],
      ['Medium-haul intercontinental', '€120 / $145', '€240 / $285'],
      ['Long-haul intercontinental', '€150 / $175', '€300 / $350']
    ] } }, { h: '💶 Lufthansa additional bag, booked online (Economy)', p: 'Shown as a range because the price varies by flight. A standard bag is 23 kg and 158 cm.', table: { head: ['Route', 'Additional standard bag', 'Overweight OR oversized'], rows: [
      ['Within Germany', '€55-70 / $70-85', '€110-115 / $130-135'],
      ['Europe', '€65-80 / $80-95', '€130-135 / $155-160'],
      ['Levant and North Africa', '€80-100 / $95-115', '€175-180 / $205-210'],
      ['Short-haul intercontinental', '€120-140 / $145-165', '€250-255 / $290-295'],
      ['Medium-haul intercontinental', '€160-180 / $190-210', '€320-325 / $375-380'],
      ['Long-haul intercontinental', '€200-220 / $235-255', '€400-405 / $465-470']
    ] } }],
    tips: ['Add your first bag online on a Basic or Light fare: within Europe it is €35-50 online against €65 at check-in.', 'Book additional bags online under My Bookings: Lufthansa shows the price as a range that varies by flight, from €55-70 within Germany to €200-220 on long-haul routes.', 'Weigh your bag: over 23 kg costs a flat €40 to €150 by route, and over 32 kg is not accepted (send it as Lufthansa Cargo).', 'You can also add standard bags during online check-in if your ticket is confirmed.'],
    faq: [
      ['How much is the first checked bag on Lufthansa?', 'On a Basic or Light fare the first bag is €20-35 online within Germany and €35-50 within Europe, against €55 and €65 at check-in. To the USA and Canada it is €80 online or at check-in.'],
      ['How much is an overweight bag on Lufthansa?', 'A bag over 23 kg (up to 32 kg) or over 158 cm costs a flat €40 within Germany, €50 within Europe and €150 on long-haul routes. A bag both overweight and oversize pays double.'],
      ['How much is a second bag on Lufthansa?', 'An additional standard bag booked online is €65-80 within Europe and €200-220 on long-haul routes. On some intercontinental Economy routes the second bag is discounted.']
    ],
    unofficial: UN('Lufthansa', '29 October 2026'),
    sources: SRC('lufthansa-airlines', 'Lufthansa'),
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'emirates': {
    ttl: 'Emirates Baggage Fees 2026: Extra Weight, Extra Pieces, Overweight',
    desc: 'Emirates baggage fees 2026: price per extra kilo at the airport by region, extra piece prices for Africa and the Americas, and overweight and oversized charges.',
    verdict: { label: 'Extra baggage is paid, advance is cheaper', sub: 'Baggage fees' },
    route: 'PER EXTRA KILO OR PIECE',
    headline: 'Emirates baggage fees 2026: what extra baggage costs.',
    intro: 'Buying extra baggage before the airport is cheaper: up to 45% off the airport fee on weight routes, and 15% off on selected piece routes. At the airport the full rate applies, quoted per kilo or per piece.',
    h2: '⚖️ Emirates extra weight at the airport, price per kilo',
    lead: 'US dollars for each extra kilogram on weight routes, by region. Rates apply once your total weight passes the free allowance.',
    head: ['From', 'To Middle East / South Asia', 'To Far East', 'To Europe', 'To Australia and New Zealand'],
    filters: [],
    rows: [
      ['checked', 'Middle East / South Asia', '$15', '$25', '$25', '$40'],
      ['checked', 'Far East', '$25', '$15', '$30', '$30'],
      ['checked', 'Europe', '$25', '$30', '$40', '$50'],
      ['checked', 'Australia and New Zealand', '$40', '$30', '$50', '$15']
    ],
    note: 'Between Larnaca and Malta the rate is $15 per kilogram. Extra weight is sold in blocks of 5 kg, up to 50 kg.',
    sections: [{ h: '🧳 Emirates extra pieces at the airport, Africa and the Americas', p: 'Per additional piece, in US dollars. An added piece can weigh 23 kg (Economy, Premium Economy) or 32 kg (Business, First), and each bag must be within 150 cm.', table: { head: ['Other end of the trip', 'To and from Africa', 'Americas, tickets issued up to 7 Sep 2026', 'Americas, tickets issued from 8 Sep 2026'], rows: [
      ['Middle East', '$250', '$225', '$225'],
      ['South Asia', '$250', '$225', '$250'],
      ['Africa', '$250', '$200', '$250'],
      ['Far East', '$300', '$250', '$325'],
      ['Europe', '$250', '$100', '$200'],
      ['Australia and New Zealand', '$300', '$250', '$350'],
      ['Americas', '$250', '$100', '$125']
    ] } }, { h: '⚖️ Emirates overweight and oversized pieces', p: 'If you travel with the number of pieces you are allowed but a piece is too heavy or too big. If you bought extra pieces and one is too heavy or big, the fee is added to the price of that extra piece.', table: { head: ['Fee', 'To and from the Americas and Africa'], rows: [['Overweight', '$75'], ['Oversized', '$175'], ['Both', '$250']] } }],
    tips: ['Buy before the airport: extra weight bought in advance is up to 45% off the airport fee (Emirates gives London to India as an example: 35% off for 5 kg and 45% off for 20 kg).', 'On selected piece routes, buying up to 5 extra pieces together in advance is 15% off the airport price.', 'You can buy online, at Emirates retail or contact centres, up to 4 hours before departure, and reduce the cash with Cash+Miles.', 'Skywards Platinum and Gold members get one extra piece on piece routes.'],
    faq: [
      ['How much is extra baggage on Emirates?', 'At the airport it is charged per kilo on weight routes, from $15 within the Middle East and South Asia to $50 between Europe and Australia and New Zealand. On Africa and Americas routes an extra piece is $250 on most routes.'],
      ['Is extra baggage cheaper in advance on Emirates?', 'Yes. Extra weight bought in advance is up to 45% off the airport fee, and extra pieces on selected routes are 15% off when you buy up to 5 together.']
    ],
    unofficial: UN('Emirates', '29 October 2026'),
    sources: SRC('emirates-airlines', 'Emirates'),
    checked: '27 December 2026'
  },
  'swiss': {
    ttl: 'SWISS Baggage Fees 2026: Additional, Overweight and Oversize Bags',
    desc: 'SWISS baggage fees 2026: additional bag prices on swiss.com and at check-in by route, and what an overweight or oversized bag costs.',
    verdict: { label: 'Extra bags are paid, online is cheaper', sub: 'Baggage fees' },
    route: 'PER BAG, EACH WAY',
    headline: 'SWISS baggage fees 2026: what extra bags cost.',
    intro: 'An additional bag is cheaper on swiss.com than at check-in: within Europe CHF 40 to 55 online and CHF 70 at the airport. Fees cost EUR/USD/CHF 5 more if booked through the Service Centre.',
    h2: '🧳 SWISS additional baggage fees',
    lead: 'Per direction and per bag, in Swiss francs and euros.',
    head: ['Route', 'On swiss.com', 'At check-in'],
    filters: [],
    rows: [
      ['checked', 'Within Switzerland', 'CHF 25 to 40 / €20 to 35', 'CHF 60 / €55'],
      ['checked', 'Europe', 'CHF 40 to 55 / €35 to 50', 'CHF 70 / €65'],
      ['checked', 'Intercontinental to or from the USA and Canada', 'CHF 90 / €80', 'CHF 90 / €80'],
      ['checked', 'Other intercontinental', 'CHF 80 to 95 / €70 to 85', 'CHF 115 / €105']
    ],
    note: 'No extra baggage entitlement on European Economy Basic or Light fares.',
    sections: [{ h: '⚖️ SWISS excess baggage: overweight and oversized', p: 'Charged per leg and per bag. Connecting flights within 24 hours count as one leg. Overweight means over 23 kg (32 kg in Business and First) and oversized means over 158 cm. Bags over 32 kg are not handled at the desk and go as freight.', table: { head: ['Route', 'Overweight OR oversized', 'Overweight AND oversized'], rows: [
      ['Within Switzerland', 'CHF 45 / €40', 'CHF 90 / €80'],
      ['Europe', 'CHF 60 / €50', 'CHF 115 / €100'],
      ['Levant and North Africa', 'CHF 85 / €75', 'CHF 170 / €150'],
      ['Short-haul intercontinental', 'CHF 115 / €100', 'CHF 230 / €200'],
      ['Medium-haul intercontinental', 'CHF 140 / €120', 'CHF 275 / €240'],
      ['Long-haul intercontinental', 'CHF 170 / €150', 'CHF 345 / €300']
    ] } }],
    tips: ['Add the bag on swiss.com: within Europe it is CHF 40 to 55 against CHF 70 at check-in.', 'Avoid the Service Centre for bags: it adds EUR/USD/CHF 5 to each fee.', 'Within your free allowance, an extra heavy bag of 24 to 32 kg costs CHF 120 / €100, so repack to 23 kg.'],
    faq: [
      ['How much is an extra bag on SWISS?', 'On swiss.com an additional bag is CHF 25 to 40 within Switzerland, CHF 40 to 55 within Europe and CHF 80 to 95 on other intercontinental routes. At check-in it is CHF 60, CHF 70 and CHF 115.'],
      ['How much is an overweight bag on SWISS?', 'A bag over 23 kg (32 kg in Business and First) or over 158 cm costs CHF 45 within Switzerland and CHF 60 within Europe, up to CHF 170 on long-haul routes. A bag that is both pays double.']
    ],
    unofficial: UN('SWISS', '30 October 2026'),
    sources: SRC('swiss', 'SWISS'),
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'vietnam-airlines': {
    ttl: 'Vietnam Airlines Baggage Fees 2026: Excess Baggage at the Airport',
    desc: 'Vietnam Airlines baggage fees 2026: excess baggage per kilo by zone, extra piece prices to and from the Americas, and domestic rates per kilo at the airport.',
    verdict: { label: 'Excess baggage is paid', sub: 'Baggage fees' },
    route: 'PER KILO OR PER PIECE, AT THE AIRPORT',
    headline: 'Vietnam Airlines baggage fees 2026: what excess baggage costs.',
    intro: 'On most routes excess baggage is charged per kilo by zone, from $5 per kilo within South East Asia to $30 per kilo between Europe, Africa, the Middle East and Asia beyond Zone A. To and from the Americas it is charged per piece.',
    h2: '⚖️ Vietnam Airlines excess baggage per kilo, all other routes',
    lead: 'US dollars per kilo at the airport, weight-system routes. Zone A: Vietnam, Laos, Cambodia, Malaysia, Singapore, Myanmar, Thailand, Indonesia, Hong Kong. Zone B: Korea, Japan, Australia, Russia, China, Taiwan and other Asian countries. Zone C: United Kingdom, France, Germany, other European, African and Middle East countries (except Russia).',
    head: ['From / to', 'Zone A', 'Zone B', 'Zone C'],
    filters: [],
    rows: [
      ['checked', 'Zone A', '$5 per kg', '$10 per kg', '$20 per kg'],
      ['checked', 'Zone B', '$10 per kg', '$10 per kg', '$30 per kg'],
      ['checked', 'Zone C', '$20 per kg', '$30 per kg', '$30 per kg']
    ],
    note: 'Charges are per sector. Prepaid excess baggage is cheaper: it can be bought online or at Vietnam Airlines ticketing offices at least 6 hours before departure, in slabs of 5 kg or 10 kg (maximum 100 kg), on Vietnam Airlines flights only, and is not refundable except in listed cases.',
    sections: [{ h: '🧳 Vietnam Airlines to and from the Americas', p: 'Per piece, in US dollars, at the airport.', table: { head: ['Bag', 'Charge'], rows: [
      ['2nd piece (or two pieces over 273 cm in total dimensions)', '$70 per piece'],
      ['3rd piece onward', '$150 per piece'],
      ['Over 23 kg up to 32 kg (up to 158 cm)', '$50'],
      ['Over 32 kg up to 45 kg (up to 158 cm)', '$450'],
      ['Up to 23 kg, over 158 cm up to 203 cm', '$175'],
      ['Up to 23 kg, over 203 cm up to 292 cm', '$300']
    ] } }, { h: '🏠 Vietnam Airlines domestic flights, per kilo', p: 'Vietnamese dong per kilo at the airport, per sector.', table: { head: ['Sector', 'Rate per kilo'], rows: [
      ['Hanoi and Ho Chi Minh City, Da Lat, Can Tho, Nha Trang, Buon Ma Thuot, Pleiku, Qui Nhon, Tuy Hoa, Phu Quoc', 'VND 80,000'],
      ['Ho Chi Minh City and Hai Phong, Vinh, Dong Hoi, Thanh Hoa', 'VND 80,000'],
      ['Hai Phong and Nha Trang', 'VND 80,000'],
      ['Other domestic sectors', 'VND 40,000']
    ] } }],
    tips: ['Prepay online or at a ticketing office at least 6 hours before departure: Vietnam Airlines sells prepaid excess baggage at discounted rates in slabs of 5 kg or 10 kg.', 'To the Americas, an overweight bag of 23 to 32 kg is $50 but a bag over 32 kg is $450, so keep each bag within 32 kg.', 'Prepaid excess baggage is not available on the small ATR 72 aircraft.'],
    faq: [
      ['How much is excess baggage on Vietnam Airlines?', 'On most routes it is $5 to $30 per kilo at the airport, depending on the zones you fly between. Within Vietnam it is VND 80,000 per kilo on the main sectors and VND 40,000 on others.'],
      ['How much is a second bag on Vietnam Airlines to the USA?', 'To and from the Americas a second piece up to 23 kg is $70, and a third piece or more is $150 per piece.']
    ],
    unofficial: UN('Vietnam Airlines', ''),
    sources: SRC('vietnam-airlines', 'Vietnam Airlines'),
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'air-india': {
    ttl: 'Air India Baggage Fees 2026: Extra Bags, Heavy Bags and Excess Baggage',
    desc: 'Air India baggage fees 2026: extra bag and heavy bag prices for the USA, Canada, UK, Europe and Japan, domestic excess per kilo, and oversized bag charges.',
    verdict: { label: 'Extra bags are paid, prepaying is cheaper', sub: 'Baggage fees' },
    route: 'PER EXTRA BAG, AT THE AIRPORT',
    headline: 'Air India baggage fees 2026: what extra bags cost.',
    intro: 'Excess baggage is charged by the extra bag on piece routes and by the kilo on weight routes. Prepaying on Manage Booking costs up to 20% less than the airport. Domestic excess is ₹800 per kilo, plus tax.',
    h2: '🧳 Air India extra bags, piece routes',
    lead: 'Per bag at the airport, in US dollars (Canadian dollars where shown). Rates are before tax; journeys starting outside India include tax: 5% in Economy, 18% in other cabins. Canada prices include tax.',
    head: ['Route', 'Extra bag up to 23 kg', 'Bag of 23 to 32 kg'],
    filters: [],
    rows: [
      ['checked', 'India to USA', '$250', '$130'],
      ['checked', 'USA to India', '$240', '$130'],
      ['checked', 'India to Canada', 'CAD 375', 'CAD 190'],
      ['checked', 'Canada to India', 'CAD 360', 'CAD 190'],
      ['checked', 'India to UK, Israel', '$250', '$100'],
      ['checked', 'UK, Israel to India', '$240', '$100'],
      ['checked', 'India to Denmark, France, Germany, Italy, Netherlands', '$230', '$100'],
      ['checked', 'Those countries to India', '$220', '$100'],
      ['checked', 'India to the rest of Europe', '$210', '$100'],
      ['checked', 'Rest of Europe to India', '$200', '$100'],
      ['checked', 'India to / from Japan, South Korea', '$180', '$90']
    ],
    note: 'Domestic flights: ₹800 per kilo plus tax, and an oversized bag over 158 cm is ₹2,000 per bag. International oversized bag (158 to 200 cm): $125 (Canada CAD 180) per bag; over 200 cm or over 32 kg must travel as cargo. Per-kilo rates for weight routes and rates between two foreign countries are on Air India\'s excess baggage page.',
    sections: [],
    tips: ['Pay online on Manage Booking: prepaying excess baggage costs up to 20% less than at the airport, and you can buy up to 2 hours before departure (6 hours for a single bag of up to 32 kg).', 'Prepaid baggage works only on Air India tickets (ticket number starting 098), not on interline or codeshare tickets.', 'You get a full refund if Air India cancels the flight, or if you cancel 48 hours or more before departure.'],
    faq: [
      ['How much is an extra bag on Air India to the USA?', 'An extra bag up to 23 kg is $250 from India to the USA and $240 from the USA to India at the airport. A single heavy bag of 23 to 32 kg is $130.'],
      ['Is it cheaper to prepay excess baggage on Air India?', 'Yes, up to 20% cheaper than the airport price when you prepay on Manage Booking.']
    ],
    unofficial: UN('Air India', '29 October 2026'),
    sources: SRC('air-india', 'Air India'),
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'china-southern': {
    ttl: 'China Southern Baggage Fees 2026: Extra, Oversize and Overweight Pieces',
    desc: 'China Southern baggage fees 2026: first and second extra piece, oversize and overweight charges by route area in yuan, euros and dollars, and domestic excess per kilo.',
    verdict: { label: 'Extra and heavy pieces are paid', sub: 'Baggage fees' },
    route: 'PER PIECE, INTERNATIONAL',
    headline: 'China Southern baggage fees 2026: what extra pieces cost.',
    intro: 'International and regional flights count baggage by pieces. A first extra piece costs from CNY 880 / $125 (Area 3) to CNY 1,380 / $180 (Area 1), and the charges add up if a bag breaks more than one limit. Domestic excess is 1.5% of the full economy fare per kilo.',
    h2: '🧳 China Southern extra piece charges, Area 1 (Americas and Africa routes)',
    lead: 'Per piece, charged at the airport counter or kiosk, in yuan, euros and US dollars. Area 1: mainland China, Hong Kong, Macau and Taiwan with the Americas and Africa; the Americas with Japan, South Korea, Southeast Asia, South Asia, Central and West Asia, Southwest Pacific, Europe, Middle East and Africa; Africa with most other regions.',
    head: ['Piece', 'Yuan', 'Euro', 'US dollars'],
    filters: [],
    rows: [
      ['checked', 'First extra piece (up to 23 kg, 158 cm)', 'CNY 1,380', '€175', '$180'],
      ['checked', 'Second extra piece or more', 'CNY 2,000', '€250', '$285'],
      ['checked', 'Oversize piece (159 to 203 cm)', 'CNY 1,000', '€130', '$145'],
      ['checked', 'Overweight piece (23 to 28 kg)', 'CNY 500', '€65', '$75'],
      ['checked', 'Overweight piece (28 to 32 kg)', 'CNY 1,010', '€130', '$145'],
      ['checked', 'Overweight piece (32 to 45 kg)', 'CNY 3,000', '€370', '$420']
    ],
    note: 'If a bag breaks more than one limit (pieces, size, weight) the charges add up. Paying at the boarding gate is charged at the excess rate and free or prepaid baggage cannot be used there.',
    sections: [{ h: '🧳 China Southern Area 2 and Area 3', p: 'Area 2: mainland China, Hong Kong, Macau and Taiwan with Europe, the Middle East, Southwest Pacific and Japan, and Europe, the Middle East and Southwest Pacific with Asia. Area 3: mainland China, Hong Kong, Macau and Taiwan with South Korea, Southeast Asia, South Asia (including India) and Central and West Asia, and any other itinerary. The 32 to 45 kg band is listed only for Area 1.', table: { head: ['Piece', 'Area 2', 'Area 3'], rows: [
      ['First extra piece (up to 23 kg, 158 cm)', 'CNY 1,100 / €140 / $160', 'CNY 880 / $125'],
      ['Second extra piece or more', 'CNY 2,000 / €250 / $285', 'CNY 1,430 / $200'],
      ['Oversize piece (159 to 203 cm)', 'CNY 1,000 / €130 / $145', 'CNY 1,000 / $145'],
      ['Overweight piece (23 to 28 kg)', 'CNY 500 / €65 / $75', 'CNY 390 / $60'],
      ['Overweight piece (28 to 32 kg)', 'CNY 1,010 / €130 / $145', 'CNY 910 / $130']
    ] } }],
    tips: ['Keep each bag to 23 kg: an overweight piece of 23 to 28 kg costs CNY 390 to 500 (about $60 to $75), and 28 to 32 kg costs CNY 910 to 1,010.', 'Pay at the airport counter or kiosk, not the boarding gate: gate charges use the excess rate and free or prepaid baggage cannot be used there.', 'China Southern also sells prepaid luggage online before the trip; we have not read those prices, so check them when you book.'],
    faq: [
      ['How much is an extra bag on China Southern?', 'On international routes a first extra piece up to 23 kg is CNY 880 to 1,380 ($125 to $180) depending on the route area, and a second one is CNY 1,430 to 2,000 ($200 to $285).'],
      ['How much is excess baggage on China Southern domestic flights?', 'Each excess kilogram is charged at 1.5 percent of the published full adult one-way economy fare on the day the excess baggage ticket is made out.']
    ],
    unofficial: UN('China Southern', '29 October 2026'),
    sources: SRC('china-southern-airlines', 'China Southern'),
    checked: '27 December 2026'
  },
  'etihad-airways': {
    ttl: 'Etihad Baggage Fees 2026: Extra Baggage Prices by Region',
    desc: 'Etihad Airways baggage fees 2026: what extra baggage costs per 5 kg block by region at the airport, and the Tunisia and Morocco extra bag prices.',
    verdict: { label: 'Extra baggage is paid, advance is cheaper', sub: 'Baggage fees' },
    route: 'PER 5 KG BLOCK OR PER BAG',
    headline: 'Etihad baggage fees 2026: what extra baggage costs.',
    intro: 'Etihad sells excess baggage in blocks of 5 kg on weight routes and per bag on piece routes. Buying online in advance saves up to 65% against the airport price.',
    h2: '⚖️ Etihad extra baggage at the airport, per 5 kg block',
    lead: 'US dollars per 5 kg block on weight routes, shown as a range because the price depends on the route. A single piece of extra baggage may not weigh more than 32 kg.',
    head: ['Region', 'Per 5 kg block at the airport'],
    filters: [],
    rows: [
      ['checked', 'Africa', '$26 to $75'],
      ['checked', 'Asia', '$44 to $125'],
      ['checked', 'Australia and the Southwest Pacific', '$70 to $200'],
      ['checked', 'Europe', '$44 to $125'],
      ['checked', 'Indian subcontinent', '$26 to $75'],
      ['checked', 'Middle East and GCC', '$26 to $75']
    ],
    note: 'Tunisia and Morocco (piece routes, tickets issued on or after 29 July 2026): at the airport $260 per bag up to 23 kg and $300 per bag up to 32 kg. Prices for the USA and Canada are per bag and are shown in Manage my trip when you book.',
    sections: [],
    tips: ['Buy online in Manage my trip or through the call centre: Etihad says you save up to 65% against the airport price.', 'You can buy up to 4 hours before departure on weight routes and up to 30 hours before on piece routes.', 'You can also add baggage when you book, or during online or app check-in.'],
    faq: [
      ['How much is extra baggage on Etihad?', 'At the airport, extra baggage on weight routes is $26 to $75 per 5 kg block to Africa, the Indian subcontinent and the Middle East, and $44 to $125 to Asia and Europe.'],
      ['Is extra baggage cheaper in advance on Etihad?', 'Yes. Etihad says buying online in advance saves up to 65% compared with the airport price.']
    ],
    unofficial: UN('Etihad Airways', '29 October 2026'),
    sources: SRC('etihad-airways', 'Etihad Airways'),
    checked: '27 December 2026'
  },
  'china-eastern': {
    ttl: 'China Eastern Baggage Fees 2026: Extra, Oversize and Overweight Bags to North America',
    desc: 'China Eastern baggage fees 2026 for the USA and Canada: first additional bag, oversize and overweight piece charges in US dollars, yuan and Canadian dollars.',
    verdict: { label: 'Extra and heavy bags are paid', sub: 'Baggage fees' },
    route: 'PER PIECE, TO AND FROM NORTH AMERICA',
    headline: 'China Eastern baggage fees 2026: what extra pieces cost to North America.',
    intro: 'To and from the USA and Canada, China Eastern charges $165 for a first additional bag, $165 for an overweight bag of 23 to 32 kg and $165 for an oversized bag of 158 to 203 cm. Heavier or larger pieces cost $445.',
    h2: '🧳 China Eastern excess baggage, USA and Canada (piece routes)',
    lead: 'Per piece, in US dollars, yuan and Canadian dollars where listed.',
    head: ['Piece', 'US dollars', 'Yuan', 'Canadian dollars'],
    filters: [],
    rows: [
      ['checked', 'Additional bag, 1st', '$165', 'CNY 1,000', 'Not listed'],
      ['checked', 'Overweight, 23 to 32 kg', '$165', 'CNY 1,000', 'CAD 200'],
      ['checked', 'Overweight, 33 to 45 kg', '$445', 'CNY 2,700', 'Not listed'],
      ['checked', 'Oversized, 158 to 203 cm', '$165', 'CNY 1,000', 'Not listed'],
      ['checked', 'Oversized, above 203 cm', '$445', 'CNY 2,700', 'Not listed']
    ],
    note: 'On other international routes the guide lists, per piece, oversized 158 to 203 cm CNY 1,000 and above 203 cm CNY 2,000; overweight 23 to 32 kg CNY 1,000; first additional bag CNY 1,000 and second CNY 2,000. It does not say which routes those cover, so check your route with China Eastern.',
    sections: [],
    tips: ['Keep each bag to 23 kg on Economy: the allowance to North America is 2 bags of 23 kg, and an overweight bag of 23 to 32 kg costs $165.', 'Eastern Miles Gold members get 1 additional bag of 32 kg, Silver members 1 additional bag of 23 kg, and SkyTeam Elite and Elite Plus members 1 more bag of up to 23 kg.'],
    faq: [
      ['How much is an extra bag on China Eastern to the USA?', 'A first additional bag is $165 on piece routes to and from the USA and Canada.'],
      ['How much is an overweight bag on China Eastern to the USA?', 'A piece of 23 to 32 kg is $165 and a piece of 33 to 45 kg is $445.']
    ],
    unofficial: UN('China Eastern', ''),
    sources: SRC('china-eastern-airlines', 'China Eastern'),
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'singapore-airlines': {
    ttl: 'Singapore Airlines Baggage Fees 2026: Extra Baggage Per Kilo and Per Piece',
    desc: 'Singapore Airlines baggage fees 2026: extra baggage per kilo from Singapore by band, pre-purchase vs airport, extra pieces to the Americas and extra 9 kg or oversize charges.',
    verdict: { label: 'Extra baggage is paid, buying early is cheaper', sub: 'Baggage fees' },
    route: 'PER KILO OR PER PIECE',
    headline: 'Singapore Airlines baggage fees 2026: what extra baggage costs.',
    intro: 'Extra baggage is cheaper the earlier you buy it: 25% off the airport price more than 48 hours before departure, 10% off between 48 and 6 hours, and full price within 6 hours. From Singapore it is $6 per kilo to Band 1 countries when pre-purchased.',
    h2: '⚖️ Singapore Airlines extra weight per kilo, from Singapore',
    lead: 'US dollars per kilo on weight routes. Band 1: Brunei, Cambodia, Indonesia, Laos, Malaysia, Myanmar, Philippines, Thailand, Vietnam. Band 2: China, Hong Kong, Macau, Taiwan, Mongolia, South Asia, Central Asia, Japan, Korea, Middle East. Band 3: Australia, New Zealand, Guam and Pacific islands. Band 4: Africa, Europe (Belgium, Denmark, France, Germany, Italy, Netherlands, Spain, Sweden, Switzerland, Turkey, United Kingdom) and Russia in Europe.',
    head: ['Singapore and', 'Pre-purchase (more than 48 h)', 'Last-minute (48 to 6 h)', 'At the airport'],
    filters: [],
    rows: [
      ['checked', 'Band 1', '$6', '$7.20', '$8'],
      ['checked', 'Band 2', '$11.30', '$13.50', '$15'],
      ['checked', 'Band 3', '$16.50', '$19.80', '$22'],
      ['checked', 'Band 4', '$21', '$25.20', '$28']
    ],
    note: 'Extra weight is sold in blocks of 5 kg before the airport and in blocks of 1 kg within 6 hours of departure, up to 100 kg per flight. KrisFlyer members get extra discounts on pre-purchased baggage. Singapore Airlines also prices flights between two bands (for example Band 1 and Band 1 is $12 pre-purchase and $16 at the airport).',
    sections: [{ h: '🧳 Singapore Airlines routes with the Americas, per piece', p: 'US dollars. An additional piece may weigh up to 23 kg in Economy and Premium Economy and 32 kg in Business, First and Suites.', table: { head: ['Band', 'Pre-purchase', 'Last-minute', 'At the airport'], rows: [
      ['Band 1, additional piece', '$120', '$135', '$150'],
      ['Band 2, additional piece', '$160', '$180', '$200'],
      ['Band 3, additional piece', '$200', '$225', '$250'],
      ['Band 4, additional piece', '$280', '$315', '$350']
    ] } }, { h: '⚖️ Singapore Airlines extra 9 kg or oversize, per piece', p: 'The extra 9 kg charge is for a piece within your free allowance that exceeds the weight limit (up to 32 kg); the oversize charge is for a piece over the size limit.', table: { head: ['Band', 'Pre-purchase', 'Last-minute', 'At the airport'], rows: [
      ['Band 1', '$80', '$90', '$100'],
      ['Band 2', '$100', '$113', '$125'],
      ['Band 3', '$140', '$158', '$175'],
      ['Band 4', '$180', '$203', '$225'],
      ['Other routes', '$80', '$90', '$100']
    ] } }],
    tips: ['Buy more than 48 hours before departure: Singapore Airlines gives 25% off the airport price, against 10% off between 48 and 6 hours and full price at the airport.', 'KrisFlyer members get extra discounts on pre-purchased baggage.', 'For routes with the Americas you can buy up to two extra pieces, 9 kg extra for each free piece over the weight limit, and oversize for each free piece.'],
    faq: [
      ['How much is extra baggage on Singapore Airlines?', 'From Singapore it is $6 to $21 per kilo pre-purchased, depending on the band, and $8 to $28 at the airport. Routes with the Americas are charged per piece, from $120 pre-purchased to $350 at the airport.'],
      ['Is extra baggage cheaper in advance on Singapore Airlines?', 'Yes. Pre-purchase more than 48 hours before departure is 25% off the airport price, and 10% off between 48 and 6 hours.']
    ],
    unofficial: UN('Singapore Airlines', '29 October 2026'),
    sources: SRC('singapore-airlines', 'Singapore Airlines'),
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'qantas': {
    ttl: 'Qantas Baggage Fees 2026: Excess, Heavy and Extra Piece Charges',
    desc: 'Qantas baggage fees 2026: airport charges for an extra piece or heavy bag on domestic and Americas flights, excess baggage per kilo by region, and pre-purchase limits.',
    verdict: { label: 'Extra baggage is paid, pre-purchase is cheaper', sub: 'Baggage fees' },
    route: 'PER PIECE OR PER KILO, AT THE AIRPORT',
    headline: 'Qantas baggage fees 2026: what extra and heavy baggage costs.',
    intro: 'Qantas says airport excess and heavy charges cost more than pre-purchasing additional baggage online, so it pays to plan ahead. On Australian domestic flights an extra piece is A$161 and a heavy piece over 23 kg is A$64.',
    h2: '💵 Qantas excess and heavy baggage charges at the airport',
    lead: 'Charges for Qantas-operated flights, in Australian dollars unless stated, from Qantas\'s additional baggage page.',
    head: ['Flights', 'Charge'],
    filters: [],
    rows: [
      ['checked', 'Australian domestic: each extra piece beyond your allowance', 'A$161'],
      ['checked', 'Australian domestic: heavy charge for each piece over 23 kg (50 lb)', 'A$64'],
      ['checked', 'To North and South America: each extra piece beyond your allowance', 'A$315'],
      ['checked', 'From North and South America: each extra piece beyond your allowance', 'US$210'],
      ['checked', 'Americas: heavy charge for a piece up to 32 kg (70 lb)', 'None'],
      ['checked', 'Between Australia and Fiji, New Caledonia, New Zealand, Papua New Guinea, Samoa and Tonga', 'A$21 per kg'],
      ['checked', 'Between Australia and Asia', 'A$37 per kg'],
      ['checked', 'Between Asia, the United Kingdom and Europe', 'A$63 per kg'],
      ['checked', 'Between Australia and Europe, South Africa and the United Kingdom', 'A$84 per kg']
    ],
    note: 'Airport charges apply when your baggage passes your allowance, your Frequent Flyer tier allowance or the baggage you pre-purchased. No single piece can exceed 32 kg (70 lb). The rates of the operating airline apply on codeshare flights.',
    sections: [],
    tips: ['Pre-purchase additional baggage online: Qantas says the airport charges cost more, and you can buy when booking or up to three hours before departure in Manage booking, with cash or Qantas Points.', 'On domestic flights you can pre-purchase up to five additional pieces; to and from the Americas up to five pieces of up to 32 kg; elsewhere up to 100 kg in 5, 10, 15, 25 or 35 kg increments.', 'Keep each piece to 23 kg: a piece over 23 kg may also cost a heavy charge at the airport (A$64 on domestic flights).'],
    faq: [
      ['How much is an extra bag on Qantas?', 'At the airport an extra piece on an Australian domestic flight is A$161. To North and South America it is A$315 and from North and South America US$210.'],
      ['How much is excess baggage per kilo on Qantas?', 'It is A$21 per kilo between Australia and Fiji, New Zealand and nearby countries, A$37 to Asia, A$63 between Asia and Europe, and A$84 between Australia and Europe, South Africa or the UK.']
    ],
    sources: [['https://www.qantas.com/au/en/travel-info/baggage/additional-baggage.html', 'Qantas &mdash; Additional baggage and how to save on baggage charges']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'latam': {
    ttl: 'LATAM Baggage Fees 2026: Extra Bags, Overweight and Oversized',
    desc: 'LATAM baggage fees 2026: extra bag, overweight and oversized prices to and from the USA, Europe and within South America, and Brazil domestic prices early vs at the airport.',
    verdict: { label: 'Extra bags are paid, buying early is cheaper', sub: 'Baggage fees' },
    route: 'PER BAG, EACH WAY',
    headline: 'LATAM baggage fees 2026: what extra bags cost.',
    intro: 'LATAM charges extra bags and heavy bags by route. Between the USA and South America an extra bag up to 23 kg is $200 (Colombia $100, Ecuador $160). On Brazil domestic flights buying early is half the airport price: R$40 against R$80 for the first item.',
    h2: '🧳 LATAM international extra bags, overweight and oversized',
    lead: 'Per piece, in US dollars. A standard checked bag is up to 23 kg and 158 cm. "Does not apply" means LATAM does not accept that weight on the route.',
    head: ['Route', 'Extra bag up to 23 kg', 'Excess weight 23 to 32 kg', 'Excess weight 32 to 45 kg', 'Oversized'],
    filters: [],
    rows: [
      ['checked', 'USA and Colombia', '$100', '$50', '$100', '$100'],
      ['checked', 'USA and Ecuador', '$160', '$80', '$160', '$100'],
      ['checked', 'USA and South America (except Colombia and Ecuador)', '$200', '$100', '$200', '$100'],
      ['checked', 'Between South American countries and the Caribbean', '$100', '$100', '$200', '$50'],
      ['checked', 'South America and Europe (except Bolivia, Ecuador, Peru)', '$200', '$100', 'Does not apply', '$100'],
      ['checked', 'Oceania and South America', '$200', '$100', 'Does not apply', '$100']
    ],
    note: 'LATAM lists separate prices for flights departing, arriving or connecting in Brazil, for Europe with Peru and Ecuador, and for other international flights. Check your exact route on LATAM.',
    sections: [{ h: '💵 LATAM Brazil domestic flights', p: 'In Brazilian reais. Early purchase means buying baggage ahead of time up to 3 hours before the flight.', table: { head: ['Item', 'Early purchase', 'At the airport'], rows: [
      ['First item', 'R$40', 'R$80'],
      ['Second item', 'R$60', 'R$110'],
      ['Third item and more', 'R$80', 'R$200'],
      ['Weight 23 to 32 kg', 'Not available', 'R$80'],
      ['Weight 32 to 45 kg', 'Not available', 'R$110'],
      ['Oversized', 'Not available', 'R$110']
    ] } }],
    tips: ['Buy baggage ahead of time: on Brazil domestic flights an early first item is R$40 against R$80 at the airport, and a third item R$80 against R$200.', 'Keep each bag to 23 kg: on Brazil domestic flights heavier bags can only be paid at the airport (R$80 for 23 to 32 kg).', 'LATAM Pass Black, Black Signature and Platinum members get one additional check-in piece of 23 kg.'],
    faq: [
      ['How much is an extra bag on LATAM to the USA?', 'An extra bag up to 23 kg between the USA and South America is $200, except Colombia ($100) and Ecuador ($160).'],
      ['How much is an extra bag on LATAM in Brazil?', 'On Brazil domestic flights the first item is R$40 bought early and R$80 at the airport, and the second is R$60 and R$110.']
    ],
    unofficial: UN('LATAM', ''),
    sources: SRC('latam-airlines', 'LATAM'),
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'aer-lingus': {
    ttl: 'Aer Lingus Baggage Fees 2026: Checked Bag Prices on European Flights',
    desc: 'Aer Lingus baggage fees 2026: checked bag prices on European Saver fares by route distance, booking vs airport, the transatlantic overweight fee and the carry-on gate fee.',
    verdict: { label: 'Checked bags are paid on Saver, booking is cheaper', sub: 'Baggage fees' },
    route: 'PER BAG, ONE WAY, EUROPEAN FLIGHTS',
    headline: 'Aer Lingus baggage fees 2026: what a checked bag costs.',
    intro: 'On European Saver fares a checked bag costs €25 to €85 depending on route distance and when you pay. Adding it when you book is cheaper than the airport: for a 20 kg bag on a mid route €40 against €50.',
    h2: '💶 Aer Lingus checked bag prices, European Saver fares',
    lead: 'Per bag, one way, in euros, as listed by the baggagepolicies.com guide. Near is a short route such as Dublin to London, mid is Dublin to Barcelona and far is Dublin to Athens.',
    head: ['Route distance', '20 kg bag at booking', '25 kg bag at booking', 'Two bags (40 kg) at booking', '20 kg bag at the airport'],
    filters: [],
    rows: [
      ['checked', 'Near (Dublin to London)', '€25', '€30', '€65', '€35'],
      ['checked', 'Mid (Dublin to Barcelona)', '€40', '€45', '€70', '€50'],
      ['checked', 'Far (Dublin to Athens)', '€55', '€60', '€85', '€65']
    ],
    note: 'Weight beyond what you purchased costs €10 per kilo on European flights. On transatlantic flights a bag of 23 to 32 kg pays a flat overweight fee of €75 / $100 per direction. If your cabin bag is not in your booking or exceeds the limit, Aer Lingus charges €35 at the gate.',
    sections: [],
    tips: ['Add your checked bag when you book: for a 20 kg bag on a mid route it is €40, against €50 at the airport.', 'Choose the weight at booking: a 25 kg bag is only €5 more than a 20 kg bag on every route (for example €45 against €40 on a mid route), and extra weight beyond what you bought is €10 per kilo.', 'Pre-pay your cabin bag: a cabin bag that is not in your booking is charged €35 at the gate.'],
    faq: [
      ['How much is a checked bag on Aer Lingus Saver in Europe?', 'A 20 kg bag is €25 on near routes, €40 on mid routes and €55 on far routes when added at booking. At the airport it is €35, €50 and €65.'],
      ['How much is an overweight bag on Aer Lingus?', 'On European flights weight beyond what you bought is €10 per kilo. On transatlantic flights a bag of 23 to 32 kg pays a flat €75 / $100 per direction.']
    ],
    unofficial: 'aerlingus.com could not be read by our reader, so these figures come from the baggagepolicies.com guide for Aer Lingus (a third-party guide; its page is marked updated in 2026). The overweight and gate fees also match a second guide, camli.com. Aer Lingus fees vary by route, fare and when and where you book.',
    sources: [['https://baggagepolicies.com/aer-lingus-baggage-policy/', 'baggagepolicies.com &mdash; Aer Lingus (unofficial guide)']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'klm': {
    ttl: 'KLM Baggage Fees 2026: Extra, Oversized and Overweight Baggage',
    desc: 'KLM baggage fees 2026: an extra checked bag costs EUR 20 to 70 in Europe and EUR 30 to 240 intercontinental, and oversized or overweight baggage EUR 75 to 300.',
    verdict: { label: 'Extra baggage is paid, buying early is cheaper', sub: 'Baggage fees' },
    route: 'PER PIECE',
    headline: 'KLM baggage fees 2026: what extra and heavy baggage costs.',
    intro: 'An extra checked bag of up to 23 kg bought at least 24 hours before departure is €20 to €70 within Europe and €30 to €240 intercontinental. Oversized or overweight baggage costs €75 to €300 depending on the route.',
    h2: '💶 KLM extra, oversized and overweight baggage fees',
    lead: 'Per piece, from KLM\'s Extra or oversized baggage page. The exact price depends on the route, the flight duration and the airline you fly with, and My Trip shows it.',
    head: ['Bag or item', 'Within Europe', 'Intercontinental'],
    filters: [],
    rows: [
      ['checked', 'Extra checked bag up to 23 kg, bought 24 hours or more before departure', '€20 to €70', '€30 to €240'],
      ['checked', 'Oversized (over 158 cm) or overweight (over 23 kg) bag', '€75 to €100', '€100 to €300']
    ],
    note: 'Weight limit per piece: 23 kg in Economy and Premium Comfort, 32 kg in Business. A bag over 300 cm in total dimensions or over 32 kg cannot be checked and goes as cargo through KLM Cargo. You can bring up to 10 pieces of checked baggage per person, and KLM asks you to tell it in advance if you bring more than 3.',
    sections: [],
    tips: ['Add extra baggage in My Trip at least 24 hours before departure: within 24 hours of departure you can still buy it in My Trip, but you will often pay more, and at the airport you will often pay more as well.', 'Flying Blue Ultimate and Platinum members can bring 2 extra pieces of checked baggage free on KLM and Air France flights, and Gold and Silver members 1 extra piece.', 'Check your bag before you leave: oversized or overweight baggage costs €75 to €300, so keep it within 158 cm and 23 kg (32 kg in Business).'],
    faq: [
      ['How much is extra baggage on KLM?', 'An extra piece of up to 23 kg costs €20 to €70 on flights within Europe and €30 to €240 on intercontinental flights when bought at least 24 hours before departure. My Trip shows the exact price for your flight.'],
      ['How much is oversized or overweight baggage on KLM?', 'It costs €75 to €100 on flights within Europe and €100 to €300 on intercontinental flights. Oversized means over 158 cm in total dimensions and overweight means over 23 kg.'],
      ['How many bags can I check on KLM?', 'Up to 10 pieces of checked baggage per person, depending on the aircraft type. If you bring more than 3 pieces, tell KLM in advance so it can check that there is room on board.']
    ],
    sources: [['https://www.klm.com/information/baggage/extra-oversized-overweight-baggage', 'KLM &mdash; Extra or oversized baggage']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'turkish-airlines': {
    ttl: 'Turkish Airlines Baggage Fees 2026: Extra, Heavy and Oversize Bags',
    desc: 'Turkish Airlines baggage fees 2026: a 23 to 32 kg extra piece costs USD 100 or 120, an oversize bag USD 110 or 150 or TRY 1,000 domestic, and Northern Cyprus rates per kilo.',
    verdict: { label: 'Extra and oversize bags are paid', sub: 'Baggage fees' },
    route: 'PER PIECE, FLIGHTS TO AND FROM TÜRKIYE',
    headline: 'Turkish Airlines baggage fees 2026: what extra and oversize bags cost.',
    intro: 'On routes with the piece concept, an extra bag of 23 to 32 kg is USD 100 per piece on flights departing from or arriving in Türkiye and USD 120 on beyond flights. An oversize bag of 158 to 292 cm is USD 110 or USD 150, or TRY 1,000 on domestic flights.',
    h2: '💵 Turkish Airlines extra and oversize baggage fees',
    lead: 'Per piece, from Turkish Airlines\' Extra baggage page. Local flights depart from or arrive in Türkiye (for example Istanbul to Los Angeles). Beyond flights do not (for example Frankfurt to Los Angeles). Fares may vary with the flight route.',
    head: ['Bag or item', 'Local flights (to or from Türkiye)', 'Beyond flights', 'Domestic flights'],
    filters: [],
    rows: [
      ['checked', 'Extra baggage piece of 23 to 32 kg (piece-concept routes, apart from exceptional circumstances)', 'USD 100', 'USD 120', 'Not listed'],
      ['checked', 'Oversize bag, 158 to 292 cm (width + height + depth, wheels excluded)', 'USD 110', 'USD 150', 'TRY 1,000']
    ],
    note: 'On routes with the piece concept the maximum weight of one piece is 23 kg in Economy and 32 kg in Business, and a 23 kg piece checked in as extra baggage is charged as extra baggage in both cabins. A single piece can never exceed 32 kg, and a bag over 292 cm is not accepted as checked baggage. Extra baggage fees on weight-concept routes depend on the destination: use Turkish Airlines\' baggage calculation tool.',
    sections: [],
    tips: ['Check your allowance on the ticket before you fly: on piece-concept routes a 23 kg piece counts as extra baggage and is charged.', 'An oversize bag pays the oversize fee whether it is part of your free allowance or your paid extra baggage, and each oversize piece is charged separately, so keep each bag under 158 cm.', 'Use the baggage calculation tool on the Turkish Airlines site to see the extra baggage fee for your destination, and pay at a sales office, at airport check-in or through the call center.'],
    faq: [
      ['How much is an extra bag on Turkish Airlines?', 'On flights to or from Türkiye an extra piece of 23 to 32 kg is USD 100 on piece-concept routes, and USD 120 on beyond flights such as Frankfurt to Los Angeles. Other destinations are shown in the baggage calculation tool.'],
      ['How much is an oversize bag on Turkish Airlines?', 'A bag of 158 to 292 cm in total dimensions pays USD 110 on local flights, USD 150 on beyond flights and TRY 1,000 on domestic flights, in both Economy and Business.'],
      ['What is the Turkish Airlines extra baggage fee to Northern Cyprus?', 'For soldiers of the Turkish Peace Force serving in the Turkish Republic of Northern Cyprus, and for passengers on the student discount fare, it is TRY 150 per kilo.']
    ],
    sources: [['https://www.turkishairlines.com/en-us/any-questions/excess-baggage/', 'Turkish Airlines &mdash; Extra baggage']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'easyjet': {
    ttl: 'easyJet Baggage Fees 2026: Cabin Bag, Hold Luggage, Excess Weight, Sports Equipment',
    desc: 'easyJet baggage fees 2026: large cabin bag and hold luggage at the gate or bag drop (£60), excess weight £12 per kilo, extra weight up to £15 per 3 kg and sports equipment.',
    verdict: { label: 'Small bag free, other bags paid', sub: 'Baggage fees' },
    route: 'PER BAG, PER FLIGHT',
    headline: 'easyJet baggage fees 2026: what each bag costs.',
    intro: 'The fare includes one small cabin bag of 45 x 36 x 20 cm. A large cabin bag or a hold bag bought online costs a price that varies with demand, route, date and time of booking, and £60 if you pay at the boarding gate or bag drop. Buying online is always cheaper than at the airport.',
    h2: '💷 easyJet baggage fees',
    lead: 'Per bag, per flight, in pounds, from easyJet\'s Fees and Charges page. Online prices vary with demand, route, flight date and time of booking, and you see the exact price when you buy.',
    head: ['Bag or item', 'Booked online', 'At the airport'],
    filters: [],
    rows: [
      ['cabin', 'Small cabin bag (max 45 x 36 x 20 cm, under the seat)', 'Free', 'Free'],
      ['cabin', 'Large cabin bag (max 56 x 45 x 25 cm, overhead locker)', 'Price shown at booking', '£60 at the boarding gate'],
      ['checked', 'Hold luggage, per item (15, 23, 26, 29 or 32 kg)', 'Price shown at booking', '£60 at the bag drop desk'],
      ['extras', 'Additional weight for a pre-booked hold bag, up to 32 kg (per 3 kg)', 'Up to £15 per 3 kg', 'Not available'],
      ['extras', 'Excess weight, per kilo, per item', 'Not available', '£12'],
      ['extras', 'Small sports equipment (up to 20 kg)', '£45', '£52'],
      ['extras', 'Large sports equipment (up to 32 kg)', '£55', '£60']
    ],
    filters: [['cabin', 'Cabin bag'], ['checked', 'Hold bag'], ['extras', 'Extras']],
    note: 'The £60 bag drop charge applies per hold bag of up to 23 kg brought to the airport without being bought in advance. The most easyJet accepts per hold item is 32 kg. Extra weight can only be bought online in 3 kg steps, at booking or after, and a 15 kg hold bag can have weight added up to 27 kg after booking.',
    sections: [],
    tips: ['Buy online: easyJet says buying online is always cheaper than at the airport, where a hold bag or large cabin bag is £60.', 'Weigh your hold bag: weight over what you pre-booked costs £12 per kilo at the airport, against up to £15 per 3 kg online.', 'Keep your small cabin bag within 45 x 36 x 20 cm so it travels free: a bag that is larger goes in the hold and pays the airport bag fee.', 'Book sports equipment online: £45 against £52 for small items and £55 against £60 for large items.'],
    faq: [
      ['How much is a cabin bag on easyJet?', 'One small cabin bag up to 45 x 36 x 20 cm is free. A large cabin bag up to 56 x 45 x 25 cm has an online price that varies with demand, route and date, and costs £60 at the boarding gate.'],
      ['How much is hold luggage on easyJet?', 'Hold bags of 15, 23, 26, 29 or 32 kg can be bought in advance at a price that varies by flight. A hold bag brought to the airport without being bought costs £60 at the bag drop desk.'],
      ['How much is excess weight on easyJet?', 'It is £12 per kilo at the airport for weight over what you pre-booked, up to a maximum of 32 kg per item. Online you can add weight in 3 kg steps for up to £15 per step.']
    ],
    sources: [['https://www.easyjet.com/en/terms-and-conditions/fees', 'easyJet &mdash; Fees and charges']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'norwegian': {
    ttl: 'Norwegian Baggage Fees 2026: Cabin Bag, Checked Bags, Excess Weight',
    desc: 'Norwegian baggage fees 2026: overhead cabin bag €14.90 to €31.90, first checked bag €17.90 to €45.90, second bag, airport prices €50 to €70 and €15 per kilo over 23 kg.',
    verdict: { label: 'Bags are paid on LowFare, buy before check-in', sub: 'Baggage fees' },
    route: 'PER BAG, PER FLIGHT',
    headline: 'Norwegian baggage fees 2026: what each bag costs.',
    intro: 'LowFare includes no checked bag and no overhead cabin bag. A first checked bag bought before check-in is €17.90 to €21.99 on domestic flights and €20.90 to €45.90 on international flights, and €50 to €70 once you are in or past check-in.',
    h2: '💶 Norwegian baggage fees',
    lead: 'Per item, per flight, in euros, from Norwegian\'s Optional service charges page. Rates vary with your itinerary; you see the exact fee in the booking process or in My Travels.',
    head: ['Bag or item', 'Bought before check-in', 'During or after check-in, at the airport'],
    rows: [
      ['cabin', 'Overhead cabin bag, domestic (LowFare, max 55 x 40 x 23 cm)', '€14.90 to €17.90', 'Gate charge applies, amount not listed'],
      ['cabin', 'Overhead cabin bag, international (LowFare)', '€16.90 to €31.90', 'Gate charge applies, amount not listed'],
      ['checked', 'First checked bag, domestic', '€17.90 to €21.99', '€50 to €70 per item (direct flights)'],
      ['checked', 'First checked bag, international', '€20.90 to €45.90', '€50 to €70 per item (direct flights)'],
      ['checked', 'Second checked bag, domestic', '€29.90 to €39.90', '€50 to €70 per item (direct flights)'],
      ['checked', 'Second checked bag, international', '€31.90 to €46.90', '€50 to €70 per item (direct flights)'],
      ['checked', 'Any checked bag on a connecting flight', 'Sum of each flight\'s baggage fee', '€100 to €140 per item'],
      ['extras', 'Small checked bag (max 10 kg, 55 x 40 x 23 cm), airport only', 'Not available', '€40 to €50'],
      ['extras', 'Checked bag over 23 kg, per kilo, per leg', '€15', '€15']
    ],
    filters: [['cabin', 'Cabin bag'], ['checked', 'Checked bag'], ['extras', 'Extras']],
    note: 'LowFare: no bags included. LowFare+: 1 x 23 kg. Flex: 2 x 23 kg. Each bag must weigh 2 to 32 kg and not exceed 300 cm in total measurement, and the total of your checked bags cannot weigh more than 74 kg. You can add checked baggage up to 4 hours before departure.',
    sections: [],
    tips: ['Buy the bag before check-in: the first checked bag is €17.90 to €45.90 then, against €50 to €70 during or after check-in, and €100 to €140 on connecting flights.', 'Keep each bag to 23 kg: every kilo above that is €15, per leg.', 'On LowFare you can buy an overhead cabin bag online for €14.90 to €31.90; a hand bag over your limits is stowed in the hold at the gate for a charge.', 'Your total hand baggage (under the seat plus the overhead locker) must not exceed 10 kg.'],
    faq: [
      ['How much is a checked bag on Norwegian?', 'Before check-in the first checked bag is €17.90 to €21.99 on domestic flights and €20.90 to €45.90 on international flights. The second is €29.90 to €39.90 domestic and €31.90 to €46.90 international.'],
      ['How much is a checked bag at the airport on Norwegian?', 'A checked bag bought during or after check-in is €50 to €70 on direct flights and €100 to €140 on connecting flights, per item and per flight.'],
      ['How much is excess weight on Norwegian?', 'A checked bag over 23 kg is charged €15 per kilo, per leg. A small bag over 10 kg counts as a regular checked bag.']
    ],
    sources: [['https://www.norwegian.com/nl/booking/booking-information/optional-charges/', 'Norwegian &mdash; Optional service charges']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'iberia': {
    ttl: 'Iberia Baggage Fees 2026: Extra Bags, 32 kg Bags and Excess Weight by Zone',
    desc: 'Iberia baggage fees 2026: extra 15, 23 and 32 kg bags online and at the airport by zone (Spain, Europe, America and Asia) and excess weight at EUR 12 to 15 per kilo.',
    verdict: { label: 'Extra bags are paid, online is cheaper', sub: 'Baggage fees' },
    route: 'PER BAG, BY ZONE',
    headline: 'Iberia baggage fees 2026: what an extra bag costs.',
    intro: 'Adding a bag on iberia.com or the app is cheapest at booking and dearest during check-in, and the highest online price is always below the airport price. A 23 kg first bag is from €18 to €57 within Spain, €20 to €95 in Europe and €50 to €135 to America and Asia when bought online.',
    h2: '💶 Iberia extra bag prices by zone',
    lead: 'Per bag, from Iberia\'s Checked baggage page. Prices vary with origin and destination, how and when you buy, and the season: they are higher in peak periods such as summer, Christmas and Easter. If your flight connects zones, the dearest zone applies.',
    head: ['Bag or item', 'Spain', 'Europe, Israel, North Africa', 'America, Asia, Qatar'],
    filters: [['online', 'Online'], ['airport', 'At the airport']],
    rows: [
      ['online', '15 kg extra bag, online', '€15 to €40', '€20 to €65', '€40 to €110'],
      ['online', '23 kg first bag, online', '€18 to €57', '€20 to €95', '€50 to €135'],
      ['online', '23 kg second bag or more, online', 'Same as first bag', 'Same as first bag', '€50 to €230'],
      ['online', '32 kg bag, online', '€26 to €80', '€36 to €130', '€77 to €205'],
      ['airport', '15 kg bag, at the airport', 'Not available', 'Not available', 'Not available'],
      ['airport', '23 kg first bag, at the airport', '€42 to €83', '€45 to €110', '€70 to €164'],
      ['airport', '23 kg second bag or more, at the airport', 'Same as first bag', 'Same as first bag', '€90 to €305'],
      ['airport', '32 kg bag, at the airport', '€59 to €108', '€66 to €140', '€154 to €380']
    ],
    note: 'Dakar (23 kg bag): €105 to €163 online and €170 to €231 at the airport. Santo Domingo (23 kg bag): €150 to €220 online and €180 to €350 at the airport. An added bag cannot be cancelled or refunded. You can take up to 9 bags depending on your destination, including your allowance, and Iberia does not accept bags over 32 kg or over 158 cm in total dimensions.',
    sections: [{ h: '⚖️ Excess weight per kilo', p: 'If your bag is over your allowance and under 32 kg, you pay a fixed amount per kilo at the airport, and an extra bag bought online may be cheaper. Business Class has free excess baggage. Iberia Club Oro and Plata members in Economy or Premium Economy have free excess baggage on Iberia flights, and Infinita Prime, Infinita, Platino and Platino Prime members on all flights operated by the Iberia Group. That benefit does not apply to extra bags you add or to LEVEL flights.', table: { head: ['Flights to or from', 'Premium Economy', 'Economy'], rows: [['America and Asia', '€15 per kilo', '€15 per kilo'], ['Spain, Europe, North Africa and the Middle East', 'Not listed', '€12 to €15 per kilo']] } }],
    tips: ['Add the bag when you book: Iberia says that is the lowest price, and during online check-in it is the highest online price, though still below the airport price.', 'Pick the weight you need: a 15 kg bag costs less than a 23 kg or 32 kg bag, and it is only sold online.', 'Compare before paying excess weight: at €15 per kilo from America or Asia, an extra bag added online can be cheaper than a heavy one at the airport.', 'On a flight that crosses zones the dearest zone applies, so check the price in your booking.'],
    faq: [
      ['How much is an extra bag on Iberia?', 'Online, a 23 kg first bag is €18 to €57 within Spain, €20 to €95 in Europe, Israel and North Africa, and €50 to €135 to America, Asia and Qatar. A second bag on America and Asia routes is €50 to €230.'],
      ['How much is excess weight on Iberia?', 'Between your allowance and 32 kg it is €15 per kilo to or from America and Asia, and €12 to €15 per kilo in Economy within Spain, Europe, North Africa and the Middle East.'],
      ['Is it cheaper to add a bag online on Iberia?', 'Yes. Adding it at booking is the lowest price, check-in is the highest online price, and the airport price is higher than any online price.']
    ],
    sources: [['https://www.iberia.com/us/luggage/allowance-in-hold/', 'Iberia &mdash; Checked baggage']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'austrian': {
    ttl: 'Austrian Airlines Baggage Fees 2026: Additional, Overweight and Oversized Bags',
    desc: 'Austrian Airlines baggage fees 2026: discounted first checked bag from EUR 20, additional bags booked on austrian.com by zone, and overweight and oversized baggage prices.',
    verdict: { label: 'Extra bags are paid, booking online is cheaper', sub: 'Baggage fees' },
    route: 'PER BAG, EACH DIRECTION, BY ZONE',
    headline: 'Austrian Airlines baggage fees 2026: what an extra bag costs.',
    intro: 'On a basic fare on short and medium-haul routes, or a Light fare, your first checked bag can be added at a discounted rate: €20 to €35 within Austria and €35 to €50 within Europe when bought on austrian.com, against €55 and €65 at check-in. Additional, overweight and oversized bags are priced by zone.',
    h2: '💶 Austrian Airlines additional and heavy baggage, booked on austrian.com',
    lead: 'Per bag, in euros, for Economy and Premium Economy, from Austrian Airlines\' Excess baggage page. Fees depend on the flight route and your baggage allowance, and an additional ticket service fee may be charged. The page also lists Swiss franc, dollar and Canadian dollar prices.',
    head: ['Zone', 'Additional standard bag (max 23 kg, 158 cm)', 'Overweight or oversized (over 23 kg or 158 cm)', 'Overweight and oversized (both)'],
    filters: [],
    rows: [
      ['checked', 'Within Austria', '€55 to €70', '€110 to €115', '€150 to €155'],
      ['checked', 'Europe', '€65 to €80', '€130 to €135', '€180 to €185'],
      ['checked', 'Levant and North Africa', '€80 to €100', '€175 to €180', '€250 to €255'],
      ['checked', 'Short-haul intercontinental', '€120 to €140', '€250 to €255', '€350 to €355'],
      ['checked', 'Medium-haul intercontinental', '€160 to €180', '€320 to €325', '€440 to €445'],
      ['checked', 'Long-haul intercontinental', '€200 to €220', '€400 to €405', '€550 to €555']
    ],
    note: 'Business and First Class: the additional standard bag (up to 32 kg and 158 cm) and the oversized bag (over 158 cm, up to 32 kg) cost the same as the first two columns above. Bags up to 32 kg are included in Business, but count as excess baggage if over 158 cm. Bags over 32 kg or over 292 cm are not accepted at check-in. Tell Austrian by phone in advance (+43 51766 1000) if you bring more than five extra bags.',
    sections: [{ h: '🧳 First checked bag at a discounted rate', p: 'On a basic fare on short and medium-haul routes, or a Light fare, you can add your first checked bag at a discount. The fee is per direction and bag. Buying on austrian.com is cheaper than paying at check-in.', table: { head: ['Where you buy', 'Within Austria', 'Europe', 'Intercontinental (USA and Canada)', 'Intercontinental'], rows: [['On austrian.com', '€20 to €35', '€35 to €50', '€80', '€70 to €85'], ['At check-in', '€55', '€65', '€80', '€105']] } }],
    tips: ['Add your first bag on austrian.com: within Europe it is €35 to €50 against €65 at check-in.', 'Keep each bag to 23 kg and 158 cm: a bag that is overweight or oversized costs about double an additional standard bag, and one that is both costs more again.', 'Add extra bags online, by phone or at the Austrian counter, and register by phone first if you bring more than five extra bags.'],
    faq: [
      ['How much is an extra bag on Austrian Airlines?', 'Booked on austrian.com in Economy, an additional standard bag is €55 to €70 within Austria, €65 to €80 in Europe and €200 to €220 long-haul. A discounted first bag on basic and Light fares is €20 to €50 in Europe.'],
      ['How much is an overweight or oversized bag on Austrian Airlines?', 'A bag over 23 kg or over 158 cm costs €110 to €115 within Austria, €130 to €135 in Europe and €400 to €405 long-haul. A bag that is both costs €150 to €555 depending on the zone.'],
      ['What is the maximum size of a checked bag on Austrian?', 'Austrian does not accept bags over 32 kg or over 292 cm in total dimensions at check-in.']
    ],
    sources: [['https://www.austrian.com/us/en/excess-baggage', 'Austrian Airlines &mdash; Excess baggage']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'sas': {
    ttl: 'SAS Baggage Fees 2026: Extra Checked Bag Prices by Route and Booking Time',
    desc: 'SAS baggage fees 2026: prepaid extra checked bags from EUR 18 on Light tickets within Scandinavia, EUR 30 to 45 to Europe, EUR 70 to Asia and North America, and EUR 55 to 120 in the last 22 hours.',
    verdict: { label: 'Checked bags are paid on Light, book early', sub: 'Baggage fees' },
    route: 'PER BAG, ONE WAY',
    headline: 'SAS baggage fees 2026: what an extra checked bag costs.',
    intro: 'Fees apply to any checked bag not included in your ticket, at a fixed rate per bag and per one-way flight. The price depends on the route, the number of bags and how long before departure you add them. In the last 22 hours it is €55 to €120 per bag on any route.',
    h2: '💶 SAS prepaid extra checked bag fees',
    lead: 'Per bag, one way, in euros, from SAS\'s Extra baggage fees page. The page also lists DKK, NOK, SEK, USD and CAD prices. Light tickets include no checked bag; Standard, Premium and Business tickets include the bag shown in your fare.',
    head: ['Route and booking time', '1st bag', '2nd bag', '3rd bag and more'],
    filters: [['light', 'Light tickets'], ['standard', 'Standard, Premium, Business'], ['late', 'Last 22 hours']],
    rows: [
      ['light', 'Light: within Denmark and Sweden and within Scandinavia, up to 22 hours before', '€20', '€30', '€35'],
      ['light', 'Light: domestic Norway, up to 22 hours before', '€18', '€26', '€35'],
      ['light', 'Light: Stockholm to or from Luleå, Umeå, Skellefteå, Kiruna, up to 22 hours before', '€21', '€31', '€36'],
      ['light', 'Light: Scandinavia and Finland to, from and within Europe, up to 8 days before', '€30', '€45', '€50'],
      ['light', 'Light: Scandinavia and Finland to, from and within Europe, 7 days to 22 hours before', '€35', '€50', '€55'],
      ['light', 'Light: Beirut, Innsbruck, Nuuk, Salzburg, Turin, up to 14 days before', '€35', '€50', '€55'],
      ['light', 'Light: Beirut, Innsbruck, Nuuk, Salzburg, Turin, 13 days to 22 hours before', '€40', '€50', '€55'],
      ['light', 'Light: all destinations to or from Asia and North America, up to 22 hours before', '€70', '€90', '€95'],
      ['standard', 'Standard, Premium, Business: within Denmark and Sweden and within Scandinavia, up to 22 days before', '€30', '€35', '€35'],
      ['standard', 'Standard, Premium, Business: to or from Asia and North America, up to 22 hours before', '€90', '€95', '€95'],
      ['late', 'Less than 22 hours before: domestic Denmark and Sweden, and domestic Norway', '€55', '€55', '€55'],
      ['late', 'Less than 22 hours before: Denmark, Norway and Sweden to each other, and Scandinavia and Finland to Europe', '€75', '€75', '€75'],
      ['late', 'Less than 22 hours before: Asia and North America', '€120', '€120', '€120'],
      ['late', 'Less than 22 hours before: Beirut only', '€120', '€120', '€120']
    ],
    note: 'SAS lists Light and Standard, Premium and Business tables for each route group, and not every one is shown here: the full set, including Standard, Premium and Business prices for Europe, domestic Norway and Southern Europe, is on SAS\'s Extra baggage fees page. Carry-on bags over 55 x 40 x 23 cm or 8 kg are placed in the hold for a fee. Checked bags are up to 158 cm in total dimensions and 23 to 32 kg depending on ticket and destination.',
    sections: [],
    tips: ['Add your bag early: on Light tickets to Europe it is €30 up to 8 days before, €35 from 7 days before, and €75 in the last 22 hours.', 'Do not wait for the airport window: within 22 hours of departure every route is €55 to €120 per bag.', 'Add all your bags at once: the 2nd and 3rd bags usually cost a little more than the 1st when prepaid, but are the same flat price in the last 22 hours.'],
    faq: [
      ['How much is a checked bag on SAS Light?', 'Up to 22 hours before departure the first bag is €20 within Denmark, Sweden and Scandinavia, €18 within Norway, €30 to €35 to Europe and €70 to Asia and North America.'],
      ['How much is a checked bag on SAS in the last 22 hours?', 'It is €55 on domestic Denmark, Sweden and Norway flights, €75 between the Scandinavian countries and to Europe, and €120 to Asia, North America and Beirut, per bag.'],
      ['How many bags can I add on SAS?', 'SAS prices a 1st, 2nd and 3rd bag and more, and each extra bag is charged at a fixed rate per bag and per one-way flight.']
    ],
    sources: [['https://www.flysas.com/en/legal-info/optional-services-fees/extra-baggage-fees', 'SAS &mdash; Extra baggage fees']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'transavia': {
    ttl: 'Transavia Baggage Fees 2026: Checked Bag Prices Online and at the Airport',
    desc: 'Transavia baggage fees 2026: checked baggage from EUR 12.99 online for 15 kg up to EUR 63.99 for 50 kg, airport prices EUR 60 to 340 and EUR 15 per kilo of excess weight.',
    verdict: { label: 'Checked bags are paid, online is much cheaper', sub: 'Baggage fees' },
    route: 'ONE WAY, TOTAL CHECKED WEIGHT',
    headline: 'Transavia baggage fees 2026: what checked baggage costs.',
    intro: 'Transavia prices checked baggage by total weight: from €12.99 online for 15 kg, against €70 at the airport. Airport rates are higher than on the website, and the best price is when you book or later, before check-in and up to 2 hours before departure.',
    h2: '💶 Transavia checked baggage fees',
    lead: 'One way, in euros, for flights with a flight number starting with TO, from Transavia\'s Fees for checked baggage page. Prices depend on destination, flight and time of booking, and different rates apply if you booked through a travel agency.',
    head: ['Total weight of checked baggage', 'Online (from)', 'At the airport (from)', 'At the airport to or from Senegal and Saudi Arabia (from)'],
    filters: [],
    rows: [
      ['checked', '10 kg', 'Not sold online', '€60', 'Not listed'],
      ['checked', '15 kg', '€12.99', '€70', '€160'],
      ['checked', '20 kg', '€16.99', '€80', '€190'],
      ['checked', '25 kg', '€18.99', '€100', '€210'],
      ['checked', '30 kg', '€29.99', '€140', '€230'],
      ['checked', '40 kg', '€51.99', '€160', '€275'],
      ['checked', '50 kg', '€63.99', '€200', '€340']
    ],
    note: 'The 10 kg option exists at the airport only: Transavia offers a 10 kg checked allowance at the airport so you do not need to buy a cabin bag there. The 30, 40 and 50 kg online prices, and the 30, 40 and 50 kg prices to or from Senegal, are not available for travel to or from Saudi Arabia. At the airport, excess weight is charged at €15 per kilo.',
    sections: [],
    tips: ['Buy your checked bag on the website, in My Transavia, or during online check-in, up to 2 hours before departure: a 20 kg bag is from €16.99 online against €80 at the airport.', 'Weigh your bag before you leave: at the airport excess weight is €15 per kilo, which adds up quickly.', 'Choose the weight you need: the online price rises with total weight, from €12.99 for 15 kg to €63.99 for 50 kg.'],
    faq: [
      ['How much is a checked bag on Transavia?', 'Online it is from €12.99 for 15 kg, €16.99 for 20 kg and €18.99 for 25 kg, one way. The price depends on destination, flight and time of booking.'],
      ['How much is a checked bag at the Transavia airport?', 'From €70 for 15 kg, €80 for 20 kg, €100 for 25 kg and up to €200 for 50 kg. Excess weight is €15 per kilo.'],
      ['Is baggage cheaper online on Transavia?', 'Yes. Transavia says airport rates are higher than on its website and recommends adding the baggage at booking or before check-in.']
    ],
    sources: [['https://www.transavia.com/help/en-fr/baggage/checked-baggage/fares-hold-luggage', 'Transavia &mdash; Fees for checked baggage']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'air-new-zealand': {
    ttl: 'Air New Zealand Baggage Fees 2026: Extra Bag and Overweight Prices',
    desc: 'Air New Zealand baggage fees 2026: prepaid extra bags from USD 30 (domestic) to USD 80 and USD 135 (long-haul), airport extra bag USD 180 from the United States, overweight USD 180.',
    verdict: { label: 'First bag free on most fares, extra bags cost', sub: 'Baggage fees' },
    route: 'PER BAG, IN USD',
    headline: 'Air New Zealand baggage fees 2026: what extra bags cost.',
    intro: 'Most Air New Zealand fares include checked baggage, up to 23 kg per bag. Seat-only fares are carry-on only. Extra bags are cheaper prepaid online than at the airport.',
    h2: '💶 Air New Zealand extra bag fees',
    lead: 'Prepaid Extra Bags rates in US dollars, from Air New Zealand\'s Optional services and fees page, for flights operated by Air New Zealand when its baggage rules apply. You can pre-purchase up to three extra bags, online or through the Contact Centre (service fees apply), up to three hours before departure.',
    head: ['Flights', '1st extra bag (prepaid)', '2nd extra bag (prepaid)'],
    filters: [],
    rows: [
      ['checked', 'Domestic New Zealand', 'USD 30', 'USD 45'],
      ['checked', 'New Zealand to Australia and the Pacific islands (not Perth, Honolulu, Bali)', 'USD 50', 'USD 80'],
      ['checked', 'Long-haul flights', 'USD 80', 'USD 135']
    ],
    note: 'At the airport on departures from the United States, one extra bag is USD 180, two are USD 400 and three are USD 660; a bag over 23 kg and up to 32 kg, or oversize, is USD 180. For other departure countries the airport excess charges are in local currency on the Excess baggage page. Any bag over 32 kg must be repacked.',
    sections: [],
    tips: ['Prepay extra bags online: USD 80 for a long-haul first extra bag against USD 180 at the airport on US departures.', 'Keep each bag to 23 kg and 158 cm in total dimensions to avoid the overweight charge.', 'Check your ticket on mixed itineraries: a partner airline\'s baggage rules can apply instead.'],
    faq: [
      ['How much is an extra bag on Air New Zealand?', 'Prepaid, USD 80 for the first extra bag and USD 135 for the second on long-haul flights, USD 30 and 45 domestic in New Zealand.'],
      ['How much is an extra bag at the airport?', 'On departures from the United States, USD 180 for one extra bag, USD 400 for two and USD 660 for three. Other countries are charged in local currency.'],
      ['How heavy can a bag be?', 'Up to 23 kg and 158 cm in total dimensions. Over 23 kg and up to 32 kg is an overweight charge; over 32 kg is not accepted.']
    ],
    sources: [['https://www.airnewzealand.com/optional-fees', 'Air New Zealand &mdash; Optional services and fees']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'flydubai': {
    ttl: 'flydubai Baggage Fees 2026: Airport Excess Baggage Rates per Kilo',
    desc: 'flydubai baggage fees 2026: airport excess baggage from Dubai costs AED 50 to AED 90 per kilo depending on the destination zone. Full zone table.',
    verdict: { label: 'Excess baggage is charged per kilo by zone', sub: 'Baggage fees' },
    route: 'PER KILO, FROM DUBAI, IN AED',
    headline: 'flydubai baggage fees 2026: what extra weight costs per kilo.',
    intro: 'flydubai splits its destinations into 8 zones and charges excess baggage per kilo at the airport by the zone you fly to. Buying extra allowance in advance through Manage booking is the cheaper route.',
    h2: '💶 flydubai airport baggage rates',
    lead: 'Rate per kilo in UAE dirhams, travelling from Dubai (zone 1), by destination zone, from flydubai\'s Airport baggage rates page. From other airports different rates apply in local or another currency.',
    head: ['Destination zone', 'Rate per kilo from Dubai'],
    filters: [],
    rows: [
      ['checked', 'Zone 1: United Arab Emirates', 'Not listed'],
      ['checked', 'Zone 2: GCC (Bahrain, Doha, Kuwait, Muscat, Salalah)', 'AED 60'],
      ['checked', 'Zone 3: Saudi Arabia', 'AED 50'],
      ['checked', 'Zone 4: Middle East', 'AED 60'],
      ['checked', 'Zone 5: Africa', 'AED 50'],
      ['checked', 'Zone 6: Subcontinent', 'AED 50'],
      ['checked', 'Zone 7: Southeast Asia (Bangkok, Krabi)', 'AED 70'],
      ['checked', 'Zone 8: Europe and CIS', 'AED 60']
    ],
    note: 'Excess baggage to or from Asmara is AED 250 per kilo. Rates differ when you start from a different airport, may vary with exchange rates, and some airports take cash only for excess baggage. Airport fees and service charges may apply.',
    sections: [],
    tips: ['Add baggage before you fly: flydubai\'s airport rate is charged for every extra kilo.', 'Check the rate for your departure airport: the table above is for flights from Dubai.', 'Carry cash for excess baggage at airports that only accept cash.'],
    faq: [
      ['How much is excess baggage on flydubai?', 'From Dubai, AED 50 to AED 70 per kilo at the airport depending on destination zone, for example AED 60 to Europe and CIS and AED 70 to Southeast Asia.'],
      ['Is the rate the same from every airport?', 'No. The page rates apply when you travel from Dubai. From other airports different rates apply in local or another currency.']
    ],
    sources: [['https://www.flydubai.com/en/flying-with-us/baggage/airport-baggage-rates', 'flydubai &mdash; Airport baggage rates']],
    checked: '27 December 2026'
  },
  'indigo': {
    ttl: 'IndiGo Baggage Fees 2026: Prepaid and Airport Excess Baggage Prices',
    desc: 'IndiGo baggage fees 2026: prepaid excess baggage from INR 2,250 for 3 kg to INR 30,000 for 40 kg, and INR 800 per kilo at the airport in India.',
    verdict: { label: 'Prepaid slabs or per kilo at the airport', sub: 'Baggage fees' },
    route: 'IN INR, FROM THE FEES AND CHARGES PAGE',
    headline: 'IndiGo baggage fees 2026: what excess baggage costs.',
    intro: 'IndiGo sells prepaid excess baggage in fixed slabs, and charges per kilo at the airport. Lite fares include no checked bag and can add a 15 kg bag.',
    h2: '💶 IndiGo excess baggage rates',
    lead: 'Excess baggage rates in Indian rupees from IndiGo\'s Fees and Charges page.',
    head: ['Prepaid slab', 'Price (INR)'],
    filters: [],
    rows: [
      ['checked', '3 kg', '2,250'], ['checked', '5 kg', '3,750'], ['checked', '10 kg', '7,500'], ['checked', '15 kg', '11,250'],
      ['checked', '20 kg', '15,000'], ['checked', '25 kg', '18,750'], ['checked', '30 kg', '22,500'], ['checked', '40 kg', '30,000']
    ],
    note: 'At the airport excess baggage is INR 800 per kilo (USD 15, EUR 15, GBP 13, AED 60, SGD 22). Additional checked pieces: from INR 1,000 per piece pre-booked on domestic sectors, up to 2 pieces. Lite fare: a 15 kg checked bag is INR 2,000 pre-booked or at the airport.',
    sections: [],
    tips: ['Prepaid is INR 750 per kilo in a slab against INR 800 per kilo at the airport, and covers a fixed weight.', 'On a Lite fare add the 15 kg bag when you book: INR 2,000 either way.', 'Weigh your bag at home: the airport charges every extra kilo.'],
    faq: [
      ['How much is excess baggage on IndiGo?', 'INR 800 per kilo at the airport, or prepaid from INR 2,250 for 3 kg up to INR 30,000 for 40 kg.'],
      ['How much is a checked bag on an IndiGo Lite fare?', 'INR 2,000 for 15 kg, the same pre-booked or at the airport.']
    ],
    sources: [['https://www.goindigo.in/information/fees-and-charges.html', 'IndiGo &mdash; Fees and Charges']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'kuwait-airways': {
    ttl: 'Kuwait Airways Baggage Fees 2026: Extra Piece, Overweight and Oversize Charges',
    desc: 'Kuwait Airways baggage fees 2026: extra pieces from KWD 25 (Kuwait to GCC) up to KWD 95, overweight or oversize pieces KWD 10 to 38, both KWD 20 to 76.',
    verdict: { label: 'Extra bags are charged per piece by region', sub: 'Baggage fees' },
    route: 'PER PIECE, IN KWD',
    headline: 'Kuwait Airways baggage fees 2026: what extra bags cost.',
    intro: 'Kuwait Airways charges extra baggage per additional piece, per passenger, by the regions you fly between. Over-sized or over-weight pieces are charged separately.',
    h2: '💶 Kuwait Airways excess baggage rates',
    lead: 'Rates in Kuwaiti dinars from Kuwait Airways\' Excess baggage rates page. Rates apply between the regions in both directions; this table shows flights from or to Kuwait.',
    head: ['Kuwait to or from', 'Additional piece', 'Over-size or over-weight piece', 'Over-size and over-weight piece'],
    filters: [],
    rows: [
      ['checked', 'GCC', 'KWD 25', 'KWD 10', 'KWD 20'],
      ['checked', 'Middle East', 'KWD 30', 'KWD 12', 'KWD 24'],
      ['checked', 'Indian Sub-Continent', 'KWD 40', 'KWD 16', 'KWD 32'],
      ['checked', 'Europe', 'KWD 45', 'KWD 18', 'KWD 36'],
      ['checked', 'Far East', 'KWD 55', 'KWD 22', 'KWD 44'],
      ['checked', 'USA (New York)', 'KWD 65', 'KWD 26', 'KWD 52']
    ],
    note: 'Between other regions the page lists other rates, for example Europe to USA is KWD 95 for an additional piece, KWD 38 for over-size or over-weight and KWD 76 for both. Over-size and over-weight charges apply irrespective of your free allowance. Charges are paid at the check-in desk in local currency. Excess baggage is not permitted for infants.',
    sections: [],
    tips: ['Check the region pair for your route in the official table: the price changes a lot between regions.', 'Keep each piece within the weight and size limits: an over-size and over-weight piece costs double.', 'Your ticket shows your exact allowance: baggage allowances may vary by region.'],
    faq: [
      ['How much is an extra bag on Kuwait Airways?', 'From Kuwait, KWD 25 to the GCC, KWD 45 to Europe and KWD 65 to the USA per additional piece.'],
      ['How much is an overweight bag on Kuwait Airways?', 'An over-size or over-weight piece from Kuwait is KWD 10 to GCC, KWD 18 to Europe and KWD 26 to the USA. A piece that is both costs twice as much.']
    ],
    sources: [['https://kuwaitairways.com/en/is/excess-baggage-rates', 'Kuwait Airways &mdash; Excess baggage rates']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
  'egyptair': {
    ttl: 'EgyptAir Baggage Fees 2026: Extra Bag, Overweight and Oversize Prices',
    desc: 'EgyptAir baggage fees 2026: extra 23 kg bag USD 30 domestic, USD 90 to 100 Cairo to Kuwait, USD 200 to the US and Canada, plus overweight and oversize supplements.',
    verdict: { label: 'Extra bags are charged per bag by route', sub: 'Baggage fees' },
    route: 'PER EXTRA 23 KG BAG, IN USD',
    headline: 'EgyptAir baggage fees 2026: what extra bags cost.',
    intro: 'An extra 23 kg bag on EgyptAir costs USD 30 on domestic flights and up to USD 200 between Cairo and the US or Canada. An overweight or oversized piece adds a supplement.',
    h2: '💶 EgyptAir extra baggage examples',
    lead: 'Examples in US dollars for each additional 23 kg bag, as listed by the camli.com guide for EgyptAir. They apply to flights marketed and operated by EgyptAir.',
    head: ['Route', 'Extra bag at the airport', 'Extra bag via website or call center', 'Overweight or oversized supplement', 'Both supplement'],
    filters: [],
    rows: [
      ['checked', 'Cairo and a domestic destination', 'USD 30', 'USD 30', 'USD 15', 'USD 30'],
      ['checked', 'Cairo and US or Canada', 'USD 200', 'USD 200', 'USD 100', 'USD 200'],
      ['checked', 'Cairo and Kuwait', 'USD 100', 'USD 90', 'USD 50', 'USD 100']
    ],
    note: 'A bag over 23 kg and up to 32 kg is overweight, and over 158 cm and up to 203 cm is oversized. A bag that is both pays the "both" supplement, added to the extra-piece price. The table is a set of examples, not the full EgyptAir tariff.',
    sections: [],
    tips: ['Keep each bag to 23 kg and 158 cm: the supplement is USD 15 to 100 per piece.', 'On Kuwait routes booking by website or call center is USD 10 cheaper than the airport.', 'Check the full EgyptAir table for your route on egyptair.com before you travel.'],
    faq: [
      ['How much is an extra bag on EgyptAir?', 'The examples run from USD 30 on domestic flights to USD 100 between Cairo and Kuwait and USD 200 between Cairo and the US or Canada.'],
      ['How much is an overweight bag on EgyptAir?', 'The supplement in the examples is USD 15 domestic, USD 50 Cairo and Kuwait and USD 100 Cairo and the US or Canada, per piece.']
    ],
    unofficial: 'EgyptAir\'s own fee table could not be read by our reader, so these figures come from the camli.com guide for EgyptAir (a third-party guide, policy checked November 2026 on its page). We recommend you always check the fees on egyptair.com yourself.',
    sources: [['https://camli.com/airlines/egyptair/baggage-policy', 'camli.com &mdash; EgyptAir (unofficial guide)']],
    checked: '27 December 2026'
  },
  'copa-airlines': {
    ttl: 'Copa Airlines Baggage Fees 2026: Overweight and Oversize Charges',
    desc: 'Copa Airlines baggage fees 2026: international overweight USD 100 (24-32 kg) or USD 200 (33-45 kg), domestic USD 30 or 60, oversized bags USD 150.',
    verdict: { label: 'Economy Basic has no bag, overweight is charged', sub: 'Baggage fees' },
    route: 'PER BAG, IN USD',
    headline: 'Copa Airlines baggage fees 2026: what heavy and oversized bags cost.',
    intro: 'Copa Economy Basic includes no checked bag, Classic includes one 23 kg bag and Full includes two. Heavy and oversized bags pay a fixed charge per bag.',
    h2: '💶 Copa Airlines excess baggage charges',
    lead: 'Additional charge per bag in US dollars, as listed by the camli.com guide for Copa Airlines.',
    head: ['Bag', 'Additional charge per bag'],
    filters: [],
    rows: [
      ['checked', 'International overweight, 24 to 32 kg', 'USD 100'],
      ['checked', 'International overweight, 33 to 45 kg', 'USD 200'],
      ['checked', 'Domestic overweight, 24 to 32 kg', 'USD 30'],
      ['checked', 'Domestic overweight, 33 to 45 kg', 'USD 60'],
      ['checked', 'Oversized, 159 to 294 cm in total', 'USD 150']
    ],
    note: 'A bag that is both overweight and oversized can pay both charges. Copa does not accept a piece over 45 kg or over 294 cm. The price of a first or second bag depends on your route, fare and status and is shown in Copa\'s baggage calculator. You can prepay standard bags (up to 23 kg and 158 cm) in Web Check-In between 24 and 3 hours before departure.',
    sections: [],
    tips: ['Weigh your bag: an international bag over 23 kg adds USD 100.', 'Use the Copa baggage calculator for the price of your first and second bag.', 'Prepay in Web Check-In between 24 and 3 hours before departure for Copa-operated flights.'],
    faq: [
      ['How much is an overweight bag on Copa?', 'Internationally USD 100 for 24 to 32 kg and USD 200 for 33 to 45 kg. Domestically USD 30 and USD 60.'],
      ['How much is an oversized bag on Copa?', 'USD 150 for a bag of 159 to 294 cm in total dimensions.']
    ],
    unofficial: 'copa.com\'s own fee tables could not be read by our reader, so these figures come from the camli.com guide for Copa Airlines (a third-party guide, policy checked November 2026 on its page). It does not quote a first or second bag price, and neither do we. We recommend you always check the fees on copa.com yourself.',
    sources: [['https://camli.com/airlines/copa-airlines/baggage-policy', 'camli.com &mdash; Copa Airlines (unofficial guide)']],
    checked: '27 December 2026'
  }
});

Object.assign(module.exports, {
 "korean-air": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Korean Air Baggage Fees 2026: Extra Bag, Overweight and Oversize Charges",
  "desc": "Korean Air baggage fees 2026: second bag KRW 70,000 to 130,000 by region, third bag KRW 100,000 to 200,000, overweight KRW 50,000 to 200,000 per bag.",
  "verdict": {
   "label": "Free bag counts by cabin, extra bags by region",
   "sub": "Baggage fees"
  },
  "route": "PER BAG, KRW OR THE SAME NUMBER IN USD",
  "headline": "Korean Air baggage fees 2026: what extra and heavy bags cost.",
  "intro": "Korean Air gives 1 free 23 kg bag in most economy fares outside the Americas, and charges extra bags and heavy bags per bag by region. Fees are in Korean won from Korea and in the same number of US dollars from the US.",
  "h2": "💶 Korean Air extra baggage fees",
  "lead": "Fees per bag in Korean won (the same number in USD or CAD when departing from the US or Canada), as listed by the baggage-allowance.info guide for Korean Air.",
  "head": [
   "Route region",
   "Extra bag",
   "Overweight 24 to 32 kg (economy)",
   "Overweight 32 to 45 kg",
   "Oversize 159 to 203 cm"
  ],
  "rows": [
   [
    "checked",
    "Americas (not Brazil)",
    "3rd bag onwards 200,000 (Economy Saver from the 2nd)",
    "100,000",
    "200,000",
    "200,000"
   ],
   [
    "checked",
    "Europe, Middle East, Africa, Oceania",
    "2nd bag 130,000; 3rd onwards 200,000",
    "100,000",
    "200,000",
    "200,000"
   ],
   [
    "checked",
    "Korea to Japan, China, Hong Kong, Taiwan, Macau, Mongolia",
    "2nd bag 70,000; 3rd onwards 100,000",
    "50,000",
    "100,000",
    "100,000"
   ],
   [
    "checked",
    "Within Asia (including Guam and Palau)",
    "2nd bag 100,000; 3rd onwards 150,000",
    "75,000",
    "150,000",
    "150,000"
   ]
  ],
  "note": "Brazil is charged separately at 175,000 per bag. Oversize 204 to 292 cm is 200,000 to 400,000 and only for approved special baggage such as sports equipment. Each bag may weigh at most 32 kg for ordinary bags and measure 158 cm in total.",
  "tips": [
   "Check the free bag count for your cabin and route first: in Prestige 2 bags of 32 kg are free.",
   "Keep bags to 23 kg in economy: 24 to 32 kg adds KRW 50,000 to 100,000 per bag.",
   "Korean Air shows the exact fee when you add baggage online or in the calculator on koreanair.com."
  ],
  "faq": [
   [
    "How much is a second bag on Korean Air?",
    "Within Asia KRW 100,000 (or the same number in USD), to Japan or China KRW 70,000, and to Europe, the Middle East, Africa or Oceania KRW 130,000."
   ],
   [
    "How much is an overweight bag on Korean Air?",
    "A bag of 24 to 32 kg in economy is KRW 50,000 to 100,000 depending on the region; 32 to 45 kg is KRW 100,000 to 200,000."
   ]
  ],
  "unofficial": "koreanair.com's excess baggage page did not give our reader a table, so these figures come from the baggage-allowance.info guide for Korean Air (a third-party guide, last updated 29 October 2026 on its page). We recommend you always check the fee on koreanair.com yourself.",
  "sources": [
   [
    "https://www.baggage-allowance.info/airlines/korean-air/baggage-allowance",
    "baggage-allowance.info &mdash; Korean Air (unofficial guide)"
   ]
  ]
 },
 "thai-airways": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Thai Airways Baggage Fees 2026: Prepaid Extra Piece Prices from Bangkok",
  "desc": "Thai Airways baggage fees 2026: prepaid extra piece from Bangkok THB 630 domestic, THB 2,780 to Zone 1 up to THB 9,730 to Zone 7; third piece THB 1,260 to 16,680.",
  "verdict": {
   "label": "Extra pieces are paid by zone, prepaid is cheaper",
   "sub": "Baggage fees"
  },
  "route": "PER EXTRA PIECE, FROM BANGKOK, IN THB",
  "headline": "Thai Airways baggage fees 2026: what extra pieces cost.",
  "intro": "Thai Airways counts checked baggage in pieces. Extra pieces are charged per piece by zone, and buying them in advance is cheaper than at the airport.",
  "h2": "💶 Thai Airways prepaid extra piece prices from Bangkok",
  "lead": "Prepaid price per extra piece in Thai baht, flying from Bangkok, as listed by the baggage-allowance.info guide for Thai Airways. Travel from 2 March 2026 until further notice.",
  "head": [
   "From Bangkok to",
   "1st and 2nd extra piece",
   "3rd extra piece"
  ],
  "rows": [
   [
    "checked",
    "Thailand domestic",
    "THB 630",
    "THB 1,260"
   ],
   [
    "checked",
    "Zone 1 (Cambodia, Laos, Malaysia, Myanmar, Singapore, Vietnam, Bangladesh, Kunming)",
    "THB 2,780",
    "THB 5,560"
   ],
   [
    "checked",
    "Zone 2 (China, Hong Kong, Taiwan, India, Indonesia, Nepal, Philippines, Sri Lanka, Maldives)",
    "THB 3,335",
    "THB 6,670"
   ],
   [
    "checked",
    "Zone 3 (Perth, Japan, South Korea, Pakistan, UAE, Kuwait)",
    "THB 4,170",
    "THB 8,340"
   ],
   [
    "checked",
    "Zone 4 (eastern Australia, Israel, Turkey, Moscow, other Asia)",
    "THB 5,560",
    "THB 11,120"
   ],
   [
    "checked",
    "Zone 5 (Western Europe, New Zealand, UK)",
    "THB 6,950",
    "THB 13,900"
   ],
   [
    "checked",
    "Zone 6 (North and South America)",
    "THB 7,645",
    "THB 15,290"
   ]
  ],
  "note": "Prepay online, by call centre or at a Thai ticket office no later than 24 hours before departure. Elsewhere than Thailand, rates are in US dollars: for example from Zone 1 to Bangkok USD 80 prepaid and USD 95 at the airport. An extra piece may weigh up to 23 kg in economy and must stay within 158 cm. Fees are not refundable.",
  "tips": [
   "Prepay at least 24 hours before departure: airport rates are higher than prepaid.",
   "Check how many free pieces your fare includes: Saver has 1 piece and Standard 1 piece, Flexi 2 pieces on international flights.",
   "Keep each piece to 23 kg and 158 cm."
  ],
  "faq": [
   [
    "How much is an extra piece on Thai Airways from Bangkok?",
    "Prepaid, THB 630 domestic and THB 2,780 to Zone 1 up to THB 9,730 to Zone 7. A third piece costs double."
   ],
   [
    "When can I prepay Thai Airways extra baggage?",
    "Up to 24 hours before departure, online, by call centre or at a Thai ticket office."
   ]
  ],
  "unofficial": "thaiairways.com's rate tables did not load in our reader, so these figures come from the baggage-allowance.info guide for Thai Airways (a third-party guide, last updated 29 October 2026 on its page). We recommend you always check the rates on thaiairways.com yourself.",
  "sources": [
   [
    "https://www.baggage-allowance.info/airlines/thai-airways/baggage-allowance",
    "baggage-allowance.info &mdash; Thai Airways (unofficial guide)"
   ]
  ]
 },
 "cathay-pacific": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Cathay Pacific Baggage Fees 2026: Extra, Overweight and Oversized Piece Prices",
  "desc": "Cathay Pacific baggage fees 2026: extra piece from Hong Kong USD 100 to Zone 1, USD 130 to Zone 2/3, USD 150 to Zone 4 and USD 200 to Zone 5/6; oversized USD 200.",
  "verdict": {
   "label": "Extra pieces cost USD 100 to 260 by zone",
   "sub": "Baggage fees"
  },
  "route": "PER PIECE, FROM HONG KONG, IN USD",
  "headline": "Cathay Pacific baggage fees 2026: what extra and heavy bags cost.",
  "intro": "Cathay Pacific counts checked baggage in pieces on all routes. An extra piece costs from USD 100 from Hong Kong, and heavy or oversized pieces are charged on top.",
  "h2": "💶 Cathay Pacific extra baggage prices from Hong Kong",
  "lead": "Per piece in US dollars, flying from Hong Kong, as listed by the baggage-allowance.info guide for Cathay Pacific. Cathay collects the equivalent in local currency plus tax.",
  "head": [
   "Hong Kong to",
   "Extra piece",
   "Overweight piece (23 to 32 kg)"
  ],
  "rows": [
   [
    "checked",
    "Zone 1 (Mainland China, Taiwan, Japan, South Korea, Southeast Asia)",
    "USD 100",
    "USD 60"
   ],
   [
    "checked",
    "Zone 2 or 3 (South Asia, Middle East)",
    "USD 130",
    "USD 100"
   ],
   [
    "checked",
    "Zone 4 (Australia, New Zealand, Europe, South Africa)",
    "USD 150",
    "USD 130"
   ],
   [
    "checked",
    "Zone 5 or 6 (North and South America)",
    "USD 200",
    "USD 150"
   ]
  ],
  "note": "An oversized piece (158 to 203 cm) is USD 200, on top of the extra piece charge if it is also over your piece count. A piece over 32 kg or 203 cm needs prior approval and costs about four times the extra baggage charge. Hong Kong to and from New Zealand: NZD 300 or HKD 1,720 per extra piece. Booking online at least 24 hours ahead on selected routes can be up to 10% cheaper.",
  "tips": [
   "Check the piece count for your fare first: Light has 1 piece, Essential and Flex 2.",
   "Keep each economy piece to 23 kg: 23 to 32 kg adds USD 60 to 150.",
   "Pre-purchase online at least 24 hours before departure on selected routes for up to 10% off."
  ],
  "faq": [
   [
    "How much is an extra bag on Cathay Pacific?",
    "From Hong Kong USD 100 to Zone 1, USD 130 to Zone 2 or 3, USD 150 to Zone 4 and USD 200 to Zone 5 or 6."
   ],
   [
    "How much is an oversized bag on Cathay Pacific?",
    "USD 200 per piece for 158 to 203 cm in total dimension."
   ]
  ],
  "unofficial": "cathaypacific.com's fee tables could not be read by our reader, so these figures come from the baggage-allowance.info guide for Cathay Pacific (a third-party guide, last updated 29 October 2026 on its page). Fees depend on where you start your journey. We recommend you always check the fee on cathaypacific.com yourself.",
  "sources": [
   [
    "https://www.baggage-allowance.info/airlines/cathay-pacific/baggage-allowance",
    "baggage-allowance.info &mdash; Cathay Pacific (unofficial guide)"
   ]
  ]
 },
 "air-china": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Air China Baggage Fees 2026: Excess, Overweight and Oversize Charges",
  "desc": "Air China baggage fees 2026: overweight 23 to 28 kg USD 40 to 60, 28 to 32 kg USD 100 to 150, extra pieces USD 160 to 460 depending on the route.",
  "verdict": {
   "label": "Excess bags are charged per piece by route",
   "sub": "Baggage fees"
  },
  "route": "PER PIECE, IN USD",
  "headline": "Air China baggage fees 2026: what excess baggage costs.",
  "intro": "On international routes Air China charges overweight, oversized and extra pieces by route chart, per segment. On domestic flights in China excess baggage is 1.5 percent of the economy fare per kilo.",
  "h2": "💶 Air China international excess baggage charges",
  "lead": "Per piece in US dollars, as listed by the baggage-allowance.info guide reproducing Air China's chart. Charges apply to each segment of the journey.",
  "head": [
   "Route and item",
   "USD"
  ],
  "rows": [
   [
    "checked",
    "Europe, Middle East, Africa, Asia, Southwest Pacific: overweight 23 to 28 kg",
    "USD 40"
   ],
   [
    "checked",
    "Europe, Middle East, Africa, Asia, Southwest Pacific: overweight 28 to 32 kg",
    "USD 100"
   ],
   [
    "checked",
    "Europe, Middle East, Africa, Asia, Southwest Pacific: first excess piece",
    "USD 160"
   ],
   [
    "checked",
    "Europe, Middle East, Africa, Asia, Southwest Pacific: third excess piece and more",
    "USD 230"
   ],
   [
    "checked",
    "Americas (not USA or Canada) to Europe, Africa, Middle East, Asia: overweight 23 to 28 kg",
    "USD 60"
   ],
   [
    "checked",
    "Americas (not USA or Canada) to Europe, Africa, Middle East, Asia: overweight 28 to 32 kg",
    "USD 150"
   ],
   [
    "checked",
    "Americas (not USA or Canada) to Europe, Africa, Middle East, Asia: first excess piece",
    "USD 220"
   ],
   [
    "checked",
    "Americas (not USA or Canada) to Europe, Africa, Middle East, Asia: second excess piece",
    "USD 310"
   ],
   [
    "checked",
    "Americas (not USA or Canada) to Europe, Africa, Middle East, Asia: third excess piece and more",
    "USD 460"
   ]
  ],
  "note": "Weight limits: economy 23 kg and first or business 32 kg per piece, up to 158 cm. Oversized (158 to 203 cm) is USD 150 on the Americas chart. Other charts exist for Canada and the USA. Domestic China: 1.5 percent of the full economy fare for each excess kilo.",
  "tips": [
   "Check which route chart your journey uses: the same bag costs very different amounts.",
   "Excess charges apply to each segment of the journey.",
   "Weigh your bag at home: 23 kg is the economy limit."
  ],
  "faq": [
   [
    "How much is overweight baggage on Air China?",
    "On Europe and Asia routes USD 40 for 23 to 28 kg and USD 100 for 28 to 32 kg."
   ],
   [
    "How much is excess baggage on Air China domestic flights?",
    "1.5 percent of the full economy fare for each excess kilo."
   ]
  ],
  "unofficial": "airchina.com's own charts were not read, so these figures come from the baggage-allowance.info guide for Air China (a third-party guide, which reproduces the airline's chart). The second excess piece for the Europe and Asia chart was not shown clearly and is left out. We recommend you always check the charges on airchina.com yourself.",
  "sources": [
   [
    "https://www.baggage-allowance.info/airlines/air-china/baggage-allowance",
    "baggage-allowance.info &mdash; Air China (unofficial guide)"
   ]
  ]
 }
});

Object.assign(module.exports, {
 "ana": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "ANA Baggage Fees 2026: Extra Piece, Overweight and Oversize Charges",
  "desc": "ANA baggage fees 2026: extra piece USD 200 between areas and USD 100 within an area, overweight 23 to 32 kg USD 60, 32 to 45 kg USD 200, oversize USD 200.",
  "verdict": {
   "label": "Extra and heavy bags are charged per piece",
   "sub": "Baggage fees"
  },
  "route": "PER PIECE, PAID AT THE AIRPORT",
  "headline": "ANA baggage fees 2026: what extra and heavy bags cost.",
  "intro": "ANA charges excess baggage per piece at the airport check-in counter. The price depends on where you pay and whether you fly between areas or within one area.",
  "h2": "💶 ANA excess baggage charges",
  "lead": "Per piece, as listed by the baggage-allowance.info guide for ANA. The currency depends on where you pay: USD in the US, CAD in Canada, JPY in Japan, EUR in Germany, France, Belgium, Austria, Italy and Russia.",
  "head": [
   "Item",
   "USD",
   "JPY",
   "EUR"
  ],
  "rows": [
   [
    "checked",
    "Extra piece between areas (for example the US to Japan)",
    "USD 200",
    "JPY 20,000",
    "EUR 150"
   ],
   [
    "checked",
    "Extra piece within one area",
    "USD 100",
    "JPY 10,000",
    "EUR 75"
   ],
   [
    "checked",
    "Overweight 23 to 32 kg",
    "USD 60",
    "JPY 6,000",
    "EUR 45"
   ],
   [
    "checked",
    "Overweight 32 to 45 kg",
    "USD 200",
    "JPY 20,000",
    "EUR 150"
   ],
   [
    "checked",
    "Oversize 158 to 292 cm",
    "USD 200",
    "JPY 20,000",
    "EUR 150"
   ]
  ],
  "note": "Fees add up when more than one limit is exceeded. Within Japan on an international ticket an extra piece is JPY 5,000 and overweight 23 to 32 kg is JPY 1,000. On Japan domestic flights 23 to 32 kg is JPY 1,100 on all routes and a piece over your allowed number is JPY 5,500. Bags over 292 cm or 45 kg cannot be checked.",
  "tips": [
   "Keep bags to 23 kg: 23 to 32 kg adds USD 60 or JPY 6,000 per piece.",
   "Use the check-in counter, not the self-service drop, if you must pay excess.",
   "Excess baggage can be paid with miles on international flights."
  ],
  "faq": [
   [
    "How much is an extra bag on ANA?",
    "USD 200 between areas such as the US and Japan, USD 100 within one area, per piece."
   ],
   [
    "How much is an overweight bag on ANA?",
    "USD 60 for 23 to 32 kg and USD 200 for 32 to 45 kg per piece."
   ]
  ],
  "unofficial": "ana.co.jp's excess baggage page was not found by our reader, so these figures come from the baggage-allowance.info guide for ANA (a third-party guide, last updated 29 October 2026 on its page). We recommend you always check the fee on ana.co.jp yourself.",
  "sources": [
   [
    "https://www.baggage-allowance.info/airlines/all-nippon-airlines/baggage-allowance",
    "baggage-allowance.info &mdash; ANA (unofficial guide)"
   ]
  ]
 },
 "malaysia-airlines": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Malaysia Airlines Baggage Fees 2026: Extra Baggage Price per Kilo and per Piece",
  "desc": "Malaysia Airlines baggage fees 2026: extra baggage from Malaysia USD 15 to 36 per kilo by zone, USD 280 per piece to the Americas and Africa, overweight USD 83.",
  "verdict": {
   "label": "Extra baggage is charged per kilo by zone",
   "sub": "Baggage fees"
  },
  "route": "PER KILO FROM MALAYSIA, IN USD",
  "headline": "Malaysia Airlines baggage fees 2026: what extra baggage costs.",
  "intro": "On most routes Malaysia Airlines gives a total weight allowance and charges extra weight per kilo by distance zone. To and from the Americas and Africa it charges per piece. Buying online up to 24 hours before departure gives 20% off.",
  "h2": "💶 Malaysia Airlines extra baggage prices from Malaysia",
  "lead": "Price per kilo in US dollars flying from Malaysia (Zone 1), as listed by the baggage-allowance.info guide for Malaysia Airlines.",
  "head": [
   "From Malaysia to",
   "Price per kg"
  ],
  "rows": [
   [
    "checked",
    "Zone 1: Malaysia",
    "USD 15"
   ],
   [
    "checked",
    "Zone 2: Singapore, Thailand, Indonesia, China, Hong Kong, Taiwan, Philippines, Vietnam, Cambodia, Myanmar, Saudi Arabia",
    "USD 19"
   ],
   [
    "checked",
    "Zone 3: India, Japan, South Korea, Bangladesh, Nepal, Sri Lanka, Maldives, Qatar",
    "USD 18"
   ],
   [
    "checked",
    "Zone 4: Australia and New Zealand",
    "USD 30"
   ],
   [
    "checked",
    "Zone 5: United Kingdom and Europe",
    "USD 36"
   ],
   [
    "checked",
    "North America, South America and Africa, per piece",
    "USD 280"
   ]
  ],
  "note": "To and from North America, South America and Africa an overweight economy bag up to 32 kg is USD 83. Online in Manage My Booking or through the call centre up to 24 hours before departure the extra baggage fee is 20% off; at check-in the normal rate applies. Unused purchased weight is lost and not refundable. A bag of 158 to 204 cm is oversized and may cost a surcharge.",
  "tips": [
   "Buy extra weight online up to 24 hours before departure for 20% off.",
   "Check your free allowance: Economy Value 20 kg, Basic 25 kg, Flex 35 kg on weight routes.",
   "Rates between other zones are higher, for example Zone 2 to Zone 2 is USD 38 per kilo."
  ],
  "faq": [
   [
    "How much is extra baggage on Malaysia Airlines from Malaysia?",
    "USD 15 per kilo within Malaysia, USD 19 to Zone 2, USD 36 to the UK and Europe."
   ],
   [
    "Is there a discount for buying early?",
    "Yes, 20% off the extra baggage fee when bought online or by call centre up to 24 hours before departure."
   ]
  ],
  "unofficial": "malaysiaairlines.com blocked our reader with a security page, so these figures come from the baggage-allowance.info guide for Malaysia Airlines (a third-party guide, last updated 29 October 2026 on its page). We recommend you always check the fee on malaysiaairlines.com yourself.",
  "sources": [
   [
    "https://www.baggage-allowance.info/airlines/malaysia-airlines/baggage-allowance",
    "baggage-allowance.info &mdash; Malaysia Airlines (unofficial guide)"
   ]
  ]
 },
 "kenya-airways": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Kenya Airways Baggage Fees 2026: Extra Piece and Overweight Charges",
  "desc": "Kenya Airways baggage fees: extra piece USD 50 domestic and East Africa up to USD 300 for a third piece Africa to America or Europe, overweight USD 4 to 15 per kilo.",
  "verdict": {
   "label": "Extra pieces cost USD 50 to 300 by route",
   "sub": "Baggage fees"
  },
  "route": "PER PIECE, IN USD",
  "headline": "Kenya Airways baggage fees: what extra bags cost.",
  "intro": "Kenya Airways charges extra pieces by route zone, and overweight bags per kilo. Charges are in US dollars, except on flights sold from Europe.",
  "h2": "💶 Kenya Airways excess baggage charges",
  "lead": "Per piece in US dollars, as listed by the baggage-allowance.info guide for Kenya Airways. That guide shows no update date for this table, so treat the amounts as a guide.",
  "head": [
   "Route",
   "1st extra piece",
   "2nd extra piece",
   "3rd and more"
  ],
  "rows": [
   [
    "checked",
    "Domestic and East Africa",
    "USD 50",
    "USD 50",
    "USD 75"
   ],
   [
    "checked",
    "Intra-Africa 1 or 5th freedom sector",
    "USD 75",
    "USD 75",
    "USD 100"
   ],
   [
    "checked",
    "Intra-Africa 2",
    "USD 150",
    "USD 150",
    "USD 175"
   ],
   [
    "checked",
    "Africa 1 to Middle East or Asia",
    "USD 175",
    "USD 175",
    "USD 175"
   ],
   [
    "checked",
    "Africa 2 to Middle East or Asia",
    "USD 200",
    "USD 200",
    "USD 250"
   ],
   [
    "checked",
    "Africa to America or Europe",
    "USD 200",
    "USD 200",
    "USD 300"
   ]
  ],
  "note": "A bag over 23 kg and up to 32 kg is charged per excess kilo: USD 4 domestic, USD 6 intra-Africa, USD 8 Africa to Middle East or Asia, USD 15 Africa to America or Europe. Bags over 32 kg and up to 50 kg are USD 150 to 350 depending on the route. Sports equipment counts in the free allowance up to 300 cm.",
  "tips": [
   "Keep each bag to 23 kg: the per-kilo charge is highest to Europe and America.",
   "Check which route zone your journey falls into before you pay.",
   "Flights sold from Europe are charged in euro or pound."
  ],
  "faq": [
   [
    "How much is an extra bag on Kenya Airways?",
    "USD 50 domestic and in East Africa, and USD 200 for the first extra piece from Africa to America or Europe."
   ],
   [
    "How much is overweight on Kenya Airways?",
    "USD 4 to 15 per excess kilo for a bag over 23 kg and up to 32 kg, depending on the route."
   ]
  ],
  "unofficial": "kenya-airways.com's own fee page was not read, so these figures come from the baggage-allowance.info guide for Kenya Airways (a third-party guide; the page has no date on this table). We recommend you always check the fee on kenya-airways.com yourself.",
  "sources": [
   [
    "https://www.baggage-allowance.info/airlines/kenya-airways/baggage-allowance",
    "baggage-allowance.info &mdash; Kenya Airways (unofficial guide)"
   ]
  ]
 }
});

Object.assign(module.exports, {
 "pegasus": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Pegasus Airlines Baggage Fees 2026: Extra Baggage Prices at the Airport",
  "desc": "Pegasus baggage fees 2026: extra baggage at the airport from EUR 15 for 12 kg and EUR 30 for 20 kg to Germany, EUR 8 to 14 per kilo beyond 20 kg, cabin bag EUR 25.",
  "verdict": {
   "label": "Extra kilos are paid by destination, online is cheaper",
   "sub": "Baggage fees"
  },
  "route": "AT THE AIRPORT, INTERNATIONAL FLIGHTS",
  "headline": "Pegasus baggage fees 2026: what extra baggage costs.",
  "intro": "Pegasus sells extra baggage in weight blocks and per kilo, and prices depend on the destination and when you buy. The website and app are the cheapest, airport prices are higher.",
  "h2": "💶 Pegasus extra baggage prices at the airport",
  "lead": "Airport purchase 0 to 12 hours before departure on international flights, as listed by the baggagepolicies.com guide for Pegasus.",
  "head": [
   "Destination",
   "12 kg added",
   "20 kg added",
   "Per kg beyond 20 kg"
  ],
  "rows": [
   [
    "checked",
    "Germany",
    "€15",
    "€30",
    "€8"
   ],
   [
    "checked",
    "United Kingdom",
    "€20",
    "€35",
    "€9"
   ],
   [
    "checked",
    "France",
    "€20",
    "€35",
    "€9"
   ],
   [
    "checked",
    "UAE, Qatar, Bahrain",
    "$25",
    "$50",
    "$14"
   ],
   [
    "checked",
    "Bulgaria, Romania",
    "€16",
    "€26",
    "€6"
   ],
   [
    "checked",
    "Greece, Hungary",
    "€20",
    "€30",
    "€11"
   ],
   [
    "checked",
    "Morocco",
    "€20",
    "€35",
    "€13"
   ]
  ],
  "note": "A cabin bag added on a Light fare at the airport is €25 on most international routes (€20 to Belgium, Czech Republic, the Netherlands and Croatia). Connecting international flights: €35 for 12 kg, €55 for 20 kg and €13 per kilo beyond. Domestic flights bought on the web or app 3 hours or more before departure: TRY 260 per kilo above 15 kg. The maximum weight per bag is 32 kg.",
  "tips": [
   "Buy extra baggage on flypgs.com or in the app: Pegasus says that is the lowest price.",
   "On a Light fare no checked bag is included: add one when you book.",
   "Weigh your bag at home: beyond 20 kg you pay per kilo."
  ],
  "faq": [
   [
    "How much is extra baggage on Pegasus at the airport?",
    "For example to Germany €15 for 12 kg and €30 for 20 kg, to the UK €20 and €35, and to the UAE, Qatar or Bahrain $25 and $50."
   ],
   [
    "What does a cabin bag cost on a Pegasus Light ticket at the airport?",
    "€25 on most international routes, according to the guide."
   ]
  ],
  "unofficial": "flypgs.com's price table did not render text in our reader, so these figures come from the baggagepolicies.com guide for Pegasus (a third-party guide with a 2026 date). We recommend you always check the price on flypgs.com yourself.",
  "sources": [
   [
    "https://baggagepolicies.com/pegasus-airlines-baggage-policy/",
    "baggagepolicies.com &mdash; Pegasus Airlines (unofficial guide)"
   ]
  ]
 },
 "air-europa": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Air Europa Baggage Fees 2026: Extra Bag and Overweight Prices by Route",
  "desc": "Air Europa baggage fees 2026: first extra bag EUR 30 domestic Spain, EUR 40 Europe and EUR 120 South America in advance, EUR 60 to 140 at the airport.",
  "verdict": {
   "label": "Extra bags are paid, booking ahead is cheaper",
   "sub": "Baggage fees"
  },
  "route": "PER BAG, ADVANCE OR AIRPORT, IN EUR",
  "headline": "Air Europa baggage fees 2026: what extra and heavy bags cost.",
  "intro": "Air Europa Economy Lite has no checked bag. Extra bags cost less when bought in advance than at the airport, and overweight bags are a flat fee by route.",
  "h2": "💶 Air Europa extra baggage prices",
  "lead": "Per bag in euros, advance purchase against airport, as listed by the baggagepolicies.com guide for Air Europa.",
  "head": [
   "Route",
   "1st extra bag (advance / airport)",
   "2nd bag (advance / airport)",
   "Overweight 23 to 32 kg"
  ],
  "rows": [
   [
    "checked",
    "Domestic Spain (not Canary Islands)",
    "€30 / €60",
    "€40 / €60",
    "€60"
   ],
   [
    "checked",
    "Europe and Canary Islands",
    "€40 / €65",
    "€50 / €65",
    "€60"
   ],
   [
    "checked",
    "South America",
    "€120 / €140",
    "€140 / €160",
    "€100"
   ]
  ],
  "note": "The overweight service can only be bought by phone or at the airport, not online. Bags over 158 cm are oversized and priced differently. Air Europa Suma Silver, Gold and Platinum members and SkyTeam Elite and Elite Plus members skip the fee for their first extra bag. Check live prices in My Trips.",
  "tips": [
   "Add the bag online in advance: €120 against €140 at the airport to South America.",
   "Redistribute weight between bags: overweight is €60 to €100 per bag.",
   "Check whether your Suma or SkyTeam status covers a first extra bag."
  ],
  "faq": [
   [
    "How much is an extra bag on Air Europa?",
    "In advance €30 domestic in Spain, €40 in Europe and the Canary Islands and €120 to South America. At the airport €60, €65 and €140."
   ],
   [
    "How much is an overweight bag on Air Europa?",
    "€60 on Spanish and European routes and €100 on South American routes for 23 to 32 kg."
   ]
  ],
  "unofficial": "aireuropa.com's price page did not render text in our reader, so these figures come from the baggagepolicies.com guide for Air Europa (a third-party guide with a 2026 date), which tells you to confirm the live price in My Trips. We recommend you always check the price on aireuropa.com yourself.",
  "sources": [
   [
    "https://baggagepolicies.com/air-europa-baggage-policy/",
    "baggagepolicies.com &mdash; Air Europa (unofficial guide)"
   ]
  ]
 },
 "royal-air-maroc": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Royal Air Maroc Baggage Fees 2026: Extra Piece, Overweight and Oversize Prices",
  "desc": "Royal Air Maroc baggage fees 2026: prepaid first piece EUR 66 Europe and Maghreb, first extra piece EUR 100 at the airport, overweight EUR 77, oversize EUR 70.",
  "verdict": {
   "label": "Extra pieces are paid by zone, prepaying is cheaper",
   "sub": "Baggage fees"
  },
  "route": "PER PIECE, BY ZONE",
  "headline": "Royal Air Maroc baggage fees 2026: what extra bags cost.",
  "intro": "Royal Air Maroc charges extra pieces by zone, cumulatively. Paying online at least 24 hours before departure is cheaper than at the counter.",
  "h2": "💶 Royal Air Maroc excess baggage prices",
  "lead": "Per piece, in the currency shown, as listed by the baggagepolicies.com guide for Royal Air Maroc.",
  "head": [
   "Charge",
   "Domestic",
   "Europe and Maghreb",
   "Africa and Middle East"
  ],
  "rows": [
   [
    "checked",
    "Prepaid 1st piece (24 h before)",
    "560 MAD",
    "€66 / 560 MAD",
    "€155 / 1520 MAD"
   ],
   [
    "checked",
    "1st additional piece",
    "705 MAD",
    "€100 / 890 MAD",
    "€100 to €210"
   ],
   [
    "checked",
    "2nd additional piece",
    "1265 MAD",
    "€200 / 1905 MAD",
    "€320"
   ],
   [
    "checked",
    "3rd additional piece and more",
    "1905 MAD",
    "€200 / 1905 MAD",
    "€450"
   ],
   [
    "checked",
    "Overweight 23 to 32 kg",
    "705 MAD",
    "€77 / 705 MAD",
    "€135"
   ],
   [
    "checked",
    "Oversize 158 to 203 cm",
    "640 MAD",
    "€70 / 640 MAD",
    "€120"
   ]
  ],
  "note": "Routes between Turkey and Africa, to or from North America, Laayoune or Dakhla (via Las Palmas) and Saudi Arabia have their own rate tables, for example Morocco to Jeddah €140 for the 1st extra piece, €230 for the 2nd and €350 for the 3rd. Brazil is USD 135 for most items and USD 210 for a 3rd piece and more.",
  "tips": [
   "Prepay your first extra piece online 24 hours before departure: €66 against €100 at the counter on Europe routes.",
   "Keep bags to 23 kg: 23 to 32 kg adds €77 on Europe routes.",
   "Check your route in the special tables for Saudi Arabia and North America."
  ],
  "faq": [
   [
    "How much is an extra bag on Royal Air Maroc?",
    "On Europe and Maghreb routes €100 for the first extra piece at the airport and €200 for the second. Prepaid first piece €66."
   ],
   [
    "How much is an overweight bag on Royal Air Maroc?",
    "€77 on Europe and Maghreb routes, 705 MAD domestic and €135 on Africa and Middle East routes."
   ]
  ],
  "unofficial": "royalairmaroc.com's fee table was not read in this run, so these figures come from the baggagepolicies.com guide for Royal Air Maroc (a third-party guide with a 2026 date). We recommend you always check the price on royalairmaroc.com yourself.",
  "sources": [
   [
    "https://baggagepolicies.com/royal-air-maroc-baggage-policy/",
    "baggagepolicies.com &mdash; Royal Air Maroc (unofficial guide)"
   ]
  ]
 },
 "aegean": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Aegean Airlines Baggage Fees 2026: Extra and Overweight Baggage Prices",
  "desc": "Aegean baggage fees 2026: overweight baggage EUR 13 to 42 online, EUR 25 to 70 at the airport and EUR 40 to 60 at the gate, extra baggage priced by fare and destination.",
  "verdict": {
   "label": "Online is cheapest, the gate is expensive",
   "sub": "Baggage fees"
  },
  "route": "OVERWEIGHT 23 TO 32 KG, IN EUR",
  "headline": "Aegean Airlines baggage fees 2026: what extra and heavy bags cost.",
  "intro": "Aegean sets extra baggage fees by fare family, destination and date, and shows the exact price in its baggage calculator. Overweight baggage (23 to 32 kg) is cheapest bought online.",
  "h2": "💶 Aegean overweight baggage fees",
  "lead": "Price ranges for an overweight bag of 23 to 32 kg, as listed by the baggagepolicies.com guide for Aegean. Aegean's own page confirms online before check-in, up to 2 hours before departure, is the cheapest option.",
  "head": [
   "When you pay",
   "Overweight bag"
  ],
  "rows": [
   [
    "checked",
    "Online pre-purchase",
    "€13 to €42"
   ],
   [
    "checked",
    "At the airport",
    "€25 to €70"
   ],
   [
    "checked",
    "At the gate",
    "€40 to €60"
   ]
  ],
  "note": "Extra baggage is any bag above the free allowance of your fare (the first piece on Light or Flex, the second on ComfortFlex, the third in Business). Pre-purchased baggage on a Family fare has a 50% discount compared with Light. A call-centre purchase after ticketing adds an €8 service fee per passenger. Bags over 32 kg travel as cargo; bags up to 32 kg over 158 cm are special baggage. The exact cost is in the Aegean baggage calculator.",
  "tips": [
   "Add baggage online up to 2 hours before departure: it is the cheapest option.",
   "Use the Aegean baggage calculator for your exact price.",
   "Avoid buying by phone after ticketing: it adds €8 per passenger."
  ],
  "faq": [
   [
    "How much is an overweight bag on Aegean?",
    "About €13 to €42 online and €25 to €70 at the airport, depending on route and booking, according to the guide."
   ],
   [
    "When is extra baggage cheapest on Aegean?",
    "Online before check-in and up to 2 hours before departure, according to Aegean."
   ]
  ],
  "unofficial": "Aegean's own pages say the fee depends on fare, destination and date and send you to a calculator, with no price table. The ranges come from the baggagepolicies.com guide for Aegean (a third-party guide with a 2026 date), and the rules in the note come from aegeanair.com. We recommend you always check the price in the Aegean baggage calculator yourself.",
  "sources": [
   [
    "https://en.aegeanair.com/travel-info/travelling-with-aegean/baggage/add-baggage/",
    "Aegean &mdash; Extra baggage and overweight baggage"
   ],
   [
    "https://baggagepolicies.com/aegean-airlines-baggage-policy/",
    "baggagepolicies.com &mdash; Aegean (unofficial guide)"
   ]
  ]
 },
 "gulf-air": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Gulf Air Baggage Fees 2026: Extra Baggage Price Online and at the Airport",
  "desc": "Gulf Air baggage fees 2026: extra 23 kg bag USD 135 online, USD 145 at a sales office and USD 170 at the airport.",
  "verdict": {
   "label": "Extra bags are cheapest online",
   "sub": "Baggage fees"
  },
  "route": "PER EXTRA 23 KG BAG, IN USD",
  "headline": "Gulf Air baggage fees 2026: what an extra bag costs.",
  "intro": "Gulf Air Economy Light includes 1 bag of 23 kg, and Smart and Flex include 2. An extra bag is cheaper online than at the airport.",
  "h2": "💶 Gulf Air extra baggage prices",
  "lead": "Price per additional 23 kg bag in US dollars, as listed by the baggagepolicies.com guide for Gulf Air.",
  "head": [
   "Where you buy",
   "Per additional 23 kg bag"
  ],
  "rows": [
   [
    "checked",
    "Online",
    "USD 135"
   ],
   [
    "checked",
    "Gulf Air sales office",
    "USD 145"
   ],
   [
    "checked",
    "At the airport",
    "USD 170"
   ]
  ],
  "note": "The guide says online rates are not available at the airport counter. No single bag may exceed 32 kg. The guide does not say which routes these prices cover, so check the price for your route on gulfair.com.",
  "tips": [
   "Add the bag online: USD 35 cheaper per bag than at the airport.",
   "Check your fare: Smart and Flex include 2 bags of 23 kg.",
   "Keep each bag within 32 kg."
  ],
  "faq": [
   [
    "How much is an extra bag on Gulf Air?",
    "USD 135 online, USD 145 at a sales office and USD 170 at the airport per additional 23 kg bag, according to the guide."
   ]
  ],
  "unofficial": "gulfair.com's own rate page was not read in this run, so these figures come from the baggagepolicies.com guide for Gulf Air (a third-party guide dated July 2026 on its page), which does not name the routes. We recommend you always check the price on gulfair.com yourself.",
  "sources": [
   [
    "https://baggagepolicies.com/gulf-air-baggage-policy/",
    "baggagepolicies.com &mdash; Gulf Air (unofficial guide)"
   ]
  ]
 }
});

Object.assign(module.exports, {
 "arkia": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Arkia Baggage Fees 2026: Checked Suitcase, Cabin Trolley and Excess Weight",
  "desc": "Arkia baggage fees 2026: 20 kg checked suitcase $50 in advance and $90 at non-EU airports, cabin trolley $25 in advance, excess weight $10 per kilo.",
  "verdict": {
   "label": "Checked bags are paid, advance is cheaper",
   "sub": "Baggage fees"
  },
  "route": "PER DIRECTION, INTERNATIONAL FLIGHTS",
  "headline": "Arkia baggage fees 2026: what bags cost.",
  "intro": "Arkia does not include a checked bag in most international fares. A personal item is free, and trolley and suitcase are bought in advance or at the airport.",
  "h2": "💶 Arkia baggage prices",
  "lead": "Per direction, international flights, as listed by the baggagepolicies.com guide for Arkia.",
  "head": [
   "Item",
   "In advance (website or call center)",
   "Airport, non-EU",
   "Airport, EU"
  ],
  "rows": [
   [
    "checked",
    "Cabin trolley (8 kg)",
    "$25",
    "$30",
    "€25"
   ],
   [
    "checked",
    "Checked suitcase (20 kg)",
    "$50",
    "$90",
    "€85"
   ],
   [
    "checked",
    "Excess weight, per kilo",
    "Not listed",
    "$10",
    "€10"
   ]
  ],
  "note": "A trolley over 8 kg pays an excess weight fee, and over 12 kg Arkia sends it to the hold for an extra $30 on top of the excess charge. Flights to the USA and the Far East have their own prices. The personal item (20 x 30 x 40 cm) is free.",
  "tips": [
   "Buy the trolley and suitcase in advance: $50 against $90 for a suitcase at non-EU airports.",
   "Keep the trolley to 8 kg to avoid the gate fee.",
   "Check the price for USA and Far East flights, which differ."
  ],
  "faq": [
   [
    "How much is a checked bag on Arkia?",
    "$50 per direction for a 20 kg suitcase bought in advance on international flights, $90 at non-EU airports and €85 at EU airports."
   ],
   [
    "How much is excess weight on Arkia?",
    "$10 per kilo at non-EU airports and Israel, €10 per kilo in EU countries."
   ]
  ],
  "unofficial": "arkia.com's own fee page was not read in this run, so these figures come from the baggagepolicies.com guide for Arkia (a third-party guide with a 2026 date). We recommend you always check the price on arkia.com yourself.",
  "sources": [
   [
    "https://baggagepolicies.com/arkia-baggage-policy/",
    "baggagepolicies.com &mdash; Arkia (unofficial guide)"
   ]
  ]
 },
 "air-arabia": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Air Arabia Baggage Fees 2026: Pre-booked Checked Baggage Prices",
  "desc": "Air Arabia baggage fees 2026: checked baggage is paid, from AED 15 from the UAE for 20 or 30 kg, from EUR 25 from Morocco and EGP 70 from Egypt.",
  "verdict": {
   "label": "No free checked bag, pre-book to save",
   "sub": "Baggage fees"
  },
  "route": "PER PASSENGER, ONE WAY",
  "headline": "Air Arabia baggage fees 2026: what checked baggage costs.",
  "intro": "Air Arabia does not include a free checked bag on every fare. You pay by weight slab when you book, which Air Arabia says saves up to 90% against airport prices.",
  "h2": "💶 Air Arabia pre-booked baggage prices",
  "lead": "From prices per passenger one way, by country of departure, as listed by the baggage-allowance.info guide for Air Arabia. Air Arabia's own page says you can pre-book 20, 30 or 40 kg.",
  "head": [
   "Flying from",
   "Weight",
   "Price from"
  ],
  "rows": [
   [
    "checked",
    "UAE",
    "20 or 30 kg in 1 piece",
    "AED 15"
   ],
   [
    "checked",
    "UAE",
    "30 or 40 kg in 2 pieces",
    "AED 20"
   ],
   [
    "checked",
    "Morocco",
    "15 kg",
    "€25"
   ],
   [
    "checked",
    "Morocco",
    "20 kg",
    "€30"
   ],
   [
    "checked",
    "Morocco",
    "30 kg",
    "€54"
   ],
   [
    "checked",
    "Morocco",
    "40 kg",
    "€79"
   ],
   [
    "checked",
    "Egypt",
    "20 kg in 1 piece",
    "EGP 70"
   ],
   [
    "checked",
    "Egypt",
    "30 kg in 1 piece",
    "EGP 100"
   ],
   [
    "checked",
    "Egypt",
    "30 or 40 kg in up to 2 pieces",
    "EGP 120"
   ]
  ],
  "note": "These are \"from\" prices and vary by route and date. Each bag may weigh at most 32 kg. At the airport only a 20 kg allowance can be bought and extra weight is charged at excess baggage rates. Cabin baggage up to 10 kg (55 x 40 x 20 cm) is free.",
  "tips": [
   "Pre-book online, by call centre, at a sales office or through travel partners.",
   "Choose the weight you need: prices rise from 20 kg to 40 kg.",
   "Hand baggage above 10 kg must be checked and excess fees apply."
  ],
  "faq": [
   [
    "How much is checked baggage on Air Arabia?",
    "From AED 15 from the UAE, from €25 for 15 kg from Morocco and from EGP 70 for 20 kg from Egypt, per passenger one way."
   ],
   [
    "Is pre-booking cheaper on Air Arabia?",
    "Yes, Air Arabia says pre-booking saves up to 90% of the charges at the airport."
   ]
  ],
  "unofficial": "airarabia.com's Add Baggage page shows the weight options (20, 30 or 40 kg) and no price table, so the prices come from the baggage-allowance.info guide for Air Arabia (a third-party guide with no update date on this section). We recommend you always check the price in your booking on airarabia.com yourself.",
  "sources": [
   [
    "https://www.airarabia.com/add-baggage",
    "Air Arabia &mdash; Add baggage"
   ],
   [
    "https://www.baggage-allowance.info/airlines/air-arabia/baggage-allowance",
    "baggage-allowance.info &mdash; Air Arabia (unofficial guide)"
   ]
  ]
 }
});

Object.assign(module.exports, {
 "brussels-airlines": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Brussels Airlines Baggage Fees 2026: How Extra Baggage Is Priced",
  "desc": "Brussels Airlines baggage fees 2026: no checked bag on Economy Basic and Light, extra bags cheapest on the website or Service Centre, higher at the airport, up to 2 hours before departure.",
  "verdict": {
   "label": "Buy extra baggage online, the airport costs more",
   "sub": "Baggage fees"
  },
  "route": "CHECKED BAGGAGE, PRICE SHOWN AT BOOKING",
  "headline": "Brussels Airlines baggage fees 2026: how extra baggage is priced.",
  "intro": "Brussels Airlines does not publish an extra baggage price table on its checked baggage page. The price depends on your route and fare and is shown when you add the bag. What it does publish is where it is cheapest.",
  "h2": "💶 Brussels Airlines extra baggage: where to buy",
  "lead": "From Brussels Airlines' Checked baggage page, read on 27 December 2026.",
  "head": [
   "Where you buy",
   "Price"
  ],
  "rows": [
   [
    "checked",
    "brusselsairlines.com or the Service Centre",
    "Cheapest price, shown when you add the bag"
   ],
   [
    "checked",
    "At the airport",
    "Higher fees than online"
   ],
   [
    "checked",
    "Economy Basic and Light fares",
    "No checked bag included"
   ],
   [
    "checked",
    "Economy Comfort, Comfort Green and Flex",
    "1 bag, 23 kg included"
   ],
   [
    "checked",
    "Business Comfort and Comfort Green",
    "1 bag, 32 kg included"
   ],
   [
    "checked",
    "Business Flex",
    "2 bags, 32 kg each included"
   ]
  ],
  "note": "Extra baggage can be bought up to 2 hours before departure and must be added before check-in. Bags that exceed weight, size or both can also be bought online, at the Service Center or at the airport. Each bag is at most 158 cm in total. To take more than 5 extra pieces you must register them with the Service Centre before departure.",
  "tips": [
   "Add the bag on brusselsairlines.com or through the Service Centre before check-in.",
   "Choose Economy Comfort or Flex if you know you need a checked bag.",
   "Register more than 5 extra pieces with the Service Centre."
  ],
  "faq": [
   [
    "How much is an extra bag on Brussels Airlines?",
    "The price is not in a public table: it is shown when you add the bag and depends on route and fare."
   ],
   [
    "Is it cheaper online?",
    "Yes. Brussels Airlines says you get the cheapest price on its website or through its Service Centre and that airport fees are higher."
   ]
  ],
  "sources": [
   [
    "https://www.brusselsairlines.com/us/en/extra-services/baggage/checked-baggage",
    "Brussels Airlines &mdash; Checked baggage"
   ]
  ]
 },
 "lot-polish": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "LOT Polish Airlines Baggage Fees 2026: Extra Baggage Price and Allowance",
  "desc": "LOT baggage fees 2026: Economy Saver has no checked bag, Standard and Flex include 1 x 23 kg, and the price of extra baggage is shown at booking or in Manage my booking.",
  "verdict": {
   "label": "Saver has no bag, extra bag price shown at booking",
   "sub": "Baggage fees"
  },
  "route": "CHECKED BAGGAGE, PRICE SHOWN AT BOOKING",
  "headline": "LOT baggage fees 2026: how extra baggage is priced.",
  "intro": "LOT does not publish an extra baggage price table. Its help centre says the price for additional baggage is visible at the time of booking, or in Manage my booking for a ticket you already hold.",
  "h2": "💶 LOT checked baggage and extra baggage",
  "lead": "From LOT's Help Center, read on 27 December 2026.",
  "head": [
   "Fare and route",
   "Included checked baggage"
  ],
  "rows": [
   [
    "checked",
    "Economy Saver, domestic and short-haul Europe and Middle East",
    "No checked bag, price shown at booking"
   ],
   [
    "checked",
    "Economy Standard or Flex, domestic and short-haul",
    "1 x 23 kg"
   ],
   [
    "checked",
    "Business, short-haul Europe and Middle East",
    "2 x 32 kg"
   ],
   [
    "checked",
    "Economy Saver, Europe to the USA and Canada",
    "No checked bag, price shown at booking"
   ],
   [
    "checked",
    "Economy Standard or Flex, Europe to the USA and Canada",
    "1 x 23 kg"
   ],
   [
    "checked",
    "Premium Economy, mid-haul (UAE, Saudi Arabia, Uzbekistan, Kazakhstan)",
    "2 x 23 kg"
   ],
   [
    "checked",
    "Business, Europe to the USA and Canada",
    "3 x 32 kg"
   ]
  ],
  "note": "Allowance depends on travel class and route, so check yours. The price of an extra bag is shown at the time of booking, or in Manage my booking if you already have a ticket. Special equipment such as sports gear has its own page.",
  "tips": [
   "Choose Economy Standard or Flex instead of Saver if you need a checked bag.",
   "Check the price in Manage my booking after you buy.",
   "Check the allowance for your route: long-haul tables differ by origin."
  ],
  "faq": [
   [
    "How much is an extra bag on LOT?",
    "LOT shows the price at booking, or in Manage my booking after you buy. It does not publish a price table."
   ],
   [
    "Does LOT Economy Saver include a checked bag?",
    "No. Economy Saver includes no checked bag on domestic and short-haul flights or to the USA and Canada."
   ]
  ],
  "sources": [
   [
    "https://www.lot.com/gb/en/help-center/baggage/what-is-the-cost-of-the-additional-baggage",
    "LOT &mdash; How much does it cost to have extra baggage?"
   ],
   [
    "https://www.lot.com/gb/en/help-center/baggage/baggage-allowance-according-to-travel-class",
    "LOT &mdash; What is the checked baggage allowance?"
   ]
  ]
 },
 "ethiopian-airlines": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Ethiopian Airlines Baggage Fees 2026: Excess Baggage Charges",
  "desc": "Ethiopian Airlines baggage fees: domestic ETB 50 per kg, Doha QAR 75 per kg, Kuwait, Muscat and Bahrain USD 18 per kg, extra piece USD 150 to 395 on piece routes.",
  "verdict": {
   "label": "Excess is per kilo or per piece by route",
   "sub": "Baggage fees"
  },
  "route": "BY ROUTE",
  "headline": "Ethiopian Airlines baggage fees: what excess baggage costs.",
  "intro": "Ethiopian charges per kilo on some routes and per piece on piece-system routes. These figures come from a third-party guide, and the airline's own optional service charges page did not show the tables to our reader.",
  "h2": "💶 Ethiopian Airlines excess baggage charges",
  "lead": "As listed by the baggage-allowance.info guide for Ethiopian Airlines.",
  "head": [
   "Route",
   "Charge"
  ],
  "rows": [
   [
    "checked",
    "Domestic routes",
    "ETB 50 per kg"
   ],
   [
    "checked",
    "From or to Doha",
    "QAR 75 per kg"
   ],
   [
    "checked",
    "From or to Kuwait, Muscat or Bahrain",
    "USD 18 per kg"
   ],
   [
    "checked",
    "Piece-system routes, 1 additional piece up to 23 kg",
    "USD 150 to USD 395 per piece"
   ],
   [
    "checked",
    "Piece-system routes, bag over 23 kg and under 32 kg",
    "USD 50 to USD 100"
   ]
  ],
  "note": "The guide does not date these figures. Ethiopian's Optional Service Charges page lists \"Baggage allowance and excess baggage fees (per piece each way)\" but its tables were not shown in our reader.",
  "tips": [
   "Check your route in the Optional Service Charges page on ethiopianairlines.com.",
   "Keep bags to 23 kg on piece routes: 23 to 32 kg adds USD 50 to 100.",
   "Weigh bags at home on per-kilo routes."
  ],
  "faq": [
   [
    "How much is excess baggage on Ethiopian domestic flights?",
    "ETB 50 per kg, according to the guide."
   ],
   [
    "How much is an extra piece on Ethiopian?",
    "USD 150 to USD 395 per piece up to 23 kg on piece-system routes, depending on the route, according to the guide."
   ]
  ],
  "unofficial": "ethiopianairlines.com's Optional Service Charges page loaded but its baggage tables were not shown to our reader, so these figures come from the baggage-allowance.info guide for Ethiopian Airlines (a third-party guide, undated on this section). We recommend you always check the charges on ethiopianairlines.com yourself.",
  "sources": [
   [
    "https://www.ethiopianairlines.com/KW/information/essential-information/optional-service-charges",
    "Ethiopian Airlines &mdash; Optional Service Charges"
   ],
   [
    "https://www.baggage-allowance.info/airlines/ethiopian-airlines/baggage-allowance",
    "baggage-allowance.info &mdash; Ethiopian Airlines (unofficial guide)"
   ]
  ]
 },
 "saudia": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Saudia Baggage Fees 2026: Oversized Sports Equipment and Buying Extra Baggage",
  "desc": "Saudia baggage fees: oversized sports equipment USD 100 for 158 to 205 cm and USD 167 for 205 to 300 cm, extra baggage up to 30% cheaper online than at the airport.",
  "verdict": {
   "label": "Extra bags cheaper online, oversize fees listed",
   "sub": "Baggage fees"
  },
  "route": "OVERSIZED SPORTS EQUIPMENT",
  "headline": "Saudia baggage fees 2026: what oversized and extra baggage costs.",
  "intro": "The Saudia figures we could read are for oversized sports equipment. The price of an extra bag depends on route and is shown when you buy, and buying in advance on the website or app can save up to 30%.",
  "h2": "💶 Saudia oversized sports equipment charges",
  "lead": "Extra charge when sports equipment is bigger than 158 cm (length + width + height), as listed by the baggage-allowance.info guide for Saudia.",
  "head": [
   "Size",
   "International",
   "To or from Canada",
   "Domestic"
  ],
  "rows": [
   [
    "checked",
    "158 to 205 cm",
    "USD 100",
    "CAD 100",
    "SAR 100"
   ],
   [
    "checked",
    "205 to 300 cm",
    "USD 167 (USD 100 plus USD 67)",
    "CAD 189 (CAD 100 plus CAD 89)",
    "SAR 200 (SAR 100 plus SAR 100)"
   ]
  ],
  "note": "Items over 300 cm, or heavier than 32 kg, must travel as cargo. Extra bags bought online or in the app can save up to 30% against the airport rate, are sold for certain destinations and sectors only, and are issued as a voucher valid for one year that cannot be refunded. You cannot buy extra baggage online on infant tickets.",
  "tips": [
   "Buy extra baggage in advance on the Saudia website or app: savings of up to 30%.",
   "Measure sports equipment: over 158 cm adds a charge.",
   "Use the airport counter only where pre-purchase is not offered on your route."
  ],
  "faq": [
   [
    "How much is oversized sports equipment on Saudia?",
    "USD 100 for 158 to 205 cm and USD 167 for 205 to 300 cm on international flights."
   ],
   [
    "Is extra baggage cheaper online on Saudia?",
    "Yes, by up to 30%, for certain destinations and sectors, according to the guide."
   ]
  ],
  "unofficial": "saudia.com's own baggage fee pages were not read in this run, so these figures come from the baggage-allowance.info guide for Saudia (a third-party guide, last updated 29 October 2026 on its page). It does not give a standard extra bag price. We recommend you always check the price on saudia.com yourself.",
  "sources": [
   [
    "https://www.baggage-allowance.info/airlines/saudia-airlines/baggage-allowance",
    "baggage-allowance.info &mdash; Saudia (unofficial guide)"
   ]
  ]
 }
});

Object.assign(module.exports, {
 "avianca": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Avianca Baggage Fees 2026: Checked Bag Prices Bought in Advance",
  "desc": "Avianca baggage fees 2026: international checked bag from USD 80 for the first bag in advance, USD 110 to 140 for the second, USD 140 to 200 for the third, depending on route.",
  "verdict": {
   "label": "Pre-purchase online, the airport costs more",
   "sub": "Baggage fees"
  },
  "route": "PER BAG, ADVANCE PURCHASE, ECONOMY",
  "headline": "Avianca baggage fees 2026: what checked bags cost.",
  "intro": "Avianca Basic and Light fares include no checked bag. The price depends on route and is lower when bought online more than 48 hours before departure.",
  "h2": "💶 Avianca checked bag prices, international routes",
  "lead": "From prices in US dollars for Economy on Basic or Light fares, bought more than 48 hours before departure, as listed by the baggagepolicies.com guide for Avianca.",
  "head": [
   "Route",
   "1st bag",
   "2nd bag",
   "3rd bag"
  ],
  "rows": [
   [
    "checked",
    "South America, Central America, Caribbean",
    "From USD 80",
    "From USD 110",
    "From USD 140"
   ],
   [
    "checked",
    "To or from North America",
    "From USD 80",
    "From USD 115",
    "From USD 200"
   ],
   [
    "checked",
    "To or from Mexico",
    "From USD 85",
    "From USD 115",
    "From USD 140"
   ],
   [
    "checked",
    "To or from Brazil",
    "From USD 85",
    "From USD 115",
    "From USD 200"
   ],
   [
    "checked",
    "To Europe",
    "From USD 95",
    "From USD 140",
    "From USD 170"
   ]
  ],
  "note": "The guide gives the same route as EUR or GBP 95, 140 and 170 when flying from Europe. Domestic: within Colombia from COP 79,900 for the first bag online and from COP 140,000 at the airport; within Ecuador or Guatemala from USD 25. Overweight international bags are from USD 80 to 85 and oversized bags (158 to 230 cm) from USD 80 to 125. Bags over 230 cm are not accepted. The guide says airport prices are considerably higher.",
  "tips": [
   "Add the bag online more than 48 hours before departure.",
   "Classic and Flex include 1 x 23 kg, Business 2 x 32 kg.",
   "Weigh your bag: overweight is from USD 80."
  ],
  "faq": [
   [
    "How much is a checked bag on Avianca?",
    "From USD 80 for the first international bag bought in advance on most routes, and from USD 95 to Europe."
   ],
   [
    "Is it cheaper to buy online?",
    "Yes, the guide gives USD 80 and 115 online against about USD 150 and 180 at the airport for New York to Bogotá."
   ]
  ],
  "unofficial": "avianca.com's additional service fees page did not render text in our reader, so these figures come from the baggagepolicies.com guide for Avianca (a third-party guide with a 2026 date). They are \"from\" prices. We recommend you always check the price in your booking on avianca.com yourself.",
  "sources": [
   [
    "https://baggagepolicies.com/avianca-airlines-baggage-policy/",
    "baggagepolicies.com &mdash; Avianca (unofficial guide)"
   ]
  ]
 },
 "asiana": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Asiana Airlines Baggage Fees 2026: Extra, Overweight and Oversize Charges",
  "desc": "Asiana baggage fees 2026: extra piece USD 200 on US routes, USD 60 to 140 on other international routes, overweight USD 100 to 400 on US routes, domestic KRW 2,000 per kilo.",
  "verdict": {
   "label": "Extra bags charged per piece by route",
   "sub": "Baggage fees"
  },
  "route": "PER PIECE, USD OR THE SAME NUMBER IN KRW",
  "headline": "Asiana Airlines baggage fees 2026: what extra and heavy bags cost.",
  "intro": "Asiana charges for an extra piece, for weight and for size separately, and fees add up when a bag breaks more than one limit.",
  "h2": "💶 Asiana Airlines excess baggage fees",
  "lead": "Per piece in US dollars (the same number in Korean won), as listed by the baggagepolicies.com guide for Asiana.",
  "head": [
   "Route and violation",
   "Fee (USD / KRW)"
  ],
  "rows": [
   [
    "checked",
    "US routes: extra piece up to 23 kg",
    "USD 200 / KRW 200,000"
   ],
   [
    "checked",
    "US routes: overweight 24 to 32 kg",
    "USD 100 / KRW 100,000"
   ],
   [
    "checked",
    "US routes: overweight 33 to 45 kg (advance notice)",
    "USD 400 / KRW 400,000"
   ],
   [
    "checked",
    "US routes: oversized 159 to 203 cm",
    "USD 200 / KRW 200,000"
   ],
   [
    "checked",
    "Short-haul from Korea (within 1.5 hours): 1st extra piece",
    "USD 60 / KRW 60,000"
   ],
   [
    "checked",
    "Korea to Japan, China, Hong Kong, Taiwan: 1st extra piece",
    "USD 80 / KRW 80,000"
   ],
   [
    "checked",
    "Other routes within Asia: 1st extra piece",
    "USD 110 / KRW 110,000"
   ],
   [
    "checked",
    "Asia to Europe, Middle East, Africa, Oceania: 1st extra piece",
    "USD 140 / KRW 140,000"
   ]
  ],
  "note": "Second and later extra pieces cost more: USD 90, 110, 160 and 210 on the four non-US route types above. On non-US routes overweight is USD 35 to 90 for 24 to 28 kg, USD 50 to 110 for 29 to 32 kg and USD 90 to 210 for 33 to 45 kg, depending on the route. Domestic flights in Korea: KRW 2,000 per kilogram. Brazil routes have reduced rates.",
  "tips": [
   "Check the route class for your trip: the same bag costs USD 60 to 200.",
   "Keep bags to 23 kg: 24 to 32 kg adds USD 35 to 110.",
   "Give advance notice for bags over 32 kg or 204 to 292 cm."
  ],
  "faq": [
   [
    "How much is an extra bag on Asiana?",
    "USD 200 on US routes and USD 60 to 140 for the first extra piece on other international routes."
   ],
   [
    "How much is overweight on Asiana?",
    "USD 100 for 24 to 32 kg on US routes, USD 35 to 110 on other international routes."
   ]
  ],
  "unofficial": "flyasiana.com's fee tables were not read in this run, so these figures come from the baggagepolicies.com guide for Asiana Airlines (a third-party guide with a 2026 date). We recommend you always check the fee on flyasiana.com yourself.",
  "sources": [
   [
    "https://baggagepolicies.com/asiana-airlines-baggage-policy/",
    "baggagepolicies.com &mdash; Asiana Airlines (unofficial guide)"
   ]
  ]
 },
 "ita-airways": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "ITA Airways Baggage Fees 2026: How Extra Baggage Is Priced",
  "desc": "ITA Airways baggage fees 2026: Economy Light has no free checked bag with a reduced price on the first bag, up to 2 additional items can be booked, and online is cheaper than at the airport.",
  "verdict": {
   "label": "Light has no bag, book extra baggage online",
   "sub": "Baggage fees"
  },
  "route": "ADDITIONAL BAGGAGE, PRICE SHOWN AT BOOKING",
  "headline": "ITA Airways baggage fees 2026: how extra baggage is priced.",
  "intro": "ITA Airways does not publish one price table for extra baggage. Prices depend on the route and when you buy, are shown in your booking and are charged in the currency of the country you depart from.",
  "h2": "💶 ITA Airways extra baggage: the rules",
  "lead": "From ITA Airways' Additional item of baggage terms and conditions, read on 27 December 2026.",
  "head": [
   "Situation",
   "Rule"
  ],
  "rows": [
   [
    "checked",
    "Economy Light fare",
    "No free checked bag; reduced price on the first bag (23 kg, 158 cm)"
   ],
   [
    "checked",
    "Flights to or from the USA, Canada, Mexico and Central America",
    "Reduced rate for a second bag (23 kg, 158 cm) on ITA Airways Economy fares"
   ],
   [
    "checked",
    "Booking online",
    "Up to 2 additional items, up to 1 hour before departure"
   ],
   [
    "checked",
    "At the airport",
    "Higher price than online"
   ],
   [
    "checked",
    "Infants under 2",
    "Extra baggage cannot be booked"
   ]
  ],
  "note": "Prices depend on the route and when you bought the service, and are per single route (outbound or return). The booking fee is charged in the currency of the country you depart from. Additional baggage is not refundable unless ITA Airways cannot carry it. It applies to flights operated by ITA Airways (and, on Economy Light continental flights, Lufthansa, SWISS, Austrian and Brussels Airlines).",
  "tips": [
   "Add the bag online: it is cheaper than at the airport.",
   "On long-haul to North America, check the reduced second-bag rate in your booking.",
   "Keep the receipt: ITA asks for it with the card at check-in."
  ],
  "faq": [
   [
    "How much is an extra bag on ITA Airways?",
    "The price depends on route and booking time and is shown in your booking. ITA publishes no single table."
   ],
   [
    "Is a checked bag included on ITA Economy Light?",
    "No. ITA offers a reduced price on the first bag instead."
   ]
  ],
  "sources": [
   [
    "https://www.ita-airways.com/gb/en/manage-my-bookings/extra-services/extra-baggage/extra-baggage-terms-and-conditions",
    "ITA Airways &mdash; Additional baggage terms and conditions"
   ]
  ]
 },
 "oman-air": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "Oman Air Baggage Fees 2026: How Excess Baggage Is Charged",
  "desc": "Oman Air baggage fees 2026: excess baggage is weight-based from 1 kg and varies by region, with extra weight sold online in 10 kg and 20 kg amounts and a higher price at the airport.",
  "verdict": {
   "label": "Excess is weight-based by region",
   "sub": "Baggage fees"
  },
  "route": "AIRPORT EXCESS BAGGAGE FEES",
  "headline": "Oman Air baggage fees 2026: how excess baggage is charged.",
  "intro": "Oman Air charges excess baggage by weight, and rates depend on the region you fly between. The rate tables are on its Extra Baggage Weight page behind tabs for standard, sport and large special baggage.",
  "h2": "💶 Oman Air excess baggage rules",
  "lead": "From Oman Air's Extra Baggage Weight page, read on 27 December 2026. The rate tables did not appear in our reader.",
  "head": [
   "Item",
   "Rule"
  ],
  "rows": [
   [
    "checked",
    "Standard baggage",
    "Airport excess baggage fee by region"
   ],
   [
    "checked",
    "Special or sport baggage",
    "Own rates"
   ],
   [
    "checked",
    "Large special baggage",
    "Own rates"
   ],
   [
    "checked",
    "Buying extra weight in advance online",
    "10 kg and 20 kg options within the standard baggage specification"
   ],
   [
    "checked",
    "Flights operated by other airlines",
    "Different baggage rules may apply"
   ]
  ],
  "note": "The rates and conditions apply to Oman Air operated flights only. Charges vary according to region. Check the Extra Baggage Weight page on omanair.com for your region pair.",
  "tips": [
   "Buy extra weight online in advance rather than at the airport.",
   "Check the page for your region pair before you fly.",
   "On a codeshare, the operating airline's rules may apply."
  ],
  "faq": [
   [
    "How much is excess baggage on Oman Air?",
    "It is weight-based and varies by region. The figures are on the Extra Baggage Weight page on omanair.com."
   ]
  ],
  "sources": [
   [
    "https://omanair.com/en/extra-bags-weight",
    "Oman Air &mdash; Extra baggage weight"
   ]
  ]
 },
 "south-african-airways": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "South African Airways Baggage Fees: Domestic Excess Baggage Charges",
  "desc": "South African Airways excess baggage: domestic ZAR 250 per piece in economy and ZAR 350 in business, international charges depend on origin and destination.",
  "verdict": {
   "label": "Extra pieces are charged per piece",
   "sub": "Baggage fees"
  },
  "route": "PER PIECE, DOMESTIC",
  "headline": "South African Airways baggage fees: what extra bags cost.",
  "intro": "The only SAA figures we could read are from a third-party guide quoting charges applicable from 2 November 2015, so they may be out of date. International charges depend on origin and destination.",
  "h2": "💶 SAA excess baggage charges",
  "lead": "Per piece in South African rand, as listed by the baggage-allowance.info guide for South African Airways, quoting charges from 2 November 2015.",
  "head": [
   "Cabin",
   "Domestic flights, per extra piece"
  ],
  "rows": [
   [
    "checked",
    "Economy",
    "ZAR 250"
   ],
   [
    "checked",
    "Business",
    "ZAR 350"
   ]
  ],
  "note": "For international flights the charges differ by origin and destination city and the guide gives none. Up to 3 bags can be carried beyond the free allowance, with exceptions.",
  "tips": [
   "Check the current charges on flysaa.com: this guide quotes 2015.",
   "International charges depend on the cities you fly between."
  ],
  "faq": [
   [
    "How much is an extra bag on SAA domestic flights?",
    "ZAR 250 per piece in economy and ZAR 350 in business, according to a guide quoting 2015 charges."
   ]
  ],
  "unofficial": "flysaa.com's own page was not read in this run, so these figures come from the baggage-allowance.info guide for South African Airways, which says the charges applied from 2 November 2015, so they may have changed. We recommend you always check the charges on flysaa.com yourself.",
  "sources": [
   [
    "https://www.baggage-allowance.info/airlines/south-african-airways/baggage-allowance",
    "baggage-allowance.info &mdash; South African Airways (unofficial guide)"
   ]
  ]
 }
});

Object.assign(module.exports, {
 "el-al": {
  "filters": [],
  "sections": [],
  "checked": "27 December 2026",
  "ttl": "El Al Baggage Fees 2026: How Extra Baggage Is Priced",
  "desc": "El Al baggage fees 2026: extra bags are added in Manage Your Booking up to three hours before the flight, the price depends on destination and date and is shown when you add it.",
  "verdict": {
   "label": "Extra bag price depends on route and date",
   "sub": "Baggage fees"
  },
  "route": "ADDITIONAL CHECKED BAGGAGE",
  "headline": "El Al baggage fees 2026: how extra baggage is priced.",
  "intro": "El Al does not publish one price table for extra checked bags. The allowance depends on travel class and destination, and you can add pieces in Manage Your Booking up to three hours before the flight.",
  "h2": "💶 El Al extra baggage: the rules",
  "lead": "From El Al's checked baggage allowance page, read on 27 December 2026.",
  "head": [
   "Topic",
   "Rule"
  ],
  "rows": [
   [
    "checked",
    "Your allowance",
    "Depends mainly on travel class and destination country, shown on your ticket and in Manage Your Booking"
   ],
   [
    "checked",
    "Adding extra pieces",
    "Online in Manage Your Booking, up to three hours before the flight"
   ],
   [
    "checked",
    "Oversized or overweight baggage",
    "Taken to a designated location after check-in; takes longer and may delay you reaching the gate"
   ],
   [
    "checked",
    "Sundor scheduled flights",
    "Same baggage policy as El Al"
   ]
  ],
  "note": "The price of an extra bag is shown when you add it and varies by destination and flight. Oversized and overweight baggage is any bag above the authorised dimensions or weight; the page gives no fee for it.",
  "tips": [
   "Add the bag in Manage Your Booking at least three hours before the flight.",
   "Pack within the permitted size and weight to avoid the oversized baggage queue.",
   "Check your ticket for the number and weight of included bags."
  ],
  "faq": [
   [
    "How much is an extra bag on El Al?",
    "The price is shown when you add the bag in Manage Your Booking and depends on destination and flight. El Al does not publish a single table."
   ],
   [
    "Until when can I add a bag on El Al?",
    "Up to three hours before the flight, through Manage Your Booking."
   ]
  ],
  "sources": [
   [
    "https://www.elal.com/eng/baggage/baggage-allowance",
    "El Al &mdash; How many checked bags can you bring?"
   ]
  ]
 }
});
