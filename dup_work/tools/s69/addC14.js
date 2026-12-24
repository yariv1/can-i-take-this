const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const a='need an Article 75 Schengen certificate, valid for up to 30 days and one per drug,';
if(h.split(a).length!==3)throw 'cnt';
h=h.split(a).join("need an Article 75 Schengen certificate, covering up to a maximum of 30 days\u2019 supply and one drug per certificate,");
fs.writeFileSync('canitakethis.html',h);
const j=JSON.parse(fs.readFileSync('med_unique.json','utf8'));
j.adderall.ireland=j.adderall.ireland.replace('It is valid for up to 30 days and covers one drug.','The certificate covers up to 30 days\u2019 supply of one drug.');
j.codeine.ireland=j.codeine.ireland.replace('carry an Article 75 certificate, valid up to 30 days, one for each drug.','carry an Article 75 certificate covering up to 30 days\u2019 supply, one for each drug.');
j.ritalin.ireland=j.ritalin.ireland.replace('The certificate lasts up to 30 days and applies to one drug.','The certificate covers up to 30 days\u2019 supply of one drug.');
fs.writeFileSync('med_unique.json',JSON.stringify(j,null,1));
const L=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
for(const m of ['adderall','codeine','ritalin']){const e=L['medication/'+m+'/ireland'];e.official=(e.official||[]).concat(['read 2026-12-24 (browser pane): gov.ie Department of Health page: Article 75 certificate for Schedule II/III from Schengen residents, max 30 days supply, one per drug; non-Schengen visitors up to 3 months supply with prescription or letter; wording on card corrected from valid 30 days to 30 days supply']);e.date='2026-12-24';}
fs.writeFileSync('ladder_log.json',JSON.stringify(L,null,1));console.log('ok');
