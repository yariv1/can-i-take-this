const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const i0=h.indexOf('var MED_AUTH={');const j0=h.indexOf('\n};',i0);
const A=eval('('+h.slice(i0+13,j0+3).replace(/;\s*$/,'')+')');
const J=JSON.stringify;
const mark='/*MED_GEN_B1*/';if(h.includes(mark))throw 'already';
let add=mark;
for(const c of ['Cambodia','Nepal','Nigeria']){
 const src=(A[c]||[]).map(l=>({label:l.label,url:l.url,nr:true}));if(!src.length)throw 'nosrc '+c;
 add+="(function(){var g=(typeof MED_GEN!=='undefined')?MED_GEN:null;if(!g)return;g["+J(c)+"]=g["+J(c)+"]||{};g["+J(c)+"].Diphenhydramine="+J({head:'Usually fine, but we found no local rule for it.',lines:['The linked pages do not state a rule for diphenhydramine in '+c+'.','Most countries allow a personal supply in its original packaging. Confirm with the authority there before you travel.'],src})+";})();";
}
const k=h.indexOf('/*MED_GEN_V1');const e=h.indexOf('};',k);const e2=h.indexOf('\n',e);
h=h.slice(0,e2+1)+add+'\n'+h.slice(e2+1);
fs.writeFileSync('canitakethis.html',h);
const j=JSON.parse(fs.readFileSync('med_unique.json','utf8'));
j.benadryl.cambodia='Cambodia\u2019s Law on Control of Drugs (1996) controls the import of the substances in its Tables II and III and bans using controlled drugs without a prescription. Diphenhydramine is not named, so Benadryl is not stated to be covered, and the law sets no traveller allowance. Carry it in its original packaging with a modest personal supply, and ask a Cambodian embassy if unsure.';
j.benadryl.nepal='Nepal\u2019s Department of Drug Administration licenses the import of narcotics and psychotropic drugs, and no traveller allowance is published. Diphenhydramine is not named in what we read, so Benadryl is not stated to be covered. Carry it in its original packaging with a modest supply; the Department (dda.gov.np) or a Nepali embassy can confirm the current rule.';
j.benadryl.nigeria='NAFDAC\u2019s narcotics guidelines cover permits to clear narcotic drugs, psychotropic substances and precursors, and are written for importers. Diphenhydramine is not named, so Benadryl is not stated to be covered. Keep the original packaging and a modest supply, and ask NAFDAC (nafdac.gov.ng) or a Nigerian embassy for the current rule before you fly.';
fs.writeFileSync('med_unique.json',JSON.stringify(j,null,1));console.log('ok');
