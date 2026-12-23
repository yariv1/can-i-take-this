const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Cannabidiol","South Korea"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const se={label:'1177 (Swedish healthcare guide) \u2014 travelling to and from Sweden with medicines',url:'https://www.1177.se/undersokning-behandling/behandling-med-lakemedel/rad-om-lakemedel/resa-med-lakemedel/'};
const dk={label:'borger.dk \u2014 medicine on trips (Schengen certificate, \u201cpillepas\u201d)',url:'https://www.borger.dk/sundhed-og-sygdom/medicin-og-vaccinationer/medicin/Medicin-paa-rejser'};
const fi={label:'Fimea (Finnish Medicines Agency) \u2014 Schengen certificates',url:'https://fimea.fi/en/pharmacies/schengen_certificates'};
const ph={label:'Philippine DFA \u2014 bringing prescription drugs into the Philippines',url:'https://bernepe.dfa.gov.ph/other-information/frequently-asked-questions/bringing-of-drug-medicines'};
const add=[
C('Pseudoephedrine','Sweden','ok','One year\u2019s use from the EEA, three months from elsewhere.','The 1177 health guide says you may bring medicines for one year\u2019s use when travelling from an EEA country, or three months\u2019 use from a country outside the EEA.','Narcotic-classified medicines have separate, shorter limits. The page does not name pseudoephedrine; Sweden\u2019s Medical Products Agency search tool shows whether a medicine counts as a narcotic.','Limit applies',se),
C('Pseudoephedrine','Denmark','permit','A \u201cpillepas\u201d is needed only for medicine with euphoriant substances.','borger.dk says a Schengen certificate (\u201cpillepas\u201d) is for medicine that contains euphoriant or sedating substances, which carry a red warning triangle on the pack, and it is valid inside Schengen.','The page does not name pseudoephedrine. Check the pack for the triangle; outside Schengen the destination sets its own rules.','Depends',dk),
C('Tramadol','Finland','permit','A Schengen certificate is needed if it is classed as a narcotic.','Fimea says a pharmacy can issue a Schengen certificate for preparations that contain narcotic drugs or psychotropic substances. It is valid for 30 days and a separate one is needed for each medicine.','The page does not name tramadol. Fimea\u2019s FimeaWeb product entry shows whether a certificate is required.','Depends',fi),
C('Tramadol','Philippines','rx','Bring a doctor\u2019s letter in English and only enough for your stay.','The Philippine Department of Foreign Affairs says visitors may bring prescription drugs only in quantities sufficient for the length of their stay, with an English letter from the physician stating the condition and the dosage.','The page does not name tramadol or say whether controlled medicines need extra approval.','Prescription needed',ph)
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
A('medication/sudafed/sweden','official','read 2026-12-23: 1177.se resa med lakemedel: EEA 1 year, outside EEA 3 months; narcotic schedules separate; pseudoephedrine not named');
A('medication/sudafed/denmark','official','read 2026-12-23: borger.dk medicin paa rejser: pillepas for euphoriant medicine (red triangle), Schengen; pseudoephedrine not named');
A('medication/tramadol/finland','official','read 2026-12-23 (Wayback): fimea.fi Schengen certificates: narcotic/psychotropic preparations, 30 days; tramadol not named');
A('medication/tramadol/philippines','official','read 2026-12-23 (Wayback): bernepe.dfa.gov.ph: quantity for stay, English physician letter; tramadol not named');
const T={'medication/tramadol/russia':'tried 2026-12-23 step 2: t-j.ru and FTS summary seen in search; not read as source',
'medication/tramadol/romania':'tried 2026-12-23 step 1/2: no ANMDMR traveller page found; Order 4965/2024 lists tramadol medicines as narcotic/psychotropic (economica.net snippet, not read)',
'medication/sudafed/bulgaria':'tried 2026-12-23 step 1: customs.bg narcotic-substances page empty by curl and Wayback; mfa.bg PDF general',
'medication/tramadol/slovenia':'tried 2026-12-23 step 1: fu.gov.si customs medicinal-products page read, no tramadol line',
'medication/sudafed/peru':'tried 2026-12-23 step 1: DIGEMID consideraciones PDF not readable by curl'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
