const puppeteer=require('puppeteer-core'),fs=require('fs');
const pages=JSON.parse(fs.readFileSync(process.env.PAGES_FILE||process.env.TEMP+'/pages.json','utf8'));
const LIMIT=+process.argv[2]||pages.length, OFFSET=+process.argv[3]||0, CONC=+process.argv[4]||6;
const BASE='http://localhost:8800';
const CFG={
 A:{vp:{width:1280,height:800},mobile:false,theme:'dark',script:true},
 B:{vp:{width:1280,height:800},mobile:false,theme:'dark',script:false},
 C:{vp:{width:375,height:812,isMobile:true,hasTouch:true,deviceScaleFactor:2},mobile:true,theme:'dark',script:true},
 D:{vp:{width:375,height:812,isMobile:true,hasTouch:true,deviceScaleFactor:2},mobile:true,theme:'dark',script:false},
 E:{vp:{width:1280,height:800},mobile:false,theme:'light',script:true},
 F:{vp:{width:768,height:1024},mobile:false,theme:'dark',script:true},
};
const PROBE=function(opts){return (async()=>{
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const res={fail:[],tables:0,visible:0,stuckTested:0,arrowTested:0};
 const F=(m)=>res.fail.push(m);
 const doc=()=>document.documentElement;
 res.docW=doc().scrollWidth;res.iw=innerWidth;res.docH=doc().scrollHeight;
 const solid=el=>{for(let e=el;e;e=e.parentElement){const c=getComputedStyle(e).backgroundColor;if(c&&c!=='transparent'&&!/rgba\(\s*\d+,\s*\d+,\s*\d+,\s*0\s*\)/.test(c))return c}return getComputedStyle(document.body).backgroundColor};
 const scrollerOf=t=>{for(let e=t.parentElement;e&&e!==document.body;e=e.parentElement){const o=getComputedStyle(e).overflowX;if(o==='auto'||o==='scroll')return e}return null};
 const ts=[...document.querySelectorAll('table')].filter(t=>t.tHead&&t.tHead.rows.length&&!t.closest('.tn-fh'));
 res.tables=ts.length;
 res.rects=ts.map(t=>{const r=t.getBoundingClientRect();return [Math.round(r.top+scrollY),Math.round(r.height),Math.round(r.width)]});
 if(!opts.script)return res;
 await sleep(400);
 for(let i=0;i<ts.length;i++){
  const t=ts[i],tag='t'+i+'('+t.className+')';
  if(t.getAttribute('data-tn')!=='1'){F(tag+': not attached');continue}
  const th=t.tHead,hh=th.offsetHeight;
  const sc=scrollerOf(t),w=sc||t;
  const hostEl=w;const fh=hostEl.previousElementSibling,al=fh&&fh.previousElementSibling;
  if(!fh||!fh.classList.contains('tn-fh')||!al||!al.classList.contains('tn-al')){F(tag+': fh/al missing');continue}
  if(!hh){ if(getComputedStyle(fh).display!=='none')F(tag+': fh shown for hidden header'); continue}
  res.visible++;
  const H=t.offsetHeight;
  const over=!!sc&&sc.scrollWidth>sc.clientWidth+4;
  const L=al.querySelector('.tn-ar.l'),R=al.querySelector('.tn-ar.r');
  if(sc)sc.scrollLeft=0;
  // not stuck state: table top fully visible
  window.scrollTo(0,Math.max(0,t.getBoundingClientRect().top+scrollY-120));await sleep(200);
  let r=w.getBoundingClientRect();
  if(r.top>=0&&getComputedStyle(fh).display!=='none')F(tag+': fh shown while real header visible');
  // stuck state
  if(H>hh+90){
   res.stuckTested++;
   window.scrollTo(0,t.getBoundingClientRect().top+scrollY+Math.min(40+hh,H-hh-70));await sleep(500);
   r=w.getBoundingClientRect();
   if(!(r.top<0&&r.bottom>hh+60)){ /* could not reach stuck state (page end) */ }
   else{
    if(getComputedStyle(fh).display==='none'){F(tag+': fh not shown when stuck r='+Math.round(r.top)+','+Math.round(r.bottom)+' hh='+hh+' H='+H+' sy='+Math.round(scrollY)+' hostcls='+w.className+' fhcls='+fh.className+' tn='+t.getAttribute('data-tn'));continue}
    const fr=fh.getBoundingClientRect();
    if(Math.abs(fr.top)>1)F(tag+': fh top '+fr.top);
    if(Math.abs(fr.left-(r.left+1))>1.5||Math.abs(fr.width-(r.width-2))>2)F(tag+': fh box off L'+Math.round(fr.left-r.left)+' W'+Math.round(fr.width-r.width));
    const oc=[...th.querySelectorAll('th,td')],cc=[...fh.querySelectorAll('th,td')];
    if(oc.length!==cc.length)F(tag+': cell count');
    else for(let k=0;k<oc.length;k++){if(Math.abs(oc[k].getBoundingClientRect().width-cc[k].getBoundingClientRect().width)>1){F(tag+': cell '+k+' width '+oc[k].offsetWidth+' vs '+cc[k].offsetWidth);break}}
    if(fh.textContent.replace(/\s+/g,'')!==th.textContent.replace(/\s+/g,''))F(tag+': header text differs');
    const want=solid(th.rows[0].cells[0]);if(getComputedStyle(fh).backgroundColor!==want)F(tag+': fh bg '+getComputedStyle(fh).backgroundColor+' want '+want);
    const nShown=[...document.querySelectorAll('.tn-fh')].filter(x=>getComputedStyle(x).display!=='none').length;if(nShown>1)F(tag+': '+nShown+' fh shown');
    {const cur=th.offsetHeight;if(fh.offsetHeight<cur||fh.offsetHeight>cur+2)F(tag+': fh height '+fh.offsetHeight+' vs '+cur+' ow='+[...th.querySelectorAll('th')].map(x=>x.offsetWidth+'x'+x.offsetHeight)+' cw='+[...fh.querySelectorAll('th')].map(x=>x.offsetWidth+'x'+x.offsetHeight)+' scrollY='+Math.round(scrollY)+' ofont='+getComputedStyle(th.querySelector('th')).fontFamily+'/'+getComputedStyle(th.querySelector('th')).fontSize+'/'+getComputedStyle(th.querySelector('th')).lineHeight+' cfont='+getComputedStyle(fh.querySelector('th')).fontFamily+'/'+getComputedStyle(fh.querySelector('th')).fontSize+'/'+getComputedStyle(fh.querySelector('th')).lineHeight+' ws='+getComputedStyle(fh.querySelector('th')).whiteSpace+' cpad='+getComputedStyle(fh.querySelector('th')).padding+' opad='+getComputedStyle(th.querySelector('th')).padding+' ctxt='+fh.querySelector('th').innerHTML.slice(0,40));}
    if(over){ sc.scrollLeft=sc.scrollWidth;await sleep(200);
      const tr=fh.querySelector('table').style.transform;const want2='translateX('+(-sc.scrollLeft)+'px)';
      if(tr.replace(/\.\d+/,'')!==want2.replace(/\.\d+/,''))F(tag+': clone not following scroll '+tr+' vs '+want2);
      sc.scrollLeft=0;await sleep(150);}
   }
  }
  // arrows
  if(over){
   res.arrowTested++;
   window.scrollTo(0,Math.max(0,t.getBoundingClientRect().top+scrollY-60));await sleep(250);
   sc.scrollLeft=0;await sleep(200);
   const vis=()=>al.classList.contains('show');
   if(!vis())F(tag+': arrow layer hidden though overflow');
   else{
    if(!R.classList.contains('on'))F(tag+': right arrow off at left end');
    if(L.classList.contains('on'))F(tag+': left arrow on at left end');
    const ar=al.getBoundingClientRect(),tr0=th.getBoundingClientRect();
    if(Math.abs(ar.top-tr0.top)>2.5||Math.abs(ar.height-(hh-3))>1.5)F(tag+': arrow layer box top '+Math.round(ar.top-tr0.top)+' h '+Math.round(ar.height)+' vs '+(hh-3));
    const op=getComputedStyle(R).opacity;
    if(opts.mobile){if(op!=='1')F(tag+': touch arrow opacity '+op)}
    else{ if(op!=='0')F(tag+': desktop arrow visible without hover '+op); w.dispatchEvent(new MouseEvent('mouseenter'));await sleep(60);if(getComputedStyle(R).opacity!=='1')F(tag+': hover does not show arrow');w.dispatchEvent(new MouseEvent('mouseleave'));}
    const before=sc.scrollLeft;R.click();await sleep(700);
    if(sc.scrollLeft<=before+5)F(tag+': right arrow did not scroll');
    if(!L.classList.contains('on'))F(tag+': left arrow not on after scrolling right');
    const b2=sc.scrollLeft;if(L.classList.contains('on')){L.click();await sleep(700);if(sc.scrollLeft>=b2-5)F(tag+': left arrow did not scroll')}
    sc.scrollLeft=sc.scrollWidth;await sleep(200);
    if(R.classList.contains('on'))F(tag+': right arrow on at right end');
    sc.scrollLeft=0;
   }
  }else if(sc||true){
   window.scrollTo(0,Math.max(0,t.getBoundingClientRect().top+scrollY-60));await sleep(150);
   if(al.querySelector('.tn-ar.on'))F(tag+': arrow on without overflow');
  }
 }
 window.scrollTo(0,0);
 return res;
})()};
(async()=>{
 const browsers=[];for(let i=0;i<CONC;i++)browsers.push(await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',args:['--no-sandbox']}));
 const list=pages.slice(OFFSET,OFFSET+LIMIT);const out={};let done=0;
 async function run(url,key,browser){
  const c=CFG[key];const pg=await browser.newPage();const errs=[];
  await pg.setViewport(c.vp);
  await pg.setRequestInterception(true);
  pg.on('request',rq=>{const u=rq.url();if(!u.startsWith(BASE)||(!c.script&&u.endsWith('/tablenav.js')))rq.abort();else rq.continue()});
  pg.on('pageerror',e=>errs.push('pageerror: '+e.message));
  pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|net::ERR/.test(m.text()))errs.push('console: '+m.text())});
  try{
   await pg.goto(BASE+url,{waitUntil:'load',timeout:30000});
   if(c.theme==='light'){await pg.evaluate(()=>{const b=document.querySelector('button[aria-label*=theme]');if(b&&document.documentElement.getAttribute('data-theme')!=='light')b.click()});await new Promise(r=>setTimeout(r,900))}
   else{await pg.evaluate(()=>{const b=document.querySelector('button[aria-label*=theme]');if(b&&document.documentElement.getAttribute('data-theme')==='light')b.click()});await new Promise(r=>setTimeout(r,300))}
   const res=await pg.evaluate(PROBE,{script:c.script,mobile:c.mobile});
   res.errs=errs;return res;
  }catch(e){return {fail:['RUN ERROR '+e.message],errs,tables:0}}finally{await pg.close()}
 }
 let idx=0;
 async function worker(wi){const browser=browsers[wi];while(idx<list.length){const url=list[idx++];const r={};
  for(const k of ['A','B','C','D','E','F'])r[k]=await run(url,k,browser);
  const f=[];
  for(const k of ['A','C','E','F'])for(const m of (r[k].fail||[]))f.push(k+': '+m);
  for(const k of ['A','B','C','D','E','F'])for(const m of (r[k].errs||[]))f.push(k+': '+m);
  // regressions vs baseline
  for(const [w,b] of [['A','B'],['C','D'],['E','B']]){
   const a=r[w],bb=r[b];if(!a.rects||!bb.rects)continue;
   if(a.rects.length!==bb.rects.length)f.push(w+' vs '+b+': table count differs');
   else a.rects.forEach((x,i)=>{const y=bb.rects[i];if(w!=='E'&&(Math.abs(x[0]-y[0])>2||Math.abs(x[1]-y[1])>2||Math.abs(x[2]-y[2])>2))f.push(w+' vs '+b+': table '+i+' moved/resized '+x+' vs '+y)});
   if(w!=='E'&&Math.abs(a.docH-bb.docH)>3)f.push(w+' vs '+b+': page height '+a.docH+' vs '+bb.docH);
   if(a.docW>bb.docW+1)f.push(w+' vs '+b+': page wider '+a.docW+' vs '+bb.docW);
  }
  out[url]={tables:r.A.tables,visA:r.A.visible,stuck:r.A.stuckTested,arrows:r.A.arrowTested,arrowsC:r.C.arrowTested,stuckC:r.C.stuckTested,fails:f};
  done++;if(done%25===0)console.log('done',done,'/',list.length);
 }}
 await Promise.all(Array.from({length:CONC},(_,i)=>worker(i)));
 for(const b of browsers)await b.close();
 fs.writeFileSync(process.env.TEMP+'/results_'+OFFSET+'.json',JSON.stringify(out,null,1));
 const bad=Object.entries(out).filter(([k,v])=>v.fails.length);
 console.log('PAGES',list.length,'FAILING',bad.length,'stuckTested',Object.values(out).reduce((a,v)=>a+v.stuck,0),'arrowTestedDesk',Object.values(out).reduce((a,v)=>a+v.arrows,0),'arrowTestedMobile',Object.values(out).reduce((a,v)=>a+v.arrowsC,0));
 bad.slice(0,40).forEach(([k,v])=>console.log(k,v.fails.slice(0,4)));
})();
