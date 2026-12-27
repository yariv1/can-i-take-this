const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..','..','..'));
function text(f){let h=fs.readFileSync(f,'utf8');const m=h.match(/<main[^>]*>([\s\S]*?)<\/main>/);h=m?m[1]:h;h=h.replace(/<script[\s\S]*?<\/script>/g,' ').replace(/<style[\s\S]*?<\/style>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ');return h.toLowerCase().replace(/[^a-z0-9\u00c0-\u024f ]+/g,' ').split(/\s+/).filter(Boolean);}
function sh(w){const s=new Set();for(let i=0;i+5<=w.length;i++)s.add(w.slice(i,i+5).join(' '));return s;}
for(const top of ['country','airline']){
 const dirs=fs.readdirSync(top).filter(d=>fs.existsSync(path.join(top,d,'declare','index.html')));
 const S=dirs.map(d=>sh(text(path.join(top,d,'declare','index.html'))));
 const df=new Map();S.forEach(s=>s.forEach(x=>df.set(x,(df.get(x)||0)+1)));
 const r=S.map((s,i)=>{let a=0;s.forEach(x=>{if(df.get(x)>1)a++});return [dirs[i],s.size,a/s.size]});
 console.log(top,'avg',(r.reduce((a,b)=>a+b[2],0)/r.length*100).toFixed(1),'avg words',Math.round(r.reduce((a,b)=>a+b[1],0)/r.length));
 r.sort((a,b)=>a[2]-b[2]);console.log(' best',r.slice(0,3).map(x=>x[0]+' '+(x[2]*100|0)+'%').join(', '),' worst',r.slice(-3).map(x=>x[0]+' '+(x[2]*100|0)+'%').join(', '));
 if(process.argv[2]===top){const d0=dirs[dirs.indexOf(process.argv[3])];const i=dirs.indexOf(process.argv[3]);const unique=[],shared=[];S[i].forEach(x=>(df.get(x)>1?shared:unique).push(x));console.log('SHARED sample',shared.slice(0,60).join(' | '));}
}
