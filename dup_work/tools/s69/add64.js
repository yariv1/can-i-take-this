const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Tramadol","Cuba"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const my={label:'Malaysian Ministry of Health \u2014 traveller\u2019s guide to bringing medication into Malaysia',url:'https://pharmacy.moh.gov.my/en/documents/travellers-guide-bringing-medication-malaysia.html'};
const l1='Malaysia\u2019s Ministry of Health allows medicine for your own use, or a travelling family member\u2019s, up to one month\u2019s supply by the dosage label.';
const add=[
C('Pseudoephedrine','Malaysia','permit','Up to one month of medicine; controlled ones need a prescription or doctor\u2019s letter.',l1,'Medicines controlled under the Poisons Act need a prescription or doctor\u2019s letter in English with the name, dose and quantity. The guide does not name pseudoephedrine.','Limit applies',my),
C('Tramadol','Malaysia','permit','Up to one month of medicine; controlled ones need a prescription or doctor\u2019s letter.',l1,'Narcotic-based prescription medicines must be declared on arrival and carried with a prescription or doctor\u2019s letter in English. The guide does not name tramadol.','Limit applies',my),
C('Cannabidiol','Malaysia','permit','Prescription medicine with cannabis must be declared on arrival.',l1,'Prescription medicines containing dangerous drugs such as cannabis must be declared at the border. The guide does not name CBD.','Limit applies',my)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
const r='read 2026-12-24: Malaysia MOH traveller guide PDF (Wayback of pharmacy.gov.my) + High Commission London page: 1 month, declare narcotic/cannabis medicines; drug not named';
for(const d of ['sudafed','tramadol','cbd-oil']) A('medication/'+d+'/malaysia','official',r);
const T={'medication/tramadol/bulgaria':'tried 2026-12-24 step 1: mfa.bg medicines PDF read in full: covers Bulgarian residents leaving, not entry; customs.bg did not answer',
'medication/sudafed/bulgaria':'tried 2026-12-24 step 1: same',
'medication/tramadol/kenya':'tried 2026-12-24 step 2: second search, no embassy or PPB traveller page found',
'medication/sudafed/kenya':'tried 2026-12-24 step 2: same','medication/cbd-oil/kenya':'tried 2026-12-24 step 2: same',
'medication/sudafed/seychelles':'tried 2026-12-24 step 2: second search, only travel-compliance pages; no ministry or embassy page',
'medication/tramadol/seychelles':'tried 2026-12-24 step 2: same','medication/cbd-oil/seychelles':'tried 2026-12-24 step 2: same',
'medication/sudafed/morocco':'tried 2026-12-24 step 2: customs affidavit for personal medicines only via bladi.net and aggregators',
'medication/tramadol/morocco':'tried 2026-12-24 step 2: same',
'medication/sudafed/costa-rica':'tried 2026-12-24 step 2: only a 2018 BBC Mundo piece; no ministry traveller page',
'medication/tramadol/costa-rica':'tried 2026-12-24 step 2: same',
'medication/sudafed/romania':'tried 2026-12-24 step 2: second search, only Moldova customs pages and aggregators',
'medication/tramadol/romania':'tried 2026-12-24 step 2: same',
'medication/sudafed/peru':'tried 2026-12-24 step 2: DIGEMID pages are application forms only',
'medication/tramadol/peru':'tried 2026-12-24 step 2: same',
'medication/sudafed/indonesia':'tried 2026-12-24 step 2: only aggregators and CDC general page',
'medication/tramadol/indonesia':'tried 2026-12-24 step 2: same',
'medication/tramadol/israel':'tried 2026-12-24 step 1/2: gov.il carrying-medication page empty to fetch; embassy FAQ pages empty',
'medication/sudafed/cyprus':'tried 2026-12-24 step 2: second search, only customs allowance pages and a commercial guide'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
