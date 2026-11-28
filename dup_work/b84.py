# Batch 11 (28 November 2026): sourced sections for the next most duplicated pages; Dominican vaping card updated for the 2026 law
import json

D = '2026-11-28'
R = 'read 28 November 2026'


def load(p):
    raw = open(p, encoding='utf8', newline='').read()
    return raw, json.loads(raw)


def save(p, raw, obj, **kw):
    out = json.dumps(obj, ensure_ascii=False, **kw)
    if '\r\n' in raw:
        out = out.replace('\n', '\r\n')
    open(p, 'w', encoding='utf8', newline='').write(out + (('\r\n' if '\r\n' in raw else '\n') if raw.endswith('\n') else ''))


def link(url, label):
    return '<a href="' + url + '" target="_blank" rel="noopener">' + label + '</a>'


# ================= vaping
vraw, v = load('vape_extra.json')


def vsec(code, h, p, items, src=None, faq=None):
    e = v[code]
    e['sections'].insert(0, {"h": h, "p": p, "list": items})
    if src:
        e['src'] = [src] + e['src']
    if faq:
        e['faq'] = e.get('faq', []) + [faq]


ISU = 'https://www.ministryoffinance.is/library/04-Legislation/Act%20on%20electronic%20cigarettes%20and%20refill%20containers%20for%20electronic%20cigarettes%20No%2087%202018%20-%20Copy%20(1).pdf'
vsec('IS', '🏔️ Where Iceland’s law forbids using an e-cigarette',
     'Official source read 28 November 2026: Act No. 87/2018 on nicotine products and electronic cigarettes, English translation published by the Icelandic government, articles 8 and 12.',
     ['No use in the service areas of public institutions and non-governmental organisations.',
      'No use in nursery, junior and senior schools, other places of education, or premises for the care, sport and leisure of children and young people.',
      'No use in healthcare facilities, apart from residents’ rooms in nursing homes and homes for the elderly, or in public transport vehicles.',
      'Nicotine liquid may be sold only at up to 20 mg/ml.'],
     [ISU, 'Government of Iceland: Act No. 87/2018 (English translation, PDF)'],
     ['Can I vape on an Icelandic bus?', 'No. The act bans using e-cigarettes in public transport vehicles.'])
CNN = 'http://www.chinanews.com.cn/cj/2022/11-23/9900648.shtml'
vsec('CN', '🧳 Carrying vapes between places inside China',
     'Unofficial source (news report): China News Service, 23 November 2022, on a State Tobacco Monopoly Administration notice, in Chinese, translated by us; read 28 November 2026.',
     ['Each person may carry at most 6 vaping devices on one trip between places.',
      'Cartridges are limited to 90, and so are combined cartridge-and-device products, disposables included.',
      'E-liquid and nicotine are limited to 180 ml.',
      'These are the limits for domestic travel: the much lower declaration figures for arriving from abroad are set out below.',
      'Source: ' + link(CNN, 'China News Service: limits on carrying e-cigarettes (in Chinese)')],
     faq=['How many pods can I take on a domestic trip in China?', 'A 2022 report of the tobacco administration’s notice gives 90 per person per trip, within limits of 6 devices and 180 ml of liquid.'])
ITU = 'https://www.ateneosicuro.unifi.it/upload/sub/pdf/divieto_fumo_normativa/d--lgs--12-gennaio-2016-n--6.pdf'
vsec('IT', '🪪 Buying vapes in Italy: age checks and fines',
     'Official text read 28 November 2026: Legislative Decree No. 6 of 12 January 2016, in a copy of the Health Ministry database printout hosted by the University of Florence, in Italian, translated by us.',
     ['Sellers of e-cigarettes or nicotine refills must ask for identity papers unless the buyer is obviously an adult.',
      'Selling or supplying them to anyone under 18 carries a fine of €500 to €3,000 and a 15-day suspension of the trading licence.',
      'A repeat offence raises the fine to €1,000 to €8,000 and costs the licence.'],
     [ITU, 'Legislative Decree 6/2016 (copy, in Italian)'],
     ['Will an Italian shop ask for ID before selling a vape?', 'Yes, unless you are obviously an adult: the decree requires an identity document.'])
