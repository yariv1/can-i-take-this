# usage: get86.py <list.txt "name url"> <outdir> : download with curl, print status and medicine-related passages
import sys, re, html, subprocess, os, io

KEY = re.compile(r'(medicin|medicament|médicament|medication|medicamento|Arzneimittel|pharmaceutic|lijek|lieky|leki|dava|dawa|drugs? for personal|prescri)', re.I)
NUM = re.compile(r'(personal|own use|usage personnel|uso personal|month|mois|mes(?:es)?\b|days?\b|días|jours|package|packs?\b|boxes|prescription|receta|ordonnance|quantit|cantidad|reasonable)', re.I)
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'


def text_of(path):
    b = open(path, 'rb').read()
    if b[:4] == b'%PDF':
        from pypdf import PdfReader
        return '\n'.join((p.extract_text() or '') for p in PdfReader(io.BytesIO(b)).pages[:60])
    enc = 'utf-8'
    m = re.search(rb'charset=["\']?([\w-]+)', b[:3000])
    if m:
        enc = m.group(1).decode()
    s = b.decode(enc, 'replace')
    s = re.sub(r'(?is)<(script|style|svg|nav|header|footer|noscript)\b.*?</\1>', ' ', s)
    s = re.sub(r'(?i)</(p|li|tr|h\d|div|td)>|<br\s*/?>', '\n', s)
    s = html.unescape(re.sub(r'<[^>]+>', ' ', s))
    return s


def passages(t, limit):
    lines = [re.sub(r'\s+', ' ', x).strip() for x in t.split('\n')]
    lines = [x for x in lines if len(x) > 25]
    out, used, last = [], 0, -2
    for i, l in enumerate(lines):
        if KEY.search(l) and NUM.search(l):
            if l in out:
                continue
            l2 = l[:600]
            out.append(l2)
            used += len(l2)
            if used > limit:
                break
    return out, len(' '.join(lines))


if __name__ == '__main__':
    outdir = sys.argv[2]
    limit = int(sys.argv[3]) if len(sys.argv) > 3 else 1500
    os.makedirs(outdir, exist_ok=True)
    for row in open(sys.argv[1], encoding='utf8').read().split('\n'):
        if not row.strip():
            continue
        name, url = row.split()[:2]
        dst = os.path.join(outdir, name)
        r = subprocess.run(['curl', '-s', '-L', '-m', '40', '--max-filesize', '15000000', '-A', UA, '-H', 'Accept-Language: en', '-o', dst, '-w', '%{http_code}', url], capture_output=True, text=True)
        print('=====', name, r.stdout, url)
        if r.stdout != '200' or not os.path.exists(dst):
            continue
        try:
            p, n = passages(text_of(dst), limit)
        except Exception as e:
            print('  parse error', e)
            continue
        print('  chars', n)
        for x in p:
            print('  -', x)
