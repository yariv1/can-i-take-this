# Batch 13: two Japan medication cards (CBD rule outdated since December 2024, Vicks inhaler left unverified)
import json
import re

MHLW = 'https://www.mhlw.go.jp/stf/newpage_43079.html'
NCDCBD = 'https://www.ncd.mhlw.go.jp/cbd.html'
BROCH = 'https://www.customs.go.jp/english/passenger/brochure/cannabis.pdf'
MIA = 'https://www.miami.us.emb-japan.go.jp/itpr_en/medication.html'
QAPDF = 'https://kouseikyoku.mhlw.go.jp/chugokushikoku/gyomu/bu_ka/iji/documents/qa.pdf'


def js(o):
    return json.dumps(o, ensure_ascii=False)


p = 'canitakethis.html'
s = open(p, encoding='utf8', newline='').read()
nl = '\r\n' if '\r\n' in s else '\n'
a = s.index('/*MED_VER_V1*/var MED_VER={Japan:(function(){')
i = s.index("'Cannabidiol':{", a)
j = s.index(nl, i)
old = s[i:j]
assert 'Cannabis products cannot be imported' in old and old.rstrip().endswith('},'), old[:120]
cbd = {
    "src": [{"label": "Japan MHLW — THC limits for cannabis-derived products (in Japanese)", "url": MHLW},
            {"label": "Japan MHLW Narcotics Control Department — importing CBD products (in Japanese)", "url": NCDCBD},
            {"label": "Japan Customs: prohibition of the import of cannabis and its products", "url": BROCH}],
    "tag": "Depends",
    "head": "Only if its THC is within Japan’s limits.",
    "lines": [
        "Since 12 December 2024, a product with more Δ9-THC than the limit counts as a narcotic: 10 ppm for oils and powders, 0.1 ppm for water-based liquids, 1 ppm for other products.",
        "You can ask the Narcotics Control Department to check a lab analysis before you travel (CHECKCBD@mhlw.go.jp). Customs can still test the product.",
        "Products containing CBN have been banned as designated drugs since 1 June 2026.",
        "Importing cannabis carries up to 7 years in prison."]}
vicks = {
    "src": [{"label": "Consulate-General of Japan in Miami — bringing medication", "url": MIA},
            {"label": "Japan health bureau — Q&A on bringing prescription medicines", "url": QAPDF}],
    "head": "Do not pack it - Japan prohibits it.",
    "lines": [
        "Japan’s consulate in Miami lists Vicks inhalers among medicines with stimulants that are prohibited in Japan.",
        "A health bureau Q&A says nobody may bring a medicine containing methamphetamine; the inhaler’s levomethamphetamine is a form of it.",
        "Check the ingredients of any other nasal inhaler before you pack it."]}
new = "'Cannabidiol':" + js(cbd) + "," + nl + "'Levomethamphetamine':" + js(vicks) + ","
end = s.index('};})(),Australia', a)
assert "'Levomethamphetamine'" not in s[a:end]
s = s[:i] + new + s[j:]
open(p, 'w', encoding='utf8', newline='').write(s)

p = 'med_unique.json'
raw = open(p, encoding='utf8', newline='').read()
nl = '\r\n' if '\r\n' in raw else '\n'
m = json.loads(raw)
assert 'mature stalk' in m['cbd-oil']['japan']
m['cbd-oil']['japan'] = ("Japan judges a CBD product by its Δ9-THC content, a rule in force since 12 December 2024. The health ministry treats anything above the limit as a narcotic: 10 ppm in oils and powders, 0.1 ppm in water-based liquids, and 1 ppm in everything else, a group that includes sweets, tablets, creams and e-cigarette products. "
                         "The Narcotics Control Department will look at a product's lab analysis before you travel, but that check is optional and does not exempt the product from customs testing. Pack only a product whose analysis shows it is within the limit.")
m['vicks-inhaler']['japan'] = ("Japan's consulate-general in Miami names Vicks inhalers among the medicines containing stimulants that are prohibited in Japan. A question-and-answer sheet from a Japanese health bureau adds that nobody may bring in a medicine containing methamphetamine, and that doing so can lead to arrest. "
                               "Leave the inhaler at home and read the ingredient list of any replacement before you fly.")
ind = None
if raw.count('\n') > 5:
    ind = 1 if re.match(r'\{\r?\n "', raw) else 2
out = json.dumps(m, ensure_ascii=False, indent=ind, separators=None if ind else ((',', ':') if '":"' in raw[:400] else (', ', ': ')))
open(p, 'w', encoding='utf8', newline='').write(out.replace('\n', nl) + (nl if raw.endswith('\n') else ''))

D = '2026-11-28'
PAGES = ['medication/cbd-oil/japan', 'medication/vicks-inhaler/japan', 'medication/into/japan']
l = json.load(open('ladder_log.json', encoding='utf8'))
for k in PAGES:
    x = l.get(k) or {}
    x.setdefault('official', []).append('read 2026-11-28: ' + ' ; '.join([MHLW, NCDCBD] if 'cbd' in k else [MIA, QAPDF] if 'vicks' in k else [MHLW, MIA]))
    x['date'] = D
    l[k] = x
open('ladder_log.json', 'w', encoding='utf8', newline='').write(json.dumps(l, ensure_ascii=False, indent=1))
raw = open('lastmod_overrides.json', encoding='utf8', newline='').read()
ov = json.loads(raw)
for k in PAGES:
    ov['/' + k + '/'] = D
out = json.dumps(ov, indent=1)
open('lastmod_overrides.json', 'w', encoding='utf8', newline='').write(out.replace('\n', '\r\n') if '\r\n' in raw else out + ('\n' if raw.endswith('\n') else ''))
print('ok')
