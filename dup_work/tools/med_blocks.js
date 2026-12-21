const fs=require('fs'),path=require('path');
const files=[];for(const d of fs.readdirSync('medication')){if(d==='into')continue;const dd=path.join('medication',d);if(!fs.statSync(dd).isDirectory())continue;for(const c of fs.readdirSync(dd)){const f=path.join(dd,c,'index.html');if(fs.existsSync(f))files.push({d,c,h:(fs.readFileSync(f,'utf8').match(/<main[^>]*>([\s\S]*?)<\/main>/)||[,''])[1]});}}
const txt=h=>h.replace(/<(script|style)[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' | ').replace(/&[a-z#0-9]+;/g,' ').toLowerCase().replace(/[^a-z0-9| ]+/g,' ').split(/\s+/).filter(w=>w&&w!=='|');
function share(cuts){const sh=files.map(p=>{let h=p.h;for(const c of cuts)h=c(h,p);const w=txt(h),s=new Set();for(let i=0;i+5<=w.length;i++)s.add(w.slice(i,i+5).join(' '));return s;});const df=new Map();for(const s of sh)for(const x of s)df.set(x,(df.get(x)||0)+1);let a=0,u=0,t=0;for(const s of sh){let n=0;for(const x of s)if(df.get(x)>1)n++;a+=s.size?n/s.size:0;u+=s.size-n;t+=s.size;}return 'avg shared '+(100*a/sh.length).toFixed(0)+'% | unique words/page ~'+Math.round(u/sh.length)+' | total ~'+Math.round(t/sh.length);}
const lead=h=>h.replace(/<p class="hublead">[\s\S]*?<\/p>/,' ');
const picker=h=>h.replace(/<div class="tasearch">[\s\S]*?<div id="taSuggest"[^>]*><\/div><\/div><\/div>/,' ');
const source=h=>h.replace(/<div class="help">[\s\S]*?<\/div><div class="src">[\s\S]*?<\/div>/,' ');
const related=h=>h.replace(/<nav[\s\S]*?<\/nav>/g,' ').replace(/<div class="readmore">[\s\S]*?<\/div>/g,' ');
console.log('now',share([]));
for(const [n,c] of [['no lead paragraph',[lead]],['no source box',[source]],['no related links',[related]],['only lead paragraph + card',[picker,source,related]]])console.log(n,share(c));
