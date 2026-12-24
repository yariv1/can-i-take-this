const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
function rep(a,b){const n=h.split(a).length-1;if(n!==1)throw new Error('count '+n+' for '+a.slice(0,60));h=h.replace(a,b);}
const jq=s=>JSON.stringify(s).slice(1,-1);
rep(jq('The article does not name pseudoephedrine. Commercial quantities need Health Ministry authorisation.'),jq('The article does not name pseudoephedrine. Commercial quantities need Health Ministry authorisation. If it counts as controlled, Morocco\u2019s UN filing also asks for a doctor\u2019s certificate endorsed at home and a certificate from the Moroccan health authorities.'));
rep(jq('The article does not name tramadol. Commercial quantities need Health Ministry authorisation.'),jq('The article does not name tramadol. Commercial quantities need Health Ministry authorisation. If it counts as controlled, Morocco\u2019s UN filing also asks for a doctor\u2019s certificate endorsed at home and a certificate from the Moroccan health authorities.'));
rep(jq('The article does not name pseudoephedrine or give a quantity limit.'),jq('The article does not name pseudoephedrine or give a quantity limit. For medicines under international control, the Ministry of Health (JVD) allows one month of treatment with the prescription and a recent clinical summary in Spanish.'));
rep(jq('The article does not name tramadol or give a quantity limit.'),jq('The article does not name tramadol or give a quantity limit. For medicines under international control, the Ministry of Health (JVD) allows one month of treatment with the prescription and a recent clinical summary in Spanish; some narcotics may not be carried at all.'));
const ke='If it counts as controlled, Kenya\u2019s 2024 UN filing allows 30 days of supply with a valid prescription, and the original is shown at Customs.';
const se='If it counts as controlled, Seychelles\u2019 UN filing allows 30 days for narcotics and 90 days for psychotropics, with a prescription and certificates.';
for(const n of ['pseudoephedrine','tramadol']){
 rep(jq('The Canadian advice does not name '+n+' or give an import limit.')+'","Depends"',jq('The Canadian advice does not name '+n+' or give an import limit.')+'","Depends"') ;
}
fs.writeFileSync('canitakethis.html',h);
