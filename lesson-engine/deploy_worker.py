#!/usr/bin/env python3 -I
# python3 -I deploy_worker.py WORKER_NAME SITE_DIR : uploads one Worker module that serves every .html in SITE_DIR, then enables workers.dev.
# Uses the proxy-injected Cloudflare token. (wrangler's assets upload fails here: the proxy replaces the upload JWT.)
import sys,os,json,uuid,urllib.request
name,site=sys.argv[1],sys.argv[2];A='869a8185f9f713747f0c3c83a30b9fc4';B=f'https://api.cloudflare.com/client/v4/accounts/{A}/workers/scripts/{name}'
files={f:open(os.path.join(site,f),encoding='utf8').read() for f in sorted(os.listdir(site)) if f.endswith('.html')}
js='const F='+json.dumps(files,ensure_ascii=False)+''';
export default{async fetch(req){const u=new URL(req.url);let p=decodeURIComponent(u.pathname.slice(1))||'index.html';
 if(!(p in F)&&(p+'.html') in F)p+='.html';
 if(!(p in F))return new Response('Not found',{status:404});
 return new Response(F[p],{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache','x-content-type-options':'nosniff'}});}};'''
meta={'main_module':'index.js','compatibility_date':'2026-11-30'};b=uuid.uuid4().hex
body=(f'--{b}\r\nContent-Disposition: form-data; name="metadata"\r\nContent-Type: application/json\r\n\r\n{json.dumps(meta)}\r\n'
 f'--{b}\r\nContent-Disposition: form-data; name="index.js"; filename="index.js"\r\nContent-Type: application/javascript+module\r\n\r\n').encode()+js.encode()+f'\r\n--{b}--\r\n'.encode()
print('script size',len(body)//1024,'KB',list(files))
H={'Authorization':'Bearer proxy-injected'}
r=json.load(urllib.request.urlopen(urllib.request.Request(B,body,dict(H,**{'Content-Type':'multipart/form-data; boundary='+b}),method='PUT'),timeout=300))
print('upload',r['success'],r.get('errors'))
r=json.load(urllib.request.urlopen(urllib.request.Request(B+'/subdomain',json.dumps({'enabled':True,'previews_enabled':False}).encode(),dict(H,**{'Content-Type':'application/json'}),method='POST'),timeout=60))
print('workers.dev',r['success'],r.get('errors'))
