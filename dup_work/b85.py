# Batch 12: answer cards and filler text that contradicted the sourced rule
import json
import re


def readf(p):
    s = open(p, encoding='utf8', newline='').read()
    return s, ('\r\n' if '\r\n' in s else '\n')


# 1. home app and airline pages: power bank and alcohol cards
p = 'canitakethis.html'
s, nl = readf(p)


def sub(a, b, n=1):
    global s
    a, b = a.replace('\n', nl), b.replace('\n', nl)
    assert s.count(a) == n, (a[:70], s.count(a))
    s = s.replace(a, b)


CRONICA = 'https://www.cronica.com.mx/tendencias/2026/10/22/viajas-con-tu-power-bank-en-el-aicm-estas-son-las-reglas-que-debes-cumplir-para-poder-llevar-una-bateria-externa-en-el-aeropuerto/'
ICAO = 'https://www.icao.int/news/new-power-bank-restrictions-will-safeguard-international-aviation'
POWER = {
    'Azul': {"n": "2", "wh": 160, "use": "partial", "chk": "17 November 2026",
             "limit": "Max 2 power banks in carry-on. Up to 100 Wh allowed; 100-160 Wh needs Azul's prior authorisation; above 160 Wh prohibited.",
             "mid": "Allowed only with Azul's prior authorisation, in carry-on.",
             "note": "No recharging from the aircraft sockets; Azul recommends not using it during the flight.",
             "keep": "Carry-on only, never checked.", "url": "https://voeazul.com.br/us/en/your-trip/plan/luggage/carry-on-and-personal-luggage"},
    'Royal Air Maroc': {"n": "2", "wh": 160, "use": "partial", "chk": "22 November 2026",
                        "limit": "Max 2 power banks in the cabin. The page states no Wh limit.",
                        "mid": "The page states no Wh limit, so ask Royal Air Maroc about a 100-160 Wh bank.",
                        "note": "Power banks may not be recharged during the flight.", "keep": "Lithium batteries go in carry-on only.",
                        "url": "https://www.royalairmaroc.com/us-en/baggage-information"},
    'Kuwait Airways': {"n": "", "wh": 160, "use": "partial", "chk": "23 November 2026",
                       "limit": "Up to 100 Wh allowed in carry-on; 101-160 Wh spares limited to two.",
                       "mid": "101-160 Wh: carry-on only, spares limited to two (Kuwait Airways FAQ).",
                       "note": "The ICAO standard of 27 March 2026 limits passengers to two power banks and bans recharging in flight.",
                       "keep": "Never in checked baggage.", "url": "https://www.kuwaitairways.com/Documents/pdf/Airline_passengers_and_batteries.pdf"},
    'Kenya Airways': {"n": "2", "wh": 100, "use": "partial", "chk": "22 November 2026",
                      "limit": "Two power banks per passenger under the ICAO standard of 27 March 2026.",
                      "note": "The same standard bans recharging a power bank in flight.",
                      "keep": "Kenya Airways' own page states no power bank rule: ask before you fly.",
                      "mid": "Kenya Airways publishes no limit for 100-160 Wh banks. Ask before you fly.", "url": ICAO,
                      "label": "Unofficial source: ICAO — New power bank restrictions (27 March 2026)", "un": True},
    'Aeromexico': {"n": "2", "wh": 160, "use": "ban", "chk": "28 November 2026",
                   "limit": "Two power banks up to 100 Wh, in carry-on only, per a 2026 news report.",
                   "mid": "The report gives two of 100-160 Wh with the airline's prior approval.",
                   "note": "The report says no recharging on board and no charging devices from it.",
                   "keep": "Aeromexico's own pages did not load: confirm with the airline.", "url": CRONICA,
                   "label": "Unofficial source: La Crónica — power bank rules at Mexico City airport (2026)", "un": True},
}
i = s.index('var POWER_RULES=') + len('var POWER_RULES=')
rules, end = json.JSONDecoder().raw_decode(s, i)
for k, v in POWER.items():
    assert k not in rules, k
    rules[k] = v
s = s[:i] + json.dumps(rules, ensure_ascii=False, separators=(',', ':')) + s[end:]

sub("        var psrc='From '+airline+\"'s own published rules, checked \"+",
    "        var psrc=(PR.un?'Not taken from '+airline+\"'s own pages, checked \":'From '+airline+\"'s own published rules, checked \")+")
sub("r.source={label:airline+' power bank rules',url:PR.url};", "r.source={label:PR.label||airline+' power bank rules',url:PR.url};")

i = s.index('var ALC_RULES=') + len('var ALC_RULES=')
alc, end = json.JSONDecoder().raw_decode(s, i)
alc['Thai Airways'] = {"label": "Thai Airways — Dangerous Goods & Prohibited Items (Thailand)", "url": "https://www.thaiairways.com/en-th/content/baggage/dangerous-goods/", "chk": "8 October 2026",
                       "h": ["warn", "Yes - 1 litre in total.", ["24% to 70%: retail packaging, containers of 1 L or less, 1 L per person.", "This is the Thailand version of the page: check the one for your departure country."]]}
