import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { opportunities } from './examples.mjs';
import { dashboard, evidencePage } from './views.mjs';
import { preview } from './preview.mjs';

const stylesheet = readFileSync(new URL('./public/style.css', import.meta.url));
const scripts = new Map(['gsap.min.js', 'motion.js'].map(name => [
  '/' + name, readFileSync(new URL('./public/' + name, import.meta.url))
]));

export function createDemoServer() {
  return createServer((req, res) => {
    const reply = (status, content, type = 'text/html; charset=utf-8') => {
      res.writeHead(status, {
        'Content-Type': type,
        'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'",
        'X-Content-Type-Options': 'nosniff'
      });
      res.end(content);
    };
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD');
      return reply(405, 'Method not allowed.', 'text/plain; charset=utf-8');
    }
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/') return reply(200, dashboard(url.searchParams));
    if (url.pathname === '/style.css') return reply(200, stylesheet, 'text/css; charset=utf-8');
    if (scripts.has(url.pathname)) return reply(200, scripts.get(url.pathname), 'text/javascript; charset=utf-8');
    const route = /^\/(evidence|preview)\/([a-z-]+)$/.exec(url.pathname);
    const lead = route && opportunities.find(item => item.id === route[2]);
    if (lead) return reply(200, route[1] === 'evidence' ? evidencePage(lead) : preview(lead));
    return reply(404, '<!doctype html><html lang="en"><title>Page unavailable</title><p>This demo page is unavailable.</p><a href="/">Back to dashboard</a></html>');
  });
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const port = Number(process.env.PORT || 4192);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw Error('PORT must be between 1 and 65535.');
  const server = createDemoServer();
  server.on('error', error => {
    console.error(error.code === 'EADDRINUSE' ? 'Port ' + port + ' is already in use. Set PORT to a different port.' : error.message);
    process.exitCode = 1;
  });
  server.listen(port, '127.0.0.1', () => console.log('Client Finder Demo · http://127.0.0.1:' + port));
}
