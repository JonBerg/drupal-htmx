/**
 * @file
 * Vite configuration for Lit library only.
 */

import { defineConfig } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    lib: {
      entry: path.resolve(__dirname, 'lit-entry.js'),
      name: 'Lit',
      formats: ['es'],
      fileName: () => 'lit-core.bundle.js',
    },
    rollupOptions: {
      output: {
        preserveModules: false,
        inlineDynamicImports: true,
      },
    },
  },
});
