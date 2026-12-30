// node serve.mjs <site folder> [port]: serves the site as GitHub Pages does
// (below /vite-ar/, page.html without its ending, folders with a slash, 404.html for everything unknown).
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const [root, port = 4321] = process.argv.slice(2);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};

http
  .createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost');
    const name = decodeURIComponent(url.pathname);
    let file = name.startsWith('/vite-ar/')
      ? path.join(root, name.slice('/vite-ar'.length))
      : '';
    if (file && !name.endsWith('/') && fs.existsSync(`${file}.html`)) file += '.html';
    if (file && fs.statSync(file, { throwIfNoEntry: false })?.isDirectory()) {
      if (!name.endsWith('/')) {
        response.writeHead(301, { location: `${url.pathname}/${url.search}` });
        return response.end();
      }
      file = path.join(file, 'index.html');
    }
    const found = file && fs.existsSync(file);
    if (!found) file = path.join(root, '404.html');
    response.writeHead(found ? 200 : 404, {
      'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream',
    });
    fs.createReadStream(file).pipe(response);
  })
  .listen(Number(port), '127.0.0.1');
