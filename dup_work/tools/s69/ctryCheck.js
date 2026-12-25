const fs=require('fs'),crypto=require('crypto');
const P=JSON.parse(fs.readFileSync((process.env.CJ||'.tmp_ctry.json'),'utf8'));const idx={};
for(const l of fs.readFileSync('.tmp_src/ctry/index.txt','utf8').split('\n')){const a=l.split(' ');if(a.length<5)continue;idx[a.slice(4).join(' ')]={h:a[0],code:a[1],src:a[2],n:+a[3]};}
const txt=u=>{const i=idx[u];if(!i)return '';try{return fs.readFileSync(`.tmp_src/ctry/${i.h}.txt`,'utf8').toLowerCase()}catch(e){return ''}};
const fam=process.argv[2]||'';const res=[];
for(const [k,v] of Object.entries(P)){if(fam&&!k.endsWith('/'+fam))continue;
 const body=v.text.toLowerCase().replace(/(\d),(\d{3})(?!\d)/g,'$1$2');const s=v.srcs.map(txt);const readable=s.filter(t=>t.length>1500).length;
 const all=s.join(' ').replace(/(\d),(\d{1,2})(?!\d)/g,'$1.$2').replace(/\b(one|two|three|four|five|six|ten)\s/gi,m=>({one:'1',two:'2',three:'3',four:'4',five:'5',six:'6',ten:'10'}[m.trim().toLowerCase()]+' ')).replace(/(\d)\s*[-�]\s*litre/g,'$1 litre')+' '+s.join(' ').replace(/(\d)[,.\s\u00a0](\d{3})(?!\d)/g,'$1$2').replace(/(\d)[,.\s\u00a0](\d{3})(?!\d)/g,'$1$2');
 const toks=[...new Set([...body.matchAll(/\b(\d+(?:[.,]\d+)?)\s?(litres?|liters?|l\b|ml|cl|cigarettes?|cigars?|sticks|grams?|g\b|kg|usd|eur|gbp|aud|cad|nzd|\$|€|£|years|days|hours|pods|bottles)/g)].map(m=>m[1].replace(',','')))];
 const miss=toks.filter(t=>!new RegExp('(^|[^0-9.])'+t.replace('.','\\.')+'([^0-9]|$)').test(all));
 res.push({k,readable,n:v.srcs.length,miss});}
const bad=res.filter(r=>r.readable==0||r.miss.length);
console.log(res.length,'pages; unreadable-all:',res.filter(r=>r.readable==0).length,'; with unmatched numbers:',res.filter(r=>r.miss.length).length);
for(const r of bad)console.log(r.k,'readable',r.readable+'/'+r.n,'miss',r.miss.join(','));
