// Slim baggage entries (batch 27, checked 26 December 2026).
// Kuwait Airways: kuwaitairways.com Free Baggage and Free Carry-on Baggage pages, read in the browser pane on the airline's OWN site. Excess baggage rates not read.
// Middle East Airlines: mea.com.lb is blocked for our reader (Cloudflare country block, not bypassed). Hand baggage read from an archived copy of the airline's own Baggage Info page; checked allowance read from the unofficial guide baggage-allowance.info and NOT confirmed by MEA.
module.exports = {
  "Kuwait Airways": {
    checked: "26 December 2026",
    title: "Kuwait Airways Baggage Allowance 2026: Economy Cabin Bag 7 kg, Checked 2 x 23 kg, Zero Bag Fare, Business 11 kg Cabin",
    desc: "Kuwait Airways baggage allowance 2026: Economy cabin bag 7 kg and 56 x 46 x 25 cm, Business and First 11 kg, Economy checked 2 x 23 kg, Zero Bag fare with no checked bag, 32 kg maximum per piece.",
    answer: "Kuwait Airways allows one cabin piece of up to 7 kg in Economy and up to 11 kg in Royal, First and Business, with a maximum size of 56 x 46 x 25 cm, plus one extra item such as a handbag, briefcase, coat or one duty-free purchase. Standard Economy includes 2 checked pieces of 23 kg each; the Zero Bag Economy fare includes none, except on routes to or from New York, Manila and Guangzhou. No piece may exceed 32 kg.",
    stats: [
      ["7 kg", "Economy cabin bag, 56 × 46 × 25 cm"],
      ["11 kg", "Royal, First and Business cabin bag"],
      ["2 × 23 kg", "Economy checked bags (standard fare)"],
      ["32 kg", "maximum weight of any checked piece"]
    ],
    sections: [
      { h: "🎒 Cabin baggage",
        table: { head: ["Class", "Allowance", "Maximum size"], rows: [
          ["Economy", "One piece, up to 7 kg", "56 × 46 × 25 cm (22 × 18 × 10 in)"],
          ["Royal, First, Business", "One piece, up to 11 kg", "56 × 46 × 25 cm (22 × 18 × 10 in)"] ] },
        list: ["<strong>One extra item</strong> is allowed from this list: a ladies handbag, a briefcase, a coat, cape or blanket, an umbrella, binoculars or a small camera, crutches or a walking stick, or one duty-free item bought on the day of the flight.",
          "<strong>Flights to the UK and USA (Heathrow and JFK):</strong> keep laptops, tablets and phones switched on and out of their cover for the security check.",
          "<strong>Over the allowance:</strong> anything extra is weighed with your checked baggage and may cost an excess baggage charge." ] },
      { h: "🧳 Checked baggage",
        table: { head: ["Class or fare", "Allowance"], rows: [
          ["Royal and First", "3 pieces, 32 kg each"],
          ["Business", "2 pieces, 32 kg each"],
          ["Economy", "2 pieces, 23 kg each"],
          ["Economy Saver", "1 piece, 32 kg (2 pieces to or from New York)"],
          ["Economy Zero Bag", "No checked bag (from 3 September 2025), except to or from New York, Manila and Guangzhou"] ] },
        list: ["<strong>Size:</strong> normal check-in is up to 90 × 65 × 75 cm in Economy and Business; the maximum is 158 cm (62 in) in total, and 250 cm in Royal and First.",
          "<strong>Weight:</strong> no single piece may exceed 32 kg; heavier or larger items go as cargo.",
          "<strong>Oasis Club:</strong> Platinum members get 1 extra piece of 32 kg, or in Economy a 9 kg overweight waiver on up to 2 pieces; Gold and Silver members get 1 extra piece of 23 kg.",
          "<strong>Zamzam water:</strong> from Saudi Arabia stations one 5 litre piece is part of the free allowance, packed for air transport and tagged with a limited release tag; not with an interline connection." ] }
    ],
    faq: [
      ["What is the Kuwait Airways cabin baggage allowance?", "Economy: one piece up to 7 kg. Royal, First and Business: one piece up to 11 kg. The maximum size is 56 × 46 × 25 cm, plus one extra item from the airline's list."],
      ["How many checked bags does Kuwait Airways Economy include?", "Standard Economy includes 2 pieces of 23 kg each. Economy Saver includes 1 piece of 32 kg, and the Zero Bag fare includes none."],
      ["What is the Kuwait Airways Zero Bag fare?", "An Economy fare with no checked baggage, effective from 3 September 2025. Routes to or from New York, Manila and Guangzhou are excluded and keep a checked bag. Cabin baggage still applies."],
      ["What is the maximum weight of a Kuwait Airways checked bag?", "32 kg per piece, under the IATA safety rule the airline quotes. Larger or heavier items must be shipped as cargo."],
      ["Can I take Zamzam water on Kuwait Airways?", "Yes, from Saudi Arabia stations: one 5 litre piece counts as part of the free allowance, properly packed and tagged. It is not accepted this way on interline connections or from other stations."],
      ["Does Oasis Club give extra baggage on Kuwait Airways?", "Yes. Platinum: 1 extra 32 kg piece, or in Economy a 9 kg overweight waiver on up to 2 pieces. Gold and Silver: 1 extra 23 kg piece."]
    ],
    sources: [
      ["https://kuwaitairways.com/en/is/free-baggage", "Kuwait Airways &mdash; Free baggage"],
      ["https://kuwaitairways.com/en/is/free-carry-on-baggage", "Kuwait Airways &mdash; Free carry-on baggage"]
    ]
  },
  "Middle East Airlines": {
    checked: "26 December 2026",
    unofficial: "mea.com.lb is blocked for our reader, so the hand baggage rule is from an archived copy of MEA's own Baggage Info page and the checked baggage figures come from the baggage-allowance.info guide, read on 26 December 2026. MEA does not confirm the checked figures on a page we could read.",
    title: "Middle East Airlines Baggage Allowance 2026: Hand Baggage 10 kg and 115 cm, Checked Piece and Weight Systems",
    desc: "Middle East Airlines baggage allowance 2026: one hand bag up to 10 kg with dimensions totalling 115 cm; checked baggage depends on route (piece or weight system), commonly 23 kg a piece in Economy and 30 kg in Business.",
    answer: "MEA's own Baggage Info page allows one piece of hand baggage that fits in the overhead bin or under the seat, up to 10 kg with the three dimensions adding up to no more than 115 cm. Checked baggage depends on your route: MEA uses a piece system and a weight system. The unofficial guide we read lists Economy pieces of 23 kg and Business pieces of 30 kg, and 10 kg for an infant; confirm the figure on your ticket.",
    stats: [
      ["10 kg", "hand baggage, three sides total 115 cm"],
      ["23 kg", "Economy piece (unofficial guide, by route)"],
      ["30 kg", "Business piece (unofficial guide, by route)"],
      ["10 kg", "infant checked bag (unofficial guide)"]
    ],
    sections: [
      { h: "🎒 Hand baggage",
        table: { head: ["Item", "Allowance"], rows: [
          ["Hand baggage", "One piece, up to 10 kg, three dimensions totalling no more than 115 cm; it must fit in a closed overhead rack or under the seat"] ] },
        list: ["<strong>Source:</strong> MEA's Baggage Info page, read from an archived copy because the live site blocks our reader.",
          "<strong>Size:</strong> the unofficial guide gives 56 × 40 × 25 cm for the same bag; MEA's page states the 115 cm total." ] },
      { h: "🧳 Checked baggage (unofficial guide)",
        table: { head: ["Class", "What the guide lists"], rows: [
          ["Economy", "Piece system on most routes: pieces of 23 kg"],
          ["Business", "Piece system: pieces of 30 kg"],
          ["Infant", "1 checked bag of 10 kg"],
          ["SkyTeam Elite and Elite Plus", "10 kg and 20 kg extra on the weight system"] ] },
        list: ["<strong>Two systems:</strong> MEA uses a piece system and a weight system, chosen by route.",
          "<strong>Not confirmed by MEA:</strong> the number of pieces per route and the fees were not readable on MEA's own pages; check your ticket or MEA's baggage page." ] }
    ],
    faq: [
      ["What is the MEA hand baggage allowance?", "One piece up to 10 kg, with the three dimensions adding up to no more than 115 cm, per MEA's Baggage Info page."],
      ["How many checked bags does MEA include?", "It depends on your route and fare. MEA uses a piece system and a weight system, and we could not read the route table on MEA's own site."],
      ["What is the MEA checked bag weight in Economy?", "An unofficial guide lists pieces of 23 kg in Economy on the piece system. Confirm on your ticket."],
      ["What is the MEA checked bag weight in Business?", "An unofficial guide lists pieces of 30 kg in Business on the piece system. Confirm on your ticket."],
      ["Do infants get baggage on MEA?", "The unofficial guide lists 1 checked bag of 10 kg for an infant."],
      ["Does SkyTeam status add baggage on MEA?", "The unofficial guide says SkyTeam Elite members get 10 kg extra and Elite Plus members 20 kg extra on the weight system."]
    ],
    sources: [
      ["https://web.archive.org/web/2026/https://www.mea.com.lb/english/traveler-info/baggage-info", "MEA &mdash; Baggage info (archived copy)"]
      ,["https://www.baggage-allowance.info/middle-east-airlines-baggage-allowance", "baggage-allowance.info &mdash; Middle East Airlines (unofficial guide)"]
    ]
  }
};
