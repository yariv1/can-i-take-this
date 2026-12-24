const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
function swap(oldU,newU,suffix){const n=h.split(oldU).length-1;if(!n)throw 'none '+oldU;h=h.split(oldU).join(newU);
 const re=new RegExp('(label:["\'])([^"\']*?)(["\'],\\s*url:["\']'+newU.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','g');let k=0;
 h=h.replace(re,(m,a,l,c)=>{k++;return a+l+(suffix&&!l.includes('archived')?suffix:'')+c});return [n,k];}
console.log(swap('https://lrmuitine.lt/web/guest/keleiviams/vaistai','https://muitine.lrv.lt/en/for-passengers/medicine-during-a-trip/',''));
console.log(swap('https://www.swissmedic.ch/swissmedic/en/home/news/focus/einreise-in-die-schweiz-mit-medikamenten.html','https://web.archive.org/web/2026/https://www.swissmedic.ch/swissmedic/en/home/news/focus/einreise-in-die-schweiz-mit-medikamenten.html',' (archived copy; Swissmedic has moved its site)'));
console.log(swap('https://www.mra.mu/index.php/customs1/travellers/13-customs/150-import-restrictions','https://web.archive.org/web/2026/https://www.mra.mu/index.php/customs1/travellers/13-customs/150-import-restrictions',' (archived copy; the live page has moved)'));
fs.writeFileSync('canitakethis.html',h);
