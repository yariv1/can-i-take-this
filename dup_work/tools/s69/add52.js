const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Pseudoephedrine","Estonia"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const tr={label:'Turkish Ministry of Foreign Affairs \u2014 announcement on customs rules for medication (2012)',url:'https://belgrade-emb.mfa.gov.tr/Mission/ShowAnnouncement/162663'};
const inn={label:'India Department of Revenue \u2014 international travellers requiring narcotic drugs for medical use',url:'https://dor.gov.in/international-travellers-requiring-ndps-medical-use'};
const add=[
C('Tramadol','Turkey','permit','Carry a doctor\u2019s report or prescription stating the dose; narcotic-content medicines need the same.','A Turkish embassy announcement, citing the 2011 customs circular, says a reasonable amount of medicine for personal treatment is allowed with a report from a health institution or doctor, or a prescription, stating the medicine and the dose needed during the stay.','Medicines with narcotic content need the same document. The announcement is dated 2012 and does not name tramadol.','Depends',tr),
C('Pseudoephedrine','Turkey','permit','A reasonable amount for your own treatment, with a doctor\u2019s report or prescription.','A Turkish embassy announcement, citing the 2011 customs circular, says a reasonable amount of medicine for personal treatment is allowed with a report from a health institution or doctor, or a prescription, stating the medicine and the dose needed during the stay.','The announcement is dated 2012 and does not name pseudoephedrine.','Depends',tr),
C('Pseudoephedrine','India','permit','Narcotic or psychotropic medicines need the Narcotics Commissioner\u2019s permission before you travel.','India\u2019s Department of Revenue says drugs listed in Schedule I of the NDPS Rules are prohibited, and that travellers who need a narcotic or psychotropic medicine should ask the Narcotics Commissioner for permission well before departure, with the prescription.','The page does not name pseudoephedrine, so check whether your product falls under these rules before you travel.','Approval needed',inn)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/tramadol/turkey','official','read 2026-12-23: Turkish embassy Belgrade announcement (2012, circular 2011/39): report or prescription with dose; narcotic content same; tramadol not named');
A('medication/sudafed/turkey','official','read 2026-12-23: same announcement: reasonable amount with report or prescription; pseudoephedrine not named');
A('medication/sudafed/india','official','read 2026-12-23: dor.gov.in: Narcotics Commissioner permission for narcotic/psychotropic drugs; pseudoephedrine not named');
const T={'medication/tramadol/greece':'tried 2026-12-23 step 1/2: eof.gr not found by search; UK FCDO lists clearance@eof.gr contact only',
'medication/tramadol/cyprus':'tried 2026-12-23 step 1: no Cyprus Pharmaceutical Services traveller page found',
'medication/tramadol/israel':'tried 2026-12-23 step 1: gov.il carrying-medication page is JS-only, no text; permit page is for importers',
'medication/tramadol/colombia':'tried 2026-12-23 step 1: FNE/INVIMA pages are importer rules, no traveller rule',
'medication/tramadol/costa-rica':'tried 2026-12-23 step 1: Ministerio de Salud pages are prescriber/dispenser manuals',
'medication/tramadol/indonesia':'tried 2026-12-23 step 1: beacukai page empty; only commercial guides',
'medication/tramadol/portugal':'tried 2026-12-23 step 1: Infarmed pages are for companies; Observador July 2026 article general',
'medication/tramadol/lebanon':'tried 2026-12-23 step 1/2: no MoPH traveller page; customs guides only',
'medication/sudafed/malta':'tried 2026-12-23 step 1: Medicines Authority travelling page read: Schengen certificate only, no drug rule'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
