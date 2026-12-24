const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\["Tramadol","Greece"[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const C=(ing,country,level,head,l1,l2,tag,src)=>`[${J(ing)},${J(country)},${J(level)},${J(head)},[${J(l1)},${J(l2)}],${J(tag)},${J(src)},false]`;
const uk=(slug,name,page)=>({label:'Unofficial: UK government (FCDO) \u2014 travel advice for '+name+', '+page.replace(/-/g,' '),url:'https://www.gov.uk/foreign-travel-advice/'+slug+'/'+page,unofficial:true});
const nc='The UK advice does not name CBD, so ask the country\u2019s customs before packing any cannabis-derived product.';
const D=(c,slug,head,l1,page)=>C('Cannabidiol',c,'permit',head,l1,nc,'Depends',uk(slug,c,page||'safety-and-security'));
const add=[
D('Cambodia','cambodia','Cannabis carries up to 30 years in prison.','UK government travel advice: carrying cannabis is a serious crime in Cambodia, with up to 30 years in prison, and it is illegal to take it out of the country too.','warnings-and-insurance'),
D('Malaysia','malaysia','Cannabis import is illegal, including in transit.','UK government travel advice: it is illegal to possess, import or export cannabis and other controlled drugs in Malaysia, including while transiting.','warnings-and-insurance'),
D('Maldives','maldives','Do not carry cannabis, even if legal where you live.','UK government travel advice: Maldives treats even small amounts of cannabis as an arrest risk, and advises against carrying any controlled substance even if it is legal in your departure country.'),
D('Lithuania','lithuania','Cannabis is banned even in very small amounts.','UK government travel advice: illegal drugs, including cannabis, are strictly prohibited in Lithuania, even in very small quantities.'),
D('Mauritius','mauritius','Cannabis carries severe penalties.','UK government travel advice: illegal drugs, including cannabis, carry severe penalties in Mauritius.'),
D('Sri Lanka','sri-lanka','Cannabis carries severe penalties.','UK government travel advice: illegal drugs, including cannabis, carry severe penalties in Sri Lanka.'),
D('Georgia','georgia','Cannabis carries severe penalties.','UK government travel advice: illegal drugs, including cannabis, carry severe penalties in Georgia.'),
D('Greece','greece','Cannabis carries severe penalties.','UK government travel advice: illegal drugs, including cannabis, carry severe penalties in Greece.'),
D('Nigeria','nigeria','Cannabis carries severe penalties.','UK government travel advice: possession or use of illegal drugs, including cannabis, carries severe penalties in Nigeria.'),
D('Turkey','turkey','Cannabis carries severe penalties.','UK government travel advice: illegal drugs, including cannabis, carry severe penalties in T\u00fcrkiye, and controlled drugs are on its list of restricted imports.'),
D('Morocco','morocco','Cannabis offences carry severe penalties.','UK government travel advice: possessing, using or trafficking illegal drugs, including cannabis, carries severe penalties in Morocco.'),
D('Serbia','serbia','Cannabis carries strict penalties.','UK government travel advice: Serbia has strict penalties for possessing and trafficking drugs, including cannabis.'),
D('Malta','malta','Home cannabis use is legal for residents only.','UK government travel advice: illegal drugs, including cannabis, carry severe penalties for tourists in Malta. Limited home use is legal for Maltese residents only.'),
C('Pseudoephedrine','Portugal','permit','Keep medicine in its original container with the prescription label.','UK government travel advice: keep any medication you bring in the original container with the prescription label. Portugal has strict dispensing rules for some medicines.','The UK advice does not name pseudoephedrine or give an import limit.','Depends',uk('portugal','Portugal','health')),
C('Tramadol','Portugal','permit','Keep medicine in its original container with the prescription label.','UK government travel advice: keep any medication you bring in the original container with the prescription label. Portugal has strict dispensing rules for some medicines.','The UK advice does not name tramadol or give an import limit.','Depends',uk('portugal','Portugal','health'))
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{const e=log[k];if(!e)throw k;e[f]=e[f]||[];e[f].push(t)};
const r='read 2026-12-24: UK FCDO travel advice (gov.uk API); cannabis/medicine line; CBD or drug not named';
for(const c of ['cambodia','malaysia','maldives','lithuania','mauritius','sri-lanka','georgia','greece','nigeria','turkey','morocco','serbia','malta']) A('medication/cbd-oil/'+c,'unofficial',r);
A('medication/sudafed/portugal','unofficial',r);A('medication/tramadol/portugal','unofficial',r);
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
