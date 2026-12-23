const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\["Pseudoephedrine","India"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const kr={label:'Korean Ministry of Foreign Affairs \u2014 guideline on permit to bring in narcotics for self-treatment',url:'https://mofa.go.kr/be-en/brd/m_7437/view.do?seq=761077'};
const pa={unofficial:true,label:'Unofficial: La Prensa (Panama) quoting the head of Customs (2022)',url:'https://www.prensa.com/sociedad/nadie-incautara-medicinas-de-uso-personal-tayra-barsallo/'};
const add=[
C('Pseudoephedrine','South Korea','permit','Medicines with controlled substances need a permit from the food and drug ministry first.','Korea\u2019s Ministry of Food and Drug Safety gives a permit to bring in narcotic-containing medicine for self-treatment. Apply at least 10 business days before arrival with a passport copy, flight booking, doctor\u2019s letter and prescription. The supply may not exceed 90 days.','Such medicines cannot be posted to Korea and must go in hand luggage. The guideline does not name pseudoephedrine.','Approval needed',kr),
C('Pseudoephedrine','Panama','permit','Medicines for personal use are fine; a bag full of medicine is not.','The head of Panama\u2019s Customs authority told La Prensa in 2022 that medicines for personal use should cause no problem, but a suitcase full of medicine is not normal. The traveller form asks whether they are for commercial use.','No quantity limit was given and pseudoephedrine was not named. This is a newspaper report of an official statement.','Limit applies',pa)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/sudafed/south-korea','official','read 2026-12-23: Korean MOFA (Embassy Belgium) guideline: MFDS permit for narcotic medicine, 90 days, 10 business days; pseudoephedrine not named');
A('medication/sudafed/panama','unofficial','read 2026-12-23: La Prensa 28 Jul 2022 quoting Customs director: personal-use medicines fine; pseudoephedrine not named');
const T={'medication/sudafed/austria':'tried 2026-12-23 step 1: sozialministerium page for entering Austria not readable via curl; search snippet: 5 days free, 5-30 days prescription for narcotics; pseudoephedrine not named',
'medication/sudafed/italy':'tried 2026-12-23 step 1: salute.gov.it behind Gcore check',
'medication/sudafed/brazil':'tried 2026-12-23 step 1: Anvisa pages cover importers, no traveller text read',
'medication/sudafed/bahrain':'tried 2026-12-23 step 1/2: no NHRA traveller page; commercial guides only',
'medication/cbd-oil/maldives':'tried 2026-12-23 step 1/2: Maldives customs blog read (image tweet only); MFDA guideline not traveller-specific',
'medication/cbd-oil/oman':'tried 2026-12-23 step 1: moh.gov.om PDF damaged in curl and Wayback; CBD not named in snippets',
'medication/cbd-oil/vietnam':'tried 2026-12-23 step 2: embassy medication page does not name CBD; tourism guides only',
'medication/cbd-oil/nigeria':'tried 2026-12-23 step 1/2: only enforcement news, no traveller rule'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
