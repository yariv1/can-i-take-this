const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\["Cannabidiol","India"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const za={label:'Unofficial: Acts Online \u2014 Medicines Act regulation, personal medicinal use by persons entering the Republic',url:'https://www.acts.co.za/medicines-/n859_8__personal_medicinal_use.php',unofficial:true};
const it={label:'Italian Ministry of Health \u2014 travelling internationally with medicines containing controlled substances',url:'https://www.salute.gov.it/new/en/tema/medicinali-stupefacenti-e-precursori-di-droghe/travelling-internationally-medicines-containing/'};
const zaL1='South African regulations let a person entering the country carry a Schedule 3, 4 or 5 medicine for up to six months of use, and a Schedule 6 medicine for up to 30 days.';
const zaL2=n=>'You need the original prescription, a certified copy, or a letter from the prescriber or dispenser naming you and the quantity. The text does not say which schedule '+n+' is in.';
const add=[
C('Pseudoephedrine','South Africa','permit','Up to 6 months for Schedule 3\u20135 medicines, 30 days for Schedule 6, with a prescription.',zaL1,zaL2('pseudoephedrine'),'Limit applies',za),
C('Tramadol','South Africa','permit','Up to 6 months for Schedule 3\u20135 medicines, 30 days for Schedule 6, with a prescription.',zaL1,zaL2('tramadol'),'Limit applies',za),
C('Pseudoephedrine','Italy','permit','Internationally controlled drugs need a certificate from your home health authority.','Italy\u2019s Ministry of Health says visitors carrying medicines with internationally controlled drugs must hold a certificate from the health authorities of their country of residence, valid up to 30 days.','It must come from a GP or paediatrician and be carried during the stay. Pseudoephedrine is not named, so ordinary packs may need only a prescription.','Depends',it)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/sudafed/south-africa','unofficial','read 2026-12-24: Acts Online text of Medicines Act regulation (6 months Sch 3-5, 30 days Sch 6); pseudoephedrine schedule not stated');
A('medication/tramadol/south-africa','unofficial','read 2026-12-24: same Acts Online regulation text; tramadol schedule not stated');
A('medication/sudafed/italy','official','read 2026-12-24: salute.gov.it travelling with controlled medicines (Wayback): certificate max 30 days; pseudoephedrine not named');
const T={'medication/sudafed/brazil':'tried 2026-12-24 step 1: Anvisa news page returned header only; RDC 81/2008 personal use rule known from search only',
'medication/sudafed/portugal':'tried 2026-12-24 step 1/2: Infarmed pages cover business import; Ordem dos Farmaceuticos 2016 e-pub too general',
'medication/tramadol/portugal':'tried 2026-12-24 step 1/2: same; no traveller page found',
'medication/sudafed/peru':'tried 2026-12-24 step 1: DIGEMID/SUNAT results cover imports, no traveller text read',
'medication/tramadol/peru':'tried 2026-12-24 step 1: same',
'medication/tramadol/costa-rica':'tried 2026-12-24 step 1: no traveller page; BINASSS PDF not read',
'medication/sudafed/costa-rica':'tried 2026-12-24 step 1: same',
'medication/tramadol/indonesia':'tried 2026-12-24 step 1/2: Bali customs page says declare, prescription advised; no tramadol rule read',
'medication/sudafed/indonesia':'tried 2026-12-24 step 1/2: same',
'medication/tramadol/colombia':'tried 2026-12-24 step 1: DIAN traveller regime covers medicines for treatment; INVIMA no traveller rule read',
'medication/tramadol/lebanon':'tried 2026-12-24 step 1/2: only entrybrief; MoPH has no traveller page',
'medication/sudafed/lebanon':'tried 2026-12-24 step 1/2: same',
'medication/sudafed/bahrain':'tried 2026-12-24 step 1/2: NHRA/customs page not found'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
