/**
 * @file
 * Vite configuration.
 *
 * Implements bundling global assets.
 */

import { defineConfig } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        style: path.resolve(__dirname, 'components/style.scss'),
        print: path.resolve(__dirname, 'components/print.scss'),
      },
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) {
            return '[name][extname]';
          }

          return 'assets/[name][extname]';
        },
      },
    },
  },
});
