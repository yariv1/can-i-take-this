/* Airline "Baggage fees" tab: one page per airline, /airline/<slug>/baggage-fees/.
   Layout = DESIGN_SYSTEM.md components only (verdict card, chips, bd tables, 8.2 callout, open quick answers, sources),
   approved as a mockup by the user 2026-12-27.
   EVERY figure here is copied from the airline's already-verified entry in baggage_detail*.js (read from the airline's own pages).
   No new numbers: if a price is not in that entry it is shown as "Not listed", never guessed.
   Add an airline = add a key below (slug) and the tab + page appear on the next build. */
const BD = require('./baggage_detail.js');
const { CSS, table, esc } = BD;

const WARN = '<path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>';
const EXTRA_CSS = '<style>.callout{display:flex;gap:.85em;background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--accent);border-radius:0 12px 12px 0;padding:1em 1.1em;margin:1.6em 0}.callout-icon{font-size:1.2rem;flex:none;line-height:1.4}.callout ul{margin:.5em 0 0;padding-left:1.25em}.callout li{margin:.75em 0;font-weight:300}.callout p{margin:0;font-weight:300}.callout strong{font-weight:600}.bd-sec li{margin:.75em 0}.fee-filter{margin:.6em 0 .2em}.fee-row[hidden]{display:none}</style>';
const FILTER_JS = '<script>(function(){var c=document.querySelectorAll(".fee-filter .chip"),r=document.querySelectorAll(".fee-row");c.forEach(function(b){b.addEventListener("click",function(){c.forEach(function(x){x.classList.remove("on")});b.classList.add("on");var f=b.getAttribute("data-f");r.forEach(function(t){t.hidden=!(f==="all"||t.getAttribute("data-g")===f)})})})})();</script>';

