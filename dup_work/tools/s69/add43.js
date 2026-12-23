const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Cannabidiol","Chile"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const add=[
C('Tramadol','India','permit','Ask the Narcotics Commissioner first; tramadol is a listed psychotropic.','India\u2019s Department of Revenue says travellers who need psychotropic substances for medical use should seek the Narcotics Commissioner\u2019s permission well before departure, with the prescription and other papers.','India\u2019s 2018 notification adds tramadol to the list of psychotropic substances under the NDPS Act.','Approval needed',{label:'Department of Revenue (India) \u2014 international travellers requiring NDPS drugs for medical use',url:'https://dor.gov.in/international-travellers-requiring-ndps-medical-use'}),
C('Tramadol','Panama','rx','Sold only on prescription in Panama.','Panama\u2019s Ministry of Health says products containing tramadol are registered as sold under medical prescription.','The note covers sale inside Panama and gives no rule for visitors, so carry the prescription and the original pack.','Prescription needed',{label:'Ministerio de Salud de Panam\u00e1 \u2014 Nota informativa sobre abuso y dependencia de tramadol',url:'https://www.minsa.gob.pa/sites/default/files/alertas/alerta_tramadol23.pdf'}),
C('Pseudoephedrine','Argentina','rx','Prescription needed; single-ingredient pseudoephedrine is banned.','ANMAT Disposici\u00f3n 6907/2010 recalls that Ministry of Health Resolution 1645/08 banned pseudoephedrine as a single ingredient and set the sales condition to \u201cbajo receta\u201d (prescription).','The text covers sale and leaflets in Argentina and gives no rule for visitors, so carry the prescription.','Prescription needed',{label:'ANMAT \u2014 Disposici\u00f3n 6907/2010, pseudoephedrine (Bolet\u00edn Oficial)',url:'https://www.argentina.gob.ar/normativa/nacional/norma-175015/texto'})
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/tramadol/india','official','read 2026-12-23: dor.gov.in NDPS traveller page (Narcotics Commissioner permission for psychotropics) + 2018 notification PDF lists tramadol as psychotropic');
A('medication/tramadol/panama','official','read 2026-12-23: minsa.gob.pa alerta_tramadol23.pdf: tramadol products registered as prescription-only');
A('medication/sudafed/argentina','official','read 2026-12-23: argentina.gob.ar ANMAT Disposicion 6907/2010: Res 1645/08 sale under prescription, monodrug banned');
const T={'medication/sudafed/norway':'tried 2026-12-23 step 1: no Legemiddelverket page read naming pseudoephedrine class',
'medication/sudafed/sweden':'tried 2026-12-23 step 1: Lakemedelsverket page for pseudoephedrine not found',
'medication/sudafed/denmark':'tried 2026-12-23 step 1: laegemiddelstyrelsen search no pseudoephedrine class page',
'medication/sudafed/netherlands':'tried 2026-12-23 step 1/2: test-aankoop says no pseudoephedrine medicines on Dutch market, unofficial and undated; not used',
'medication/sudafed/estonia':'tried 2026-12-23 step 1: ravimiamet/riigiteataja no pseudoephedrine class read',
'medication/sudafed/lithuania':'tried 2026-12-23 step 1: no VVKT page read',
'medication/sudafed/jordan':'tried 2026-12-23 step 1/2: jfda PDF unreachable by curl; Jordan Times Cloudflare-blocked',
'medication/sudafed/qatar':'tried 2026-12-23 step 1/2: MoPH 140-medicine list via press: pseudoephedrine not named',
'medication/sudafed/saudi-arabia':'tried 2026-12-23 step 1: SFDA safety notes only, no dispensing class read',
'medication/tramadol/kenya':'tried 2026-12-23 step 1/2: PPB poisons list not read for tramadol',
'medication/tramadol/morocco':'tried 2026-12-23 step 1/2: only travel sites, no Moroccan official text',
'medication/tramadol/ethiopia':'tried 2026-12-23 step 1/2: EFDA directive 1121 and Addis Fortune read: no visitor rule or tramadol schedule',
'medication/cbd-oil/cambodia':'tried 2026-12-23 step 1/2: only compliance sites; no official customs text'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
