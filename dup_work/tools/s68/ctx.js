const fs=require('fs');process.chdir(process.argv[2]);const s=fs.readFileSync('canitakethis.html','utf8');
const grab=n=>{const i=s.indexOf('var '+n+'=');let j=s.indexOf('{',i),d=0,q=null,k=j;for(;k<s.length;k++){const c=s[k];if(q){if(c==='\\')k++;else if(c===q)q=null;continue}if(c==='"'||c==="'")q=c;else if(c==='/'&&s[k+1]==='*'){k=s.indexOf('*/',k)+1}else if(c==='{')d++;else if(c==='}'&&!--d)break}return eval('('+s.slice(j,k+1)+')')};
const N=grab('MED_NOTE'),F=grab('MED_FILED'),U=require(process.cwd()+'/med_unique.json');
const slug=x=>x.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
for(const c of Object.keys(F)){const sl=slug(c);const ch=['adderall','ritalin','codeine'].filter(d=>{const f=`medication/${d}/${sl}/index.html`;if(!fs.existsSync(f))return false;return /<p class="headline">(Allowed with a prescription|Not allowed: Thailand)/.test(fs.readFileSync(f,'utf8'))});
if(!ch.length)continue;console.log('\n## '+c+' ['+ch.join(',')+'] filed n='+JSON.stringify(F[c].n)+' p='+JSON.stringify(F[c].p));
if(N[c])console.log('NOTE: '+N[c].c.join(' // '));for(const d of ch)if(U[d]&&U[d][sl])console.log(d.toUpperCase()+': '+U[d][sl]);}
