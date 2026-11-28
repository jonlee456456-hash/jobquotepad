// Local preview of dist/ on http://localhost:8765 (no dependencies).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, normalize, extname } from 'node:path';

const root = normalize(join(import.meta.dirname, 'dist'));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.xml': 'application/xml', '.txt': 'text/plain' };
createServer(async (req, res) => {
  let p = normalize(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!p.startsWith(root)) return res.writeHead(403).end();
  if (p.endsWith('\\') || p.endsWith('/') || !extname(p)) p = join(p, 'index.html');
  try { const body = await readFile(p); res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }).end(body); }
  catch { res.writeHead(404).end('not found'); }
}).listen(8765, '127.0.0.1', () => console.log('http://localhost:8765'));
