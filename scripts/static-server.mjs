import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', process.env.SERVE_DIR || 'dist');
const port = Number(process.env.PORT || 3100);

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    let requested = decodeURIComponent(url.pathname);
    if (requested.endsWith('/')) requested += 'index.html';
    let file = path.join(root, requested);

    try {
      const info = await stat(file);
      if (info.isDirectory()) file = path.join(file, 'index.html');
    } catch {
      file = path.join(root, requested);
      if (!path.extname(file) && requested !== '/index.html') {
        const directoryIndex = path.join(root, requested, 'index.html');
        try {
          await stat(directoryIndex);
          file = directoryIndex;
        } catch {
          file = path.join(root, 'index.html');
        }
      } else if (!path.extname(file)) {
        file = path.join(root, 'index.html');
      }
    }

    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  }
}).listen(port, () => console.log(`Static server: http://localhost:${port} (${root})`));
