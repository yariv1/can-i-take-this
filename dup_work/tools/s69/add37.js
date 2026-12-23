const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\['Tramadol',"Qatar"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const fi={label:'Fimea \u2014 EMA assesses the safety of medicines containing pseudoephedrine (Finland: prescription combinations only)',url:'https://fimea.fi/en/-/european-medicines-agency-assesses-the-safety-of-medicinal-products-containing-pseudoephedrine'};
const si={label:'Unofficial: package leaflet for a paracetamol-pseudoephedrine cold product sold in Slovenia (Plivamed, hosted by Lekarna Ljubljana)',url:'https://www.lekarnaljubljana.si/files/dokumenti/Plivamed_1695820927.pdf',unofficial:true};
const add=`['Pseudoephedrine',"Finland",'rx',${J('Prescription only: Finland sells it only in prescription combinations.')},[${J('Finland\u2019s medicines agency Fimea says pseudoephedrine is sold there only combined with an antihistamine (Acriseu, Aerinaze, Cirrus, Duact), all prescription medicines for short-term allergic rhinitis.')},${J('Sudafed-type cold products bought abroad are not part of that range. Carry your prescription if you have one, and the original pack.')}],'Prescription needed',${J(fi)},false],
['Pseudoephedrine',"Slovenia",'ok',${J('Cold products with pseudoephedrine are sold without prescription in pharmacies.')},[${J('The package leaflet of a paracetamol, pseudoephedrine and vitamin C cold product sold in Slovenia says it is available without a prescription, dispensed in pharmacies.')},${J('That covers this type of combination only. Keep any pseudoephedrine product in its original pack in a personal quantity.')}],'Limit applies',${J(si)},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
log['medication/sudafed/finland'].official.push('read 2026-12-23: fimea.fi EMA-assessment notice (Wayback copy, site 403 to bots): pseudoephedrine only in prescription antihistamine combinations Acriseu, Aerinaze, Cirrus, Duact');
const s=log['medication/sudafed/slovenia'];s.unofficial=s.unofficial||[];s.unofficial.push('read 2026-12-23: Plivamed paracetamol/pseudoephedrine leaflet on lekarnaljubljana.si: dispensed without prescription in pharmacies');
const T={'medication/sudafed/egypt':'tried 2026-12-23 step 1: edaegypt.gov.eg pseudoephedrine dispensing guideline PDF downloaded but Arabic text garbled in pdftotext; goodsacrossborders says pharmacy-only (not used)',
'medication/sudafed/denmark':'tried 2026-12-23 step 1+2: laegemiddelstyrelsen search shows no pseudoephedrine status page; EMA notices only',
'medication/sudafed/norway':'tried 2026-12-23 step 2: fhi.no / EMA notices only; no Norwegian status found',
'medication/sudafed/sweden':'tried 2026-12-23 step 2: Lakemedelsverket/1177 pages found do not state pseudoephedrine status',
'medication/sudafed/iceland':'tried 2026-12-23 step 1+2: lyfjastofnun.is not in results; EMA notices only',
'medication/sudafed/italy':'tried 2026-12-23 step 1+2: aifa.gov.it notices; altroconsumo says many OTC, Aerinaze/Naristar need repeatable prescription; no Sudafed entry',
'medication/sudafed/switzerland':'tried 2026-12-23 step 1: swissmedic HPC lists Pretufen, Pretuval, NeoCitran; dispensing category not stated',
'medication/sudafed/taiwan':'tried 2026-12-23 step 1: fda.gov.tw/mohw.gov.tw notices on personal medicine; no Taiwan pseudoephedrine class found',
'medication/sudafed/south-africa':'tried 2026-12-23 step 1+2: SAHPRA schedules PDF not read; Clicks listing says Schedule 2 for Sudafed Sinus Pain',
'medication/sudafed/peru':'tried 2026-12-23 step 1: digemid.minsa.gob.pe alerts on pseudoephedrine safety; no sale condition stated'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
