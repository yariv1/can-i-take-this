const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Pseudoephedrine","Fiji"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const hu={label:'Hungarian OGYÉI \u2014 travelling with medicine',url:'https://ogyei.gov.hu/travelling_with_medicine'};
const si={label:'Slovenian Financial Administration \u2014 import of medications',url:'https://fu.gov.si/en/customs/prohibitions_and_restrictions/medicinal_products'};
const huL1='Hungary\u2019s medicines institute says no permit or certificate is needed when entering with a medicine that is not a controlled drug.';
const add=[
C('Pseudoephedrine','Hungary','permit','No certificate for ordinary medicines; narcotic and psychotropic ones need one.',huL1,'Narcotic drugs: a GP certificate covers up to 3 days of treatment, up to 90 days needs an official certificate. Psychotropics: GP certificate up to 30 days. The page does not name pseudoephedrine.','Depends',hu),
C('Tramadol','Hungary','permit','Controlled drugs need a certificate; ordinary medicines do not.',huL1,'Narcotic drugs: a GP certificate covers up to 3 days of treatment, up to 90 days needs an official certificate. Psychotropics: GP certificate up to 30 days. The page does not name tramadol.','Depends',hu),
C('Tramadol','Slovenia','permit','Up to 3 weeks for acute conditions, 3 months for chronic ones, if it is not a controlled drug.','Slovenian customs says travellers may carry medicine in their luggage in the amount their treatment needs: up to three weeks for acute conditions, up to three months at the prescribed dose for chronic ones. Customs may ask for the prescription.','This applies unless the rules on illicit drugs say otherwise. The page does not name tramadol.','Limit applies',si)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/sudafed/hungary','official','read 2026-12-23: OGYEI travelling with medicine (Wayback): non-controlled need nothing; narcotic 3 days GP / 90 days official; pseudoephedrine not named');
A('medication/tramadol/hungary','official','read 2026-12-23: same OGYEI page; tramadol not named');
A('medication/tramadol/slovenia','official','read 2026-12-23: fu.gov.si import of medications: 3 weeks acute / 3 months chronic; tramadol not named');
const T={'medication/tramadol/kenya':'tried 2026-12-23 step 1: KRA passenger handbook text not read; PPB traveller page not found',
'medication/tramadol/ethiopia':'tried 2026-12-23 step 1: EFDA directive PDF 1121/2025 returned header only; Addis Fortune report 3-month supply unread',
'medication/tramadol/cuba':'tried 2026-12-23 step 1/2: Aduana pages via news sites only; MINSAP permit mentioned',
'medication/tramadol/malaysia':'tried 2026-12-23 step 1: pharmacy.moh.gov.my FAQ returns navigation only; secondary: 1 month supply',
'medication/sudafed/malaysia':'tried 2026-12-23 step 1: pharmacy.moh.gov.my FAQ returns navigation only',
'medication/tramadol/romania':'tried 2026-12-23 step 1: no ANM traveller page found',
'medication/tramadol/bulgaria':'tried 2026-12-23 step 1: customs.bg page not archived; MFA PDFs are for Bulgarians travelling abroad',
'medication/tramadol/belgium':'tried 2026-12-23 step 1: AFMPS page behind captcha; Test-Achats (consumer group) says Schengen form 20 working days'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
