const fs=require('fs');const crypto=require('crypto');
const dirs=fs.readdirSync('airline').filter(d=>fs.existsSync('airline/'+d+'/medication/index.html'));
const out={};const urls=new Set();
for(const d of dirs){
 const h=fs.readFileSync('airline/'+d+'/medication/index.html','utf8');
 const m=h.indexOf('<main'),e=h.indexOf('</main>');let b=h.slice(m,e).replace(/<style[\s\S]*?<\/style>/g,'').replace(/<script[\s\S]*?<\/script>/g,'');
 // split on card start: "Helpful sources" ends each card; cards separated by verdict headings; use source blocks
 const parts=b.split(/Helpful sources/);
 const cards=[];
 for(let i=0;i<parts.length;i++){
   const txt=parts[i].replace(/<a [^>]*href="[^"]*"[^>]*>/g,'').replace(/<[^>]+>/g,'\n').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/\n\s*\n+/g,'\n');
   const next=i+1<parts.length?parts[i+1]:'';
   const srcs=[...next.matchAll(/<a [^>]*href="(https?:[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(x=>[x[1],x[2].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,90)]);
   // only sources before next card marker
   const cut=next.indexOf('OFFICIAL SOURCE');const sblock=cut>0?next.slice(0,cut):next.slice(0,2500);
   const s2=[...sblock.matchAll(/<a [^>]*href="(https?:[^"]+)"/g)].map(x=>x[1]);
   const unof=/UNOFFICIAL/i.test(next.slice(0,(cut>0?cut:2500)+80));
   cards.push({text:txt.split('\n').slice(-14).join('\n'),srcs:[...new Set(s2)],kind:unof?'unofficial':(i<parts.length-1?'official':'global')});
   s2.forEach(u=>urls.add(u));
 }
 out[d]=cards;
}
fs.writeFileSync('.tmp_air.json',JSON.stringify(out));
const list=[...urls];fs.writeFileSync('.tmp_air_urls.txt',list.join('\n'));
console.log(dirs.length,'airlines',list.length,'urls');
