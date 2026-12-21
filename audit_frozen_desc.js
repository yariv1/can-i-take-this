// Guard 2026-12-22: a saved (frozen) search description may not quote a figure its page no longer shows.
const fs=require('fs'),path=require('path');
const R=JSON.parse(fs.readFileSync(path.join(__dirname,'seo_restore.json'),'utf8'));
const dec=s=>s.replace(/&#(\d+);/g,(m,n)=>String.fromCharCode(n)).replace(/&[a-z]+;/g,' ');
const nums=s=>(s.match(/\d[\d,.]*\d|\d/g)||[]).map(x=>x.replace(/,/g,''));
const bad=[];let n=0;
for(const [url,v] of Object.entries(R)){if(!v.d)continue;const f=path.join(__dirname,url,'index.html');if(!fs.existsSync(f))continue;n++;
  const h=fs.readFileSync(f,'utf8');const main=((h.match(/<main[^>]*>([\s\S]*?)<\/main>/)||[,h])[1]).replace(/<(script|style)[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' ');
  const on=new Set(nums(dec(main)));const miss=nums(dec(v.d)).filter(x=>!on.has(x)&&!/^202\d$/.test(x));
  if(miss.length)bad.push(url+' says '+miss.join(', ')+' - not on the page');}
if(bad.length){console.log('FAIL saved descriptions out of date ('+bad.length+'):\n'+bad.slice(0,20).join('\n'));process.exit(1);}
console.log('OK saved descriptions quote only figures on their page ('+n+')');
