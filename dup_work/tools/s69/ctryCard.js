const B=Object.assign({},require('../../../.tmp_ctry.json'),require('../../../.tmp_ctry2.json'));
for(const k of process.argv.slice(2)){const t=B[k].text;const i=t.search(/Helpful sources|Unofficial sources|Official sources/);console.log('##',k);console.log(t.slice(i+0,i+1700).replace(/\s+/g,' '));}
