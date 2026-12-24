const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Cannabidiol","Malaysia"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const uk=(slug,name,page)=>({label:'Unofficial: UK government (FCDO) \u2014 travel advice for '+name+', '+page.replace(/-/g,' '),url:'https://www.gov.uk/foreign-travel-advice/'+slug+'/'+page,unofficial:true});
const nc='The UK advice does not name CBD, so ask the country\u2019s customs before packing any cannabis-derived product.';
const D=(c,slug,head,l1,page,l2)=>C('Cannabidiol',c,'permit',head,l1,l2||nc,'Depends',uk(slug,c,page||'safety-and-security'));
const il={label:'Israel Ministry of Health \u2014 International travel with controlled substances, guidelines for travelers',url:'https://www.gov.il/en/pages/carrying-medication'};
const add=[
C('Tramadol','Israel','permit','Narcotic medicines: up to 31 days, in the original package, with a prescription copy and a permit.','Israel\u2019s Ministry of Health lets travellers bring up to 90 days of ordinary medicine. Medicines under the Controlled Substances Ordinance (narcotics and psychotropics) are limited to 31 days.','For those you need a photocopy of a valid prescription, the original package and a \u201Cpermit to carry a controlled substance\u201D from your home health authority. The guide does not name tramadol.','Limit applies',il),
D('Israel','israel','Anyone caught with drugs can expect prison.','UK government travel advice: if you are caught with drugs in Israel, you can expect a prison sentence.','safety-and-security','Israel\u2019s Ministry of Health medicine-import guide says it does not cover cannabis products, so ask Israeli authorities before packing any cannabis-derived product.'),
D('Dominican Republic','dominican-republic','All drug offences carry severe penalties.','UK government travel advice: there are severe penalties for all drug offences in the Dominican Republic, and even small quantities of any drug can lead to a fine and prison.'),
D('Ethiopia','ethiopia','Drug possession can mean 5 to 10 years in prison.','UK government travel advice: drug offences are treated seriously in Ethiopia, and possession can lead to 5 to 10 years in prison and large fines.'),
D('Jamaica','jamaica','Marijuana is illegal to smoke; all drug offences carry penalties.','UK government travel advice: it is illegal to smoke marijuana (ganja) in Jamaica, and there are penalties for all drug offences, including attempting to export narcotics.'),
D('Jordan','jordan','It is illegal to possess, use or traffic drugs.','UK government travel advice: it is illegal to possess, use or traffic drugs in Jordan.'),
D('Kenya','kenya','Drug use means a heavy fine and prison.','UK government travel advice: using illegal drugs in Kenya brings a heavy fine and prison sentence, and trafficking can bring life imprisonment.'),
D('Kuwait','kuwait','Drug possession can mean 5 to 10 years in prison.','UK government travel advice: Kuwait has zero tolerance for drug offences, and possession or use, even of small amounts, can lead to 5 to 10 years in prison and heavy fines.'),
D('Netherlands','netherlands','Cannabis is tolerated only in licensed cafés.','UK government travel advice: buying or possessing prohibited drugs outside designated areas, including when transiting airports, is illegal and can mean prison. Cannabis may be bought only in specific cafés in limited amounts.'),
D('Oman','oman','Soft and hard drugs are treated alike; even traces are punished.','UK government travel advice: Oman has severe penalties for importing, trafficking and possessing drugs, even residual amounts, with no distinction between soft and hard drugs.'),
D('Saudi Arabia','saudi-arabia','Zero tolerance for drugs; severe penalties.','UK government travel advice: there is zero tolerance for drug offences in Saudi Arabia, and smuggling can bring the death sentence.'),
D('Seychelles','seychelles','Strict drug laws, including at the transit airport.','UK government travel advice: Seychelles applies strict drug laws to possession of any drug, including in airport transit, and airport scanners are set up to detect cannabis.')
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');
const K=require('../../../source_kind.js');h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
const r='read 2026-12-24: UK FCDO travel advice (gov.uk API) drug/cannabis line; CBD not named';
for(const c of ['israel','dominican-republic','ethiopia','jamaica','jordan','kenya','kuwait','netherlands','oman','saudi-arabia','seychelles']) A('medication/cbd-oil/'+c,'unofficial',r);
A('medication/tramadol/israel','official','read 2026-12-24: gov.il carrying-medication guide (browser pane): 90 days ordinary, 31 days controlled, prescription copy + original package + permit; tramadol not named; cannabis excluded');
A('medication/cbd-oil/israel','official','read 2026-12-24: same gov.il guide says it does not cover cannabis products');
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
