import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { readFileSync } from 'node:fs';

const iconDataUri = 'data:image/svg+xml;base64,' + readFileSync(new URL('./public/icon.svg', import.meta.url)).toString('base64');

// `vite build`               -> dist/        (PWA + Capacitor webDir)
// `vite build --mode single` -> dist-single/ (one self-contained index.html, no service worker)
export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    base: './',
    plugins: [
      react(),
      { name: 'inline-favicon', transformIndexHtml: { order: 'pre', handler: (html) => html.replace('%APP_ICON%', iconDataUri) } },
      ...(single
        ? [
            {
              // single-file preview has no /fonts/ folder: drop the bundled @font-face so the
              // Google Fonts "Baloo Bhaijaan 2" (linked in index.html) is used instead
              name: 'strip-local-font',
              enforce: 'pre',
              transform: (code, id) =>
                id.endsWith('styles.css') ? code.replace(/\/\* @font-face:baloo:start \*\/[\s\S]*?\/\* @font-face:baloo:end \*\//, '') : null,
            },
            {
              name: 'strip-pwa-links',
              transformIndexHtml: (html) =>
                html.replace(/\s*<link rel="manifest"[^>]*>/, '').replace(/\s*<link rel="apple-touch-icon"[^>]*>/, ''),
            },
            viteSingleFile({ removeViteModuleLoader: true }),
          ]
        : []),
    ],
    define: { __SINGLE__: JSON.stringify(single) },
    publicDir: single ? false : 'public',
    build: {
      outDir: single ? 'dist-single' : 'dist',
      emptyOutDir: true,
      chunkSizeWarningLimit: 4000,
      assetsInlineLimit: single ? 100000000 : 4096,
      cssCodeSplit: !single,
      rollupOptions: single
        ? { output: { inlineDynamicImports: true } }
        : {},
    },
  };
});
