const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\['Tramadol','Malta'[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const add=`['Pseudoephedrine','Ireland','ok',${J('Allowed in small pharmacy packs; bigger packs need a prescription.')},[${J('The HPRA licence for Sudafed says it is sold only in pharmacies, in packs of at most 12 units. Packs holding more than 720 mg of pseudoephedrine need a prescription.')},${J('Irish pharmacists should supply no more than one pack at a time. Carry a normal personal pack in its original box.')}],'Limit applies',{label:'HPRA \u2014 Non-Drowsy Sudafed Decongestant 60 mg tablets, licence conditions',url:'https://www.hpra.ie/find-a-medicine/for-human-use/authorised-medicines/details/16889'},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
log['medication/sudafed/ireland'].official.push('read 2026-12-22: hpra.ie licence PA23490/034/002: pharmacy only, max 12 units, >720 mg per pack prescription-only, one pack per supply');
const T={'medication/tramadol/thailand':'tried 2026-12-22: Thai FDA traveller guidance (Sept 2024) read: schedule II/III narcotics 90 days with permit; tramadol not named in it',
'medication/cbd-oil/sweden':'tried 2026-12-22: lakemedelsverket.se CBD page is a script shell; search summary says oral/inhaled CBD is a medicine, THC oils are narcotics; no read text',
'medication/sudafed/switzerland':'tried 2026-12-22: swissmedic.ch entering-Switzerland page returned 404 to curl; pseudoephedrine category not read',
'medication/tramadol/kenya':'tried 2026-12-22: kenyalaw.org and pharmacyboardkenya.org pages returned empty/HTML shell to curl',
'medication/cbd-oil/malaysia':'tried 2026-12-22: moh.gov.my Poisons Act PDF returned 403; pharmacy.moh.gov.my search summary only'};
for(const k in T){if(log[k]&&!log[k].other.includes(T[k]))log[k].other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
