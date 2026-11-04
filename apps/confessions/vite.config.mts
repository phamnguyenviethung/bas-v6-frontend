import path from 'node:path';
import netlify from '@netlify/vite-plugin-tanstack-start';
import { defineConfig, loadEnv } from 'vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import tailwindcss from '@tailwindcss/vite';
import viteReact from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const envDir = path.resolve(import.meta.dirname, '../../');
  const env = loadEnv(mode, envDir, '');
  for (const key of ['BACKEND_API_URL', 'TRUST_PROXY']) {
    if (process.env[key] === undefined && env[key]) process.env[key] = env[key];
  }
  return {
    plugins: [
      tailwindcss(),
      tanstackStart(),
      // This app does not use Edge Functions; local SSR runs through TanStack Start.
      netlify({ dev: { edgeFunctions: { enabled: false } } }),
      viteReact()
    ],
    envDir,
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src')
      }
    },
    server: { port: 5234 }
  };
});
