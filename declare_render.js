/* "What to declare" tab: row builders + HTML renderers (session 85 build, approved mockups MOCKUP_declare_table_argentina.html / MOCKUP_declare_airline_lufthansa.html).
   Every row is the existing page's own wording (verdict head / first lines). Nothing here is new research.
   When the page does not say WHEN, the row says "Check with <country> customs" (user rule). The word "border" is never written (ambiguous): replaced by "on arrival". */
'use strict';
const fs=require('fs');

function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function noBorder(s){return String(s).replace(/\bat the border\b/gi,'on arrival').replace(/\b(the )?border (checks?|controls?|crossings?|inspections?|posts?)\b/gi,function(m,t,w){return 'checks on arrival';}).replace(/\bthe border\b/gi,'arrival');}
function cut(s,n){s=String(s||'').replace(/\s+/g,' ').trim();if(s.length<=n)return s;var c=s.slice(0,n),d=Math.max(c.lastIndexOf('. '),c.lastIndexOf('; '));if(d>n*0.5)return c.slice(0,d+1);var sp=c.lastIndexOf(' ');return c.slice(0,sp>0?sp:n).replace(/[,;:\-]+$/,'')+'...';}
function sent(s){s=String(s||'').trim();return /[.!?]$/.test(s)?s:s+'.';}
function rule(head,lines,n){var s=sent(String(head||'').trim());lines=(lines||[]).filter(Boolean);if(lines[0])s+=' '+lines[0];if(lines[1])s+=' '+lines[1];return noBorder(cut(s,n||380));}
const ARR=/arriv|enter|entry|upon|on entering|at customs|customs declaration/i;

const ICON={cash:'\u{1F4B6}',alcohol:'\u{1F943}',tobacco:'\u{1F6AC}',food:'\u{1F969}',plants:'\u{1F331}',med:'\u{1F48A}',vape:'\u{1F4A8}',pets:'\u{1F415}',liquids:'\u{1F4A7}',power:'\u{1F50B}',airvape:'\u{1F4A8}',alcoholair:'\u{1F943}',perfume:'\u{1F9F4}'};

/* country rows: [icon,item,rule,chipClass,chipText,when,url] */
function countryRows(E,c){
  const w=E.w,cn=c.name,sl=E.slug(cn),rows=[];
  function ver(cat){Object.assign(w.S,{mode:'country',cat:cat,country:cn,detail:null});let v=w.verdict();const cv=cat==='vape'?E.CVAPE.build(c):cat==='plants'?E.CPLANT.build(c):null;if(cv&&cv.card)v=Object.assign({},v,cv.card);return v;}
  const EUS=E.EUM&&E.EUM.isEU(cn);
  function R(cat,v){return (EUS&&E.EUM.CATS.indexOf(cat)>=0)?noBorder(cut(sent(v.head),160)):rule(v.head,v.lines);}
  function when(txt){return ARR.test(txt)?'On arrival in '+cn:'Check with '+cn+' customs';}
  function txtOf(v){return String(v.head||'')+' '+(v.lines||[]).filter(Boolean).join(' ');}
  // cash
  let v=ver('cash');
  rows.push([ICON.cash,'Cash',R('cash',Object.assign({},v,{head:String(v.head||'').replace(/^Allowed - but /i,'').replace(/^./,function(m){return m.toUpperCase();})})),/declar|report/i.test(v.head||'')?'dx-declare':'dx-info',/declar|report/i.test(v.head||'')?'Declare':'Check',when(txtOf(v)),'/country/'+sl+'/cash/']);
  // alcohol / tobacco
  ['alcohol','tobacco'].forEach(function(cat){v=ver(cat);const stop=v.status==='stop',dec=/declar/i.test(v.head||'');
    rows.push([ICON[cat],cat==='alcohol'?'Alcohol':'Tobacco',R(cat,v),stop?'dx-stop':(dec?'dx-declare':'dx-info'),stop?'Not allowed':(dec?'Declare':'Allowance applies'),stop?'Check with '+cn+' customs':when(txtOf(v)),'/country/'+sl+'/'+cat+'/']);});
  // food
  const FD=E.FOODD.DETAIL[cn],fa=FD?FD.answer:('In '+cn+', sealed packaged food is usually fine, while meat, dairy and fresh produce are often restricted or banned. Always declare food on arrival.');
  rows.push([ICON.food,'Food',noBorder(cut(fa,380)),'dx-declare','When unsure, declare',/arriv|enter|entry|border|surrender/i.test(fa)?'On arrival in '+cn:'Check with '+cn+' customs','/food/'+sl+'/']);
  // plants
  v=ver('plants');
  const pl=v.status==='stop'?['dx-stop','Do not bring']:(/declar/i.test(v.head||'')?['dx-declare','Declare']:(/permit|certificate|approval|inspection/i.test(txtOf(v))?['dx-declare','Permit needed']:['dx-declare','Check']));
  rows.push([ICON.plants,'Plants and seeds',R('plants',v),pl[0],pl[1],when(txtOf(v)),'/country/'+sl+'/plants-seeds/']);
  // medication (hub page: one page per medicine)
  rows.push([ICON.med,'Medication','Some everyday medicines are controlled or banned in '+cn+'. Open the page to see each one.','dx-declare','Check','Check with '+cn+' customs','/medication/into/'+sl+'/']);
  // vapes
  v=ver('vape');
  const vp=v.status==='stop'?(/ban|prohibit|illegal|crime|leave it at home|not allowed/i.test(txtOf(v))?['dx-stop','Banned']:['dx-stop','Restricted']):(/declar/i.test(v.head||'')?['dx-declare','Declare']:['dx-declare','Check']);
  rows.push([ICON.vape,'Vapes',rule(v.head,v.lines),vp[0],vp[1],when(txtOf(v)),'/country/'+sl+'/vaping/']);
  // pets
  Object.assign(w.S,{mode:'country',cat:'animal',country:cn,animal:'Dog',dogSize:null});const vd=w.animalVerdict();
  rows.push([ICON.pets,'Pets',noBorder(cut(sent(vd.head),200)),'dx-declare','Paperwork needed','Before you fly: the microchip, rabies vaccination and health certificate take time. Start early.','/pets/'+sl+'/']);
  return rows;
}

