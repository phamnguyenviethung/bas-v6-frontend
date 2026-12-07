import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import tailwindcss from '@tailwindcss/vite';
import viteReact from '@vitejs/plugin-react';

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

function splitVendorChunk(id: string) {
  if (!id.includes('node_modules')) return undefined;
  if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) return 'vendor-react';
  if (id.includes('/@tanstack/')) return 'vendor-tanstack';
  if (id.includes('/recharts/') || id.includes('/d3-') || id.includes('/victory-vendor/')) return 'vendor-charts';
  if (id.includes('/@tiptap/') || id.includes('/prosemirror-')) return 'vendor-editor';
  return undefined;
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    tanstackStart({ spa: { enabled: true, prerender: { outputPath: '/index.html' } } }),
    viteReact()
  ],
  envDir: path.resolve(import.meta.dirname, '../../'),
  define: { __APP_VERSION__: JSON.stringify(resolveAppVersion()) },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src')
    }
  },
  ssr: {
    noExternal: ['react-spinners']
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
  server: { port: 5235 }
});
