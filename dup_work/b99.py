import json, re, io

def rd(p):
    return open(p, encoding='utf-8', newline='').read()
def wr(p, s):
    open(p, 'w', encoding='utf-8', newline='').write(s)
def sub(p, old, new, n=1):
    s = rd(p)
    assert s.count(old) == n, (p, old[:60], s.count(old))
    wr(p, s.replace(old, new))
def a(u, t):
    return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (u, t)

# ---- Estonia tobacco: EMTA gives air passengers 200 cigarettes (page updated 9 December 2026)
EMTA = 'https://www.emta.ee/en/private-client/consignments-travel-moving/travel/third-country-estonia'
F = 'country_tobacco.js'
sub(F, "'Latvia', 'Lithuania', 'Poland', 'Slovakia'];\nconst ALL_LOWER = ['Estonia', 'Romania'];",
       "'Latvia', 'Lithuania', 'Poland', 'Slovakia'];\nconst ALL_LOWER = ['Romania'];") if "'Slovakia'];\nconst ALL_LOWER" in rd(F) else sub(F, "const ALL_LOWER = ['Estonia', 'Romania'];", "const ALL_LOWER = ['Romania'];")
sub(F, "function kind(cn) { return ", "function kind(cn) { return cn === 'Estonia' ? 'ee' : ")
sub(F, "  if (k === 'higher') return [",
       "  if (k === 'ee') return ['200 cigarettes by air, 40 by land or sea (from outside the EU).', ['Arriving in Estonia by air from a non-EU country: up to 200 cigarettes, or 250 g of smoking tobacco.', 'By land or sea: up to 40 cigarettes, or 50 g of smoking tobacco.', 'Either way the Tax and Customs Board also lists 100 cigarillos or 50 cigars. You must be at least 18.', guide], 'warn'];\n  if (k === 'higher') return [")
sub(F, "  if (k === 'higher') {\n    tbl",
       "  if (k === 'ee') {\n"
       "    tbl = { head: ['Tobacco product', 'By air from outside the EU (one of)', 'By land or sea from outside the EU (one of)'], rows: [['Cigarettes', '200', '40'], ['Cigarillos', '100', '100'], ['Cigars', '50', '50'], ['Smoking tobacco', '250 g', '50 g']] };\n"
       "    lead = 'Estonia\\'s Tax and Customs Board allows travellers aged 18 or over arriving by air from outside the EU one of 200 cigarettes, 100 cigarillos, 50 cigars or 250 g of smoking tobacco. By land or sea the cigarette and smoking tobacco limits drop to 40 cigarettes and 50 g.';\n"
       "    ttl = cn + ' Tobacco Allowance 2026: 200 by Air, 40 by Land/Sea';\n"
       "    desc = 'Estonia tobacco allowance from outside the EU: 200 cigarettes by air, 40 by land or sea, age 18 and over (Estonian Tax and Customs Board).';\n"
       "  } else if (k === 'higher') {\n    tbl")
sub(F, "  if (CUP && CUP.faq) faq = CUP.faq.slice(0);",
       "  if (k === 'ee') faq = [\n"
       "    ['How many cigarettes can I bring into Estonia?', '200 by air and 40 by land or sea from outside the EU; at least 800 from another EU country.'],\n"
       "    ['How much tobacco can I bring into Estonia?', '250 g of smoking tobacco by air and 50 g by land or sea, from outside the EU.']\n"
       "  ].concat((CUP && CUP.faq) || []);\n"
       "  else if (CUP && CUP.faq) faq = CUP.faq.slice(0);")
sub(F, "'<div class=\"bd-src\"><div class=\"h\">✓ Official source</div><a href=\"' + SRC + '\" target=\"_blank\" rel=\"noopener noreferrer\">Your Europe: Alcohol, tobacco and excise duties</a></div></div>';",
       "'<div class=\"bd-src\"><div class=\"h\">✓ Official source</div><a href=\"' + (k === 'ee' ? '" + EMTA + "' : SRC) + '\" target=\"_blank\" rel=\"noopener noreferrer\">' + (k === 'ee' ? 'Estonian Tax and Customs Board: From a third country to Estonia' : 'Your Europe: Alcohol, tobacco and excise duties') + '</a></div></div>';")

F = 'canitakethis.html'
s = rd(F)
i = s.index('var CUST_DATA=')
j = s.index('"Estonia":{"alcohol"', i)
k = s.index('"tobacco":', j)
e = s.index('"warn"]', k) + len('"warn"]')
new = '"tobacco":' + json.dumps(["200 cigarettes by air, 40 by land or sea (from outside the EU).", ["Arriving in Estonia by air from a non-EU country: up to 200 cigarettes, or 250 g of smoking tobacco.", "By land or sea: up to 40 cigarettes, or 50 g of smoking tobacco.", "Either way the Tax and Customs Board also lists 100 cigarillos or 50 cigars. You must be at least 18.", "Between EU countries the guideline levels may not be lower than 800 cigarettes, 400 cigarillos, 200 cigars or 1 kg of tobacco."], "warn"], ensure_ascii=False, separators=(',', ':'))
wr(F, s[:k] + new + s[e:])

