const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const blk=`/*DEPENDS_V1 read 2026-12-22: national controlled-drug listings*/
(function(){var G='https://www.incb.org/documents/Travellers/files/GEO_ENG_2024.pdf';
var E={label:'UN Commission on Narcotic Drugs, 2017: Egypt on tramadol',url:'https://www.unodc.org/documents/commissions/CND/CND_Sessions/CND_60/CRPs/ECN72017_CRP4_V1701497.pdf'};
var U={label:'US Code of Federal Regulations, 21 CFR 1308.14 (Schedule IV)',url:'https://www.ecfr.gov/current/title-21/chapter-II/part-1308/section-1308.14'};
var L=[['Tramadol','United States','permit','Controlled: Schedule IV in the United States.',['Tramadol is a Schedule IV controlled substance under United States federal law (21 CFR 1308.14).','Carry it in the original pharmacy bottle with your prescription.'],'Prescription needed',U,false],
['Tramadol','Egypt','permit','Strictly controlled: Egypt lists tramadol as a Schedule I drug.',['Egypt told the United Nations (2017) that tramadol is in Schedule I of its drug law, under ministerial decree 125/2012.','Do not bring it without written permission from Egypt\\u2019s Ministry of Health; ask your doctor about an alternative.'],'Approval needed',E,false],
['Tramadol','Georgia','rx','Allowed with a prescription: up to 31 days.',['Georgia told the UN narcotics board (2024) that tramadol is on its list of narcotic drugs: carry a valid medical prescription, up to 31 days.','Contact: the Regulation Agency for Medical and Pharmaceutical Activities.'],'Prescription needed|Limit applies',{label:'Georgia \\u2014 rules for travellers filed with the INCB (2024)',url:G},false],
['Pseudoephedrine','Georgia','rx','Allowed with a prescription: up to 31 days.',['Georgia told the UN narcotics board (2024) that pseudoephedrine, and medicines containing it, are on its list of psychotropic substances: carry a valid medical prescription, up to 31 days.','Contact: the Regulation Agency for Medical and Pharmaceutical Activities.'],'Prescription needed|Limit applies',{label:'Georgia \\u2014 rules for travellers filed with the INCB (2024)',url:G},false]];
L.forEach(function(x){var r=MED_RULES[x[0]]||(MED_RULES[x[0]]={def:'unknown'});r[x[1]]=x[2];
(MED_VER[x[1]]||(MED_VER[x[1]]={}))[x[0]]={status:'warn',tag:x[5],head:x[3],lines:x[4],src:x[6]};});})();
`;
const k='function medFiled(ing,country){';
if(!h.includes(k)||h.includes('DEPENDS_V1'))throw 'x';
h=h.replace(k,blk+k);fs.writeFileSync('canitakethis.html',h);
