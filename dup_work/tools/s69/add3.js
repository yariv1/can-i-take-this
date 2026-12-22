const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const re=/(\['Cannabidiol','Germany'[\s\S]*?,false\])\];/;if(!re.test(h))throw 'nokey';
const A={label:'INCB alert on tramadol (June 2018)',url:'https://www.incb.org/documents/News/Alerts/Alert7_on_Control_of_Psychotropic_Substances_June_2018.pdf'};
const J=x=>JSON.stringify(x);
const mk=(c,since,extra)=>`['Tramadol',${J(c)},'rx',${J('Controlled: '+c+' has put tramadol under national control.')},[${J('The UN narcotics board says tramadol is under national control in '+c+since+'.')},${J(extra)}],'Prescription needed',{label:${J(A.label)},url:${J(A.url)}},false]`;
const add=[
mk('Bahrain',' since 2000','Carry it in its original pack with your prescription. Bahrain\u2019s own filing with the board allows up to 7 days\u2019 supply for controlled medicines.'),
mk('Sweden',' since 2008','Carry it in its original pack with your prescription or pharmacy label, and check the Swedish Medical Products Agency rules on narcotic medicines before you fly.'),
mk('Ukraine',' since 2008','Carry it in its original pack with your prescription and declare it at customs.'),
mk('Saudi Arabia','','Apply for clearance before you arrive (cds.sfda.gov.sa), carry a medical report under six months old and declare the medicine.'),
`['Cannabidiol','Switzerland','rx','Legal if the THC content is under 1%.',['Switzerland\\u2019s Federal Office of Public Health says cannabis products with a THC content under 1% are not under the Narcotics Act, and that CBD itself is not either, because it has no comparable psychoactive effect.','Cannabis with more than 1% THC is a banned narcotic, so carry CBD in its labelled original pack.'],'Limit applies',{label:'Swiss Federal Office of Public Health \\u2014 cannabis, low-THC cannabis and CBD',url:'https://www.bag.admin.ch/de/sucht-und-gesundheit-cannabis'},false]`
].join(',\n');
h=h.replace(re,'$1,\n'+add+'];');fs.writeFileSync('canitakethis.html',h);
