import re,io
def sub(f,a,b,n=1):
    s=io.open(f,encoding='utf8',newline='').read(); assert s.count(a)==n,(f,a,s.count(a)); io.open(f,'w',encoding='utf8',newline='').write(s.replace(a,b))
f='wifi_connect.js'
s=io.open(f,encoding='utf8').read()
i=s.index('function apply(pages)')
names={'ana':('ANA','Join “ANA WiFi Service”, then open portal.inflight.ana-panasonic.aero and tap “Connect Internet”.'),
 'gulf-air':('Gulf Air','Join “Gulf Air Starlink” or “Falcon Wi-Fi”, depending on your aircraft.'),
 'etihad-airways':('Etihad','Join “Etihad Wi-Fly”, open your browser, then pick a package or sign in to Etihad Guest.'),
 'saudia':('Saudia','Unofficial guidance: join “SAUDIA_WIFI”, open your browser, then choose a package or enter a voucher code.')}
meta=',\n'.join("  '%s': { name: '%s', answer: '%s' }"%(k,v[0],v[1]) for k,v in names.items())
tail='''const META = {
'''+meta+'''
};
const { CSS } = require('./baggage_detail.js');
const PAGES = {};
for (const slug of Object.keys(DATA)) {
  const d = DATA[slug], m = META[slug];
  const h1 = 'How to Connect to ' + m.name + ' WiFi on Your Flight';
  PAGES[slug] = {
    h1: h1, ttl: h1 + ' (2026)',
    desc: ('How to connect to ' + m.name + ' WiFi: ' + m.answer).slice(0, 158),
    answer: m.answer, faq: [[d.q, d.faq]],
    render: () => '<div class="bd-wrap">' + CSS + '<section class="bd-sec"><h2>🔌 ' + d.h + '</h2><ol>' + d.steps.map(x => '<li>' + x + '</li>').join('') + '</ol><p>' + d.note + '</p><p class="bd-chk">' + d.src + ', read 16 December 2026.</p></section>' +
      '<p><a class="tab" href="/airline/' + slug + '/wifi/">' + m.name + ' WiFi prices and which aircraft have it →</a></p></div>'
  };
}
const button = slug => PAGES[slug] ? '<p style="margin:0 0 18px"><a class="tab on" href="/airline/' + slug + '/wifi/connect/">🔌 How to connect to ' + META[slug].name + ' WiFi →</a></p>' : '';
module.exports = { PAGES, button, urls: () => Object.keys(DATA).map(s => 'https://canitakethis.co/airline/' + s + '/wifi/connect/') };
'''
io.open(f,'w',encoding='utf8').write(s[:i]+tail)
b='build.js'
sub(b,"const AIRWIFI=require('./airline_wifi.js');","const AIRWIFI=require('./airline_wifi.js');\nconst WCON=require('./wifi_connect.js');")
sub(b,"[{t:'Wi-Fi',u:'/airline/'+sl+'/wifi/',key:'wifi'}]:[])","[{t:'Wi-Fi',u:'/airline/'+sl+'/wifi/',key:'wifi'}]:[]).concat(WCON.PAGES[sl]?[{t:'Connect to Wi-Fi',u:'/airline/'+sl+'/wifi/connect/',key:'wifi-connect'}]:[])")
sub(b,"extra:C.render(a),readKey:'wifi'}));","extra:WCON.button(slug(a.name))+C.render(a),readKey:'wifi'}));\n      const K=WCON.PAGES[slug(a.name)];\n      if(K){const kurl=curl+'connect/';write(kurl+'index.html', airPlaneShell({a:a,cat:'wifi-connect',url:kurl,hub:true,comp:true,h1:K.h1,ttl:K.ttl,desc:K.desc,faq:K.faq,vCarry:{status:'info',head:K.answer,lines:[]},extra:K.render(a),readKey:'wifi'}));}")
