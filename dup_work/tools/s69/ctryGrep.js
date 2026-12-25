const fs=require('fs');const P=JSON.parse(fs.readFileSync((process.env.CJ||'.tmp_ctry.json'),'utf8'));const idx={};
for(const l of fs.readFileSync('.tmp_src/ctry/index.txt','utf8').split('\n')){const a=l.split(' ');if(a.length<5)continue;idx[a.slice(4).join(' ')]={h:a[0],c:a[1],s:a[2]};}
const [k,re,n]=process.argv.slice(2);for(const u of P[k].srcs){const i=idx[u];let t='';try{t=fs.readFileSync(`.tmp_src/ctry/${i.h}.txt`,'utf8').replace(/\s+/g,' ')}catch(e){}
console.log('SRC',i&&i.c,i&&i.s,t.length,u.slice(0,110));let c=0;for(const m of t.matchAll(new RegExp('.{0,110}(?:'+re+').{0,130}','gi'))){console.log('   >',m[0]);if(++c>=(+n||3))break;}}
