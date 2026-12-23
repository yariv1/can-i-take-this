const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\['Tramadol',"Slovakia"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const fr={label:'ANSM \u2014 prescription now required for every pseudoephedrine cold medicine (10 Dec 2024)',url:'https://ansm.sante.fr/actualites/rhume-ordonnance-obligatoire-pour-toute-dispensation-de-medicament-a-base-de-pseudoephedrine'};
const ch={label:'Swissmedic \u2014 entering Switzerland with medicinal products',url:'https://www.swissmedic.ch/en/product-safety/narcotics/Kranke-Reisende/einreise-in-die-schweiz-mit-medikamenten'};
const ru={label:'Unofficial: Government Decree No. 681 (consolidated text) \u2014 list of narcotics, psychotropics and precursors',url:'https://sudact.ru/law/postanovlenie-pravitelstva-rf-ot-30061998-n-681/',unofficial:true};
const add=`['Pseudoephedrine',"France",'rx',${J('Prescription needed in France since 11 December 2024.')},[${J('ANSM moved pseudoephedrine to list I of poisonous substances, so oral cold medicines such as Actifed Rhume, Dolirhume, Humex Rhume, Nurofen Rhume and Rhinadvil Rhume are dispensed in pharmacies on prescription only.')},${J('ANSM also advises against pseudoephedrine for a cold even with a prescription. Bring your own prescription and the original pack.')}],'Prescription needed',${J(fr)},false],
['Pseudoephedrine',"Switzerland",'permit',${J('Up to one month\u2019s supply for your own use.')},[${J('Swissmedic says private travellers may bring one month\u2019s supply of medicines that are not narcotics, counted from the doctor\u2019s prescription or the leaflet dose, with no certificate needed.')},${J('Medicines for another person may not be imported. Swissmedic does not name pseudoephedrine, so carry it in the original pack.')}],'Limit applies',${J(ch)},false],
['Tramadol',"Switzerland",'permit',${J('One month\u2019s supply, with a certificate advised if it counts as a narcotic.')},[${J('Swissmedic allows one month\u2019s supply of medicines for your own use. For medicines classed as narcotics the limit is a 30-day treatment, in the original pack in hand luggage, with a certificate per medicine.')},${J('Swissmedic does not name tramadol on this page. A stay over a month needs a Swiss doctor\u2019s prescription; no exceptions are possible.')}],'Limit applies',${J(ch)},false],
['Pseudoephedrine',"Russia",'permit',${J('Controlled as a precursor in mixtures of 10 percent or more.')},[${J('Russian Government Decree No. 681 lists pseudoephedrine at a concentration of 10 percent or more among the controlled precursors.')},${J('The decree does not say if a particular cold tablet reaches that share. Ask the Russian authorities and carry the prescription and the original pack.')}],'Depends',${J(ru)},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/sudafed/france','official','read 2026-12-23: ansm.sante.fr 10 Dec 2024 notice: pseudoephedrine on list I, prescription mandatory from 11 Dec 2024');
A('medication/sudafed/switzerland','official','read 2026-12-23: swissmedic.ch entering Switzerland: one month of non-narcotic medicines, no certificate');
A('medication/tramadol/switzerland','official','read 2026-12-23: swissmedic.ch entering Switzerland: narcotics 30 days, certificate advised; tramadol not named');
A('medication/sudafed/russia','unofficial','read 2026-12-23: sudact.ru consolidated Decree 681: pseudoephedrine 10 percent or more in precursor list');
const T={'medication/sudafed/bulgaria':'tried 2026-12-23 step 1: mfa.bg medications guide read: concerns residents leaving Bulgaria, not visitors; pseudoephedrine not named',
'medication/tramadol/bulgaria':'tried 2026-12-23 step 1: mfa.bg medications guide read (residents travelling abroad only); bda.bg law PDFs do not name tramadol',
'medication/sudafed/south-africa':'tried 2026-12-23 step 1: gov.za scheduling notice for ephedrine/pseudoephedrine found, PDF damaged; sahpra consolidated schedules not read',
'medication/sudafed/austria':'tried 2026-12-23 step 1+2: basg.gv.at PV texts and oesterreich.gv.at read in search: no dispensing category stated',
'medication/sudafed/italy':'tried 2026-12-23 step 1: aifa.gov.it pseudoephedrine notes (safety only), SOP status not stated',
'medication/sudafed/brazil':'tried 2026-12-23 step 1: anvisa RDC lists searched, pseudoephedrine not found in results',
'medication/sudafed/indonesia':'tried 2026-12-23 step 1+2: BPOM 5/2026 PDF (host unreachable), klikdokter/halodoc conflict, not used',
'medication/tramadol/romania':'tried 2026-12-23 step 1+2: legislatie.just.ro Law 339/2005 pages (403 earlier), anm.ro RCP read, Mediately special prescription not used'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
