import { defineConfig } from 'vite';
// Relative paths so the build works under /Eye-of-the-storm/ on GitHub Pages.
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 900 } });
