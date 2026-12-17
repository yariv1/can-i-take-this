import io,re,json
s=io.open('airline_wifi.js',encoding='utf-8',newline='').read()
i=s.index("slug: 'air-india', slab"); k=s.index("ETIHAD ----",i); b=s[i:k]
def r(old,new,n=1):
    global b
    assert b.count(old)==n,(old,b.count(old)); b=b.replace(old,new)
b=b.replace("checked: '14 October 2026'","checked: '17 December 2026'").replace('checked 14 October 2026','checked 17 December 2026')
r('Paid plans from INR 299.','Paid plans from INR 99.')
r('Everyone else buys a plan, from INR 299.','Everyone else buys a plan, from INR 99.')
r("'From INR 299', 'Chat, Browsing or Streaming'","'From INR 99', 'Chat, Browsing or Streaming'")
r('Air India lists Chat and Text full flight at INR 399, Basic Browsing at INR 299 (1 hour), INR 699 (3 hours) or INR 1,199 (full flight), and Streaming full flight at INR 2,699.',
  'Air India lists Chat and Text for the full flight from INR 99, Browsing at INR 299 (1 hour), from INR 399 (3 hours or full flight), and Streaming for the full flight from INR 999.')
r("'Chat INR 399 for the full flight. Browsing INR 299 for 1 hour, INR 699 for 3 hours, INR 1,199 for the full flight. Streaming INR 2,699 for the full flight.'",
  "'Chat and Text from INR 99 for the full flight. Browsing INR 299 for 1 hour, from INR 399 for 3 hours or the full flight. Streaming from INR 999 for the full flight.'")
r("[['Chat and Text, full flight', 'INR 399'], ['Basic Browsing, 1 hour', 'INR 299'], ['Basic Browsing, 3 hours', 'INR 699'], ['Basic Browsing, full flight', 'INR 1,199'], ['Streaming, full flight', 'INR 2,699']",
  "[['Chat and Text, full flight', 'From INR 99'], ['Browsing, 1 hour', 'INR 299'], ['Browsing, 3 hours', 'From INR 399'], ['Browsing, full flight', 'From INR 399'], ['Streaming, full flight', 'From INR 999']")
io.open('airline_wifi.js','w',encoding='utf-8',newline='').write(s[:i]+b+s[k:])
s=io.open('lastmod_overrides.json',encoding='utf-8',newline='').read()
assert '"/airline/air-india/wifi/": "2026-12-17"' in s
