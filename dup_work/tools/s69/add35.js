const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\['Cannabidiol','Thailand'[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const src={label:'Unofficial: Vietnam Tourism guide \u2014 bringing prescription medication into Vietnam (cites Decree 163/2025/ND-CP, updated 9 Oct 2026)',url:'https://www.vietnamtourism.com/en/bringing-prescription-medication-into-vietnam',unofficial:true};
const add=`['Pseudoephedrine',"Vietnam",'permit',${J('Allowed up to 10 days of treatment, with a prescription and a customs declaration.')},[${J('A travel guide citing Decree 163/2025/ND-CP lists pseudoephedrine as a precursor medicine: a traveller may carry up to 10 days of treatment for their own use without an import permit.')},${J('Carry the prescription, keep the pack in its original box and declare it on arrival. A decongestant with up to 120 mg pseudoephedrine per unit is not counted as a narcotic medicine, but the box still shows the ingredient.')}],'Limit applies',${J(src)},false],
['Tramadol',"Vietnam",'permit',${J('Allowed up to 7 days of treatment, with a prescription and a customs declaration.')},[${J('A travel guide citing Decree 163/2025/ND-CP lists tramadol as a narcotic medicine: a traveller may carry up to 7 days of treatment for their own use without an import permit.')},${J('Carry the prescription with the daily dose and declare it on arrival. A painkiller with up to 37.5 mg tramadol per unit is not counted as a narcotic medicine, but carry the prescription anyway.')}],'Limit applies',${J(src)},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
for(const k of ['sudafed','tramadol']){const e=log['medication/'+k+'/vietnam'];e.unofficial=e.unofficial||[];e.unofficial.push('read 2026-12-23: vietnamtourism.com guide citing Decree 163/2025/ND-CP Art. 60 (updated 9 Oct 2026): '+(k==='sudafed'?'pseudoephedrine precursor 10 days':'tramadol narcotic 7 days'));}
const T={'medication/sudafed/malaysia':'tried 2026-12-23 step 1+2: pharmacy.moh.gov.my traveller guide and control list timed out in curl (not read); search shows pseudoephedrine listed as poison under Poisons Act 1952; no unofficial page read yet',
'medication/sudafed/russia':'tried 2026-12-23 step 2: reform.news article names Sudafed but is about Belarus customs, not Russia; kdmid.ru PDF served as HTML, no pseudoephedrine line',
'medication/sudafed/south-korea':'tried 2026-12-23 step 2: sedaily.com and tripbase.com give conflicting 10% rule, not read in full',
'medication/sudafed/indonesia':'tried 2026-12-23 step 2: tripbase and expatfocus say restricted; not read in full',
'medication/sudafed/saudi-arabia':'tried 2026-12-23 step 1: sfda.gov.sa controlled-medicine permit news found; pseudoephedrine not named'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
