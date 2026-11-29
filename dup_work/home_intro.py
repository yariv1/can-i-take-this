# First-visit screen on the home page (user mock-up, 2026-11-29): same URL, revealed in place after the destination pick.
# Also: default airline follows the visitor's country instead of El Al for everyone.
P = 'canitakethis.html'
s = open(P, encoding='utf8', newline='').read()


def sub(old, new, count=1):
    global s
    assert s.count(old) == count, (old[:70], s.count(old))
    s = s.replace(old, new)


CSS = r"""/* first-visit screen (home page only, DS 8.63) */
.intro{display:none}html.intro-on .intro{display:block}html.intro-on .wrap{min-height:100vh}
html.intro-on :is(#seg,#bagBlock,#catLabel,#cats,#subArea,#itemBlock,#animalBlock,#passWrap){display:none!important}
html.intro-on #introHow,html:not(.is-home) #introHow{display:none}#introHow{float:right;padding:5px 0}
.intro-h{font-size:42px;line-height:1.2;font-weight:700;letter-spacing:-.5px;margin:50px 0 16px;color:var(--text)}
.intro-sub{font-size:21px;line-height:1.25;color:var(--muted);margin:0 0 24px}.intro-sub b{color:var(--text);font-weight:400}
.isteps{list-style:none;margin:0;padding:0 0 40px;display:flex;border-bottom:1px solid var(--line)}
.isteps li{position:relative;width:150px;min-height:103px;border:1px solid var(--line);border-radius:8px;padding:10px 12px 12px;font-size:14px;line-height:19px;margin-right:47px}
.isteps li:last-child{margin-right:0}.isteps li span{display:block;font-size:20px;font-weight:700;line-height:24px;color:var(--accent);margin-bottom:3px}
.isteps li+li::before{content:"\2192";position:absolute;right:100%;top:50%;width:47px;transform:translateY(-50%);text-align:center;font-size:28px;color:var(--muted);opacity:.7}
.intro-start{display:flex;align-items:center;justify-content:space-between;margin:26px 0 14px;font-size:16px;color:var(--muted)}
.intro-link{background:none;border:0;padding:0;color:var(--accent);font:600 14px 'Inter',sans-serif;cursor:pointer}.intro-link:hover{text-decoration:underline}
.name.ph{color:var(--muted)}#countryTrigger.ph{padding:32px 7px 7px}#countryTrigger.ph+.chev{display:none}
.phin{display:block;width:100%;border:1px solid var(--line);background:var(--bg);border-radius:9px;padding:8px 12px;font-size:14px;color:var(--muted)}
@media(max-width:640px){.intro-h{font-size:28px;margin:22px 0 10px}.intro-sub{font-size:16px;line-height:1.35;margin-bottom:14px}.isteps{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-bottom:20px}.isteps li{width:auto;min-height:0;margin:0}.isteps li+li::before{content:none}.intro-start{margin:16px 0 10px}}
"""
nl = '\r\n' if '\r\n' in s else '\n'
sub('</style></head><body>', CSS.replace('\n', nl) + '</style></head><body>')

# Runs before paint. First visit = no "seen" flag and the app never stored a theme before. ?intro=1 forces it, ?intro=0 skips it.
HEAD = ("<script>(function(){try{var p=location.pathname;if((p!=='/'&&p!=='/index.html')||/jsdom/i.test(navigator.userAgent))return;"
        "var d=document.documentElement,q=location.search,s=localStorage;d.classList.add('is-home');if(/[?&]intro=0/.test(q))return;"
        "if(/[?&]intro=1/.test(q)||(!location.hash&&!s.getItem('citt_seen')&&(s.getItem('citt_intro')||!s.getItem('citt-theme')))){s.setItem('citt_intro','1');d.classList.add('intro-on');}}catch(e){}})();</script>")
sub('</style></head><body>' + nl, '</style></head><body>' + nl + HEAD + nl)

INTRO = nl.join([
    '  <div class="intro" id="intro">',
    '    <h2 class="intro-h">Hi. This is not another flight search engine :)</h2>',
    '    <p class="intro-sub"><b>4 easy steps</b> will give you the answer on <b>what you can or can&rsquo;t take with you</b>, on the plane or into a country.</p>',
    '    <ol class="isteps"><li><span>1</span>Which airline, from where, where to</li><li><span>2</span>On the plane OR into a country?</li><li><span>3</span>Carry-on or checked bag? (on the plane)</li><li><span>4</span>Which item?</li></ol>',
    '    <div class="intro-start"><b>Start here &darr;</b><button type="button" class="intro-link" id="introSkip">Show everything</button></div>',
    '  </div>', '', ''])
sub('  <div class="trip">', INTRO + '  <div class="trip">')
sub('<div class="via" id="via">', '<div class="via" id="via"><button type="button" class="intro-link" id="introHow">How it works</button>')

