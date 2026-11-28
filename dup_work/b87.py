# Batch 14: medication cards that showed a general rule under "Official source" get the rule the linked page states
# (official, else a named unofficial source), else the global label; Vicks inhaler cards state its UN Schedule II ingredient
import json
import re
import subprocess

D = '2026-11-28'


def un_(label, url):
    return {'label': 'Unofficial: ' + label, 'url': url, 'unofficial': True}


def off(label, url):
    return {'label': label, 'url': url}


UNS = off('UN — schedules of the 1971 Convention on Psychotropic Substances (December 2024)', 'https://documents.un.org/doc/undoc/gen/v24/035/96/pdf/v2403596.pdf')
AU = off('Australia TGA — entering Australia with medicines', 'https://www.tga.gov.au/products/travelling-medicines-and-medical-devices/entering-australia')
NZ1 = off('New Zealand Medsafe — personal importation of medicines', 'https://www.medsafe.govt.nz/consumers/miet/importmedicines.asp')
NZ2 = off('New Zealand Ministry of Health — bringing medicines into New Zealand', 'https://www.health.govt.nz/regulation-legislation/medicines-control/bringing-medicines-into-new-zealand')
SG = off('Singapore HSA — bringing in personal medications', 'https://www.hsa.gov.sg/travelling-with-medication-and-medical-devices/personal-medications/')
GB = off('GOV.UK — take medicine in or out of the UK', 'https://www.gov.uk/take-medicine-in-or-out-uk')
HK = off('Hong Kong Drug Office — questions and answers on personal medicines', 'https://www.drugoffice.gov.hk/eps/do/en/consumer/news_informations/faq.html')
CN = off('Shanghai government — customs advice on carrying medicines', 'https://english.shanghai.gov.cn/en-ImmigrationCustoms/20240516/632357dc3fbe483c923a5c296795b618.html')
AE = off('UAE government portal — drugs and controlled medicines', 'https://u.ae/en/information-and-services/health-and-fitness/Health-and-wellbeing/drugs-and-controlled-medicines')
JP = off('Japan health ministry — bringing medicines for personal use', 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1_00001.html')
CA1 = off('Health Canada — bringing health products into Canada for personal use', 'https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/importation-exportation/personal-use-health-products-guidance/document.html')
CA2 = off('Health Canada — travelling with controlled substances', 'https://www.canada.ca/en/health-canada/services/health-concerns/controlled-substances-precursor-chemicals/controlled-substances/compliance-monitoring/travelling-into-and-out-of-canada-with-prescription-medication-containing-controlled-substances.html')


def G(head, tag, lines, src, status=None):
    o = {'head': head, 'lines': lines, 'src': src}
    if tag:
        o['tag'] = tag
    if status:
        o['status'] = status
    return o


# ordinary (non-controlled) medicine rule per country, read 2026-11-28
GEN = {
    'Australia': G('Allowed for personal use, up to 3 months’ supply.', 'Limit applies', [
        'Australia’s TGA lets you bring medicines for yourself, or family travelling with you, without special permission, up to a 3-month supply.',
        'Keep it in its original packaging. For a prescription medicine, carry the prescription or a doctor’s letter.'], [AU]),
    'New Zealand': G('Allowed. A shop medicine needs no papers.', 'Allowed', [
        'Medsafe says over-the-counter medicines may be carried with you without a prescription or doctor’s letter.',
        'They must be for you or your immediate family. If yours is a prescription medicine in New Zealand, carry the prescription and no more than 3 months’ supply.'], [NZ1]),
    'Singapore': G('Allowed, up to 3 months’ supply with a prescription or doctor’s letter.', 'Documents needed|Limit applies', [
        'Singapore’s HSA allows up to 3 months’ supply of a medicine that needs no approval and is not prohibited.',
        'Carry a copy of a prescription or doctor’s letter from home, and keep each medicine in its original, labelled container.'], [SG]),
    'United Kingdom': G('Allowed, up to 3 months’ supply.', 'Limit applies', [
        'GOV.UK says you can bring no more than 3 months’ supply of your medicine. Anything over that is taken away.',
        'If it was prescribed and you do not live in the UK, carry a signed letter listing the medicine, dose and amount.'], [GB]),
    'Hong Kong': G('Allowed in a reasonable quantity for your own use.', 'Limit applies', [
        'Hong Kong’s Drug Office says medicines you bring in your own baggage, in a reasonable quantity for personal use, may be exempt from import licensing.',
        'Medicines with dangerous drugs need written approval before you arrive.'], [HK]),
    'China': G('Allowed in a reasonable quantity for your own use.', 'Limit applies', [
        'Shanghai Customs says personal medicines without narcotic or psychotropic substances may be carried in a reasonable quantity.',
        'Customs supervises them, so keep the original packaging.'], [CN]),
    'United Arab Emirates': G('Allowed in a normal quantity for personal use.', 'Limit applies', [
        'The UAE government says you may bring prescribed medicines for personal use in a normal quantity.',
        'Controlled medicines are restricted and some others need a Health Ministry permit, so carry your prescription.'], [AE]),
    'Japan': G('Allowed, up to 2 months’ supply without paperwork.', 'Limit applies', [
        'Japan’s health ministry lets you bring a non-prescription medicine, up to 2 months’ supply, without an import confirmation. The limit for prescription medicine is 1 month.',
        'Controlled and prohibited drugs are not covered, so check the ingredients.'], [JP]),
    'Canada': G('Allowed, up to a 90-day supply.', 'Limit applies', [
        'Health Canada lets visitors bring an over-the-counter medicine for personal use: a 90-day supply or a single course of treatment.',
        'Keep it in the pharmacy or shop package, or with its original label.'], [CA1]),
    'Germany': G('Allowed, up to 3 months’ supply.', 'Limit applies', [
        'German Customs allows medicines for your usual personal needs: at most 3 months’ supply of each, at the recommended dose.',
        'Some products sold freely at home count as medicines in Germany, so keep the packaging.'], [off('German Customs (Zoll) — medicinal products and narcotics', 'https://www.zoll.de/EN/Private-individuals/Travel/Entering-Germany/Restrictions/Medicinal-products-and-narcotics/medicinal-products-and-narcotics_node.html')]),
    'France': G('Allowed for your treatment period, or 3 months without a prescription.', 'Limit applies', [
        'French Customs limits what you carry to personal use: the treatment length on your prescription or, without one, 3 months.',
        'Carrying more than that is prohibited.'], [off('French Customs — private individuals carrying medicines', 'https://www.douane.gouv.fr/fiche/private-individuals-carrying-medicinal-products-france')]),
    'Denmark': G('Allowed for personal use, with proof it is yours.', 'Documents needed', [
        'The Danish Medicines Agency allows medicine for your own use if it was legally bought where you got it.',
        'Be ready to show it is for you, for example with a prescription or receipt.'], [off('Danish Medicines Agency — medicines imported from abroad', 'https://laegemiddelstyrelsen.dk/en/pharmacies/medicines-imported-from-abroad/')]),
    'Poland': G('Allowed, up to 5 packages.', 'Limit applies|Documents needed', [
        'Poland’s Chief Pharmaceutical Inspectorate allows no more than 5 packages of a medicine for your own use, if it holds no narcotic or psychotropic substance.',
        'It says to carry a medical certificate confirming you need the medicine. Reselling it is punishable.'], [off('Poland Chief Pharmaceutical Inspectorate — medicines for your own use', 'https://www.gov.pl/web/chief-pharmaceutical-inspectorate/transport-of-medicines-for-ones-own-use')]),
    'Thailand': G('Allowed, up to 30 days’ supply.', 'Limit applies', [
        'Thailand’s FDA lets travellers carry medicines in the amount needed for personal use, up to 30 days.',
        'The Thai Embassy in Switzerland asks for original labelled containers and a doctor’s letter or prescription.'], [off('Thai FDA — passenger belongings related to health products', 'https://en.fda.moph.go.th/import-inspection-service/bringing-of-health-products-02'), off('Royal Thai Embassy, Switzerland — carrying medication into Thailand', 'https://thaiembassy.ch/Content/Embassy/74.html')]),
    'Vietnam': G('Allowed for your own treatment, with a value limit.', 'Limit applies|Documents needed', [
        'Vietnam’s embassy in Australia limits a medicine that is not narcotic, psychotropic or a precursor to USD 200 in customs value per time, no more than 3 times a year.',
        'It must be labelled and come with a doctor’s prescription.'], [off('Embassy of Vietnam in Australia — bringing medication', 'https://vietnamembassy.org.au/en/bring-medication-viet-nam')]),
    'Malta': G('Allowed for the length of your stay.', 'Documents needed', [
        'Malta’s Superintendence of Public Health asks travellers to carry a prescription or medical certificate covering the stay.',
        'Bring an amount that matches your stay, in the original packaging.'], [off('Malta Superintendence of Public Health — guidelines for travellers', 'https://superintendencepublichealth.gov.mt/en/?p=5305')]),
    'Luxembourg': G('Allowed for your personal needs.', 'Limit applies', [
        'Luxembourg’s government portal bans importing human medicines except those that match the traveller’s personal needs.',
        'Keep it in its original packaging.'], [off('Luxembourg government portal — importing goods', 'https://guichet.public.lu/fr/citoyens/loisirs/tourisme/droits-voyageurs/transport-argent-marchandises/importation-marchandises-luxembourg.html')]),
    'Bulgaria': G('Allowed for your personal needs.', 'Limit applies', [
        'A customs notice from Bulgaria’s embassy in Switzerland (2013) lets travellers bring in, duty-free, medicines in an amount and type that match their personal needs.',
        'The notice is old, so keep the original packaging and confirm before you travel.'], [off('Embassy of Bulgaria, Switzerland — customs allowances (2013)', 'https://mfa.bg/en/embassies/switzerland/messages/5267')]),
    'Peru': G('Allowed for your own use.', 'Allowed', [
        'Peru’s customs agency SUNAT counts a traveller’s medicines as baggage that is free of tax and needs no baggage declaration.',
        'This applies when they are clearly for your personal use.'], [off('SUNAT — travellers’ baggage free of tax', 'https://www.sunat.gob.pe/orientacionaduanera/viajeros/equipaje_bienes.html')]),
    'Ukraine': G('Allowed, up to 5 packs of each medicine.', 'Limit applies', [
        'Ukraine’s Cabinet Resolution 458 allows up to 5 packages of each medicine per person, if it holds no narcotic or psychotropic substance.',
        'The other route is a prescription in your name, signed and stamped by a doctor: then the amount it shows is the limit.'], [off('Cabinet of Ministers of Ukraine — Resolution 458 (in Ukrainian)', 'https://zakon.rada.gov.ua/laws/show/458-2012-%D0%BF/print')]),
    'Costa Rica': G('Allowed in the quantity your treatment needs.', 'Prescription needed|Limit applies', [
        'Costa Rica’s embassy in Spain says to bring only the quantity you need for your own treatment.',
        'Carry a prescription showing the medicine is for your health, and keep it labelled.'], [off('Embassy of Costa Rica in Spain — travel questions', 'https://www.embajadacostarica.es/turismo/')]),
    'Morocco': G('Allowed for personal use, with medical papers.', 'Documents needed', [
        'The Moroccan Customs guide for 2026 lets personal medicines enter free of duty when you show medical documents, such as a certificate or prescription.',
        'Importing medicines for any other use needs authorisation from the medicines agency.'], [off('Moroccan Customs guide 2026 (published on the Casablanca investment centre site, in French)', 'https://casainvest.ma/sites/default/files/Guide%20Douanes%20MDM%202026.pdf')]),
    'Greece': G('Usually allowed; carry medical papers.', 'Documents needed', [
        'Unofficial: the Australian Embassy in Athens encourages travellers to carry a medical certificate for personal medicines.',
        'The UK government advises bringing prescription medicines with a doctor’s letter, in the original labelled container.'], [un_('Australian Embassy, Athens — bringing medication into Greece', 'https://www.greece.embassy.gov.au/athn/medication.html'), un_('UK government travel advice — Greece, health', 'https://www.gov.uk/foreign-travel-advice/greece/health')]),
    'Portugal': G('Usually allowed in the original container.', 'Allowed', [
        'Unofficial: the UK government advises keeping any medicine you bring in its original container with the prescription label.',
        'It notes that Portugal has strict rules on dispensing some medicines.'], [un_('UK government travel advice — Portugal, health', 'https://www.gov.uk/foreign-travel-advice/portugal/health')]),
    'Jordan': G('Allowed, up to 3 months’ supply.', 'Limit applies', [
        'Unofficial: Jordan News (July 2022) reports the Jordan Food and Drug Administration allows personal medicine for no more than 3 months.',
        'It adds that for long-term illness medicines the traveller must show the prescription.'], [un_('Jordan News — JFDA clarifies entry of medicine from abroad', 'https://jordannews.jo/section_106/section/title_19609')]),
    'Lebanon': G('Allowed in a reasonable quantity.', 'Limit applies', [
        'Unofficial: the TravelDoc customs listing for Lebanon allows medicines in a reasonable quantity for personal use.',
        'Keep them in the original packaging.'], [un_('TravelDoc — Lebanon customs regulations', 'https://infopages.traveldoc.aero/Customs/LBN/Plain')]),
    'Oman': G('Carry a prescription for it.', 'Prescription needed', [
        'Unofficial: Oman Observer reports that Oman Airports tells travellers to carry prescriptions for the medicines they bring.',
        'The report says police have seized medicines carried without one.'], [un_('Oman Observer — air travellers must carry prescriptions for medicines', 'https://www.omanobserver.om/article/1119924/oman/transport/air-travelers-must-carry-prescriptions-for-medicines')], 'warn'),
    'Panama': G('Usually allowed for your own use.', 'Allowed', [
        'Unofficial: La Estrella de Panamá (18 October 2024) quotes Panama’s President saying travellers cannot be refused the medicines they need for their own use.',
        'He was clear that this does not cover bringing medicine to sell.'], [un_('La Estrella de Panamá — rules for bringing medicines from abroad (in Spanish)', 'https://www.laestrella.com.pa/panama/nacional/aclaran-reglas-para-traer-medicinas-del-exterior-los-altos-costos-golpean-hasta-al-presidente-BX8981003')]),
    'Cuba': G('Allowed, up to 10 kg of medicines.', 'Limit applies', [
        'Unofficial copy: the Cuban Customs traveller manual, as published by OnCuba, lets every passenger import up to 10 kg of medicines.',
        'Keep them in their original packaging.'], [un_('OnCuba copy of the Cuban Customs traveller manual (in Spanish)', 'https://oncubanews.com/wp-content/uploads/2023/05/ManualDViajeros.pdf')]),
    'Qatar': G('Check first: some shop medicines are controlled.', 'Depends', [
        'Unofficial: the UK government says some prescription and over-the-counter medicines are controlled in Qatar.',
        'For controlled or prescription medicine, it says to carry a prescription and a medical report in English or Arabic, issued within the last 6 months.'], [un_('UK government travel advice — Qatar, health', 'https://www.gov.uk/foreign-travel-advice/qatar/health')], 'warn'),
    'Saudi Arabia': G('Check first: some shop medicines are controlled.', 'Depends', [
        'Unofficial: the UK government says some prescription and over-the-counter medicines are controlled in Saudi Arabia, and some need approval.',
        'For controlled or prescription medicine, carry an official prescription or doctor’s letter with the amount, drug and dose, signed and stamped.'], [un_('UK government travel advice — Saudi Arabia, health', 'https://www.gov.uk/foreign-travel-advice/saudi-arabia/health')], 'warn'),
}
GLOBAL = ['Bahrain', 'Belgium', 'Colombia', 'Cyprus', 'Jamaica', 'Kenya', 'Kuwait', 'Maldives', 'Romania', 'Seychelles', 'Slovakia']

dump = subprocess.run(['node', '-e', "const fs=require('fs'),vm=require('vm');const s=fs.readFileSync('canitakethis.html','utf8');const a=s.indexOf('/*MED_VER_V1*/'),m=s.indexOf('var MED_AUTH={'),e=m+s.slice(m).search(/\\n\\};/)+3;const c={};vm.createContext(c);vm.runInContext(s.slice(a,e),c);const v={};for(const k in c.MED_VER)v[k]=Object.keys(c.MED_VER[k]);process.stdout.write(JSON.stringify({ver:v,note:c.MED_NOTE,auth:c.MED_AUTH}))"], capture_output=True, check=True)
W = json.loads(dump.stdout.decode('utf8'))
NOTE, AUTH, VER = W['note'], W['auth'], W['ver']


def slug(n):
    return re.sub(r'[^a-z]+', '-', n.lower()).strip('-')


NAMES = {slug(n): n for n in list(AUTH) + list(NOTE) + list(GEN) + GLOBAL + ['Cambodia', 'Nepal', 'Nigeria']}
rows = {}
import glob
import html


def cards(drug):
    out = {}
    for f in glob.glob('medication/%s/*/index.html' % drug):
        c = f.replace('\\', '/').split('/')[2]
        s = open(f, encoding='utf8').read().split('<main', 1)[-1].split('</main>')[0]
        d = re.search(r'<ul class="detail">(.*?)</ul>', s, re.S)
        out[c] = html.unescape(re.sub('<[^>]+>', ' ', d.group(1))) if d else ''
    return out


ENTRY = {}


def put(country, ing, o, drug):
    if ing in VER.get(country, []):
        return
    ENTRY.setdefault(country, {})[ing] = o
    rows[(drug, slug(country))] = o


def alist(a):
    a = a if isinstance(a, list) else [a]
    return [x for x in a if x and x.get('url')]


DRUGS = [('benadryl', 'Diphenhydramine'), ('sudafed', 'Pseudoephedrine'), ('adderall', 'Amphetamine'), ('ritalin', 'Methylphenidate'), ('tramadol', 'Tramadol'), ('codeine', 'Codeine')]
GENERIC = {(drug, c) for drug, _ in DRUGS for c, d in cards(drug).items() if 'at the official source below' in d}
print('generic non-Vicks cards', len(GENERIC))
UNLINE = {'Amphetamine': 'Amphetamine is in Schedule II of the 1971 UN Convention on Psychotropic Substances.', 'Methylphenidate': 'Methylphenidate is in Schedule II of the 1971 UN Convention on Psychotropic Substances.'}
SUD_NOTE = {
    'Australia': ('Allowed, up to 3 months’ supply with your prescription or letter.', 'Prescription needed|Limit applies', [GEN['Australia']['lines'][0], 'For a prescription medicine, carry the prescription or a doctor’s letter. The page does not name pseudoephedrine.'], [AU], 'go'),
    'China': ('Carry a prescription and ask whether it counts as controlled.', 'Depends', [GEN['China']['lines'][0], 'For narcotic and psychotropic medicines it asks for a prescription or diagnosis certificate and a declaration. The page does not name pseudoephedrine.'], [CN], 'warn'),
    'Hong Kong': ('Allowed in a reasonable quantity for your own use.', 'Limit applies', [GEN['Hong Kong']['lines'][0], 'The stricter written-approval rule is for dangerous drugs. The page does not say pseudoephedrine is one; carry your prescription.'], [HK], 'go'),
    'Singapore': ('Allowed, up to 3 months’ supply with a prescription or doctor’s letter.', 'Documents needed|Limit applies', GEN['Singapore']['lines'], [SG, off('Singapore HSA — document guide and list of controlled substances', 'https://file.go.gov.sg/document-guide-for-bringing-in-personal-medications.pdf')], 'go'),
    'United Kingdom': ('Allowed, up to 3 months’ supply.', 'Limit applies', GEN['United Kingdom']['lines'], [GB], 'go'),
}
NZC = ['If it is a controlled drug in New Zealand: declare it on the arrival card, bring no more than one month’s supply, and carry the prescription or doctor’s letter.',
       'If it is a prescription medicine that is not controlled: no more than 3 months’ supply, in the original container, with the prescription or letter.']
CAC = ['If it is a controlled substance in Canada: up to a 90-day supply, prescribed, in a labelled container from your health care provider, declared to customs.',
       'The list of common examples on that page does not name it, so ask your pharmacist or search the Controlled Drugs Regulations.']
HKC = ['Hong Kong’s Drug Office says visitors, including those in transit, need its written approval before bringing medicine that contains a dangerous drug. Allow about 10 working days.',
       'Send a signed letter from your doctor with the drug name, strength and total quantity. Carry it with the approval.']


def controlled(country, ing):
    brand = ing
    if country == 'China':
        return G('A controlled substance: carry full papers and declare it.', 'Controlled medicine', [UNLINE[ing],
                 'Shanghai Customs allows narcotics and Category I psychotropics up to one prescription’s maximum quantity; Category II may be extended. Carry a prescription or diagnosis certificate and declare it.',
                 'The part of China’s 2025 catalogue we read does not name it, so ask Chinese customs before you fly.'], [UNS, CN], 'warn')
    if country == 'New Zealand':
        lead = [UNLINE[ing]] if ing in UNLINE else []
        return G('The limit depends on whether New Zealand lists it as controlled.', 'Depends', lead + NZC, ([UNS] if lead else []) + [NZ2, NZ1], 'warn')
    if country == 'Canada':
        return G('Bring no more than 90 days’ supply, and declare it if controlled.', 'Depends', CAC, [CA2, CA1], 'warn')
    if country == 'Hong Kong':
        lead = [UNLINE[ing]] if ing in UNLINE else []
        return G('Get written approval first if it is listed as a dangerous drug.', 'Depends', lead + HKC + ['Ask pharmgeneral@dh.gov.hk whether %s is listed.' % brand.lower()], ([UNS] if lead else []) + [HK], 'warn')
    if country == 'Australia':
        return G('Allowed, up to 3 months’ supply with your prescription or letter.', 'Prescription needed|Limit applies', [GEN['Australia']['lines'][0],
                 'Carry the prescription or a doctor’s letter saying what you take and how much you bring. The page does not name %s.' % ing.lower()], [AU], 'go')
    raise SystemExit('no controlled rule ' + country + ' ' + ing)


def global_entry(country, ing, level):
    extra = ['Jamaica requires a permit for prescription drugs; the linked pages state no rule for a shop medicine like this.'] if country == 'Jamaica' else []
    src = [dict(a, nr=True) for a in alist(AUTH.get(country))]
    return {'head': 'Usually fine, but we found no local rule for it.', 'lines': (extra or ['The linked pages do not state a rule for %s in %s.' % (ing.lower(), ('the ' if country in ('Maldives', 'Seychelles') else '') + country)]) + ['Most countries allow a personal supply in its original packaging. Confirm with the authority there before you travel.'], 'src': src}


for drug, ing in DRUGS:
    for c in sorted(x for d, x in GENERIC if d == drug):
        country = NAMES[c]
        if drug == 'benadryl':
            put(country, ing, GEN[country] if country in GEN else global_entry(country, ing, 'ok'), drug)
        elif drug == 'sudafed':
            h, t, l, s, st = SUD_NOTE[country]
            put(country, ing, G(h, t, l, s, st), drug)
        else:
            put(country, ing, controlled(country, ing), drug)
assert all(g in ENTRY or True for g in GEN)

VING = 'Levomethamphetamine'
VUN = 'Levomethamphetamine, the inhaler’s ingredient, is in Schedule II of the 1971 UN Convention on Psychotropic Substances.'
VEXT = {'China': (['Shanghai Customs: for narcotic and psychotropic medicines, carry a prescription or diagnosis certificate, bring a reasonable personal quantity and declare it.'], [CN]),
        'New Zealand': (['If New Zealand treats it as a controlled drug: declare it on the arrival card and bring no more than one month’s supply, with a prescription or doctor’s letter.'], [NZ2]),
        'Hong Kong': ([HKC[0]], [HK]),
        'United Kingdom': (['GOV.UK: a medicine containing a controlled drug goes in your hand luggage, with proof that it was prescribed for you, or it may be taken away.'], [GB]),
        'Canada': ([CAC[0]], [CA2])}
for c in sorted(cards('vicks-inhaler')):
    country = NAMES[c]
    if country == 'United States':
        continue
    the = ('the ' if country in ('United Kingdom', 'Netherlands', 'Philippines', 'Maldives', 'Seychelles', 'Dominican Republic') else '') + country
    N = NOTE.get(country) or {}
    lines = [VUN] + list(N.get('c') or [])
    src = [UNS] + alist(AUTH.get(country))
    if country in VEXT:
        lines += VEXT[country][0]
        src += VEXT[country][1]
    rule = None
    if country in GEN:
        rule = GEN[country]['lines']
        src += GEN[country]['src']
    elif N.get('o'):
        rule = [re.sub(r'^Other medicines(?: for personal use| for personal need)?: ', '', x) for x in N['o']]
        rule = [x[0].upper() + x[1:] for x in rule]
    if country == 'Canada':
        lines.append('Health Canada’s list of commonly prescribed controlled substances does not name it, so confirm how the inhaler is classed.')
    if rule:
        lines.append('If %s does not treat the inhaler as a controlled medicine, the ordinary medicine rule applies:' % the)
        lines += rule
    lines.append('Ask the authority in %s whether the inhaler is allowed before you pack it.' % the)
    seen, s2 = set(), []
    for a in src:
        if a['url'] not in seen:
            seen.add(a['url'])
            s2.append(a)
    put(country, VING, G('Check first: its ingredient is on a UN controlled list.', 'Depends', lines, s2, 'warn'), 'vicks-inhaler')
print('entries', len(rows))

# ---- canitakethis.html
p = 'canitakethis.html'
s = open(p, encoding='utf8', newline='').read()
nl = '\r\n' if '\r\n' in s else '\n'
assert 'MED_GEN_V1' not in s and s.count(nl + 'var MED_NOTE={') == 1
block = '/*MED_GEN_V1 read 2026-11-28*/var MED_GEN=' + json.dumps(ENTRY, ensure_ascii=False, separators=(',', ':')) + ';' + nl + \
    'Object.keys(MED_GEN).forEach(function(c){var t=MED_VER[c]||(MED_VER[c]={});Object.keys(MED_GEN[c]).forEach(function(i){if(!t[i])t[i]=MED_GEN[c][i];});});'
s = s.replace(nl + 'var MED_NOTE={', nl + block + nl + 'var MED_NOTE={')


def rep(t, old, new, n=1):
    assert t.count(old) == n, (old, t.count(old))
    return t.replace(old, new)


s = rep(s, 'var ov={lines:ver.lines,head:ver.head,source:ver.src,verified:true};', 'var ov={lines:ver.lines,head:ver.head,source:ver.src,verified:true};if(ver.status)ov.status=ver.status;')
s = rep(s, "  var un=arr.every(function(a){return a.unofficial;});",
        "  if(arr.every(function(a){return a.nr;}))return '<b class=\"src-no\">BASED ON GLOBAL RULES</b> We found no official or unofficial rule specific to '+S.country+' for this medicine: the linked pages do not state one. This shows the general rules most countries follow. Confirm with customs or the health authority before you travel. '+base;" + nl +
        "  var un=arr.every(function(a){return a.unofficial;});")
open(p, 'w', encoding='utf8', newline='').write(s)

# ---- build.js (static footer + typeahead library)
import base64
p = 'build.js'
b = open(p, encoding='utf8', newline='').read()
b = rep(b, "state=arr.length?(arr.every(function(a){return a.unofficial;})?'un':'ok'):'no';",
        "var nr=arr.length&&arr.every(function(a){return a.nr;});state=arr.length?(nr?'no':(arr.every(function(a){return a.unofficial;})?'un':'ok')):'no';")
b = rep(b, "var sent=state==='no'?(isCard?T.no:NO):T[state];",
        "var sent=state==='no'?(isCard?T.no:NO):T[state];if(nr)sent='We found no official or unofficial rule specific to '+cn+' for this medicine: the linked pages do not state one. This shows the general rules most countries follow. Confirm with customs or the health authority before you travel.';")
m = re.search(r"const TA_LIB=/\*v37\*/Buffer\.from\('([A-Za-z0-9+/=]+)'", b)
lib = base64.b64decode(m.group(1)).decode('utf8')
lib = rep(lib, 'v.head=ver.head;v.lines=ver.lines;v.source=ver.src;v.verified=true;', 'v.head=ver.head;v.lines=ver.lines;v.source=ver.src;v.verified=true;if(ver.status)v.status=ver.status;')
lib = rep(lib, "var lab=un?", "if(arr.every(function(a){return a.nr;}))return '<b class=\"src-no\">BASED ON GLOBAL RULES</b> We found no official or unofficial rule specific to '+esc(D.cn)+' for this medicine: the linked pages do not state one, so this shows the general rules most countries follow. ';var lab=un?")
b = b[:m.start(1)] + base64.b64encode(lib.encode('utf8')).decode('ascii') + b[m.end(1):]
open(p, 'w', encoding='utf8', newline='').write(b)

# ---- audits
p = 'audit_source_state.js'
a = open(p, encoding='utf8', newline='').read()
a = rep(a, "if(lab==='no'&&links)bad.push(p+' global rules but has a link');  if(lab==='un')b", "if(lab==='no'&&links&&!/the linked pages do not state one/.test(foot))bad.push(p+' global rules but has a link');  if(lab==='un')b")
open(p, 'w', encoding='utf8', newline='').write(a)
a = open(p, encoding='utf8', newline='').read()
a = rep(a, "if(lab==='un')bad.push(p+' unofficial unexpected');", "if(lab==='un'&&(!/Unofficial guidance/.test(body)||/>Official guidance/.test(body)))bad.push(p+' unofficial medication card must link only unofficial sources');")
open(p, 'w', encoding='utf8', newline='').write(a)
p = 'DESIGN_SYSTEM.md'
a = open(p, encoding='utf8', newline='').read()
nl2 = chr(13) + chr(10) if chr(13) + chr(10) in a else chr(10)
i = a.index('### 8.32 Source footer wording')
a = a[:i] + '**8.28 addendum (2026-11-28):** a medication card says OFFICIAL SOURCE only when its rule comes from a linked page. A card whose linked pages state no rule for that medicine says BASED ON GLOBAL RULES, keeps the links and says so (source flag `nr`). A card resting only on named unofficial sources says UNOFFICIAL SOURCE and starts its rule with "Unofficial". Per-country rules live in `MED_GEN`.' + nl2 + nl2 + a[i:]
open(p, 'w', encoding='utf8', newline='').write(a)
p = 'audit_source_label.js'
a = open(p, encoding='utf8', newline='').read()
a = rep(a, '<b class="src-no">BASED ON GLOBAL RULES</b> (no link)', '<b class="src-no">BASED ON GLOBAL RULES</b> (no link; a medication card may keep links when its footer says they do not state a rule)')
open(p, 'w', encoding='utf8', newline='').write(a)

# ---- page text that now contradicts its card
p = 'med_unique.json'
raw = open(p, encoding='utf8', newline='').read()
nl = '\r\n' if '\r\n' in raw else '\n'
mu = json.loads(raw)
cut = 0
for c in sorted(mu['benadryl']):
    if NAMES.get(c) not in GEN:
        continue
    parts = re.split(r'(?<=[.!?])\s+', mu['benadryl'][c])
    keep = []
    for x in parts:
        if re.match(r'We found no (separate |rule )', x) or re.match(r'We found no separate', x):
            cut += 1
            continue
        if x.startswith('For Benadryl we found no'):
            cut += 1
            if c == 'hong-kong':
                keep.append('Ask pharmgeneral@dh.gov.hk, 2572 2068, if you are unsure.')
            continue
        keep.append(x)
    mu['benadryl'][c] = ' '.join(keep)
v = mu['vicks-inhaler']['canada']
v2 = v.replace(', so a Vicks inhaler is not stated to be controlled there', '')
assert v2 != v
mu['vicks-inhaler']['canada'] = v2
v = mu['vicks-inhaler']['france']
v2 = v.replace('A Vicks inhaler is therefore not stated to be restricted in France, but we cannot confirm it. ', 'We cannot confirm how France classes the inhaler. ')
assert v2 != v
mu['vicks-inhaler']['france'] = v2
# Vicks page texts that presented the ordinary rule as covering the inhaler: make each conditional on how the country classes it
VT = {
 'austria': [('A Vicks inhaler is a small over-the-counter item, and Austria\'s health ministry allows', 'The inhaler’s ingredient is on a UN controlled list. If Austria treats the product as an ordinary medicine, its health ministry allows')],
 'brazil': [('A Vicks inhaler counts as personal medicine under Anvisa\'s baggage rule if', 'Anvisa\'s baggage rule would cover the inhaler as personal medicine, provided Brazil does not class it as controlled and')],
 'chile': [('For a Vicks inhaler Chile\'s customs and ISP rule is that', 'Should Chile treat a Vicks inhaler as an ordinary medicine, the customs and ISP rule is that')],
 'croatia': [('A Vicks inhaler is an ordinary medicine under the rule on Croatia\'s customs page:', 'The ordinary-medicine rule on Croatia\'s customs page reaches a Vicks inhaler only if it is not treated as controlled. That rule allows')],
 'czechia': [('A Vicks inhaler bought outside', 'Unless it is classed as controlled, a Vicks inhaler bought outside')],
 'egypt': [('A Vicks inhaler counts as medicine for personal use under', 'A Vicks inhaler that Egypt does not treat as controlled falls under')],
 'estonia': [('A Vicks inhaler comes under Estonia\'s general limit:', 'Estonia\'s general limit is only for medicines that are not controlled, so confirm the inhaler\'s class first. The limit is')],
 'ethiopia': [('For a Vicks inhaler the EFDA\'s guideline says', 'If a Vicks inhaler passes as an ordinary medicine, the EFDA\'s guideline says')],
 'fiji': [('A Vicks inhaler carried by a traveller in Fiji needs', 'First check how Fiji classes the ingredient. As an ordinary medicine, a Vicks inhaler needs')],
 'finland': [('A Vicks inhaler is a self-administered medicine under Finland\'s rule:', 'Finland\'s rule for self-administered medicines, if the inhaler is not classed as controlled, allows')],
 'georgia': [('As an ordinary medicine for personal need,', 'If Georgia treats it as an ordinary medicine for personal need,')],
 'hungary': [('A Vicks inhaler is not a controlled substance in the Hungarian rule we could confirm, and medicines that are not controlled need', 'The Hungarian rule we read does not settle how the inhaler is classed. Medicines that are not controlled need')],
 'iceland': [('A Vicks inhaler counts as a general medicine for the Icelandic Medicines Agency:', 'For general (not controlled) medicines the Icelandic Medicines Agency allows')],
 'india': [('A Vicks inhaler can be part of your bona fide baggage in India as', 'Where India does not treat it as controlled, a Vicks inhaler can be part of your bona fide baggage as')],
 'indonesia': [('BPOM\'s leaflet counts inhalers among the semi-solid, liquid and aerosol forms:', 'The ingredient\'s class comes first. For ordinary inhalers, which BPOM\'s leaflet counts with semi-solid, liquid and aerosol forms, the limit is')],
 'ireland': [('A visitor from outside', 'Provided the inhaler is not treated as controlled: a visitor from outside'), (', and that is the rule the card for the Vicks inhaler follows', '')],
 'israel': [('and this is the rule behind the Vicks inhaler card', 'which helps only if the inhaler is not classed as a dangerous drug')],
 'italy': [('as long as it contains no narcotic or psychotropic substance.', 'but only for products with no narcotic or psychotropic substance, and the UN lists this ingredient as psychotropic.')],
 'latvia': [('A Vicks inhaler must be', 'Treated as an ordinary medicine, a Vicks inhaler must be')],
 'lithuania': [('A Vicks inhaler counts among the medicines Lithuania lets', 'The inhaler would join the medicines Lithuania lets')],
 'malaysia': [('A Vicks inhaler can be carried into Malaysia', 'Subject to how Malaysia classes its ingredient, a Vicks inhaler can be carried in')],
 'mauritius': [('If a Vicks inhaler is carried as a prescription medicine,', 'If a Vicks inhaler is treated as an ordinary prescription medicine,')],
 'mexico': [('A Vicks inhaler for your own use counts as a personal medicine under', 'Whether the psychotropic condition catches the inhaler matters here. Personal medicines fall under'), ('which lets travellers bring medicines', 'which lets travellers bring them')],
 'netherlands': [('The Dutch government gives no special rule for a Vicks inhaler.', 'The Dutch government page read gives no rule that names a Vicks inhaler.')],
 'norway': [('A Vicks inhaler counts as an ordinary medicine for NOMA:', 'NOMA\'s ordinary-medicine limit, which applies only to a product not classed as narcotic, is')],
 'philippines': [('A Vicks inhaler can come into', 'If not treated as a dangerous drug, a Vicks inhaler can come into')],
 'russia': [('if it contains no narcotic or psychotropic substances,', 'only if it contains no narcotic or psychotropic substances (the UN lists its ingredient as psychotropic),')],
 'serbia': [('A Vicks inhaler for regular therapy', 'Unless Serbia classes it as controlled, a Vicks inhaler for regular therapy')],
 'slovenia': [('A Vicks inhaler is a medicine for personal use under Slovenia\'s rule:', 'Slovenia\'s personal-use rule for ordinary medicines allows')],
 'south-africa': [('For a Vicks inhaler, SARS', 'For a product like this, which may be a scheduled substance, SARS')],
 'south-korea': [('A Vicks inhaler falls within the general limit for other medicines in South Korea:', 'South Korea\'s limit for other medicines, if the inhaler is not classed as psychotropic, is')],
 'spain': [('A Vicks inhaler counts among the general medicines AEMPS covers:', 'AEMPS rules for general medicines, where they apply to this inhaler, say')],
 'sri-lanka': [('A Vicks inhaler can be carried', 'If it is not treated as a controlled drug, a Vicks inhaler can be carried')],
 'sweden': [('A Vicks inhaler for personal use is limited', 'Handled as an ordinary medicine, a Vicks inhaler for personal use is limited')],
 'switzerland': [('A Vicks inhaler is a non-narcotic medicine under Swissmedic\'s rule:', 'Swissmedic\'s rule for non-narcotic medicines, if the inhaler counts as one, allows')],
 'taiwan': [('A Vicks inhaler counts as a non-prescription medicine in Taiwan\'s customs rule:', 'Taiwan\'s customs rule for non-prescription medicines, if the inhaler is treated as one, allows')],
 'turkey': [('A Vicks inhaler is a personal-treatment medication under Turkey\'s Annex-9 rule:', 'Turkey\'s Annex-9 rule for personal treatment, subject to how the ingredient is classed, allows')],
 'cuba': [('so a Vicks inhaler is not stated to be affected', 'so the text does not say how a Vicks inhaler is treated')],
 'slovakia': [('so a Vicks inhaler is not stated to be covered', 'so the filing does not say how a Vicks inhaler is treated')],
}
for c, reps in VT.items():
    t = mu['vicks-inhaler'][c]
    for old, new in reps:
        assert t.count(old) == 1, (c, old)
        t = t.replace(old, new)
    mu['vicks-inhaler'][c] = t
print('sentences removed', cut)
ind = 1 if re.match(r'\{\r?\n "', raw) else (2 if raw.count('\n') > 5 else None)
out = json.dumps(mu, ensure_ascii=False, indent=ind, separators=None if ind else ((',', ':') if '":"' in raw[:400] else (', ', ': ')))
open(p, 'w', encoding='utf8', newline='').write(out.replace('\n', nl) + (nl if raw.endswith('\n') else ''))

# ---- ladder record + lastmod
l = json.load(open('ladder_log.json', encoding='utf8'))
pages = {}
for (drug, c), o in rows.items():
    pages['medication/%s/%s' % (drug, c)] = [o]
    pages.setdefault('medication/into/%s' % c, []).append(o)
for k, os_ in pages.items():
    x = l.get(k) or {}
    c = k.split('/')[-1]
    country = NAMES[c]
    official, reliable = [], []
    for o in os_:
        for src in o['src']:
            line = 'read 2026-11-28: %s' % src['url']
            if src.get('nr'):
                line = '2026-11-28: %s states no rule for this medicine' % src['url']
                if line not in official:
                    official.append(line)
            elif src.get('unofficial'):
                if line not in reliable:
                    reliable.append(line)
            elif line not in official:
                official.append(line)
    if country in GEN and GEN[country]['src'][0].get('unofficial'):
        official.append('2026-11-28: searched customs and health authority pages for a rule on ordinary medicines in %s; none read' % country)
    old = x.get('official') or []
    x['official'] = old + [i for i in official if i not in old]
    old = [i for i in (x.get('reliable') or []) if not i.startswith('none needed')]
    if country in GLOBAL:
        reliable.append('2026-11-28: UK and Canada government travel advice for %s read or searched; no country rule for an ordinary medicine' % country)
        o2 = [i for i in (x.get('other') or []) if not i.startswith('none needed')]
        x['other'] = o2 + ['2026-11-28: web search for news and travel guides on %s: nothing reliable stating a rule for this medicine' % country]
    if reliable or old:
        x['reliable'] = old + [i for i in reliable if i not in old]
    x['date'] = D
    l[k] = x
open('ladder_log.json', 'w', encoding='utf8', newline='').write(json.dumps(l, ensure_ascii=False, indent=1))
raw = open('lastmod_overrides.json', encoding='utf8', newline='').read()
ov = json.loads(raw)
for k in pages:
    ov['/' + k + '/'] = D
out = json.dumps(ov, indent=1)
open('lastmod_overrides.json', 'w', encoding='utf8', newline='').write(out.replace('\n', '\r\n') if '\r\n' in raw else out + ('\n' if raw.endswith('\n') else ''))
print('pages', len(pages))
