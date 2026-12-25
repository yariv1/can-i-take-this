const fs=require('fs');
const fams=['alcohol','vaping','cash','plants-seeds'];const out={};const urls=new Set();
for(const c of fs.readdirSync('country')){for(const f of fams){const p=`country/${c}/${f}/index.html`;if(!fs.existsSync(p))continue;
 const h=fs.readFileSync(p,'utf8');const m=h.indexOf('<main'),e=h.indexOf('</main>');
 const b=h.slice(m,e>0?e:undefined).replace(/<style[\s\S]*?<\/style>/g,'').replace(/<script[\s\S]*?<\/script>/g,'');
 const srcs=[...new Set([...b.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(x=>x[1]).filter(u=>!/canitakethis/.test(u)))];
 const text=b.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&nbsp;/g,' ').replace(/\s+/g,' ');
 out[`${c}/${f}`]={text:text.slice(0,6000),srcs};srcs.forEach(u=>urls.add(u));}}
fs.writeFileSync('.tmp_ctry.json',JSON.stringify(out));fs.writeFileSync('.tmp_ctry_urls.txt',[...urls].join('\n'));
const nos=Object.entries(out).filter(([k,v])=>!v.srcs.length).map(([k])=>k);
console.log(Object.keys(out).length,'pages',urls.size,'urls; no external source:',nos.length,nos.join(' '));
