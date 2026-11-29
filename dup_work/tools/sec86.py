# usage: sec86.py mode ...  : print medicine sections of downloaded pages
import sys, re, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from get86 import text_of
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dl86')


def clean(f):
    t = text_of(os.path.join(D, f))
    t = re.sub(r'[ \t\r\xa0]+', ' ', t)
    return re.sub(r'\n\s*\n+', '\n', t)


if sys.argv[1] == 'fcdo':
    for f in sorted(os.listdir(D)):
        if not f.endswith('-fcdo'):
            continue
        t = clean(f)
        m = re.search(r'\n ?(Medication and prescriptions|Medication|Medicines?|Prescription medicines?)\s*\n(.*?)(?=\n ?(Healthcare facilities|Healthcare in|Travel and mental health|Emergency medical|Health risks|COVID|Vaccin|Mental health)\b)', t, re.S)
        upd = re.search(r'Updated:?\s*\n?\s*(\d+ \w+ \d{4})', t)
        print('######', f, upd.group(1) if upd else '')
        print(m.group(2)[:int(sys.argv[2])] if m else '(no medication section)')
else:
    for spec in sys.argv[2:]:
        f, key, back, n = spec.split('|')
        t = clean(f)
        hits = [x.start() for x in re.finditer(key, t, re.I)]
        print('######', f, key, 'hits', len(hits))
        last = -10000
        k = 0
        for i in hits:
            if i - last < int(n):
                continue
            print('..', t[max(0, i - int(back)):i + int(n)])
            last = i
            k += 1
            if k >= 3:
                break
