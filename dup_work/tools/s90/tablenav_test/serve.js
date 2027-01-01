const http=require('http'),fs=require('fs'),path=require('path');
const root='C:/Users/yariv/Utility Website/can-i-take-this';
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.woff2':'font/woff2'};
http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(root,u);if(u.endsWith('/'))p=path.join(p,'index.html');fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end('nf');return}r.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream','Cache-Control':'no-store'});r.end(d)})}).listen(8800,()=>console.log('up'));
