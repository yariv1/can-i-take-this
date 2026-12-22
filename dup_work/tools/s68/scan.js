const fs=require('fs'),path=require('path');process.chdir(process.argv[2]);
const urls=[...fs.readFileSync('sitemap.xml','utf8').matchAll(/<loc>https:\/\/canitakethis\.co\/([^<]*)<\/loc>/g)].map(m=>m[1]);
const grp=u=>{const p=u.replace(/\/$/,'').split('/');if(p[0]==='medication')return p[1]==='into'?'med hub':'med item';if(p[0]==='airline')return 'airline/'+(p[2]||'main')+(p[3]?'/'+p[3]:'');if(p[0]==='country')return 'country/'+(p[2]||'main');return p[0]||'home'};
const strip=h=>h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g,' ').replace(/<nav[\s\S]*?<\/nav>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ').replace(/\s+/g,' ').trim();
const P=urls.map(u=>{const h=fs.readFileSync(u+'index.html','utf8');const m=(h.match(/<main[^>]*>([\s\S]*)<\/main>/)||[,h])[1];
 const cards=m.split(/<div class="pass /).slice(1).map(c=>({st:c.split(/[ "]/)[0],head:strip((c.match(/<p class="headline">([\s\S]*?)<\/p>/)||[,''])[1]),txt:strip(c.split('<nav')[0])}));
 return {u,g:grp(u),h,m,cards,t:strip(m),title:(h.match(/<title>([^<]*)/)||[,''])[1],desc:(h.match(/<meta name="description" content="([^"]*)/)||[,''])[1]};});
const out=(n,a)=>{const c={};a.forEach(p=>c[p.g]=(c[p.g]||0)+1);console.log('\n## '+n+': '+a.length+' pages');console.log(Object.entries(c).sort((x,y)=>y[1]-x[1]).slice(0,9).map(e=>e[0]+'='+e[1]).join(', '));console.log('e.g. '+a.slice(0,4).map(p=>p.u).join('  '));};
console.log('sitemap pages',P.length);
out('card based on global rules only (no source for that country)',P.filter(p=>/BASED ON GLOBAL RULES/i.test(p.t)));
out('  of those, green Allowed card',P.filter(p=>p.cards.some(c=>c.st==='go'&&/BASED ON GLOBAL RULES/i.test(c.txt))));
out('unofficial source card',P.filter(p=>/unofficial source/i.test(p.t)));
out('headline is a non-answer (depends / no clear answer / could not find)',P.filter(p=>p.cards.some(c=>/it depends|depends how|no clear answer|couldn.t find|could not find|not clear|unclear/i.test(c.head))));
out('green/amber card whose headline says banned or no',P.filter(p=>p.cards.some(c=>(c.st==='go'&&/^no\b|prohibit|banned|not allowed/i.test(c.head))||(c.st==='warn'&&/^no\b|strictly prohibited|are banned|is banned|not allowed/i.test(c.head)))));
// duplicates
const byG={};P.forEach(p=>(byG[p.g]=byG[p.g]||[]).push(p));
for(const l of Object.values(byG)){if(l.length<3)continue;const S=l.map(p=>{const w=p.t.toLowerCase().split(/[^a-z0-9\u00c0-\u024f]+/).filter(Boolean),s=new Set();for(let i=0;i+5<=w.length;i++)s.add(w.slice(i,i+5).join(' '));return s});const df=new Map();S.forEach(s=>s.forEach(x=>df.set(x,(df.get(x)||0)+1)));S.forEach((s,i)=>{let own=0;s.forEach(x=>{if(df.get(x)===1)own++});l[i].own=own;l[i].dup=s.size?1-own/s.size:0})}
out('over 60% of text shared with sibling pages',P.filter(p=>p.dup>.6));
out('40-60% shared',P.filter(p=>p.dup>.4&&p.dup<=.6));
out('almost no own text (under 25 own word-runs)',P.filter(p=>p.own!==undefined&&p.own<25));
for(const k of ['title','desc']){const c={};P.forEach(p=>c[p[k]]=(c[p[k]]||0)+1);out('duplicate '+k,P.filter(p=>c[p[k]]>1));}
out('description cut off, under 60 chars, or vague',P.filter(p=>p.desc.length<60||/…$/.test(p.desc)));
const bad=new Map();for(const p of P)for(const m of p.h.matchAll(/href="(\/[^"#?]*)/g)){let x=m[1].slice(1);if(!x)continue;const f=/\.[a-z0-9]+$/i.test(x)?x:x.replace(/\/?$/,'/')+'index.html';if(!fs.existsSync(decodeURIComponent(f)))bad.set(x,p);}
console.log('\n## broken internal links: '+bad.size,[...bad.keys()].slice(0,6).join(' '));
out('pages carrying the ad script',P.filter(p=>/adsbygoogle\.js/.test(p.h)));
if(process.argv[3]){
const show=(n,f,k)=>{const a=P.filter(f);console.log('\n=== '+n+' ('+a.length+')');const c={};a.forEach(p=>{const t=k(p);c[t]=(c[t]||[]).concat(p.u)});Object.entries(c).sort((x,y)=>y[1].length-x[1].length).slice(0,14).forEach(e=>console.log(e[1].length+' | '+e[0].slice(0,170)+' | '+e[1][0]))};
const bad=c=>(c.st==='go'&&/^no\b|prohibit|banned|not allowed/i.test(c.head))||(c.st==='warn'&&/^no\b|strictly prohibited|are banned|is banned|not allowed/i.test(c.head));
show('ban wording on non-red card',p=>p.cards.some(bad),p=>{const c=p.cards.find(bad);return c.st+': '+c.head});
show('non-answer heads',p=>p.cards.some(c=>/it depends|depends how|no clear answer|couldn.t find|could not find|unclear/i.test(c.head)),p=>p.cards[0].head);
show('global green med/plane',p=>p.cards.some(c=>c.st==='go'&&/BASED ON GLOBAL RULES/i.test(c.txt)),p=>p.g+': '+p.cards[0].head);
show('duplicate desc',p=>P.filter(q=>q.desc===p.desc).length>1,p=>p.desc);
}
if(process.argv[4]){console.log('\n=== LIST');P.filter(p=>p.g==='med item'&&p.cards.some(c=>c.st==='go'&&/BASED ON GLOBAL RULES/i.test(c.txt))).forEach(p=>console.log(p.u,'|',p.cards[0].head));}
