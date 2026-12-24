const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Tramadol","Seychelles"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const cy={label:'Cyprus Customs (Ministry of Finance) \u2014 passenger baggage: prohibitions on importation',url:'https://www.mof.gov.cy/mof/customs/customs.nsf/All/0D56470143C54886C22572BF002D7648'};
const add=C('Pseudoephedrine','Cyprus','permit','Controlled pharmaceuticals are prohibited imports.','Cyprus Customs lists narcotic drugs, psychotropic substances and other controlled pharmaceuticals among prohibited imports for passengers.','The list is not exhaustive and does not name pseudoephedrine; ask Customs Headquarters or the competent authority before bringing it.','Depends',cy);
h=h.replace(re,'$1,\n'+add+'];');
const K=require('../../../source_kind.js');h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/sudafed/cyprus','official','read 2026-12-24: mof.gov.cy customs passenger page: narcotic/psychotropic/controlled pharmaceuticals prohibited; pseudoephedrine not named');
const T={'medication/tramadol/belgium':'tried 2026-12-24 step 1: fin.belgium.be non-EU goods page read in pane: no medicines line; step 2: Canada advice, FCDO health pages have no entry rule',
'medication/sudafed/romania':'tried 2026-12-24 step 2: FCDO, Canada, Australia pages have no import rule for medicines',
'medication/tramadol/romania':'tried 2026-12-24 step 2: same',
'medication/sudafed/bulgaria':'tried 2026-12-24 step 2: FCDO and Canada pages have no import rule for medicines',
'medication/tramadol/bulgaria':'tried 2026-12-24 step 2: same',
'medication/sudafed/malta':'tried 2026-12-24 step 2: FCDO (UK prescriptions not recognised) and Canada pages have no import rule'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
