const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\['Tramadol','Lithuania'[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const src=(c,d)=>({label:'Unofficial: CMS Expert Guide to a Legal Roadmap to Cannabis \u2014 '+c+' (law firm guide, updated '+d+')',url:'https://cms.law/en/int/expert-guides/cms-expert-guide-to-a-legal-roadmap-to-cannabis/'+c.toLowerCase().replace(/ /g,'-'),unofficial:true});
const card=(c,lvl,head,l1,l2,tag,slug,d)=>`['Cannabidiol',${J(c)},${J(lvl)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src(slug,d))},false]`;
const add=[
card('Portugal','permit','Authorities treat CBD as a controlled substance.','A law-firm guide reports that Portuguese authorities class marketing CBD as prohibited, because CBD taken from the flowers and leaves of the plant is treated as a controlled substance, essentially for medicinal use only.','Food products with CBD are treated as unauthorised novel foods. Do not carry CBD products without checking with INFARMED first.','Depends','Portugal','18 Jun 2024'),
card('Hungary','permit','CBD is not controlled, but medicinal CBD needs approval.','A law-firm guide says CBD is not a controlled substance in Hungary. Rules depend on the product type: medicine, food supplement, food or cosmetic.','CBD medicines may be imported only with authorisation from the national public health authority (NNGYK) for an individual patient. Products with THC are treated as narcotics.','Depends','Hungary','18 Jun 2024'),
card('Romania','ok','THC-free CBD products are legal; anything with THC is not.','A law-firm guide says CBD oils, creams and similar products without THC are legal and sold over the counter in Romania.','Any cannabis-derived product that contains THC is not permitted, because THC is still a regulated substance. CBD edibles and flowers are not sold.','Limit applies','Romania','18 Jun 2024'),
card('Slovakia','ok','CBD is no longer a psychotropic substance, but sales are limited.','A law-firm guide says Slovak law has not classed CBD as a highly addictive psychotropic substance since 1 May 2021.','The legal framework still does not allow CBD to be sold for internal use, so mostly cosmetics are expected. Carry only a small personal amount in its original pack.','Depends','Slovakia','11 Jul 2024'),
card('Czechia','ok','CBD rules are not unified; THC is not tolerated in supplements.','A law-firm guide says Czech rules for CBD products are not unified and are still changing. Many CBD products on sale do not meet the legal requirements.','Food supplements must contain no THC at all (zero tolerance). Some CBD food products count as novel foods and need EU authorisation.','Depends','Czech Republic','18 Jun 2024'),
card('Bulgaria','permit','The law does not name CBD, but cannabis imports are illegal.','A law-firm guide says Bulgarian statutes do not mention CBD and only regulate THC. Cannabis-based food supplements and cosmetics are allowed under conditions.','The same guide says importing cannabis-based products for medical use is illegal. Do not carry CBD oil without checking the THC content.','Depends','Bulgaria','15 Apr 2021'),
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const R={portugal:'18 Jun 2024',hungary:'18 Jun 2024',romania:'18 Jun 2024',slovakia:'11 Jul 2024',czechia:'18 Jun 2024',bulgaria:'15 Apr 2021'};
for(const k in R){const e=log['medication/cbd-oil/'+k];e.unofficial=e.unofficial||[];e.unofficial.push('read 2026-12-22: cms.law CMS Expert Guide to a Legal Roadmap to Cannabis, '+k+' page (law firm, updated '+R[k]+')');}
const T={'medication/cbd-oil/cyprus':'tried 2026-12-23 step 2: WebSearch for named unofficial; only cannabisregulations.ai aggregator and retailer blogs, no law-firm page; CMS guide has no Cyprus page (404)',
'medication/cbd-oil/netherlands':'tried 2026-12-23 step 2: Houthoff factsheet 404, belastingdienst opium page 404 in curl; CMS NL page has no traveller CBD rule; blenheim.nl snippet only',
'medication/cbd-oil/turkey':'tried 2026-12-23 step 2: WebSearch; mondaq law-firm article on 2025-26 cannabis regulation found, not yet read; other results travel sites that conflict',
'medication/cbd-oil/thailand':'tried 2026-12-23 step 2: WebSearch; tilleke.com guide and nationthailand articles found, not yet read',
'medication/cbd-oil/luxembourg':'tried 2026-12-23 step 2: CMS Luxembourg page read, no CBD paragraph',
'medication/cbd-oil/serbia':'tried 2026-12-23 step 2: CMS Serbia page read, no CBD paragraph'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
