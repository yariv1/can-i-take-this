// usage: node logmany.js file.json  ; file = [[key, official|null, reliable|null, other|null],...]
const L=require('./ctryLog.js');for(const [k,o,r,x] of JSON.parse(require('fs').readFileSync(process.argv[2],'utf8')))L.log(k,o,r,x);
