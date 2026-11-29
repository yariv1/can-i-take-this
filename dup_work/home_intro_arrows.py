# First-visit screen: one step per line with down arrows on phones; nothing but the footer below the search (user order, 2026-11-29).
def edit(path, pairs):
    s = open(path, encoding='utf8', newline='').read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:70], s.count(old))
        s = s.replace(old, new)
    open(path, 'w', encoding='utf8', newline='').write(s)


edit('canitakethis.html', [
    (".isteps{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-bottom:20px}.isteps li{width:auto;min-height:0;margin:0}.isteps li+li::before{content:none}",
     '.isteps{display:block;padding-bottom:20px}.isteps li{width:auto;min-height:0;margin:0;display:flex;align-items:center;gap:10px;padding:8px 12px}'
     '.isteps li span{flex:none;width:14px;margin:0}.isteps li+li{margin-top:26px}'
     '.isteps li+li::before{content:"' + chr(92) + '2193";right:auto;left:0;width:100%;top:auto;bottom:100%;transform:none;height:26px;line-height:26px;font-size:20px}'),
    ("html.intro-on :is(#seg,#bagBlock,#catLabel,#cats,#subArea,#itemBlock,#animalBlock,#passWrap){display:none!important}",
     "html.intro-on :is(#seg,#bagBlock,#catLabel,#cats,#subArea,#itemBlock,#animalBlock,#passWrap,.hguides,.seo>:not(footer)){display:none!important}"),
])
edit('DESIGN_SYSTEM.md', [
    ('4 step boxes (2 x 2 under 640px)', '4 step boxes with arrows between them (in a row; under 640px one per line with down arrows)'),
    ('Guides, links and footer stay below the first screen.', 'Guides and the text and link blocks are hidden until the full page opens; only the footer stays, below the first screen (user order 2026-11-29).'),
])
print('ok')
