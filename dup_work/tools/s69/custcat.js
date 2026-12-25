// usage: require; C=load(); C.Country.cat.unshift({label,url}); save(C)
const fs=require('fs');const F='canitakethis.html';
exports.load=()=>{const h=fs.readFileSync(F,'utf8');const m=h.match(/var CUSTOMS_CAT=(\{[\s\S]*?\});\s*\n/);return {h,raw:m[1],C:JSON.parse(m[1])}};
exports.save=(o)=>{fs.writeFileSync(F,o.h.replace(o.raw,JSON.stringify(o.C)))};