F = 'eu_master.js'
sub(F, "Eight member states apply the lower limit (40 cigarettes, 20 cigarillos, 10 cigars or 50 g) only to land and sea travellers, Estonia and Romania apply it to all travellers,",
       "Eight member states apply the lower limit (40 cigarettes, 20 cigarillos, 10 cigars or 50 g) only to land and sea travellers, Estonia does so for cigarettes and smoking tobacco, Romania applies it to all travellers,")
sub(F, "['Lower limit for all travellers', 'Estonia, Romania'],", "['Lower limit for all travellers', 'Romania'],")
sub(F, "'Bulgaria, Croatia, Greece, Hungary, Latvia, Lithuania, Poland, Slovakia'],", "'Bulgaria, Croatia, Estonia (cigarettes and smoking tobacco), Greece, Hungary, Latvia, Lithuania, Poland, Slovakia'],")
sub(F, "(all travellers in Estonia and Romania; land and sea travellers in Bulgaria, Croatia, Greece,", "(all travellers in Romania; land and sea travellers in Bulgaria, Croatia, Estonia, Greece,")
sub(F, "'Estonia and Romania for all travellers; Bulgaria, Croatia, Greece,", "'Romania for all travellers; Bulgaria, Croatia, Estonia, Greece,")
sub(F, "40 cigarettes in Estonia, Romania and by land or sea in 8 more.", "40 cigarettes in Romania and by land or sea in 9 more.")
sub(F, "for all travellers in Estonia and Romania and for land and sea travellers in eight other states.", "for all travellers in Romania and for land and sea travellers in nine other states.")

# ---- country main pages: own sourced facts
FCDO = lambda c, n: a('https://www.gov.uk/foreign-travel-advice/%s/entry-requirements' % c, 'UK government advice on %s' % n)
WTG = lambda c, n: a('https://www.worldtravelguide.net/guides/europe/%s/money-duty-free' % c, 'World Travel Guide: %s' % n)
HUB = {
 'latvia': [
  'Shopping abroad counts too: the State Revenue Service caps other goods bought outside the EU at €430 a person by air or sea, €300 by land and €285 for under-15s, leaving medicines, tobacco, alcohol and fuel out of the sum. Leave potatoes and dried beans from Nigeria behind, and note that a Latvian regulation of 1 December 2026 also bars listed farm, feed and food products from Russia and Belarus.',
  'Tobacco is 200 cigarettes by air but 40 overland or by sea. Plants need a phytosanitary certificate (pineapples, coconuts, durians, bananas and dates excepted). Schedule II or III medicines carried from a Schengen state need a certificate from that state’s authority; from elsewhere, 14 days’ supply needs no permit. Official: ' + a('https://www.vid.gov.lv/en/goods-personal-luggage', 'VID on personal luggage') + ' and ' + a('https://vid.gov.lv/en/food-products', 'VID on food') + '.'],
 'czechia': [
  'Flying into Prague, Prague Airport names what is restricted for non-EU arrivals: animals and animal goods, protected wildlife (CITES), weapons, ammunition and explosives, drugs, plant goods and financial instruments, with quantity limits on medicines, tobacco and drink. Coming from another EU state, the controls it lists are drugs, pets and CITES items.',
  'A Ministry of Health import permit is needed for addictive substances, plus the origin country’s export permit where required, unless Act 167/1998 exempts you. WHO lists no general e-cigarette ban. Official: ' + a('https://www.prg.aero/en/customs-clearance-arrivals', 'Prague Airport customs clearance') + '.'],
 'cyprus': [
  'Cyprus has a border inside the island: crossing the Green Line from the north, the Republic allows only 40 cigarettes a person, and goods over the limits can be confiscated and fined (' + FCDO('cyprus', 'Cyprus') + ', unofficial for Cyprus). At Larnaca and Paphos, other goods from outside the EU are duty free up to €430, or €175 under 15; tobacco and drink need you to be 17.',
  'Fresh fruit and flowers are prohibited according to the airport operator; infant milk and food are the dairy exception if packaged, unopened and not needing a fridge. Visitors with internationally controlled medicines need a permit from the Pharmaceutical Services inspection department. Official: ' + a('https://www.mof.gov.cy/mof/customs/customs.nsf/All/D8E0334067181B47C22572BF002DF37C', 'Cyprus Customs allowances') + ' and ' + a('https://www.hermesairports.com/prepare-your-journey/fly-in/customs-allowance', 'Hermes Airports') + '.'],
 'greece': [
  'Think about the trip home: taking antiquities out of Greece is prohibited without express permission from the Archaeological Service in Athens, and offenders are prosecuted. Bringing things in, soil, plants and some animals are restricted, and firearms, explosives and drugs are tightly controlled. Unofficial guidance: ' + WTG('greece', 'Greece') + '.',
  'By land or sea only 40 cigarettes are duty free, against 200 by air. Cash from €10,000 must be declared and a wrong declaration is penalised. Medicine certificates for Schengen residents come from the national authority, last at most 30 days and cover one drug each.'],
 'lithuania': [
  'Fireworks, weapons, ammunition, plants and cultural objects are restricted and may need a permit, while ivory and some protected leathers are banned. Historic cultural items cannot leave the country without authorisation (unofficial guidance: ' + WTG('lithuania', 'Lithuania') + '). Driving in? Lithuania restricts vehicles with Russian number plates, says the ' + FCDO('lithuania', 'Lithuania') + '.',
  'Lithuanian customs gives these as examples of narcotic medicines: buprenorphine, fentanyl, methadone, morphine, pethidine and tramadol. Its psychotropic examples are alprazolam, diazepam, clonazepam, lorazepam, zolpidem, phenobarbital and higher-dose codeine; Adderall is not named. Cigarettes: 40 by road or sea, 200 by air.'],
 'finland': [
  'Some ordinary-looking kit is banned: electric-shock batons, radar detectors, knuckle dusters and stiletto blades, as are pirated goods and apple or pear plants from Russia. Laser pointers, pot plants and nursery stock are restricted. Unofficial guidance: ' + WTG('finland', 'Finland') + '.',
  'Sleep, anxiety and other psychotropic medicines count as narcotics here: up to 30 days’ supply from a Schengen country, with a pharmacy Schengen certificate, but only 14 days’ from outside it.'],
 'estonia': [
  'Do not pack flick knives, brass knuckles or electric-shock weapons: the Tax and Customs Board bans them at the border along with narcotics and radioactive items. Other goods from outside the EU are duty free up to €430 by air or sea and €300 overland. Cigarettes are 200 by air but 40 by land or sea, from age 18.',
  'Ordinary medicines need no authorisation up to ten different products, five retail packs of each. A narcotic or psychotropic one is limited to a single pack (30 units or 25 ml) with a doctor’s notice or prescription copy; more, up to 30 days, needs the State Agency of Medicines. Official: ' + a(EMTA, 'EMTA on arrivals') + ' and ' + a('https://www.emta.ee/en/private-client/consignments-travel-moving/travel/prohibited-and-restricted-goods', 'EMTA on banned goods') + '.'],
}
F = 'country_unique.json'
s = rd(F)
d = json.loads(s)
for c, p in HUB.items():
    d['hub'][c]['p'] = p
