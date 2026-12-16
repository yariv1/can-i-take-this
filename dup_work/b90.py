import json, io

def sub(path, old, new):
    s = io.open(path, encoding='utf-8', newline='').read()
    assert s.count(old) == 1, (path, old)
    io.open(path, 'w', encoding='utf-8', newline='').write(s.replace(old, new))

sub('build.js', "const CALC=require('./country_alcohol.js');", "const CALC=require('./country_alcohol.js');\nconst BRING=require('./bring_back.js');")
sub('build.js', "extra:(CV?CV.html:'')+(CD?CD.html:'')+CUMORE(CUP)", "extra:(CV?CV.html:'')+(CD?CD.html:'')+BRING.section(slug(cn),cc.cat)+CUMORE(CUP)")
sub('uk_from_eu.js', "'<section class=\"bd-sec\"><h2>🍾 Alcohol: Great Britain</h2>",
    "'<section class=\"bd-sec\"><h2>Coming back from Spain, Portugal, Greece or Cyprus</h2><p>All four are EU countries, so the Great Britain tables below apply when you fly home from them to England, Scotland or Wales. Turkey is not in the EU, but GOV.UK gives the same Great Britain limits to anyone arriving from outside the UK.</p></section>' +\n    '<section class=\"bd-sec\"><h2>🍾 Alcohol: Great Britain</h2>")

p = 'lastmod_overrides.json'
d = json.load(io.open(p, encoding='utf-8'))
import re
urls = re.findall(r"'([a-z-]+/(?:tobacco|alcohol))'", io.open('bring_back.js', encoding='utf-8').read())
for u in ['/country/%s/' % u for u in urls] + ['/country/united-kingdom/duty-free-from-eu/']:
    d[u] = '2026-12-16'
io.open(p, 'w', encoding='utf-8', newline='').write(json.dumps(d, indent=1) + '\n')
print(len(urls))
