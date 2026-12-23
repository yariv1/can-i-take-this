const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\['Tramadol','Spain'[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const add=`['Pseudoephedrine','Slovakia','ok',${J('Some products are sold without prescription, one treatment cycle at a time.')},[${J('Slovakia\u2019s medicines institute ŠÚKL lists pseudoephedrine products sold without prescription, such as Daleron Cold, Modafen, Nurofen Stopgrip and Paralen Grip. A pharmacy may hand out at most the packs needed for one treatment cycle.')},${J('Aerinaze, Clarinase Repetabs and Trifed are on the prescription-only list. Sudafed is on neither list, so carry your own pack in its original box.')}],'Limit applies',{label:'ŠÚKL \u2014 registered medicines containing pseudoephedrine, without prescription (updated 19 Aug 2026)',url:'https://www.sukl.sk/pre-odbornikov-a-firmy/drogove-prekurzory/registrovane-lieky-s-obsahom-drogoveho-prekurzora/lieky-s-vydajom-bez-lekarskeho-predpisu'},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
log['medication/sudafed/slovakia'].official.push('read 2026-12-22: sukl.sk lists of pseudoephedrine medicines without prescription (Daleron Cold, Modafen, Nurofen Stopgrip, Paralen Grip; one treatment cycle) and prescription-only (Aerinaze, Clarinase Repetabs, Trifed)');
const T={'medication/sudafed/estonia':'tried 2026-12-22: ravimiamet.ee cold-treatment page lists oral pseudoephedrine among self-chosen medicines with a pharmacist; no explicit legal class, no card',
'medication/sudafed/sweden':'tried 2026-12-22: fass.se (Lif) in browser pane: only Aerinaze registered, not supplied, three deregistered; no traveller rule',
'medication/sudafed/norway':'tried 2026-12-22: legemiddelsok.no 403 in curl and browser pane'};
for(const k in T){if(log[k]&&!log[k].other.includes(T[k]))log[k].other.push(T[k]);}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