out = json.dumps(d, ensure_ascii=False, separators=(',', ':'))
wr(F, out + ('\n' if s.endswith('\n') else ''))

# ---- ladder log + lastmod
R = '21 December 2026'
LOG = {
 'latvia': (['https://www.vid.gov.lv/en/goods-personal-luggage', 'https://vid.gov.lv/en/food-products'], []),
 'czechia': (['https://www.prg.aero/en/customs-clearance-arrivals'], []),
 'cyprus': (['https://www.mof.gov.cy/mof/customs/customs.nsf/All/D8E0334067181B47C22572BF002DF37C', 'https://www.hermesairports.com/prepare-your-journey/fly-in/customs-allowance'], ['https://www.gov.uk/foreign-travel-advice/cyprus/entry-requirements']),
 'greece': ([], ['https://www.worldtravelguide.net/guides/europe/greece/money-duty-free']),
 'lithuania': ([], ['https://www.worldtravelguide.net/guides/europe/lithuania/money-duty-free', 'https://www.gov.uk/foreign-travel-advice/lithuania/entry-requirements']),
 'finland': ([], ['https://www.worldtravelguide.net/guides/europe/finland/money-duty-free']),
 'estonia': ([EMTA, 'https://www.emta.ee/en/private-client/consignments-travel-moving/travel/prohibited-and-restricted-goods'], []),
}
s = rd('ladder_log.json').rstrip()
assert s.endswith('}')
have = json.loads(s)
for c, (off, rel) in LOG.items():
    key = 'country/' + c
    if key in have:
        print('log key exists', key)
        continue
    e = {'official': ['read %s: %s' % (R, u) for u in off], 'reliable': ['read %s: %s' % (R, u) for u in rel], 'other': [], 'date': '2026-12-21'}
    s = s[:-1].rstrip() + ',\n  ' + json.dumps(key) + ': ' + json.dumps(e, indent=2).replace('\n', '\n  ') + '\n}'
json.loads(s)
wr('ladder_log.json', s)

s = rd('lastmod_overrides.json')
nl = '\r\n' if '\r\n' in s else '\n'
urls = ['/country/%s/' % c for c in HUB] + ['/country/estonia/tobacco/', '/country/european-union/tobacco/']
m = json.loads(s)
for u in urls:
    if u in m:
        s = re.sub(r'("%s": ")[0-9-]+(")' % re.escape(u), r'\g<1>2026-12-21\g<2>', s)
    else:
        s = s.rstrip()[:-1].rstrip() + ',' + nl + ' "%s": "2026-12-21"' % u + nl + '}' + nl
json.loads(s)
wr('lastmod_overrides.json', s)
print('ok')
