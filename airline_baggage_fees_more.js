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
