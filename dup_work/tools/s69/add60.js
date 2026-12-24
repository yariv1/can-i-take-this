const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Pseudoephedrine","Austria"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const hr={label:'Croatian government portal \u2014 bringing in medicine',url:'https://gov.hr/en/bringing-in-medicine/1530'};
const vn={label:'Embassy of Viet Nam in Australia \u2014 bring medication into Viet Nam',url:'https://vietnamembassy.org.au/en/bring-medication-viet-nam'};
const add=[
C('Cannabidiol','Croatia','permit','Medicine containing a drug: 5 days of treatment, with medical papers.','Croatia\u2019s government portal says medicine for personal use is allowed for up to one month of treatment, with a medical report or doctor\u2019s certificate.','Medicine containing a drug is limited to 5 days of treatment, also with documents showing you need it. The page does not name CBD.','Limit applies',hr),
C('Cannabidiol','Vietnam','permit','Narcotic medicines: 7 days with a prescription, declared to customs.','Vietnam\u2019s embassy says travellers may bring personal medicine without a licence, but narcotic medicines are limited to 7 days of use and psychotropic ones to 10 days, per the prescription.','It describes narcotic medicines as opioid, cannabis and similar products, and they must be declared to customs. CBD is not named.','Limit applies',vn)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/cbd-oil/croatia','official','read 2026-12-24: gov.hr bringing in medicine: 1 month; medicine containing drug 5 days; CBD not named');
A('medication/cbd-oil/vietnam','official','read 2026-12-24: vietnamembassy.org.au bring medication: narcotic 7 days, psychotropic 10 days, declared; CBD not named');
const T={'medication/cbd-oil/georgia':'tried 2026-12-24 step 1: rs.ge medicines brochure (31 days narcotics, names tramadol/pseudoephedrine) has no CBD rule; MFA PDF same',
'medication/cbd-oil/sri-lanka':'tried 2026-12-24 step 1: customs.gov.lk FAQ lists narcotic substances prohibited, CBD not named',
'medication/cbd-oil/maldives':'tried 2026-12-24 step 1: High Commission customs page empty; MFDA PDF text not read',
'medication/cbd-oil/oman':'tried 2026-12-24 step 1: customs.gov.om returned nothing readable',
'medication/cbd-oil/nigeria':'tried 2026-12-24 step 1/2: only news on seizures and compliance sites',
'medication/cbd-oil/jordan':'tried 2026-12-24 step 1/2: only compliance sites; JFDA page is medicines only',
'medication/cbd-oil/kuwait':'tried 2026-12-24 step 2: Arab Times piece covers narcotic/psychotropic medicines, no CBD'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