KHX = 'https://english.news.cn/20261007/0249d4846a854f2f9fc581934251fe36/c.html'
vsec('KH', '📢 October 2026: Cambodia orders stricter enforcement',
     'Unofficial source (news agency): Xinhua, 7 October 2026, read 28 November 2026.',
     ['Prime Minister Hun Manet said vaping was rising, especially among teenagers, and told authorities to enforce the import ban strictly.',
      'The report says Cambodia has prohibited importing, selling and using e-cigarettes and shisha since 2014.',
      'He also directed a complete ban on vaping in and around public and private schools, teacher training institutions, dormitories, community learning centres, gyms and sports facilities.',
      'Source: ' + link(KHX, 'Xinhua: Cambodian PM raises concerns over e-cigarette use')])
DOL = 'https://dgii.gov.do/legislacion/leyesTributarias/Documents/Codigo%20Tributario%20y%20Leyes%20que%20lo%20modifican%20y%20complementan/30-26.pdf'
DON = 'https://eldinero.com.do/368352/vapes-y-hookahs-solo-podran-ser-traidos-por-importadores-autorizados/'
vsec('DO', '⚖️ Law 30-26: who may bring vapes into the Dominican Republic',
     'Official source read 28 November 2026: Law 30-26, articles 43 and 44, on the tax directorate’s site (in Spanish, translated by us). The news report cited is unofficial and was written about the bill.',
     ['The law adds e-cigarettes, vaporisers and their liquids to the goods that may not be imported unless the importer has registered with the tax administration and posted a bond.',
      'The wording we read names no exception for travellers.',
      'It also sets a 55% excise tax on the retail price of devices and liquids, with or without nicotine.',
      'El Dinero reported on 15 June 2026, while it was still a bill, that personal vapes travellers could until then bring freely would be held at ports and airports.',
      'Source for the report: ' + link(DON, 'El Dinero: vapes only through authorised importers')],
     [DOL, 'DGII: Law 30-26 (in Spanish, PDF)'],
     ['Can a tourist bring a personal vape to the Dominican Republic now?', 'Law 30-26 lets only registered importers bring vapes in, and the text we read names no traveller exception, so ask Dominican customs before you pack one.'])
do_travel = 'A 2026 law lets only registered importers bring vapes into the Dominican Republic, and the text we read names no traveller exception.'
v['DO']['travel'] = do_travel + ' Ask Dominican customs before you pack one.'
v['DO']['lead'] = "WHO’s profile lists no general ban on e-cigarettes in the Dominican Republic, but Law 30-26 of 2026 lets only registered importers bring them in."
v['DO']['ttl'] = "Vaping in Dominican Republic 2026: Import Rules"
v['DO']['desc'] = "Vaping in the Dominican Republic: a 2026 law lets only registered importers bring vapes in and names no traveller exception. Ask customs first."
v['DO']['card'] = {"status": "warn", "head": "Import rules changed in 2026: check customs.", "lines": [do_travel, "Ask Dominican customs before you pack one."]}
BGN = 'https://www.generationsanstabac.org/en/actualites/la-bulgarie-interdira-les-cigarettes-electroniques-jetables/'
vsec('BG', '🔋 Bulgaria’s ban on disposable vapes',
     'Unofficial source (news from the French anti-tobacco committee’s site, Génération Sans Tabac), read 28 November 2026.',
     ['Bulgaria adopted a ban on selling and distributing disposable e-cigarettes at the end of June 2025; it was published on 4 July 2025.',
      'Its start depended on the European Commission’s review, and the report says the Commission found the ban justified, necessary and proportionate.',
      'The measure concerns sale and distribution; the report gives no rule for a device a visitor already carries.',
      'Source: ' + link(BGN, 'Génération Sans Tabac: Bulgaria will ban disposable e-cigarettes')])
CYF = 'https://www.naac.org.cy/el/faq-en'
vsec('CY', '🚌 Cyprus counts vaping under its smoking ban',
     'Official source read 28 November 2026: the Cyprus National Addictions Authority’s questions and answers on the 2017 smoking control law.',
     ['The ban expressly covers e-cigarette use, so it applies in workplaces, shops, cafés, bars, restaurants, cinemas, museums, airports and ports.',
      'Specialist vape shops may let customers test devices.',
      'Supplying an e-cigarette to a minor is prohibited, as is advertising them.'],
     [CYF, 'Cyprus National Addictions Authority: smoking law FAQ'],
     ['Can I vape in a café in Cyprus?', 'No. The addictions authority says the ban includes e-cigarette use, and cafés are among the non-smoking areas.'])
