const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Tramadol","Slovenia"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const rs={label:'Serbian Customs \u2014 useful information for passengers',url:'https://carina.rs/en/passengers/passenger-custom-clerance/useful-information-for-passengers.html'};
const ie={label:'Irish Department of Health \u2014 travelling into Ireland with prescribed narcotics and psychotropics',url:'https://www.gov.ie/en/department-of-health/services/travelling-into-ireland-from-schengen-countries-with-prescribed-narcotics-andor-psychotropic-substances/'};
const kw={label:'Unofficial: Arab Times \u2014 Kuwait Ministerial Resolution 302/2025',url:'https://www.arabtimesonline.com/news/kuwait-introduces-new-rule-requiring-prescriptions-for-medicines-at-entry',unofficial:true};
const cy={label:'Cyprus Customs \u2014 importation by passengers',url:'https://www.mof.gov.cy/mof/customs/customs.nsf/All/0D56470143C54886C22572BF002D7648'};
const add=[
C('Pseudoephedrine','Serbia','permit','Up to 15 days of regular therapy needs no medical opinion; more needs ministry approval.','Serbian customs allows medicine for your own use in the amount needed for regular therapy, not longer than 15 days, with no medical opinion.','For more than 15 days (up to six months), or more than one pack of up to 30 doses, or controlled psychoactive substances, approval from the ministry is needed. The page does not name pseudoephedrine.','Limit applies',rs),
C('Tramadol','Ireland','permit','Schengen arrivals need an Article 75 certificate for controlled drugs; others up to 3 months.','Irish government guidance: from 1 April 2023, Schengen residents need an Article 75 certificate for prescribed narcotics or psychotropics. Visitors from outside Schengen may bring up to 3 months of prescription medicine for their own use.','Carry the prescription or a doctor\u2019s or pharmacist\u2019s letter, in original packaging; customs decides if the paperwork supports the amount. The page does not name tramadol.','Depends',ie),
C('Pseudoephedrine','Kuwait','permit','Narcotic and psychotropic medicines need a prescription certified by Kuwait before arrival.','A Kuwaiti Ministry of Health resolution (302/2025), as reported by Arab Times: narcotic drugs up to 15 days of treatment, psychotropic substances up to one month.','Reports or prescriptions must be certified by Kuwaiti authorities abroad before arrival, or customs holds the medicine. Pseudoephedrine is not named in the report.','Approval needed',kw),
C('Tramadol','Cyprus','permit','Cyprus customs lists controlled pharmaceuticals among prohibited imports.','Cyprus Customs says narcotic drugs, psychotropic substances and other controlled pharmaceuticals are prohibited on importation.','Its list is not exhaustive and travellers are told to ask Customs headquarters or the competent authorities. The page does not name tramadol.','Depends',cy)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/sudafed/serbia','official','read 2026-12-24: carina.rs useful information: 15 days no opinion; up to 6 months ministry approval; pseudoephedrine not named');
A('medication/tramadol/ireland','official','read 2026-12-24: gov.ie (Wayback) Article 75 for Schengen residents; non-Schengen 3 months; tramadol not named');
A('medication/sudafed/kuwait','unofficial','read 2026-12-24: Arab Times 21 Dec 2025 (Wayback) on resolution 302/2025: 15 days narcotic, 1 month psychotropic, certified prescription; pseudoephedrine not named');
A('medication/tramadol/cyprus','official','read 2026-12-24: mof.gov.cy customs: controlled pharmaceuticals prohibited; tramadol not named');
const T={'medication/sudafed/saudi-arabia':'tried 2026-12-24 step 1: sfda.gov.sa closed connection, Wayback empty; SFDA clearance for narcotic/psychotropic medicines (Nov 2025) known from search only',
'medication/tramadol/greece':'tried 2026-12-24 step 1/2: no EOF page read; embassy/gov.uk pages only secondary',
'medication/tramadol/morocco':'tried 2026-12-24 step 1/2: only bladi.net/travel-site summaries, not read in full',
'medication/sudafed/malta':'tried 2026-12-24 step 1: Medicines Authority page covers Schengen certificate for residents leaving only',
'medication/sudafed/netherlands':'tried 2026-12-24 step 1: government.nl page is for people leaving the Netherlands; belastingdienst page 404',
'medication/tramadol/russia':'tried 2026-12-24 step 1: kdmid.ru PDF unreadable text; reform.news item is about Belarus'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
