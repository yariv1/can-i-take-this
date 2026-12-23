const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\['Tramadol',"Maldives"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const nl={label:'CBG Geneesmiddeleninformatiebank \u2014 Tramadol HCl capsule 50 mg (availability: prescription only)',url:'https://www.geneesmiddeleninformatiebank.nl/nl/rvg27163'};
const sk={label:'\u0160\u00daKL \u2014 medicine detail, Tramadol Viatris 100 mg (dispensing: on prescription)',url:'https://www.sukl.sk/tramadol-viatris-100-mg-5523c'};
const add=`['Tramadol',"Netherlands",'rx',${J('Prescription only in the Netherlands.')},[${J('The Dutch medicines register (CBG) lists tramadol medicines, for example Tramadol HCl capsules 50 mg, as available on prescription only (\u201cuitsluitend recept\u201d).')},${J('Carry the prescription and the original pack. The register does not give a rule for visitors bringing their own supply.')}],'Prescription needed',${J(nl)},false],
['Tramadol',"Slovakia",'rx',${J('Prescription only in Slovakia.')},[${J('Slovakia\u2019s medicines institute \u0160\u00daKL lists tramadol medicines, for example Tramadol Viatris, Tramadol Vitabalans and Tramal drops, as dispensed on prescription only (\u201cviazan\u00fd na lek\u00e1rsky predpis\u201d).')},${J('Carry the prescription and the original pack. The register does not give a rule for visitors bringing their own supply.')}],'Prescription needed',${J(sk)},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const O=(k,t)=>{const e=log[k];e.official=e.official||[];e.official.push(t)};
O('medication/tramadol/netherlands','read 2026-12-23: geneesmiddeleninformatiebank.nl RVG 27163: tramadol capsule uitsluitend recept');
O('medication/tramadol/slovakia','read 2026-12-23: sukl.sk Tramadol Viatris 100 mg detail: viazany na lekarsky predpis');
const T={'medication/tramadol/hungary':'tried 2026-12-23 step 1: ogyei.gov.hu database via search shows V (prescription) for tramadol products; page unreachable in curl, not cited',
'medication/tramadol/portugal':'tried 2026-12-23 step 1: infarmed.pt generics list and dispensing rules; tramadol class not stated in pages read',
'medication/tramadol/luxembourg':'tried 2026-12-23 step 1: sante.public.lu travel page read: for residents travelling abroad, tramadol not listed',
'medication/tramadol/turkey':'tried 2026-12-23 step 1+2: titck.gov.tr; kadimhukuk.com.tr law-firm article and ilacrehberi list green prescription for Tramturk, not read in full',
'medication/tramadol/greece':'tried 2026-12-23 step 1+2: mediately.co lists Tramal under Table D of Law 3459/06 (commercial database, not read)'};
for(const k in T){const e=log[k];if(e&&!e.other.includes(T[k]))e.other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
