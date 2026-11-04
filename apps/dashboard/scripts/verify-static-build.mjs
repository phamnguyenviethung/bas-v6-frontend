import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const output = new URL('../dist/client/', import.meta.url);
const html = await readFile(new URL('index.html', output), 'utf8');
const redirects = await readFile(new URL('_redirects', output), 'utf8');
if (!html.includes('<html') || !redirects.includes('/* /index.html 200'))
  throw new Error('Dashboard static entry or SPA fallback is missing');
const assets = [...html.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/g)].map((match) => match[1]);
if (!assets.length) throw new Error('Dashboard entry references no built assets');
await Promise.all(assets.map((asset) => access(fileURLToPath(new URL(asset.slice(1), output)))));
console.log('Dashboard static entry, SPA rewrite and asset references verified.');
