import { readFile, readdir, stat } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const en = await readFile(join(root, 'index.html'), 'utf8');
const fa = await readFile(join(root, 'fa/index.html'), 'utf8');
const css = await readFile(join(root, 'style.css'), 'utf8');
const js = await readFile(join(root, 'script.js'), 'utf8');

for (const [label, html, lang, dir] of [['English', en, 'en', 'ltr'], ['Persian', fa, 'fa', 'rtl']]) {
  check(html.includes(`<html lang="${lang}" dir="${dir}">`), `${label}: incorrect HTML language or direction.`);
  check(html.includes('name="description"') && html.includes('rel="canonical"') && html.includes('hreflang="fa"'), `${label}: localized SEO metadata is incomplete.`);
  check(html.includes('id="main"') && html.includes('class="skip-link"'), `${label}: accessible main landmark or skip link missing.`);
  for (const id of ['about', 'focus', 'experience', 'projects', 'skills', 'philosophy', 'education', 'contact']) check(html.includes(`id="${id}"`), `${label}: section ${id} is missing.`);
  check(!/\b(?:tel:|\+?98[\s-]*9\d{2})/i.test(html), `${label}: phone number detected.`);
  check(!/routesift/i.test(html), `${label}: unpublished project name detected.`);
  for (const path of ['/style.css', '/script.js', '/assets/portrait.jpg', '/assets/Mahdyar_Shekari_Resume.pdf']) check(html.includes(path), `${label}: expected local asset ${path} is missing from markup.`);
}
check(en.includes('https://mahdyarshk.github.io/') && fa.includes('https://mahdyarshk.github.io/fa/'), 'Localized canonical URL is incorrect.');
check(/lang="fa" dir="rtl"/.test(fa) && /lang="en" dir="ltr"/.test(en), 'Language direction is incorrect.');
for (const cmd of ['help', 'whoami', 'about', 'skills', 'experience', 'projects', 'contact', 'resume', 'clear', 'ls', 'pwd', 'cat', 'history']) check(js.includes(`'${cmd}'`) || new RegExp(`\\b${cmd}:`).test(js), `Terminal command ${cmd} missing.`);
check(js.includes('textContent = text') && !/\beval\s*\(|new Function\s*\(/.test(js), 'Terminal output must be safely rendered without executing arbitrary code.');
check(!/github\.com\/(actions\/deploy-pages|deploy-pages)/.test(await readFile(join(root, '.github/workflows/pages.yml'), 'utf8')), 'Workflow must not deploy the site.');
check(css.includes("font-family:DM Sans") && css.includes("font-family:Vazirmatn") && css.includes("font-family:JetBrains Mono"), 'Local font declarations are missing.');
check(css.includes('@media(prefers-reduced-motion:reduce)'), 'Reduced-motion support is missing.');

for (const file of ['assets/portrait.jpg', 'assets/Mahdyar_Shekari_Resume.pdf']) {
  try { const fileStat = await stat(join(root, file)); check(fileStat.size > 1000, `${file} is unexpectedly small.`); } catch { errors.push(`${file} is missing.`); }
}
for (const file of ['assets/fonts/dm-sans.ttf', 'assets/fonts/vazirmatn.ttf', 'assets/fonts/jetbrains-mono.ttf', 'assets/fonts/OFL.txt', 'assets/fonts/JetBrainsMono-OFL.txt']) {
  try { await stat(join(root, file)); } catch { errors.push(`${file} is missing.`); }
}

if (errors.length) { console.error(errors.map(error => `FAIL: ${error}`).join('\n')); process.exitCode = 1; }
else console.log('Portfolio checks passed: bilingual routes, metadata, accessibility hooks, private-content guard, terminal registry, local assets, and non-deploying workflow.');
