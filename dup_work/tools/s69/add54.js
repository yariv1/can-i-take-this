const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Pseudoephedrine","Panama"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const lt={label:'Lithuanian Customs \u2014 medicine during a trip',url:'https://muitine.lrv.lt/en/for-passengers/medicine-during-a-trip/'};
const jo={unofficial:true,label:'Unofficial: Jordan News quoting the JFDA director-general (2022)',url:'https://jordannews.jo/section_106/section/title_19609'};
const jm={label:'Embassy of Jamaica in Brussels \u2014 importation of prescription drugs to Jamaica',url:'https://jamaica-brussels.be/importation-of-prescription-drugs-to-jamaica/'};
const fj={label:'Fiji Revenue and Customs Service \u2014 customs FAQs',url:'https://frcs.org.fj/?p=9584'};
const add=[
C('Pseudoephedrine','Lithuania','permit','Carry a doctor\u2019s certificate; without one, no more than 10 packages a calendar month.','Lithuanian Customs may ask for a doctor\u2019s certificate showing the medicine is prescribed and the amount is needed. Without it, no more than 10 packages of medicine may be brought once a calendar month. The certificate may not be valid longer than 6 months.','Narcotic and psychotropic medicines have stricter rules and limits. The page does not name pseudoephedrine.','Limit applies',lt),
C('Pseudoephedrine','Jordan','permit','Up to three months\u2019 supply for personal use, with a prescription.','Jordan News reports that the head of the Jordan Food and Drug Administration said travellers may bring medicine for personal use for up to three months, and need a medical prescription to bring unregistered medicine.','Commercial quantities are seized. This is a newspaper report of the authority\u2019s statement and does not name pseudoephedrine.','Limit applies',jo),
C('Pseudoephedrine','Jamaica','permit','Carry the prescription copy, original containers and a doctor\u2019s letter.','The Jamaican embassy in Brussels says visitors may bring regular prescriptions with a copy showing name, quantity, strength and dosage, in labelled original containers, with a letter from the doctor naming the condition.','Medicines containing narcotics need a special permit from the Ministry of Health and Wellness. The page does not name pseudoephedrine.','Prescription needed',jm),
C('Tramadol','Jamaica','permit','Medicines containing narcotics need a special permit from the Ministry of Health.','The Jamaican embassy in Brussels says prescriptions containing narcotic drugs need a special permit from the Ministry of Health and Wellness, requested before travel with a doctor\u2019s letter, a prescription copy and flight details.','Other prescriptions need a copy, original containers and a doctor\u2019s letter. The page does not name tramadol, so check whether yours counts as a narcotic.','Depends',jm),
C('Tramadol','Fiji','permit','Carry a doctor\u2019s prescription, and check with Fiji\u2019s medicines regulator first.','Fiji Revenue and Customs Service says anyone carrying prescription medicines or controlled drugs should have a prescription from their doctor, stating the medicine is used under a doctor\u2019s direction and is needed for their wellbeing.','You must also check with Fiji Pharmaceutical and Biomedical Services before bringing in any medicine. The page does not name tramadol.','Prescription needed',fj),
C('Pseudoephedrine','Fiji','permit','Carry a doctor\u2019s prescription, and check with Fiji\u2019s medicines regulator first.','Fiji Revenue and Customs Service says anyone carrying prescription medicines should have a prescription from their doctor, stating the medicine is used under a doctor\u2019s direction and is needed for their wellbeing.','You must also check with Fiji Pharmaceutical and Biomedical Services before bringing in any medicine. The page does not name pseudoephedrine.','Prescription needed',fj)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/sudafed/lithuania','official','read 2026-12-23: Lithuanian Customs medicine page (Wayback): certificate, 10 packages/month without; narcotic limits; pseudoephedrine not named');
A('medication/sudafed/jordan','unofficial','read 2026-12-23: Jordan News 25 Jul 2022 quoting JFDA DG: 3 months personal use, prescription; pseudoephedrine not named');
A('medication/sudafed/jamaica','official','read 2026-12-23: Jamaican embassy Brussels page: prescription copy, containers, letter; narcotics permit; pseudoephedrine not named');
A('medication/tramadol/jamaica','official','read 2026-12-23: same page: narcotic prescriptions need MOH special permit; tramadol not named');
A('medication/tramadol/fiji','official','read 2026-12-23: FRCS FAQ: prescription, check FPBS; tramadol not named');
A('medication/sudafed/fiji','official','read 2026-12-23: FRCS FAQ: prescription, check FPBS; pseudoephedrine not named');
const T={'medication/sudafed/egypt':'tried 2026-12-23 step 1: EDA alert page read: about medicines leaving Egypt, not arrivals',
'medication/tramadol/seychelles':'tried 2026-12-23 step 1: SRC passenger brochure read, no medicine rule',
'medication/sudafed/seychelles':'tried 2026-12-23 step 1: SRC passenger brochure read, no medicine rule',
'medication/cbd-oil/sri-lanka':'tried 2026-12-23 step 1/2: customs.gov.lk lists detections only; Thai embassy advisory cannabis general; compliance sites',
'medication/cbd-oil/georgia':'tried 2026-12-23 step 2: OC Media and Constitutional Court cover consumption, not CBD products for travellers',
'medication/cbd-oil/croatia':'tried 2026-12-23 step 1/2: NN 39/2019 covers cultivation; no traveller rule',
'medication/sudafed/peru':'tried 2026-12-23 step 1: DIGEMID Consideraciones 2026 snippet only; pseudoephedrine precursor in law, no traveller text read'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
