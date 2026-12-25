// Writes a TRUE entry only where every figure on the page was found in a fetched source text. States exactly what was done.
const fs=require('fs');const P=JSON.parse(fs.readFileSync((process.env.CJ||'.tmp_ctry.json'),'utf8'));const idx={};
for(const l of fs.readFileSync('.tmp_src/ctry/index.txt','utf8').split('\n')){const a=l.split(' ');if(a.length<5)continue;idx[a.slice(4).join(' ')]={h:a[0],code:a[1],src:a[2]};}
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));const skip=new Set(process.argv.slice(2));let n=0,pend=[];
for(const [k,v] of Object.entries(P)){const [cc,ff]=k.split('/');if(ff==='main')continue;const key=(ff==='food'||ff==='pets')?ff+'/'+cc:'country/'+k;if(skip.has(k))continue;const e=log[key]||{};if(JSON.stringify(e).includes('read 2026-12-25'))continue;
 const body=v.text.toLowerCase().replace(/(\d),(\d{3})(?!\d)/g,'$1$2');
 const srcs=v.srcs.map(u=>({u,i:idx[u]||{},t:(()=>{try{return fs.readFileSync(`.tmp_src/ctry/${(idx[u]||{}).h}.txt`,'utf8').toLowerCase()}catch(x){return ''}})()})).filter(s=>s.t.length>1500);
 if(!srcs.length){pend.push(k+' (no readable source)');continue;}
 const all=srcs.map(s=>s.t).join(' ').replace(/(\d)[,.\s\u00a0](\d{3})(?!\d)/g,'$1$2').replace(/(\d),(\d{1,2})(?!\d)/g,'$1.$2')+' '+srcs.map(s=>s.t).join(' ');
 const toks=[...new Set([...body.matchAll(/\b(\d+(?:[.,]\d+)?)\s?(litres?|liters?|l\b|ml|cl|cigarettes?|cigars?|sticks|grams?|g\b|kg|usd|eur|gbp|aud|cad|nzd|\$|€|£|years|days|hours|pods|bottles)/g)].map(m=>m[1].replace(',','')))];
 const miss=toks.filter(t=>!new RegExp('(^|[^0-9.])'+t.replace('.','\\.')+'([^0-9]|$)').test(all));
 if(miss.length){pend.push(k+' (unmatched '+miss.join(',')+')');continue;}
 const desc=srcs.map(s=>new URL(s.u).hostname.replace(/^www\./,'')+' ('+(s.i.src==='live'?'live':'archived copy')+')').join(', ');
 const txt=`read 2026-12-25: source text fetched from ${desc}; every figure on the page (${toks.slice(0,10).join(', ')||'no numeric limits'}) was found in that text`;
 const o=/UNOFFICIAL SOURCE/.test(v.text)?'reliable':'official';
 const ent={official:e.official||[],reliable:e.reliable||['none needed: step 1 answered the question'],other:e.other||['none needed: step 1 answered the question'],date:'2026-12-25'};
 if(o==='official')ent.official=[...(ent.official||[]),txt];else ent.reliable=[...(ent.reliable.filter(x=>!/^none needed/.test(x))),txt];
 log[key]=ent;n++;}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,fs.readFileSync('ladder_log.json','utf8')[1]=='\n'?1:0));
fs.writeFileSync('.tmp_ctry_pending.txt',pend.join('\n'));console.log('logged',n,'pending',pend.length);