save('vape_extra.json', vraw, v, indent=1)

# ================= country sections
uraw, u = load('country_unique.json')


def more(cat, c, h, p, src, url, label):
    u[cat][c].setdefault('more', []).append({"h": h, "p": p, "src": src, "side": True, "link": [url, label]})


more('tobacco', 'cyprus', 'Cars, school grounds and fines: Cyprus’s smoking ban',
     ['Smoking is banned on public transport, including taxis, and in a private car carrying anyone under 18. The ban also reaches the outdoor grounds of pre-primary, primary and secondary schools, and hospital grounds outside designated spots.',
      'An authorised officer can offer an out-of-court fine; the Health Service Supervisor may impose an administrative fine of up to €850, and a conviction carries up to €2,000, up to six months in prison, or both.'],
     'Official source read 28 November 2026: Cyprus National Addictions Authority, questions and answers on the 2017 smoking control law.',
     CYF, 'Cyprus National Addictions Authority: smoking law FAQ')
ATU = 'https://www.bmf.gv.at/themen/zoll/reise/einfuhrverbote-einfuhrbeschraenkungen/artenschutzrechtliche-beschraenkungen-tiere-pflanzen.html'
more('plants', 'austria', 'Orchids, cacti and other protected plants: papers at both ends',
     ['Austrian customs says that for goods covered by the Washington convention or EU species rules you must show the required species protection documents. It tells buyers of orchids or cacti that papers are needed both to take them out of the holiday country and to bring them into Austria.',
      'The few exemptions apply only to items in your own luggage or in a move of home; an online order sent by post always needs documents. Ask the federal environment ministry before you travel.'],
     'Official source read 28 November 2026: Austrian Finance Ministry (customs), species protection restrictions for animals and plants, in German, translated by us.',
     ATU, 'BMF Austria: species protection at the border (in German)')
ESC = 'https://sede.agenciatributaria.gob.es/Sede/en_gb/viajeros-trabajadores-desplazados-fronterizos/viajeros/especies-amenazadas-flora-fauna-cites.html'
more('plants', 'spain', 'Protected species at Spanish customs: ask for the permit first',
     ['The Tax Agency says permits or notifications for specimens covered by the CITES convention must be presented at customs, and an import permit for species in Annexes A or B of the EU rules has to be requested before the goods reach the EU.',
      'Some Annex B items (never Annex A) need no papers when they travel for non-commercial use in your personal luggage from or to a country outside the EU; parcels bought online do not qualify. Questions go to the environment ministry at bzn-cites@miteco.es.'],
     'Official source read 28 November 2026: Agencia Tributaria, Endangered species: flora and fauna (CITES), in the Internet Archive copy of September 2025.',
     ESC, 'Agencia Tributaria: CITES for travellers')
SIU = 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2003-01-0589'
more('alcohol', 'slovenia', 'Buying alcohol in Slovenia: age and hours',
     ['Alcohol may not be sold or served to anyone under 18 or to a visibly drunk person, and not from vending machines.',
      'Sales are banned from 21:00 to 07:00, except in bars and restaurants, which may serve until closing. In those, spirits may not be sold from opening until 10:00.'],
     'Official source read 28 November 2026: the act restricting alcohol use as published in the official gazette in 2003 (in Slovenian, translated by us), articles 7 and 10, in the Internet Archive copy of October 2026; check for later amendments.',
     SIU, 'Uradni list: act restricting alcohol use (in Slovenian)')
save('country_unique.json', uraw, u, separators=(',', ':'))

# ================= airline topic pages
traw, t = load('topics_new.json')


def tsec(a, k, h, p, items, faq=None):
    e = t[a][k]
    e['sections'].append({"h": h, "p": p, "list": items})
    if faq:
        e['faq'] = e.get('faq', []) + [faq]
    return e


