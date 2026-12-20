import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');
/** @type {string[]} */
const files = [];
/** @param {string} directory */
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else files.push(path);
  }
}
await walk(root);
const failures = [];
const publicPhone = /(?:\+?98[\s-]*)?0?9\d{2}[\s-]?\d{3}[\s-]?\d{4}/;
for (const path of files) {
  const name = path.slice(root.length).replaceAll('\\', '/');
  if (/\.pdf$/i.test(name)) failures.push(`PDF in public output: ${name}`);
  if (!/\.(?:html|js|css|xml|txt|json)$/i.test(name)) continue;
  const content = await readFile(path, 'utf8');
  if (/routesift/i.test(content)) failures.push(`Unpublished project name in output: ${name}`);
  if (publicPhone.test(content)) failures.push(`Phone number pattern in public output: ${name}`);
}
for (const route of ['index.html', 'fa/index.html']) {
  const path = join(root, route);
  if (!(await stat(path).catch(() => null))) failures.push(`Missing localized route: ${route}`);
  else {
    const html = await readFile(path, 'utf8');
    const lang = route === 'index.html' ? 'en' : 'fa';
    const dir = lang === 'en' ? 'ltr' : 'rtl';
    if (!html.includes(`<html lang="${lang}" dir="${dir}">`)) failures.push(`Wrong lang/dir on ${route}`);
    for (const href of ['hreflang="en"', 'hreflang="fa"', 'hreflang="x-default"']) if (!html.includes(href)) failures.push(`Missing ${href} on ${route}`);
  }
}
const sitemap = files.find((path) => /sitemap-0\.xml$/.test(path));
if (!sitemap) failures.push('Generated sitemap is missing.');
else {
  const xml = await readFile(sitemap, 'utf8');
  if (!xml.includes('https://mahdyarshk.github.io/') || !xml.includes('https://mahdyarshk.github.io/fa/')) failures.push('Sitemap does not include both language routes.');
  if (/routesift/i.test(xml)) failures.push('Sitemap exposes unpublished project content.');
}
if (failures.length) {
  console.error(failures.map((failure) => `FAIL: ${failure}`).join('\n'));
  process.exitCode = 1;
} else console.log(`Privacy and route checks passed (${files.length} public files; no PDF, personal phone, or unpublished project content).`);
