# Batch 15: dog-only sentences stay on the dog card, cat-only sentences on the cat card (layout unchanged).
# PET_VER: a head or line may be {"dog": ..., "cat": ...} (a missing key = not shown on that card);
# "catCard" replaces the whole cat card where the dog source says nothing about cats (Denmark).
import json, re

P = 'canitakethis.html'
raw = open(P, encoding='utf8', newline='').read()
m = re.search(r'var PET_VER=(\{.*\});', raw)
V = json.loads(m.group(1))
assert json.dumps(V, ensure_ascii=False, separators=(',', ':')) == m.group(1), 'round trip'


def head(c, dog=None, cat=None):
    old = V[c]['head']
    V[c]['head'] = {'dog': dog or old, 'cat': cat or old}


def line(c, i, starts, dog=True, cat=None):
    """dog/cat: True = keep the original sentence, None = hide, str = own text."""
    old = V[c]['lines'][i]
    assert old.startswith(starts), (c, i, old)
    o = {}
    for k, v in (('dog', dog), ('cat', cat)):
        if v is True:
            o[k] = old
        elif v:
            o[k] = v
    V[c]['lines'][i] = o


def sub(c, i, find, repl=''):
    old = V[c]['lines'][i]
    assert old.count(find) == 1, (c, i, find)
    return old.replace(find, repl).strip()


line('China', 3, 'A pet is exempt', cat=sub('China', 3, ' Guide, hearing and search-and-rescue dogs with user and training certificates are also exempt.'))

V['Denmark']['catCard'] = {
    'src': {'label': 'Danish Veterinary and Food Administration (Fødevarestyrelsen) — How to travel with your cat or ferret',
            'url': 'https://www.en.foedevarestyrelsen.dk/animals/travelling-with-pet-animals/how-to-travel-with-your-cat-or-ferret'},
    'head': 'A cat needs a microchip and a rabies vaccination, and must be at least 15 weeks old.',
    'lines': [
        'The Danish cat guide requires a microchip (or a clearly readable tattoo applied before 3 July 2011), then a rabies vaccination given at 12 weeks or older, at least 21 days before the move. There is no exemption from the vaccination.',
        'A valid EU pet passport, certified by an authorised EU vet before the cat left the EU, replaces the animal health certificate. Otherwise a cat from outside the EU needs that certificate, issued or endorsed by the official veterinary authority, plus a declaration that the move is non-commercial.',
        'A cat coming from or through a non-listed country also needs a rabies antibody titration test (an unbroken transit with a written declaration is exempt).',
        'From outside the EU the cat must enter through a designated travellers’ point of entry; telling that point at least 24 hours ahead eases the checks.',
        'A non-commercial trip is limited to five dogs, cats and ferrets in total, unless they are over six months old and registered for a competition, exhibition or sporting event.',
    ],
}

head('Estonia', cat='Papers must be in English and the language of the entry state.')
line('Estonia', 4, 'Estonia does not require', cat=sub('Estonia', 4, 'Estonia does not require an anti-parasite treatment for dogs on entry. '))

line('Hong Kong', 3, 'The fighting breeds', dog=sub('Hong Kong', 3, ' A Bengal cat needs proof of 5th generation or later.'), cat='A Bengal cat needs proof of 5th generation or later.')
line('Hong Kong', 4, 'Every dog over 5 months')

line('Hungary', 2, 'The animal needs a transponder', cat=sub('Hungary', 2, ' A dog going to certain EU countries or Norway needs a tapeworm treatment 24 to 120 hours before entry.'))

line('Iceland', 0, 'All cats and dogs', cat=sub('Iceland', 0, ' Home quarantine is only possible for certified assistance dogs, and emotional support dogs do not qualify.'))

line('Israel', 1, 'The Ministry publishes', cat=sub('Israel', 1, 'procedure, clarifications and rules on dangerous dog breeds', 'procedure and clarifications'))

head('Italy', cat='Italy bans unvaccinated kittens under 12 weeks and does not use the EU exceptions for young animals.')
line('Italy', 1, 'It is forbidden', cat=sub('Italy', 1, 'relax this for puppies.', 'relax this for young animals.'))

head('Kuwait', cat='Kuwait requires a rabies antibody test.')
line('Kuwait', 1, 'The page lists prohibited dog breeds')

line('Luxembourg', 3, 'In October 2024')

line('Malaysia', 2, 'Restricted breeds', dog='Restricted dog breeds need the MAQIS Director General’s written approval before you apply for the permit.')

line('Mexico', 2, 'Coming from the United States', dog=sub('Mexico', 2, ' Cats are exempt.'), cat='Coming from the United States: cats are exempt from the screwworm inspection document.')

line('New Zealand', 1, 'Dogs brought into New Zealand')
line('New Zealand', 2, 'Questions go to', cat=sub('New Zealand', 2, 'assistance dogs, '))

