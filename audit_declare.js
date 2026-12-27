/* Guard for the "What to declare" tab (country pages only; airline pages held, AIRLINE_DECLARE=false in build.js). */
const fs=require('fs'),path=require('path');const R=__dirname;let bad=0;function fail(m){bad++;console.log('FAIL',m);}
const BORD=/\bat the border\b|\bthe border\b|\bborder (checks?|controls?|crossings?|inspections?|posts?)\b/i;
const strip=h=>h.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,' ');
const cdirs=fs.readdirSync(path.join(R,'country')).filter(x=>fs.existsSync(path.join(R,'country',x,'declare','index.html')));
if(cdirs.length!==85)fail('country declare pages: '+cdirs.length+', expected 85');
cdirs.forEach(c=>{const h=fs.readFileSync(path.join(R,'country',c,'declare','index.html'),'utf8');
  if(!/<a class="tab on" href="\/country\/[^"]+\/declare\/">What to declare/.test(h))fail('country '+c+' tab not selected');
  const rows=h.match(/<tr><td class="dx-item"[\s\S]*?<\/tr>/g)||[];if(rows.length!==8)fail('country '+c+' has '+rows.length+' rows');
  rows.forEach(r=>{const m=/href="([^"]+)">Full rule/.exec(r);if(!m||!fs.existsSync(path.join(R,m[1].replace(/^\//,''),'index.html')))fail('country '+c+' row links to missing '+(m&&m[1]));});
  if(BORD.test(strip(h.slice(h.indexOf('<main>')))))fail('country '+c+' says "border"');});
if(fs.readdirSync(path.join(R,'airline')).some(x=>fs.existsSync(path.join(R,'airline',x,'declare'))))fail('airline declare pages exist but are on hold');
console.log(bad?('audit_declare: '+bad+' FAIL'):'audit_declare: OK (85 country pages, 85x8 rows, all links exist, no "border", no airline declare pages)');
process.exit(bad?1:0);
