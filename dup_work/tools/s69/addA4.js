const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const rep=(a,b,n)=>{const c=h.split(a).length-1;if(c!==n)throw 'count '+c+' '+a.slice(0,50);h=h.split(a).join(b)};
rep('{"label":"Ministry of Foreign Affairs and Foreign Trade \u2014 importation of prescription drugs (2016)","url":"https://mfaft.gov.jm/site/importation-of-prescription-drugs/"','{"label":"Embassy of Jamaica in Brussels \u2014 importation of prescription drugs to Jamaica (Ministry of Foreign Affairs and Foreign Trade text)","url":"https://jamaica-brussels.be/importation-of-prescription-drugs-to-jamaica/"',3);
rep('{"label":"SFDA \u2014 Guideline for the clearance permit of controlled drugs for travelers","url":"https://sfda.gov.sa/en/news/4292351"}','{"label":"Unofficial: Saudi Gazette \u2014 SFDA publishes guidelines for travelers to obtain a clearance permit for controlled drugs (Aug 2025)","url":"https://saudigazette.com.sa/article/654165/SAUDI-ARABIA/SFDA-publishes-guidelines-for-travelers-nbspto-obtain-clearance-permit-for-controlled-drugs","unofficial":true}',2);
fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
let s=JSON.stringify(log).split('mfaft.gov.jm/site/importation-of-prescription-drugs/').join('jamaica-brussels.be/importation-of-prescription-drugs-to-jamaica/');
const L=JSON.parse(s);
const add=(k,f,t)=>{const e=L[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
for(const m of Object.keys(L).filter(k=>/^medication\/.*\/(jamaica|saudi-arabia)$/.test(k))){
 if(/jamaica$/.test(m))add(m,'official','2026-12-24 re-read: mfaft.gov.jm page now returns 404 (pane + curl 406); same Ministry text read on Embassy of Jamaica in Brussels page jamaica-brussels.be (prescription copy, physician letter, flight details, narcotics permit from Ministry of Health)');
 else add(m,'official','2026-12-24: sfda.gov.sa/en/news/4292351 now returns SFDA 404 (Wayback 2026), oldsfda and www.sfda.gov.sa refuse connection from here; claims confirmed on Saudi Gazette report 14 Aug 2025 (cds.sfda.gov.sa, prescription + medical report + ID, status labels) - shown as Unofficial');
}
fs.writeFileSync('ladder_log.json',JSON.stringify(L,null,1));console.log('ok');
