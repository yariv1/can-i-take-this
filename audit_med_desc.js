// Guard 2026-12-22: a medicine page's search description must say what the page says (frozen old text once mismatched 674 pages).
const fs=require('fs'),path=require('path');
const dec=s=>s.replace(/&#(\d+);/g,(m,n)=>String.fromCharCode(n)).replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ');
const bad=[];let n=0;const root=path.join(__dirname,'medication');
for(const d of fs.readdirSync(root)){const dd=path.join(root,d);if(d==='into'||!fs.statSync(dd).isDirectory())continue;
  for(const c of fs.readdirSync(dd)){const f=path.join(dd,c,'index.html');if(!fs.existsSync(f))continue;n++;
    const h=fs.readFileSync(f,'utf8');const desc=dec((h.match(/<meta name="description" content="([^"]*)"/)||[,''])[1]);
    const main=dec(((h.match(/<main[^>]*>([\s\S]*?)<\/main>/)||[,''])[1]).replace(/<(script|style)[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' '));
    const said=desc.slice(desc.indexOf(': ')+2).replace(/…$/,'').slice(0,25);
    if(desc.indexOf(': ')<0||!said||main.indexOf(said)<0)bad.push(d+'/'+c+': '+desc.slice(0,90));
  }}
if(bad.length){console.log('FAIL medicine descriptions not matching their page ('+bad.length+'):\n'+bad.slice(0,15).join('\n'));process.exit(1);}
console.log('OK medicine descriptions match their pages ('+n+')');
