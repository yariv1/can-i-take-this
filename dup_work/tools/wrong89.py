import re,html,glob,subprocess,collections,sys
exec(open(sys.argv[1],encoding='utf8').read().split('rows=[]')[0])
DOG=re.compile(r'\b(dogs?|pupp(y|ies)|breeds?|pit ?bulls?|tapeworm|Echinococcus)\b',re.I)
CAT=re.compile(r'\b(cats?|kittens?|felines?|pets?|animals?|ferrets?)\b',re.I)
CATONLY=re.compile(r'\b(cats?|kittens?|felines?)\b',re.I)
pages={};
for g in sorted(glob.glob('pets/*/index.html')):
    g=g.replace(chr(92),'/');c=cards(open(g,encoding='utf8').read())
    if len(c)<2 or c[0][:2]!=c[1][:2]: continue
    head,det=c[1][0],c[1][1]
    sents=[head]+re.split(r'(?<=[.!?])\s+',det)
    d=[x for x in sents if DOG.search(x) and not CAT.search(x)]
    k=[x for x in sents if CATONLY.search(x) and not re.search(r'\b(dogs?|pupp|pets?|animals?|ferrets?)',x,re.I)]
    if d or k: pages[g.split('/')[1]]=(d,k)
print('pages with dog-only text on the cat card',sum(1 for v in pages.values() if v[0]),'| cat-only text on the dog card',sum(1 for v in pages.values() if v[1]))
for n,(d,k) in pages.items():
    print('##',n)
    for x in d[:3]: print('   DOG:',x[:150])
    for x in k[:2]: print('   CAT:',x[:150])
