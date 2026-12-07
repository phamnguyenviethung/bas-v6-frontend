import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import netlify from '@netlify/vite-plugin-tanstack-start';
import { nitro } from 'nitro/vite';
import { defineConfig, loadEnv } from 'vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import tailwindcss from '@tailwindcss/vite';
import viteReact from '@vitejs/plugin-react';

function splitVendorChunk(id: string) {
  if (!id.includes('node_modules')) return undefined;
  if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) return 'vendor-react';
  if (id.includes('/@tanstack/')) return 'vendor-tanstack';
  if (id.includes('/@fingerprintjs/')) return 'vendor-fingerprint';
  if (id.includes('/@tabler/icons-react/')) return 'vendor-icons';
  return undefined;
}

// Shallow CI clones may have no tags; fall back to the package version.
function resolveAppVersion() {
  try {
    return execSync('git describe --tags --abbrev=0', {
      cwd: import.meta.dirname,
      stdio: ['ignore', 'pipe', 'ignore']
    })
      .toString()
      .trim();
  } catch {
    const pkg = JSON.parse(readFileSync(path.resolve(import.meta.dirname, 'package.json'), 'utf8')) as {
      version: string;
    };
    return `v${pkg.version}`;
  }
}

export default defineConfig(({ mode }) => {
  const envDir = path.resolve(import.meta.dirname, '../../');
  const env = loadEnv(mode, envDir, '');
  for (const key of ['BACKEND_API_URL', 'TRUST_PROXY', 'WORKSPACE_URL', 'FANPAGE_URL']) {
    if (process.env[key] === undefined && env[key]) process.env[key] = env[key];
  }
  const isVercel = process.env.DEPLOY_TARGET === 'vercel' || process.env.VERCEL === '1';
  return {
    plugins: [
      tailwindcss(),
      tanstackStart(),
      // Select Vercel Nitro output when building for Vercel; keep Netlify adapter for dev/local.
      isVercel ? nitro({ preset: 'vercel' }) : netlify({ dev: { edgeFunctions: { enabled: false } } }),
      viteReact()
    ],
    envDir,
    define: { __APP_VERSION__: JSON.stringify(resolveAppVersion()) },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src')
      }
    },
    environments: {
      client: {
        build: {
          rolldownOptions: {
            output: {
              manualChunks: splitVendorChunk
            }
          }
        }
      }
    },
    server: { port: 5234 }
  };
});
