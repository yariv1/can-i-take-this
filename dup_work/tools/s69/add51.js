const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Tramadol","Kuwait"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const is={label:'Icelandic Medicines Agency \u2014 travelling with medicines',url:'https://island.is/en/o/ima/travelling-with-medicines'};
const ee={label:'Estonian State Agency of Medicines \u2014 travelling with medicines (presentation, Aug 2024)',url:'https://tervisekassa.ee/sites/default/files/perearstid/Infop%C3%A4evad/ravimitega_reisimine.pdf'};
const add=[
C('Pseudoephedrine','Iceland','permit','Carry a doctor\u2019s note; narcotic and psychotropic medicines are limited.','The Icelandic Medicines Agency says anyone carrying medicines to or from Iceland must be able to show the need with a certificate, prescription or doctor\u2019s statement, and that they were obtained lawfully.','Narcotic and psychotropic medicines are limited to 30 days\u2019 supply, or 7 days if obtained abroad by a resident. The page does not name pseudoephedrine.','Depends',is),
C('Pseudoephedrine','Estonia','permit','Over-the-counter: up to 10 medicines, 5 packs each; prescription: as prescribed.','Estonia\u2019s State Agency of Medicines says non-prescription medicines may be carried up to 10 different products and 5 retail packs of each. Prescription medicines may be carried in the prescribed amount, with the e-prescription printout or a copy.','Narcotic and psychotropic medicines have separate rules and may need a Schengen certificate or an agency permit. The slides do not name pseudoephedrine.','Depends',ee)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/sudafed/iceland','official','read 2026-12-23: island.is/en/o/ima travelling with medicines: certificate/prescription, narcotic 30 days, 7 days if obtained abroad; pseudoephedrine not named');
A('medication/sudafed/estonia','official','read 2026-12-23: Ravimiamet presentation (tervisekassa.ee PDF) Aug 2024: OTC 10 medicines x 5 packs, prescription as prescribed; pseudoephedrine not named');
const T={'medication/tramadol/ireland':'tried 2026-12-23 step 1: gov.ie Schengen page not archived; HPRA search snippet: Article 75 certificate 30 days; tramadol not named',
'medication/cbd-oil/serbia':'tried 2026-12-23 step 2: CMS Serbia guide read, no consumer CBD rule; compliance sites only',
'medication/cbd-oil/netherlands':'tried 2026-12-23 step 2: CMS Netherlands guide read: hemp THC 0.2%, no CBD import rule; Houthoff factsheet seen',
'medication/cbd-oil/morocco':'tried 2026-12-23 step 2: CMS Morocco guide read: ANRAC authorised cosmetic/supplement use only; no traveller rule',
'medication/cbd-oil/luxembourg':'tried 2026-12-23 step 2: CMS Luxembourg guide read: medicinal cannabis only',
'medication/tramadol/morocco':'tried 2026-12-23 step 1/2: no ministry or ADII page found; sources conflict',
'medication/tramadol/kenya':'tried 2026-12-23 step 1: PPB traveller page not found',
'medication/cbd-oil/cambodia':'tried 2026-12-23 step 2: WTO/Cambodia trade portal pages name Table I narcotics, CBD not confirmed',
'medication/cbd-oil/dominican-republic':'tried 2026-12-23 step 2: Law 50-88 does not name CBD; compliance sites only',
'medication/cbd-oil/mauritius':'tried 2026-12-23 step 1/2: MRA customs pages read (tramadol notice only); US advisory general'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
