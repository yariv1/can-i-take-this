const fs=require('fs');const s=fs.readFileSync('canitakethis.html','utf8').split('\n');
const P=JSON.parse(/var PET_VER=({.*});/.exec(s[948])[1]);
const l=s[949];const i=l.indexOf('var NZV=')+8;let d=0,j=i,q=false;for(;j<l.length;j++){const c=l[j];if(q){if(c==='\\')j++;else if(c==='"')q=false;continue}if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){if(--d===0){j++;break}}}
const N=JSON.parse(l.slice(i,j));console.log('PET_VER',Object.keys(P).length,'NZV',Object.keys(N).join(','));console.log(l.slice(j,j+300));
Object.assign(P,N);
const DOG=/\b(dogs?|pupp(y|ies)|breeds?|pit ?bulls?|tapeworm|echinococcus|mastiffs?|terriers?)\b/i,CAT=/\b(cats?|kittens?|felines?|bengal)\b/i;
for(const [k,v] of Object.entries(P)){
const all=[['head',v.head],...v.lines.map((x,n)=>['L'+n,x])];if(v.dog)all.push(['dog',v.dog]);if(v.cat)all.push(['cat',v.cat]);
const hits=[];for(const [t,x] of all)for(const y of x.split(/(?<=[.!?])\s+(?=[A-Z])/)){if((DOG.test(y)&&!CAT.test(y))||(CAT.test(y)&&!DOG.test(y)))hits.push(t+' | '+y)}
if(hits.length){console.log('## '+k+(v.dog?' [dog]':'')+(v.cat?' [cat]':''));hits.forEach(h=>console.log('  '+h))}}
