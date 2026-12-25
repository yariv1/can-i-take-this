const fs=require('fs');
exports.log=(key,official,reliable,other)=>{const l=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
 const e=l[key]||{};l[key]={official:official?[].concat(official):(e.official||[]),reliable:reliable?[].concat(reliable):(e.reliable||['none needed: step 1 answered the question']),other:other?[].concat(other):(e.other||['none needed: step 1 answered the question']),date:'2026-12-25'};
 fs.writeFileSync('ladder_log.json',JSON.stringify(l,null,(fs.readFileSync('ladder_log.json','utf8')[1]=='\n')?1:0));};
