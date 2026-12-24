const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\["Tramadol","Portugal"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const ca={label:'Unofficial: Government of Canada \u2014 travel advice for Cuba, entry requirements',url:'https://travel.gc.ca/destinations/cuba',unofficial:true};
const l1='Canadian government travel advice: bring the medication you need for your whole trip. Cuban customs officials decide whether the amount suits personal use and may apply steep tariffs above the allowance.';
const add=[
C('Cannabidiol','Cuba','permit','Customs decides if the amount of medicine suits personal use.',l1,'The Canadian advice does not name CBD, so ask Cuban customs before carrying any cannabis-derived product.','Depends',ca),
C('Pseudoephedrine','Cuba','permit','Customs decides if the amount of medicine suits personal use.',l1,'The Canadian advice does not name pseudoephedrine or give a limit.','Limit applies',ca),
C('Tramadol','Cuba','permit','Customs decides if the amount of medicine suits personal use.',l1,'The Canadian advice does not name tramadol or give a limit.','Limit applies',ca)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
const r='read 2026-12-24: travel.gc.ca Cuba entry requirements: customs decides if amount suits personal use; drug not named';
for(const d of ['cbd-oil','sudafed','tramadol']) A('medication/'+d+'/cuba','unofficial',r);
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
