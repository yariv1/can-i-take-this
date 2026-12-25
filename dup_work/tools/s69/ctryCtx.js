const fs=require('fs');const P=JSON.parse(fs.readFileSync('.tmp_ctry.json','utf8'));const idx={};
for(const l of fs.readFileSync('.tmp_src/ctry/index.txt','utf8').split('\n')){const a=l.split(' ');if(a.length<5)continue;idx[a.slice(4).join(' ')]=a[0];}
const [k,...toks]=process.argv.slice(2);const v=P[k];
const body=v.text;const m=body.search(/Helpful sources/);
console.log('PAGE:',body.slice(0,m>0?m:900).slice(0,900));
const lead=body.slice(m+40).replace(/^.*?(says|What )/,'$1').slice(0,700);console.log('DETAIL:',lead);
for(const u of v.srcs){let t='';try{t=fs.readFileSync(`.tmp_src/ctry/${idx[u]}.txt`,'utf8')}catch(e){}
 console.log('SRC',u.slice(0,100),t.length);
 for(const tk of toks){const re=new RegExp('.{0,90}(^|[^0-9])'+tk.replace('.','[.,]')+'([^0-9]|$).{0,90}','i');const mm=t.match(re);if(mm)console.log('  ['+tk+']',mm[0].replace(/\s+/g,' '))}}
