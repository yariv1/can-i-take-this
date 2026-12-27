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
