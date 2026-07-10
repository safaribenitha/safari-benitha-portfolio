import { createReadStream, existsSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { build } from 'vite';
import { root, viteOptions } from './shared-vite.mjs';

await build(viteOptions());

const dist = path.join(root, 'dist');
const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

const server = createServer(async (request, response) => {
  const url = new URL(request.url || '/', 'http://localhost');
  const safePath = url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname);
  const filePath = path.normalize(path.join(dist, safePath));

  if (!filePath.startsWith(dist)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

  const finalPath = existsSync(filePath) ? filePath : path.join(dist, 'index.html');

  try {
    const fileStat = await stat(finalPath);
    response.writeHead(200, {
      'Content-Length': fileStat.size,
      'Content-Type': mimeTypes[path.extname(finalPath)] || 'application/octet-stream',
    });
    createReadStream(finalPath).pipe(response);
  } catch {
    response.writeHead(404);
    response.end('Not found');
  }
});

server.listen(5173, () => {
  console.log('Local: http://localhost:5173/');
});
