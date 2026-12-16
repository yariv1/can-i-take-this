// "Bringing it back home" sections for the tobacco and alcohol pages of five home countries (outside demand research, 2026-12-16).
// Every statement comes from the official page linked under it, read 16 December 2026. Page-specific wording only: no shared paragraphs.
const READ = '16 December 2026';
const GB = ['https://www.gov.uk/duty-free-goods/arriving-in-Great-Britain', 'GOV.UK: arriving in Great Britain'];
const GBO = ['https://www.gov.uk/duty-free-goods', 'GOV.UK: bringing goods into the UK for personal use'];
const US = ['https://www.cbp.gov/travel/international-visitors/kbyg/customs-duty-info', 'US CBP: customs duty information'];
const CA = ['https://travel.gc.ca/returning/customs/personal-exemptions', 'Government of Canada: personal exemptions'];
const AU = ['https://www.abf.gov.au/entering-and-leaving-australia/duty-free', 'Australian Border Force: duty free'];
const IE = ['https://www.revenue.ie/en/customs/individuals/info-travelling-duty-free/from-within-eu/duty-paid.aspx', 'Irish Revenue: duty-paid goods from within the EU'];

const DATA = {
  'united-kingdom/tobacco': { h: 'How many cigarettes can I bring back to the UK from Spain or Turkey?', p: [
    'Flying home to England, Scotland or Wales, the count is 200 cigarettes whether you left from Spain, Cyprus, Greece, Portugal or Turkey: GOV.UK sets one Great Britain allowance for arrivals from outside the UK.',
    'Shop receipts from abroad do not raise it. The allowance covers goods wherever you bought them, including duty-free shops, and you have to carry them yourself for your own use or as gifts.'
  ], src: [GB, GBO] },
  'united-kingdom/alcohol': { h: 'How much alcohol can I bring back to the UK from holiday?', p: [
    'A holiday in France, Spain, Italy or Turkey gets the same Great Britain limits, so for wine that is 18 litres each, which is 24 standard 75 cl bottles.',
    'Couples and families cannot pool it: GOV.UK says you cannot combine your personal allowance with anyone else’s. One person going over pays tax and duty on their whole quantity of that drink type.'
  ], src: [GB] },
  'united-states/tobacco': { h: 'Bringing cigarettes and cigars back to the US', p: [
    'Coming home to the US with duty-free cartons, check the pack marking: packs marked “Tax Exempt. For Use Outside the United States” come back only within your personal exemption. Anything over that can be detained, seized or destroyed.',
    'The 200 cigarettes and 100 cigars figure is the one CBP gives for travellers not arriving from a beneficiary country or an insular possession, which have their own treatment.'
  ], src: [US] },
  'united-states/alcohol': { h: 'How much liquor can I bring back to the US?', p: [
    'CBP’s own example: you return from Europe with two litres of liquor. One litre is duty-free under your resident exemption; the second is charged 3% duty plus any Internal Revenue Tax.',
    'Buying at a US duty-free shop on the way out does not protect the bottle. If you buy in New York, take it to Canada and bring it back, it is subject to duty and tax like any other purchase.'
  ], src: [US] },
  'canada/tobacco': { h: 'Coming back to Canada: cigarettes for citizens and residents', p: [
    'The limits further down are for visitors. If you live in Canada, what you can bring back without duty depends on how long you were away: after less than 48 hours, no tobacco is included at all.',
    'After 48 hours or more you can include 200 cigarettes, 50 cigars, 200 g of manufactured tobacco and 200 tobacco sticks. Tobacco without a “DUTY PAID CANADA DROIT ACQUITTÉ” stamp gets only a partial exemption and you pay a special duty on it.'
  ], src: [CA] },
  'canada/alcohol': { h: 'How much alcohol can Canadians bring back?', p: [
    'Returning residents have their own rule, set by time away. A same-day trip gives no exemption, and 24 to 48 hours gives CAN$200 of goods with alcohol left out.',
    'From 48 hours you can bring back one of 1.5 litres of wine, 1.14 litres of alcoholic beverages or 8.5 litres of beer, within a CAN$800 exemption. After seven days or more, other goods may follow later, but the bottles must still travel with you.'
  ], src: [CA] },
  'australia/tobacco': { h: 'Returning to Australia with cigarettes', p: [
    'Cigarettes are a prohibited import for most purposes, including by post, but a traveller aged 18 or over who carries them in needs no permit. Loose-leaf tobacco and heat-not-burn products fall under the same rule.',
    'If you exceed the tobacco concession, declare it and show proof of purchase so the Australian Border Force can work out the duty and tax.'
  ], src: [AU] },
  'australia/alcohol': { h: 'Coming home to Australia with bottles', p: [
    'Bought a bottle in an Australian duty-free shop on the way out? When you bring it home it counts toward the same 2.25 litres as anything bought overseas.'
  ], src: [AU] },
  'ireland/tobacco': { h: 'Bringing cigarettes home to Ireland from Spain or another EU country', p: [
    'Tax-paid tobacco bought in the EU is treated as personal use up to 800 cigarettes, 400 cigarillos, 200 cigars or 1 kg of smoking tobacco, if you are 17 or older, carry it yourself and keep the receipts.',
    'Since 9 December 2025, bringing in more than these amounts makes the full quantity liable to seizure, not only the extra, and you may be prosecuted.'
  ], src: [IE] },
  'ireland/alcohol': { h: 'How much alcohol can I bring back to Ireland from the EU?', p: [
    'From another EU country, with duty already paid there, Revenue treats these as personal use: 10 litres of spirits, 20 litres of drinks up to 22% (port, sherry), 90 litres of wine (no more than 60 sparkling) and 110 litres of beer.',
    'You must be at least 17, transport the drinks yourself and keep receipts showing you paid duty and tax. Bottles you intend to sell are never covered.'
  ], src: [IE] }
};

function section(slug, cat) {
  const D = DATA[slug + '/' + cat]; if (!D) return '';
  return '<section class="bd-sec"><h2>' + D.h + '</h2>' + D.p.map(x => '<p>' + x + '</p>').join('') +
    '<p class="bd-chk">Official source, read ' + READ + ': ' + D.src.map(s => '<a href="' + s[0] + '" target="_blank" rel="noopener noreferrer">' + s[1] + '</a>').join(' · ') + '</p></section>';
}
function urls() { return Object.keys(DATA).map(k => '/country/' + k + '/'); }
module.exports = { section, urls };
