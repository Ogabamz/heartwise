// Worker entry: serves the site files and routes /api/* to the same handlers Pages would use.
import ASSETS from './assets.gen.js';
import * as cfgApi from '../functions/api/config.js';
import * as orderApi from '../functions/api/order.js';
import * as adminApi from '../functions/api/admin/[[path]].js';

const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

function serve(path) {
  if (path.endsWith('/')) path += 'index.html';
  const a = ASSETS[path] || ASSETS[path + '/index.html'] || ASSETS[path + '.html'];
  if (!a) return null;
  const cache = a.t.startsWith('image/') ? 'public, max-age=604800' : 'public, max-age=300';
  return new Response(a.b ? b64(a.d) : a.d, { headers: { 'content-type': a.t, 'cache-control': cache, 'x-content-type-options': 'nosniff' } });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const p = url.pathname;
    const c = { request, env, params: {}, waitUntil: (x) => ctx.waitUntil(x) };
    if (p === '/api/config' && request.method === 'GET') return cfgApi.onRequestGet(c);
    if (p === '/api/order' && request.method === 'POST') return orderApi.onRequestPost(c);
    if (p.startsWith('/api/admin/')) { c.params.path = p.slice(11).split('/').filter(Boolean); return adminApi.onRequest(c); }
    if (p.startsWith('/api/')) return new Response('Not found', { status: 404 });
    // The quiz has ended. Old ad links go to the sales page and keep their tracking.
    if (p === '/check' || p === '/check.html') return Response.redirect(url.origin + '/' + url.search, 302);
    if (p === '/admin') return Response.redirect(url.origin + '/admin/', 301);
    return serve(p) || serve('/index.html');
  },
};
