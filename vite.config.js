import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { renderToolkit } from './src/ui/toolkit.js';
import { renderProcess } from './src/ui/process.js';
import { editorialPlugin } from './src/editorial/articles.mjs';

export default defineConfig({
  base: './',
  plugins: [{
    name: 'marknate-toolkit',
    transformIndexHtml: {
      order: 'pre',
      handler: (html, context) => {
        const locale = context.filename.endsWith('/en.html') ? 'en' : 'de';
        return html.replace('<!-- marknate:toolkit -->', renderToolkit(locale))
          .replace('<!-- marknate:process -->', renderProcess(locale));
      },
    },
  }, editorialPlugin()],
  build: {
    // Preserve the existing Cloudflare output while this version is local-only.
    outDir: 'dist-local',
    rollupOptions: {
      input: {
        de: fileURLToPath(new URL('./index.html', import.meta.url)),
        en: fileURLToPath(new URL('./en.html', import.meta.url)),
      },
    },
  },
});
