const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Cannabidiol","Latvia"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const tw={label:'Taiwan Food and Drug Administration \u2014 carrying controlled drugs for personal use',url:'https://www.fda.gov.tw/ENG/newsContent.aspx?id=31314'};
const kw={label:'Unofficial: Arab Times \u2014 Kuwait Ministerial Resolution 302/2025 on narcotic and psychotropic medicines for arrivals',url:'https://www.arabtimesonline.com/news/kuwait-introduces-new-rule-requiring-prescriptions-for-medicines-at-entry',unofficial:true};
const add=[
C('Tramadol','Taiwan','permit','Carry a doctor\u2019s certificate; controlled drugs up to six months, not by post.','Taiwan\u2019s FDA says travellers carrying controlled drugs for personal use should have a diagnosis certificate or doctor\u2019s prescription. Controlled drugs brought in must match it, are limited to six months\u2019 supply, and must be carried by you, not mailed.','The page does not name tramadol. Check whether your medicine is on the controlled list on the TFDA website.','Depends',tw),
C('Pseudoephedrine','Taiwan','permit','Carry a prescription or certificate; six months at most if controlled.','Taiwan\u2019s FDA reminds travellers to carry a diagnosis certificate or prescription from a medical institution. If the medicine is a controlled drug it is limited to six months\u2019 supply and cannot be sent by mail or courier.','The page does not name pseudoephedrine, so whether it counts as controlled is not stated there.','Depends',tw),
C('Tramadol','Kuwait','permit','Narcotics 15 days, psychotropics one month, with certified papers.','A newspaper report on Kuwait\u2019s Ministerial Resolution 302/2025 says arriving patients may bring narcotic drugs for up to 15 days\u2019 treatment and psychotropic substances for up to one month, with a medical report or prescription certified by Kuwait\u2019s health office or embassy abroad.','Without certification customs holds the medicine until an airport clinic doctor certifies it within 24 hours. The report does not say which group tramadol falls in.','Depends',kw)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e){console.log('nolog',k);return}e[f]=e[f]||[];e[f].push(t)};
A('medication/tramadol/taiwan','official','read 2026-12-23: fda.gov.tw controlled drugs for personal use: certificate, six months, not by mail; tramadol not named');
A('medication/sudafed/taiwan','official','read 2026-12-23: fda.gov.tw same page; pseudoephedrine not named');
A('medication/tramadol/kuwait','unofficial','read 2026-12-23: Arab Times 21 Dec 2025 on Resolution 302/2025: narcotics 15 days, psychotropics one month, certification');
const T={'medication/sudafed/bahrain':'tried 2026-12-23 step 1/2: no NHRA traveller page found; only dispensing circulars and law-firm summary',
'medication/sudafed/south-africa':'tried 2026-12-23 step 1: SAHPRA gazette/schedules found, no traveller page read',
'medication/tramadol/south-africa':'tried 2026-12-23 step 1: SAHPRA gazette/schedules found, no traveller page read',
'medication/sudafed/jordan':'tried 2026-12-23 step 1: jfda.jo pseudoephedrine PDF not archived/reachable; Jordan Times Cloudflare',
'medication/tramadol/malaysia':'tried 2026-12-23 step 1: pharmacy.moh.gov.my FAQ Wayback copy loaded without readable answer text',
'medication/tramadol/jamaica':'tried 2026-12-23 step 1: mfaft.gov.jm importation page not archived',
'medication/sudafed/italy':'tried 2026-12-23 step 1: salute.gov.it page returns only a script shell; Swiss pages not Italian rules',
'medication/sudafed/saudi-arabia':'tried 2026-12-23 step 1: SFDA news 19049 not archived; clearance via cds.sfda.gov.sa for listed medicines per search',
'medication/sudafed/brazil':'tried 2026-12-23 step 1: Receita/Anvisa pages found, no pseudoephedrine line read',
'medication/tramadol/cuba':'tried 2026-12-23 step 2: directoriocubano.info page loaded, no tramadol line',
'medication/cbd-oil/sri-lanka':'tried 2026-12-23 step 2: only a compliance site found'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
