const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\['Pseudoephedrine','Poland'[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const add=`['Pseudoephedrine','Ukraine','rx',${J('Prescription needed for combination cold medicines.')},[${J('Ukraine\u2019s State Service on Medicines says combination medicines containing pseudoephedrine, except syrups, were taken off the over-the-counter list. They are dispensed only on a prescription.')},${J('Bring your prescription and the original pack.')}],'Prescription needed',{label:'State Service of Ukraine on Medicines \u2014 circulation of codeine-containing medicines (pseudoephedrine rule, MOH Order 210)',url:'https://www.dls.gov.ua/for_subject/%D0%B0%D1%81%D0%BF%D0%B5%D0%BA%D1%82%D0%B8-%D0%BE%D0%B1%D1%96%D0%B3%D1%83-%D0%BA%D0%BE%D0%B4%D0%B5%D1%97%D0%BD%D0%BE%D0%B2%D0%BC%D1%96%D1%81%D0%BD%D0%B8%D1%85-%D0%BB%D1%96%D0%BA%D0%B0%D1%80%D1%81/'},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
log['medication/sudafed/ukraine'].official.push('read 2026-12-22: dls.gov.ua (State Service on Medicines): combination medicines with pseudoephedrine except syrups prescription-only, MOH Order 210/2003');
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
