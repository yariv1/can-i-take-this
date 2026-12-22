const fs=require('fs');const s=fs.readFileSync(process.argv[2],'utf8');const C=eval(s.match(/var COUNTRIES=(\[[\s\S]*?\]);/)[1]);
const clean=h=>String(h||'').replace(/<\/(p|li|h\d|div)>|<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&rsquo;|&#39;|&#8217;/g,'’').replace(/&[a-z]+;/g,' ');
const re=/\bCBD\b|cannabidiol|tramadol|pseudoephedrine|codeine|adderall|amphetamine\b|ritalin|methylphenidate/i;
const sents=t=>clean(t).split(/\n|(?<=[.!?])\s+/).map(x=>x.replace(/\s+/g,' ').trim()).filter(x=>x&&re.test(x));
(async()=>{const out={};
const us=JSON.parse(fs.readFileSync('adv/us.json','utf8'));
const norm=x=>x.toLowerCase().replace(/&/g,'and').replace(/[^a-z]/g,'');
const usAlias={'South Korea':'koreasouth','Czech Republic':'czechia','Turkey':'turkey','United Arab Emirates':'unitedarabemirates','Vietnam':'vietnam'};
for(const c of C){const u=us.find(x=>norm(x.geopoliticalarea||'')===(usAlias[c.name]||norm(c.name)))||us.find(x=>x.tag===c.code);
 if(u){const all=Object.entries(u).filter(([k,v])=>typeof v==='string'&&v.length>100).map(([k,v])=>v).join('\n');const h=sents(all);if(h.length)(out[c.name]=out[c.name]||{}).us=[...new Set(h)];}
 try{const r=await fetch(`https://data.international.gc.ca/travel-voyage/cta-cap-${c.code}.json`);if(r.ok){const j=await r.json();const h=sents(JSON.stringify(j.data.eng).replace(/\\n/g,'\n').replace(/\\"/g,'"').replace(/\\\//g,'/'));if(h.length){(out[c.name]=out[c.name]||{}).ca=[...new Set(h)];out[c.name].cau=j.data.eng['url-slug'];}}}catch(e){}}
fs.writeFileSync('adv/hits.json',JSON.stringify(out,null,1));
for(const [c,v] of Object.entries(out)){console.log('## '+c);for(const k of ['us','ca'])for(const l of (v[k]||[]).slice(0,4))console.log(k+': '+l.slice(0,260));}
console.log('countries with a named drug:',Object.keys(out).length);})();
