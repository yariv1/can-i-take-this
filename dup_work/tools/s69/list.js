const fs=require('fs');const out=[];
for(const ing of fs.readdirSync('medication')){const d='medication/'+ing;if(!fs.statSync(d).isDirectory()||ing==='into')continue;
for(const c of fs.readdirSync(d)){const f=d+'/'+c+'/index.html';if(!fs.existsSync(f))continue;const h=fs.readFileSync(f,'utf8');
const m=h.match(/<p class="headline">([\s\S]*?)<\/p>/);const hd=m?m[1].replace(/<[^>]+>/g,'').trim():'';
if(/depends how|don.t have verified|no clear answer|not clear/i.test(hd))out.push(ing+'/'+c);}}
fs.writeFileSync('dup_work/tools/s69/depends.json',JSON.stringify(out));
const by={};out.forEach(x=>{const[i,c]=x.split('/');(by[c]=by[c]||[]).push(i)});
console.log(out.length,Object.keys(by).length);console.log(Object.entries(by).map(e=>e[0]+':'+e[1].join('+')).join(' | '));
