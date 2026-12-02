// Builds one self-contained Cloudflare Worker (dist/worker.js) from public/ and functions/.
// Used when deploying through the Cloudflare dashboard API instead of Pages.
import { build } from 'esbuild';
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const pub = join(root, 'public');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain', '.pdf': 'application/pdf' };
const assets = {};
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    const ext = extname(f).toLowerCase();
    if (!types[ext] || f.startsWith('hw-') || /\s/.test(f) || /^[A-Z]/.test(f)) continue; // skip raw source photos
    const bin = !/^text|json|svg|manifest/.test(types[ext]);
    assets['/' + relative(pub, p).replace(/\\/g, '/')] = { t: types[ext], b: bin, d: bin ? readFileSync(p).toString('base64') : readFileSync(p, 'utf8') };
  }
})(pub);
mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'worker', 'assets.gen.js'), 'export default ' + JSON.stringify(assets) + ';');
await build({ entryPoints: [join(root, 'worker', 'index.js')], bundle: true, format: 'esm', minify: true,
  outfile: join(root, 'dist', 'worker.js'), target: 'es2022' });
console.log(Object.keys(assets).join('\n'));
