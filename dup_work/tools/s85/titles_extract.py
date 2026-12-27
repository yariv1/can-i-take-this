import os,re,json,collections
root=r'C:/Users/yariv/Utility Website/can-i-take-this'
out=[]
for d,ds,fs in os.walk(root):
    ds[:]=[x for x in ds if x not in('node_modules','.git','dup_work','.claude')]
    if 'index.html' in fs:
        p=os.path.join(d,'index.html')
        try:h=open(p,encoding='utf8',errors='ignore').read(60000)
        except:continue
        t=re.search(r'<title>(.*?)</title>',h,re.S)
        m=re.search(r'<meta name="description" content="(.*?)"',h,re.S)
        rel=os.path.relpath(d,root).replace('\\','/')
        out.append({'p':rel,'t':t.group(1).strip() if t else '','d':m.group(1) if m else ''})
json.dump(out,open(os.environ['TEMP']+'/aud/t.json','w',encoding='utf8'))
print(len(out))
c=collections.Counter()
for o in out:
    parts=o['p'].split('/')
    k=parts[0]+('/'+parts[2] if parts[0]=='airline' and len(parts)>2 else '')
    c[k]+=1
for k,v in c.most_common(40):print(k,v)
