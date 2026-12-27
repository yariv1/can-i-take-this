import re
h=open('arg.html',encoding='utf8').read()
css=re.findall(r'<style[^>]*>(.*?)</style>',h,re.S)[0]
rows=[
("💶","Cash","US$10,000 or more (foreign or Argentine currency)","declare","Declare","On arrival in Argentina: fill in the customs declaration","/country/argentina/cash/"),
("🥃","Alcohol","2 litres from far away, 1 litre from a neighbour","go","No, if within allowance","On arrival in Argentina. Declare only if you go over the allowance and owe duty","/country/argentina/alcohol/"),
("🚬","Tobacco","400 cigarettes and 50 cigars from far away, 200 and 20 from a neighbour","go","No, if within allowance","On arrival in Argentina. Declare only if you go over the allowance and owe duty","/country/argentina/tobacco/"),
("🥩","Food","Labelled, producer-packaged food in personal quantities is allowed. Meat, dairy and fresh fruit have their own rules","declare","When unsure, declare","On arrival in Argentina: declare to the agriculture service SENASA","/food/argentina/"),
("🌱","Plants and seeds","Not permitted","stop","Do not bring","On arrival in Argentina: SENASA can seize them at the airport","/country/argentina/plants-seeds/"),
("💊","Medication","ADHD medicines and codeine need a legalised prescription (up to 30 days). Some cold medicines are banned","declare","Check","On arrival in Argentina: authorities may ask to see your prescription","/medication/into/argentina/"),
("💨","Vapes","Rules changed in 2026: disposables are banned and no traveller allowance is published","declare","Check","Check with Argentine customs before you fly. Rules apply on arrival","/country/argentina/vaping/"),
("🐕","Pets","Dog or cat: veterinary certificate with Spanish text, microchip, rabies vaccination","declare","Paperwork needed","Before you fly: get the certificate from your vet. On arrival in Argentina: show it to SENASA","/pets/argentina/"),
]
def chip(k,t): return f'<span class="dx-chip dx-{k}">{t}</span>'
tr=''.join(f'<tr><td class="dx-item"><span class="dx-ico">{i}</span>{n}</td><td>{r}</td><td>{chip(k,c)}</td><td>{w}</td><td><a href="https://canitakethis.co{l}">Full rule</a></td></tr>' for i,n,r,k,c,w,l in rows)
air=[("Liquids over 100 ml, power banks, vapes in the cabin","Set by your airline and the departure airport, not by Argentina","/airline/")]
html=f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MOCKUP: What to declare in Argentina</title><style>{css}
body{{padding:24px 16px}}.dx{{max-width:960px;margin:0 auto}}
.dx-banner{{background:#F5B841;color:#1B2233;padding:8px 12px;border-radius:8px;font-size:14px;margin-bottom:18px}}
.dx h1{{font-size:28px;margin:0 0 6px}}.dx p.sub{{color:var(--muted);margin:0 0 18px}}
.dx h2{{font-size:18px;margin:26px 0 8px}}
.dx-tbl{{width:100%;border-collapse:collapse;background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow:hidden}}
.dx-tbl th{{text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);padding:10px 12px;border-bottom:1px solid var(--line)}}
.dx-tbl td{{padding:12px;border-bottom:1px solid var(--line);vertical-align:top;font-size:15px;line-height:1.4}}
.dx-tbl tr:last-child td{{border-bottom:0}}.dx-item{{font-weight:600;white-space:nowrap}}.dx-ico{{margin-right:8px}}
.dx-chip{{display:inline-block;padding:3px 10px;border-radius:8px;font-size:13px;font-weight:600;white-space:nowrap}}
.dx-go{{background:rgba(47,207,155,.18);color:var(--tg-green)}}.dx-declare{{background:rgba(245,184,65,.18);color:var(--tg-amber)}}.dx-stop{{background:rgba(255,107,107,.18);color:var(--tg-stop)}}
.dx a{{color:var(--accent)}}.dx-note{{color:var(--muted);font-size:13px;margin-top:10px}}
.dx-air{{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:12px 14px;font-size:15px}}
@media(max-width:720px){{.dx-tbl thead{{display:none}}.dx-tbl,.dx-tbl tbody,.dx-tbl tr,.dx-tbl td{{display:block;width:100%}}.dx-tbl tr{{border-bottom:1px solid var(--line);padding:8px 0}}.dx-tbl td{{border:0;padding:4px 12px}}.dx-item{{font-size:17px}}}}
</style></head><body><div class="dx">
<div class="dx-banner"><b>MOCKUP, not live.</b> Draft for review. All rows come from the existing Argentina pages; nothing here is new research.</div>
<h1>What to declare when you travel to Argentina</h1>
<p class="sub">A quick overview: what you must declare, and when. Tap "Full rule" for the details and the official source.</p>
<h2>At arrival in Argentina (customs)</h2>
<table class="dx-tbl"><thead><tr><th>Item</th><th>The rule</th><th>Declare?</th><th>When</th><th></th></tr></thead><tbody>{tr}</tbody></table>
<p class="dx-note">Limits and forms change often: confirm with Argentine customs (ARCA) before you travel.</p>
<h2>At check-in and airport security (airline rules)</h2>
<div class="dx-air"><b>Liquids over 100 ml, power banks, vapes in the cabin.</b> These are set by your airline and the departure airport, not by Argentina. Check your airline: <a href="https://canitakethis.co/airline/">airline rules</a>.</div>
</div></body></html>'''
open(r'C:/Users/yariv/Utility Website/can-i-take-this/MOCKUP_declare_table_argentina.html','w',encoding='utf8').write(html)
print(len(html))
