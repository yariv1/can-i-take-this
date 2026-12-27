import re
src=open('MOCKUP_declare_table_argentina.html',encoding='utf8').read()
head=src.split('</style></head><body>')[0].replace('MOCKUP: What to declare in Argentina','MOCKUP: Declare tab on the Lufthansa page')
extra="""
.dx-sec{margin:0 0 26px}.dx-state{background:var(--surface-2);border:1px dashed var(--line);color:var(--muted);font-size:13px;padding:6px 10px;border-radius:8px;margin:34px 0 14px;font-family:'Space Mono',monospace}
.dx-rules{display:flex;flex-direction:column;gap:8px}.dx-r{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:11px 14px;display:flex;gap:12px;align-items:baseline;flex-wrap:wrap}
.dx-r b{min-width:110px}.dx-r span.t{flex:1;min-width:200px;font-size:15px}
.inwrap{position:relative;display:flex}.inwrap .tinput{flex:1;min-width:0;padding-right:44px}.wrap .tabs{margin:0 0 26px}@media(min-width:721px){.dx-tbl{table-layout:fixed}.dx-tbl th:nth-child(1){width:19%}.dx-tbl th:nth-child(2){width:30%}.dx-tbl th:nth-child(3){width:17%}.dx-tbl th:nth-child(4){width:25%}.dx-tbl th:nth-child(5){width:9%}.dx-item{white-space:normal}}.sug.act{background:var(--surface-2)}.tinput:focus-visible,.tclear:focus-visible{outline:2px solid var(--accent);outline-offset:1px}.tclear{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:30px;height:30px;border:0;border-radius:8px;background:none;color:var(--muted);cursor:pointer;display:none;align-items:center;justify-content:center;padding:0}.tclear.on{display:flex}.tclear:hover{color:var(--text)}.dx-nodata{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:12px 14px;color:var(--muted);margin-bottom:18px}
.logo{width:40px;height:40px;border-radius:10px;background:#fff;display:grid;place-items:center;overflow:hidden;flex:none}.logo img{width:30px;height:30px;object-fit:contain}
.dx-sw{display:flex;gap:8px;margin:0 0 16px}.dx-sw button{background:var(--surface);border:1px solid var(--line);color:var(--text);border-radius:999px;padding:8px 14px;font:600 14px Inter,sans-serif;cursor:pointer}.dx-sw button.on{background:var(--sel-bg);color:var(--sel-text);border-color:var(--sel-bg)}
body{padding:0}.dx{max-width:none;margin:0}.wrap .brand h1{font-size:18px;margin:0}.wrap h1{font-size:28px;margin:0 0 6px}.wrap p.sub{color:var(--muted);margin:0 0 18px}.wrap h2{font-size:18px}.airhead h2{font-size:1.7rem}.wrap a{color:inherit}.wrap .dx-r a,.wrap .dx-tbl a,.wrap .dx-note a{color:var(--accent)}
"""
head=head.replace('@media(max-width:720px)',extra+'@media(max-width:720px)',1)
B='https://canitakethis.co/airline/lufthansa/'
tabs=[('Baggage','baggage-allowance'),('Baggage fees','baggage-fees'),('What to declare',None),('Liquids','liquids'),('Power bank','power-bank'),('Vape','vape-e-cigarette'),('Perfume','perfume-aerosols'),('Alcohol','alcohol'),('Medication','medication'),('Wi-Fi','wifi'),('Connect to Wi-Fi','wifi/connect'),('Compensation','compensation')]
tabhtml=''.join('<a class="tab%s" href="%s">%s</a>'%(' on' if p is None else '','#' if p is None else B+p+'/',t) for t,p in tabs)
rules=[('\U0001F4A7','Liquids','100 ml per container, all in one clear resealable bag of 1 litre maximum, one bag per person','dx-declare','Limits apply','In your carry-on, at airport security','liquids'),
('\U0001F50B','Power bank','Max 2, 100 Wh or less each. No use and no charging on board','dx-declare','Limits apply','On board: keep it in the seat pocket, on you, or in a bag under the seat. Not in the overhead bin','power-bank'),
('\U0001F4A8','Vapes','E-cigarettes and vapes in the cabin only, never checked. No use and no charging on board','dx-declare','Cabin only','In your carry-on, never in checked baggage','vape-e-cigarette'),
('\U0001F943','Alcohol and perfume','Same 100 ml limit as other liquids. Sealed duty-free bought after security is also allowed','dx-declare','Limits apply','In your carry-on, in the same clear bag as your other liquids','alcohol'),
('\U0001F48A','Medication','Take the medicines you need on the journey into the cabin. Liquid medicine you need during the flight may go outside the clear bag','dx-go','Take it with you','Into the cabin with you','medication')]
rh=''.join('<tr><td class="dx-item"><span class="dx-ico">%s</span>%s</td><td>%s</td><td><span class="dx-chip %s">%s</span></td><td>%s</td><td><a href="%s%s/">Full rule</a></td></tr>'%(ic,a,b,cl,ch,w,B,c) for ic,a,b,cl,ch,w,c in rules)
airblock='<h2>Lufthansa rules (check-in and airport security)</h2><table class="dx-tbl"><thead><tr><th>Item</th><th>The rule</th><th>Declare?</th><th>When</th><th></th></tr></thead><tbody>'+rh+'</tbody></table><p class="dx-note">Set by Lufthansa and the departure airport, not by the country you fly to.</p>'
# argentina table from the country mockup
tbl=re.search(r'<h2>At arrival in Argentina \(customs\)</h2>.*?<p class="dx-note">.*?</p>',src,re.S).group(0)
top=''
import re as _re
topbar='<div class="topbar"><div class="topbar-left"><a class="back-btn" href="#" aria-label="Go back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></a><a class="brand" href="#"><span class="mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 0 0-3-3L13 8 4.8 6.2a.5.5 0 0 0-.5.8l3.9 4.3-2 2-2.2-.4a.5.5 0 0 0-.5.8L6 17l2.7 2.4a.5.5 0 0 0 .8-.5l-.4-2.2 2-2 4.3 3.9a.5.5 0 0 0 .8-.5Z"/></svg></span><h1 class="bn">can i take this?</h1></a></div><div class="topbar-right"><a href="#" class="hdr-blog-link">Blog</a><button class="theme-toggle" onclick="var r=document.documentElement;r.setAttribute(\'data-theme\',r.getAttribute(\'data-theme\')===\'light\'?\'dark\':\'light\');this.querySelector(\'span:last-child\').textContent=r.getAttribute(\'data-theme\')===\'light\'?\'Dark\':\'Light\'"><span class="ico">&#9728;</span><span>Light</span></button></div></div>'
hdr=topbar+'<div class="airhead"><span class="logo"><img src="https://www.gstatic.com/flights/airline_logos/70px/LH.png" alt="" onerror="this.style.display=\'none\'"></span><h2>Lufthansa</h2></div><div class="tabs">'+tabhtml+'</div>'
import json
CS=open('dup_work/tools/s85/countries.json',encoding='utf8').read()
CLR='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
ta='<div class="tasearch"><label class="talabel" for="dxq">Where are you flying to?</label><div class="tapick"><div class="inwrap"><input class="tinput" id="dxq" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="dxs" placeholder="Country of destination..." autocomplete="off"><button type="button" class="tclear" id="dxx" aria-label="Clear">'+CLR+'</button></div><div class="suggest" id="dxs" role="listbox"></div></div></div>'
stA='<h1>What to declare</h1><p class="sub" id="dxsub">Choose where you are flying to and see what you must declare, and when.</p>'+ta+'<div id="dxtbl" style="display:none">'+tbl+'<div class="dx-nodata" id="dxno" style="display:none"></div></div>'+airblock
foot='<footer>Rules change and vary by nationality, route and fare. This is guidance, not legal advice. Always confirm with the airline or the official customs authority before you travel.<nav class="tlinks"><a href="#">All Guides</a><a href="#">Blog</a></nav><nav class="tlinks"><a href="#">About</a><a href="#">Contact</a><a href="#">Privacy</a><a href="#">Terms</a></nav></footer>'
js="""<script>var CS=__CS__;
var q=document.getElementById('dxq'),x=document.getElementById('dxx'),sg=document.getElementById('dxs');
function fl(c){return '<img class="fimg" style="height:14px;width:auto" src="https://flagcdn.com/'+c.toLowerCase()+'.svg" alt="">'}
function show(c){var on=!!c;document.getElementById('dxtbl').style.display=on?'':'none';var arg=c&&c.c==='AR';document.querySelector('#dxtbl .dx-tbl').style.display=arg?'':'none';document.querySelector('#dxtbl h2').style.display=arg?'':'none';document.querySelector('#dxtbl .dx-note').style.display=arg?'':'none';var n=document.getElementById('dxno');n.style.display=(on&&!arg)?'':'none';n.textContent='Mockup only has the Argentina table. The real page shows this table for '+(c?c.n:'')+'.'}
var act=-1;
function opts(){return sg.querySelectorAll('.sug[data-c]')}
function setAct(i){var o=opts();if(!o.length){act=-1;q.removeAttribute('aria-activedescendant');return}act=(i+o.length)%o.length;o.forEach(function(e,k){e.classList.toggle('act',k===act);e.setAttribute('aria-selected',k===act?'true':'false')});q.setAttribute('aria-activedescendant',o[act].id);o[act].scrollIntoView({block:'nearest'})}
function closeL(){sg.innerHTML='';act=-1;q.setAttribute('aria-expanded','false');q.removeAttribute('aria-activedescendant')}
function render(){var v=q.value.trim().toLowerCase();x.classList.toggle('on',!!q.value);act=-1;if(!v){closeL();return}var l=CS.filter(function(c){return c.n.toLowerCase().indexOf(v)>-1});sg.innerHTML=l.length?l.slice(0,8).map(function(c,i){return '<div class="sug" role="option" id="dxo'+i+'" aria-selected="false" data-c="'+c.c+'"><span>'+fl(c.c)+' '+c.n+'</span></div>'}).join(''):'<div class="sug">No country matches that.</div>';q.setAttribute('aria-expanded','true')}
function pick(code){var c=CS.filter(function(k){return k.c===code})[0];if(!c)return;q.value=c.n;closeL();x.classList.add('on');show(c)}
q.addEventListener('input',function(){show(null);render()});
q.addEventListener('keydown',function(e){var o=opts();if(e.key==='ArrowDown'){e.preventDefault();if(!o.length)render();setAct(act+1)}else if(e.key==='ArrowUp'){e.preventDefault();setAct(act<0?-1:act-1)}else if(e.key==='Enter'){var t=o[act>=0?act:0];if(t){e.preventDefault();pick(t.dataset.c)}}else if(e.key==='Escape'){closeL()}else if(e.key==='Tab'){closeL()}});
sg.addEventListener('mousedown',function(e){var t=e.target.closest('.sug[data-c]');if(t){e.preventDefault();pick(t.dataset.c)}});
sg.addEventListener('mousemove',function(e){var t=e.target.closest('.sug[data-c]');if(t){var i=Array.prototype.indexOf.call(opts(),t);if(i!==act)setAct(i)}});
x.onclick=function(){q.value='';show(null);render();q.focus()};
document.addEventListener('click',function(e){if(!e.target.closest('.tapick'))closeL()});
</script>""".replace("__CS__",CS)
html=head+'</style></head><body><div class="wrap">'+top+hdr+stA+foot+'</div>'+js+'</body></html>'
open('MOCKUP_declare_airline_lufthansa.html','w',encoding='utf8').write(html)
print(len(html))
