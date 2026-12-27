// Serves the output of "npm run build" the way Vercel does: files first, then the function.
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { Readable } from 'node:stream';
import { pathToFileURL } from 'node:url';

const output = join(import.meta.dirname, '../.vercel/output');
const code = join(output, 'functions/_render.func');
const { handler } = JSON.parse(await readFile(join(code, '.vc-config.json'), 'utf8'));
process.chdir(code);
const { default: site } = await import(pathToFileURL(join(code, handler)).href);

const TYPES = { '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };

createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const type = TYPES[extname(url.pathname)];
  const file = type && await readFile(join(output, 'static', normalize(url.pathname))).catch(() => null);
  if (file) return response.writeHead(200, { 'content-type': type }).end(file);

  const hasBody = !['GET', 'HEAD'].includes(request.method);
  const answer = await site.fetch(new Request(url, {
    method: request.method,
    headers: Object.entries(request.headers).flatMap(([name, value]) => [value].flat().map(item => [name, item])),
    body: hasBody ? Readable.toWeb(request) : undefined,
    duplex: 'half',
    redirect: 'manual',
  }));
  const headers = Object.fromEntries(answer.headers);
  if (answer.headers.getSetCookie().length) headers['set-cookie'] = answer.headers.getSetCookie();
  response.writeHead(answer.status, headers).end(Buffer.from(await answer.arrayBuffer()));
}).listen(Number(process.env.PORT), '127.0.0.1');
