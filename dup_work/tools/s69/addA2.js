const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const i0=h.indexOf('var MED_AUTH={');const j0=h.indexOf('\n};',i0);
const A=eval('('+h.slice(i0+13,j0+3).replace(/;\s*$/,'')+')');
const J=JSON.stringify;
const todo={'Sudafed':'Pseudoephedrine','Tramadol':'Tramadol'};
const P=[['Kenya','Pseudoephedrine',/KEN_ENG/],['Kenya','Tramadol',/KEN_ENG/],['Seychelles','Pseudoephedrine',/SEY_ENG/],['Seychelles','Tramadol',/SEY_ENG/],['Costa Rica','Pseudoephedrine',/ministeriodesalud/],['Costa Rica','Tramadol',/ministeriodesalud/],['Cyprus','Pseudoephedrine',/moh\.gov\.cy/],['Indonesia','Pseudoephedrine',/pom\.go\.id/],['Indonesia','Tramadol',/pom\.go\.id/],['Malta','Pseudoephedrine',/MAT_ENG/],['Morocco','Pseudoephedrine',/MOR_ENG/],['Morocco','Tramadol',/MOR_ENG/],['Peru','Pseudoephedrine',/PER-/],['Peru','Tramadol',/PER-/]];
let n=0;
for(const [c,ing,rx] of P){
 const key='['+J(ing)+','+J(c)+',';const s=h.lastIndexOf(key);if(s<0)throw 'nokey '+c+ing;
 const e=h.indexOf(',false]',s)+7;const t=h.slice(s,e);
 const m=t.match(/\],("[^"]*"),([\s\S]*),false\]$/);if(!m)throw 'nomatch '+c+ing;
 const src=eval('('+m[2]+')');const arr=[].concat(src);
 const extra=(A[c]||[]).filter(l=>rx.test(l.url)).map(l=>({label:l.label,url:l.url}));
 if(!extra.length)throw 'noextra '+c+ing;
 const fresh=extra.filter(x=>!arr.some(a=>a.url===x.url));if(!fresh.length)continue;
 const nt=t.slice(0,t.length-m[0].length)+'],'+m[1]+','+J(fresh.concat(arr))+',false]';
 h=h.slice(0,s)+nt+h.slice(e);n++;}
fs.writeFileSync('canitakethis.html',h);console.log('changed',n);
