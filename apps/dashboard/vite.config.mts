import path from 'node:path';
import { defineConfig } from 'vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import tailwindcss from '@tailwindcss/vite';
import viteReact from '@vitejs/plugin-react';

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