const PAGES = {

  'wizz-air': {
    ttl: 'Wizz Air Baggage Fees 2026: Cabin, Checked, Excess',
    desc: 'Wizz Air baggage fees 2026: what a trolley bag, a 10 to 32 kg checked bag, excess weight and sports equipment cost online and at the airport.',
    verdict: { label: 'Cabin bag free, checked bag paid', sub: 'Baggage fees' },
    route: 'PER PASSENGER, PER FLIGHT',
    headline: 'Wizz Air baggage fees 2026: what each bag costs.',
    intro: 'The basic fare includes one 40 x 30 x 20 cm bag under the seat. A checked bag of 10 to 32 kg costs from €0.00 to €138.00 online, depending on the weight, the season and how you pay. The same bag at the airport costs more.',
    h2: '💶 Wizz Air baggage fees',
    lead: 'Wizz Air\'s own prices per passenger and per flight. The exact price depends on your date, route and how you pay.',
    head: ['Bag or item', 'Booked in advance', 'At the airport'],
    filters: [['cabin', 'Cabin bag'], ['checked', 'Checked bag'], ['extras', 'Extras']],
    rows: [
      ['cabin', 'Trolley bag with WIZZ Priority (55 × 40 × 23 cm, 10 kg)', '€13.00 - €57.50', '€65.00 - €75.00'],
      ['cabin', 'Cabin bag over the free size', '-', '€55.00 - €65.00'],
      ['checked', 'Checked bag, up to 10 kg', '€0.00 - €115.00', 'Not listed'],
      ['checked', 'Checked bag, up to 20 kg', '€0.00 - €122.00', '€70.00 - €80.00'],
      ['checked', 'Checked bag, up to 26 kg', '€0.00 - €130.00', 'Not listed'],
      ['checked', 'Checked bag, up to 32 kg', '€0.00 - €138.00', 'Not listed'],
      ['extras', 'Sports equipment, per bag', '€55.00 - €65.00', '€70.00'],
      ['extras', 'Excess weight, per kg', '-', '€13.00 - €15.00']
    ],
    note: 'Not listed: Wizz Air\'s fee page gives no airport price for that bag. Low-season prices start at €0.00 because some bundles include the bag.',
    sections: [
      { h: '🧳 Checked bag price by season', p: 'Online prices per bag and per flight. High season in 2026 and early 2027: 21 March to 20 April 2026, 12 June to 30 September 2026 and 15 December 2026 to 10 January 2027.',
        table: { head: ['Checked bag', 'Low season', 'High season'], rows: [
          ['Up to 10 kg', '€0.00 - €105.50', '€2.00 - €115.00'], ['Up to 20 kg', '€0.00 - €112.50', '€2.00 - €122.00'],
          ['Up to 26 kg', '€0.00 - €120.50', '€3.00 - €130.00'], ['Up to 32 kg', '€0.00 - €128.50', '€4.00 - €138.00']] } }
    ],
    tips: [
      'Buy the bag online before the airport. A 20 kg bag added at the airport costs €70.00 - €80.00, and the overweight charge is €13.00 - €15.00 per kg.',
      'WIZZ Go and WIZZ Plus include one checked bag in the flight price.',
      'Each passenger may buy only one 10 kg bag. Up to six checked bags are allowed, and any beyond the first three are paid at the airport.',
      'At some airports the baggage fee can only be paid by card, for example Paris Beauvais, Cologne, Milan Malpensa, Pisa and Oslo Sandefjord Torp.'
    ],
    faq: [
      ['How much does a Wizz Air checked bag cost?', 'Online prices run from €0.00 to €138.00 per bag depending on the weight (10, 20, 26 or 32 kg), the season and how you pay. A 20 kg bag added at the airport costs €70.00 - €80.00.'],
      ['How much is Wizz Air excess baggage?', 'At the airport a surcharge of €13.00 - €15.00 per kg applies to overweight bags, so it is much cheaper to buy the right weight online.'],
      ['Does Wizz Air charge for a cabin bag?', 'One 40 x 30 x 20 cm bag under the seat is free. A cabin bag over that size costs €55.00 - €65.00 at the airport, and the 55 x 40 x 23 cm trolley bag needs WIZZ Priority.']
    ]
  },

  'ryanair': {
    ttl: 'Ryanair Baggage Fees 2026: Cabin, Checked, Excess',
    desc: 'Ryanair baggage fees 2026: what a 10 kg cabin bag, a 10, 20 or 23 kg checked bag, excess weight, gate bags and sports equipment cost.',
    verdict: { label: 'Small bag free, everything else paid', sub: 'Baggage fees' },
    route: 'PER PASSENGER, PER FLIGHT',
    headline: 'Ryanair baggage fees 2026: what each bag costs.',
    intro: 'Every fare includes one small bag of 40 x 30 x 20 cm under the seat. A 10 kg cabin bag and checked bags of 10, 20 or 23 kg are paid add-ons, and they cost more after booking or at the airport than when you book.',
    h2: '💶 Ryanair baggage fees',
    lead: 'Prices from Ryanair\'s own pages, per bag and per flight. Ryanair says the price depends on the route and the travel dates.',
    head: ['Bag or item', 'When booking', 'After booking or at the airport'],
    filters: [['cabin', 'Cabin bag'], ['checked', 'Checked bag'], ['extras', 'Extras']],
    rows: [
      ['cabin', 'Priority & 2 Cabin Bags (small bag plus 10 kg bag of 55 x 40 x 20 cm)', '€/£12.49 - €/£36', '€/£19.99 - €/£45.50'],
      ['cabin', 'Cabin bag too big for the sizer, placed in the hold at the gate', '-', '€/£70 - €/£75'],
      ['checked', '10 kg check-in bag', '€/£10.49 - €/£44.99', '€/£24 - €/£75'],
      ['checked', '20 kg check-in bag (up to 3 bags)', '€/£21.49 - €/£59.99', '€/£39.99 - €/£75'],
      ['checked', '23 kg check-in bag (1 bag)', '€/£28.99 - €/£80.99', '€/£54 - €/£97'],
      ['extras', 'Excess weight, per extra kilo', '-', '€/£13'],
      ['extras', 'Sports equipment, up to 20 kg', '€/£40', '€/£45'],
      ['extras', 'Ski equipment, 20 kg', '€/£45', '€/£50'],
      ['extras', 'Golf clubs, 20 kg', '€/£40', '€/£50'],
      ['extras', 'Large sports item, up to 20 kg', '€/£60', '€/£70'],
      ['extras', 'Bike, up to 30 kg', '€/£60', '€/£75'],
      ['extras', 'Musical instrument, up to 20 kg', '€/£60', '€/£75']
    ],
    note: 'Equipment is charged per item and per one-way flight.',
    sections: [
      { h: '⚖️ When a bag breaks the limits', p: 'Ryanair charges extra when a bag is too heavy or too big, and the fee is higher at the airport than online.',
        table: { head: ['Situation', 'What Ryanair says'], rows: [
          ['Check-in bag over its weight (10, 20 or 23 kg)', 'Excess weight fee of €/£13 per extra kilo at the airport, call centre or kiosk'],
          ['Cabin bag over 55 x 40 x 20 cm', 'Refused at the gate or, where available, placed in the hold for €/£70 - €/£75'],
          ['10 kg check-in bag brought to the gate by a non-priority passenger', 'Refused or, where available, placed in the hold for €/£46 - €/£75'],
          ['Any single item over 32 kg, or combined dimensions over 80 x 120 x 120 cm', 'Not accepted for safety reasons']] } }
    ],
    tips: [
      'Add the bag when you book. A 10 kg check-in bag is €/£10.49 - €/£44.99 when booking and €/£24 - €/£75 after booking or at the airport.',
      'Without a bag booked, a 20 kg bag at the airport bag drop desk is €/£59.99, and a 10 kg bag is €/£35.99 for a non-priority passenger.',
      'Bag pooling is allowed between passengers with check-in bags on the same reservation: with two 20 kg bags one can weigh 15 kg and the other 25 kg, as long as no bag weighs more than 32 kg.',
      'Excess baggage cannot be bought online on flights from certain airports, including Milan Bergamo, Dublin, Edinburgh, Manchester and London Stansted. There you pay at the check-in desk.'
    ],
    faq: [
      ['How much does a Ryanair checked bag cost?', 'When booking, €/£10.49 for a 10 kg bag up to €/£80.99 for a 23 kg bag, depending on the route and date. After booking or at the airport the range is €/£24 to €/£97.'],
      ['How much is Ryanair excess baggage?', 'Excess weight is €/£13 per extra kilo, charged at the airport, call centre or kiosk. A bag over 32 kg is not accepted.'],
      ['Is a Ryanair cabin bag free?', 'Only the small bag of 40 x 30 x 20 cm is free. The 10 kg bag of 55 x 40 x 20 cm comes with Priority & 2 Cabin Bags at €/£12.49 - €/£36 when booking. A cabin bag that is too big costs €/£70 - €/£75 at the gate.']
    ]
  },

  'eurowings': {
    ttl: 'Eurowings Baggage Fees 2026: Cabin, Checked by Fare',
    desc: 'Eurowings baggage fees 2026: what a large cabin bag, a 12, 23 or 32 kg checked bag, a second bag, excess and sports equipment cost on Basic, Smart and BIZclass.',
    verdict: { label: 'Fees depend on your fare', sub: 'Baggage fees' },
    route: 'PER PERSON, PER LEG',
    headline: 'Eurowings baggage fees 2026: what each bag costs by fare.',
    intro: 'Every fare includes a small underseat bag of 40 x 30 x 25 cm. Basic includes no other bag, Smart includes one 23 kg checked bag and a large cabin bag, and BIZclass includes two cabin bags and a 32 kg checked bag.',
    h2: '💶 Eurowings baggage fees by fare',
    lead: 'Prices when booked online up to two hours before departure, per leg and per person. They depend on the route, and Eurowings says you save up to 50% compared with the airport.',
    head: ['Bag or item', 'Basic', 'Smart', 'BIZclass'],
    filters: [['cabin', 'Cabin bag'], ['checked', 'Checked bag'], ['extras', 'Extras']],
    rows: [
      ['cabin', 'Large cabin bag (55 x 40 x 23 cm, up to 8 kg)', 'From €21 / £18', 'Included (1 bag)', 'Included (2 bags)'],
      ['checked', 'First bag up to 12 kg', 'From €17 / £15', 'Not included', 'Not included'],
      ['checked', 'First bag up to 23 kg', 'From €18 / £16 / $21', 'Included', 'See 32 kg bag'],
      ['checked', 'Second bag up to 23 kg', 'From €75 / £66', 'From €75 / £65', 'See 32 kg bag'],
      ['checked', 'First bag up to 32 kg', 'From €67 / £59', 'Not included', 'Included'],
      ['checked', 'Second bag up to 32 kg', 'From €125 / £108', 'From €125 / £108', 'Included'],
      ['extras', 'Skis and snowboards with accessories', 'From €30', 'From €30', 'From €30'],
      ['extras', 'Golf bags, bicycles, diving equipment, surfboards, musical instruments', 'From €50', 'From €50', 'From €50'],
      ['extras', 'Excess baggage at the airport, per additional piece and per kilogram', '€15 / £13 / 14 CHF / $17', '€15 / £13 / 14 CHF / $17', '€15 / £13 / 14 CHF / $17']
    ],
    note: 'Each piece of sports baggage may weigh up to 32 kg. Oversize and special baggage carries a surcharge on every fare, subject to availability.',
    sections: [],
    tips: [
      'Book the bag online. Eurowings says you save up to 50% against booking at the airport.',
      'A maximum of 5 checked bags of up to 32 kg each can be carried per person. Anything you add to the free allowance of your fare counts as excess baggage.',
      'Sports baggage (for example a bicycle, ski or snowboard, up to 32 kg) is free when you pay with a Eurowings credit card on Eurowings flights.',
      'On fully booked flights Eurowings may ask you, unless you fly BIZclass, to check in your hand baggage. This is free if it meets the size and weight limits.'
    ],
    faq: [
      ['How much does a Eurowings checked bag cost?', 'On Basic, a first bag up to 23 kg is from €18 / £16 / $21 online and one up to 32 kg is from €67 / £59. Smart includes one 23 kg bag, and BIZclass includes a 32 kg bag.'],
      ['How much is Eurowings excess baggage?', 'At the airport an excess baggage surcharge of €15 / £13 / 14 CHF / $17 per additional piece and per kilogram applies, so booking online is cheaper.'],
      ['Is a Eurowings cabin bag free?', 'The small underseat bag of 40 x 30 x 25 cm is free on every fare. The large cabin bag of 55 x 40 x 23 cm is included on Smart and BIZclass, and on Basic it is from €21 / £18 depending on the route.']
    ]
  },

  'hawaiian-airlines': {
    ttl: 'Hawaiian Airlines Baggage Fees 2026: Checked Bags',
    desc: 'Hawaiian Airlines baggage fees 2026: what the 1st, 2nd and 3rd checked bag cost to North America, within Hawaii and abroad, plus overweight, oversize and free-bag perks.',
    verdict: { label: 'Carry-on free, checked bag paid', sub: 'Baggage fees' },
    route: 'PER BAG, EACH WAY',
    headline: 'Hawaiian Airlines baggage fees 2026: what each checked bag costs.',
    intro: 'One carry-on and one personal item are free. Checked bags of up to 50 lb and 62 linear inches cost $45 for the first and $55 for the second on North America flights, and less within Hawaii. Flights to Asia and Oceania include the first two bags.',
    h2: '💶 Hawaiian Airlines checked bag fees (US dollars)',
    lead: 'Figures from Hawaiian Airlines\' checked baggage page, for checked bags up to 50 lb and 62 linear inches.',
    head: ['Traveler', '1st bag', '2nd bag', '3rd bag', '4th bag and more'],
    filters: [],
    rows: [
      ['checked', 'Main Cabin, North America', '$45', '$55', '$200', '$200 each'],
      ['checked', 'Wholly within the state of Hawaii', '$30', '$40', '$50', '$50 each'],
      ['checked', 'Huaka\'i member, wholly within Hawaii', 'Free up to 50 lb', 'Free up to 50 lb', '$50', '$50 each'],
      ['checked', 'First Class, North America', 'Free up to 70 lb', 'Free up to 70 lb', '$200', '$200 each']
    ],
    note: '',
    sections: [
      { h: '⚖️ Overweight and oversize', p: 'Per bag, on top of the fees above.',
        table: { head: ['Bag', 'North America', 'Within Hawaii'], rows: [
          ['51 to 70 lb', '$100', '$35'], ['71 to 100 lb', '$200', '$70'], ['Oversize, 63 to 115 in', '$200', '$35']] } },
      { h: '🌏 International flights', p: 'For Main Cabin travelers, the first two bags by region, each up to 50 lb and 62 linear inches. We did not read the fee tables for other regions in full.',
        table: { head: ['Region', '1st bag', '2nd bag'], rows: [
          ['Asia', 'Free', 'Free'], ['Oceania (Australia and Pacific Islands outside Hawaii)', 'Free', 'Free'], ['Europe', 'Free', '$100']] } },
      { h: '⭐ Free checked bags with status, a card or a program', p: '',
        table: { head: ['Who', 'Free checked bags'], rows: [
          ['Atmos Rewards Silver / oneworld Ruby', '1st bag, up to 50 lb'],
          ['Atmos Rewards Gold / oneworld Sapphire', 'First 2 bags, up to 50 lb each'],
          ['Atmos Rewards Platinum and Titanium / oneworld Emerald', 'First 3 bags, up to 50 lb each'],
          ['Eligible Atmos Rewards Visa cardholders', '1st bag, up to 50 lb'],
          ['Hawaiian Airlines World Elite Mastercard primary cardmembers', 'First 2 bags, up to 50 lb each'],
          ['Club 49 member with at least 1 city in Alaska', 'First 2 bags, up to 50 lb each'],
          ['Business or First Class ticket', '2 bags at 70 lb each']] } }
    ],
    tips: [
      'Check where you fly: the first bag is $45 to North America, $30 within Hawaii, and free to Asia and Oceania.',
      'Keep the bag at 50 lb or less. From 51 to 70 lb it is $100 more per bag to North America.',
      'To Great Britain, France, Greece, Italy and Iceland, the 3rd and later bags are $200 each. Business Class gets two free bags up to 70 lb and First Class gets three.',
      'The page also lists rows for active-duty military, their dependents and retirees. We did not read the footnotes that set their conditions.'
    ],
    faq: [
      ['How much is the first checked bag on Hawaiian Airlines?', 'In Main Cabin it is $45 on North America flights and $30 on flights wholly within Hawaii, for a bag up to 50 lb. It is free on flights to Asia and Oceania.'],
      ['How much is an overweight bag on Hawaiian Airlines?', 'To and from North America a bag of 51 to 70 lb is $100 and one of 71 to 100 lb is $200. Within Hawaii it is $35 and $70.'],
      ['Is the Hawaiian Airlines carry-on free?', 'Yes. One carry-on up to 22 x 14 x 9 in and one personal item are free of charge.']
    ]
  },

  'westjet': {
    ttl: 'WestJet Baggage Fees 2026: Checked Bags by Fare',
    desc: 'WestJet baggage fees 2026: first and second checked bag prices by fare, prepaid vs airport, third and fourth bags, overweight and oversize fees in US dollars.',
    verdict: { label: 'Fees depend on your fare', sub: 'Baggage fees' },
    route: 'PER BAG, EACH WAY',
    headline: 'WestJet baggage fees 2026: what each checked bag costs.',
    intro: 'A first checked bag within Canada and the US is about $45 to $53 prepaid on Econo and free on EconoFlex, Premium and Business. Prepaying is the best price: online check-in and the airport cost more.',
    h2: '💶 WestJet first checked bag, Canada and the US (US dollars)',
    lead: 'WestJet shows fees as ranges because taxes vary by departure airport. Your exact total is confirmed before you pay.',
    head: ['Fare', 'Prepaid', 'Online check-in', 'At the airport'],
    filters: [],
    rows: [
      ['checked', 'UltraBasic', '$55–65', '$70–83', '$80–94'],
      ['checked', 'Econo or Member Exclusive', '$45–53', '$60–71', '$70–83'],
      ['checked', 'EconoFlex', 'No fee', 'No fee', 'No fee'],
      ['checked', 'Premium and Business (including PremiumFlex, BusinessFlex)', 'No fee', 'No fee', 'No fee']
    ],
    note: 'Fees are charged in CAD or USD depending on where your trip starts. For flights departing outside Canada and the US they are converted to local currency.',
    sections: [
      { h: '🌎 Mexico, the Caribbean, Europe and Asia', p: 'Prepaid prices from the same page, in US dollars.',
        table: { head: ['Fare', 'Latin Caribbean and Mexico (and all other destinations)', 'Europe and Asia'], rows: [
          ['UltraBasic', '1st $55–65, 2nd $70–83', '1st $80–94, 2nd $110–130'],
          ['Econo or Member Exclusive', '1st $45–53, 2nd $60–71', '1st $45–53 (no fee to or from Asia), 2nd $110–130'],
          ['EconoFlex', '1st no fee, 2nd $60–71', '1st no fee, 2nd $110–130'],
          ['Premium and Business', '1st and 2nd no fee', '1st and 2nd no fee']] } },
      { h: '🧳 Third and fourth bags, overweight and oversize', p: '',
        table: { head: ['Situation', 'Fee'], rows: [
          ['3rd and 4th bag within Canada and the US (every fare, not available prepaid)', '$150–177 at online check-in, $160–189 at the airport'],
          ['3rd and 4th bag to Mexico, the Caribbean, Europe and Asia', '$200–236 at online check-in, $210–248 at the airport'],
          ['Overweight and oversized bag', '$150–177 on the Service fees page'],
          ['Standard checked bag weight', 'Up to 23 kg (51 lb); overweight is over 23 kg and up to 45 kg (100 lb), or up to 32 kg (70 lb) to or from Europe'],
          ['Oversized bag', '158 to 203 cm (62 to 80 in) in combined dimensions']] } }
    ],
    tips: [
      'Prepay the first bag when you book: on Econo it is $45–53 prepaid, $60–71 at online check-in and $70–83 at the airport.',
      'If you are a WestJet Rewards member, your tier benefits apply instead of the fees shown by fare. We did not read the tier chart.',
      'The WestJet RBC World Elite Mastercard includes your first checked bag free when the card is used to book your flight.',
      'Bag benefits do not combine: you receive the highest single benefit that applies to your booking.'
    ],
    faq: [
      ['How much is the first checked bag on WestJet?', 'Within Canada and the US it is about $45–53 prepaid on Econo, and $55–65 on UltraBasic. It is free on EconoFlex, Premium and Business.'],
      ['How much is a second checked bag on WestJet?', 'To Mexico and the Caribbean the 2nd bag is $70–83 on UltraBasic and $60–71 on Econo or EconoFlex. To Europe and Asia it is $110–130 prepaid.'],
      ['How much does WestJet charge for an overweight bag?', 'An overweight and oversized bag is $150–177 on the Service fees page. A standard checked bag is up to 23 kg (51 lb).']
    ]
  },

  'israir': {
    ttl: 'Israir Baggage Fees 2026: Trolley, Checked, Extra',
    desc: 'Israir baggage fees 2026: what the trolley bag, first to fifth checked bag, extra weight and sports equipment cost online, at Ben Gurion and abroad, plus domestic prices.',
    verdict: { label: 'Personal item free, other bags paid', sub: 'Baggage fees' },
    route: 'INTERNATIONAL FLIGHTS, EACH WAY',
    headline: 'Israir baggage fees 2026: what each bag costs.',
    intro: 'On international Israir flights (flight numbers with 3 digits) the ticket includes only a personal item of 40 x 30 x 20 cm. A trolley bag and every checked bag are paid, and they cost more at Ben Gurion and abroad than when bought in advance.',
    h2: '💶 Israir baggage fees, international flights',
    lead: 'Prices from Israir\'s baggage policy, per bag and each way. Buy in advance online or in My Israir, up to 6 hours before the flight.',
    head: ['Bag or item', 'Booked online or in My Israir', 'At Ben Gurion', 'At airports abroad'],
    filters: [['cabin', 'Cabin bag'], ['checked', 'Checked bag'], ['extras', 'Extras']],
    rows: [
      ['cabin', 'Trolley or large backpack (55 × 40 × 25 cm, 10 kg)', '$30', '$40', '35 euro or 30 pounds'],
      ['checked', 'First bag, up to 23 kg', '$65', '$100', '85 euro or 75 pounds'],
      ['checked', 'Second bag, up to 23 kg', '$80', '$120', '102 euro or 90 pounds'],
      ['checked', 'Third to fifth bag, up to 23 kg, each bag', '$120', '$150', '128 euro or 110 pounds'],
      ['extras', 'First bag 24 to 30 kg (extra weight)', '+$20', '+$70', '+60 euro or 53 pounds'],
      ['extras', 'Sports equipment or bicycle, up to 20 kg', '$80', '$90', '77 euro or 68 pounds'],
      ['extras', 'Pet in cabin, up to 8 kg with carrier', '$80', '-', '-']
    ],
    note: '',
    sections: [
      { h: '🏠 Domestic flights', p: 'Paid in advance, up to 4 hours before the flight.',
        table: { head: ['Item', 'Price each way'], rows: [
          ['Personal item 40 × 30 × 20 cm', 'Free'],
          ['Trolley or large backpack, 55 × 40 × 25 cm, up to 10 kg', 'Free'],
          ['First checked bag, 65 × 45 × 30 cm, up to 23 kg', '20 NIS'],
          ['Extra weight, 24 to 32 kg (first bag only)', '10 NIS per extra kilo'],
          ['Sports equipment or bicycle, up to 20 kg', '100 NIS'],
          ['Dog or cat in cabin, up to 8 kg with carrier', '40 NIS'],
          ['Surfboard, up to 1 m / 1 to 2 m', '75 NIS / 150 NIS']] } },
      { h: '🗽 Flights to New York', p: 'New York flights include more bags in the ticket.',
        table: { head: ['Class', 'Cabin bag', 'Checked bag'], rows: [
          ['Economy', '1 carry-on included', '1 bag of 23 kg included'],
          ['Premium', '1 carry-on included', '2 bags of 23 kg each included'],
          ['Business', '2 carry-ons included', '2 bags of 32 kg each included']] } }
    ],
    tips: [
      'Buy the bag in advance. A first checked bag is $65 each way online, $100 at Ben Gurion and 85 euro or 75 pounds abroad.',
      'On New York flights a second bag (a third in Premium and Business) up to the fifth costs $100 each way, or $120 at the airport. Extra weight from 23 to 32 kg on the first bag costs $40 each way, or $70 at the airport.',
      'Cabin space is limited to about 50 bags per flight. Once it is full, extra hand bags go to the hold, and paying for a trolley does not guarantee it stays in the cabin.',
      'A bag bought through My Israir can be changed or cancelled only under Israel\'s Consumer Protection Law.'
    ],
    faq: [
      ['How much is a checked bag on Israir?', 'On international flights the first bag up to 23 kg is $65 each way when bought in advance, $100 at Ben Gurion and 85 euro or 75 pounds at airports abroad. On domestic flights it is 20 NIS each way.'],
      ['How much is the trolley bag on Israir?', 'On international flights a trolley or large backpack of 55 x 40 x 25 cm and 10 kg is $30 each way in advance, and $40 at Ben Gurion. On domestic flights it is free.'],
      ['Does Israir charge for extra weight?', 'On international flights a first bag of 24 to 30 kg costs $20 more each way online and $70 more at Ben Gurion. On domestic flights it is 10 NIS per extra kilo.']
    ]
  }
};

