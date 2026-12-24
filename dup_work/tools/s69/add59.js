const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Pseudoephedrine","Italy"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const et={label:'Ethiopian Food and Drug Authority \u2014 medicine port clearance guideline (2025), personal use',url:'https://www.efda.gov.et/wp-content/uploads/2025/09/Guideline-For-Medicine-and-Medicine-Raw-Material-Port-Clearance-version-001-2025.pdf'};
const at={label:'Austrian Ministry of Finance (customs) \u2014 medicines',url:'https://www.bmf.gv.at/themen/zoll/reise/einfuhrverbote-einfuhrbeschraenkungen/arzneimittel.html'};
const add=[
C('Pseudoephedrine','Ethiopia','permit','Personal-use medicines need a request to EFDA; 90 days at most.','Ethiopia\u2019s food and drug authority (EFDA) allows medicines for personal use only through an official request with a passport or ID copy. Over-the-counter medicines: up to 90 days, no prescription.','Prescription-only medicines need a valid prescription, 90 days at most (up to 6 months with EFDA approval). The guideline does not name pseudoephedrine.','Limit applies',et),
C('Tramadol','Ethiopia','permit','Controlled medicines need a prescription from the last 3 months and an EFDA request.','Ethiopia\u2019s EFDA guideline: narcotics, psychotropics and precursors need a prescription issued within the last three months, an official request to EFDA and a passport or ID copy.','A prescription from abroad must give the prescriber\u2019s name, signature, drug, dose, quantity and duration, with the total written in words and numbers. Tramadol is not named.','Prescription needed',et),
C('Pseudoephedrine','Austria','permit','Visitors may carry the medicine they need for the trip.','Austrian customs says people living abroad may carry the medicines they need during the trip for themselves or an accompanying animal.','Private persons otherwise may not bring medicines into Austria. The page does not name pseudoephedrine, and narcotic-containing medicines follow separate rules.','Limit applies',at)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/sudafed/ethiopia','official','read 2026-12-24: EFDA port clearance guideline 2025 section 6: OTC 90 days, POM 90 days (6 months with approval); pseudoephedrine not named');
A('medication/tramadol/ethiopia','official','read 2026-12-24: same EFDA guideline: controlled substances need prescription within 3 months + EFDA request; tramadol not named');
A('medication/sudafed/austria','official','read 2026-12-24: bmf.gv.at medicines page: foreign residents may carry medicines needed for the trip; pseudoephedrine not named');
const T={'medication/tramadol/kenya':'tried 2026-12-24 step 1: KRA Passenger Info Pack PDF has no medicine rule beyond narcotics prohibited list',
'medication/sudafed/kenya':'tried 2026-12-24 step 1: same KRA pack',
'medication/tramadol/cuba':'tried 2026-12-24 step 1/2: Aduana manual copy (2023, hosted by OnCuba) is dated; MINSAP permit mentioned only',
'medication/sudafed/cuba':'tried 2026-12-24 step 1/2: same',
'medication/tramadol/malaysia':'tried 2026-12-24 step 1: pharmacy.moh.gov.my traveller guide URL returned nothing readable',
'medication/sudafed/malaysia':'tried 2026-12-24 step 1: same',
'medication/sudafed/seychelles':'tried 2026-12-24 step 1: SRC customs instructions PDF has no readable medicine text',
'medication/tramadol/seychelles':'tried 2026-12-24 step 1: same',
'medication/sudafed/egypt':'tried 2026-12-24 step 1: EDA pages are about leaving Egypt',
'medication/tramadol/romania':'tried 2026-12-24 step 1/2: search returned Moldova customs pages and ANM courier notice only',
'medication/sudafed/romania':'tried 2026-12-24 step 1/2: same',
'medication/tramadol/belgium':'tried 2026-12-24 step 2: Test-Achats covers Schengen form for residents leaving; no inbound rule'};
for(const k in T){const e=log[k];if(e&&e.other&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
