import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const out = join(root, 'dist');
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const name of ['index.html', 'fa', 'style.css', 'script.js', 'assets']) {
  await cp(join(root, name), join(out, name), { recursive: true });
}
const robots = 'User-agent: *\nAllow: /\nSitemap: https://mahdyarshk.github.io/sitemap.xml\n';
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"><url><loc>https://mahdyarshk.github.io/</loc><xhtml:link rel="alternate" hreflang="en" href="https://mahdyarshk.github.io/"/><xhtml:link rel="alternate" hreflang="fa" href="https://mahdyarshk.github.io/fa/"/><xhtml:link rel="alternate" hreflang="x-default" href="https://mahdyarshk.github.io/"/></url><url><loc>https://mahdyarshk.github.io/fa/</loc><xhtml:link rel="alternate" hreflang="en" href="https://mahdyarshk.github.io/"/><xhtml:link rel="alternate" hreflang="fa" href="https://mahdyarshk.github.io/fa/"/><xhtml:link rel="alternate" hreflang="x-default" href="https://mahdyarshk.github.io/"/></url></urlset>\n`;
await writeFile(join(out, 'robots.txt'), robots);
await writeFile(join(out, 'sitemap.xml'), sitemap);
console.log('Static site built in dist/ (not deployed).');
