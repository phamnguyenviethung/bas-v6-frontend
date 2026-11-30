import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const output = new URL('../dist/client/', import.meta.url);
const html = await readFile(new URL('index.html', output), 'utf8');
const redirects = await readFile(new URL('_redirects', output), 'utf8');
if (!html.includes('<html') || !redirects.includes('/* /index.html 200'))
  throw new Error('Dashboard static entry or Netlify SPA fallback is missing');

const vercelConfig = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
const hasVercelRewrite =
  vercelConfig.outputDirectory === 'dist/client' &&
  Array.isArray(vercelConfig.rewrites) &&
  vercelConfig.rewrites.some((rule) => rule.source === '/(.*)' && rule.destination === '/index.html');
if (!hasVercelRewrite) throw new Error('Dashboard Vercel SPA rewrite or outputDirectory is missing');

const assets = [...html.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/g)].map((match) => match[1]);
if (!assets.length) throw new Error('Dashboard entry references no built assets');
await Promise.all(assets.map((asset) => access(fileURLToPath(new URL(asset.slice(1), output)))));
console.log('Dashboard static entry, Netlify/Vercel SPA rewrites and asset references verified.');
