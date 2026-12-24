const fs=require('fs');const L=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const add={
 belgium:'read 2026-12-24 (live, browser pane): fin.belgium.be non-EU goods page, non-commercial goods table: 200 cigarettes, 100 cigarillos, 50 cigars, 250 g, traveller 17 or older; card matches',
 ireland:'read 2026-12-24 (live): revenue.ie duty-free allowances and rules, from outside the EU: 200 cigarettes, 100 cigarillos, 50 cigars, 250 g, under-17s not entitled; card matches',
 spain:'read 2026-12-24 (live): sede.agenciatributaria.gob.es franchises page: under-17s not eligible for tobacco allowance; card matches',
 latvia:'read 2026-12-24 (live): vid.gov.lv excise goods page: persons under 20 are prohibited from bringing tobacco products into Latvia; card age line corrected from 17 to 20'
};
for(const [c,t] of Object.entries(add)){const e=L['country/'+c+'/tobacco'];e.official=e.official.map(x=>x.replace('; national customs page was not opened',''));e.official.push(t);e.date='2026-12-24';}
fs.writeFileSync('ladder_log.json',JSON.stringify(L,null,1));
