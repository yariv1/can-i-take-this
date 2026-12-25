const fs=require('fs'),crypto=require('crypto');
const air=JSON.parse(require('fs').readFileSync('.tmp_air.json','utf8'));
const idx={};fs.readFileSync('.tmp_src/air/index.txt','utf8').split('\n').filter(Boolean).forEach(l=>{const p=l.split(' ');idx[p[4]]={h:p[0],code:p[1],src:p[2],len:+p[3]}});
const txt=u=>{const i=idx[u];if(!i)return '';try{return fs.readFileSync('.tmp_src/air/'+i.h+'.txt','utf8').toLowerCase()}catch(e){return ''}};
const norm=s=>s.toLowerCase().replace(/&#39;|’/g,"'").replace(/\s+/g,' ');
let rep=[];
for(const [a,cards] of Object.entries(air)){
 let unread=0,miss=[];
 for(const c of cards){
  if(!c.srcs.length)continue;
  const body=norm(c.srcs.map(txt).join(' '));
  const usable=body.length>1500;
  if(!usable){unread++;continue}
  const t=norm(c.text.split('\n').slice(c.text.split('\n').findIndex(x=>/MEDICATION/.test(x))+1).join(' '));
  const toks=[...t.matchAll(/\b\d+(?:[.,]\d+)?\s?(?:ml|g|kg|oz|lb|lbs|l|litres?|liters?|%|hours?|hrs?|days?|minutes?|cm|mm|wh|kwh|mah|watt|w|kilos?)\b/gi)].map(x=>x[0].toLowerCase());
  for(const k of new Set(toks)){const k2=k.replace(/\s+/g,' ');const alt=k2.replace(/ /g,'');if(!body.includes(k2)&&!body.replace(/ /g,'').includes(alt))miss.push(k2)}
 }
 rep.push([a,cards.filter(c=>c.srcs.length).length,unread,[...new Set(miss)].join(', ')]);
}
rep.sort((x,y)=>y[2]-x[2]);
console.log('airline cardsWithSrc unreadableCards missingNumbers');
rep.forEach(r=>console.log(r.join(' | ')));
