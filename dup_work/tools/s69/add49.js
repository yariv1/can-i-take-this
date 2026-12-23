const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Tramadol","Philippines"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const lu={label:'Luxembourg Health Directorate \u2014 travelling with medicinal products containing controlled substances',url:'https://santesecu.public.lu/en/espace-citoyen/departement-sante/medicaments-humains/voyager-medicaments-stupefiants.html'};
const at={label:'Austrian Ministry of Social Affairs and Health \u2014 taking medication abroad',url:'https://www.sozialministerium.gv.at/en/Topics/Health/Information-for-travellers/Taking-medication-abroad.html'};
const lv={label:'Unofficial: LV portƒls e-consultation \u2014 cannabidiol (CBD) as a pure substance is not controlled',url:'https://lvportals.lv/e-konsultacijas/31736-kanabidiols-ka-tira-viela-kontrolei-nav-paklauta-2024',unofficial:true};
lv.label=lv.label.replace('portƒls','portals');
const add=[
C('Tramadol','Luxembourg','permit','A travel certificate may be needed if it counts as a narcotic.','Luxembourg\u2019s Health Directorate says medicines with narcotics or certain psychotropic substances, such as some strong painkillers, may need a personal transport certificate, depending on the destination. It is usually issued for up to 28 days of treatment.','Its list of often-controlled molecules does not name tramadol. Ask your doctor or pharmacist, and check the destination on the INCB site the page points to.','Depends',lu),
C('Pseudoephedrine','Luxembourg','ok','Ordinary medicines: carry a copy of the prescription.','Luxembourg\u2019s Health Directorate says medicines that are not narcotic or psychotropic are not subject to special controls, but you should carry a copy of the prescription.','The page does not name pseudoephedrine. If your medicine contains a narcotic or psychotropic ingredient, a travel certificate may be needed.','Depends',lu),
C('Tramadol','Austria','permit','A Schengen certificate for up to 30 days if it is an addictive substance.','Austria\u2019s health ministry says prescription medicines containing addictive substances can be taken on trips of up to 30 days within Schengen with an Article 75 certificate, signed by the prescribing doctor and certified by the district medical officer.','For other countries, clarify the rules with the destination first, or carry an English doctor\u2019s certificate with dosage. The page does not name tramadol.','Depends',at),
C('Cannabidiol','Latvia','permit','Pure CBD is not controlled; food and supplements are not allowed.','A Latvian e-consultation answer says pure CBD is exempt from narcotic control. It may be used in cosmetics and e-liquids, but CBD products cannot currently be sold as food or supplements in the EU.','Proof that a product has no THC needs an accredited lab test report. CBD that is classed as a medicine must be registered in Latvia first. The answer is informative, not legally binding.','Depends',lv)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e){console.log('nolog',k);return}e[f]=e[f]||[];e[f].push(t)};
A('medication/tramadol/luxembourg','official','read 2026-12-23: santesecu.public.lu travelling with controlled substances: certificate, 28 days; tramadol not named');
A('medication/sudafed/luxembourg','official','read 2026-12-23: santesecu.public.lu: non-narcotic medicines not controlled, carry prescription copy; pseudoephedrine not named');
A('medication/tramadol/austria','official','read 2026-12-23: sozialministerium.gv.at taking medication abroad: Schengen cert 30 days; tramadol not named');
A('medication/cbd-oil/latvia','unofficial','read 2026-12-23: lvportals.lv e-consultation 31736/33024: pure CBD not controlled, cosmetics/e-liquids ok, no food/supplement');
const T={'medication/sudafed/lithuania':'tried 2026-12-23 step 1: muitine.lrv.lt medicine-during-a-trip (Wayback) read: no narcotic/pseudoephedrine text',
'medication/tramadol/hungary':'tried 2026-12-23 step 1: nav.gov.hu medicines page loads but text not extractable; ogyei.gov.hu travelling page unreachable',
'medication/sudafed/malta':'tried 2026-12-23 step 1: medicinesauthority.gov.mt travellingmedicines read: Schengen certificate for narcotics only; pseudoephedrine not named',
'medication/cbd-oil/georgia':'tried 2026-12-23 step 2: only compliance/marketing sites found',
'medication/cbd-oil/croatia':'tried 2026-12-23 step 2: law firm/Mondaq pieces cover medicinal cannabis, no consumer CBD import rule'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
