// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import alpinejs from '@astrojs/alpinejs';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://test.dearnsandbrowne.co.uk',
  outDir: './docs',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [alpinejs(), sitemap()]
});
