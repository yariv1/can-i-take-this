const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\['Tramadol',"Vietnam"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const lk={label:'Sri Lanka NMRA \u2014 bringing personal medicines into Sri Lanka',url:'https://www.nmra.gov.lk/announcements/bringing-personal-medicines-into-sri-lanka'};
const doSrc={label:'Dominican Republic Customs (DGA) \u2014 passenger and baggage instructions (2016)',url:'https://aduanas.gob.do/media/t1mdwbi5/instructivo-pasajeros-y-equipajes-2016.pdf'};
const qa={label:'Unofficial: Qatar MoPH guideline on controlled medicines for travellers (copy published by Argentina\u2019s embassy in Qatar)',url:'https://eqatr.cancilleria.gob.ar/userfiles/listado_medicamentos_prohibidos_en_qatar_-_revisado.pdf',unofficial:true};
const add=`['Tramadol',"Sri Lanka",'rx',${J('Allowed for personal use: your stay or 90 days, whichever is less.')},[${J('Sri Lanka\u2019s medicines regulator NMRA lets a traveller carry a medicine for personal use without prior approval, up to the length of the stay or 90 days, whichever is less, in the original container.')},${J('Carry the prescription or medical record, because it can be asked for. Injectable medicines and medicines in NMRA\u2019s Schedule III are not allowed. The page does not name tramadol.')}],'Limit applies',${J(lk)},false],
['Pseudoephedrine',"Dominican Republic",'ok',${J('Personal-use medicines may enter in a personal quantity.')},[${J('Dominican customs lets passengers bring medicines for personal use in quantities that justify their own exclusive use.')},${J('Medicines containing psychotropic substances need the prescription that supports their use. The instruction does not name pseudoephedrine, so carry it in its original pack.')}],'Limit applies',${J(doSrc)},false],
['Tramadol',"Dominican Republic",'rx',${J('Personal quantity allowed; bring the prescription.')},[${J('Dominican customs lets passengers bring medicines for personal use in quantities that justify their own exclusive use.')},${J('Medicines containing psychotropic substances need the prescription that supports their use. The instruction does not name tramadol, so carry the prescription and the original pack.')}],'Prescription needed',${J(doSrc)},false],
['Tramadol',"Qatar",'permit',${J('Controlled in Qatar: needs a prescription, a medical report and often a permit.')},[${J('Tramadol HCl is on Qatar\u2019s Ministry of Public Health list of controlled psychotropic medicines for travellers. Carry the prescription and a medical report issued in the last six months, and declare it on arrival.')},${J('The older guideline allows psychotropic medicines for up to two months; a 2026 news report says up to 60 days. Apply for the electronic permit in advance if you can.')}],'Approval needed',${J(qa)},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const O=(k,t)=>{const e=log[k];e.official=e.official||[];e.official.push(t)};
O('medication/tramadol/sri-lanka','read 2026-12-23: nmra.gov.lk personal medicines page: stay or 90 days, original container, Schedule III not permitted');
O('medication/sudafed/dominican-republic','read 2026-12-23: aduanas.gob.do instructivo 2016: personal-use medicines; psychotropic ones need prescription');
O('medication/tramadol/dominican-republic','read 2026-12-23: aduanas.gob.do instructivo 2016: personal-use medicines; psychotropic ones need prescription');
const q=log['medication/tramadol/qatar'];q.unofficial=q.unofficial||[];q.unofficial.push('read 2026-12-23: MoPH Qatar controlled-medicines guideline copy on eqatr.cancilleria.gob.ar (tramadol HCl item 75 in psychotropic list; 2 months) + thepeninsulaqatar.com report of 2026 electronic permit (60 days)');
const T={'medication/tramadol/kuwait':'tried 2026-12-23 step 2: arabtimesonline.com reports Ministerial Resolution 302/2025 (narcotic 15 days, psychotropic one month, certified prescription); tramadol schedule not found in any source read',
'medication/sudafed/qatar':'tried 2026-12-23 step 1+2: MoPH guideline copy and Peninsula report read; pseudoephedrine not named',
'medication/tramadol/oman':'tried 2026-12-23 step 1+2: moh.gov.om unreachable in curl; Khaleej Times/TripBase not read in full',
'medication/tramadol/jordan':'tried 2026-12-23 step 2: jordannews.jo JFDA tramadol item and Jordan Times 3-month import after JFDA approval seen in search; page not read',
'medication/sudafed/china':'tried 2026-12-23 step 2: only commercial guides conflict; US State Dept page lists no medicine rule'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
