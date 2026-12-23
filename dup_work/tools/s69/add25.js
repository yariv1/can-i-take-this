const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\['Pseudoephedrine','Ireland'[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const add=`['Cannabidiol','Sweden','rx',${J('Treated as a medicine: only approved CBD medicines may be sold.')},[${J('Läkemedelsverket says CBD oils meant to be swallowed or inhaled generally must be approved as medicines before they can be sold, and two CBD medicines are approved in Sweden.')},${J('Holding a bought medicine is not an offence in itself, but a product containing narcotics, which includes THC, can be illegal to hold. Check the ingredient list against the agency\u2019s narcotics list.')}],'Medicine rules apply',{label:'Läkemedelsverket \u2014 rules for selling CBD oil (forum answer, 15 Oct)',url:'https://fragor.lakemedelsverket.se/org/lakemedelsverket/d/regler-for-forsaljning-av-cbd-olja/'},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
log['medication/cbd-oil/sweden'].official.push('read 2026-12-22: fragor.lakemedelsverket.se CBD oil answer + "Är min produkt olaglig?" answer: oral/inhaled CBD oils need medicine approval; narcotic-containing products illegal to hold');
const T={'medication/cbd-oil/israel':'tried 2026-12-22: gov.il pages script shell, Wayback copy 403/empty',
'medication/cbd-oil/finland':'tried 2026-12-22: fimea.fi CBD page 403, Wayback copy 404',
'medication/sudafed/brazil':'tried 2026-12-22: Anvisa RDC 999/2025 read: pseudoephedrine in the precursor list F3/D2 (Federal Police control of trade); text gives no traveller rule'};
for(const k in T){if(log[k]&&!log[k].other.includes(T[k]))log[k].other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
