const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Cannabidiol","Cyprus"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const om={label:'Ministry of Health Oman \u2014 travelling with medications (narcotic and psychotropic substances)',url:'https://www.moh.gov.om/en/media-center/news/medications-travel/'};
const cl={label:'Instituto de Salud P\u00fablica de Chile \u2014 guide to bringing medicines into Chile in luggage',url:'https://ispch.gob.cl/anamed/importacion-y-exportacion/guia-para-ingresar-medicamentos-a-chile-en-el-equipaje/'};
const omL=['Oman\u2019s Ministry of Health says medicines that contain controlled substances need a certified medical report and a prescription (each under six months old), and approval releases one month\u2019s supply, or the length of stay if shorter for non-residents.','Medicines without controlled substances need a medical report and no more than three months\u2019 supply. The page does not name this drug, so check which group it falls in.'];
const add=[
C('Tramadol','Oman','permit','One month with approval if it counts as a controlled substance.',omL[0],omL[1],'Depends',om),
C('Pseudoephedrine','Oman','permit','Report needed; one month if controlled, up to three if not.',omL[0],omL[1],'Depends',om),
C('Tramadol','Chile','rx','Bring the prescription with daily dose and length of treatment.','Chile\u2019s Public Health Institute says travellers may carry medicines in the quantity shown on the prescription for personal use. The prescription must be dated within six months, signed, and show the daily dose and treatment length, ideally translated into Spanish.','The guide does not name tramadol or say whether it needs extra approval, so check with the ISP before you travel.','Prescription needed',cl),
C('Pseudoephedrine','Chile','rx','Bring the prescription with daily dose and length of treatment.','Chile\u2019s Public Health Institute says travellers may carry medicines in the quantity shown on the prescription for personal use; over-the-counter medicines only in the amount needed personally. The prescription must be dated within six months and show the daily dose and treatment length.','The guide does not name pseudoephedrine, so check with the ISP before you travel.','Prescription needed',cl)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/tramadol/oman','official','read 2026-12-23 (Wayback copy): moh.gov.om medications-travel: controlled substances report+prescription, one month; non-controlled 3 months; drug not named');
A('medication/sudafed/oman','official','read 2026-12-23 (Wayback copy): moh.gov.om medications-travel: same rule; pseudoephedrine not named');
A('medication/tramadol/chile','official','read 2026-12-23 (Wayback copy): ispch.gob.cl guia equipaje: prescription <6 months, dose/duration; tramadol not named');
A('medication/sudafed/chile','official','read 2026-12-23 (Wayback copy): ispch.gob.cl guia equipaje: prescription for personal use; pseudoephedrine not named');
const T={'medication/sudafed/egypt':'tried 2026-12-23 step 1: EDA guideline EDREX:GL.CIP.004 (dispensing instructions for pseudoephedrine) opened; Arabic text not extractable from PDF',
'medication/tramadol/ireland':'tried 2026-12-23 step 1: gov.ie page Wayback copy empty'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
