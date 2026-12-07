import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // vite-ssg turns every page into a real HTML file at build time,
  // so search engines can read the content without running JavaScript.
  ssgOptions: {
    dirStyle: 'nested',
    script: 'async',
    formatting: 'minify',
  },
});