alc['Azul'] = {"label": "Azul — Checked luggage", "url": "https://voeazul.com.br/us/en/your-trip/plan/luggage/checked-luggage", "chk": "17 November 2026",
               "h": ["go", "Yes - in sealed bottles to 1 litre.", ["Factory sealed, 1 litre or less each.", "Below 24%: unlimited. 24% to 70%: up to 5 bottles. Above 70%: prohibited."]]}
alc['Etihad'] = {"label": "Etihad — Prohibited items", "url": "https://www.etihad.com/en/help/baggage-information/prohibited-items", "chk": "22 November 2026",
                 "h": ["go", "Yes - up to 70% in checked bags.", ["Above 70% is not permitted.", "Etihad's page states no litre limit for drinks up to 70%; the usual airline limit is 5 L for 24% to 70%."]]}
alc['LATAM'] = {"label": "LATAM — Alcoholic beverages", "url": "https://www.latamairlines.com/us/en/help-center/faq/baggage/restricted-articles/alcoholic-beverages", "chk": "18 October 2026",
                "c": ["warn", "Domestic flights only.", ["Domestic flights: up to 5 L of drinks from 24% to 70% in the cabin.", "International flights: containers of 100 ml or less, inside the 1-litre bag."]], "big": True}
s = s[:i] + json.dumps(alc, ensure_ascii=False, separators=(',', ':')) + s[end:]
sub("(carry&&A.small&&ml!==null&&ml>100))return null;", "(carry&&A.small&&ml!==null&&ml>100)||(carry&&A.big&&!(ml>100)))return null;")
open(p, 'w', encoding='utf8', newline='').write(s)

# 2. EU cash and alcohol cards: the EU rule has an official source
p = 'build.js'
s, nl = readf(p)
sub("if(o.canonical&&o.cat&&EUM.isEU(cn)&&EUM.src&&EUM.src(o.cat))v=",
    "if(o.cat&&EUM.isEU(cn)&&EUM.src&&EUM.src(o.cat)&&(o.canonical||(o.mode==='cat'&&!(v.source&&(v.source.length||v.source.url)))))v=")
open(p, 'w', encoding='utf8', newline='').write(s)

# 3. airline power pages: sources behind the two unofficial cards
p = 'topics_new.json'
raw, nl = readf(p)
t = json.loads(raw)
am = t['Aeromexico']['power']
am['sources'] = [[CRONICA, 'Unofficial source: La Crónica de Hoy &mdash; power bank rules at Mexico City airport (22 October 2026)']] + am['sources']
am['checked'] = '28 November 2026'
am['answer'] = "Aeromexico's pages did not load. A news report of 22 October 2026 on Mexico City airport says power banks go in the cabin only, two per person up to 100 Wh and two from 100 to 160 Wh with the airline's approval, with no recharging on board. An older airport guide adds that lithium batteries are banned from checked baggage on flights to the United States."
kq = t['Kenya Airways']['power']
kq['unofficial'] = True
print('KQ sources', json.dumps(kq['sources'], ensure_ascii=False))
ind = 1 if re.match(r'\{\r?\n "', raw) else (2 if re.match(r'\{\r?\n  "', raw) else None)
out = json.dumps(t, ensure_ascii=False, indent=ind, separators=None if ind else (',', ':'))
open(p, 'w', encoding='utf8', newline='').write(out.replace('\n', nl) + (nl if raw.endswith('\n') else ''))

# 4. country sections that contradicted their card
p = 'country_unique.json'
raw, nl = readf(p)
u = json.loads(raw)


def rep(cat, c, old, new):
    e = u[cat][c]
    for x in [e] + e.get('more', []):
        for k, para in enumerate(x.get('p', [])):
            if old in para:
                x['p'][k] = para.replace(old, new)
                return
    raise AssertionError((cat, c, old[:60]))


def cut(cat, c, start, new):
    e = u[cat][c]
    for x in [e] + e.get('more', []):
        for k, para in enumerate(x.get('p', [])):
            j = para.find(start)
            if j >= 0:
                x['p'][k] = para[:j] + new
                return
    raise AssertionError((cat, c, start[:60]))


rep('tobacco', 'romania', '200 pieces, when entering or leaving Romania.',
    "200 pieces, when entering or leaving Romania. That is a declaration figure on an airline page, not the duty-free allowance, which is lower on the card.")
rep('tobacco', 'romania', "Neither page is the customs authority's, so confirm with Romanian customs.",
    "That conflicts with the EU's Your Europe page, read again 28 November 2026, which says Romania applies the lower limit of 40 cigarettes to all travellers, so plan on 40 and confirm with Romanian customs.")
cut('tobacco', 'kuwait', 'So this section applies the general rule',
    "The figure to plan on is the card's 400 cigarettes, inside the exemption for personal effects and gifts; confirm it with Kuwait Customs.")
cut('tobacco', 'malaysia', 'So this section applies the general rule',
    "The card shows no duty-free amount, so do not count on one: declare the tobacco you carry and ask the Royal Malaysian Customs Department what is charged and from what age.")
