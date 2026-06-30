import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, 'public');
const port = Number(process.env.PORT || 3000);
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'};

createServer(async (req, res) => {
  try {
    const safePath = decodeURIComponent((req.url || '/').split('?')[0]).replace(/^\/+/, '');
    let file = path.join(publicDir, safePath || 'index.html');
    if (!file.startsWith(publicDir)) throw new Error('Blocked path');
    const s = await stat(file).catch(() => null);
    if (!s || s.isDirectory()) file = path.join(publicDir, 'index.html');
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {'Content-Type': types[ext] || 'application/octet-stream', 'Cache-Control':'no-store'});
    createReadStream(file).pipe(res);
  } catch (err) {
    res.writeHead(500, {'Content-Type':'text/plain; charset=utf-8'});
    res.end(String(err.message || err));
  }
}).listen(port, () => {
  console.log(`ClariQ front-end MVP running at http://localhost:${port}`);
  console.log('No backend, no paid API keys, no Supabase, no Voiceflow.');
});
