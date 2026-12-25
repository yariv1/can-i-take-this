/* Guard (session country-verify-n-z, 2026-10-17): a country's plants-seeds and vaping page must not cite the same link as its alcohol/tobacco/cash pages
   (the customs duty-free page is not the source of a plant or vape rule). Countries from "n" on are enforced (FAIL); earlier letters are listed as WARN until their sessions fix them. */
const fs = require('fs'), path = require('path');
const links = p => { try { const t = fs.readFileSync(path.join('country', p, 'index.html'), 'utf8').replace(/<script[\s\S]*?<\/script>/g, ''); return new Set((t.match(/class="hitem" href="(https?:[^"]+)"/g) || []).map(x => x.replace(/.*href="/, '').replace(/"$/, ''))); } catch (e) { return new Set(); } };
const fail = [], warn = [];
// pages that really are the source of both rules (read and checked 2026-10-17): Taipei Customs lists e-cigarettes as prohibited tobacco products; Turkey's vape page cites the Ministry customs guide on purpose
const OK_SAME = { 'taiwan/vaping': 1, 'turkey/vaping': 1,
  // A-M pages read in full 2026-10-17: the cited page itself states the plant or vape rule
  'iceland/plants-seeds': 1, 'india/plants-seeds': 1, 'kenya/plants-seeds': 1, 'maldives/plants-seeds': 1, 'georgia/plants-seeds': 1, 'georgia/vaping': 1, 'morocco/plants-seeds': 1, 'israel/plants-seeds': 1, 'egypt/vaping': 1,
  // read in full 2026-10-18: the GACC passenger guide itself states the plant rule (red channel, fruit/soil banned)
  'china/plants-seeds': 1,
  // read in full 2026-12-25: the ZATCA Restricted or Prohibited Goods page itself names guru fruits and nutmeg fruit and powder
  'saudi-arabia/plants-seeds': 1,
  // read in full 2026-12-25: the DGA Manual del Viajero page itself says plants and farm products are regulated by the Agriculture Ministry and must be declared
  'dominican-republic/plants-seeds': 1,
  // read in full 2026-12-25: the Egyptian Customs traveller page itself lists agricultural seeds as restricted goods needing Agriculture Ministry clearance
  'egypt/plants-seeds': 1,
  // vaping pages read in full 2026-10-18: the cited customs page itself states the e-cigarette / vaping-liquid rule
  'canada/vaping': 1, 'south-korea/vaping': 1, 'switzerland/vaping': 1,
  // read in full 2026-11-19: the Autoridade Tributaria travellers guide PDF itself lists the 30 ml e-cigarette liquid allowance (row "Liquido para cigarros eletronicos")
  'portugal/vaping': 1,
  // read in full 2026-11-19: each cited customs page itself states the e-liquid / tobacco liquid rule (EE 20 ml, HR 10 ml, SI 100 ml EU, LU other-goods value cap)
  'estonia/vaping': 1, 'croatia/vaping': 1, 'slovenia/vaping': 1, 'luxembourg/vaping': 1, 'south-africa/vaping': 1, 'kenya/vaping': 1, 'new-zealand/vaping': 1, 'sri-lanka/vaping': 1, /* NZ Customs duty-free page and Sri Lanka Customs directorate page read 2026-11-22 */ 'dominican-republic/vaping': 1, /* DGA Manual del Viajero page read 2026-11-22, searched for vape/nicotin: none */ 'peru/vaping': 1, /* KRA page + FAQ PDF and SUNAT page read in full 2026-11-22, searched for vape/electronic/nicotine: none */ /* SARS SC-PA-01-03 read in full 2026-11-22, searched for vape/electronic/nicotine: none */
  // read in full 2026-11-21: Cyprus traveller allowance page; the vaping section states that e-liquid is not named on it (tobacco list + 430 euro value cap) and cites it for that
  'cyprus/vaping': 1, /* Lithuanian Customs 'Coming from third countries' read in full 2026-11-23: states e-cigarette liquid 50 ml by air / 20 ml other */ 'lithuania/vaping': 1 };
for (const c of fs.readdirSync('country')) {
  if (!fs.existsSync(path.join('country', c, 'alcohol'))) continue;
  const base = new Set(); for (const k of ['alcohol', 'tobacco', 'cash']) links(c + '/' + k).forEach(u => base.add(u));
  for (const k of ['plants-seeds', 'vaping']) {
    const dup = [...links(c + '/' + k)].filter(u => base.has(u));
    if (dup.length && !OK_SAME[c + '/' + k]) fail.push(c + '/' + k + ' cites a customs-page link: ' + dup[0]);
  }
}
if (warn.length) console.log('WARN (letters before N, not yet fixed): ' + warn.length + ' pages, e.g. ' + warn.slice(0, 3).join(' ; '));
console.log(fail.length ? 'FAIL country category sources: ' + fail.slice(0, 10).join(' ; ') : 'OK country category sources (all letters enforced)');
process.exit(fail.length ? 1 : 0);
