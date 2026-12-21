import json, re

def rd(p):
    return open(p, encoding='utf-8', newline='').read()
def wr(p, s):
    open(p, 'w', encoding='utf-8', newline='').write(s)
def a(u, t):
    return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (u, t)

W = lambda c, reg='europe': 'https://www.worldtravelguide.net/guides/%s/%s/money-duty-free' % (reg, c)
G = lambda c: 'https://www.gov.uk/foreign-travel-advice/%s/entry-requirements' % c
DK = 'https://www.toldst.dk/en-us/individuals/special-rules-for-special-items'
DK2 = 'https://www.toldst.dk/en-us/individuals/travel/travelling-outside-the-eu'
DE = 'https://www.zoll.de/EN/Private-individuals/Travel/Entering-Germany/Restrictions/restrictions_node.html'
HRB = 'https://carina.gov.hr/featured/information-for-passengers-natural-persons/'
HR1 = HRB + 'relief-from-duties-and-restrictions-on-the-import-of-goods-in-the-passenger-s-personal-luggage/6715'
HR2 = HRB + 'cultural-goods/6717'
HR3 = HRB + 'weapons/6714'
SI1 = 'https://www.fu.gov.si/en/life_events_individuals/import_of_medications/'
SI2 = 'https://www.fu.gov.si/en/life_events_individuals/import_of_counterfeits/'
IT = 'https://www.adm.gov.it/portale/documents/20182/909438/cre-2016Travellers_customs-charter_2019_website.pdf/8320bb22-f5c3-4b26-84f9-2b75de399ab9'
NL = 'https://www.government.nl/topics/export-import-and-customs/counterfeit-seizures'

