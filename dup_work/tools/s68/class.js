const fs=require('fs');process.chdir(process.argv[2]);const F=require(process.argv[3]).map(g=>g[0]);
const s=fs.readFileSync('canitakethis.html','utf8');const C=eval(s.match(/var COUNTRIES=(\[[\s\S]*?\]);/)[1]);const slug=x=>x.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const R={};const heads={};
for(const d of fs.readdirSync('medication')){if(d==='into')continue;for(const c of C){const f=`medication/${d}/${slug(c.name)}/index.html`;if(!fs.existsSync(f))continue;const h=fs.readFileSync(f,'utf8');
const head=((h.match(/<p class="headline">([\s\S]*?)<\/p>/)||[,''])[1]);const generic=/^(It depends|Depends how|The limit depends|Controlled psychotropic|Controlled narcotic|Usually yes — bring|Usually fine|Often allowed only|The official rule|[^<]* contains [^<]* — banned in some)|Usually yes &|we found no local/i.test(head);
const inc=/incb\.org/.test(h);const k=(generic?'generic':'specific')+' | filing='+(F.includes(c.name)?'y':'n')+' | cites incb='+(inc?'y':'n');R[k]=(R[k]||0)+1;if(generic){const key=head.replace(/^\S+( \S+)? contains \S+/,'X contains Y');heads[key]=(heads[key]||[]).concat(d+'/'+slug(c.name));}}}
console.log(R);for(const [k,v] of Object.entries(heads).sort((a,b)=>b[1].length-a[1].length))console.log(v.length,k,'| e.g.',v[0]);
