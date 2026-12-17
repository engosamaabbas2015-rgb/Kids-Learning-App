#!/usr/bin/env python3 -I
"""python3 -I deploy_worker.py WORKER_NAME SITE_DIR              open site (free demos; add --kv-audio when the clips make it bigger than 3 MB): serves every .html in SITE_DIR
python3 -I deploy_worker.py WORKER_NAME SITE_DIR --auth       paid course: same files behind our phone + code login (auth_worker.js)
python3 -I deploy_worker.py --admin                           students admin page (admin_worker.js), phone + admin code login
Course and admin settings: auth.json (WORKER_NAME = course id there). The KV namespace is created on first use and saved in auth.json.
--dry writes the script (DRY_OUT or NAME.worker.js) instead of uploading, for local tests.
Uses the proxy-injected Cloudflare token. (wrangler's assets upload fails here: the proxy replaces the upload JWT.)"""
import sys,os,re,json,uuid,base64,hashlib,urllib.request,urllib.parse
D=os.path.dirname(os.path.abspath(__file__));A='869a8185f9f713747f0c3c83a30b9fc4'
API=f'https://api.cloudflare.com/client/v4/accounts/{A}';H={'Authorization':'Bearer proxy-injected'}
def call(method,url,data=None,ctype='application/json',timeout=60):
    req=urllib.request.Request(API+url,data,dict(H,**({'Content-Type':ctype} if data is not None else {})),method=method)
    try:r=json.load(urllib.request.urlopen(req,timeout=timeout))
    except urllib.error.HTTPError as e:r=json.load(e)
    if not r.get('success'):sys.exit(f'{method} {url}: {r.get("errors")}')
    return r['result']
args=[a for a in sys.argv[1:] if not a.startswith('--')];flags={a for a in sys.argv[1:] if a.startswith('--')}
cfg_path=os.path.join(D,'auth.json');cfg=json.load(open(cfg_path,encoding='utf8'))
def kv_id():
    if not cfg['kv_id']:
        cfg['kv_id']=call('POST','/storage/kv/namespaces',json.dumps({'title':cfg['kv_title']}).encode())['id']
        json.dump(cfg,open(cfg_path,'w',encoding='utf8'),ensure_ascii=False,indent=1);print('created KV namespace',cfg['kv_id'],'(saved in auth.json: commit it)')
    return cfg['kv_id']
bindings=[]
if '--admin' in flags:
    name=cfg['admin']['worker']
    conf={'courses':{k:{'title':v['title'],'url':v['url']} for k,v in cfg['courses'].items()}}   # admins log in with phone + admin code (admin_users.py)
    js='const CONF='+json.dumps(conf,ensure_ascii=False)+';\n'+open(os.path.join(D,'admin_worker.js'),encoding='utf8').read()
    bindings=[{'type':'kv_namespace','name':'DB','namespace_id':kv_id()}];files=[]
else:
    name,site=args[0],args[1]
    files={f:open(os.path.join(site,f),encoding='utf8').read() for f in sorted(os.listdir(site)) if f.endswith('.html')}
    if '--auth' in flags:
        # audio leaves the script (Workers free = 3 MB): each clip goes once to KV asset:<hash>, served at /a/<hash>.mp3 after login
        have={k['name'] for k in call('GET',f"/storage/kv/namespaces/{kv_id()}/keys?prefix=asset:&limit=1000")}   # one page: fine below 1000 clips
        up=0
        def swap(m):
            global up
            data=base64.b64decode(m.group(1));h=hashlib.sha256(data).hexdigest()[:32]
            if 'asset:'+h not in have:
                call('PUT',f"/storage/kv/namespaces/{kv_id()}/values/"+urllib.parse.quote('asset:'+h,safe=''),data,'application/octet-stream',timeout=120);have.add('asset:'+h);up+=1
            return '/a/'+h+'.mp3'
        files={f:re.sub(r'data:audio/mpeg;base64,([A-Za-z0-9+/=]+)',swap,t) for f,t in files.items()}
        print('audio clips in KV:',len(have),'(uploaded now:',up,')')
        c=cfg['courses'][name];conf={'course':name,'title':c['title'],'wa':c['wa']}
        js='const F='+json.dumps(files,ensure_ascii=False)+';\nconst CONF='+json.dumps(conf,ensure_ascii=False)+';\n'+open(os.path.join(D,'auth_worker.js'),encoding='utf8').read()
        bindings=[{'type':'kv_namespace','name':'DB','namespace_id':kv_id()}]
    else:
        if '--kv-audio' in flags:   # open site whose audio is too big for the script (Workers free = 3 MB): clips go to KV, served publicly at /a/<hash>.mp3
            have={k['name'] for k in call('GET',f"/storage/kv/namespaces/{kv_id()}/keys?prefix=asset:&limit=1000")};up=0
            def swap2(m):
                global up
                data=base64.b64decode(m.group(1));h=hashlib.sha256(data).hexdigest()[:32]
                if 'asset:'+h not in have:
                    call('PUT',f"/storage/kv/namespaces/{kv_id()}/values/"+urllib.parse.quote('asset:'+h,safe=''),data,'application/octet-stream',timeout=120);have.add('asset:'+h);up+=1
                return '/a/'+h+'.mp3'
            files={f:re.sub(r'data:audio/mpeg;base64,([A-Za-z0-9+/=]+)',swap2,t) for f,t in files.items()}
            print('audio clips in KV:',len(have),'(uploaded now:',up,')')
            bindings=[{'type':'kv_namespace','name':'DB','namespace_id':kv_id()}]
        js='const F='+json.dumps(files,ensure_ascii=False)+''';
export default{async fetch(req,env){const u=new URL(req.url);
 if(u.pathname.startsWith('/a/')&&env&&env.DB){const d=await env.DB.get('asset:'+u.pathname.slice(3,-4),'arrayBuffer');if(!d)return new Response('Not found',{status:404});return new Response(d,{headers:{'content-type':'audio/mpeg','cache-control':'public, max-age=86400'}});}
 let p=decodeURIComponent(u.pathname.slice(1))||'index.html';
 if(!(p in F)&&(p+'.html') in F)p+='.html';
 if(!(p in F))return new Response('Not found',{status:404});
 return new Response(F[p],{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache','x-content-type-options':'nosniff'}});}};'''
if '--dry' in flags:open(os.environ.get('DRY_OUT',name+'.worker.js'),'w',encoding='utf8').write(js);sys.exit('dry run: script written, nothing uploaded')
meta={'main_module':'index.js','compatibility_date':'2026-11-30','bindings':bindings};b=uuid.uuid4().hex
body=(f'--{b}\r\nContent-Disposition: form-data; name="metadata"\r\nContent-Type: application/json\r\n\r\n{json.dumps(meta)}\r\n'
 f'--{b}\r\nContent-Disposition: form-data; name="index.js"; filename="index.js"\r\nContent-Type: application/javascript+module\r\n\r\n').encode()+js.encode()+f'\r\n--{b}--\r\n'.encode()
print(name,'script size',len(body)//1024,'KB',list(files),'login' if '--auth' in flags else 'admin' if '--admin' in flags else 'open')
call('PUT',f'/workers/scripts/{name}',body,'multipart/form-data; boundary='+b,timeout=300);print('upload ok')
call('POST',f'/workers/scripts/{name}/subdomain',json.dumps({'enabled':True,'previews_enabled':False}).encode());print('workers.dev on:',f'https://{name}.fahem.workers.dev')
