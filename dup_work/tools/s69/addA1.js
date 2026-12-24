const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
const i=h.indexOf('var MED_AUTH={');const j=h.indexOf('\n};',i);
const A=eval('('+h.slice(i+13,j+3).replace(/;\s*$/,'')+')');
const J=JSON.stringify;let n=0;
for(const c of ['Dominican Republic','Ethiopia','Jamaica','Jordan','Kenya','Kuwait','Netherlands','Oman','Saudi Arabia','Seychelles','Israel']){
 const re=new RegExp('(\\["Cannabidiol",'+J(c)+',"permit",[\\s\\S]*?,"Depends",)(\\{[^{}]*"unofficial":true\\})(,false\\])');
 const m=h.match(re);if(!m)throw 'nomatch '+c;
 const off=(A[c]||[]).map(l=>({label:l.label,url:l.url}));
 h=h.replace(re,(a,p,u,s)=>p+'['+off.map(J).join(',')+','+u+']'+s);n++;}
fs.writeFileSync('canitakethis.html',h);console.log('changed',n);
