const fs=require('fs'),path=require('path');
const root=process.cwd();
const [kind,...targets]=process.argv.slice(2); // kind: '' for country main page, or category folder; airline:<cat>
const [top,cat]=kind.split(':');
const txt=f=>{let h=fs.readFileSync(f,'utf8');const m=h.match(/<main[^>]*>([\s\S]*?)<\/main>/);h=m?m[1]:h;return h.replace(/<(script|style)[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ').replace(/\s+/g,' ').trim();};
const norm=w=>w.toLowerCase().replace(/[^a-z0-9\u00c0-\u024f]+/g,'');
const file=s=>path.join(root,top,s,cat||'','index.html');
const all=fs.readdirSync(path.join(root,top)).filter(s=>fs.existsSync(file(s)));
const grams=t=>{const w=t.split(' ').map(x=>[x,norm(x)]).filter(x=>x[1]);const g=[];for(let i=0;i+5<=w.length;i++)g.push(w.slice(i,i+5).map(x=>x[1]).join(' '));return {w,g};};
const df=new Map();
for(const s of all)for(const x of new Set(grams(txt(file(s))).g))df.set(x,(df.get(x)||0)+1);
for(const t of targets){
  const {w,g}=grams(txt(file(t)));const sh=w.map(()=>0);
  g.forEach((x,i)=>{if(df.get(x)>1)for(let k=i;k<i+5;k++)sh[k]=Math.max(sh[k],df.get(x));});
  let out='',cur=null;
  w.forEach((x,i)=>{const s=sh[i]>0;if(s!==cur){out+=(cur?']':'')+(s?'\n[SHARED x'+sh[i]+': ':'\n');cur=s;}out+=x[0]+' ';});
  console.log('=== '+t+' '+Math.round(g.filter(x=>df.get(x)>1).length/g.length*100)+'%'+out+(cur?']':''));
}
