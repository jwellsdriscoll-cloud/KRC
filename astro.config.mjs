// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://remarkable-naiad-4150b2.netlify.app',
  vite: { plugins: [tailwindcss()] },
});
