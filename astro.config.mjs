import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mahdyarshk.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      serialize(item) {
        const path = new URL(item.url).pathname;
        if (path === '/' || path === '/fa/') {
          item.links = [
            { url: 'https://mahdyarshk.github.io/', lang: 'en' },
            { url: 'https://mahdyarshk.github.io/fa/', lang: 'fa' },
            { url: 'https://mahdyarshk.github.io/', lang: 'x-default' },
          ];
        } else if (path.startsWith('/projects/')) {
          const fa = path.replace('/projects/', '/fa/projects/');
          item.links = [
            { url: item.url, lang: 'en' },
            { url: new URL(fa, 'https://mahdyarshk.github.io').href, lang: 'fa' },
            { url: item.url, lang: 'x-default' },
          ];
        } else if (path.startsWith('/fa/projects/')) {
          const en = path.replace('/fa/projects/', '/projects/');
          item.links = [
            { url: new URL(en, 'https://mahdyarshk.github.io').href, lang: 'en' },
            { url: item.url, lang: 'fa' },
            { url: new URL(en, 'https://mahdyarshk.github.io').href, lang: 'x-default' },
          ];
        }
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
