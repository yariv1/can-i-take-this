# Travel warning pages, user order 2026-12-08: refresh every few hours, fix cut texts, Bahamas, Mexico "checked" time, honest wording.
def edit(path, pairs):
    s = open(path, encoding='utf8', newline='').read()
    for item in pairs:
        old, new = item[0], item[1]
        if '\r\n' in s:
            old, new = old.replace('\n', '\r\n'), new.replace('\n', '\r\n')
        count = item[2] if len(item) > 2 else 1
        assert s.count(old) == count, (path, old[:80], s.count(old))
        s = s.replace(old, new)
    open(path, 'w', encoding='utf8', newline='').write(s)


# hourly schedule (GitHub delays and drops scheduled runs, so ask often); "checked" time rewritten after 2.5 h
edit('.github/workflows/refresh-advisories.yml', [
    ('# Re-reads the official US, UK and Canada advisory feeds every 6 hours and commits',
     '# Re-reads the official US, UK and Canada advisory feeds (scheduled hourly; GitHub delays or drops some runs) and commits'),
    ('# (or at least once a day, so', '# (or when the stored copy is over 2.5 hours old, so'),
    ("- cron: '17 */6 * * *'", "- cron: '41 * * * *'"),
])

edit('update_advisories.js', [
    ('> 24 * 3600 * 1000', '> STALE_MS', 3),
    ("const sleep = ms =>", "const STALE_MS = 2.5 * 3600 * 1000; // rewrite a data file at least this often, so the page's \"checked\" time stays recent\nconst sleep = ms =>"),
    ('or at least once a day so the visible "checked" time stays recent (keeps scheduled commits quiet)',
     'or when it is older than STALE_MS so the visible "checked" time stays recent'),
    ('by the scheduled job every 6 hours.', 'by the scheduled job (hourly schedule).'),
    # Bahamas: the GOV.UK slug is the-bahamas
    ("const UK_ALIAS = { ", "const UK_ALIAS = { 'bahamas': 'the-bahamas', "),
    # a stray "Please" left after removing "Please read the entire Travel Advisory"
    ("reason = reason.replace(/\\.\\s*Please read.*$/i, '')", "reason = reason.replace(/\\.\\s*Please( read.*)?$/i, '')"),
    # UK warnings whose places are in a list under the sentence: keep the places
    ("async function uk(countries) {",
     """// FCDO warning paragraphs. When the places are in a list under the sentence ("... travel to:"), the list is kept.
function ukWarnings(body) {
  const { JSDOM } = require('jsdom');
  const doc = new JSDOM(String(body || '')).window.document;
  const tidy = s => String(s).replace(/\\s+/g, ' ').trim().replace(/[.;,]$/, '');
  return [...doc.querySelectorAll('p')].map(p => {
    const t = p.textContent.replace(/\\s+/g, ' ').trim();
    if (!/^FCDO advises against (?:all but essential travel|all travel) (?:to|within)/.test(t)) return null;
    const next = p.nextElementSibling;
    if (!/(:|\\b(?:to|within|of))$/.test(t)) return { text: t, listed: false };
    // the places follow as a list, or (Lebanon) as a plain paragraph
    let items = [];
    if (next && /^(UL|OL)$/.test(next.tagName)) items = [...next.querySelectorAll('li')].filter(li => !li.querySelector('li')).map(li => tidy(li.textContent));
    else if (next && next.tagName === 'P' && !/^(FCDO|Find out)/.test(next.textContent.trim())) items = [tidy(next.textContent)];
    items = items.filter(Boolean);
    return items.length ? { text: t.replace(/:$/, '') + ': ' + items.join('; ') + '.', listed: true } : null;
  }).filter(Boolean).slice(0, 2);
}

async function uk(countries) {"""),
    ("""      const txt = plain(wp && wp.body);
      const paras = [];
      String(wp && wp.body || '').replace(/<p[^>]*>([\\s\\S]*?)<\\/p>/gi, (m, p1) => { paras.push(plain(p1)); return m; });
      const sents = paras.filter(x => /^FCDO advises against (?:all but essential travel|all travel) (?:to|within)/.test(x)).slice(0, 2)
        .map(x => clip(""",
     """      const sents = ukWarnings(wp && wp.body)
        .map(w => w.listed ? clip(w.text, 1500) : clip(""",),
    ("clip(x.split(/\\.\\s+(?=[A-Z])/)[0]", "clip(w.text.split(/\\.\\s+(?=[A-Z])/)[0]"),
    ("""        const paras = []; String(wp && wp.body || '').replace(/<p[^>]*>([\\s\\S]*?)<\\/p>/gi, (x, t) => { paras.push(plain(t)); return x; });
        const sents = paras.filter(x => /^FCDO advises against (?:all but essential travel|all travel) (?:to|within)/.test(x)).slice(0, 2).map(x => clip(x.replace(/\\.$/, ''), 300));""",
     """        const sents = ukWarnings(wp && wp.body).map(w => clip(w.text.replace(/\\.$/, '') + '.', 1500));"""),
])

