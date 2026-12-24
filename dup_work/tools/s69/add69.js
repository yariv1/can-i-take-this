const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Pseudoephedrine","Cyprus"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const bg={label:'Bulgarian Customs Agency \u2014 FAQ for citizens (medicines with narcotic substances)',url:'https://customs.bg/wps/portal/agency/home/info-citizens/faq-citizens'};
const mt={label:'Malta Superintendence of Public Health \u2014 guidelines for travellers',url:'https://superintendencepublichealth.gov.mt/en/pharmaceutical-unit/guidelines-for-travellers/'};
const ro={label:'Romanian Customs Authority \u2014 entering Romania from a non-EU state',url:'https://www.customs.ro/calatori/intrarea-in-romania-dintr-un-stat-neunional'};
const be={label:'Belgian medicines agency (FAMHP) \u2014 information for travellers',url:'https://www.famhp.be/en/human_use/particular_products/specially_reglemented_substances/narcotics_psychotropics/informations_pour_les_voyageurs'};
const bl1='Bulgarian customs: foreign visitors and people in transit may hold medicines with narcotic substances only for treatment, up to 30 days\u2019 worth, and need a document from the authorities of the country that prescribed the treatment.';
const bl2=n=>'The FAQ does not name '+n+'; ask the Bulgarian Customs Agency whether it falls under the narcotic lists.';
const rol1='Romanian customs: medicines that contain narcotic or psychotropic substances must always be declared in writing on entry from outside the EU.';
const rol2=n=>'The page does not name '+n+' and gives no quantity limit; ask Romanian customs or the National Medicines Agency.';
const add=[
C('Pseudoephedrine','Bulgaria','permit','Narcotic-containing medicines: 30 days, with a home-country document.',bl1,bl2('pseudoephedrine'),'Limit applies',bg),
C('Tramadol','Bulgaria','permit','Narcotic-containing medicines: 30 days, with a home-country document.',bl1,bl2('tramadol'),'Limit applies',bg),
C('Pseudoephedrine','Malta','permit','Carry a prescription or certificate; keep the original packaging.','Malta\u2019s Superintendence of Public Health: travellers entering or leaving Malta with personal medicines should carry a prescription or certificate from a registered doctor covering their stay, in the original packaging, for the length of stay.','For narcotic or psychotropic medicines a Schengen medical certificate is also appropriate when travelling to or from a Schengen state. The page does not name pseudoephedrine.','Prescription needed',mt),
C('Pseudoephedrine','Romania','permit','Medicines with narcotic or psychotropic substances must be declared in writing.',rol1,rol2('pseudoephedrine'),'Declaration needed',ro),
C('Tramadol','Romania','permit','Medicines with narcotic or psychotropic substances must be declared in writing.',rol1,rol2('tramadol'),'Declaration needed',ro),
C('Tramadol','Belgium','permit','Narcotic or psychotropic medicines: up to 3 months, with a prescription or certificate.','The Belgian medicines agency (FAMHP): if your medicine contains a substance on the Royal Decree of 6 September 2017 list of narcotics and psychotropics, you need a valid prescription or a government-validated certificate. Visitors from the Schengen area need a Schengen declaration validated by their home authority. The maximum is 3 months of treatment.','The page does not name tramadol; check the Royal Decree list with your doctor or pharmacist. It is forbidden to have narcotic or psychotropic substances posted to Belgium.','Prescription needed',be)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');
const K=require('../../../source_kind.js');h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,t)=>{const e=log[k];if(!e)throw k;e.official=e.official||[];e.official.push(t)};
for(const d of ['sudafed','tramadol']){A('medication/'+d+'/bulgaria','read 2026-12-24: customs.bg FAQ for citizens (Wayback 2026, Bulgarian): Art. 58, 30 days, home-country document; drug not named');A('medication/'+d+'/romania','read 2026-12-24: customs.ro entering Romania from non-EU state (Wayback 2026): written declaration for medicines with narcotic/psychotropic substances; drug not named');}
A('medication/sudafed/malta','read 2026-12-24: superintendencepublichealth.gov.mt guidelines for travellers (browser pane): prescription/certificate, original packaging; drug not named');
A('medication/tramadol/belgium','read 2026-12-24: FAMHP information for travellers (browser pane, updated 19/06/2026): 3 months, prescription or certificate; tramadol not named');
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
