"""Local edition of the EN-01 reference board.

Run:  python serve.py            (then open http://localhost:8765)
      python serve.py --port 9000 --ollama http://localhost:11434

What it does
- Serves index.html, app.js and claude_shim.js from this folder.
- Stores imported images in data/blobs/ and serves them at /_blob/<id> (same path the hosted board uses).
- Saves the board: POST /api/save writes index.html (the board's state lives inside it, in
  <script id="state">) and keeps the previous 30 copies in data/backups/.
- Proxies /ollama/* to Ollama, so the page can call local models without browser cross-origin issues.
- Proxies /comfy/* to ComfyUI (SAM 3D runs), and POST /api/comfy-save copies a ComfyUI output file into
  data/sam3d/<shot>/ so results stay with the board.

Only the Python standard library is used.
"""
import argparse, datetime, json, os, shutil, sys, urllib.error, urllib.parse, urllib.request, uuid
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, 'data')
BLOBS = os.path.join(DATA, 'blobs')
BACKUPS = os.path.join(DATA, 'backups')
KEEP_BACKUPS = 30
EXT = {'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp'}
OLLAMA = 'http://localhost:11434'
COMFY = 'http://127.0.0.1:8188'


def blob_path(blob_id):
    safe = os.path.basename(blob_id)
    if safe != blob_id or not safe:
        return None
    return os.path.join(BLOBS, safe)


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def log_message(self, fmt, *args):  # one short line per request
        sys.stdout.write('%s %s\n' % (self.command, self.path.split('?')[0]))

    def _send(self, code, body=b'', ctype='application/json'):
        if isinstance(body, (dict, list)):
            body = json.dumps(body).encode()
        elif isinstance(body, str):
            body = body.encode()
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(body)

    def _body(self):
        n = int(self.headers.get('Content-Length') or 0)
        return self.rfile.read(n) if n else b''

    # ---- reads
    def do_GET(self):
        p = self.path.split('?')[0]
        if p.startswith('/ollama/'):
            return self._proxy('GET')
        if p.startswith('/comfy/'):
            return self._proxy('GET', COMFY, '/comfy')
        if p.startswith('/_blob/'):
            f = blob_path(urllib.request.unquote(p[len('/_blob/'):]))
            if not f or not os.path.isfile(f):
                return self._send(404, {'error': 'no such image'})
            ext = os.path.splitext(f)[1].lower()
            ctype = {'.png': 'image/png', '.webp': 'image/webp'}.get(ext, 'image/jpeg')
            with open(f, 'rb') as fh:
                return self._send(200, fh.read(), ctype)
        if p == '/api/assets':
            items = [{'id': n, 'url': '/_blob/' + n, 'sizeBytes': os.path.getsize(os.path.join(BLOBS, n))} for n in sorted(os.listdir(BLOBS))]
            return self._send(200, {'assets': items, 'usage': {'count': len(items)}})
        if p in ('/', ''):
            self.path = '/index.html'
        return super().do_GET()

    def end_headers(self):
        if self.path.split('?')[0].endswith(('.html', '.js')) or self.path == '/':
            self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    # ---- writes
    def do_POST(self):
        p = self.path.split('?')[0]
        if p.startswith('/ollama/'):
            return self._proxy('POST')
        if p.startswith('/comfy/'):
            return self._proxy('POST', COMFY, '/comfy')
        if p == '/api/comfy-save':
            q = json.loads(self._body() or b'{}')
            name = os.path.basename(str(q.get('filename', '')))
            shot = ''.join(c for c in str(q.get('shot', 'misc')) if c.isalnum() or c in '-_') or 'misc'
            if not name:
                return self._send(400, {'error': 'no filename'})
            qs = urllib.parse.urlencode({'filename': q.get('filename'), 'subfolder': q.get('subfolder', ''), 'type': q.get('type', 'output')})
            dest_dir = os.path.join(DATA, 'sam3d', shot)
            os.makedirs(dest_dir, exist_ok=True)
            try:
                with urllib.request.urlopen(COMFY.rstrip('/') + '/view?' + qs, timeout=300) as r, open(os.path.join(dest_dir, name), 'wb') as fh:
                    shutil.copyfileobj(r, fh)
            except Exception as e:
                return self._send(502, {'error': 'could not fetch from ComfyUI: %s' % e})
            return self._send(200, {'url': '/data/sam3d/%s/%s' % (shot, urllib.parse.quote(name))})
        if p == '/api/upload':
            data = self._body()
            if not data:
                return self._send(400, {'error': 'empty upload'})
            ctype = (self.headers.get('Content-Type') or 'image/jpeg').split(';')[0]
            bid = uuid.uuid4().hex + EXT.get(ctype, '.jpg')
            with open(os.path.join(BLOBS, bid), 'wb') as fh:
                fh.write(data)
            return self._send(200, {'id': bid, 'url': '/_blob/' + bid, 'sizeBytes': len(data), 'contentType': ctype})
        if p == '/api/save':
            html = self._body().decode('utf-8')
            if not html.lstrip().lower().startswith('<!doctype html>') or 'id="state"' not in html:
                return self._send(400, {'error': 'not a board page'})
            idx = os.path.join(ROOT, 'index.html')
            stamp = datetime.datetime.now().strftime('%Y%m%d_%H%M%S')
            shutil.copy2(idx, os.path.join(BACKUPS, 'index_%s.html' % stamp))
            olds = sorted(os.listdir(BACKUPS))
            for old in olds[:-KEEP_BACKUPS]:
                os.remove(os.path.join(BACKUPS, old))
            tmp = idx + '.tmp'
            with open(tmp, 'w', encoding='utf-8') as fh:
                fh.write(html)
            os.replace(tmp, idx)
            return self._send(200, {'saved': stamp})
        return self._send(404, {'error': 'unknown endpoint'})

    def do_DELETE(self):
        p = self.path.split('?')[0]
        if p.startswith('/api/blob/'):
            f = blob_path(urllib.request.unquote(p[len('/api/blob/'):]))
            if f and os.path.isfile(f):
                os.remove(f)
            return self._send(200, {'deleted': True})
        return self._send(404, {'error': 'unknown endpoint'})

    # ---- Ollama proxy
    def _proxy(self, method, base=None, prefix='/ollama'):
        base = base or OLLAMA
        url = base.rstrip('/') + self.path[len(prefix):]
        req = urllib.request.Request(url, data=self._body() if method == 'POST' else None, method=method,
                                     headers={'Content-Type': self.headers.get('Content-Type') or 'application/json'})
        try:
            with urllib.request.urlopen(req, timeout=900) as r:
                return self._send(r.status, r.read(), r.headers.get('Content-Type', 'application/json'))
        except urllib.error.HTTPError as e:
            return self._send(e.code, e.read(), 'application/json')
        except Exception as e:  # Ollama not running
            return self._send(502, {'error': '%s is not reachable at %s (%s)' % ('ComfyUI' if prefix == '/comfy' else 'Ollama', base, e)})


def main():
    global OLLAMA, COMFY
    ap = argparse.ArgumentParser()
    ap.add_argument('--port', type=int, default=8765)
    ap.add_argument('--ollama', default=os.environ.get('OLLAMA_HOST_URL', OLLAMA))
    ap.add_argument('--comfy', default=os.environ.get('COMFYUI_URL', COMFY))
    a = ap.parse_args()
    OLLAMA = a.ollama
    COMFY = a.comfy
    for d in (DATA, BLOBS, BACKUPS):
        os.makedirs(d, exist_ok=True)
    srv = ThreadingHTTPServer(('127.0.0.1', a.port), Handler)
    print('EN-01 reference board (local): http://localhost:%d   Ollama: %s   ComfyUI: %s   Ctrl+C to stop' % (a.port, OLLAMA, COMFY))
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
