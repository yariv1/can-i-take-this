#!/bin/bash
u="$1"; h=$(echo -n "$u" | md5sum | cut -c1-12); f=".tmp_src/ctry/$h"
code=$(curl -sL -m 40 -A "Mozilla/5.0" -o "$f.raw" -w "%{http_code}" "$u")
src="live"
if [ "$code" != "200" ] || [ $(stat -c%s "$f.raw" 2>/dev/null || echo 0) -lt 3000 ]; then
  code2=$(curl -sL -m 60 -A "Mozilla/5.0" -o "$f.raw" -w "%{http_code}" "https://web.archive.org/web/2026/$u"); src="archive:$code2"
fi
if head -c 5 "$f.raw" | grep -q "%PDF"; then python -W ignore -c "
import pypdf,sys,logging
logging.disable(logging.CRITICAL)
r=pypdf.PdfReader('$f.raw');print(' '.join((p.extract_text() or '') for p in r.pages))" > "$f.txt" 2>/dev/null
else sed 's/<script[^>]*>.*<\/script>//g;s/<[^>]*>/ /g' "$f.raw" | tr -s ' \n\t' ' ' > "$f.txt"; fi
echo "$h $code $src $(stat -c%s $f.txt) $u" >> .tmp_src/ctry/index.txt
