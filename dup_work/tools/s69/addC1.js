const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
function appC(country,line){
 const key=/^[A-Za-z]+$/.test(country)?country:"'"+country+"'";
 const i=h.indexOf('\n'+key+':{c:[');if(i<0)throw 'nonote '+country;
 const j=h.indexOf('],o:',i);if(j<0)throw 'noo '+country;
 const q=h[i+key.length+5]; // quote char after [
 h=h.slice(0,j)+','+JSON.stringify(line)+h.slice(j);
}
function appAuth(country,label,url,after){
 const key=/^[A-Za-z]+$/.test(country)?country:"'"+country+"'";
 const i=h.indexOf('\n'+key+":[{label:'"+after);if(i<0)throw 'noauth '+country;
 const e=h.indexOf('}],',i);h=h.slice(0,e+1)+',{label:'+JSON.stringify(label)+',url:'+JSON.stringify(url)+'}'+h.slice(e+1);
}
const L=(n)=>'INCB \u2014 '+n+': regulations for travellers carrying medicines with controlled substances (submitted by the government)';
appC('Sweden','Sweden\u2019s filing to the UN narcotics board (INCB, 6 December 2024): you must show the medicine is for medical use and your own use, for example with a prescription or pharmacy label in your name. For narcotic drugs the limit is 5 days\u2019 supply, and narcotics in Schedule I of the Medical Products Agency\u2019s lists need a special permit. For psychotropic substances it is 5, 21 or 90 days\u2019 supply depending on the national schedule. Residents of other Schengen countries may bring up to 30 days\u2019 supply, and a Schengen certificate is needed for medicines with substances in appendix 2 of the Ordinance.');
appAuth('Sweden',L('Sweden'),'https://www.incb.org/documents/Travellers/files/SWE_ENG_2024.pdf','Swedish Customs');
appC('South Korea','South Korea\u2019s filing to the UN narcotics board (INCB, 10 January 2025): narcotic drugs and psychotropic substances up to 90 days\u2019 worth, within the quantity and duration written in the prescription. The Ministry of Food and Drug Safety (MFDS) is the contact.');
appAuth('South Korea',L('South Korea'),'https://www.incb.org/documents/Travellers/files/ROK_ENG_2025.pdf','South Korea MFDS');
appC('Sri Lanka','Sri Lanka\u2019s filing to the UN narcotics board (INCB, 23 July 2014): a valid medical prescription is required, and a licence to import drugs for personal use is issued by the competent authority on an individual patient basis. The maximum quantity is the one in the prescription of a consultant medical practitioner. LSD, DET, DMT and DOM are listed as prohibited. Contact: National Dangerous Drugs Control Board.');
appAuth('Sri Lanka',L('Sri Lanka'),'https://www.incb.org/documents/Travellers/files/SRL_ENG_2014.pdf','Sri Lanka NMRA');
appC('United States','The United States\u2019 filing to the UN narcotics board (INCB, 17 June 2014): the medicine must be in its original container as dispensed. The Drug Enforcement Administration is the contact.');
appAuth('United States',L('United States'),'https://www.incb.org/documents/Travellers/files/USA_ENG_2014.pdf','US FDA');
fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
for(const [c,f] of [['sweden','SWE 2024'],['south-korea','ROK 2025'],['sri-lanka','SRL 2014'],['united-states','USA 2014']])for(const d of ['adderall','codeine','ritalin']){const e=log['medication/'+d+'/'+c];if(e){e.official=e.official||[];e.official.push('read 2026-12-24: INCB traveller table '+f+' (government filing), added to the page');}}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
