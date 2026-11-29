import re, html, glob, sys
sys.stdout.reconfigure(encoding='utf8')
exec(open(sys.argv[1], encoding='utf8').read().split('rows=[]')[0])
changed = "canada china denmark estonia finland hong-kong hungary iceland israel italy kuwait luxembourg malaysia maldives mexico new-zealand norway oman poland qatar saudi-arabia switzerland thailand".split()
for c in changed:
    s = open('pets/%s/index.html' % c, encoding='utf8').read()
    k = cards(s)
    banners = re.findall(r'class="pass (\w+)"', s)
    sub = [c2(x) for x in re.findall(r'(?s)<div class="pass .*?<div class="(?:bsub|sub|vsub)[^"]*">(.*?)</div>', s)]
    print('##', c, banners, sub)
    print('  CAT head:', k[1][0])
    for w in re.findall(r'[^.]*\b(?:[Dd]ogs?|[Pp]upp\w+|[Bb]reeds?)\b[^.]*', k[1][1] + ' ' + k[1][0]):
        print('    cat mentions:', w.strip()[:140])
    i = s.find('Animal · Cat')
    print('  cat banner:', c2(s[:i])[-70:])
