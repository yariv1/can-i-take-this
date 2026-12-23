const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\["Pseudoephedrine","Argentina"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const add=[
C('Cannabidiol','Costa Rica','ok','CBD products are registered and sold, mostly as foods.','La Naci\u00f3n reports 333 CBD products registered with the Ministry of Health, 77% of them classed as foods, under the cannabis and hemp law (Ley 10113).','The report covers products sold in Costa Rica and not what a visitor may carry in, so keep the product in its labelled pack.','Depends',{label:'Unofficial: La Naci\u00f3n \u2014 CBD product registrations in Costa Rica (Ministry of Health data)',url:'https://www.nacion.com/economia/consumo/registro-de-productos-con-cbd-en-costa-rica-crece/DJHTVT27FJE7BH2O6HDMHGXUCQ/story/',unofficial:true}),
C('Cannabidiol','Cyprus','permit','Shops need a pharmaceutical services licence to sell CBD.','Cyprus Mail reports that shops selling products with THC or CBD in Cyprus need a licence from the pharmaceutical services.','The article is about sale, not about visitors carrying their own CBD, so check with the Pharmaceutical Services before you bring any.','Depends',{label:'Unofficial: Cyprus Mail \u2014 THC in high street products to increase',url:'https://cyprus-mail.com/2024/02/02/thc-in-high-street-products-to-increase',unofficial:true})
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/cbd-oil/costa-rica','unofficial','read 2026-12-23: nacion.com 333 CBD products registered with Ministerio de Salud');
A('medication/cbd-oil/cyprus','unofficial','read 2026-12-23: cyprus-mail.com 2 Feb 2024: shops selling THC/CBD products need pharmaceutical services licence');
const T={'medication/cbd-oil/israel':'tried 2026-12-23 step 1/2: gov.il pages cover cannabis import for authorised importers; jpost CBD article unreadable',
'medication/cbd-oil/india':'tried 2026-12-23 step 1/2: law-firm/AYUSH commentary only, no official traveller text',
'medication/cbd-oil/jamaica':'tried 2026-12-23 step 1/2: CLA permits per government page; no CBD traveller rule read',
'medication/cbd-oil/nigeria':'tried 2026-12-23 step 1/2: sources conflict (NAFDAC registration route vs NDLEA)',
'medication/cbd-oil/dominican-republic':'tried 2026-12-23 step 1/2: Law 50-88 not read for CBD; secondary conflict',
'medication/cbd-oil/serbia':'tried 2026-12-23 step 1/2: CMS Serbia page read, no CBD paragraph',
'medication/cbd-oil/kenya':'tried 2026-12-23 step 1/2: Act Cap 245 text does not name CBD; secondary only',
'medication/cbd-oil/greece':'tried 2026-12-23 step 1/2: Law 5302/2026 per press; CBD oils rule not read from gazette'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
