const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\['Tramadol',"Thailand"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const cms=(c,n)=>({label:'Unofficial: CMS law firm \u2014 cannabis law and legislation in '+n,url:'https://cms.law/en/int/expert-guides/cms-expert-guide-to-a-legal-roadmap-to-cannabis/'+c,unofficial:true});
const kr={label:'Ministry of Food and Drug Safety (Korea), via the Korean Embassy \u2014 guideline on permit to bring in narcotics for self-treatment',url:'https://mofa.go.kr/be-en/brd/m_7437/view.do?seq=761077'};
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const add=[
C('Tramadol','South Korea','permit','A permit is needed if it counts as a narcotic.','The Ministry of Food and Drug Safety (MFDS) says travellers who wish to bring narcotics for self-treatment need a Narcotics Bring-in Permit, applied for in advance with the application forms, a passport copy and a flight booking copy.','The guideline does not name tramadol, so check the MFDS narcotics division before you travel (+82-43-719-2813).','Depends',kr),
C('Cannabidiol','China','permit','CBD import is regulated as a precursor chemical.','CMS reports that on 25 Aug 2024 six departments, including the Ministry of Public Security and the NMPA, ruled that import and export of cannabidiol must follow the Precursor Chemicals regulations. CBD is also a prohibited cosmetic ingredient.','Do not pack CBD oil for China without written clearance from Chinese customs.','Depends',cms('china','China')),
C('Cannabidiol','Lebanon','permit','CBD is a controlled substance under the 2020 cannabis law.','CMS reports that Law 178/2020 treats CBD as a controlled substance. Cosmetic use needs a licence and medicinal use sits under the cannabis authority.','The law does not say how visitors may carry a personal supply, so ask Lebanese customs first.','Depends',cms('lebanon','Lebanon')),
C('Cannabidiol','Spain','ok','CBD is allowed in cosmetics, not as a food.','CMS says CBD is allowed in cosmetics for external use in Spain, but CBD is not authorised as a food or supplement (EU novel food rules), and medicinal CBD needs AEMPS authorisation and a prescription.','Spain has no CBD-specific law and this guide does not cover visitors, so oils meant to be swallowed carry the most risk.','Depends',cms('spain','Spain')),
C('Cannabidiol','Ukraine','ok','CBD isolate is not a controlled substance.','CMS says CBD isolate is excluded from the list of controlled substances in Ukraine, and industrial hemp products are not narcotics within the hemp THC limit.','Medical cannabis imports are tightly licensed and quota-limited, and CBD food products may need novel-food registration. This guide gives no rule for visitors.','Depends',cms('ukraine','Ukraine')),
C('Cannabidiol','Mexico','ok','CBD is recognised as non-psychoactive; hemp is capped at 1% THC.','CMS says Mexico\u2019s 2021 medical cannabis rules define CBD as a non-psychoactive cannabinoid, hemp must not exceed 1% THC, and cannabis medicines need COFEPRIS authorisation, including an import permit.','The guide does not describe carrying a personal supply across the border.','Depends',cms('mexico','Mexico')),
C('Cannabidiol','Colombia','ok','CBD is allowed in medicines, supplements and cosmetics.','CMS says Colombian regulation allows CBD as an active ingredient in cosmetics, dietary supplements and pharmaceutical products, while THC is limited to pharmaceuticals.','Products need INVIMA approval and the guide does not cover personal imports by visitors.','Depends',cms('colombia','Colombia')),
C('Cannabidiol','Chile','rx','Cannabis medicines need a prescription; CBD is not mentioned in the law.','CMS says Chile permits medical cannabis for patients with a prescription, supplied by authorised sellers under the Institute of Public Health, and that no reference is made to CBD in the statutes.','Treat CBD products as unclear and bring the prescription if you carry any.','Prescription needed',cms('chile','Chile'))
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/tramadol/south-korea','official','read 2026-12-23: MFDS guideline on permit to bring in narcotics (Korean embassy copy) + um.dk: permit needed for narcotics/psychotropics; tramadol not named');
for(const c of ['china','lebanon','spain','ukraine','mexico','colombia','chile'])A('medication/cbd-oil/'+c,'unofficial','read 2026-12-23: cms.law expert guide cannabis '+c);
const T={'medication/tramadol/kuwait':'tried 2026-12-23 step 1/2: OSAC page 403 to curl, hfw.com law-firm note read: no tramadol line; Resolution 302/2025 only via news',
'medication/tramadol/israel':'tried 2026-12-23 step 1: embassies.gov.il page empty to curl; 90-day rule excludes narcotics/psychotropics per search; tramadol schedule not read',
'medication/tramadol/greece':'tried 2026-12-23 step 1/2: EOF/UNODC search: Law 3459/2006; tramadol schedule not read',
'medication/tramadol/portugal':'tried 2026-12-23 step 1: infarmed search returned no Infomed class page',
'medication/tramadol/turkey':'tried 2026-12-23 step 1/2: titck/kadimhukuk: coloured prescription, colour for tramadol not stated',
'medication/tramadol/cyprus':'tried 2026-12-23 step 1/2: no Cyprus page names tramadol',
'medication/tramadol/malaysia':'tried 2026-12-23 step 1/2: Poisons Act group B per consumer group; pharmacy.moh.gov.my unreachable',
'medication/tramadol/colombia':'tried 2026-12-23 step 1/2: Invima: opioids by prescription; tramadol schedule not read'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
