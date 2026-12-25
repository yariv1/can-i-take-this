const fs=require('fs');const P=JSON.parse(fs.readFileSync((process.env.CJ||'.tmp_ctry.json'),'utf8'));const idx={};
for(const l of fs.readFileSync('.tmp_src/ctry/index.txt','utf8').split('\n')){const a=l.split(' ');if(a.length<5)continue;idx[a.slice(4).join(' ')]={h:a[0],code:a[1],src:a[2]};}
for(const k of process.argv.slice(2)){const v=P[k];if(!v){console.log(k,'NO PAGE');continue;}
 console.log('=== '+k);v.srcs.forEach(u=>{const i=idx[u]||{};let n=0;try{n=fs.statSync(`.tmp_src/ctry/${i.h}.txt`).size}catch(e){}console.log(' SRC',i.code,i.src,n,u)});
 const t=v.text.replace(/^.*?(Skip to|Menu)/,'');const lead=v.text.slice(v.text.search(/Allowance|Duty|Can I|Cash|Plants|Seeds|Vap/i));console.log(' TXT',v.text.slice(0,1400));}