EWU = 'https://www.eurowings.com/en/legal-information/general-conditions-of-carriage.html'
tsec('Eurowings', 'alcohol', '🥂 Your own bottle stays closed on Eurowings',
     'From Eurowings’ General Conditions of Carriage, articles 7.1 and 11, in the Internet Archive copy of July 2026; read 28 November 2026.',
     ['Passengers may not consume alcoholic drinks they brought on board themselves (article 11.3).',
      'Carriage can be refused if drink or drugs make a passenger a risk to themselves, others or property.',
      'Ignoring crew instructions about alcohol can lead to restraint, removal from the aircraft and prosecution.',
      link(EWU, 'Eurowings: General Conditions of Carriage')],
     ['Can I drink my own alcohol on Eurowings?', 'No. The conditions do not allow passengers to consume drinks they brought on board.'])
QRU = 'https://www.qatarairways.com/en-qa/legal/conditions-of-carriage.html'
e = tsec('Qatar Airways', 'alcohol', '📜 Drinking on board in Qatar Airways’ conditions',
         'From Qatar Airways’ Conditions of Carriage, in the Internet Archive copy of September 2026; read 28 November 2026.',
         ['The rules on drinking alcohol on board are kept in separate regulations the airline gives on request.',
          'Carriage may be refused where impairment from alcohol or drugs causes discomfort to others or a hazard.',
          'A passenger who ignores crew instructions on alcohol may be restrained, put off the aircraft and prosecuted.',
          link(QRU, 'Qatar Airways: Conditions of carriage')])
e['sections'][0]['list'] = ['<strong>Not in this section:</strong> a rule above 70%; drinking on board is covered by the conditions below.']
DYU = 'https://www.norwegian.com/uk/travel-info/baggage/restricted-items/'
tsec('Norwegian', 'liquids', '✈️ What Norwegian itself says on liquids',
     'From Norwegian’s “Restricted items in baggage” page (UK edition), in the Internet Archive copy of January 2026; read 28 November 2026.',
     ['Restrictions can differ with the airport you fly from, so check that airport’s site too.',
      'Baby food and formula needed on the flight, and medicine needed for the trip, may go over the limits.',
      'Label the medicine and keep a prescription or medical certificate in your hand baggage.',
      'With tax-free liquids, check the rules of your destination and of any transit stop.',
      link(DYU, 'Norwegian: Restricted items')])
PHN = 'https://newswav.com/article/strict-compliance-with-liquid-limits-required-A2605_7dkm67'
tsec('Philippine Airlines', 'liquids', '🇵🇭 A reminder from Philippine airport security',
     'Not from PAL: a Newswav news report of a reminder by the Office for Transportation Security (OTS) and the police aviation security group; read 28 November 2026.',
     ['The officers named perfumes, sprays, deodorant, shaving cream, hair gel, lotion and toothpaste as items stopped when not packed to the rule.',
      'Baby formula or breast milk above 100 ml for a bottle-fed child must be declared at the checkpoint for inspection.',
      link(PHN, 'Newswav: strict compliance with liquid limits')])
TSU = 'https://tsa.gov/travel/security-screening/liquids-rule'
tsec('Hawaiian Airlines', 'liquids', '🛍️ Duty-free bottles on a connection into the US',
     'Not from Hawaiian Airlines: the US Transportation Security Administration’s liquids page, read 28 November 2026.',
     ['Larger duty-free liquids may stay in your carry-on when bought abroad and you are connecting onward in the United States.',
      'The shop must seal them in a transparent tamper-evident bag that arrives unopened, with the original receipt, bought within the last 48 hours.',
      'They are screened, and anything that cannot be cleared is refused; the TSA still recommends checking big bottles.',
      link(TSU, 'TSA: Liquids, aerosols and gels rule')],
     ['Can I keep a duty-free bottle through a US connection?', 'Yes, if it is in a sealed tamper-evident bag with the receipt, bought abroad within 48 hours, and it clears screening.'])
