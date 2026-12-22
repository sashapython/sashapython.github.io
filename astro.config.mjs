import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // GitHub Pages user site: served at the domain root, no base path needed.
  site: 'https://sashapython.github.io/',
  vite: {
    plugins: [tailwindcss()],
  },
});