/* airline rows from the airline's own built pages (reads the HTML the build just wrote) */
function readCard(file){
  let h;try{h=fs.readFileSync(file,'utf8');}catch(e){return null;}
  const m=/<div class="pass (\w+)[^"]*">[\s\S]*?class="headline">([\s\S]*?)<\/p><ul class="detail">([\s\S]*?)<\/ul>/.exec(h);
  if(!m)return null;
  const lis=[];String(m[3]).replace(/<li>([\s\S]*?)<\/li>/g,function(_,x){lis.push(x.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>'));return '';});
  return {status:m[1],head:m[2].replace(/<[^>]+>/g,'').replace(/&amp;/g,'&'),lis:lis};
}
const CHIP={go:['dx-go','Allowed'],warn:['dx-declare','Limits apply'],stop:['dx-stop','Not allowed'],info:['dx-info','See the rule']};
let FREQ=null;
function freqMap(E){
  if(FREQ)return FREQ;FREQ={};
  fs.readdirSync(E.OUT+'/airline').forEach(function(d){['liquids','alcohol','perfume-aerosols','power-bank','vape-e-cigarette'].forEach(function(c){
    const cd=readCard(E.OUT+'/airline/'+d+'/'+c+'/index.html');if(!cd)return;new Set(cd.lis).forEach(function(l){FREQ[l]=(FREQ[l]||0)+1;});});});
  return FREQ;
}
function airlineRows(E,a){
  const sl=E.slug(a.name),base=E.OUT+'/airline/'+sl+'/',rows=[];
  const FQ=freqMap(E);
  function spec(cd){let l=cd.lis.filter(function(x){return (FQ[x]||0)<=6;});return l;}
  function body(cd){ /* skip the test-amount line; airline-specific lines first */
    let l=cd.lis.slice();if(l.length&&/^\d+ ?(ml|oz)\b.*\b(limit|within)/i.test(l[0]))l=l.slice(1);
    let t=cd.status==='go'?l.join(' '):(sent(cd.head)+' '+l.join(' '));return noBorder(cut(t,420));}
  const liq=readCard(base+'liquids/index.html'),alc=readCard(base+'alcohol/index.html'),per=readCard(base+'perfume-aerosols/index.html'),pow=readCard(base+'power-bank/index.html'),vap=readCard(base+'vape-e-cigarette/index.html');
  if(liq)rows.push([ICON.liquids,'Liquids',body(liq),CHIP[liq.status][0],CHIP[liq.status][1],'In your carry-on, at airport security','/airline/'+sl+'/liquids/']);
  if(alc&&per&&alc.status==='go'&&per.status==='go')rows.push([ICON.alcoholair,'Alcohol and perfume',body(alc),CHIP.go[0],CHIP.go[1],'In your carry-on, in the same clear bag as your other liquids','/airline/'+sl+'/alcohol/']);
  else{
    if(alc)rows.push([ICON.alcoholair,'Alcohol',body(alc),CHIP[alc.status][0],CHIP[alc.status][1],alc.status==='stop'?'Check the full rule':'In your carry-on, at airport security','/airline/'+sl+'/alcohol/']);
    if(per)rows.push([ICON.perfume,'Perfume and aerosols',body(per),CHIP[per.status][0],CHIP[per.status][1],per.status==='stop'?'Check the full rule':'In your carry-on, at airport security','/airline/'+sl+'/perfume-aerosols/']);
  }
  if(pow)rows.push([ICON.power,'Power bank',noBorder(cut(pow.lis.join(" "),420)),CHIP[pow.status][0],CHIP[pow.status][1],'On board and at airport security','/airline/'+sl+'/power-bank/']);
  if(vap)rows.push([ICON.airvape,'Vapes',noBorder(cut(sent(vap.head)+' '+vap.lis.join(" "),420)),CHIP[vap.status][0],CHIP[vap.status][1],vap.status==='stop'?'Check the full rule':'In your carry-on, never in checked baggage','/airline/'+sl+'/vape-e-cigarette/']);
  const M=E.AIRMED[sl];
  if(M&&M.answer)rows.push([ICON.med,'Medication',noBorder(cut(sent(String(M.answer).replace(/<[^>]+>/g,"")),420)),CHIP.info[0],CHIP.info[1],'Check the full rule','/airline/'+sl+'/medication/']);
  return rows;
}

const CSS='<style>'
+'.dx-tbl{width:100%;border-collapse:collapse;table-layout:fixed;background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow:hidden;margin:0}'
+'.dx-tbl th{text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);padding:10px 12px;border-bottom:1px solid var(--line)}'
+'.dx-tbl th:nth-child(1){width:19%}.dx-tbl th:nth-child(2){width:30%}.dx-tbl th:nth-child(3){width:17%}.dx-tbl th:nth-child(4){width:23%}.dx-tbl th:nth-child(5){width:11%}.dx-l{white-space:nowrap}'
+'.dx-tbl td{padding:12px;border-bottom:1px solid var(--line);vertical-align:top;font-size:15px;line-height:1.4}.dx-tbl tr:last-child td{border-bottom:0}'
+'.dx-item{font-weight:600}.dx-ico{margin-right:8px}'
+'.dx-chip{display:inline-block;padding:3px 10px;border-radius:8px;font-size:13px;font-weight:600}'
+'.dx-go{background:rgba(47,207,155,.18);color:var(--tg-green)}.dx-declare{background:rgba(245,184,65,.18);color:var(--tg-amber)}.dx-stop{background:rgba(255,107,107,.18);color:var(--tg-stop)}.dx-info{background:rgba(140,150,170,.16);color:var(--tg-neutral)}'
+'.dx-w h2{font-family:\'Space Grotesk\',\'Inter\',sans-serif;font-size:18px;margin:26px 0 8px}.dx-w .dx-h{margin-top:0!important;font-family:\'Space Grotesk\',\'Inter\',sans-serif;font-size:24px;margin:0 0 6px}'
+'.dx-w .dx-sub{color:var(--muted);margin:0 0 18px}.dx-w a.dx-l{color:var(--accent)}.dx-note{color:var(--muted);font-size:13px;margin-top:10px}'
+'.dx-air{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:12px 14px;font-size:15px}.dx-nodata{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:12px 14px;color:var(--muted)}'
+'.dx-w .tasearch{margin:0 0 16px}.dx-w .talabel{display:block;font-family:\'Space Mono\',monospace;font-size:14px;letter-spacing:1px;text-transform:uppercase;color:var(--muted);margin:0 0 7px}.dx-w .tapick{position:relative}'
+'.dx-w .suggest{position:absolute;left:0;right:0;top:100%;margin:6px 0 0;max-height:46vh;overflow:auto;z-index:60;box-shadow:0 14px 30px rgba(0,0,0,.45);background:var(--surface);border:1px solid var(--line);border-radius:12px}.dx-w .suggest:empty{display:none}'
+'.dx-w .tinput{width:100%;box-sizing:border-box;background:var(--surface);border:1px solid var(--line);border-radius:13px;color:var(--text);font-family:\'Inter\',sans-serif;font-size:15px;padding:13px 14px}.dx-w .tinput:focus{outline:none;border-color:var(--accent)}.dx-w .tinput::placeholder{color:var(--muted)}'
+'.dx-w .sug{padding:11px 14px;cursor:pointer;font-size:14px;display:flex;gap:10px;border-bottom:1px solid var(--bg);color:var(--text)}.dx-w .sug:last-child{border-bottom:0}.dx-w .sug.act,.dx-w .sug:hover{background:var(--surface-2)}.dx-w .sug .fimg{height:14px;width:auto;align-self:center}'
+'.dx-w .inwrap{position:relative;display:flex}.dx-w .inwrap .tinput{flex:1;min-width:0;padding-right:44px}.dx-w .tclear{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:30px;height:30px;border:0;border-radius:8px;background:none;color:var(--muted);cursor:pointer;display:none;align-items:center;justify-content:center;padding:0}.dx-w .tclear.on{display:flex}.dx-w .tclear:hover{color:var(--text)}'
+'.dx-w .tinput:focus-visible,.dx-w .tclear:focus-visible{outline:2px solid var(--accent);outline-offset:1px}'
+'@media(max-width:720px){.dx-tbl thead{display:none}.dx-tbl,.dx-tbl tbody,.dx-tbl tr,.dx-tbl td{display:block;width:100%}.dx-tbl tr{border-bottom:1px solid var(--line);padding:8px 0}.dx-tbl td{border:0;padding:4px 12px}.dx-item{font-size:17px}}'
+'</style>';

function tableHtml(rows){
  return '<table class="dx-tbl"><thead><tr><th>Item</th><th>The rule</th><th>Declare?</th><th>When</th><th></th></tr></thead><tbody>'
  +rows.map(function(r){return '<tr><td class="dx-item"><span class="dx-ico" aria-hidden="true">'+r[0]+'</span>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td><td><span class="dx-chip '+r[3]+'">'+esc(r[4])+'</span></td><td>'+esc(r[5])+'</td><td><a class="dx-l" href="'+r[6]+'">Full rule</a></td></tr>';}).join('')
  +'</tbody></table>';
}

function countryBody(cn,sl,rows){
  return CSS+'<div class="dx-w">'
  +'<h2>At arrival in '+esc(cn)+' (customs)</h2>'+tableHtml(rows)
  +'<p class="dx-note">Confirm with '+esc(cn)+' customs before you travel.</p>'
  +'<h2>Your airline</h2><div class="dx-air">Liquids, power banks and vapes in the cabin are set by your airline, not by '+esc(cn)+': <a class="dx-l" href="/">check your airline</a>.</div></div>';
}

const CLR='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
function airlineBody(aName,rows,countries){
  const list=JSON.stringify(countries);
  return CSS+'<div class="dx-w">'
  +'<div class="tasearch"><label class="talabel" for="dxq">Where are you flying to?</label><div class="tapick"><div class="inwrap"><input class="tinput" id="dxq" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="dxs" placeholder="Country of destination..." autocomplete="off"><button type="button" class="tclear" id="dxx" aria-label="Clear">'+CLR+'</button></div><div class="suggest" id="dxs" role="listbox"></div></div></div>'
  +'<div id="dxtbl" style="display:none"><h2 id="dxh"></h2><div id="dxt"></div><p class="dx-note" id="dxn"></p></div>'
  +'<h2>'+esc(aName)+' rules (check-in and airport security)</h2>'+tableHtml(rows)
  +'<p class="dx-note">Set by '+esc(aName)+' and the departure airport, not by the country you fly to.</p></div>'
  +'<script>(function(){var CS='+list+',DATA=null,q=document.getElementById("dxq"),x=document.getElementById("dxx"),sg=document.getElementById("dxs"),act=-1,KEY="citt_decl_to";'
  +'function E(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}'
  +'function fl(c){return \'<img class="fimg" src="https://flagcdn.com/\'+c.toLowerCase()+\'.svg" alt="">\'}'
  +'function opts(){return sg.querySelectorAll(".sug[data-c]")}'
  +'function setAct(i){var o=opts();if(!o.length){act=-1;return}act=(i+o.length)%o.length;[].forEach.call(o,function(e,k){e.classList.toggle("act",k===act);e.setAttribute("aria-selected",k===act?"true":"false")});q.setAttribute("aria-activedescendant",o[act].id);o[act].scrollIntoView({block:"nearest"})}'
  +'function closeL(){sg.innerHTML="";act=-1;q.setAttribute("aria-expanded","false");q.removeAttribute("aria-activedescendant")}'
  +'function table(rows){return \'<table class="dx-tbl"><thead><tr><th>Item</th><th>The rule</th><th>Declare?</th><th>When</th><th></th></tr></thead><tbody>\'+rows.map(function(r){return \'<tr><td class="dx-item"><span class="dx-ico" aria-hidden="true">\'+r[0]+\'</span>\'+E(r[1])+\'</td><td>\'+E(r[2])+\'</td><td><span class="dx-chip \'+r[3]+\'">\'+E(r[4])+\'</span></td><td>\'+E(r[5])+\'</td><td><a class="dx-l" href="\'+r[6]+\'">Full rule</a></td></tr>\'}).join("")+"</tbody></table>"}'
  +'function show(c){var box=document.getElementById("dxtbl");if(!c){box.style.display="none";return}box.style.display="";document.getElementById("dxh").textContent="At arrival in "+c.n+" (customs)";var t=document.getElementById("dxt");t.innerHTML="Loading...";document.getElementById("dxn").textContent="Limits and forms change often: confirm with "+c.n+" customs before you travel.";'
  +'function go(){var d=DATA[c.c];t.innerHTML=d?table(d):\'<div class="dx-nodata">No data for this country.</div>\'}if(DATA)go();else fetch("/declare-data.json").then(function(r){return r.json()}).then(function(j){DATA=j;go()}).catch(function(){t.innerHTML=\'<div class="dx-nodata">Could not load the table. Reload the page.</div>\'})}'
  +'function render(){var v=q.value.trim().toLowerCase();x.classList.toggle("on",!!q.value);act=-1;if(!v){closeL();return}var l=CS.filter(function(c){return c.n.toLowerCase().indexOf(v)>-1});sg.innerHTML=l.length?l.slice(0,8).map(function(c,i){return \'<div class="sug" role="option" id="dxo\'+i+\'" aria-selected="false" data-c="\'+c.c+\'"><span>\'+fl(c.c)+" "+E(c.n)+"</span></div>"}).join(""):\'<div class="sug">No country matches that.</div>\';q.setAttribute("aria-expanded","true")}'
  +'function pick(code,silent){var c=CS.filter(function(k){return k.c===code})[0];if(!c)return;q.value=c.n;closeL();x.classList.add("on");if(!silent)try{sessionStorage.setItem(KEY,code)}catch(e){}show(c)}'
  +'q.addEventListener("input",function(){show(null);render()});'
  +'q.addEventListener("keydown",function(e){var o=opts();if(e.key==="ArrowDown"){e.preventDefault();if(!o.length)render();setAct(act+1)}else if(e.key==="ArrowUp"){e.preventDefault();setAct(act<0?-1:act-1)}else if(e.key==="Enter"){var t=o[act>=0?act:0];if(t){e.preventDefault();pick(t.dataset.c)}}else if(e.key==="Escape"||e.key==="Tab"){closeL()}});'
  +'sg.addEventListener("mousedown",function(e){var t=e.target.closest(".sug[data-c]");if(t){e.preventDefault();pick(t.dataset.c)}});'
  +'sg.addEventListener("mousemove",function(e){var t=e.target.closest(".sug[data-c]");if(t){var i=[].indexOf.call(opts(),t);if(i!==act)setAct(i)}});'
  +'x.onclick=function(){q.value="";try{sessionStorage.removeItem(KEY)}catch(e){}show(null);render();q.focus()};'
  +'document.addEventListener("click",function(e){if(!e.target.closest(".tapick"))closeL()});'
  +'try{var s=sessionStorage.getItem(KEY);if(s)pick(s,true)}catch(e){}'
  +'})();</script>';
}

module.exports={countryRows,airlineRows,countryBody,airlineBody,tableHtml};