TCU = 'https://tc.canada.ca/en/dangerous-goods/safety-advisories/fire-risk-electronic-cigarettes-checked-baggage-board-aircraft'
e = tsec('Air Canada', 'vape', '🍁 Transport Canada’s rule for vapes and spare batteries',
         'Not from Air Canada: Transport Canada’s safety advisory on e-cigarettes in checked baggage, read 28 November 2026.',
         ['E-cigarettes must be carried in the cabin, not in checked baggage, because several have started fires by switching on by accident.',
          'Spare batteries are allowed, in carry-on only, each protected against short circuit, for instance in the original packaging.',
          link(TCU, 'Transport Canada: fire risk of e-cigarettes in checked baggage')],
         ['Can I check a vape on a flight from Canada?', 'No. Transport Canada requires e-cigarettes to travel in the cabin.'])
AMC = 'https://www.cronica.com.mx/tendencias/2026/10/22/viajas-con-tu-power-bank-en-el-aicm-estas-son-las-reglas-que-debes-cumplir-para-poder-llevar-una-bateria-externa-en-el-aeropuerto/'
tsec('Aeromexico', 'power', '🔋 Power banks through Mexico City airport in 2026',
     'Not from Aeromexico: La Crónica de Hoy (22 October 2026, in Spanish), a news report, read 28 November 2026. It is newer than the airport guide above.',
     ['Power banks travel only in the cabin and never in checked baggage, kept within reach under the seat, not in the overhead bin.',
      'They may not be recharged on board or used to charge other devices.',
      'Up to 100 Wh the report gives two per person; from 100 to 160 Wh two with the airline’s prior approval.',
      link(AMC, 'La Crónica: power bank rules at Mexico City airport')],
     ['Can I use a power bank on a flight from Mexico City?', 'A 2026 news report says no: neither recharging it nor charging devices from it is allowed on board.'])
save('topics_new.json', traw, t, indent=1)

# ================= Etihad power bank (airline_topics9.js)
p = 'airline_topics9.js'
s = open(p, encoding='utf8', newline='').read()
a = '100 to 160 Wh with prior approval, a maximum of two spare batteries, in cabin baggage only."],'
i = s.index('"Etihad Airways": build(')
j = s.index(a, i)
assert s.index('miss: "where on board the power bank must be stored and the rule for checked baggage."', j) > j
EYU = 'https://www.etihad.com/en-au/help/baggage-information/prohibited-items'
extra = ['<strong>Where it goes</strong> (Australian edition of the page, Internet Archive copy of March 2026): in economy, in a cabin bag under the seat or in the seat pocket; in First and Business, in the seat storage compartment, not the overhead locker.',
         '<strong>Smart bags:</strong> allowed only with one removable lithium battery up to 100 Wh, taken out and carried in the cabin; 100 to 160 Wh needs approval, asked at least seven days ahead. Fixed batteries are not allowed.',
         link(EYU, 'Etihad: Prohibited items (Australian edition)')]
s = s[:j + len(a) - 2] + ', ' + ', '.join(json.dumps(x, ensure_ascii=False) for x in extra) + '],' + s[j + len(a):]
b = 'miss: "where on board the power bank must be stored and the rule for checked baggage."'
assert s.count(b) == 1
s = s.replace(b, 'miss: "a rule for checked baggage on the general page."')
open(p, 'w', encoding='utf8', newline='').write(s)


# ================= medication
def med(file, marker, h, p, items, links):
    s = open(file, encoding='utf8', newline='').read()
    assert s.count(marker) == 1, marker
    i = s.index(marker)
    j = s.index('])', i) + 2
    assert s[j:j + 3] != ' + '
    html = '<section class="bd-sec"><h2>' + h + '</h2><p>' + p + '</p><ul>' + ''.join('<li>' + x + '</li>' for x in items) + '</ul><p class="bd-chk">Source: ' + links + '</p></section>'
    s = s[:j] + ' + ' + json.dumps(html, ensure_ascii=False) + s[j:]
    open(file, 'w', encoding='utf8', newline='').write(s)


B6U = 'https://www.jetblue.com/help/medical-devices'
med('airline_medication.js', "extra: steps(['Keep all medication in your carry-on, never in a checked bag.', 'Pack syringes and pens", 'Oxygen and medical devices on JetBlue',
    'From JetBlue’s “Medical Devices” help page, read 28 November 2026.',
    ['Compressed oxygen and oxygen generators may not be brought or used, and JetBlue neither supplies oxygen nor carries passengers who need it from a cylinder.',
     'Approved portable oxygen concentrators carrying the maker’s approval label are allowed; bring your own, and no doctor’s paper is required by the FAA.',
     'Carry battery power for 150% of the expected travel time: seat power may not run medical devices. Lithium-ion batteries must not exceed 100 Wh, spares in the cabin with terminals protected.',
     'CPAP and BiPAP machines, insulin pumps, inhalers, respirators and ventilators are among the approved devices.'],
    link(B6U, 'JetBlue: Medical devices'))
