// A small static file server for the tests and tools: serve(dir) gives back { url, close }.
const http = require('http'), fs = require('fs'), path = require('path');
const TYPES = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.webp':'image/webp', '.png':'image/png', '.woff2':'font/woff2', '.json':'application/json' };
module.exports = dir => new Promise(res => {
  const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0].split('#')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(dir)){ r.writeHead(403); r.end(); return; }
    fs.readFile(f, (e, b) => { if (e){ r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type':TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  srv.listen(0, () => res({ url:'http://localhost:' + srv.address().port + '/', close:() => srv.close() }));
});
