const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\['Cannabidiol','Switzerland'[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const add=`['Pseudoephedrine','Philippines','permit','Controlled: the Philippines classes pseudoephedrine as a dangerous drug.',[${J('The Philippines\u2019 Dangerous Drugs Board (Board Regulation No. 4, 2005) reclassified ephedrine and pseudoephedrine, and preparations containing them, as dangerous drugs. Preparations that cannot readily be abused are exempt.')},${J('Whether a cold tablet counts is for the Philippine authorities to say: carry it in its original pack with a prescription, or leave it at home.')}],'Approval needed',{label:'Dangerous Drugs Board, Board Regulation No. 4, Series of 2005',url:'https://ddb.gov.ph//images/Board_Regulation/2005/Bd.%20Reg.%204%2005.pdf'},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
// ladder log
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const dep=JSON.parse(fs.readFileSync('dup_work/tools/s69/depends.json','utf8'));
const read={
'tramadol/united-states':'read 2026-12-22: 21 CFR 1308.14 Schedule IV (ecfr.gov)',
'tramadol/egypt':'read 2026-12-22: UN CND 2017 paper, Egypt on tramadol (unodc.org)',
'tramadol/georgia':'read 2026-12-22: Georgia INCB traveller filing 2024',
'sudafed/georgia':'read 2026-12-22: Georgia INCB traveller filing 2024',
'tramadol/india':'read 2026-12-22: Gazette of India S.O. 3448(E) (dor.gov.in)',
'tramadol/jordan':'read 2026-12-22: INCB tramadol alert June 2018; Jordan News report of JFDA statement (unofficial)',
'tramadol/bahrain':'read 2026-12-22: INCB tramadol alert June 2018',
'tramadol/sweden':'read 2026-12-22: INCB tramadol alert June 2018',
'tramadol/ukraine':'read 2026-12-22: INCB tramadol alert June 2018',
'tramadol/saudi-arabia':'read 2026-12-22: INCB tramadol alert June 2018',
'cbd-oil/germany':'read 2026-12-22: BVL FAQ Cannabidiol (bvl.bund.de)',
'cbd-oil/switzerland':'read 2026-12-22: BAG cannabis page (bag.admin.ch) in the browser pane',
'sudafed/philippines':'read 2026-12-22: DDB Board Regulation No. 4 s.2005 (ddb.gov.ph)'};
const tried={
'qatar':'tried 2026-12-22: moph.gov.qa and fli.moph.gov.qa controlled-medicines guide PDF: connection failed/download only in the browser pane, not read',
'saudi-arabia':'tried 2026-12-22: sfda.gov.sa Schedules KSA PDF: secure connection failed, not read',
'france':'tried 2026-12-22: drogues.gouv.fr/le-cbd: HTTP 403 bot check in curl and browser pane, not retried',
'taiwan':'tried 2026-12-22: eweb.customs.gov.tw (does not resolve), fda.gov.tw and mohw.gov.tw controlled-drug pages read, none name tramadol or pseudoephedrine',
'south-korea':'tried 2026-12-22: customs.go.kr and mfds.go.kr search: no page naming pseudoephedrine or tramadol for travellers',
'vietnam':'tried 2026-12-22: Decree 57/2022 lists via INCB precursor reports: no list text read',
'malaysia':'tried 2026-12-22: npra.gov.my and pharmacy.moh.gov.my search (Poisons Act): npra.gov.my connection failed, not read',
'indonesia':'tried 2026-12-22: pom.go.id and beacukai.go.id search: no page naming pseudoephedrine; tramadol is prescription-only (obat keras), not read in full',
'oman':'tried 2026-12-22: moh.gov.om travel medicines pages: list circular not opened',
'kuwait':'tried 2026-12-22: moh.gov.kw search: no tramadol rule; INCB filing read (no drug named)',
'lebanon':'tried 2026-12-22: moph.gov.lb narcotics tables (Law 673/98): list not read',
'russia':'tried 2026-12-22: government.ru Decree 681 list: not read in full',
'israel':'tried 2026-12-22: gov.il carrying-medication and drugs-personal-import pages: only a stub loaded, CBD not named',
'thailand':'tried 2026-12-22: Thai FDA notification P429 PDF: Thai text did not extract, not read'};
let n=0;
for(const p of dep){const [ing,c]=p.split('/');const k='medication/'+ing+'/'+c;const e=log[k]||(log[k]={official:[],reliable:[],other:[],date:'2026-12-22'});
 for(const f of ['official','reliable','other'])if(!Array.isArray(e[f]))e[f]=[];
 const key=ing+'/'+c;
 if(read[key])e.official.push(read[key]);
 e.reliable.push('read 2026-12-22: IATA Travel Doc customs page for '+c+' (infopages.traveldoc.aero), generic: does not name tramadol, CBD or pseudoephedrine');
 e.other.push('read 2026-12-22: WHO ECDD tramadol review (ecddrepository.org) and INCB tramadol alert 2018: no country-specific rule for '+c+' unless shown above');
 if(tried[c])e.other.push(tried[c]);n++;}
for(const key of Object.keys(read)){const k='medication/'+key;const e=log[k];if(e&&!e.official.includes(read[key]))e.official.push(read[key]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));console.log('logged',n);
