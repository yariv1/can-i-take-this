# cards that look the same on one hub page (same headline + text apart from the ingredient name); working tree vs live commit
import re, html, glob, subprocess, collections, sys


def c2(x):
    return re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', ' ', x))).strip()


def cards(s):
    s = s.split('<main', 1)[-1].split('</main>')[0]
    s = re.sub(r'(?s)<(script|style|svg).*?</\1>', '', s)
    out = []
    for part in re.split(r'(?=<div class="pass )', s)[1:]:
        ing = re.search(r'class="tag tag-\w+">Ingredient · ([^<]+)<', part)
        h = re.search(r'class="headline">(.*?)</p>', part, re.S)
        d = re.search(r'<ul class="detail">(.*?)</ul>', part, re.S)
        ing = ing.group(1) if ing else ''
        head = c2(h.group(1)) if h else ''
        det = c2(d.group(1)) if d else ''
        key = head + ' | ' + det
        if ing:
            key = re.sub(re.escape(ing), 'X', key, flags=re.I)
        out.append((ing, head, det, key))
    return out


def stats(c):
    k = collections.Counter(x[3] for x in c)
    return sum(v for v in k.values() if v > 1), max(k.values()) if k else 0


f = 'medication/into/jordan/index.html'
now = cards(open(f, encoding='utf8').read())
old = cards(subprocess.run(['git', 'show', 'HEAD:' + f], capture_output=True).stdout.decode('utf8'))
for name, c in (('LIVE', old), ('LOCAL', now)):
    print('==', name, 'cards', len(c), 'repeated', stats(c)[0], 'largest group', stats(c)[1])
    for x in c:
        print('  ', x[0], '|', x[1][:70], '|', x[2][:60])
for pat in ('medication/into/*/index.html', 'food/*/index.html', 'pets/*/index.html', 'country/*/*/index.html', 'airline/*/*/index.html'):
    tot = rep = oldrep = 0
    worst = []
    for g in glob.glob(pat):
        g = g.replace('\\', '/')
        c = cards(open(g, encoding='utf8').read())
        if len(c) < 2:
            continue
        tot += 1
        n, m = stats(c)
        if n:
            rep += 1
            worst.append((n, m, g, len(c)))
        if pat.startswith('medication'):
            o = cards(subprocess.run(['git', 'show', 'HEAD:' + g], capture_output=True).stdout.decode('utf8'))
            if stats(o)[0]:
                oldrep += 1
    worst.sort(reverse=True)
    print(pat, 'pages with 2+ cards', tot, 'with repeated cards', rep, 'live', oldrep if pat.startswith('medication') else '-', worst[:6])
