import re
TAIL = 'To be more sure and learn further, please check the links placed here above.'
OK = 'Please confirm with the links above.'
NOTE = '<div class="hnote">To be 100% sure, we always recommend confirming with the official channels.</div>'
UN_OLD = 'The rules above are taken from unofficial sources. It doesn’t mean that they are not correct, just not officially from '

R = {
 'airline_compensation.js': [
  ("'" + UN_OLD + "' + n + '. " + TAIL + "'", "'Not published by ' + n + '. Please confirm before you fly.'"),
  ("'The rule above is from the official airline rules. " + TAIL + "'", "'" + OK + "'"),
  (NOTE, '')],
 'airline_medication.js': [
  ("('" + UN_OLD + "' + cfg.name + '. " + TAIL + "')", "('Not published by ' + cfg.name + '. Please confirm before you fly.')")],
 'baggage_detail.js': [
  (NOTE, ''),
  ('The rule above is from the official airline rules. ' + TAIL, OK),
  ("(unofficial ? 'This page uses an unofficial source, named above. Rules change, so confirm with the airline before you fly.' :", "(unofficial ? '' :")],
 'build.js': [
  ("'" + UN_OLD + "'+n+'. " + TAIL + "'", "'Not published by '+n+'. Please confirm before you travel.'"),
  ('The rule above is from the official rules. ' + TAIL, OK),
  ('The rule above is from official airline and airport pages. ' + TAIL, 'From airline and airport pages. ' + OK),
  ('The rule above is from the official airline rules. ' + TAIL, OK),
  (NOTE, '')],
 'canitakethis.html': [
  ('The rule above is from the official airline rules. ' + TAIL, OK),
  ('The rule above is from official airline and airport pages. ' + TAIL, 'From airline and airport pages. ' + OK),
  ('The rule above is taken from an unofficial source. ' + TAIL, 'Not published by the airline. Please confirm before you fly.'),
  ("'" + UN_OLD + "'+esc(S.country)+'. " + TAIL + " '", "'Not an official '+esc(S.country)+' source. Please confirm before you travel. '"),
  ('The rule above is from the official rules. ' + TAIL, OK),
  (NOTE, '')],
 'food_detail.js': [
  (NOTE, ''),
  (UN_OLD.replace('’', '\\u2019') + "' + c.name + '. " + TAIL, "Not an official ' + c.name + ' source. Please confirm before you travel."),
  ('The rule above is from the official rules. ' + TAIL, OK)],
 'page_typeahead.js': [(NOTE, '')],
}
for f, subs in R.items():
    s = open(f, encoding='utf-8', newline='').read()
    for old, new in subs:
        n = s.count(old)
        if not n:
            old2 = old.replace('doesn’t', 'doesn\\u2019t')
            n = s.count(old2)
            old = old2 if n else old
        print(f, n, old[:50])
        assert n, (f, old)
        s = s.replace(old, new)
    open(f, 'w', encoding='utf-8', newline='').write(s)
