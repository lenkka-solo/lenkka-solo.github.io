import http.server, os, io
ROOT='/tmp/claude-0/-home-claude/2bf917d8-2c67-52c9-9d8a-e684ce352cd4/scratchpad/v2/site'
SK='<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style></head><body>'
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=ROOT,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path.split('?')[0] in ('/','/index.html'):
            b=(SK+io.open(ROOT+'/index.html',encoding='utf-8').read()+'</body></html>').encode()
            s.send_response(200); s.send_header('Content-Type','text/html; charset=utf-8'); s.send_header('Content-Length',str(len(b))); s.end_headers(); s.wfile.write(b); return
        return super().do_GET()
http.server.ThreadingHTTPServer(('',8810),H).serve_forever()
