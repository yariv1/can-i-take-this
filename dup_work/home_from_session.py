# A picked "Leaving from" lasts only while the tab is open (user order, 2026-11-29); a new visit starts from the current location.
def edit(path, pairs):
    s = open(path, encoding='utf8', newline='').read()
    for old, new, count in pairs:
        assert s.count(old) == count, (path, old[:70], s.count(old))
        s = s.replace(old, new)
    open(path, 'w', encoding='utf8', newline='').write(s)


edit('canitakethis.html', [
    ("function initFrom(){var c='';try{c=localStorage.getItem('citt_from')||'';}catch(e){}",
     "function initFrom(){var c='';try{localStorage.removeItem('citt_from');}catch(e){}try{c=sessionStorage.getItem('citt_from')||'';}catch(e){}", 1),
    ("function fromSure(){var c='';try{c=localStorage.getItem('citt_from')||'';}catch(e){}",
     "function fromSure(){var c='';try{c=sessionStorage.getItem('citt_from')||'';}catch(e){}", 1),
    ("try{localStorage.setItem('citt_from',code);}catch(e){}",
     "try{sessionStorage.setItem('citt_from',code);}catch(e){}", 1),
])
edit('audit_trip_from.js', [
    (r"""if(/localStorage\.(get|set)Item\('citt_from'/.test(s)){var re=/try\{[^}]*localStorage\.(get|set)Item\('citt_from'/g;var n=(s.match(/localStorage\.(get|set)Item\('citt_from'/g)||[]).length""",
     r"""if(/localStorage\.(get|set)Item\('citt_from'/.test(s))bad(f+' departure pick must not outlive the tab');
  if(/sessionStorage\.(get|set)Item\('citt_from'/.test(s)){var re=/try\{[^}]*sessionStorage\.(get|set)Item\('citt_from'/g;var n=(s.match(/sessionStorage\.(get|set)Item\('citt_from'/g)||[]).length""", 1),
])
edit('DESIGN_SYSTEM.md', [
    ("The user's choice is remembered on the device (`citt_from`, always in try/catch).",
     "The user's choice lasts only while the tab is open (`citt_from` in sessionStorage, always in try/catch; user order 2026-11-29); a new visit starts from the current location again.", 1),
])
print('ok')
