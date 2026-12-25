// usage: require('./ctryEdit.js').set(family,slug,obj)  (compact JSON, never indent)
const fs=require('fs');const f='country_unique.json';
exports.set=(fam,slug,obj)=>{const u=JSON.parse(fs.readFileSync(f,'utf8'));u[fam][slug]=obj;fs.writeFileSync(f,JSON.stringify(u));};
exports.get=(fam,slug)=>JSON.parse(fs.readFileSync(f,'utf8'))[fam][slug];
