// Bag-fit checker data (one entry per airline). ONLY numbers read on the airline's own pages (see baggage_detail*.js / airline_baggage_fees*.js).
// Dimensions are cm (the unit switch converts the text). A page gets the "Will my bag fit?" button only if the airline has an entry here.
module.exports = {
  'Lufthansa': {
    pers: [40, 30, 15],
    carry: [55, 40, 23], carryKg: 8,
    holdSum: 158, holdKg: 23, maxKg: 32,
    gate: 'EUR 60 up to EUR 110 depending on the route, card only',
    fares: [
      { k: 'basic', n: 'Europe, Economy Basic', carry: 0, checked: 'paid', add: 'EUR 35-50 online in Europe', tag: 'Personal item only', rule: 'Personal item only, 40 x 30 x 15 cm.' },
      { k: 'light', n: 'Europe, Economy Light', carry: 1, checked: 'paid', add: 'EUR 35-50 online in Europe', tag: 'Free', rule: 'Carry-on 55 x 40 x 23 cm, 8 kg, plus a personal item 40 x 30 x 15 cm.' },
      { k: 'flex', n: 'Europe, Economy Classic / Flex', carry: 1, checked: 'free', tag: 'Free', rule: 'Carry-on 55 x 40 x 23 cm, 8 kg, plus a personal item 40 x 30 x 15 cm.' },
      { k: 'long', n: 'Long-haul Economy', carry: 1, checked: 'varies', tag: 'Free', rule: 'Carry-on 55 x 40 x 23 cm, 8 kg, plus a personal item 40 x 30 x 15 cm.' },
      { k: 'biz', n: 'Business / First', carry: 2, checked: 'free', holdKg: 32, tag: 'Free', rule: 'Carry-on 55 x 40 x 23 cm, 8 kg, plus a personal item.' }
    ],
    sources: [['https://www.lufthansa.com/us/en/carry-on-baggage', 'Lufthansa &mdash; Carry-on baggage'], ['https://www.lufthansa.com/us/en/baggage-and-other-fees', 'Lufthansa &mdash; Baggage and other fees']],
    checked: 'October 2026'
  }
  ,
  // Source for every number below: the airline's own entry in baggage_detail*.js (read on the airline's own pages, 7 October 2026). Where the free checked bag depends on route or fare brand we say "check your fare", we never guess.
  'Wizz Air': {
    pers: [40, 30, 20], carry: [55, 40, 23], carryKg: 10,
    holdDims: [149, 119, 171], maxKg: 32, heavyNote: 'The heaviest checked bag Wizz Air sells is 32 kg.',
    noCarryMsg: 'Your fare includes only the free under-seat bag (40 x 30 x 20 cm). This bag needs WIZZ Priority, or it goes in the hold.',
    noCarryCost: 'WIZZ Priority is EUR 13-57.50 online and EUR 65-75 at the airport. A cabin bag without it costs EUR 55-65 at the airport.',
    fares: [
      { k: 'basic', n: 'Basic fare (no WIZZ Priority)', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'One free bag, 40 x 30 x 20 cm, up to 10 kg, under the seat in front.' },
      { k: 'prio', n: 'With WIZZ Priority', carry: 1, checked: 'paid', tag: 'Free', rule: 'Free under-seat bag 40 x 30 x 20 cm plus a trolley bag 55 x 40 x 23 cm, both up to 10 kg.' },
      { k: 'go', n: 'WIZZ Go / WIZZ Plus bundle', carry: 1, checked: 'free', tag: 'Free', rule: 'Free under-seat bag plus a trolley bag 55 x 40 x 23 cm, up to 10 kg, and one checked bag included.' }
    ], checked: 'October 2026'
  },
  'Air New Zealand': {
    carry: [55, 40, 23], carrySum: 118, carryKg: 7,
    holdSum: 158, holdOver: 'open', overCost: 'Oversize bags pay an oversize charge at the airport.', holdKg: 23, maxKg: 32,
    heavyNote: 'Above 32 kg, Air New Zealand points you to its cargo service or an IATA-approved freight forwarder.',
    fares: [
      { k: 'seat', n: 'Economy, Seat only', carry: 1, checked: 'paid', tag: 'Free', rule: 'One carry-on up to 7 kg plus one small item. No checked bag on Seat fares.' },
      { k: 'eco', n: 'Economy with a checked bag', carry: 1, checked: 'free', tag: 'Free', rule: 'One carry-on up to 7 kg plus one small item, and 1 checked bag up to 23 kg.' },
      { k: 'prem', n: 'Premium Economy', carry: 1, carryKg: 10, checked: 'free', tag: 'Free', rule: '2 carry-on bags plus one small item, up to 14 kg in total and one item up to 10 kg. 2 checked bags on international flights.' },
      { k: 'biz', n: 'Business Premier', carry: 1, carryKg: 10, checked: 'free', tag: 'Free', rule: '2 carry-on bags plus one small item, up to 14 kg in total and one item up to 10 kg. 3 checked bags on international flights.' }
    ], checked: 'October 2026'
  },
  'Singapore Airlines': {
    pers: [40, 30, 10], persWhere: 'It counts as your free extra item next to your cabin bag.',
    carrySum: 115, carryKg: 7, maxKg: 32, heavyNote: 'A bag over 32 kg may have to be repacked.', varyRoute: true,
    fares: [
      { k: 'eco', n: 'Economy / Premium Economy', carry: 1, checked: 'varies', tag: 'Free', rule: '1 cabin bag up to 7 kg, length + width + height up to 115 cm, plus one free extra item.' },
      { k: 'biz', n: 'Business / First / Suites', carry: 2, checked: 'varies', tag: 'Free', rule: '2 cabin bags up to 7 kg each, length + width + height up to 115 cm each, plus one free extra item.' }
    ], checked: 'October 2026'
  },
  'Air China': {
    carry: [55, 40, 20], carryKg: 8, holdSum: 158, holdOver: 203, overCost: 'Bags over 158 cm pay excess baggage fees.', maxKg: 32,
    heavyNote: 'Each checked piece may weigh no more than 32 kg.', varyRoute: true,
    fares: [
      { k: 'eco', n: 'Economy / Super-Economy', carry: 1, carryKg: 5, checked: 'varies', tag: 'Free', rule: '1 carry-on piece up to 55 x 40 x 20 cm and 5 kg, plus one personal item under the seat.' },
      { k: 'biz', n: 'Business / First', carry: 2, carryKg: 8, checked: 'varies', tag: 'Free', rule: '2 carry-on pieces up to 55 x 40 x 20 cm and 8 kg each, plus one personal item under the seat.' }
    ], checked: 'October 2026'
  },
  'China Southern': {
    carry: [55, 40, 20], carryKg: 8, holdSum: 158, varyRoute: true,
    fares: [
      { k: 'eco', n: 'Economy / Premium Economy', carry: 1, checked: 'varies', tag: 'Free', rule: '1 carry-on piece up to 55 x 40 x 20 cm and 8 kg.' },
      { k: 'biz', n: 'Business / First', carry: 2, checked: 'varies', tag: 'Free', rule: '2 carry-on pieces up to 55 x 40 x 20 cm and 8 kg each.' }
    ], checked: 'October 2026'
  }

  ,
  'Virgin Australia': {
    pers: [45, 33, 20], carry: [56, 36, 23], carryKg: 8, holdSum: 140, maxKg: 32, heavyNote: 'Heavier items must go as freight.',
    fares: [
      { k: 'lite', n: 'Economy Lite (domestic and short-haul international)', carry: 1, checked: 'paid', tag: 'Free', rule: 'One standard bag up to 8 kg, 56 x 36 x 23 cm, plus one personal item 45 x 33 x 20 cm. No checked bag.' },
      { k: 'choice', n: 'Economy Choice, Flex, Reward (domestic and short-haul international)', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'One standard bag up to 8 kg, 56 x 36 x 23 cm, plus one personal item, and 1 checked bag of 23 kg for non-members.' },
      { k: 'biz', n: 'Business (domestic and short-haul international)', carry: 1, carryKg: 8, checked: 'free', holdKg: 32, tag: 'Free', rule: 'Up to 14 kg of carry-on in total (no single item over 8 kg), plus one personal item, and 2 checked bags of 32 kg.' }
    ], checked: 'October 2026'
  },
  'Etihad Airways': {
    carry: [56, 36, 23], carryKg: 7, maxKg: 32, heavyNote: 'No single bag may weigh more than 32 kg.',
    fares: [
      { k: 'basic', n: 'Economy Basic', carry: 1, checked: 'paid', tag: 'Free', rule: '1 cabin bag up to 7 kg, 56 x 36 x 23 cm. No checked bag: fees apply.' },
      { k: 'eco', n: 'Economy Value, Comfort, Deluxe', carry: 1, checked: 'free', tag: 'Free', rule: '1 cabin bag up to 7 kg, 56 x 36 x 23 cm, and a checked allowance of 25, 30 or 40 kg by weight (2 bags of 23 kg to or from the USA and Canada).' },
      { k: 'biz', n: 'Business / First', carry: 2, carryKg: 12, checked: 'free', tag: 'Free', rule: '2 cabin bags, up to 12 kg combined, each up to 56 x 36 x 23 cm (1 bag to or from the USA).' }
    ], checked: 'October 2026'
  },
  'Air Arabia': {
    pers: [25, 33, 20], carry: [55, 40, 20], carryKg: 7, holdSum: 158, maxKg: 32, heavyNote: 'Each checked bag must not exceed 32 kg.',
    fares: [
      { k: 'basic', n: 'Basic', carry: 1, checked: 'paid', tag: 'Free', rule: '1 cabin bag up to 7 kg, 55 x 40 x 20 cm, plus a personal item 25 x 33 x 20 cm, up to 3 kg. Checked bag is chargeable.' },
      { k: 'value', n: 'Value', carry: 1, checked: 'free', tag: 'Free', rule: '1 cabin bag up to 7 kg plus a personal item up to 3 kg, and a checked allowance of 20 or 30 kg.' },
      { k: 'ult', n: 'Ultimate', carry: 1, checked: 'free', tag: 'Free', rule: '1 cabin bag up to 7 kg plus a personal item up to 3 kg, and a checked allowance of 30 or 40 kg.' }
    ], checked: 'October 2026'
  },
  'China Eastern': {
    pers: [35, 32, 18], persWhere: 'It must fit under the seat in front (China Eastern gives 35 x 32 x 18 cm as the reference space).',
    carry: [55, 40, 20], carryKg: 8, varyRoute: true,
    fares: [
      { k: 'eco', n: 'Economy / Premium Economy', carry: 1, checked: 'varies', tag: 'Free', rule: '1 carry-on piece up to 8 kg, 55 x 40 x 20 cm, plus one free item under the seat.' },
      { k: 'biz', n: 'Business / Premium Business', carry: 2, carryKg: 8, checked: 'varies', tag: 'Free', rule: '2 carry-on pieces up to 8 kg each, 55 x 40 x 20 cm, plus one free item under the seat.' },
      { k: 'first', n: 'First', carry: 2, carryKg: 10, checked: 'varies', tag: 'Free', rule: '2 carry-on pieces up to 10 kg each, 55 x 40 x 20 cm, plus one free item under the seat.' }
    ], checked: 'October 2026'
  },
  'Aer Lingus': {
    pers: [40, 30, 20], carry: [55, 40, 24], carryKg: 10, holdSum: 158, maxKg: 32, heavyNote: 'No single piece can weigh more than 32 kg.',
    noCarryTitle: 'Not in the cabin on this fare', noCarryTag: 'See details',
    noCarryMsg: 'Within Europe, the Saver fare includes only the small personal item. The 10 kg bag can be added or dropped off at check-in.',
    noCarryCost: 'Add a 10 kg carry-on online from EUR 9.99, or drop it off free at check-in or the bag drop kiosk (Dublin, Shannon and London) and collect it at the carousel. If you bring it to the gate without either, it costs EUR 35.',
    fares: [
      { k: 'saver', n: 'Europe, Saver', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'Small personal item 40 x 30 x 20 cm. The 10 kg carry-on (55 x 40 x 24 cm) is not included. No checked bag.' },
      { k: 'plus', n: 'Europe, Plus / Advantage / AerSpace', carry: 1, checked: 'free', holdKg: 20, tag: 'Free', rule: '10 kg carry-on 55 x 40 x 24 cm plus a personal item 40 x 30 x 20 cm, and 1 checked bag of 20 kg.' }
    ], checked: 'October 2026'
  },
  'LATAM': {
    pers: [45, 35, 20], carry: [55, 35, 25], carryKg: 12, holdSum: 158,
    fares: [
      { k: 'basic', n: 'Basic (flights within Chile, Peru, Colombia, Ecuador)', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'One small bag or backpack up to 10 kg, 45 x 35 x 20 cm. No carry-on bag and no checked bag.' },
      { k: 'light', n: 'Light', carry: 1, checked: 'paid', tag: 'Free', rule: 'Small bag up to 10 kg plus a carry-on up to 12 kg, 55 x 35 x 25 cm. No checked bag.' },
      { k: 'plus', n: 'Plus / Top', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Small bag plus a carry-on up to 12 kg, and one or two 23 kg checked bags depending on the route and fare.' }
    ], checked: 'October 2026'
  }

  ,
  'Air Canada': {
    pers: [43, 33, 16], carry: [55, 40, 23], carryNote: 'You must be able to lift it into the overhead bin yourself.',
    holdSum: 158, holdOver: 292, overCost: 'Extra, overweight and oversized bags pay additional fees.', holdKg: 23, maxKg: 32,
    heavyNote: 'Contact Air Canada Cargo for bags over 32 kg.',
    noCarryMsg: 'Economy Basic on these routes includes only the personal item, so this bag has to be checked before security.',
    noCarryCost: 'Checked bags on these routes are CA/US$45 for the 1st and CA/US$60 for the 2nd. If it is not checked, gate handling fees of CA/US$65-78 may apply.',
    fares: [
      { k: 'basicna', n: 'Basic, within North America and the Caribbean', carry: 0, checked: 'paid', add: 'CA/US$45 (1st bag)', tag: 'Personal item only', rule: 'One personal item only, 43 x 33 x 16 cm, on tickets bought on or after 3 January 2025.' },
      { k: 'stdna', n: 'Standard, within North America and the Caribbean', carry: 1, checked: 'paid', add: 'CA/US$45 (1st bag)', tag: 'Free', rule: 'One standard bag 55 x 40 x 23 cm plus a personal item 43 x 33 x 16 cm.' },
      { k: 'flexna', n: 'Flex, within North America and the Caribbean', carry: 1, checked: 'free', tag: 'Free', rule: 'One standard bag 55 x 40 x 23 cm plus a personal item 43 x 33 x 16 cm, and the 1st checked bag free.' },
      { k: 'basicint', n: 'Basic, other international routes', carry: 1, checked: 'paid', add: 'CA/US$90 (1st bag)', tag: 'Free', rule: 'One standard bag 55 x 40 x 23 cm plus a personal item 43 x 33 x 16 cm.' },
      { k: 'stdint', n: 'Standard or Flex, other international routes', carry: 1, checked: 'free', tag: 'Free', rule: 'One standard bag 55 x 40 x 23 cm plus a personal item 43 x 33 x 16 cm, and the 1st checked bag free.' }
    ], checked: 'October 2026'
  },
  'Air India': {
    pers: [40, 30, 20], carry: [55, 40, 20], carrySum: 115, carryKg: 7, maxKg: 32, heavyNote: 'The maximum weight of a single checked piece is 32 kg across the whole network.', varyRoute: true,
    tooBigCost: 'An oversize or extra carry-on that has to be checked costs USD 75 on international flights and INR 3,000 on domestic flights.',
    fares: [
      { k: 'eco', n: 'Economy / Premium Economy', carry: 1, checked: 'varies', tag: 'Free', rule: '1 cabin bag up to 7 kg, 55 x 40 x 20 cm, total up to 115 cm, plus a personal item up to 3 kg.' },
      { k: 'biz', n: 'Business / First', carry: 1, carryKg: 10, checked: 'varies', tag: 'Free', rule: '1 cabin bag up to 10 kg, 55 x 40 x 20 cm, total up to 115 cm, plus a personal item up to 3 kg.' }
    ], checked: 'October 2026'
  },
  'American Airlines': {
    pers: [45, 35, 20], carry: [56, 36, 23], carryNote: 'It must fit the airport sizer.',
    holdSum: 158, holdOver: 292, overCost: 'Oversize bags pay a fee on top of the bag fee: $30 for 62 to 65 in (158 to 165 cm) and $200 or more above that.', holdKg: 23, maxKg: 45,
    heavyNote: 'American does not accept checked bags over 100 lb (45 kg).',
    fares: [
      { k: 'main', n: 'Main Cabin (US, Canada, Caribbean, Mexico, Central America)', carry: 1, checked: 'paid', add: '$45 for the 1st bag ($50 at the airport)', tag: 'Free', rule: '1 carry-on 56 x 36 x 23 cm plus a personal item 45 x 35 x 20 cm.' },
      { k: 'basic', n: 'Basic Economy (same routes)', carry: 1, checked: 'paid', add: '$5 more than the Main Cabin price (1st bag)', tag: 'Free', rule: '1 carry-on 56 x 36 x 23 cm plus a personal item 45 x 35 x 20 cm.' },
      { k: 'prem', n: 'First / Business', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 carry-on 56 x 36 x 23 cm plus a personal item 45 x 35 x 20 cm, and free checked bags up to 32 kg.' }
    ], checked: 'October 2026'
  },
  'Icelandair': {
    pers: [40, 30, 15], carry: [55, 40, 20], carryKg: 10,
    tooBigCost: 'If a carry-on is checked in at the gate, a gate fee equal to the cost of excess baggage applies.',
    fares: [
      { k: 'light', n: 'Economy Light (international)', carry: 1, checked: 'paid', tag: 'Free', rule: '1 carry-on up to 10 kg, 55 x 40 x 20 cm, plus a personal item 40 x 30 x 15 cm. No checked bag.' },
      { k: 'std', n: 'Economy Standard / Flex (international)', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 10 kg plus a personal item, and 1 checked bag up to 23 kg.' },
      { k: 'saga', n: 'Saga Premium (international)', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 carry-on up to 10 kg plus a personal item, and 1 checked bag up to 32 kg.' },
      { k: 'sagaflex', n: 'Saga Premium Flex (international)', carry: 2, checked: 'free', holdKg: 32, tag: 'Free', rule: '2 carry-ons up to 10 kg each plus a personal item, and 2 checked bags up to 32 kg each.' }
    ], checked: 'October 2026'
  },
  'Aegean': {
    carry: [55, 40, 23], carryKg: 8, holdSum: 158, maxKg: 32, heavyNote: 'Anything heavier must be sent as cargo.',
    fares: [
      { k: 'light', n: 'Economy Light / Flex / Family', carry: 1, checked: 'paid', tag: 'Free', rule: '1 carry-on bag up to 8 kg (56 x 45 x 25 cm on Airbus, 55 x 40 x 23 cm on turboprops) plus a personal item. No checked bag.' },
      { k: 'comfort', n: 'Economy ComfortFlex', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on bag up to 8 kg plus a personal item, and 1 checked piece up to 23 kg.' },
      { k: 'biz', n: 'Business Basic / Business', carry: 1, carryKg: 13, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 carry-on bag up to 13 kg plus a personal item, and 2 checked pieces up to 32 kg each.' }
    ], checked: 'October 2026'
  },
  'Swiss': {
    pers: [40, 30, 15], carry: [55, 40, 23], carryKg: 8, holdSum: 158, holdOver: 292, overCost: 'Larger bags travel as excess baggage for a charge.',
    fares: [
      { k: 'basic', n: 'Europe, Economy Basic', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'Personal item only, 40 x 30 x 15 cm. No checked bag.' },
      { k: 'light', n: 'Europe, Economy Light', carry: 1, checked: 'paid', tag: 'Free', rule: 'Carry-on 55 x 40 x 23 cm, 8 kg, plus a personal item 40 x 30 x 15 cm. No checked bag.' },
      { k: 'comfort', n: 'Europe, Economy Comfort / Flex', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Carry-on 55 x 40 x 23 cm, 8 kg, plus a personal item, and 1 checked bag up to 23 kg.' },
      { k: 'long', n: 'Intercontinental Economy / Premium Economy', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Carry-on 55 x 40 x 23 cm, 8 kg, plus a personal item, and 1 checked bag (Premium Economy 2) up to 23 kg.' },
      { k: 'biz', n: 'Business / First', carry: 2, checked: 'free', holdKg: 32, tag: 'Free', rule: '2 carry-on bags up to 8 kg each, 55 x 40 x 23 cm, plus a personal item, and checked bags up to 32 kg.' }
    ], checked: 'October 2026'
  },
  'JetBlue': {
    pers: [43.2, 33, 20.3], carry: [55.9, 35.6, 22.9], carryNote: 'You must be able to lift it yourself.', holdKg: 23,
    fares: [
      { k: 'main', n: 'Main / EvenMore (including Base and Flex)', carry: 1, checked: 'paid', add: '$45 (1st bag) or $59 (2nd bag) off-peak, a little more at peak', tag: 'Free', rule: '1 carry-on 55.9 x 35.6 x 22.9 cm plus a personal item 43.2 x 33 x 20.3 cm, no weight limit.' },
      { k: 'mint', n: 'Mint / Mint Flex', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 carry-on plus a personal item, and the 1st and 2nd checked bags included (up to 32 kg).' }
    ], checked: 'October 2026'
  }

  ,
  'Japan Airlines': {
    carry: [55, 40, 25], carrySum: 115, carryKg: 10, kgNote: 'The 10 kg covers your personal item too.',
    holdSum: 203, overCost: 'Bags over the free weight pay an excess fee.',
    fares: [
      { k: 'eco', n: 'Economy / Premium Economy (international, not to or from the USA and Canada)', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'One bag 55 x 40 x 25 cm (width, height, depth), 115 cm in total, plus a personal item that fits under the seat, 10 kg in total. 2 free checked pieces of 23 kg.' },
      { k: 'biz', n: 'Business / First (international, not to or from the USA and Canada)', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: 'One bag 55 x 40 x 25 cm (width, height, depth), 115 cm in total, plus a personal item, 10 kg in total. 3 free checked pieces of 32 kg.' }
    ], checked: 'October 2026'
  },
  'Norwegian': {
    pers: [40, 30, 20], carry: [55, 40, 23], holdSum: 300, maxKg: 32, heavyNote: 'Each checked bag must not weigh more than 32 kg.',
    noCarryMsg: 'LowFare includes only the underseat bag (30 x 40 x 20 cm, up to 10 kg). The overhead cabin bag is not included.',
    fares: [
      { k: 'low', n: 'LowFare', carry: 0, carryKg: 10, checked: 'paid', tag: 'Personal item only', rule: 'Underseat bag 30 x 40 x 20 cm, up to 10 kg. No overhead bag and no checked bag.' },
      { k: 'plus', n: 'LowFare+', carry: 1, carryKg: 10, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Underseat bag plus an overhead bag 55 x 40 x 23 cm, 10 kg combined, and 1 checked bag of 23 kg.' },
      { k: 'flex', n: 'Flex', carry: 1, carryKg: 15, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Underseat bag plus an overhead bag 55 x 40 x 23 cm, 15 kg combined, and 2 checked bags of 23 kg each.' }
    ], checked: 'October 2026'
  },
  'Malaysia Airlines': {
    carry: [56, 36, 23], carrySum: 115, carryKg: 7, kgNote: 'The 7 kg covers your personal item too.',
    holdSum: 158, holdOver: 204, overCost: 'Bags between 158 and 204 cm are oversized and may carry a fee.',
    fares: [
      { k: 'value', n: 'Economy Value (base allowance)', carry: 1, checked: 'free', holdKg: 20, tag: 'Free', rule: '1 cabin piece plus a personal item, 7 kg in total, and 20 kg of checked baggage before Enrich extras.' },
      { k: 'basic', n: 'Economy Basic (base allowance)', carry: 1, checked: 'free', holdKg: 25, tag: 'Free', rule: '1 cabin piece plus a personal item, 7 kg in total, and 25 kg of checked baggage before Enrich extras.' },
      { k: 'flex', n: 'Economy Flex (base allowance)', carry: 1, checked: 'free', tag: 'Free', rule: '1 cabin piece plus a personal item, 7 kg in total, and 35 kg of checked baggage before Enrich extras.' },
      { k: 'biz', n: 'Business / Business Suite', carry: 2, checked: 'free', tag: 'Free', rule: '2 cabin pieces up to 7 kg each (14 kg combined) plus a personal item, and a larger checked allowance.' }
    ], checked: 'October 2026'
  },
  'KLM': {
    pers: [40, 30, 15], carry: [55, 35, 25], carryKg: 12, kgNote: 'The 12 kg is the combined weight of your small bag and hand baggage.', holdSum: 158,
    tooBigCost: 'If your hand baggage is too large or too heavy you need to check it in for a fee.',
    noCarryTitle: 'Not included on this fare', noCarryTag: 'See details',
    noCarryMsg: 'Economy Basic includes only the small bag (40 x 30 x 15 cm). Hand baggage can be bought in My Trip up to 4 hours before departure.',
    noCarryCost: 'Add hand baggage in My Trip up to 4 hours before departure, or check the bag in for a fee.',
    fares: [
      { k: 'basic', n: 'Economy Basic', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'Small bag 40 x 30 x 15 cm only. Hand baggage and checked bag are not included.' },
      { k: 'light', n: 'Economy Light', carry: 1, checked: 'paid', tag: 'Free', rule: 'Small bag 40 x 30 x 15 cm plus 1 hand baggage piece 55 x 35 x 25 cm, 12 kg combined. No checked bag.' },
      { k: 'std', n: 'Economy Standard / Flex', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Small bag plus 1 hand baggage piece 55 x 35 x 25 cm, 12 kg combined, and 1 checked bag up to 23 kg.' },
      { k: 'prem', n: 'Premium Comfort Standard / Flex', carry: 2, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Small bag plus 2 hand baggage pieces 55 x 35 x 25 cm, 12 kg combined, and 2 checked bags up to 23 kg.' },
      { k: 'biz', n: 'Business Standard / Flex', carry: 2, carryKg: 18, checked: 'free', holdKg: 32, tag: 'Free', rule: 'Small bag plus 2 hand baggage pieces 55 x 35 x 25 cm, 18 kg combined, and 2 checked bags up to 32 kg.' }
    ], checked: 'October 2026'
  },
  'Aeromexico': {
    carry: [55, 40, 25], carryKg: 10, kgNote: 'The weight limit is shared with your personal item.', varyRoute: true,
    fares: [
      { k: 'basic', n: 'Basic', carry: 1, carryKg: 10, checked: 'paid', add: 'USD 30 within the USA and Canada, MXN 500 within Mexico, USD 35 to the Caribbean and Central America, USD 50 to South America, EUR 60 to Europe (1st bag)', tag: 'Free', rule: '1 carry-on 55 x 40 x 25 cm plus a personal item, 10 kg between both. No checked bag.' },
      { k: 'classic', n: 'Classic', carry: 1, carryKg: 15, checked: 'varies', tag: 'Free', rule: '1 carry-on 55 x 40 x 25 cm plus a personal item, 15 kg between both. Checked bag depends on the route.' }
    ], checked: 'October 2026'
  }

  ,
  'Frontier': {
    pers: [45.7, 35.6, 20.3], carry: [61, 40.6, 25.4], carryKg: 15.9, holdSum: 157.5, holdOver: 279.4, holdKg: 18.1, maxKg: 45,
    overCost: 'Frontier charges $75 per bag, per direction, for 63 to 110 linear inches (160 to 279 cm).',
    overKgCost: 'Over 40 lb (18.1 kg) a bag pays $75 (41 to 50 lb) or $129 (51 to 99.99 lb) per direction.',
    heavyNote: 'Frontier does not accept checked bags over 99.99 lb (45 kg).',
    noCarryMsg: 'On Frontier the carry-on bag is paid unless it comes in a bundle or with Elite status, so this bag costs extra.',
    noCarryCost: 'Frontier says carry-on prices are typically higher at the airport, so buy it in advance.',
    fares: [
      { k: 'basic', n: 'Fare without a bundle', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'One free personal item, 14 x 18 x 8 in. The carry-on bag and checked bags are paid.' },
      { k: 'bundle', n: 'Bundle, or Elite member', carry: 1, checked: 'varies', tag: 'Free', rule: 'A bundle can include a carry-on (24 x 16 x 10 in, up to 35 lb) and/or checked bags. Elite members bring a carry-on free.' }
    ], checked: 'October 2026'
  },
  'Thai Airways': {
    pers: [37.5, 25, 12.5], persWhere: 'Handbags, laptops and similar items up to 1.5 kg are allowed on top of your carry-on.',
    carry: [56, 45, 25], carryKg: 7, holdSum: 158,
    fares: [
      { k: 'flex', n: 'International Economy, Flex / Full Flex', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 7 kg plus free small items, and 2 checked pieces of 23 kg each.' },
      { k: 'std', n: 'International Economy, Standard / Saver', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 7 kg plus free small items, and 1 checked piece of 23 kg.' },
      { k: 'prem', n: 'Premium Economy', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 7 kg plus free small items, and 2 checked pieces of 23 kg each.' },
      { k: 'silk', n: 'Royal Silk / Premium Economy Plus', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 carry-on up to 7 kg plus free small items, and 2 checked pieces of 32 kg each.' },
      { k: 'first', n: 'Royal First', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 carry-on up to 7 kg plus free small items, and 3 checked pieces of 32 kg each.' }
    ], checked: 'October 2026'
  },
  'IndiGo': {
    carrySum: 115, carryKg: 7, kgNote: 'A personal article (purse or laptop bag, up to 3 kg) is allowed on top.', holdSum: 158, maxKg: 32,
    heavyNote: 'IndiGo does not allow more than 32 kg in one bag, even with excess baggage charges.',
    fares: [
      { k: 'dom', n: 'Standard fare, domestic', carry: 1, checked: 'free', holdKg: 15, tag: 'Free', rule: '1 handbag up to 7 kg (115 cm in total) plus a personal article up to 3 kg, and 15 kg of free check-in baggage.' },
      { k: 'intl', n: 'Standard fare, international', carry: 1, checked: 'free', holdKg: 0, tag: 'Free', rule: '1 handbag up to 7 kg (115 cm in total) plus a personal article up to 3 kg. Free check-in baggage is 20 to 30 kg depending on the sector.' },
      { k: 'lite', n: 'Lite fare', carry: 1, checked: 'paid', add: 'INR 2,000 for 15 kg domestic or INR 3,500 international', tag: 'Free', rule: 'One cabin bag up to 7 kg and no check-in baggage.' }
    ], checked: 'October 2026'
  },
  'Qatar Airways': {
    carry: [50, 37, 25], carryKg: 7, kgNote: 'A laptop bag carried separately counts as carry-on.', maxKg: 32,
    heavyNote: 'A single checked piece cannot exceed 32 kg.',
    fares: [
      { k: 'am-lite', n: 'Economy Lite, Africa or the Americas', carry: 1, checked: 'free', holdKg: 23, holdSum: 158, tag: 'Free', rule: '1 cabin piece up to 7 kg, and 1 checked piece up to 23 kg (158 cm in total).' },
      { k: 'am-std', n: 'Economy Classic / Convenience / Comfort, Africa or the Americas', carry: 1, checked: 'free', holdKg: 23, holdSum: 158, tag: 'Free', rule: '1 cabin piece up to 7 kg, and 2 checked pieces up to 23 kg each (158 cm in total).' },
      { k: 'ot-lite', n: 'Economy Lite, all other routes', carry: 1, checked: 'free', holdKg: 20, holdSum: 300, tag: 'Free', rule: '1 cabin piece up to 7 kg, and 20 kg of checked baggage in total (up to 300 cm per bag).' },
      { k: 'ot-std', n: 'Economy Classic, all other routes', carry: 1, checked: 'free', holdKg: 25, holdSum: 300, tag: 'Free', rule: '1 cabin piece up to 7 kg, and 25 kg of checked baggage in total (up to 300 cm per bag). Convenience is 30 kg and Comfort 35 kg.' }
    ], checked: 'October 2026'
  },
  'easyJet': {
    pers: [45, 36, 20], persWhere: 'Put it under the seat in front. Up to 15 kg, and you must be able to lift it yourself.',
    carry: [56, 45, 25], carryKg: 15, holdSum: 274, maxKg: 32,
    heavyNote: 'No single hold bag may weigh more than 32 kg.',
    noCarryMsg: 'The free small bag is 45 x 36 x 20 cm. A large cabin bag (56 x 45 x 25 cm) is paid, and it costs more at the boarding gate than online.',
    fares: [
      { k: 'small', n: 'Standard fare (small under-seat bag only)', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'One free small bag 45 x 36 x 20 cm, up to 15 kg. A large cabin bag and hold bags are paid.' },
      { k: 'large', n: 'Large cabin bag added, or Plus fare', carry: 1, checked: 'paid', tag: 'Free', rule: 'Small bag plus a large cabin bag 56 x 45 x 25 cm, up to 15 kg. Hold bags (15, 23 or up to 32 kg) are added when you book.' }
    ], checked: 'October 2026'
  },
  'Korean Air': {
    pers: [40, 30, 15], carrySum: 115, carryKg: 10, kgNote: 'The 10 kg covers your personal item too.', holdSum: 158,
    fares: [
      { k: 'eco', n: 'Economy / Premium, international (not the Americas)', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on (115 cm in total) plus a personal item 40 x 30 x 15 cm, 10 kg in total, and 1 checked bag up to 23 kg.' },
      { k: 'am', n: 'Economy above Saver / Premium, to or from the Americas', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on (115 cm in total) plus a personal item, 10 kg in total, and 2 checked bags up to 23 kg each.' },
      { k: 'biz', n: 'Prestige / First', carry: 2, carryKg: 18, checked: 'free', holdKg: 32, tag: 'Free', rule: '2 carry-on bags, 18 kg in total, and checked bags up to 32 kg each.' }
    ], checked: 'October 2026'
  }

  ,
  'Iberia': {
    pers: [40, 30, 15], carry: [56, 40, 25], carryKg: 10, holdSum: 158, maxKg: 32,
    heavyNote: 'Iberia does not accept bags over 32 kg.',
    gate: 'from EUR 42 to EUR 83 in Spain, EUR 45 to EUR 110 in Europe, EUR 70 to EUR 164 to America, Asia and Qatar',
    fares: [
      { k: 'basic', n: 'Economy Basic (short and medium-haul)', carry: 1, checked: 'paid', add: 'from EUR 18 to EUR 57 in Spain, EUR 20 to EUR 95 in Europe, EUR 50 to EUR 135 to America, Asia and Qatar', tag: 'Free', rule: 'Hand luggage 56 x 40 x 25 cm up to 10 kg plus a personal item 40 x 30 x 15 cm. No checked bag.' },
      { k: 'optimal', n: 'Economy Optimal / Comfort / Flexible (short and medium-haul)', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Hand luggage 56 x 40 x 25 cm up to 10 kg plus a personal item, and 1 checked piece up to 23 kg.' }
    ], checked: 'October 2026'
  },
  'Vietnam Airlines': {
    pers: [40, 30, 15], carry: [56, 36, 23], carrySum: 115, carryKg: 10, holdSum: 158,
    fares: [
      { k: 'eco', n: 'Economy (most routes)', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on 56 x 36 x 23 cm up to 10 kg plus an accessory 40 x 30 x 15 cm, and 1 checked piece of 23 kg. Some fares differ, so check your booking.' },
      { k: 'am', n: 'Economy, to or from the Americas', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 10 kg plus an accessory, and 2 checked pieces of 23 kg each.' },
      { k: 'biz', n: 'Business', carry: 2, checked: 'free', holdKg: 32, tag: 'Free', rule: '2 carry-on pieces up to 10 kg each plus an accessory, and checked pieces of 32 kg each.' }
    ], checked: 'October 2026'
  },
  'Turkish Airlines': {
    pers: [40, 30, 15], carry: [55, 40, 23], carryKg: 8, holdSum: 158, maxKg: 32,
    heavyNote: 'Any single bag cannot exceed 32 kg, so heavier baggage must be divided.',
    tooBigCost: 'Cabin baggage that does not comply with the rules is charged at the boarding gate and carried in the hold.',
    fares: [
      { k: 'eco', n: 'Economy, piece-system routes', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 cabin bag 55 x 40 x 23 cm up to 8 kg plus a personal item up to 4 kg, and 1 checked bag up to 23 kg.' },
      { k: 'ecofly', n: 'EcoFly without baggage', carry: 1, checked: 'paid', tag: 'Free', rule: '1 cabin bag up to 8 kg plus a personal item. No free checked baggage.' },
      { k: 'biz', n: 'Business, piece-system routes', carry: 2, checked: 'free', holdKg: 32, tag: 'Free', rule: '2 cabin bags up to 8 kg each plus a personal item, and checked bags up to 32 kg.' }
    ], checked: 'October 2026'
  },
  'ITA Airways': {
    pers: [40, 30, 15], carry: [55, 40, 23], carryKg: 8, holdSum: 158,
    fares: [
      { k: 'light', n: 'Economy Light', carry: 1, checked: 'paid', tag: 'Free', rule: '1 carry-on 55 x 40 x 23 cm up to 8 kg plus an accessory 40 x 30 x 15 cm. No checked bag.' },
      { k: 'eco', n: 'Economy / Premium Economy', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 8 kg plus an accessory, and a checked bag of 23 kg (Premium Economy 2 bags).' },
      { k: 'biz', n: 'Business', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 carry-on up to 8 kg plus an accessory, and 2 checked bags of 32 kg (23 kg on domestic Italy flights).' }
    ], checked: 'October 2026'
  },
  'Southwest': {
    carry: [61, 40.6, 25.4], carryNote: 'It must fit in the overhead bin. Southwest lists no weight limit.',
    holdSum: 157.5, holdOver: 203.2, holdKg: 22.7, maxKg: 45,
    overCost: 'Oversized bags (63 to 80 in) pay $200 on top of the bag fee on the U.S. mainland.',
    overKgCost: 'Over 50 lb (22.7 kg) a bag pays $100 (51 to 70 lb) or $200 (71 to 100 lb) on top of the bag fee.',
    fares: [
      { k: 'basic', n: 'Basic / Choice / Choice Preferred (U.S. mainland)', carry: 1, checked: 'paid', add: '$45 (1st bag) or $55 (2nd bag) each way', tag: 'Free', rule: '1 carry-on 24 x 16 x 10 in plus a personal item that fits under the seat. Checked bags are paid.' },
      { k: 'extra', n: 'Choice Extra / A-List Preferred (U.S. mainland)', carry: 1, checked: 'free', tag: 'Free', rule: '1 carry-on 24 x 16 x 10 in plus a personal item, and the 1st and 2nd checked bags free.' }
    ], checked: 'October 2026'
  },
  'SAS': {
    pers: [40, 30, 15], carry: [55, 40, 23], carryKg: 8, holdSum: 158,
    noCarryMsg: 'On Economy Light the carry-on bag is bought separately: within Scandinavia it is EUR 12 to EUR 14 online and EUR 45 at the airport. Only the underseat bag (40 x 30 x 15 cm) is included.',
    fares: [
      { k: 'light', n: 'Economy Light', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'Underseat bag 40 x 30 x 15 cm only. The carry-on bag and checked bags are paid.' },
      { k: 'std', n: 'Economy Standard / Flex, Premium, Business', carry: 1, checked: 'varies', tag: 'Free', rule: 'Underseat bag plus a carry-on bag 55 x 40 x 23 cm up to 8 kg. Checked baggage depends on ticket type and destination.' }
    ], checked: 'October 2026'
  },
  'Alaska Airlines': {
    carry: [55.9, 35.6, 22.9], carryNote: 'Wheels and handles count.',
    holdSum: 157.5, holdOver: 292, holdKg: 22.7, maxKg: 45,
    overCost: 'Oversized bags (63 to 115 in) pay $200 extra on domestic flights.',
    overKgCost: 'Over 50 lb (22.7 kg) a bag pays $100 extra (51 to 70 lb) or $200 extra (71 to 100 lb) on domestic flights.',
    fares: [
      { k: 'dom', n: 'Domestic flights', carry: 1, checked: 'paid', add: '$45 (1st bag) or $55 (2nd bag)', tag: 'Free', rule: '1 carry-on 22 x 14 x 9 in plus a personal item. Checked bags are paid.' },
      { k: 'status', n: 'First Class, elite status or eligible card', carry: 1, checked: 'varies', tag: 'Free', rule: '1 carry-on plus a personal item. The number of free checked bags varies by fare type and status.' }
    ], checked: 'October 2026'
  },
  'LOT Polish': {
    pers: [40, 35, 12], persWhere: 'Up to 2 kg, under the seat in front.', carry: [55, 40, 23], carrySum: 118, carryKg: 8, holdSum: 158,
    fares: [
      { k: 'eco', n: 'Economy Standard / Flex (short and medium-haul)', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on 55 x 40 x 23 cm up to 8 kg plus a personal item 40 x 35 x 12 cm up to 2 kg, and 1 checked bag up to 23 kg.' },
      { k: 'prem', n: 'Premium Economy (medium-haul)', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on plus a personal item, and 2 checked bags up to 23 kg each.' },
      { k: 'biz', n: 'Business (short-haul)', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 carry-on plus a personal item, and 2 checked bags up to 32 kg each.' }
    ], checked: 'October 2026'
  },
  'British Airways': {
    pers: [40, 30, 15], carry: [56, 45, 25], holdDims: [90, 75, 43], holdOver: 330, maxKg: 32,
    overCost: 'Oversize bags in the hold can be up to 190 x 75 x 65 cm.',
    heavyNote: 'No checked bag may weigh over 32 kg.',
    fares: [
      { k: 'hbo', n: 'Economy, hand baggage only', carry: 1, checked: 'paid', tag: 'Free', rule: '1 cabin bag 56 x 45 x 25 cm plus a bag under the seat 40 x 30 x 15 cm. No checked bag; any bag in the hold is an extra charge.' },
      { k: 'eco', n: 'Economy and other fares that include a bag', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 cabin bag plus a bag under the seat, and checked bags up to 23 kg each and 90 x 75 x 43 cm. The number of bags depends on the fare and route.' }
    ], checked: 'October 2026'
  }
  ,
  'Saudia': {
    carry: [56, 45, 25], carryKg: 7, holdSum: 158, maxKg: 32, heavyNote: 'No checked piece may weigh more than 32 kg; heavier items go as cargo.', varyRoute: true,
    fares: [
      { k: 'guest', n: 'Guest Class (Saver, Basic, Semi Flex, Flex)', carry: 1, checked: 'varies', tag: 'Free', rule: '1 hand bag or briefcase up to 56 x 45 x 25 cm and 7 kg, plus one free personal item. The number of checked pieces is the one on your ticket.' },
      { k: 'biz', n: 'First / Business', carry: 2, carryKg: 12, checked: 'varies', tag: 'Free', rule: 'A hand bag up to 56 x 45 x 25 cm and 12 kg, plus a briefcase up to 45 x 20 x 35 cm and 9 kg, and one free personal item. The number of checked pieces is the one on your ticket.' }
    ], checked: 'October 2026'
  },
  'flydubai': {
    pers: [25, 33, 20], carry: [55, 38, 20], carryKg: 7, holdSum: 203, maxKg: 32, heavyNote: 'Each checked piece must weigh less than 32 kg.',
    gate: 'AED 200 or USD 55 per item',
    fares: [
      { k: 'lite', n: 'Lite', carry: 1, checked: 'paid', tag: 'Free', rule: '1 hand bag up to 7 kg, 55 x 38 x 20 cm, plus a personal item 25 x 33 x 20 cm. No checked bag; you can buy one.' },
      { k: 'value', n: 'Value', carry: 1, checked: 'free', holdKg: 20, tag: 'Free', rule: '1 hand bag up to 7 kg plus a personal item, and 20 kg of checked baggage (up to 3 pieces within that weight).' },
      { k: 'flex', n: 'Flex', carry: 1, checked: 'free', holdKg: 30, tag: 'Free', rule: '1 hand bag up to 7 kg plus a personal item, and 30 kg of checked baggage (up to 3 pieces within that weight).' },
      { k: 'biz', n: 'Business', carry: 2, checked: 'free', holdKg: 40, tag: 'Free', rule: '2 hand bags, 14 kg in total and each up to 7 kg, 55 x 38 x 20 cm, plus a personal item, and 40 kg of checked baggage.' }
    ], checked: 'October 2026'
  },
  'Finnair': {
    pers: [40, 30, 15], carry: [55, 40, 23], carryKg: 8, holdDims: [90, 75, 45], holdOver: 330, maxKg: 32,
    overCost: 'The absolute maximum for a checked bag is 190 x 75 x 65 cm.',
    heavyNote: 'Bags of 23 to 32 kg pay a heavy bag fee; Finnair does not take more than 32 kg.',
    gate: 'EUR 60 for a carry-on that is not in your booking or is too big',
    noCarryMsg: 'The carry-on bag is not included on Economy Superlight; only the small bag (40 x 30 x 15 cm) is.',
    noCarryCost: 'A carry-on can be bought on this fare; a bag that is not in your booking is charged EUR 60 to go in the hold.',
    fares: [
      { k: 'super', n: 'Economy Superlight', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'Small bag 40 x 30 x 15 cm only. The carry-on bag and checked bags are paid.' },
      { k: 'light', n: 'Economy Light', carry: 1, checked: 'paid', add: 'EUR 27-55 in Europe when prepaid', tag: 'Free', rule: 'Carry-on 55 x 40 x 23 cm plus a small bag 40 x 30 x 15 cm, 8 kg combined. No checked bag on the listed routes.' },
      { k: 'classic', n: 'Economy Classic / Flex', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Carry-on plus a small bag, 8 kg combined, and 1 checked bag up to 23 kg (2 bags on Japan to Europe).' },
      { k: 'prem', n: 'Premium Economy Classic / Flex', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Carry-on plus a small bag, 8 kg combined, and 1 or 2 checked bags up to 23 kg, depending on the route.' },
      { k: 'biz', n: 'Business Classic / Flex', carry: 1, carryKg: 12, checked: 'free', tag: 'Free', rule: 'Carry-on plus a small bag, 12 kg combined, and 1 to 3 checked bags: 32 kg each on long-haul, 23 kg on other routes.' }
    ], checked: 'October 2026'
  },
  'Emirates': {
    carry: [55, 38, 22], carryKg: 7, holdSum: 203, holdOver: 203, maxKg: 32,
    heavyNote: 'The heaviest single checked bag is 32 kg (70.5 lb).',
    overCost: 'On routes counted in pieces a bag between 150 and 203 cm is charged as oversize; above 203 cm it goes as cargo.',
    fares: [
      { k: 'wt', n: 'Economy, most routes (weight in kg)', carry: 1, checked: 'free', tag: 'Free', rule: '1 carry-on up to 7 kg, 55 x 38 x 22 cm, and a total of 20 kg (Special), 25 kg (Saver), 30 kg (Flex) or 35 kg (Flex Plus) in as many bags as you like.' },
      { k: 'pc', n: 'Economy, Americas and Africa (bags, not kg)', carry: 1, checked: 'free', holdKg: 23, holdSum: 150, tag: 'Free', rule: '1 carry-on up to 7 kg, and 1 or 2 checked bags of 23 kg each depending on the fare and route. Each bag up to 150 cm in total.' },
      { k: 'prem', n: 'Premium Economy', carry: 1, carryKg: 10, checked: 'free', tag: 'Free', rule: '1 carry-on up to 10 kg, 55 x 38 x 22 cm, and 35 kg of checked baggage on weight routes (2 bags of 23 kg on piece routes).' },
      { k: 'biz', n: 'Business / First, most routes', carry: 2, checked: 'free', tag: 'Free', rule: 'A 7 kg bag 55 x 38 x 22 cm plus a 7 kg briefcase 45 x 35 x 20 cm, and 40 kg (Business) or 50 kg (First) of checked baggage.' },
      { k: 'pcbiz', n: 'Business / First, Americas and Africa', carry: 2, checked: 'free', holdKg: 32, holdSum: 150, tag: 'Free', rule: 'A 7 kg bag plus a 7 kg briefcase, and 2 checked bags of 32 kg each, up to 150 cm in total each.' }
    ], checked: 'October 2026'
  },
  'Royal Air Maroc': {
    pers: [40, 30, 15], persWhere: 'Up to 2 kg, as your personal item.', carry: [55, 40, 25], carryKg: 10, holdSum: 203, maxKg: 32,
    heavyNote: 'A bag over 32 kg or 203 cm must go through the Cargo service.', varyRoute: true,
    fares: [
      { k: 'eco', n: 'Economy', carry: 1, checked: 'varies', tag: 'Free', rule: '1 cabin bag up to 55 x 40 x 25 cm and 10 kg, plus a personal item 40 x 30 x 15 cm and 2 kg. 0 to 2 checked pieces of 23 kg depending on the flight and status.' },
      { k: 'biz', n: 'Business', carry: 1, carryKg: 12, checked: 'varies', tag: 'Free', rule: '1 cabin bag up to 55 x 40 x 25 cm and 12 kg, plus a personal item 40 x 30 x 15 cm and 2 kg. 2 to 3 checked pieces of 32 kg depending on the flight.' }
    ], checked: 'October 2026'
  },
  'Transavia': {
    pers: [40, 30, 20], carry: [55, 40, 25], carryKg: 10, kgNote: 'The 10 kg limit covers your hand luggage and cabin bag together.', holdSum: 165, maxKg: 32,
    heavyNote: 'Each hold piece may weigh up to 32 kg.', gate: 'EUR 70 or more',
    noCarryMsg: 'This fare includes only the hand luggage (40 x 30 x 20 cm) under the seat. The cabin bag is an add-on.',
    noCarryCost: 'A cabin bag can be added for a fee while booking, before check-in or up to 2 hours before departure. A bag over the allowance costs EUR 70 or more at the gate.',
    fares: [
      { k: 'basic', n: 'Basic', carry: 0, checked: 'paid', add: 'from EUR 29.99 online for 15 kg', tag: 'Personal item only', rule: 'Hand luggage 40 x 30 x 20 cm under the seat. Cabin bag and hold bag cost extra.' },
      { k: 'smart', n: 'Smart', carry: 1, checked: 'paid', add: 'from EUR 29.99 online for 15 kg', tag: 'Free', rule: 'Hand luggage plus a cabin bag 55 x 40 x 25 cm, 10 kg combined. Hold bag costs extra.' },
      { k: 'plus', n: 'Plus', carry: 0, checked: 'free', holdKg: 20, tag: 'Personal item only', rule: 'Hand luggage 40 x 30 x 20 cm and a 20 kg hold bag. The cabin bag costs extra.' },
      { k: 'max', n: 'Max', carry: 1, checked: 'free', holdKg: 30, tag: 'Free', rule: 'Hand luggage plus a cabin bag 55 x 40 x 25 cm, 10 kg combined, and a 30 kg hold bag.' }
    ], checked: 'October 2026'
  },
  'Air France': {
    pers: [40, 30, 15], carry: [55, 35, 25], carryKg: 12, kgNote: 'The 12 kg limit covers your hand bag and small bag together.', carryNote: 'Pockets, wheels and handles count.',
    holdSum: 158, maxKg: 32, heavyNote: 'A bag over 23 kg up to 32 kg is charged as a heavy bag and must be paid at the airport.', varyRoute: true,
    noCarryMsg: 'This fare includes only the small bag (40 x 30 x 15 cm) under the seat. A hand bag can be bought up to 4 hours before departure.',
    fares: [
      { k: 'small', n: 'Economy fare with the small bag only', carry: 0, checked: 'varies', tag: 'Personal item only', rule: 'Small bag 40 x 30 x 15 cm under the seat. Economy fares include 0 or 1 hand bag and 0 or 1 checked bag; MiNi fares include no checked bag.' },
      { k: 'eco', n: 'Economy fare with a hand bag', carry: 1, checked: 'varies', holdKg: 23, tag: 'Free', rule: 'Hand bag up to 55 x 35 x 25 cm plus a small bag 40 x 30 x 15 cm, 12 kg combined. 0 or 1 checked bag of 23 kg depending on the fare.' },
      { k: 'prem', n: 'Premium Economy', carry: 2, checked: 'free', holdKg: 23, tag: 'Free', rule: '2 hand bags plus a small bag, 12 kg combined, and 2 checked bags of 23 kg each.' },
      { k: 'biz', n: 'Business / La Premiere', carry: 2, carryKg: 18, checked: 'free', holdKg: 32, tag: 'Free', rule: '2 hand bags plus a small bag, 18 kg combined, and 2 checked bags (3 in La Premiere) of 32 kg each.' }
    ], checked: 'October 2026'
  },
  'Oman Air': {
    carrySum: 115, carryKg: 7, holdSum: 158, maxKg: 32, heavyNote: 'No single bag may weigh more than 32 kg; a heavier bag is not accepted.',
    fares: [
      { k: 'saver', n: 'Economy Super Saver', carry: 1, checked: 'varies', tag: 'Free', rule: '1 hand bag up to 7 kg and 115 cm in total. No checked bag on standard routes; 20 kg on selected routes (for example Manila, Delhi, Cairo).' },
      { k: 'comfort', n: 'Economy Comfort', carry: 1, checked: 'free', holdKg: 20, tag: 'Free', rule: '1 hand bag up to 7 kg and 115 cm in total, and 20 kg of checked baggage (30 kg on selected routes).' },
      { k: 'flex', n: 'Economy Flex', carry: 1, checked: 'free', holdKg: 30, tag: 'Free', rule: '1 hand bag up to 7 kg and 115 cm in total, and 30 kg of checked baggage (40 kg on selected routes).' },
      { k: 'biz', n: 'Business (Comfort, Flex, Studio)', carry: 2, checked: 'free', tag: 'Free', rule: '2 hand bags, up to 7 kg each, and 40 kg (Comfort), 50 kg (Flex) or 60 kg (Studio) of checked baggage.' }
    ], checked: 'October 2026'
  },
  'Kuwait Airways': {
    carry: [56, 46, 25], carryKg: 7, holdSum: 158, maxKg: 32, heavyNote: 'No checked piece may exceed 32 kg; heavier items go as cargo.',
    noCarryMsg: 'Cabin baggage still applies on this fare; only the checked bag is not included.',
    fares: [
      { k: 'eco', n: 'Economy (standard)', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 cabin piece up to 7 kg, 56 x 46 x 25 cm, plus one extra item, and 2 checked pieces of 23 kg each.' },
      { k: 'saver', n: 'Economy Saver', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 cabin piece up to 7 kg plus one extra item, and 1 checked piece up to 32 kg (2 pieces to or from New York).' },
      { k: 'zero', n: 'Economy Zero Bag', carry: 1, checked: 'paid', tag: 'Free', rule: '1 cabin piece up to 7 kg plus one extra item. No checked bag, except to or from New York, Manila and Guangzhou.' },
      { k: 'biz', n: 'Business / First / Royal', carry: 1, carryKg: 11, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 cabin piece up to 11 kg, 56 x 46 x 25 cm, plus one extra item, and 2 pieces (Business) or 3 pieces (Royal, First) of 32 kg each.' }
    ], checked: 'December 2026'
  }
  ,
  'Royal Jordanian': {
    pers: [40, 35, 20], persWhere: 'Up to 5 kg, under the seat.', carry: [51, 41, 23], carrySum: 115, carryKg: 7, holdSum: 158, maxKg: 32,
    heavyNote: 'Bags between 23 and 32 kg pay an excess weight charge.', varyRoute: true,
    fares: [
      { k: 'eco', n: 'Economy', carry: 1, checked: 'varies', tag: 'Free', rule: '1 carry-on up to 7 kg, 51 x 41 x 23 cm and 115 cm in total, plus a personal item 40 x 35 x 20 cm and 5 kg. Checked pieces depend on the fare and destination.' },
      { k: 'crown', n: 'Crown class', carry: 2, carryKg: 7, checked: 'varies', tag: 'Free', rule: '2 carry-on pieces up to 7 kg each (1 piece on Embraer aircraft), plus a personal item. Checked pieces depend on the fare and destination.' }
    ], checked: 'October 2026'
  },
  'Qantas': {
    pers: [34, 48, 23], persWhere: 'This is the underseat bag.', carry: [56, 36, 23], carryKg: 7, holdSum: 158, maxKg: 32,
    heavyNote: 'No single checked piece may weigh more than 32 kg.',
    fares: [
      { k: 'dom', n: 'Economy, Australian domestic', carry: 1, carryKg: 7, checked: 'free', holdKg: 23, holdSum: 140, tag: 'Free', rule: '1 carry-on and a personal item, 7 kg in total on Dash 8 flights and 14 kg in total otherwise, and 1 checked piece up to 23 kg (140 cm in total).' },
      { k: 'amer', n: 'Economy, North and South America', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 overhead bag and a personal item, 7 kg in total, and 1 checked piece up to 32 kg.' },
      { k: 'row', n: 'Economy, rest of the world', carry: 1, checked: 'free', holdKg: 30, tag: 'Free', rule: '1 overhead bag and a personal item, 7 kg in total, and up to 30 kg of checked baggage, no piece over 32 kg.' },
      { k: 'biz', n: 'Business / Premium Economy, international', carry: 2, carryKg: 10, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 overhead bag, 1 underseat bag and a personal item, 14 kg in total and no item over 10 kg, and up to 40 kg of checked baggage, no piece over 32 kg.' }
    ], checked: 'October 2026'
  },
  'Ryanair': {
    pers: [40, 30, 20], carry: [55, 40, 20], carryKg: 10, holdDims: [120, 120, 80], maxKg: 32,
    heavyNote: 'Ryanair does not accept any single item over 32 kg.', gate: 'EUR/GBP 70-75 at the gate',
    noCarryMsg: 'Your fare includes only the small bag (40 x 30 x 20 cm) under the seat. The 10 kg cabin bag needs Priority & 2 Cabin Bags.',
    noCarryCost: 'Priority & 2 Cabin Bags is EUR/GBP 12.49-36 when booking and EUR/GBP 19.99-45.50 later. A cabin bag without it is refused at the gate or goes in the hold for EUR/GBP 70-75.',
    fares: [
      { k: 'free', n: 'Standard fare, no extras', carry: 0, checked: 'paid', add: 'EUR/GBP 10.49-44.99 for 10 kg, 28.99-80.99 for 23 kg', tag: 'Personal item only', rule: 'One small bag, 40 x 30 x 20 cm, under the seat. Cabin bag and checked bags are paid add-ons.' },
      { k: 'prio', n: 'With Priority & 2 Cabin Bags', carry: 1, checked: 'paid', add: 'EUR/GBP 10.49-80.99 by weight', tag: 'Free', rule: 'The small bag plus a 10 kg bag 55 x 40 x 20 cm in the overhead locker. Checked bags are paid.' },
      { k: 'chk', n: 'With a checked bag added', carry: 0, checked: 'free', holdKg: 20, tag: 'Personal item only', rule: 'The small bag under the seat and the checked bag you added (10, 20 or 23 kg). The 10 kg cabin bag still needs Priority & 2 Cabin Bags.' }
    ], checked: 'October 2026'
  },
  'Delta': {
    carry: [56, 35, 23], carrySum: 114, holdSum: 157, holdOver: 203, holdKg: 22.7, maxKg: 45,
    overCost: 'Oversized bags (63 to 80 in) pay $200 extra each way within the U.S., Canada, Puerto Rico and the USVI.',
    overKgCost: 'Over 50 lb (22.7 kg) a bag pays $100 (51 to 70 lb) or $200 (71 to under 100 lb) each way within the U.S., Canada, Puerto Rico and the USVI.',
    heavyNote: 'Delta does not accept bags of 100 lb (45 kg) or more.',
    fares: [
      { k: 'dom', n: 'U.S. domestic Main / Comfort, no card or status', carry: 1, checked: 'paid', add: '$45 (1st bag) or $55 (2nd bag)', tag: 'Free', rule: '1 carry-on 22 x 14 x 9 in (45 linear inches in total) plus a personal item. Checked bags are paid each way.' },
      { k: 'status', n: 'Medallion status, Delta SkyMiles Amex card or military', carry: 1, checked: 'varies', tag: 'Free', rule: '1 carry-on plus a personal item. Free checked bags depend on your status or card.' },
      { k: 'intl', n: 'International flights', carry: 1, checked: 'varies', tag: 'Free', rule: '1 carry-on plus a personal item. First and second bag fees depend on the route and fare.' }
    ], checked: 'October 2026'
  },
  'SunExpress': {
    pers: [40, 30, 20], persWhere: 'Up to 4 kg, under the seat.', carry: [55, 40, 23], carryKg: 8, holdSum: 158, maxKg: 32,
    heavyNote: 'Bags of 23 to 32 kg count as heavy baggage; above 32 kg is not accepted.',
    noCarryMsg: 'SunLight includes only the underseat bag (40 x 30 x 20 cm, 4 kg). An 8 kg hand bag can be added.',
    noCarryCost: 'An 8 kg hand bag on SunLight is from EUR 14.99 when booked online; checking it at the airport costs EUR 40.',
    fares: [
      { k: 'light', n: 'SunLight', carry: 0, checked: 'paid', add: 'from EUR 19.99 for 5 kg online', tag: 'Personal item only', rule: '4 kg underseat bag, 30 x 40 x 20 cm. No checked bag.' },
      { k: 'value', n: 'SunValue', carry: 1, checked: 'free', tag: 'Free', rule: '1 hand bag up to 8 kg, 55 x 40 x 23 cm, and 20 kg checked on international flights (15 kg domestic).' },
      { k: 'eco', n: 'SunEco+', carry: 1, checked: 'free', tag: 'Free', rule: '1 hand bag up to 8 kg, 55 x 40 x 23 cm, and 20 or 30 kg checked on international flights by route group (15 kg domestic).' },
      { k: 'comf', n: 'SunComfort', carry: 1, checked: 'free', tag: 'Free', rule: '1 hand bag up to 8 kg, 55 x 40 x 23 cm, and 25 or 35 kg checked on international flights by route group (25 kg domestic).' }
    ], checked: 'October 2026'
  },
  'GOL': {
    pers: [43, 32, 22], persWhere: 'Up to 10 kg, under the seat.', carry: [55, 35, 25], carryKg: 12, holdDims: [80, 50, 28], holdKg: 23, maxKg: 23,
    heavyNote: 'A GOL checked bag is up to 23 kg.',
    noCarryMsg: 'This fare includes only the personal item under the seat (43 x 32 x 22 cm).',
    noCarryCost: 'On international flights with Basic the small bag can be bought: online more than 48 hours before takeoff from USD 40 to 89 by destination, and at the airport from USD 85 to 120.',
    fares: [
      { k: 'basic', n: 'Basic', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'Personal item 32 x 43 x 22 cm, 10 kg. No small bag on domestic flights and no checked bag.' },
      { k: 'light', n: 'Light', carry: 1, checked: 'paid', add: 'R$ 175-230 domestic, more than 48 hours ahead', tag: 'Free', rule: 'Personal item plus a small bag 55 x 35 x 25 cm, 12 kg. No checked bag.' },
      { k: 'classic', n: 'Classic / Flex', carry: 1, checked: 'free', tag: 'Free', rule: 'Personal item plus a small bag 55 x 35 x 25 cm, 12 kg, and the 1st checked bag up to 23 kg (80 x 50 x 28 cm).' },
      { k: 'prem', n: 'Premium Economy / INSIGNIA Business (international)', carry: 1, checked: 'free', tag: 'Free', rule: 'Personal item plus a small bag, and the 1st checked bag (1st and 2nd in INSIGNIA Business) up to 23 kg.' }
    ], checked: 'October 2026'
  },
  'EgyptAir': {
    carry: [55, 40, 23], carrySum: 118, carryKg: 8, holdSum: 158, maxKg: 32, varyRoute: true,
    fares: [
      { k: 'eco', n: 'Economy, international', carry: 1, checked: 'varies', tag: 'Free', rule: '1 hand luggage piece up to 8 kg and 118 cm in total (55 + 40 + 23 cm). Checked pieces follow the fare rules, up to 23 kg each.' },
      { k: 'dom', n: 'Domestic flights', carry: 1, checked: 'free', tag: 'Free', rule: '1 hand luggage piece up to 8 kg and 1 checked piece. Business has 2 hand luggage pieces.' },
      { k: 'biz', n: 'Business, international', carry: 2, checked: 'free', holdKg: 32, tag: 'Free', rule: '2 hand luggage pieces up to 8 kg and 118 cm in total, and 2 checked pieces up to 32 kg each (158 cm).' }
    ], checked: 'October 2026'
  },
  'Azul': {
    pers: [45, 35, 20], carry: [55, 35, 25], carryKg: 10, holdDims: [80, 50, 28], holdKg: 23, maxKg: 45,
    heavyNote: 'Azul accepts up to 45 kg per piece to or from Brazil, the U.S. and Latin America, and 32 kg in Europe; weight over 23 kg is charged as excess.',
    overCost: 'A bag over the size limit is charged as excess baggage: R$ 350 within Brazil, R$ 500 to or from Latin America, R$ 1,000 to or from the U.S. or Europe.',
    fares: [
      { k: 'azul', n: 'Azul fare', carry: 1, checked: 'varies', tag: 'Free', rule: '1 carry-on 55 x 35 x 25 cm, 10 kg, plus a personal item 45 x 35 x 20 cm. Checked bags depend on your Azul Fidelidade level.' },
      { k: 'mais', n: 'MaisAzul / Economy MaisAzul', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on plus a personal item, and at least 1 free checked bag up to 23 kg, 80 x 50 x 28 cm.' }
    ], checked: 'October 2026'
  }
  ,
  'Virgin Atlantic': {
    pers: [40, 30, 15], carry: [56, 36, 23], carryKg: 10, holdDims: [90, 75, 43], maxKg: 32, gate: 'GBP 65 for a bag over the allowance',
    heavyNote: 'Checked bags are up to 23 kg (32 kg in Upper Class).',
    fares: [
      { k: 'light', n: 'Economy Light', carry: 1, checked: 'paid', holdKg: 23, tag: 'Free', rule: '1 hand baggage bag up to 10 kg, 23 x 36 x 56 cm, plus an under-seat bag 40 x 30 x 15 cm. No checked bag; you can buy one.' },
      { k: 'classic', n: 'Economy Classic / Delight', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 hand baggage bag up to 10 kg plus an under-seat bag, and 1 checked bag up to 23 kg, 90 x 75 x 43 cm (2 bags on some routes).' },
      { k: 'prem', n: 'Premium', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 hand baggage bag up to 10 kg plus an under-seat bag, and 2 checked bags up to 23 kg each.' },
      { k: 'upper', n: 'Upper Class', carry: 2, carryKg: 12, checked: 'free', holdKg: 32, tag: 'Free', rule: 'Up to 2 hand baggage bags (12 kg for one, 16 kg combined for two) plus an under-seat bag, and 2 checked bags up to 32 kg each.' }
    ], checked: 'October 2026'
  },
  'Hawaiian Airlines': {
    carry: [56, 36, 23], carrySum: 114, holdSum: 157.5, holdOver: 292, holdKg: 22.7, maxKg: 45,
    overCost: 'An oversize bag (63 to 115 in) pays $200 each way on North America flights ($35 within Hawaii).',
    overKgCost: 'Over 50 lb (22.7 kg) a bag pays $100 (51 to 70 lb) or $200 (71 to 100 lb) on North America flights ($35 and $70 within Hawaii).',
    heavyNote: 'Hawaiian does not take bags over 100 lb (45 kg).',
    fares: [
      { k: 'na', n: 'Main Cabin, North America', carry: 1, checked: 'paid', add: '$45 (1st bag) or $55 (2nd bag)', tag: 'Free', rule: '1 carry-on 22 x 14 x 9 in (45 linear inches) plus a personal item. Checked bags are paid.' },
      { k: 'hi', n: 'Flights wholly within Hawaii', carry: 1, checked: 'paid', add: '$30 (1st bag) or $40 (2nd bag)', tag: 'Free', rule: '1 carry-on plus a personal item. Checked bags are paid.' },
      { k: 'first', n: 'First Class, North America', carry: 1, checked: 'free', holdKg: 31.8, tag: 'Free', rule: '1 carry-on plus a personal item, and 2 checked bags up to 70 lb (32 kg) free.' },
      { k: 'asia', n: 'Main Cabin to Asia or Oceania', carry: 1, checked: 'free', tag: 'Free', rule: '1 carry-on plus a personal item, and the first 2 checked bags free (up to 50 lb each).' },
      { k: 'eu', n: 'Main Cabin to Europe', carry: 1, checked: 'free', tag: 'Free', rule: '1 carry-on plus a personal item, and the 1st checked bag free; the 2nd is $100.' }
    ], checked: 'October 2026'
  },
  'WestJet': {
    pers: [41, 33, 15], carry: [56, 36, 23], holdSum: 158, holdOver: 203, holdKg: 23, maxKg: 45,
    overCost: 'A bag of 158 to 203 cm in combined dimensions is charged as oversize.',
    overKgCost: 'A bag over 23 kg (51 lb) and up to 45 kg is charged as overweight (32 kg to or from Europe).',
    noCarryMsg: 'UltraBasic includes only a personal item (41 x 33 x 15 cm), except on flights to and from Europe and Asia.',
    noCarryCost: 'At the gate an UltraBasic carry-on is checked with a checked baggage fee plus a service fee.',
    fares: [
      { k: 'ultra', n: 'UltraBasic (Canada and the U.S.)', carry: 0, checked: 'paid', add: '$55-65 prepaid for the 1st bag', tag: 'Personal item only', rule: 'Personal item only. A carry-on is allowed on flights to and from Europe and Asia.' },
      { k: 'econo', n: 'Econo / Member Exclusive', carry: 1, checked: 'paid', add: '$45-53 prepaid for the 1st bag', tag: 'Free', rule: '1 carry-on 56 x 36 x 23 cm plus a personal item. Checked bags are paid.' },
      { k: 'flex', n: 'EconoFlex', carry: 1, checked: 'free', tag: 'Free', rule: '1 carry-on plus a personal item, and the 1st checked bag at no fee.' },
      { k: 'prem', n: 'Premium / Business', carry: 1, checked: 'free', tag: 'Free', rule: '1 carry-on plus a personal item, and the 1st and 2nd checked bags at no fee.' }
    ], checked: 'October 2026'
  },
  'Volaris': {
    pers: [45, 35, 20], carry: [55, 40, 25], carryKg: 10, holdSum: 158, maxKg: 45,
    heavyNote: 'The most Volaris takes per bag is 45 kg, with overweight fees at the airport.',
    noCarryMsg: 'This fare includes only the personal item (35 x 45 x 20 cm). A carry-on is an add-on.',
    noCarryCost: 'A carry-on on Zero and Basic costs up to $102 when booking and up to $168-180 at the airport.',
    fares: [
      { k: 'zero', n: 'Zero', carry: 0, checked: 'paid', add: 'up to $180 when booking', tag: 'Personal item only', rule: 'Personal item only. No carry-on and no checked bag.' },
      { k: 'basic', n: 'Basic', carry: 0, checked: 'free', holdKg: 15, tag: 'Personal item only', rule: 'Personal item and 1 checked bag up to 15 kg (158 cm in total). No carry-on.' },
      { k: 'plus', n: 'Plus', carry: 1, checked: 'free', holdKg: 25, tag: 'Free', rule: 'Personal item plus a carry-on 55 x 40 x 25 cm up to 10 kg, and 1 checked bag up to 25 kg (158 cm in total).' }
    ], checked: 'October 2026'
  },
  'ANA': {
    pers: [40, 30, 20], carry: [55, 40, 25], carrySum: 115, carryKg: 10, kgNote: 'The 10 kg limit covers your carry-on and personal item together.', holdSum: 158, holdOver: 292, maxKg: 32,
    overCost: 'A bag over 158 cm counts as excess baggage; check the fee for your route on ana.co.jp.',
    heavyNote: 'A free checked bag is up to 23 kg, or 32 kg in the higher cabins.', varyRoute: true,
    fares: [
      { k: 'eco', n: 'Economy (international)', carry: 1, checked: 'varies', holdKg: 23, tag: 'Free', rule: '1 carry-on 55 x 40 x 25 cm and a personal item 40 x 30 x 20 cm, 10 kg in total. 0 to 2 free checked pieces of 23 kg depending on the fare.' },
      { k: 'prem', n: 'Premium Economy', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on and a personal item, 10 kg in total, and 1 to 2 free checked pieces of 23 kg.' },
      { k: 'biz', n: 'Business / First', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 carry-on and a personal item, 10 kg in total, and 2 to 3 free checked pieces of 32 kg.' }
    ], checked: 'October 2026'
  },
  'Austrian': {
    pers: [40, 30, 15], carry: [55, 40, 23], carryKg: 8, holdSum: 158, holdOver: 292, maxKg: 32,
    overCost: 'A bag of 158 to 292 cm counts as excess baggage.',
    heavyNote: 'Austrian does not accept bags over 32 kg at check-in.', varyRoute: true,
    noCarryMsg: 'Economy Basic on short and medium-haul flights includes only the personal item (40 x 30 x 15 cm).',
    fares: [
      { k: 'basic', n: 'Economy Basic (short and medium-haul)', carry: 0, checked: 'varies', tag: 'Personal item only', rule: 'Personal item 40 x 30 x 15 cm only. HON Circle, Senator and Star Alliance Gold members bring one carry-on free.' },
      { k: 'std', n: 'Economy Light, Comfort, Flex and long-haul Economy', carry: 1, checked: 'varies', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 8 kg, 55 x 40 x 23 cm, plus a personal item. Checked baggage depends on the fare.' },
      { k: 'biz', n: 'Business / First', carry: 2, checked: 'varies', holdKg: 32, tag: 'Free', rule: '2 carry-on items up to 8 kg, 55 x 40 x 23 cm, plus a personal item. Checked baggage up to 32 kg in Business.' }
    ], checked: 'October 2026'
  },
  'TAP Air Portugal': {
    pers: [40, 30, 15], persWhere: 'Up to 2 kg, under the seat.', carry: [55, 40, 25], carryKg: 10, holdSum: 158, maxKg: 32,
    heavyNote: 'A bag over 32 kg travels as cargo.', varyRoute: true,
    fares: [
      { k: 'eco', n: 'Economy', carry: 1, checked: 'varies', holdKg: 23, tag: 'Free', rule: '1 hand bag up to 10 kg, 55 x 40 x 25 cm, plus a personal item 40 x 30 x 15 cm, 2 kg. 1 or 2 checked bags of 23 kg depending on fare and route.' },
      { k: 'biz', n: 'Business', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 hand bag up to 10 kg plus a personal item, and 2 checked bags up to 32 kg each.' }
    ], checked: 'October 2026'
  },
  'Brussels Airlines': {
    pers: [40, 30, 15], carry: [55, 40, 23], carryKg: 8, holdSum: 158, maxKg: 32, varyRoute: true,
    heavyNote: 'A checked bag is 23 kg per piece, or 32 kg in the cabins that allow it.',
    noCarryMsg: 'Economy Basic on short and medium-haul flights includes only the personal item (40 x 30 x 15 cm).',
    fares: [
      { k: 'basic', n: 'Economy Basic (short and medium-haul)', carry: 0, checked: 'varies', tag: 'Personal item only', rule: 'Personal item 40 x 30 x 15 cm only.' },
      { k: 'std', n: 'Other Economy fares and higher cabins', carry: 1, checked: 'varies', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 8 kg, 55 x 40 x 23 cm, plus a personal item. Higher cabins may bring a second carry-on item; checked bags depend on the fare.' }
    ], checked: 'October 2026'
  },
  'Air Europa': {
    pers: [40, 30, 15], persWhere: 'A small handbag or backpack, under the seat in front.', carry: [55, 35, 25], carryKg: 10, kgNote: 'Business: 2 bags, 14 kg in total.',
    holdSum: 158, holdOver: 250, overCost: 'Over 158 cm adds a surcharge; bags up to 250 cm are arranged with Customer Service.', maxKg: 32,
    heavyNote: 'A checked bag is 23 kg, or 32 kg in Business.',
    fares: [
      { k: 'eco', n: 'Economy', carry: 1, checked: 'varies', holdKg: 23, tag: 'Free', rule: '1 hand luggage bag up to 10 kg, 55 x 35 x 25 cm, plus a small bag 40 x 30 x 15 cm. A checked bag of 23 kg depends on your fare.' },
      { k: 'biz', n: 'Business', carry: 1, checked: 'free', holdKg: 32, carryKg: 14, tag: 'Free', rule: '2 hand luggage bags, 14 kg in total, 55 x 35 x 25 cm, plus a small bag. Checked bags up to 32 kg.' }
    ], checked: 'October 2026'
  },
  'Ethiopian Airlines': {
    carry: [55, 40, 23], carryKg: 7, holdSum: 158, maxKg: 32, varyRoute: true,
    heavyNote: 'Standard weight is 23 kg per bag, and 32 kg where the route allows it.',
    fares: [
      { k: 'eco', n: 'Economy', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on piece up to 7 kg, 23 x 40 x 55 cm, plus a laptop, books, a purse or a tablet up to 3 kg. 2 checked pieces of 23 kg on most routes.' },
      { k: 'biz', n: 'Business', carry: 2, checked: 'free', tag: 'Free', rule: '2 carry-on pieces of 7 kg each, plus a laptop, books, a purse or a tablet up to 3 kg. 2 or 3 checked bags depending on the route.' }
    ], checked: 'October 2026'
  },
  'Avianca': {
    pers: [45, 35, 20], carry: [55, 35, 25], carryKg: 10, holdSum: 158, maxKg: 32,
    heavyNote: 'A checked bag is 23 kg in Economy and 32 kg in Business.',
    fares: [
      { k: 'light', n: 'Light (international)', carry: 1, checked: 'paid', tag: 'Free', rule: '1 carry-on bag up to 10 kg plus a personal item. No checked bag.' },
      { k: 'classic', n: 'Classic', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Carry-on and personal item, plus 1 checked bag of 23 kg.' },
      { k: 'biz', n: 'Business Classic', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: 'Carry-on and personal item, plus 2 checked bags of 32 kg.' }
    ], checked: 'October 2026'
  },
  'Asiana': {
    pers: [40, 30, 20], persWhere: 'Under the seat in front.', carrySum: 115, carryKg: 10, holdSum: 158, maxKg: 32,
    heavyNote: 'A checked bag is 23 kg in Economy and 32 kg in Business.', varyRoute: true,
    fares: [
      { k: 'ecous', n: 'Economy, U.S. routes', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on, three sides up to 115 cm, 10 kg, plus a personal item. 2 checked bags of 23 kg.' },
      { k: 'ecoro', n: 'Economy, other international routes', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on, three sides up to 115 cm, 10 kg, plus a personal item. 1 checked bag of 23 kg.' },
      { k: 'biz', n: 'Business', carry: 2, checked: 'free', holdKg: 32, tag: 'Free', rule: '2 carry-on bags of 10 kg, three sides up to 115 cm each, plus a personal item. 2 checked bags of 32 kg.' }
    ], checked: 'October 2026'
  },
  'Vueling': {
    pers: [40, 30, 20], carry: [55, 40, 20], carryKg: 10, holdSum: 158, maxKg: 32,
    heavyNote: 'Over the weight you bought, extra kilos cost EUR 12 each at the airport, up to 32 kg per bag.',
    gate: 'EUR 60 to 75 for an underseat bag over the limit, EUR 110 to 140 for a piece over 55 x 40 x 20 cm',
    noCarryMsg: 'This fare includes only the underseat bag (40 x 30 x 20 cm). The overhead bag is an add-on.',
    noCarryCost: 'The overhead bag can be added online. At the gate, a piece over the limit is checked for EUR 110 to 140.',
    fares: [
      { k: 'light', n: 'Fly Light', carry: 0, checked: 'paid', add: 'from EUR 10 online for 15 kg', tag: 'Personal item only', rule: 'Underseat bag 40 x 30 x 20 cm only. Overhead bag and checked bag cost extra.' },
      { k: 'fly', n: 'Fly (overhead bag or a checked bag)', carry: 1, checked: 'varies', holdKg: 25, tag: 'Free', rule: 'Underseat bag, plus your choice of the overhead bag 55 x 40 x 20 cm, 10 kg, or a 25 kg checked bag.' },
      { k: 'pro', n: 'Fly Pro', carry: 1, checked: 'paid', add: 'from EUR 10 online for 15 kg', tag: 'Free', rule: 'Underseat bag plus the overhead bag 55 x 40 x 20 cm, 10 kg. Checked bag costs extra.' },
      { k: 'grande', n: 'Fly Grande', carry: 1, checked: 'free', holdKg: 25, tag: 'Free', rule: 'Underseat bag, overhead bag 55 x 40 x 20 cm, 10 kg, and 1 checked bag of 25 kg.' }
    ], checked: 'October 2026'
  },
  'Pegasus': {
    pers: [40, 30, 15], persWhere: 'Up to 3 kg, under the seat in front.', carry: [55, 40, 23], carryKg: 8, varyRoute: true,
    gate: 'EUR 50 per extra or oversize piece at boarding',
    noCarryMsg: 'The Light Package includes only the underseat bag (40 x 30 x 15 cm). A cabin bag is an add-on.',
    noCarryCost: 'A cabin bag can be added when the flight has a cabin bag limit. At boarding, a piece over the limit costs EUR 50 and goes in the hold.',
    fares: [
      { k: 'light', n: 'Light (international and North Cyprus)', carry: 0, checked: 'paid', add: 'check-in baggage can be added from 12 kg on flypgs.com', tag: 'Personal item only', rule: 'One underseat bag 40 x 30 x 15 cm, 3 kg. No cabin bag and no checked bag.' },
      { k: 'saver', n: 'Saver, Saver Plus or Comfort Flex (international and North Cyprus)', carry: 1, checked: 'free', holdKg: 20, tag: 'Free', rule: 'Underseat bag, a cabin bag 55 x 40 x 23 cm up to 8 kg, and a 20 kg check-in allowance.' },
      { k: 'dom', n: 'Domestic flights, every package', carry: 1, checked: 'varies', tag: 'Free', rule: 'One cabin bag 55 x 40 x 23 cm is included in every package. The checked allowance depends on the package.' }
    ], checked: 'December 2026'
  },
  'Kenya Airways': {
    pers: [40, 30, 15], persWhere: 'Handbag, backpack, briefcase, camera or laptop bag.', carry: [55, 35, 25], carryKg: 10, kgNote: 'Economy cabin weight is 12 kg on flights to or from the EU, US and UK, and 10 kg on other routes.',
    holdSum: 158, maxKg: 32, varyRoute: true, heavyNote: 'A checked piece is 23 kg in Economy and 32 kg in Business, depending on the route.',
    fares: [
      { k: 'eco', n: 'Economy', carry: 1, checked: 'varies', holdKg: 23, tag: 'Free', rule: '1 cabin piece plus 1 accessory. 1 or 2 checked pieces of 23 kg, depending on the route.' },
      { k: 'biz', n: 'Business', carry: 2, checked: 'varies', holdKg: 32, tag: 'Free', rule: '2 cabin pieces, 18 kg in total, plus 1 accessory. 1 or 2 checked pieces of 32 kg, depending on the route.' }
    ], checked: 'December 2026'
  },
  'South African Airways': {
    pers: [40, 30, 10], persWhere: 'A small handbag or slimline laptop bag.', carry: [56, 36, 23], carryKg: 8, holdSum: 158, maxKg: 32, varyRoute: true,
    heavyNote: 'A bag over 32 kg must be checked in as cargo and is charged the SAA cargo rate.',
    fares: [
      { k: 'eco', n: 'Economy', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 hand bag up to 8 kg, 56 x 36 x 23 cm, plus a small handbag. 1 checked piece of 23 kg; some routes give 2 or 3 pieces.' },
      { k: 'biz', n: 'Business', carry: 2, checked: 'free', holdKg: 32, tag: 'Free', rule: '2 hand bags up to 8 kg each, 56 x 36 x 23 cm, plus a small handbag. 2 checked pieces of 32 kg.' }
    ], checked: 'December 2026'
  },
  'Israir': {
    pers: [40, 30, 20], persWhere: 'Under the seat in front.', carry: [55, 40, 25], carryKg: 10, varyRoute: true,
    gate: 'a bag over the limit is sent to the hold and charged as checked baggage',
    noCarryMsg: 'International tickets include only the personal item (40 x 30 x 20 cm). The trolley is an add-on.',
    noCarryCost: 'A trolley costs $30 each way when bought in advance. Cabin space is limited to about 50 bags per flight.',
    fares: [
      { k: 'intl', n: 'International (3-digit flight numbers)', carry: 0, checked: 'paid', add: '$65 each way for the first bag, booked online', tag: 'Personal item only', rule: 'Personal item 40 x 30 x 20 cm only. Trolley and checked bag cost extra.' },
      { k: 'nyeco', n: 'New York, Economy', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Personal item, 1 carry-on and 1 checked bag of 23 kg.' },
      { k: 'nybiz', n: 'New York, Business', carry: 2, checked: 'free', holdKg: 32, tag: 'Free', rule: 'Personal item, 2 carry-ons and 2 checked bags of 32 kg.' },
      { k: 'dom', n: 'Domestic', carry: 1, checked: 'paid', add: '20 NIS each way for the first bag', tag: 'Free', rule: 'Personal item and a free trolley. First checked bag of 23 kg costs extra.' }
    ], checked: 'December 2026'
  },
  'Arkia': {
    pers: [40, 30, 20], persWhere: 'Under the seat in front or in the compartment above.', carry: [56, 45, 25], carryKg: 8, varyRoute: true,
    gate: 'a bag over the cabin limit is sent to the hold and charged as checked baggage',
    noCarryMsg: 'This ticket includes only the hand bag (40 x 30 x 20 cm) unless your reservation says the trolley is included.',
    noCarryCost: 'A bag over the cabin size or weight limit is sent to the hold and charged as checked baggage.',
    fares: [
      { k: 'intl', n: 'International (most flights)', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'Hand bag 40 x 30 x 20 cm. Trolley and checked bag are not included unless your reservation says so.' },
      { k: 'us', n: 'Flights to the U.S.', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Hand bag, an 8 kg trolley (tickets ordered from 21 February 2025) and 1 checked bag of 23 kg.' },
      { k: 'dom', n: 'Domestic', carry: 0, checked: 'varies', holdKg: 20, tag: 'Personal item only', rule: 'Hand bag 40 x 30 x 20 cm. Trolley and checked bag are included only on a ticket bought at the maximum regulated price; no bag over 20 kg.' }
    ], checked: 'December 2026'
  },
  'Eurowings': {
    pers: [40, 30, 25], persWhere: 'Laptop bag, purse or small backpack.', carry: [55, 40, 23], carryKg: 8, maxKg: 32,
    heavyNote: 'A checked bag is up to 23 kg, or up to 32 kg on BIZclass and with the 32 kg bag option.',
    gate: 'on full flights a cabin bag may be checked, free if it meets the size and weight limits',
    noCarryMsg: 'Basic includes only the small underseat bag (40 x 30 x 25 cm). The large cabin bag is an add-on.',
    noCarryCost: 'The large cabin bag can be booked as an add-on, from EUR 21 depending on the route.',
    fares: [
      { k: 'basic', n: 'Basic', carry: 0, checked: 'paid', add: 'from EUR 18 for 23 kg, booked online', tag: 'Personal item only', rule: 'Small underseat bag 40 x 30 x 25 cm only. Cabin bag and checked bag cost extra.' },
      { k: 'smart', n: 'Smart', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: 'Underseat bag, a large cabin bag 55 x 40 x 23 cm up to 8 kg, and 1 checked bag of 23 kg.' },
      { k: 'biz', n: 'BIZclass', carry: 2, checked: 'free', holdKg: 32, tag: 'Free', rule: 'Underseat bag, 2 large cabin bags, and 2 checked bags of 32 kg.' }
    ], checked: 'December 2026'
  },
  'Philippine Airlines': {
    pers: [45, 35, 20], persWhere: 'A laptop with case, or another listed personal item.', carry: [56, 36, 23], carryKg: 7, maxKg: 32, varyRoute: true,
    heavyNote: 'A single checked piece should weigh no more than 32 kg.',
    fares: [
      { k: 'us', n: 'United States, Economy', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 7 kg, 56 x 36 x 23 cm, plus a personal item. 2 checked pieces of 23 kg.' },
      { k: 'usbiz', n: 'United States, Business', carry: 1, checked: 'free', holdKg: 32, tag: 'Free', rule: '1 carry-on up to 7 kg plus a personal item. 2 checked pieces of 32 kg.' },
      { k: 'asia', n: 'Asia and other routes', carry: 1, checked: 'varies', tag: 'Free', rule: '1 carry-on up to 7 kg plus a personal item. The checked allowance is a weight that depends on the destination and fare.' }
    ], checked: 'December 2026'
  },
  'El Al': {
    carry: [56, 45, 25], carrySum: 115, carryKg: 8, kgNote: 'Gold and Platinum frequent flyers 12 kg; Business 16 kg.', varyRoute: true,
    heavyNote: 'Economy checked pieces are up to 23 kg each; Business up to 32 kg.',
    fares: [
      { k: 'lite', n: 'Economy Lite', carry: 1, checked: 'paid', tag: 'Free', rule: '1 hand piece up to 8 kg, 56 x 45 x 25 cm, 115 cm in total. A 23 kg checked bag is paid on Lite.' },
      { k: 'classic', n: 'Economy Classic or Flex', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 hand piece up to 8 kg, 56 x 45 x 25 cm, and 1 checked bag of 23 kg.' },
      { k: 'prem', n: 'Premium', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 hand piece plus a laptop, and 2 checked bags of 23 kg.' },
      { k: 'biz', n: 'Business', carry: 1, checked: 'free', holdKg: 32, carryKg: 16, tag: 'Free', rule: '1 hand piece up to 16 kg plus a laptop, and 2 checked bags of 32 kg.' }
    ], checked: 'December 2026'
  },
  'United': {
    pers: [43, 25, 22], persWhere: 'Purse, backpack or laptop bag, under the seat in front.', carry: [56, 35, 23], holdSum: 158, holdOver: 292,
    overCost: 'A bag over 62 in (158 cm) is charged as oversized. United does not accept anything over 115 in (292 cm).', maxKg: 32, varyRoute: true,
    heavyNote: 'Economy and Premium Economy bags are 50 lb (23 kg); Business, First, Polaris and Premier members 70 lb (32 kg). United does not accept a bag over 100 lb (45 kg).',
    gate: 'a carry-on checked on a Basic Economy ticket costs from $50 in the lobby and $75 at the gate',
    noCarryMsg: 'Basic Economy includes only a personal item. A carry-on is checked for a fee.',
    noCarryCost: 'A carry-on checked on Basic Economy starts at $50 in the airport lobby and $75 at the gate.',
    fares: [
      { k: 'basic', n: 'Basic Economy', carry: 0, checked: 'paid', tag: 'Personal item only', rule: 'Personal item only. A carry-on is checked for a fee, and so is any checked bag.' },
      { k: 'eco', n: 'Economy and Premium Economy', carry: 1, checked: 'varies', holdKg: 23, tag: 'Free', rule: '1 carry-on 56 x 35 x 23 cm plus a personal item. Whether a checked bag is free depends on your ticket, route and MileagePlus status.' },
      { k: 'biz', n: 'Business, First and Polaris', carry: 1, checked: 'varies', holdKg: 32, tag: 'Free', rule: '1 carry-on 56 x 35 x 23 cm plus a personal item. Checked bags up to 32 kg; the free number depends on route and status.' }
    ], checked: 'December 2026'
  },
  'Middle East Airlines': {
    carrySum: 115, carryKg: 10, varyRoute: true,
    heavyNote: 'Checked figures come from an unofficial guide: Economy pieces of 23 kg, Business pieces of 30 kg, on the piece system.',
    fares: [
      { k: 'all', n: 'Economy and Business', carry: 1, checked: 'varies', tag: 'Free', rule: '1 piece of hand baggage up to 10 kg, three sides adding up to no more than 115 cm. Checked baggage depends on your route (piece or weight system).' }
    ], checked: 'December 2026'
  }
,
  'Cathay Pacific': {
    pers: [40, 30, 15], persWhere: 'A small handbag, laptop bag, small backpack or camera bag.', carry: [56, 36, 23], carryKg: 7, varyRoute: true,
    heavyNote: 'Checked allowance depends on your cabin, route and Cathay membership tier; use the Cathay baggage calculator.',
    fares: [
      { k: 'eco', n: 'Economy (Light, Essential, Flex)', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 cabin bag up to 7 kg, 56 x 36 x 23 cm, plus 1 small item. Light: 1 checked piece of 23 kg. Essential and Flex: 2 checked pieces of 23 kg each.' }
    ], checked: 'December 2026'
  },
  'Copa Airlines': {
    pers: [43, 25, 22], persWhere: 'Must fit under the seat in front of you.', carry: [56, 36, 26], carryKg: 10, varyRoute: true,
    heavyNote: 'Checked bags on Main Cabin fares are 23 kg each.',
    fares: [
      { k: 'basic', n: 'Economy Basic', carry: 1, checked: 'paid', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 10 kg plus a personal item. No checked bag included; the first and second bag of 23 kg each cost extra.' },
      { k: 'classic', n: 'Economy Classic', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 10 kg plus a personal item. 1 checked bag of 23 kg.' },
      { k: 'full', n: 'Economy Full', carry: 1, checked: 'free', holdKg: 23, tag: 'Free', rule: '1 carry-on up to 10 kg plus a personal item. 2 checked bags of 23 kg each.' }
    ], checked: 'December 2026'
  },
  'Gulf Air': {
    carry: [45, 40, 30], carryKg: 6, maxKg: 32, holdSum: 158, varyRoute: true,
    heavyNote: 'Falcon Gold (Business) passengers may bring a larger bag of 55 x 40 x 30 cm and 9 kg. Checked allowance depends on fare, Falconflyer status and destination; use the Gulf Air baggage calculator.',
    fares: [
      { k: 'eco', n: 'Economy', carry: 1, checked: 'varies', tag: 'Free', rule: '1 cabin bag up to 6 kg, 45 x 40 x 30 cm. Checked bags depend on your fare family, Falconflyer status and destination; no bag over 32 kg or 158 cm.' }
    ], checked: 'December 2026'
  }
};
