const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\['Pseudoephedrine',"Slovenia"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const mu={label:'Mauritius Revenue Authority \u2014 customs FAQ: can a passenger bring medicines',url:'https://www.mra.mu/index.php/faqs/custom'};
const mv={label:'Unofficial: Velana International Airport arrival guide (quotes Maldives Customs rules for medicine)',url:'https://velana.macl.aero/guide/arrival',unofficial:true};
const add=`['Pseudoephedrine',"Mauritius",'rx',${J('Allowed for a passenger under treatment, with a valid prescription.')},[${J('The Mauritius Revenue Authority says a passenger under medical treatment may bring their medicines if a valid prescription from a medical practitioner supports them.')},${J('Drugs and psychotropic substances are restricted goods that need a permit. The FAQ does not name pseudoephedrine, so carry the prescription and the original pack.')}],'Prescription needed',${J(mu)},false],
['Pseudoephedrine',"Maldives",'rx',${J('Medicine needs a valid prescription for personal use.')},[${J('The Velana airport arrival guide, quoting Maldives Customs, says medicine needs a valid prescription from a registered medical practitioner for personal use.')},${J('Commercial quantities need a permit from the Maldives Food and Drug Authority. The guide does not name pseudoephedrine, so carry the prescription and the original pack.')}],'Prescription needed',${J(mv)},false],
['Tramadol',"Maldives",'rx',${J('Controlled drugs need a valid prescription for personal use.')},[${J('The Velana airport arrival guide, quoting Maldives Customs, says a valid prescription from a registered medical practitioner is required to import controlled drugs for personal use only.')},${J('Commercial quantities need a permit from the Maldives Food and Drug Authority. The guide does not name tramadol, so carry the prescription and the original pack.')}],'Prescription needed',${J(mv)},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const O=(k,t)=>{const e=log[k];e.official=e.official||[];e.official.push(t)};
O('medication/sudafed/mauritius','read 2026-12-23: mra.mu customs FAQ: medicines with valid prescription for passenger under treatment');
for(const k of ['sudafed','tramadol']){const e=log['medication/'+k+'/maldives'];e.unofficial=e.unofficial||[];e.unofficial.push('read 2026-12-23: velana.macl.aero arrival guide quoting customs.gov.mv: prescription for personal use of medicine/controlled drugs')}
const T={'medication/sudafed/cuba':'tried 2026-12-23 step 1: Manual del Viajero (aduana.gob.cu, OnCuba copy) read: up to 10 kg of medicines, psychotropic substances prohibited; pseudoephedrine/tramadol not named',
'medication/tramadol/cuba':'tried 2026-12-23 step 1: Manual del Viajero read, tramadol not named',
'medication/sudafed/seychelles':'tried 2026-12-23 step 1: src.gov.sc Customs Instructions for Passengers PDF read, no medicine paragraph',
'medication/sudafed/fiji':'tried 2026-12-23 step 1: frcs.org.fj import page read: medicine only mentioned as urgent clearance, no rule',
'medication/tramadol/netherlands':'tried 2026-12-23 step 1: farmacotherapeutischkompas.nl tramadol page returned script shell only',
'medication/sudafed/jamaica':'tried 2026-12-23 step 1: jca.gov.jm prohibited list PDF 404 on one URL; search shows Ministry of Health permit for prescription drugs (mfaft.gov.jm page not read)'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
