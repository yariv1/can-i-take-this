const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\["Cannabidiol","Vietnam"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const uk=(slug,name)=>({label:'Unofficial: UK government (FCDO) \u2014 travel advice for '+name+', health',url:'https://www.gov.uk/foreign-travel-advice/'+slug+'/health',unofficial:true});
const nn=d=>'The UK advice does not name '+d+'.';
const add=[
C('Tramadol','Russia','rx','Strong medicines need a notarised prescription in Russian.','UK government travel advice: if your medication contains narcotic or psychoactive substances, carry a prescription in your name, translated into Russian and notarised.',nn('tramadol')+' Medicines with potent or psychoactive substances also go on the customs declaration.','Prescription needed',uk('russia','Russia')),
C('Pseudoephedrine','Saudi Arabia','permit','Some prescription and over-the-counter medicines are controlled.','UK government travel advice: some prescribed or over-the-counter medicines are controlled substances in Saudi Arabia, and you may need approval from the Saudi authorities.','Carry an official prescription, hospital note or GP letter with the amount, drug, dose, doctor\u2019s signature and clinic stamp. '+nn('pseudoephedrine'),'Depends',uk('saudi-arabia','Saudi Arabia')),
C('Pseudoephedrine','Egypt','permit','Some prescription and over-the-counter medicines are controlled.','UK government travel advice: some prescribed and over-the-counter medicines may be controlled substances in Egypt.','Carry a GP letter naming your condition and the amount of medicine, and saying it is for your own use. '+nn('pseudoephedrine'),'Depends',uk('egypt','Egypt')),
C('Pseudoephedrine','Bahrain','permit','Prescription drugs may need prior agreement from the authorities.','UK government travel advice: if you plan to bring prescription drugs into Bahrain, you may need to seek prior agreement from the authorities.','The legal status of some medicines differs from the UK. '+nn('pseudoephedrine'),'Depends',uk('bahrain','Bahrain')),
C('Pseudoephedrine','Brazil','rx','Bring a prescription or a doctor\u2019s letter.','UK government travel advice: if you take medication to Brazil, bring a prescription or a letter from your doctor confirming you need to carry it.','The legal status of some medicines differs from the UK. '+nn('pseudoephedrine'),'Prescription needed',uk('brazil','Brazil')),
C('Pseudoephedrine','Lebanon','rx','Carry a medical certificate for prescription medicine.','UK government travel advice: if you travel to Lebanon with prescription medication, carry a medical certificate confirming it was prescribed for a medical condition.','The legal status of some medicines differs from the UK. '+nn('pseudoephedrine'),'Prescription needed',uk('lebanon','Lebanon')),
C('Tramadol','Lebanon','rx','Carry a medical certificate for prescription medicine.','UK government travel advice: if you travel to Lebanon with prescription medication, carry a medical certificate confirming it was prescribed for a medical condition.','The legal status of some medicines differs from the UK. '+nn('tramadol'),'Prescription needed',uk('lebanon','Lebanon')),
C('Tramadol','Colombia','permit','Keep medicine in its container; you must check its legality yourself.','UK government travel advice: you are responsible for checking that your prescription medication is legal in Colombia. Keep it in the original container, in carry-on luggage, with a copy of the prescription.','Prescriptions must be in Spanish, in the metric system and use the generic name. '+nn('tramadol'),'Depends',uk('colombia','Colombia')),
C('Pseudoephedrine','Greece','permit','Bring a doctor\u2019s letter with the quantity; controlled medicines go through OKANA.','UK government travel advice: carry a letter from your doctor stating the quantity needed during your stay, keep the medicine in its original container with the prescription label, and make sure the name matches your passport.','For controlled medicines contact the Organisation Against Drugs (OKANA). '+nn('pseudoephedrine'),'Depends',uk('greece','Greece')),
C('Tramadol','Greece','permit','Bring a doctor\u2019s letter with the quantity; controlled medicines go through OKANA.','UK government travel advice: carry a letter from your doctor stating the quantity needed during your stay, keep the medicine in its original container with the prescription label, and make sure the name matches your passport.','For controlled medicines contact the Organisation Against Drugs (OKANA). '+nn('tramadol'),'Depends',uk('greece','Greece'))
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
const r='read 2026-12-24: UK FCDO travel advice health page (gov.uk API); ';
A('medication/tramadol/russia','unofficial',r+'notarised Russian prescription for narcotic/psychoactive; tramadol not named');
A('medication/sudafed/saudi-arabia','unofficial',r+'some Rx/OTC controlled, approval may be needed; pseudoephedrine not named');
A('medication/sudafed/egypt','unofficial',r+'some Rx/OTC controlled, GP letter; pseudoephedrine not named');
A('medication/sudafed/bahrain','unofficial',r+'prior agreement may be needed; pseudoephedrine not named');
A('medication/sudafed/brazil','unofficial',r+'prescription or doctor letter; pseudoephedrine not named');
A('medication/sudafed/lebanon','unofficial',r+'medical certificate; pseudoephedrine not named');
A('medication/tramadol/lebanon','unofficial',r+'medical certificate; tramadol not named');
A('medication/tramadol/colombia','unofficial',r+'own responsibility, original container, Spanish generic-name prescription; tramadol not named');
A('medication/sudafed/greece','unofficial',r+'doctor letter with quantity, controlled via OKANA; pseudoephedrine not named');
A('medication/tramadol/greece','unofficial',r+'same; tramadol not named');
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
