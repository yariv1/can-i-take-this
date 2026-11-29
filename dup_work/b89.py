# Batch 89: Japan Sudafed. Two official sources differ (consulate: prohibited; narcotics office list: <=10% excluded), the card now says so.
import json

TODAY = '2026-11-29'


def sub(path, old, new, count=1):
    raw = open(path, encoding='utf8', newline='').read()
    assert raw.count(old) == count, (path, old[:60], raw.count(old))
    open(path, 'w', encoding='utf8', newline='').write(raw.replace(old, new))


P = 'canitakethis.html'
raw = open(P, encoding='utf8', newline='').read()
start = raw.index("'Pseudoephedrine':{src:[NCD,LST]")
end = raw.index("\n'Codeine':nar(", start)
card = ("'Pseudoephedrine':{src:[{label:'Consulate-General of Japan in Miami \\u2014 bringing medication',url:'https://www.miami.us.emb-japan.go.jp/itpr_en/medication.html'},NCD,LST],"
        "tag:'Limit applies|Approval needed',head:'Check first \\u2014 official Japanese pages differ on Sudafed.',lines:["
        "'Japan\\u2019s consulate in Miami says medicines with pseudoephedrine, naming Actifed and Sudafed, are prohibited (page dated 1 October 2024).',"
        "'Japan\\u2019s narcotics office treats pseudoephedrine as a stimulants\\u2019 raw material that needs advance permission. Its list of 12 December 2024 excludes products that contain 10% or less.',"
        "'Do not rely on the brand name. Ask the Narcotics Control Department with your product label before you fly, or leave the medicine at home.',"
        "'If permission is needed: '+APPLY,CARRY]},")
open(P, 'w', encoding='utf8', newline='').write(raw[:start] + card + raw[end:])

sub('med_unique.json', 'depends on its strength, as the rule above explains.', 'is a point to settle before you fly, because the official pages above differ.')

B = 'build.js'
sub(B, '<strong>Japan</strong> &mdash; formulations over 10% pseudoephedrine are banned; lower-dose multi-symptom tablets are usually fine within a 2-month supply',
    '<strong>Japan</strong> &mdash; official pages differ: the Miami consulate says Sudafed is prohibited, while the narcotics office requires permission above 10% pseudoephedrine. Check before you pack it')
sub(B, 'are a different drug class and are accepted almost everywhere pseudoephedrine is restricted, including Japan, Mexico, South Korea, and most of the Middle East.',
    'are a different drug class, so the pseudoephedrine rules above do not cover them. Check the other ingredients on the label as well.')

R = json.load(open('seo_restore.json', encoding='utf8'))
old = R['/medication/sudafed/japan/']['d']
assert 'banned in Japan' in old
raw = open('seo_restore.json', encoding='utf8', newline='').read()
new = 'Japan’s official pages differ on Sudafed: a consulate says it is prohibited, the narcotics office asks permission above 10% pseudoephedrine.'
assert raw.count(old) == 1
open('seo_restore.json', 'w', encoding='utf8', newline='').write(raw.replace(old, new))

L = open('lastmod_overrides.json', encoding='utf8', newline='').read()
D = json.loads(L)
for u in ('/medication/sudafed/japan/', '/medication/into/japan/', '/blog/banned-medications-by-country-2026/'):
    D[u] = TODAY
nl = '\r\n' if '\r\n' in L else '\n'
open('lastmod_overrides.json', 'w', encoding='utf8', newline='').write(json.dumps(D, ensure_ascii=False, indent=1).replace('\n', nl) + (nl if L.endswith('\n') else ''))
print('b89 ok')
