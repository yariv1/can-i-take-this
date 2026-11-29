# No default airline unless the location is certain (a known time zone, or a "Leaving from" the visitor picked).
P = 'canitakethis.html'
s = open(P, encoding='utf8', newline='').read()


def sub(old, new):
    global s
    assert s.count(old) == 1, (old[:70], s.count(old))
    s = s.replace(old, new)


nl = '\r\n' if '\r\n' in s else '\n'
sub("function homeAirline(cc){return AIR_HOME[cc]||'';}",
    "function homeAirline(cc){return AIR_HOME[cc]||'';}" + nl +
    "function fromSure(){var c='';try{c=localStorage.getItem('citt_from')||'';}catch(e){}if(FROMBY[c])return true;var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){}"
    "return !!z&&TZC.split(';').some(function(g){return (' '+g.split(':')[1]+' ').indexOf(' '+z+' ')>-1;});}")
sub("if(!/jsdom/i.test(navigator.userAgent))S.airline=homeAirline(S.from);",
    "if(!/jsdom/i.test(navigator.userAgent))S.airline=fromSure()?homeAirline(S.from):'';")
open(P, 'w', encoding='utf8', newline='').write(s)

import json
L = open('lastmod_overrides.json', encoding='utf8', newline='').read()
D = json.loads(L)
D['/'] = '2026-11-29'
n = '\r\n' if '\r\n' in L else '\n'
open('lastmod_overrides.json', 'w', encoding='utf8', newline='').write(json.dumps(D, ensure_ascii=False, indent=1).replace('\n', n) + (n if L.endswith('\n') else ''))

R = open('DESIGN_SYSTEM.md', encoding='utf8', newline='').read()
old = 'otherwise "Select airline".'
assert R.count(old) == 1
open('DESIGN_SYSTEM.md', 'w', encoding='utf8', newline='').write(R.replace(old, 'otherwise (unlisted country, or location not certain) "Select airline".'))
print('ok')