LYU = 'https://www.elal.com/media/uyyfge2m/meda-form.pdf'
med('airline_medication_b11.js', "extra: steps(['Keep insulin and syringes with you in the cabin.'", 'Pregnancy and oxygen in El Al’s medical form',
    'From the medical clearance form and notes on elal.com (an undated PDF), read 28 November 2026.',
    ['A healthy pregnancy without complications is normally accepted without clearance.',
     'Clearance, issued within 7 days before travel, is needed if the birth may be less than 4 weeks away, its timing or progress is uncertain, or earlier multiple births or complicated deliveries apply.',
     'Flying is not recommended in the last month of pregnancy, in the first 7 days after delivery, or for babies under 7 days old; premature babies need medical clearance.',
     'Passengers needing a regular extra supply of oxygen can have bottles at 2 or 4 litres a minute from El Al, for a charge.'],
    link(LYU, 'EL AL: medical form (PDF)'))

# ================= logs
l = json.load(open('ladder_log.json', encoding='utf8'))
PAGES = []


def lg(key, tier, text):
    x = l.get(key) or {}
    x.setdefault(tier, []).append(R + ': ' + text)
    x['date'] = D
    l[key] = x
    if key not in PAGES:
        PAGES.append(key)


def off(k, x):
    lg(k, 'official', x)


def rel(k, x):
    lg(k, 'reliable', x)


off('country/iceland/vaping', ISU)
off('country/china/vaping', 'no readable official copy of the carrying notice found by search')
rel('country/china/vaping', CNN)
off('country/italy/vaping', ITU)
off('country/cambodia/vaping', 'government decision already quoted on the page')
rel('country/cambodia/vaping', KHX)
off('country/dominican-republic/vaping', DOL)
rel('country/dominican-republic/vaping', DON)
off('country/bulgaria/vaping', 'customs.bg page already quoted; no readable text of the 2025 amendment found')
rel('country/bulgaria/vaping', BGN)
off('country/cyprus/vaping', CYF)
off('country/cyprus/tobacco', CYF + ' (cylaw.org refused our reader, not bypassed)')
off('country/austria/plants-seeds', ATU)
off('country/spain/plants-seeds', 'archived ' + ESC)
off('country/slovenia/alcohol', 'archived ' + SIU)
off('airline/eurowings/alcohol', 'archived ' + EWU)
off('airline/qatar-airways/alcohol', 'archived ' + QRU)
off('airline/norwegian/liquids', 'archived ' + DYU)
off('airline/philippine-airlines/liquids', 'PAL page already quoted')
rel('airline/philippine-airlines/liquids', PHN)
off('airline/hawaiian-airlines/liquids', 'airline carry-on page did not load earlier')
rel('airline/hawaiian-airlines/liquids', TSU)
off('airline/air-canada/vape-e-cigarette', 'Transport Canada advisory ' + TCU)
off('airline/aeromexico/power-bank', 'airport guide of 2014 already quoted; no AFAC circular found')
rel('airline/aeromexico/power-bank', AMC)
off('airline/etihad-airways/power-bank', 'archived ' + EYU)
off('airline/jetblue/medication', B6U)
off('airline/el-al/medication', LYU)
open('ladder_log.json', 'w', encoding='utf8', newline='').write(json.dumps(l, ensure_ascii=False, indent=1))

raw = open('lastmod_overrides.json', encoding='utf8', newline='').read()
ov = json.loads(raw)
for k in PAGES:
    ov['/' + k + '/'] = D
out = json.dumps(ov, indent=1)
open('lastmod_overrides.json', 'w', encoding='utf8', newline='').write(out.replace('\n', '\r\n') if '\r\n' in raw else out + ('\n' if raw.endswith('\n') else ''))
print('ok', len(PAGES))
