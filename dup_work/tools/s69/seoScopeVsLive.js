// Counts existing pages whose meta description / title / H1 differ from what is LIVE (origin/main). Run from repo root BEFORE any push.
// The repo guard audit_seo_change_scope.js compares against local HEAD, so it says 0 after local commits: it cannot see this.
// More than 40 changed existing pages needs the user's WRITTEN approval (2026-12-25 deploy: 223 descriptions, approved "Approved, push").
const {execSync}=require('child_process');const fs=require('fs');
const files=execSync('git diff --name-only origin/main HEAD -- "*.html"',{maxBuffer:1e9}).toString().split('\n').filter(Boolean);
const g=(h,r)=>(h.match(r)||[])[1];const T=/<title>([^<]*)/,D=/<meta name="description" content="([^"]*)/,H=/<h1[^>]*>([\s\S]*?)<\/h1>/;
let c={title:0,description:0,h1:0},nw=0,sec={};
for(const p of files){let o;try{o=execSync('git show origin/main:"'+p+'"',{maxBuffer:1e9,stdio:['pipe','pipe','ignore']}).toString()}catch(e){nw++;continue}
 const n=fs.readFileSync(p,'utf8');let ch=false;
 if(g(o,T)!==g(n,T)){c.title++;ch=true}if(g(o,D)!==g(n,D)){c.description++;ch=true}if(g(o,H)!==g(n,H)){c.h1++;ch=true}
 if(ch){const s=p.split('/').slice(0,2).join('/');sec[s]=(sec[s]||0)+1}}
console.log('changed vs origin/main:',c,'new pages:',nw);console.log(Object.entries(sec).sort((a,b)=>b[1]-a[1]).slice(0,12));
