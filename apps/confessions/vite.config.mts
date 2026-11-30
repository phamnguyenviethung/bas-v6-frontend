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

export default defineConfig(({ mode }) => {
  const envDir = path.resolve(import.meta.dirname, '../../');
  const env = loadEnv(mode, envDir, '');
  for (const key of ['BACKEND_API_URL', 'TRUST_PROXY', 'WORKSPACE_URL']) {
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
