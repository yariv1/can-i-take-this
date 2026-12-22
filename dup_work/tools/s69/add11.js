const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const K=require('../../../source_kind.js');
h=h.replace(/\/\*SRCUN\*\/[\s\S]*?\/\*ENDSRCUN\*\//,'/*SRCUN*/'+K.clientFn()+'/*ENDSRCUN*/');
const re=/(\['Cannabidiol','United States'[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const J=JSON.stringify;
const add=`['Pseudoephedrine','Germany','ok',${J('Allowed in pharmacies, in small packs.')},[${J('Germany makes pseudoephedrine prescription-only unless the pack holds no more than 720 mg of it. Smaller packs are pharmacy-only without a prescription.')},${J('Carry a normal personal pack in its original box.')}],'Limit applies',{label:'Gesetze im Internet \u2014 AMVV Anlage 1 (prescription-only substances)',url:'https://www.gesetze-im-internet.de/amvv/anlage_1.html'},false],
['Pseudoephedrine','Poland','ok',${J('Allowed, sold only in pharmacies with a cap per sale.')},[${J('Since 2017 a Polish pharmacy may hand out at most 720 mg of pseudoephedrine in one sale. These medicines are sold only in pharmacies and cannot be sent by mail order.')},${J('A normal personal pack for your trip is within what the law allows.')}],'Limit applies',{label:'Naczelna Izba Aptekarska \u2014 pseudoephedrine, codeine, dextromethorphan in pharmacies from 2017',url:'https://www.nia.gov.pl/2016/12/30/pseudoefedryna-kodeina-dextrometorfan-w-praktyce-aptecznej-po-1-stycznia-2017-roku/',unofficial:true},false]`;
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
log['medication/sudafed/germany'].official.push('read 2026-12-22: AMVV Anlage 1 on gesetze-im-internet.de: pseudoephedrine prescription-only except up to 720 mg per pack');
log['medication/sudafed/poland'].reliable.push('read 2026-12-22: Naczelna Izba Aptekarska (nia.gov.pl) 30 Dec 2016: 720 mg pseudoephedrine per sale, pharmacies only');
log['medication/sudafed/poland'].official.push('tried 2026-12-22: archiwum.mz.gov.pl ministry page loaded without the limits text, not usable');
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
