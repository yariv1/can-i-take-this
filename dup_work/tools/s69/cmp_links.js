const fs=require('fs');const h=fs.readFileSync('canitakethis.html','utf8');
const i=h.indexOf('var MED_AUTH={');const j=h.indexOf('\n};',i);
const A=eval('('+h.slice(i+13,j+3).replace(/;\s*$/,'')+')');
const list="dominican-republic:cbd-oil|ethiopia:cbd-oil|israel:cbd-oil+tramadol|jamaica:cbd-oil|jordan:cbd-oil|kenya:cbd-oil+sudafed+tramadol|kuwait:cbd-oil|netherlands:cbd-oil+sudafed|oman:cbd-oil|saudi-arabia:cbd-oil|seychelles:cbd-oil+sudafed+tramadol|bulgaria:sudafed+tramadol|costa-rica:sudafed+tramadol|cyprus:sudafed|indonesia:sudafed+tramadol|malta:sudafed|morocco:sudafed+tramadol|peru:sudafed+tramadol|romania:sudafed+tramadol|belgium:tramadol".split('|');
for(const e of list){const [c,m]=e.split(':');const name=c.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ').replace('Costa Rica','Costa Rica');
 for(const ing of m.split('+')){const f=`medication/${ing}/${c}/index.html`;const p=fs.readFileSync(f,'utf8');
 const shown=[...p.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(x=>x[1]).filter(u=>!/canitakethis|googletag|fonts|schema/.test(u));
 const auth=(A[name]||[]).map(l=>l.url);const missing=auth.filter(u=>!shown.includes(u));
 console.log(f.replace('medication/','').replace('/index.html',''),'| shown',shown.length,'| auth-missing',missing.length?missing.join(' '):'-');}}
