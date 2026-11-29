# First-visit screen, user order 2026-11-29: phone steps scroll sideways, more room around the divider,
# "How it works" centred on the same line as "+ Add a connection".
import subprocess

B = chr(92)


def edit(path, pairs):
    s = open(path, encoding='utf8', newline='').read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:70], s.count(old))
        s = s.replace(old, new)
    open(path, 'w', encoding='utf8', newline='').write(s)


bar = subprocess.run(['node', '-e', "process.stdout.write(require('./scrollbar_css.js').h('.isteps',true))"],
                     capture_output=True, text=True, encoding='utf8', check=True).stdout
old_mobile = ('.isteps{display:block;padding-bottom:20px}.isteps li{width:auto;min-height:0;margin:0;display:flex;align-items:center;gap:10px;padding:8px 12px}'
              '.isteps li span{flex:none;width:14px;margin:0}.isteps li+li{margin-top:26px}'
              '.isteps li+li::before{content:"' + B + '2193";right:auto;left:0;width:100%;top:auto;bottom:100%;transform:none;height:26px;line-height:26px;font-size:20px}'
              '.intro-start{margin:16px 0 10px}}')
new_mobile = ('.isteps{overflow-x:auto;overscroll-behavior-x:contain;margin:0 -18px;padding:0 18px;border:0}'
              '.isteps li{flex:none;width:116px;min-height:98px;margin-right:19px}'
              '.isteps li+li::before{content:"' + B + '2794";width:19px;font-size:18px}'
              '.intro-start{margin:40px 0 10px;padding-top:36px;border-top:1px solid var(--line)}}\n'
              '@media(max-width:640px) and (hover:none){.isteps{scrollbar-width:none}.isteps::-webkit-scrollbar{display:none}}\n'
              '@media(max-width:640px) and (hover:hover){' + bar + '}')

edit('canitakethis.html', [
    (old_mobile, new_mobile),
    ('#introHow{float:right;padding:5px 0}',
     '.via{display:flex;flex-wrap:wrap;align-items:center}.via .via-row{order:3;width:100%}#introHow{order:2;margin-left:auto;padding:6px 2px}'),
    ('<li><span>3</span>Carry-on or checked bag? (on the plane)</li>', '<li><span>3</span>Carry-on OR checked-in bag?</li>'),
])
edit('DESIGN_SYSTEM.md', [
    ('4 step boxes with arrows between them (in a row; under 640px one per line with down arrows)',
     '4 step boxes in one row with arrows between them (under 640px the row scrolls sideways to the screen edge, 116px boxes; scrollbar hidden on touch; 40px above and 36px below the divider)'),
    ('Returning visitors get the full page with a "How it works" link.',
     'Returning visitors get the full page with a "How it works" link, on the same line as "+ Add a connection", vertically centred.'),
])
print('ok')
