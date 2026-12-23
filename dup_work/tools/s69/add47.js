const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Pseudoephedrine","Qatar"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const no={label:'Norwegian Medical Products Agency (DMP) \u2014 bringing medicines into Norway by travel',url:'https://www.dmp.no/en/manufacturing-import-and-retailing-of-medicines/importing-medicines-for-personal-use/bringing-medicines-into-norway-by-travel'};
const cz={label:'Czech Ministry of Foreign Affairs \u2014 travelling to Czechia with medication',url:'https://mzv.gov.cz/singapore/en/visa_and_consular_information/travelling_to_czechia/travelling_with_medication.html'};
const kr={label:'Unofficial: The Asia Business Daily \u2014 CBD from excluded cannabis parts still a narcotic, MFDS says',url:'https://www.asiae.co.kr/en/article/2025061014224423789',unofficial:true};
const add=[
C('Pseudoephedrine','Norway','ok','Up to one year\u2019s use from the EEA, three months from elsewhere.','Norway\u2019s Medical Products Agency says you may carry medicines for personal use equivalent to one year\u2019s use when travelling within the EEA, or three months\u2019 use when arriving from outside the EEA.','The page does not name pseudoephedrine. Medicines that contain narcotic substances follow stricter rules, with a doctor\u2019s prescription and documentation required.','Limit applies',no),
C('Tramadol','Czechia','permit','Personal quantity only, with a doctor\u2019s letter or prescription.','The Czech Foreign Ministry says travellers carrying narcotic or psychotropic medication into Czechia should bring only a personal quantity matching the length of stay, and a letter or prescription from their doctor saying it is for personal use.','Declare it at the border if asked and show the letter. The page does not name tramadol, so check whether it counts as a narcotic or psychotropic medicine.','Depends',cz),
C('Cannabidiol','South Korea','ban','Korea treats CBD as a narcotic, even from seeds, roots or stems.','Per the Asia Business Daily, South Korea\u2019s Ministry of Food and Drug Safety said in June 2025 that CBD from the excluded parts of cannabis (seeds, roots, mature stems) is still classed as cannabis, a narcotic.','Possession, use, import and sale of such products need a legal exception, such as an approved medicine. The report is a news article quoting the ministry.','Not allowed',kr)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e){console.log('nolog',k);return}e[f]=e[f]||[];e[f].push(t)};
A('medication/sudafed/norway','official','read 2026-12-23: dmp.no bringing medicines by travel: EEA 1 year, non-EEA 3 months, narcotics stricter; pseudoephedrine not named');
A('medication/tramadol/czechia','official','read 2026-12-23: mzv.gov.cz travelling with medication: personal quantity, doctor letter; tramadol not named');
A('medication/cbd-oil/south-korea','unofficial','read 2026-12-23: Asia Business Daily quoting MFDS 10 Jun 2025: CBD from excluded parts still narcotic');
const T={'medication/cbd-oil/saudi-arabia':'tried 2026-12-23 step 1: sfda.gov.sa prohibited-ingredients page not reachable by curl; step 2 search found only commercial sites',
'medication/cbd-oil/turkey':'tried 2026-12-23 step 2: searched law firms; Mondaq regulation article read, no traveller rule',
'medication/sudafed/netherlands':'tried 2026-12-23 step 1: government.nl medication page read; Opium Act generic, pseudoephedrine not named',
'medication/tramadol/belgium':'tried 2026-12-23 step 1: fagg-afmps.be page read, no tramadol line'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
