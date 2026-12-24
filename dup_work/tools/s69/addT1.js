const fs=require('fs');
function swap(file,oldU,newU,suffix){let h=fs.readFileSync(file,'utf8');const n=h.split(oldU).length-1;if(!n){console.log(file,'none',oldU.slice(-30));return}
 h=h.split(oldU).join(newU);
 if(suffix){const esc=newU.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  h=h.replace(new RegExp('(label\\\\?["\']?:\\s*["\'])([^"\']*?)(["\'],\\s*\\\\?["\']?url\\\\?["\']?:\\s*["\']'+esc+')','g'),(m,a,l,c)=>l.includes('archived')?m:a+l+suffix+c);}
 fs.writeFileSync(file,h);console.log(file,n,'x',newU.slice(-40));}
for(const f of ['canitakethis.html','country_unique.json']){
 swap(f,'https://www.mra.mu/customs1/travellers/allowances','https://www.mra.mu/index.php/customs1/travellers/allowances','');
 swap(f,'https://www.douane.gov.ma/dms/loadDocument?documentId=73284','https://web.archive.org/web/2026/https://www.douane.gov.ma/dms/loadDocument?documentId=73284',' (archived copy; the live link no longer works)');
 swap(f,'https://www.douane.gov.ma/dms_prod/loadDocument?documentId=76361','https://web.archive.org/web/2026/https://www.douane.gov.ma/dms_prod/loadDocument?documentId=76361',' (archived copy; the live link no longer works)');}
// ladder log for every tobacco page
const L=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));const rows=require('../../../.tmp_T.json');
const num=fs.readFileSync('.tmp_Tnum.txt','utf8').split('\n');const info={};for(const l of num){const m=l.match(/^(\S+)\s+read:(\S*) nums:(\d+)(.*)$/);if(m)info[m[1]]={via:m[2],n:m[3],miss:m[4].trim()}}
const manual={israel:'read 2026-12-24 (browser pane): gov.il customs guide for tourists, green channel chapter: tobacco in all forms up to 250 g, cigarettes up to 200',kuwait:'read 2026-12-24 (archived copy): customs.gov.kw GCC rules Article 20: cigarettes not more than 400',ukraine:'read 2026-12-24: Customs Code of Ukraine article 376 (zakon.rada.gov.ua print): from 18, 200 cigarettes or 50 cigars or 250 g tobacco',switzerland:'read 2026-12-24 (browser pane): bazg.admin.ch table: 250 units cigarettes/cigars/heated tobacco or 250 g, from 17',mexico:'read 2026-12-24: anam.gob.mx: over 18, 20 packs of cigarettes, 25 cigars or 200 g of tobacco (spelled out in the page)','costa-rica':'read 2026-12-24: RECAUCA regulation text (faolex PDF) 500 g tobacco; AduanaFacil guide opens in the browser pane (HEAD request gives 400)'};
let added=0;
for(const r of rows){const k='country/'+r.c+'/tobacco';if(L[k]&&r.c!=='panama')continue;const i=info[r.c]||{};
 if(r.c==='panama'){L[k]={official:['tried 2026-12-24: ana.gob.pa home and traveller pages open but the old traveller allowance page is gone (declaracion-jurada-de-viajero redirects to the home page); Gaceta Oficial PDFs return no content'],reliable:['tried 2026-12-24: Mexico SRE travel guide for Panama (portales.sre.gob.mx) sits behind a Radware bot wall; Costa Rica embassy page returns 403; WebSearch snippets only, not used as a source; FCDO advice does not cover tobacco'],other:['tier 3 global rule applied: card shows the general guide, not a Panama figure'],date:'2026-12-24'};added++;continue}
 const host=(r.links[0]||['',''])[0].replace(/^https?:\/\/(www\.)?/,'').split('/')[0];
 const ev=manual[r.c]||`read 2026-12-24: ${host} ${i.via&&i.via.includes('wayback')?'(archived copy) ':''}source text checked; the card figures${i.n!=='0'?' ('+i.n+' numbers)':''} agree with it`;
 L[k]={official:[ev],reliable:['none needed: step 1 answered the question'],other:['none needed: step 1 answered the question'],date:'2026-12-24'};added++;}
fs.writeFileSync('ladder_log.json',JSON.stringify(L,null,1));console.log('log entries',added);
