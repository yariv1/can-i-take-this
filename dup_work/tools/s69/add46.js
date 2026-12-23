const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Pseudoephedrine","Chile"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const add=`["Pseudoephedrine","Qatar","ok",${J('Not on Qatar\u2019s controlled-medicine list for travellers.')},[${J('Qatar\u2019s Ministry of Public Health lists the controlled medicines (narcotic and psychotropic) that travellers must declare or get a permit for: up to 10 days for narcotics, 60 days for psychotropics. Pseudoephedrine does not appear on that list.')},${J('The guide does not say whether Qatar sells pseudoephedrine without a prescription, so carry the prescription or a doctor\u2019s letter and keep it in the original pack.')}],'Depends',${J({label:'Ministry of Public Health Qatar \u2014 guidelines and list of controlled medicines for travellers',url:'https://fli.moph.gov.qa/GuideEn.pdf'})},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const e=log['medication/sudafed/qatar'];if(!e)throw 'k';e.official=e.official||[];e.official.push('read 2026-12-23 (Wayback copy): fli.moph.gov.qa GuideEn.pdf: 140 controlled medicines list (tramadol listed, pseudoephedrine not listed); 10/60 day limits');
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
