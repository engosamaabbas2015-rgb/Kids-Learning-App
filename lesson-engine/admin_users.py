#!/usr/bin/env python3 -I
"""Admin phones for fahem-admin (only Osama decides who). python3 -I admin_users.py list | add PHONE [NAME] | del PHONE | newcode PHONE
add/newcode print a one-time 8-digit code: give it to Osama, who should change it on the admin page (🔑 غيّر كود دخولك)."""
import sys,os,json,re,secrets,hashlib,urllib.request,urllib.parse
D=os.path.dirname(os.path.abspath(__file__));cfg=json.load(open(os.path.join(D,'auth.json'),encoding='utf8'))
A='869a8185f9f713747f0c3c83a30b9fc4';NS=f"https://api.cloudflare.com/client/v4/accounts/{A}/storage/kv/namespaces/{cfg['kv_id']}"
H={'Authorization':'Bearer proxy-injected'}
def req(m,u,data=None,raw=False):
    r=urllib.request.urlopen(urllib.request.Request(NS+u,data,dict(H,**({'Content-Type':'text/plain'} if data else {})),method=m),timeout=60).read()
    return r if raw else json.loads(r)
def phone(x):
    d=re.sub(r'\D','',x);d=d[2:] if d.startswith('20') and len(d)==12 else d
    if not re.fullmatch(r'01[0125]\d{8}',d):sys.exit('bad phone: '+x)
    return d
def put(p,rec):req('PUT','/values/'+urllib.parse.quote('adm:'+p,safe=''),json.dumps(rec,ensure_ascii=False).encode())
def get(p):
    try:return json.loads(req('GET','/values/'+urllib.parse.quote('adm:'+p,safe=''),raw=True))
    except urllib.error.HTTPError as e:
        if e.code==404:return None
        raise
cmd=sys.argv[1] if len(sys.argv)>1 else 'list'
if cmd=='list':
    for k in req('GET','/keys?prefix=adm:')['result']:print(k['name'][4:])
elif cmd in('add','newcode'):
    p=phone(sys.argv[2]);old=get(p)
    if cmd=='add' and old:sys.exit('already an admin (use newcode)')
    if cmd=='newcode' and not old:sys.exit('not an admin')
    code=''.join(secrets.choice('0123456789') for _ in range(8))
    rec=old or {'n':' '.join(sys.argv[3:])[:60]};rec['h']=hashlib.sha256(f'{code}:{p}:adm'.encode()).hexdigest();rec['v']=(rec.get('v') or 0)+1
    put(p,rec);print(p,'admin code:',code)
elif cmd=='del':
    p=phone(sys.argv[2]);req('DELETE','/values/'+urllib.parse.quote('adm:'+p,safe=''));print('deleted',p)
else:sys.exit(__doc__)
