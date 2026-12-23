const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Pseudoephedrine","Kuwait"[\s\S]*?,false\]|\["Tramadol","Cyprus"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const lu={label:'Luxembourg Police \u2014 drugs legislation',url:'https://police.public.lu/en/legislation/stupefiants.html'};
const fj={label:'Fiji Revenue and Customs Service \u2014 import restrictions',url:'https://frcs.org.fj/?p=28471'};
const inn={label:'Indian Department of Revenue \u2014 international travellers requiring NDPS for medical use',url:'https://dor.gov.in/international-travellers-requiring-ndps-medical-use'};
const add=[
C('Cannabidiol','Luxembourg','permit','Only CBD products with under 1% THC are permitted.','The Luxembourg Police say CBD products are permitted only when their THC share is below 1%, under the 1974 grand-ducal list of narcotics.','The same page says import of illegal drugs is punishable by up to 5 years in prison and a fine of up to \u20ac1,250,000. It gives no rule for carrying CBD in luggage.','Limit applies',lu),
C('Cannabidiol','Fiji','permit','Cannabis is strictly prohibited; CBD is not named.','Fiji customs lists Indian hemp (cannabis) and any substance under the Illicit Drugs Control Act 2004 as strictly prohibited imports.','The page does not mention CBD, so a CBD product that contains cannabis extract may be treated as prohibited. Ask Fiji customs before packing it.','Depends',fj),
C('Cannabidiol','India','permit','Narcotic medicines need Narcotics Commissioner permission before you travel.','India\u2019s Department of Revenue says travellers who need narcotic or psychotropic drugs for medical use must get permission from the Narcotics Commissioner before departure.','Schedule I NDPS drugs are prohibited. The page does not name CBD, so ask before carrying any cannabis-derived product.','Approval needed',inn)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/cbd-oil/luxembourg','official','read 2026-12-24: police.public.lu drugs legislation: CBD only under 1% THC; import of illegal drugs up to 5 years; no luggage rule');
A('medication/cbd-oil/fiji','official','read 2026-12-24: frcs.org.fj import restrictions: cannabis strictly prohibited; CBD not named');
A('medication/cbd-oil/india','official','read 2026-12-24: dor.gov.in NDPS medical use page: Narcotics Commissioner permission; CBD not named');
const T={'medication/cbd-oil/mauritius':'tried 2026-12-24 step 1: mra.mu drugs offences page returned no text, Wayback empty; MRA notices only via search',
'medication/cbd-oil/turkey':'tried 2026-12-24 step 1: mfa.gov.tr customs FAQ covers Annex-9 medicines only, CBD not named',
'medication/cbd-oil/lithuania':'tried 2026-12-24 step 1: muitine.lrv.lt restrictions page returned no text',
'medication/cbd-oil/jamaica':'tried 2026-12-24 step 1: jca.gov.jm PDF damaged, no CBD text',
'medication/cbd-oil/israel':'tried 2026-12-24 step 1: gov.il pages cover importers only, not travellers',
'medication/cbd-oil/cambodia':'tried 2026-12-24 step 1/2: only compliance aggregators found',
'medication/cbd-oil/dominican-republic':'tried 2026-12-24 step 1/2: only compliance aggregators found',
'medication/cbd-oil/netherlands':'tried 2026-12-24 step 2: CMS guide is dated 2021, no traveller rule',
'medication/cbd-oil/morocco':'tried 2026-12-24 step 2: CMS guide read, no CBD traveller rule'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
