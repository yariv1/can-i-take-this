# medication cards against the page's own text
import re, html, json, glob, os, sys, collections


def c2(x):
    return re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', ' ', x))).strip()


MEDU = json.load(open('med_unique.json', encoding='utf8'))
rows = []
for drug in MEDU:
    for f in glob.glob('medication/%s/*/index.html' % drug):
        cn = f.replace(chr(92), '/').split('/')[2]
        s = open(f, encoding='utf8').read().split('<main', 1)[-1].split('</main>')[0].split('Related rules and guides')[0]
        s = re.sub(r'(?s)<(script|style|svg).*?</\1>', '', s)
        st = re.search(r'class="pass (\w+)', s)
        h = re.search(r'class="headline">(.*?)</p>', s, re.S)
        d = re.search(r'<ul class="detail">(.*?)</ul>', s, re.S)
        foot = re.search(r'<div class="src">(.*?)</div>', s, re.S)
        links = re.findall(r'class="hitem" href="([^"]+)"', s)
        k = s.find('class="bd-')
        body = c2(s[k:]) if k > 0 else ''
        rows.append(dict(drug=drug, cn=cn, st=st.group(1) if st else '', h=c2(h.group(1)) if h else '', d=c2(d.group(1)) if d else '',
                         foot=c2(foot.group(1))[:30] if foot else '', links=links, text=MEDU[drug].get(cn, ''), body=body))
json.dump(rows, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'med85.json'), 'w', encoding='utf8'), ensure_ascii=False)
print('rows', len(rows))
print(collections.Counter(r['st'] for r in rows))
print(collections.Counter(r['foot'][:22] for r in rows))
print(collections.Counter(r['h'] for r in rows).most_common(30))
print('nobody', sum(1 for r in rows if r['body']), 'with body')
