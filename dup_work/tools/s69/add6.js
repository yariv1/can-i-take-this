const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\['Cannabidiol','South Africa'[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const add=[
`['Tramadol','Denmark','rx',${J('Controlled: Denmark lists tramadol on List B of euphoriant substances.')},[${J('Denmark\u2019s order on euphoriant substances (BEK 405 of 26 March 2026) puts tramadol on List B, substances that may only be used for medical and scientific purposes.')},${J('Carry it in its original pack with your prescription; for travel within the Schengen area, ask your pharmacy for a Schengen certificate.')}],'Prescription needed',{label:'Retsinformation \u2014 BEK nr 405 af 26/03/2026, euforiserende stoffer',url:'https://www.retsinformation.dk/api/pdf/255932'},false]`,
`['Tramadol','Poland','rx',${J('Not on Poland\u2019s controlled-drug list: carry your prescription.')},[${J('Poland\u2019s official list of psychotropic substances, narcotic drugs and new psychoactive substances (Journal of Laws 2024, item 1139) does not name tramadol.')},${J('It is still a prescription medicine, so carry it in its original pack with your prescription.')}],'Prescription needed',{label:'Dziennik Ustaw 2024 poz. 1139 \u2014 list of psychotropic and narcotic substances',url:'https://eli.gov.pl/api/acts/DU/2024/1139/text/I/D20241139.pdf'},false]`].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const R={'tramadol/denmark':'read 2026-12-22: BEK 405 of 26/03/2026, List B includes tramadol (retsinformation.dk)','tramadol/poland':'read 2026-12-22: Dz.U. 2024 poz. 1139 list: tramadol not named (eli.gov.pl)'};
for(const k in R){const e=log['medication/'+k];e.official.push(R[k]);}
const e=log['medication/tramadol/turkey'];if(e)e.other.push('tried 2026-12-22: titck.gov.tr announcement PDF read: names a tramadol product only, no prescription colour list');
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
