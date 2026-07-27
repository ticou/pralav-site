import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vue from '@astrojs/vue';
import sitemap from '@astrojs/sitemap';
import node from '@astrojs/node';

export default defineConfig({
  site: 'https://supdelices.com',
  output: 'hybrid',
  adapter: node({
    mode: 'standalone'
  }),
  integrations: [
    // Les styles de base sont dans `src/styles/global.css`, importé par le
    // Layout : c'est aussi là que vivent les polices auto-hébergées et les
    // classes composants (.btn, .card, .field…).
    tailwind({ applyBaseStyles: false }),
    vue(),
    // La confirmation de commande est en `noindex` : elle n'a pas non plus sa
    // place dans le sitemap.
    sitemap({
      filter: (page) => !page.includes('/commande-confirmee'),
    })
  ],
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto'
  }
});