line('Norway', 3, 'A dog, puppies included', dog=sub('Norway', 3, ' Cats and ferrets are not treated.'), cat='Cats and ferrets need no praziquantel tapeworm treatment before entering Norway.')

head('Oman', cat='A prior veterinary permit is required, with a rabies antibody blood test.')
line('Oman', 2, 'Under Resolution 222/2019', cat=sub('Oman', 2, V['Oman']['lines'][2].split(' On arrival')[0]))

head('Qatar', cat='You need an import licence from the Department of Animal Resources.')
line('Qatar', 2, 'Banned dog breeds')

head('Saudi Arabia', cat='A cat needs a Saudi import permit arranged by a local sponsor.')
line('Saudi Arabia', 2, 'The same page says dogs', cat='This is a US-side relay of Saudi rules, so confirm with the ministry before booking.')

line('Switzerland', 0, 'Entry from outside the EU', cat=sub('Switzerland', 0, ' Docked tails or cropped ears are a ban: dogs with them cannot be imported.'))

head('Canada', cat='Rabies proof needed from 3 months of age.')
line('Canada', 0, 'Under Canada', cat=sub('Canada', 0, ' Pet dogs from any country are not put into post-import quarantine.'))
line('Canada', 2, 'A cat of 3 months', dog=None, cat=True)
line('Canada', 3, 'A cat that does not meet', dog=None, cat=True)

head('Finland', cat='A cat must be at least 15 weeks old, with the microchip placed before the rabies vaccination.')
line('Finland', 3, 'A dog needs treatment')

head('Maldives', cat='A cat needs a vet health certificate.')
line('Maldives', 1, 'The same entry states')

line('Thailand', 1, 'Vaccines must be given', dog=sub('Thailand', 1, ' Cats: rabies and feline panleukopenia.'), cat=sub('Thailand', 1, ' Dogs: rabies, distemper, hepatitis, parvovirus and leptospirosis.'))

head('Poland', dog='The EU rules apply, with extra measures for pets from Malaysia.')
line('Poland', 2, 'Dogs and cats from Malaysia', dog=sub('Poland', 2, ' and cats from Australia'), cat=True)

raw = raw[:m.start(1)] + json.dumps(V, ensure_ascii=False, separators=(',', ':')) + raw[m.end(1):]

old = "if(_pv&&(sp==='Cat'||sp==='Dog')){var _pl=_pv.lines.slice();if(_pv[sp.toLowerCase()])_pl.push(_pv[sp.toLowerCase()]);return {status:'warn',tags:[tgT('Animal',sp)],head:_pv.head,lines:_pl,source:_pv.src,"
new = "if(_pv&&(sp==='Cat'||sp==='Dog')){var _k=sp.toLowerCase(),_v=_pv[_k+'Card']||_pv,_pick=function(x){return typeof x==='string'?x:x[_k];};var _pl=_v.lines.map(_pick).filter(Boolean);if(_v===_pv&&_pv[_k])_pl.push(_pv[_k]);return {status:'warn',tags:[tgT('Animal',sp)],head:_pick(_v.head),lines:_pl,source:_v.src,"
assert raw.count(old) == 1
raw = raw.replace(old, new)
open(P, 'w', encoding='utf8', newline='').write(raw)

# ---- ladder record + lastmod
D = '2026-11-29'
changed = ['China', 'Denmark', 'Estonia', 'Hong Kong', 'Hungary', 'Iceland', 'Israel', 'Italy', 'Kuwait', 'Luxembourg', 'Malaysia', 'Mexico',
           'New Zealand', 'Norway', 'Oman', 'Qatar', 'Saudi Arabia', 'Switzerland', 'Canada', 'Finland', 'Maldives', 'Thailand', 'Poland']
read = {
    'Denmark': 'read %s: %s' % (D, V['Denmark']['catCard']['src']['url']),
    'Italy': 'read %s (Wayback copy of 2026-01-14): %s' % (D, V['Italy']['src']['url']),
    'Malaysia': 'read %s (Wayback copy of 2026-11-28): %s' % (D, V['Malaysia']['src']['url']),
}
l = json.load(open('ladder_log.json', encoding='utf8'))
for c, line_ in read.items():
    k = 'pets/' + c.lower().replace(' ', '-')
    x = l.get(k) or {}
    x['official'] = (x.get('official') or []) + [line_]
    x['date'] = D
    l[k] = x
open('ladder_log.json', 'w', encoding='utf8', newline='').write(json.dumps(l, ensure_ascii=False, indent=1))
raw = open('lastmod_overrides.json', encoding='utf8', newline='').read()
ov = json.loads(raw)
for c in changed:
    ov['/pets/%s/' % c.lower().replace(' ', '-')] = D
out = json.dumps(ov, indent=1)
open('lastmod_overrides.json', 'w', encoding='utf8', newline='').write(out.replace('\n', '\r\n') if '\r\n' in raw else out + ('\n' if raw.endswith('\n') else ''))
print('countries', len(changed))