function chipsHtml(P) {
  if (!P.filters || !P.filters.length) return '';
  return '<div class="chips fee-filter" role="group" aria-label="Filter fees"><button class="chip on" data-f="all">All fees</button>' +
    P.filters.map(f => '<button class="chip" data-f="' + f[0] + '">' + esc(f[1]) + '</button>').join('') + '</div>';
}

function feeTable(P) {
  const hd = P.head;
  return '<div class="bd-tw"><table class="bd-t"><thead><tr>' + hd.map(x => '<th scope="col">' + esc(x) + '</th>').join('') + '</tr></thead><tbody>' +
    P.rows.map(r => '<tr class="fee-row" data-g="' + r[0] + '"><th scope="row" data-label="' + esc(hd[0]) + '">' + esc(r[1]) + '</th>' +
      r.slice(2).map((c, i) => '<td data-label="' + esc(hd[i + 1]) + '">' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
}

/* source block = DESIGN_SYSTEM.md 8.31, same markup as the baggage page cards (baggage_detail.js srcBlock) */
function srcCard(a, d, P) {
  const src = (d && d.sources) || [];
  if (!src.length) return '';
  return '<div class="help"><div class="help-h">Helpful sources</div>' + src.map(x => '<a class="hitem" href="' + esc(x[0]) + '" target="_blank" rel="noopener"><span class="hi-ic">\uD83C\uDF10</span><span class="hi-l">' + x[1] + '<small>Official guidance</small></span><span class="hi-go">\u2197</span></a>').join('') + '</div>' +
    (d && d.unofficial ? '<div class="src"><b class="src-un">\u26A0 UNOFFICIAL SOURCE</b> ' + esc(d.unofficial) + ' We recommend you always check the current fee with ' + esc(a.name) + ' yourself before you fly.</div>' : '<div class="src"><b class="src-ok">\u2713 OFFICIAL SOURCE</b> We always recommend confirming with the links above, as they are the source. From ' + esc(a.name) + '\'s own published baggage fees, checked ' + (P.checked || (d && d.checked) || BD.CHECKED) + '. Fees change, so confirm with the airline before you fly.</div>');
}

/* main content for one airline's fee page. d = that airline's baggage_detail entry (sources, checked date). */
function render(a, P, d, sl) {
  const sources = (d && d.sources) || [];
  return CSS + EXTRA_CSS +
    '<div class="pass warn print"><div class="strip"><div class="badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + WARN + '</svg></div><div><div class="verdict">' + esc(P.verdict.label) + '</div><div class="vsub">' + esc(P.verdict.sub) + '</div></div></div><div class="perf"></div><div class="body"><div class="route"><span>&#9992; <b>' + esc(a.name) + '</b></span><span>' + esc(P.route) + '</span></div><p class="headline">' + esc(P.headline) + '</p><p style="font-weight:300">' + esc(P.intro) + '</p>' + srcCard(a, d, P) + '</div></div>' +
    '<section class="bd-sec"><h2>' + P.h2 + '</h2><p>' + esc(P.lead) + '</p>' + chipsHtml(P) + feeTable(P) + (P.note ? '<p class="bd-chk">' + esc(P.note) + '</p>' : '') + '</section>' +
    (P.sections || []).map(s => '<section class="bd-sec"><h2>' + s.h + '</h2>' + (s.p ? '<p>' + esc(s.p) + '</p>' : '') + table(s.table) + '</section>').join('') +
    '<div class="callout"><div class="callout-icon">💡</div><div><strong>How to pay less</strong><ul>' + P.tips.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul></div></div>' +
    '<section class="bd-faq"><h2>❓ Quick answers</h2>' + P.faq.map(q => '<h3>' + esc(q[0]) + '</h3><p>' + esc(q[1]) + '</p>').join('') + '</section>' +
    '<p class="bd-chk">Checked ' + (P.checked || (d && d.checked) || BD.CHECKED) + (d && d.unofficial ? ' on an unofficial source, named below.' : ' on the airline\'s own pages.') + ' Fees change by route, fare and date: the price in your booking is the one that applies. Sizes and allowances are on the <a href="/airline/' + sl + '/baggage-allowance/" style="color:var(--accent)">' + esc(a.name) + ' baggage allowance</a> page.</p>' +
    (P.filters && P.filters.length ? FILTER_JS : '');
}

const AUTO = require('./airline_baggage_fees_auto.js').PAGES;
for (const k of Object.keys(AUTO)) if (!PAGES[k]) PAGES[k] = AUTO[k];

module.exports = { PAGES, render };
