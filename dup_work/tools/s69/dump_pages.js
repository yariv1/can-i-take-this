const fs=require('fs');
const list="dominican-republic:cbd-oil|ethiopia:cbd-oil|israel:cbd-oil+tramadol|jamaica:cbd-oil|jordan:cbd-oil|kenya:cbd-oil+sudafed+tramadol|kuwait:cbd-oil|netherlands:cbd-oil+sudafed|oman:cbd-oil|saudi-arabia:cbd-oil|seychelles:cbd-oil+sudafed+tramadol|bulgaria:sudafed+tramadol|costa-rica:sudafed+tramadol|cyprus:sudafed|indonesia:sudafed+tramadol|malta:sudafed|morocco:sudafed+tramadol|peru:sudafed+tramadol|romania:sudafed+tramadol|belgium:tramadol".split('|');
const out=[];
for(const e of list){const [c,m]=e.split(':');for(const i of m.split('+')){const f=`medication/${i}/${c}/index.html`;if(!fs.existsSync(f)){out.push('MISSING '+f);continue}
let h=fs.readFileSync(f,'utf8');const m2=h.match(/<main[\s\S]*<\/main>/);h=(m2?m2[0]:h).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,'').replace(/<a [^>]*href="([^"]*)"[^>]*>/g,' [$1] ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
out.push('=== '+f+'\n'+h.slice(0,1400));}}
fs.writeFileSync('.tmp_dump.txt',out.join('\n\n'));console.log(out.length);
