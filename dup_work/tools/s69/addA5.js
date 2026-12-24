const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');const J=JSON.stringify;
// Cyprus sudafed card: add INCB 2025 line + link
const key='["Pseudoephedrine","Cyprus",';const s=h.lastIndexOf(key);if(s<0)throw 'nokey';
const e=h.indexOf(',false]',s)+7;const arr=eval('('+h.slice(s,e).replace(/,false\]$/,']')+')');
arr[4].push('Cyprus also told the UN narcotics board (February 2025) that medicines under international control need a valid prescription, a doctor\u2019s certificate endorsed by the health authorities of your home country and a permit from the Pharmaceutical Services, for up to 30 days for narcotics and psychotropics.');
arr[6]=[].concat(arr[6],{label:'INCB \u2014 Cyprus: regulations for travellers carrying medicines with controlled substances (submitted by the government, 2025)',url:'https://www.incb.org/documents/Travellers/files/CYP_2025_ENG.pdf'});
h=h.slice(0,s)+J(arr).replace(/\]$/,',false]')+h.slice(e);
// Bali link -> archived copy
const u='https://bcngurahrai.beacukai.go.id/?p=1316';const c=h.split(u).length-1;if(c<1)throw 'bali';
h=h.split(u).join('https://web.archive.org/web/2026/'+u);
h=h.split('Indonesian Customs (Bali Ngurah Rai) \u2014 what to do first before going to Indonesia').join('Indonesian Customs (Bali Ngurah Rai) \u2014 what to do first before going to Indonesia (archived copy; the customs site is offline)');
fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const A=(k,f,t)=>{log[k][f].push(t)};
A('medication/sudafed/cyprus','official','2026-12-24 re-check: moh.gov.cy page redirects to gov.cy home in the pane and refuses curl, not archived on Wayback; WebSearch shows the page text (Inspection Department issues visitor permits for small quantities); read INCB Cyprus filing 21.02.2025 (permit from Pharmaceutical Services, 30 days narcotics and psychotropics) and added it to the card');
for(const i of ['sudafed','tramadol'])A('medication/'+i+'/indonesia','official','2026-12-24 re-check: bcngurahrai.beacukai.go.id no longer resolves; page read as Wayback copy, linked as archived copy; BPOM leaflet pom.go.id 200');
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));console.log(c);