cut('alcohol', 'maldives', 'Most countries cap duty-free alcohol',
    "That agrees with the card: do not bring any alcohol into Maldives, including bottles bought on the way.")
cut('alcohol', 'saudi-arabia', 'Airport duty-free shops sell',
    "That agrees with the card: there is no allowance, so do not bring alcohol, including bottles bought duty-free on the way. ZATCA is the Saudi customs authority.")
cut('alcohol', 'nigeria', 'A small allowance per adult is the norm',
    "Going by that advice, do not choose sparkling wine for the wine bottle on the card. The Nigeria Customs Service sets the allowance for Nigeria.")
cut('plants', 'cuba', 'The worldwide norm is',
    "That agrees with the card: do not pack fresh produce, plants, seeds or soil for Cuba. Ask the Cuban customs service (Aduana General) about any exception.")
cut('cash', 'russia', 'Carrying money across a border is never banned',
    "The card adds that the Russian customs page reports a temporary ban, since 2 March 2022, on taking more than US$10,000 in foreign cash out of the country. For Russia, follow the card and confirm with the Russian Federal Customs Service.")
cut('cash', 'malaysia', 'Carrying money across a border is never banned',
    "For Malaysia, follow the card, including the written approval for ringgit above the limit, and confirm with the Royal Malaysian Customs Department.")

# those sections no longer apply a general rule: say what they hold
for cat, c in [('tobacco', 'kuwait'), ('tobacco', 'malaysia'), ('alcohol', 'maldives'), ('alcohol', 'saudi-arabia'), ('alcohol', 'nigeria'), ('plants', 'cuba'), ('cash', 'russia'), ('cash', 'malaysia')]:
    for x in [u[cat][c]] + u[cat][c].get('more', []):
        if x['h'].endswith(': the card, an unofficial source and the general rule'):
            x['h'] = x['h'].replace(': the card, an unofficial source and the general rule', ': the card checked against other advice')
            x['src'] = x['src'].replace(' Global rule applied, unofficial.', ' Unofficial.')

# these eight said the card came from the WHO profile and that no figure exists; the card is from another source
for c in ['argentina', 'australia', 'bahrain', 'dominican-republic', 'iceland', 'lithuania', 'new-zealand', 'switzerland']:
    e = u['vape'][c]
    assert 'general rule' in e['h'] and not e.get('more'), c
    del u['vape'][c]
out = json.dumps(u, ensure_ascii=False, separators=(',', ':'))
if raw.count('\n') > 5:
    ind = 1 if re.match(r'\{\r?\n "', raw) else 2
    out = json.dumps(u, ensure_ascii=False, indent=ind).replace('\n', nl)
open(p, 'w', encoding='utf8', newline='').write(out + (nl if raw.endswith('\n') else ''))

# 5. dates and ladder log
D = '2026-11-28'
EU_CASH = ['austria', 'croatia', 'cyprus', 'czechia', 'denmark', 'estonia', 'greece', 'hungary', 'ireland', 'latvia', 'luxembourg', 'malta', 'netherlands', 'portugal', 'slovakia', 'slovenia', 'sweden']
PAGES = ['airline/%s/power-bank' % a for a in ['azul', 'royal-air-maroc', 'kuwait-airways', 'kenya-airways', 'aeromexico']]
PAGES += ['airline/%s/alcohol' % a for a in ['thai-airways', 'azul', 'latam']]
PAGES += ['country/%s/cash' % c for c in EU_CASH + ['russia', 'malaysia']]
PAGES += ['country/%s/alcohol' % c for c in ['malta', 'slovakia', 'maldives', 'saudi-arabia', 'nigeria']]
PAGES += ['country/%s/tobacco' % c for c in ['romania', 'kuwait', 'malaysia']] + ['country/cuba/plants-seeds']
PAGES += ['country/%s/vaping' % c for c in ['argentina', 'australia', 'bahrain', 'dominican-republic', 'iceland', 'lithuania', 'new-zealand', 'switzerland']]
import os
PAGES = [k for k in PAGES if os.path.exists(k + '/index.html')]
l = json.load(open('ladder_log.json', encoding='utf8'))
for k in PAGES:
    x = l.get(k) or {}
    un = k in ('airline/kenya-airways/power-bank', 'airline/aeromexico/power-bank')
    x.setdefault('reliable' if un else 'official', []).append('read 2026-11-28: card and page text aligned')
    if un:
        x.setdefault('official', []).append('airline page states no rule or did not load')
    x['date'] = D
    l[k] = x
open('ladder_log.json', 'w', encoding='utf8', newline='').write(json.dumps(l, ensure_ascii=False, indent=1))
raw = open('lastmod_overrides.json', encoding='utf8', newline='').read()
ov = json.loads(raw)
for k in PAGES:
    ov['/' + k + '/'] = D
out = json.dumps(ov, indent=1)
open('lastmod_overrides.json', 'w', encoding='utf8', newline='').write(out.replace('\n', '\r\n') if '\r\n' in raw else out + ('\n' if raw.endswith('\n') else ''))
print('ok', len(PAGES))
