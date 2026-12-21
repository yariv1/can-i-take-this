const fs=require('fs'),path=require('path');
const root=process.cwd();
const txt=f=>{let h=fs.readFileSync(f,'utf8');const m=h.match(/<main[^>]*>([\s\S]*?)<\/main>/);h=m?m[1]:h;return h.replace(/<(script|style)[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ').replace(/\s+/g,' ').trim();};
const cuts={
 closing:[/Rules change, so before you fly confirm this with .{0,200}?official contact page/g],
 footer:[/To be 100% sure, we always recommend confirming with the official channels\./g,/The rule above is from the official (airline )?rules\. To be more sure and learn further, please check the links placed here above\./g,/The rules above are taken from unofficial sources\..{0,400}?so confirm with the airline before you fly\./g],
 selector:[/Where in your bags\?.{0,200}?500 ml\+/g]
};
const norm=t=>t.toLowerCase().replace(/[^a-z0-9\u00c0-\u024f ]+/g,' ').split(/\s+/).filter(Boolean);
for(const cat of ['perfume-aerosols','power-bank','vape-e-cigarette','alcohol','medication','liquids']){
  const files=fs.readdirSync('airline').map(s=>path.join('airline',s,cat,'index.html')).filter(f=>fs.existsSync(f));
  const raw=files.map(txt);
  const run=keys=>{const sh=raw.map(t=>{for(const k of keys)for(const r of cuts[k])t=t.replace(r,' | ');const w=norm(t),s=new Set();for(let i=0;i+5<=w.length;i++)s.add(w.slice(i,i+5).join(' '));return s;});
    const df=new Map();for(const s of sh)for(const x of s)df.set(x,(df.get(x)||0)+1);
    return Math.round(100*sh.reduce((a,s)=>{let n=0;for(const x of s)if(df.get(x)>1)n++;return a+n/s.size;},0)/sh.length);};
  console.log(cat,'now',run([]),'| no closing',run(['closing']),'| no footer text',run(['footer']),'| closing+footer',run(['closing','footer']),'| all three',run(['closing','footer','selector']),'| closing matches',raw.filter(t=>t.match(cuts.closing[0])).length+'/'+raw.length);
}
