const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\['Pseudoephedrine',"Russia"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const fr={label:'ANSM \u2014 tramadol and codeine: new prescribing and dispensing rules from 1 March 2025',url:'https://ansm.sante.fr/actualites/tramadol-et-codeine-les-nouvelles-regles-de-prescription-et-delivrance-entrent-en-vigueur-le-1er-mars-2025'};
const is={label:'Icelandic Medicines Agency \u2014 travelling with medicines',url:'https://island.is/en/o/ima/travelling-with-medicines'};
const de={label:'Unofficial: NADA Germany information sheet on tramadol (national anti-doping agency)',url:'https://nada.de/fileadmin/nada/SERVICE/Downloads/Infoblaetter/202311_Infoblatt_Tramadol.pdf',unofficial:true};
const th={label:'Thai FDA Narcotics Control Division \u2014 guidance for travellers carrying personal medications into Thailand',url:'https://permitfortraveler.fda.moph.go.th/nct_permit_main/Upload/Restrictions%20on%20Psychotropic_Ver%204_21%20Sep%2067%20updated%2021092567.pdf'};
const add=`['Tramadol',"France",'rx',${J('Prescription on a secured form in France since 1 March 2025.')},[${J('ANSM says medicines containing tramadol must be prescribed on a secured prescription (ordonnance s\u00e9curis\u00e9e) for new prescriptions from 1 March 2025.')},${J('Carry the prescription and the original pack. ANSM\u2019s notice covers prescribing in France and gives no rule for visitors bringing their own supply.')}],'Prescription needed',${J(fr)},false],
['Tramadol',"Iceland",'permit',${J('Up to a 30-day supply if it counts as a narcotic or psychotropic medicine.')},[${J('The Icelandic Medicines Agency says visitors without an Icelandic address may bring up to a 30-day supply of narcotic and psychotropic medicines, in the original packaging and preferably in hand luggage.')},${J('The agency lists some painkillers in this group but does not name tramadol. Travellers within Schengen need a Schengen certificate issued by their own authority, valid up to 30 days.')}],'Limit applies',${J(is)},false],
['Tramadol',"Germany",'rx',${J('Prescription only in Germany.')},[${J('A tramadol information sheet by Germany\u2019s national anti-doping agency (NADA) states that tramadol is prescription-only in Germany.')},${J('The sheet is about sport and does not give a rule for visitors bringing their own supply, so carry the prescription and the original pack.')}],'Prescription needed',${J(de)},false],
['Tramadol',"Thailand",'permit',${J('A permit is needed if it falls in the controlled schedules.')},[${J('The Thai FDA says travellers carrying medicines with narcotics in Schedule II or III, or psychotropics in Schedule II, III or IV, need a permit (Form IC-2) at least 15 days before arrival, for up to a 90-day supply.')},${J('The guidance does not name tramadol. Apply online at the Thai FDA traveller permit portal to be sure.')}],'Depends',${J(th)},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/tramadol/france','official','read 2026-12-23: ansm.sante.fr 26 Feb 2025: tramadol on secured prescription from 1 Mar 2025');
A('medication/tramadol/iceland','official','read 2026-12-23: island.is/en/o/ima/travelling-with-medicines: narcotic/psychotropic 30 days, tramadol not named');
A('medication/tramadol/germany','unofficial','read 2026-12-23: nada.de Infoblatt Tramadol: verschreibungspflichtig in Deutschland');
A('medication/tramadol/thailand','official','read 2026-12-23: Thai FDA traveller guidance v5 (21 Sep 2024): permit IC-2, 90 days, Schedule II-III narcotics / II-IV psychotropics; tramadol not named');
const T={'medication/tramadol/belgium':'tried 2026-12-23 step 1+2: fagg-afmps.be/test-achats travel guidance read in search: Belgian residents only, tramadol not named',
'medication/tramadol/ireland':'tried 2026-12-23 step 1: gov.ie Schengen controlled-drug page (403 to curl): visitors from non-Schengen up to 3 months of prescription medicines per search; tramadol schedule not stated',
'medication/tramadol/philippines':'tried 2026-12-23 step 1+2: DFA consulate page and respicio.ph commentary: prescription + doctor letter, PDEA permit for dangerous drugs; tramadol not named by an official page',
'medication/tramadol/taiwan':'tried 2026-12-23 step 1: mohw.gov.tw 2017 tramadol notice read: safety only, no travel rule',
'medication/tramadol/czechia':'tried 2026-12-23 step 1+2: sukl.gov.cz and Act 167/1998 lists via search, tramadol list not stated',
'medication/tramadol/slovenia':'tried 2026-12-23 step 1: gov.si JAZMP 2021 tramadol commission paper found, Slovenian entry not readable in snippet'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
