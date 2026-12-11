import { createServer } from 'node:http';
import { stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { resolve, sep, extname } from 'node:path';

const directory = resolve('dist');
const siteUrl = new URL(process.env.SITE_URL || 'http://localhost/');
const basePath = (process.env.SITE_BASE_PATH ?? siteUrl.pathname).replace(/\/$/, '');
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp', '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
};
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    if (basePath && pathname === basePath) {
      response.writeHead(308, { Location: basePath + '/' + url.search }).end();
      return;
    }
    if (!pathname.startsWith(basePath + '/')) throw new Error('File unavailable');
    let file = resolve(directory, '.' + pathname.slice(basePath.length));
    if (file !== directory && !file.startsWith(directory + sep)) throw new Error('File unavailable');
    const entry = await stat(file);
    if (entry.isDirectory()) {
      if (!pathname.endsWith('/')) {
        response.writeHead(308, { Location: url.pathname + '/' + url.search }).end();
        return;
      }
      file = resolve(file, 'index.html');
    }
    if (!(await stat(file)).isFile()) throw new Error('File unavailable');
    response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    if (request.method === 'HEAD') response.end();
    else createReadStream(file).pipe(response);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
  }
});
server.listen(Number(process.env.PORT ?? 4321), '127.0.0.1', () => {
  console.log('Local http://127.0.0.1:' + server.address().port + basePath + '/');
});
