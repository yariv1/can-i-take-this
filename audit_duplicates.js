// Duplicate-content audit: per sibling group, share of each page's 5-word shingles that also appear on another page of the same group.
const fs=require('fs'),path=require('path');
const root=__dirname;
function text(file){
  let h=fs.readFileSync(file,'utf8');
  const m=h.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  h=m?m[1]:h;
  h=h.replace(/<script[\s\S]*?<\/script>/g,' ').replace(/<style[\s\S]*?<\/style>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ');
  return h.toLowerCase().replace(/[^a-z0-9\u00c0-\u024f ]+/g,' ').split(/\s+/).filter(Boolean);
}
function shingles(w){const s=new Set();for(let i=0;i+5<=w.length;i++)s.add(w.slice(i,i+5).join(' '));return s;}
const groups={};
const seen=new Set();
function add(g,f){ seen.add(path.relative(root,f).replace(/\\/g,'/')); if(/<meta name="robots" content="[^"]*noindex/i.test(fs.readFileSync(f,'utf8').slice(0,6000))) return; (groups[g]=groups[g]||[]).push(f);}
// airline/<slug>/<cat>/index.html, country/<slug>/<cat>/index.html, food/<slug>/index.html, blog/*/index.html
for(const top of ['airline','country']){
  for(const s of fs.readdirSync(path.join(root,top))){
    const d=path.join(root,top,s);if(!fs.statSync(d).isDirectory())continue;
    for(const c of fs.readdirSync(d)){
      const f=path.join(d,c,'index.html');if(fs.existsSync(f))add(top+'/*/'+c,f);
    }
    const f0=path.join(d,'index.html');if(fs.existsSync(f0))add(top+'/*/ (main page)',f0);
  }
}
for(const top of ['food','blog','medication','pets','plane','guides']){
  const dd=path.join(root,top);if(!fs.existsSync(dd))continue;
  for(const s of fs.readdirSync(dd)){const f=path.join(dd,s,'index.html');if(fs.existsSync(f))add(top+'/*',f);}
}
// Deeper pages. medication/<drug>/<country> and medication/into/<country> were never measured before 2026-12-21.
function subdirs(d){return fs.existsSync(d)?fs.readdirSync(d).filter(x=>fs.statSync(path.join(d,x)).isDirectory()):[];}
for(const d of subdirs(path.join(root,'medication')))for(const c of subdirs(path.join(root,'medication',d))){
  const f=path.join(root,'medication',d,c,'index.html');if(fs.existsSync(f))add(d==='into'?'medication/into/*':'medication/*/*',f);
}
for(const s of subdirs(path.join(root,'airline')))for(const c of subdirs(path.join(root,'airline',s)))for(const x of subdirs(path.join(root,'airline',s,c))){
  const f=path.join(root,'airline',s,c,x,'index.html');if(fs.existsSync(f))add('airline/*/'+c+'/'+x,f);
}
// COVERAGE: every sitemap page must be in a measured group, so no page type can ever be skipped silently again.
const SINGLE=new Set(['','about','contact','privacy','terms','blog','guides','airline/turkish-airlines/customer-service','country/united-kingdom/duty-free-from-eu']); // one-off pages, no sibling to copy
const measured=new Set();for(const fl of Object.values(groups))if(fl.length>=3)for(const f of fl)measured.add(path.relative(root,f).replace(/\\/g,'/'));
const missed=[];
for(const sm of fs.readdirSync(root).filter(f=>/^sitemap.*\.xml$/.test(f)))for(const m of fs.readFileSync(path.join(root,sm),'utf8').matchAll(/<loc>https?:\/\/[^\/<]+\/([^<]*)<\/loc>/g)){
  const u=m[1].replace(/\/$/,'');if(/\.xml$/.test(u)||SINGLE.has(u))continue;
  const rel=u+'/index.html';if(!measured.has(rel)&&!(seen.has(rel)&&/<meta name="robots" content="[^"]*noindex/i.test(fs.readFileSync(path.join(root,rel),'utf8'))))missed.push(u);
}
if(missed.length){console.log('NOT MEASURED ('+missed.length+' sitemap pages): '+missed.slice(0,10).join(', '));process.exitCode=1;}
const out=[];
for(const [g,files] of Object.entries(groups)){
  if(files.length<3)continue;
  const sh=files.map(f=>shingles(text(f)));
  const df=new Map();
  for(const s of sh)for(const x of s)df.set(x,(df.get(x)||0)+1);
  const res=sh.map((s,i)=>{let shared=0;for(const x of s)if(df.get(x)>1)shared++;return {f:path.relative(root,files[i]).replace(/\\/g,'/'),n:s.size,dup:s.size?shared/s.size:0};});
  const avg=res.reduce((a,r)=>a+r.dup,0)/res.length;
  const avgWords=res.reduce((a,r)=>a+r.n,0)/res.length;
  res.sort((a,b)=>b.dup-a.dup);
  out.push({g,pages:files.length,avgDup:avg,avgShingles:Math.round(avgWords),worst:res.slice(0,2)});
}
out.sort((a,b)=>b.avgDup-a.avgDup);
for(const o of out)console.log(`${(o.avgDup*100).toFixed(0)}% shared | ${o.pages} pages | ~${o.avgShingles} words | ${o.g} | worst: ${o.worst.map(w=>w.f+' '+(w.dup*100).toFixed(0)+'%').join(', ')}`);

// LIMIT (qa_gate): a group's avg shared share may not exceed its ceiling in duplicate_limits.json.
// New/unlisted groups default to 40%. Ceilings only go DOWN: after de-duplicating a group run `node audit_duplicates.js --ratchet`.
const LIM=path.join(root,'duplicate_limits.json'),DEFAULT=40;
let lim={};try{lim=JSON.parse(fs.readFileSync(LIM,'utf8'));}catch(e){}
if(process.argv.includes('--ratchet')||!fs.existsSync(LIM)){
  for(const o of out){const cur=Math.ceil(o.avgDup*100);const prev=lim[o.g];lim[o.g]=prev===undefined?Math.max(cur,DEFAULT):Math.min(prev,Math.max(cur,DEFAULT));}
  fs.writeFileSync(LIM,JSON.stringify(lim,null,1));console.log('ceilings written');
}
const bad=out.filter(o=>Math.round(o.avgDup*100)>(lim[o.g]===undefined?DEFAULT:lim[o.g]));
if(bad.length){console.log('DUPLICATE LIMIT EXCEEDED: '+bad.map(o=>o.g+' '+(o.avgDup*100).toFixed(0)+'% > '+(lim[o.g]===undefined?DEFAULT:lim[o.g])+'%').join('; '));process.exit(1);}
console.log('duplicate limits OK ('+out.filter(o=>o.avgDup*100>DEFAULT).length+' groups still above the 40% target)');
