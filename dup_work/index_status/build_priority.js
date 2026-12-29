// Builds INDEX_PRIORITY.csv: every sitemap URL, GSC status (read 2026-12-29), demand score, request order.
const fs=require('fs');const D='dup_work/index_status/';
const rd=f=>fs.readFileSync(f,'utf8').split('\n').map(s=>s.trim()).filter(Boolean);
const sm=fs.readFileSync('sitemap.xml','utf8');const urls=[...sm.matchAll(/<loc>https:\/\/canitakethis\.co([^<]*)<\/loc>/g)].map(m=>m[1]);
const idx=new Set([...rd(D+'idx_1.txt'),...rd(D+'idx_2.txt')]);
const cni=new Set(rd(D+'cni_1.txt'));
// demand: GSC top pages export 2026-10-07 (impressions, clicks) + type demand
const base={};rd('gsc_baseline_pages_2026-10-07.csv').slice(1).forEach(l=>{const p=l.split(',');const u=p[0].replace('https://canitakethis.co','');base[u]={c:+p[1],i:+p[2]};});
const typeOf=u=>{const s=u.split('/').filter(Boolean);if(!s.length)return 'home';if(s[0]==='airline')return s.length>2?'airline/*/'+s.slice(2).join('/'):'airline/*';if(s[0]==='country')return s.length>2?'country/*/'+s[2]:'country/*';if(s[0]==='medication')return s.length>2?'medication/'+(s[1]==='into'?'into':'drug')+'/*':'medication/*';return s.length>1?s[0]+'/*':s[0]};
const entity=u=>{const s=u.split('/').filter(Boolean);return (s[0]==='airline'||s[0]==='country'||s[0]==='food'||s[0]==='pets')?s[0]+'/'+s[1]:null};
const T={},E={};urls.forEach(u=>{const t=typeOf(u);const b=base[u];T[t]=T[t]||{n:0,i:0,c:0};T[t].n++;if(b){T[t].i+=b.i;T[t].c+=b.c;}const e=entity(u);if(e){E[e]=E[e]||{n:0,i:0};E[e].n++;if(b)E[e].i+=b.i;}});
const tmean=t=>T[t].i/T[t].n;const emean=e=>E[e]?E[e].i/E[e].n:0;
const rows=urls.map(u=>{const t=typeOf(u);const e=entity(u);const b=base[u];const status=idx.has(u)?'INDEXED':(cni.has(u)?'NOT INDEXED (crawled, not indexed)':'NOT INDEXED (not in GSC lists)');
 let score,basis;if(b){score=b.i;basis='own impressions '+b.i+', clicks '+b.c;}else{const tm=tmean(t);const em=e?emean(e):0;const gm=(Object.values(T).reduce((a,x)=>a+x.i,0)/urls.length)||1;const f=e&&em>0?Math.min(3,Math.max(.3,em/gm)):1;score=tm*f;basis='estimate: type mean '+Math.round(tm)+' x entity '+f.toFixed(2);}
 return {u,t,status,score:Math.round(score*10)/10,basis,clicks:b?b.c:0};});
const todo=rows.filter(r=>r.status!=='INDEXED').sort((a,b)=>b.score-a.score);todo.forEach((r,i)=>r.rank=i+1);
const q=s=>'"'+String(s).replace(/"/g,'""')+'"';
fs.writeFileSync(D+'INDEX_PRIORITY.csv','request_rank,url,status,page_type,demand_score,basis\n'+todo.map(r=>[r.rank,'https://canitakethis.co'+r.u,r.status,r.t,r.score,q(r.basis)].join(',')).join('\n')+'\n');
const ind=rows.filter(r=>r.status==='INDEXED').sort((a,b)=>b.score-a.score);
fs.writeFileSync(D+'INDEXED_PAGES.csv','url,page_type,demand_score\n'+ind.map(r=>['https://canitakethis.co'+r.u,r.t,r.score].join(',')).join('\n')+'\n');
// type table
const ty={};rows.forEach(r=>{ty[r.t]=ty[r.t]||{tot:0,idx:0,cni:0,other:0,imp:0};const x=ty[r.t];x.tot++;if(r.status==='INDEXED')x.idx++;else if(/crawled/.test(r.status))x.cni++;else x.other++;});
const tb=Object.entries(ty).sort((a,b)=>b[1].tot-a[1].tot).map(([k,v])=>`| ${k} | ${v.tot} | ${v.idx} | ${v.cni+v.other} | ${Math.round(100*v.idx/v.tot)}% |`).join('\n');
fs.writeFileSync(D+'TYPE_TABLE.md',tb);
const notInSm=[...idx].filter(u=>!urls.includes(u));
console.log(JSON.stringify({sitemap:urls.length,indexed:rows.filter(r=>r.status==='INDEXED').length,notIdx:todo.length,cniListed:rows.filter(r=>/crawled/.test(r.status)).length,idxNotInSitemap:notInSm.length,idxNotInSitemapSample:notInSm.slice(0,12),baseKnown:rows.filter(r=>base[r.u]).length}));
console.log(tb);console.log(todo.slice(0,40).map(r=>r.rank+' '+r.u+' '+r.score+' '+r.status.slice(0,14)).join('\n'));
