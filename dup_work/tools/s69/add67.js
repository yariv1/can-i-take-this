const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Tramadol","Costa Rica"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const ca=(slug,name)=>({label:'Unofficial: Government of Canada \u2014 travel advice for '+name+', health (medication)',url:'https://travel.gc.ca/destinations/'+slug,unofficial:true});
const mk=(ing,name,slug)=>C(ing,name,'permit','Keep medicine in its original container and carry the prescription.','Government of Canada travel advice: you are responsible for checking that your medication is legal in '+name+'. Keep it in its original container, in carry-on luggage, with a copy of your prescription.','The Canadian advice does not name '+ing.toLowerCase()+' or give an import limit.','Depends',ca(slug,name));
const add=[mk('Pseudoephedrine','Kenya','kenya'),mk('Tramadol','Kenya','kenya'),mk('Pseudoephedrine','Seychelles','seychelles'),mk('Tramadol','Seychelles','seychelles')].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');
const K=require('../../../source_kind.js');h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
for(const c of ['kenya','seychelles'])for(const d of ['sudafed','tramadol']){const e=log['medication/'+d+'/'+c];if(!e)throw c;e.unofficial=e.unofficial||[];e.unofficial.push('read 2026-12-24: Government of Canada travel advice (travel.gc.ca), medication line: original container, prescription copy, check legality; drug not named');}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
