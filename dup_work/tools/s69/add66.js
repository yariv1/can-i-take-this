const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Cannabidiol","Seychelles"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const id={label:'Indonesian Customs (Bali Ngurah Rai) \u2014 what to do first before going to Indonesia',url:'https://bcngurahrai.beacukai.go.id/?p=1316'};
const nl={label:'Government of the Netherlands (NederlandWereldwijd) \u2014 taking medicines to the Netherlands',url:'https://www.nederlandwereldwijd.nl/reizen-naar-nederland/medicijnen-meenemen-nederland'};
const pe={label:'Peru Ministry of Health (DIGEMID) \u2014 exceptional authorisation to import medicines for individual treatment',url:'https://www.digemid.minsa.gob.pe/Archivos/PortalWeb/Tramites/PersonaNatural/ProductosFarmaceuticos/Consideraciones_%202026.pdf'};
const ma={label:'Unofficial: Bladi.net \u2014 Morocco allows personal medication import, customs rules explained',url:'https://en.bladi.net/morocco-allows-personal-medication-import-travelers-customs-rules-explained,112232.html',unofficial:true};
const cr={label:'Unofficial: La Naci\u00F3n \u2014 what travellers may bring in their luggage (citing the Ministry of Finance list)',url:'https://www.nacion.com/economia/consumo/evite-problemas-con-aduanas-revise-la-lista-de-lo-que-puede-traer-en-la-maleta-cuando-viaja/IYNNLMRS6BB4TKOPULGTDICZEM/story/',unofficial:true};
const idl1='Indonesian customs says personal medicine must be declared on the customs declaration, and advises carrying the doctor\u2019s prescription for the same dose or amount.';
const nlh='Most medicines may come in; Opium Act medicines need a declaration.';
const nll1='The Dutch government says most medicines may be brought into the Netherlands in their original packaging. Medicines that fall under the Dutch Opium Act, such as strong painkillers or ADHD medicines, need an official declaration.';
const pel1='Peru\u2019s health ministry (DIGEMID) grants an exceptional authorisation to bring medicines in your luggage for individual treatment. It needs a prescription or medical justification signed and stamped by a prescriber in Peru, plus a sworn statement.';
const pel2=n=>'Psychotropic and narcotic medicines are controlled products, and the processing takes about one working day. The guidance does not name '+n+'.';
const mal1='Bladi.net, citing Moroccan customs: personal medicines enter duty-free with a medical certificate or prescription in your name and a sworn statement that they are for your own use and the unused part will leave with you.';
const crl1='La Naci\u00F3n, listing what the Ministry of Finance allows in traveller baggage: medicines that need a medical certificate to buy must be accompanied by the prescription.';
const add=[
C('Pseudoephedrine','Indonesia','permit','Declare personal medicine and carry the prescription.',idl1,'The page warns that medicine containing narcotics or marijuana faces the harshest punishment. It does not name pseudoephedrine.','Depends',id),
C('Tramadol','Indonesia','permit','Declare personal medicine and carry the prescription.',idl1,'The page warns that medicine containing narcotics or marijuana faces the harshest punishment. It does not name tramadol.','Depends',id),
C('Pseudoephedrine','Netherlands','permit',nlh,nll1,'The page does not name pseudoephedrine; check your medicine or its ingredients against Lists I and II of the Opium Act.','Depends',nl),
C('Pseudoephedrine','Peru','permit','Bringing medicines in luggage needs DIGEMID\u2019s exceptional authorisation.',pel1,pel2('pseudoephedrine'),'Approval needed',pe),
C('Tramadol','Peru','permit','Bringing medicines in luggage needs DIGEMID\u2019s exceptional authorisation.',pel1,pel2('tramadol'),'Approval needed',pe),
C('Pseudoephedrine','Morocco','permit','Personal medicines: prescription or medical certificate plus a sworn statement.',mal1,'The article does not name pseudoephedrine. Commercial quantities need Health Ministry authorisation.','Prescription needed',ma),
C('Tramadol','Morocco','permit','Personal medicines: prescription or medical certificate plus a sworn statement.',mal1,'The article does not name tramadol. Commercial quantities need Health Ministry authorisation.','Prescription needed',ma),
C('Pseudoephedrine','Costa Rica','permit','Carry the prescription for medicines that need one.',crl1,'The article does not name pseudoephedrine or give a quantity limit.','Prescription needed',cr),
C('Tramadol','Costa Rica','permit','Carry the prescription for medicines that need one.',crl1,'The article does not name tramadol or give a quantity limit.','Prescription needed',cr)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');
const K=require('../../../source_kind.js');h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
for(const d of ['sudafed','tramadol']){
A('medication/'+d+'/indonesia','official','read 2026-12-24: Bali customs page (Wayback 2025): declare personal medicine, carry prescription; drug not named');
A('medication/'+d+'/peru','official','read 2026-12-24: DIGEMID exceptional import authorisation PDF (browser pane): prescriber in Peru, sworn statement; drug not named');
A('medication/'+d+'/morocco','unofficial','read 2026-12-24: bladi.net 112232 citing customs: prescription/certificate + sworn statement; drug not named');
A('medication/'+d+'/costa-rica','unofficial','read 2026-12-24: La Nacion article citing Hacienda baggage list: prescription for medicines needing one; drug not named');}
A('medication/sudafed/netherlands','official','read 2026-12-24: nederlandwereldwijd.nl medicines to the Netherlands: Opium Act declaration; pseudoephedrine not named');
const T={'medication/sudafed/malta':'tried 2026-12-24 step 1: medicinesauthority.gov.mt travelling page read: only Maltese residents leaving (Schengen certificate); superintendence page blocked by Cloudflare',
'medication/sudafed/bulgaria':'tried 2026-12-24 step 1: customs.bg narcotic-substances page times out in pane and curl, not in Wayback',
'medication/tramadol/bulgaria':'tried 2026-12-24 step 1: same',
'medication/tramadol/belgium':'tried 2026-12-24 step 1/2: AFMPS Schengen guidance covers Belgian residents leaving (English doctor statement outside Schengen); no entry rule found',
'medication/sudafed/romania':'tried 2026-12-24 step 2: third search: only Moldova customs, commercial guides',
'medication/tramadol/romania':'tried 2026-12-24 step 2: same',
'medication/sudafed/kenya':'tried 2026-12-24 step 2: third search: no PPB traveller page; kenyalaw acts name no traveller rule',
'medication/tramadol/kenya':'tried 2026-12-24 step 2: same'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
