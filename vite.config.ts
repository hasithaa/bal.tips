import { defineConfig } from 'vite';

// Relative URLs: the site works from any path (hasithaa.github.io/bal.tips/, bal.tips/).
export default defineConfig({
  base: './',
  build: { outDir: 'dist', emptyOutDir: true },
});