# country: (new paragraph, official urls, unofficial urls)
ADD = {
 'denmark': ('Fireworks bought abroad may not be brought in, CE-marked ones included, and Danish Customs warns that hunting weapons, medicines, stuffed animals and corals have their own rules; stone and black corals need an export permit from where you got them. Other shopping from outside the EU is free of charges up to DKK 3,250 by plane or ship and DKK 2,250 otherwise, so keep receipts. Official: ' + a(DK, 'Danish Customs on special items') + ' and ' + a(DK2, 'on arrivals from outside the EU') + '.', [DK, DK2], []),
 'bulgaria': ('Bulgaria switched to the euro on 1 January 2026, so bring euros or a card rather than lev. Ivory, certain leathers and some plant products count as wildlife goods that are prohibited or restricted, as are weapons and ammunition. Unofficial guidance: ' + a(G('bulgaria'), 'UK government advice on Bulgaria') + ' and ' + a(W('bulgaria'), 'World Travel Guide: Bulgaria') + '.', [], [G('bulgaria'), W('bulgaria')]),
 'hungary': ('Taking antiques home? Cultural goods more than 50 years old, or worth over HUF 50,000 commercially, need an export licence. Potted or rooted plants and raw meat or milk products are also listed as export bans, and unlicensed weapons and pornography may not come in. Unofficial guidance: ' + a(W('hungary'), 'World Travel Guide: Hungary') + '.', [], [W('hungary')]),
 'germany': ('German Customs singles out things travellers may not expect: unauthorised fireworks are punishable, several dog breeds classed as dangerous cannot be imported, goods usable for torture or execution are banned or need authorisation, and so is material harmful to young people or unconstitutional. Official: ' + a(DE, 'German Customs on restrictions') + '.', [DE], []),
 'belgium': ('Watch what you buy to carry out again: historical or cultural artefacts need export permission, and fake or pirated goods are prohibited on the way in. Narcotics and psychotropic substances are barred from leaving as well as arriving. Unofficial guidance: ' + a(W('belgium'), 'World Travel Guide: Belgium') + '.', [], [W('belgium')]),
 'sweden': ('Planning a New Year trip? Fireworks are on the restricted list, together with weapons, ammunition and cultural artefacts that need permits, while ivory and protected leathers are prohibited. Unofficial guidance: ' + a(W('sweden'), 'World Travel Guide: Sweden') + '.', [], [W('sweden')]),
 'croatia': ('Carrying a weapon means notifying the border police beforehand and getting approval. Cultural goods cannot leave without a permit from the Ministry of Culture’s conservation department (in Zagreb, the city heritage office). Other shopping from outside the EU is exempt up to €430 by air or sea, €300 otherwise and €150 under 15, and one item above the limit cannot be split between people. Official: ' + a(HR1, 'Croatian Customs on luggage') + ', ' + a(HR2, 'cultural goods') + ' and ' + a(HR3, 'weapons') + '.', [HR1, HR2, HR3], []),
 'slovenia': ('How much medicine? FURS allows up to three weeks’ worth for an acute illness and three months’ for a chronic one, or as much as 12 months with proof of permitted residence, and may ask to see the prescription. Counterfeit goods that customs detains are destroyed as a rule. Official: ' + a(SI1, 'FURS on medications') + ' and ' + a(SI2, 'FURS on counterfeits') + '.', [SI1, SI2], []),
 'slovakia': ('Fireworks, some weapons and counterfeit goods are prohibited or restricted, and protected species, certain plants and cultural artefacts can require a permit before you travel. A few non-EU origins are exempt from the meat and milk ban, within set quantities. Unofficial guidance: ' + a(W('slovakia'), 'World Travel Guide: Slovakia') + '.', [], [W('slovakia')]),
 'italy': ('Its traveller’s charter warns that bringing protected animals or plants in illegally means confiscation and a fine from €1,032 to €9,296, even for personal use. Imported cultural goods are declared at customs, which can lead to an import certificate, and taking historic or artistic objects out needs clearance from the export office. Official: ' + a(IT, 'Italian Customs traveller’s charter (2019)') + '.', [IT], []),
 'france': ('Leaving with valuables? Gold and jewellery have to be declared on the way out, apart from personal jewellery weighing no more than 500 g in total. Weapons, live animals and cultural artefacts need a licence or are prohibited. Unofficial guidance: ' + a(W('france'), 'World Travel Guide: France') + '.', [], [W('france')]),
 'netherlands': ('Fake designer shoes, bags, watches or perfume bought on holiday can cost you: Customs seizes counterfeits and fines the importer. Only a very small number for personal use is tolerated, carried in by you; find more than that and everything is taken. Posted or couriered fakes are always seized. Official: ' + a(NL, 'Government.nl on counterfeit seizures') + '.', [NL], []),
 'nepal': ('Jewellery matters here: up to 50 g of gold ornaments and 100 g of silver are allowed, and undeclared precious metal can mean a fine, confiscation or jail. Drones, satellite phones and some other communication equipment need permission before you arrive. Unofficial guidance: ' + a(G('nepal'), 'UK government advice on Nepal') + ' and ' + a(W('nepal', 'asia'), 'World Travel Guide: Nepal') + '.', [], [G('nepal'), W('nepal', 'asia')]),
}

F = 'country_unique.json'
s = rd(F)
d = json.loads(s)
for c, (p, o, r) in ADD.items():
    assert p not in d['hub'][c]['p']
    d['hub'][c]['p'].append(p)
wr(F, json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ('\n' if s.endswith('\n') else ''))

s = rd('ladder_log.json').rstrip()
have = json.loads(s)
for c, (p, off, rel) in ADD.items():
    key = 'country/' + c
    if key in have:
        print('log key exists', key)
        continue
    e = {'official': ['read 21 December 2026: ' + u for u in off], 'reliable': ['read 21 December 2026: ' + u for u in rel], 'other': [], 'date': '2026-12-21'}
    s = s[:-1].rstrip() + ',\n  ' + json.dumps(key) + ': ' + json.dumps(e, indent=2).replace('\n', '\n  ') + '\n}'
json.loads(s)
wr('ladder_log.json', s)

s = rd('lastmod_overrides.json')
nl = '\r\n' if '\r\n' in s else '\n'
m = json.loads(s)
for c in ADD:
    u = '/country/%s/' % c
    if u in m:
        s = re.sub(r'("%s": ")[0-9-]+(")' % re.escape(u), r'\g<1>2026-12-21\g<2>', s)
    else:
        s = s.rstrip()[:-1].rstrip() + ',' + nl + ' "%s": "2026-12-21"' % u + nl + '}' + nl
json.loads(s)
wr('lastmod_overrides.json', s)
print('ok')