# airline trigger + destination placeholder
sub("""  $('#airlineTrigger').innerHTML=logoHTML(a)+'<span class="name">'+a.name+'</span>';
""".replace('\n', nl), """  $('#airlineTrigger').innerHTML=S.airline?logoHTML(a)+'<span class="name">'+a.name+'</span>':'<span class="name ph">Select airline</span>';
""".replace('\n', nl))
sub("""  $('#countryTrigger').innerHTML='<span class="flag">'+(CFLAG[S.country]||'')+'</span><span class="name">'+S.country+'</span>';
""".replace('\n', nl), """  var ph=introOn()&&!S.destPicked;$('#countryTrigger').classList.toggle('ph',ph);
  $('#countryTrigger').innerHTML=ph?'<span class="phin">Country name...</span>':'<span class="flag">'+(CFLAG[S.country]||'')+'</span><span class="name">'+S.country+'</span>';
""".replace('\n', nl))

JS = r"""/* leading airline of the visitor's country; a country not listed here shows "Select airline" */
var AIR_HOME={IL:'El Al',US:'Delta',GB:'British Airways',CA:'Air Canada',AU:'Qantas',NZ:'Air New Zealand',JP:'Japan Airlines',KR:'Korean Air',CN:'Air China',HK:'Cathay Pacific',SG:'Singapore Airlines',TH:'Thai Airways',MY:'Malaysia Airlines',VN:'Vietnam Airlines',PH:'Philippine Airlines',IN:'IndiGo',AE:'Emirates',QA:'Qatar Airways',SA:'Saudia',KW:'Kuwait Airways',BH:'Gulf Air',OM:'Oman Air',JO:'Royal Jordanian',LB:'Middle East Airlines',EG:'EgyptAir',ET:'Ethiopian Airlines',KE:'Kenya Airways',ZA:'South African Airways',MA:'Royal Air Maroc',TR:'Turkish Airlines',DE:'Lufthansa',CH:'Swiss',AT:'Austrian',BE:'Brussels Airlines',FR:'Air France',NL:'KLM',IE:'Aer Lingus',GR:'Aegean',IT:'ITA Airways',ES:'Iberia',PT:'TAP Air Portugal',NO:'Norwegian',SE:'SAS',DK:'SAS',FI:'Finnair',IS:'Icelandair',PL:'LOT Polish',HU:'Wizz Air',MX:'Aeromexico',BR:'LATAM',CL:'LATAM',PE:'LATAM',CO:'Avianca',PA:'Copa Airlines'};
function homeAirline(cc){return AIR_HOME[cc]||'';}
function introOn(){return document.documentElement.classList.contains('intro-on');}
function introTrack(n){try{if(window.gtag)gtag('event',n);}catch(e){}}
/* after the destination pick the full page opens in place; with no airline yet, ask for it first */
function introStep(){if(!introOn()||!S.destPicked)return;if(!S.airline){openPanel('airline');return;}introEnd('intro_complete');}
function introEnd(ev){document.documentElement.classList.remove('intro-on');try{localStorage.setItem('citt_seen','1');}catch(e){}S.open=null;closePanels();renderTriggers();render();window.scrollTo(0,0);introTrack(ev);}
function introShow(){document.documentElement.classList.add('intro-on');S.destPicked=false;S.open=null;closePanels();renderTriggers();window.scrollTo(0,0);introTrack('intro_reopen');}
"""
sub('function renderTriggers(){', JS.replace('\n', nl) + 'function renderTriggers(){')

sub("function pickFrom(code){if(!FROMBY[code])return;S.from=code;", "function pickFrom(code){if(!FROMBY[code])return;S.from=code;if(!S.airPicked){S.airline=homeAirline(code);S.fare=0;}")
sub("o.onclick=function(){S.airline=o.dataset.n;S.fare=0;S.open=null;closePanels();renderTriggers();render();};",
    "o.onclick=function(){S.airline=o.dataset.n;S.airPicked=true;S.fare=0;S.open=null;closePanels();renderTriggers();render();introStep();};")
sub("o.onclick=function(){S.country=o.dataset.n;S.open=null;closePanels();renderTriggers();render();};",
    "o.onclick=function(){S.country=o.dataset.n;S.destPicked=true;S.open=null;closePanels();renderTriggers();render();introStep();};")

# plane answers need an airline
sub("  if(S.mode!=='plane')return;" + nl + "  if(S.cat==='baginfo'){", "  if(S.mode!=='plane'||!S.airline)return;" + nl + "  if(S.cat==='baginfo'){")
sub("  var wrap=$('#passWrap'),v;" + nl, "  var wrap=$('#passWrap'),v;" + nl + "  if(S.mode==='plane'&&!S.airline){wrap.innerHTML=emptyHTML('Select your airline above.<br><b>We\\'ll show its exact rule.</b>');return;}" + nl)
sub("function tcBtnHtml(){return (tcApplies()&&", "function tcBtnHtml(){return (S.airline&&tcApplies()&&")

# start-up (the build's DOM keeps the fixed default so generated pages never depend on the build machine's time zone)
sub("applyTheme();renderTriggers();renderVia();render();syncClears();",
    "if(!/jsdom/i.test(navigator.userAgent))S.airline=homeAirline(S.from);" + nl +
    "$('#introSkip').onclick=function(){introEnd('intro_skip');};$('#introHow').onclick=introShow;if(introOn())introTrack('intro_shown');" + nl +
    "applyTheme();renderTriggers();renderVia();render();syncClears();")
open(P, 'w', encoding='utf8', newline='').write(s)
print('home intro ok')
