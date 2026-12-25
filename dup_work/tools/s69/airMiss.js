const fs=require('fs');const air=JSON.parse(fs.readFileSync('.tmp_air.json','utf8'));
const idx={};fs.readFileSync('.tmp_src/air/index.txt','utf8').split('\n').filter(Boolean).forEach(l=>{const p=l.split(' ');idx[p[4]]={h:p[0]}});
const txt=u=>{const i=idx[u];try{return fs.readFileSync('.tmp_src/air/'+i.h+'.txt','utf8').toLowerCase()}catch(e){return ''}};
const only=process.argv.slice(2);
for(const a of only){for(const c of air[a]){ if(!c.srcs.length)continue;const body=c.srcs.map(txt).join(' ').replace(/\s+/g,' ');if(body.length<1500)continue;
 const lines=c.text.split('\n');const st=lines.findIndex(x=>/MEDICATION/.test(x));
 for(const l of lines.slice(st+1)){const m=[...l.matchAll(/\b\d+(?:[.,]\d+)?\s?(?:hours?|days?|hrs?|%|minutes?)\b/gi)].map(x=>x[0].toLowerCase());
  for(const k of m){if(!body.includes(k)&&!body.includes(k.replace(' ',''))){console.log(a,'|',k,'|',l.slice(0,230),'| SRC:',c.srcs.map(u=>u.replace(/^https?:\/\//,'').slice(0,60)).join(' ; '))}}}}}