# Level 4 cards hid UK text over 260 characters; the lists of places are longer
edit('level4_shared.js', [("t.length <= 260 ? t : ''", "t.length <= 3100 ? t.replace(/\.$/, '') : ''")])

# Mexico: the "checked" time follows the loaded data
edit('mexico_client.js', [
    ("    mark(); applyFilter();\n  });",
     """    var d = mx && new Date(mx.updated), stampEl = document.getElementById('mx-updated');
    if (stampEl && d && !isNaN(d)) stampEl.textContent = d.getUTCDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getUTCMonth()] + ' ' + d.getUTCFullYear() + ', ' + ('0' + d.getUTCHours()).slice(-2) + ':' + ('0' + d.getUTCMinutes()).slice(-2) + ' UTC';
    mark(); applyFilter();
  });"""),
    ('rebuilt every 6 hours', 'rebuilt several times a day'),
])

STAT = ("['6 hours', 'between automatic checks of the official feeds']", "['Several', 'automatic checks of the official feeds a day']")
edit('travel_warning_guide.js', [
    ('checked automatically every 6 hours', 'checked automatically several times a day'),
    STAT,
    ('automatically every 6 hours.', 'automatically several times a day.'),
])
edit('travel_warning_client.js', [('6-hourly data file', 'scheduled data file')])
edit('caribbean_guide.js', [
    ('refreshed every 6 hours.', 'refreshed several times a day.'),
    ('re-checked every 6 hours', 're-checked several times a day'),
    STAT,
    ('refreshes every 6 hours', 'refreshes several times a day'),
])
edit('level4_guide.js', [
    ('refreshed every 6 hours.', 'refreshed several times a day.'),
    ('re-checked every 6 hours', 're-checked several times a day'),
    ('re-checks every 6 hours', 're-checks several times a day'),
    ('every 6 hours, so it is current', 'several times a day, so it stays current'),
    ('updated every 6 hours.', 'updated several times a day.'),
])
edit('level4_client.js', [('rebuilt every 6 hours', 'rebuilt several times a day')])
edit('mexico_guide.js', [
    ('refresh every 6 hours from', 'refresh several times a day from'),
    ('both refreshed every 6 hours', 'both refreshed several times a day'),
    ('refresh every 6 hours.', 'refresh several times a day.'),
])
edit('turks_caicos_guide.js', [
    ('refreshed every 6 hours.', 'refreshed several times a day.'),
    ('checked every 6 hours', 'checked several times a day'),
    ('automatically every 6 hours.', 'automatically several times a day.'),
])
for f in ('caribbean_shared.js', 'level4_shared.js'):
    edit(f, [('6-hourly refresh', 'scheduled refresh')])
edit('seo_post.js', [('refresh every 6 hours', 'refresh several times a day')])
edit('mexico_us.json', [('the 6-hour job', 'the scheduled job')])
print('ok')
