import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const root = 'dist';
const entries = await readdir(root, { recursive: true, withFileTypes: true });
const files = entries.filter((entry) => entry.isFile());
const paths = files.map((entry) => join(entry.parentPath, entry.name));
const normalized = paths.map((path) => relative(root, path).split(sep).join('/'));
const expectedRoutes = {
  'android-device-management': 'Android Device Management',
  'android-voip-softphone': 'Android VoIP Softphone',
  'industrial-hardware-diagnostics': 'Industrial Hardware Diagnostics',
  'linux-desktop-environment': 'Linux Desktop Environment',
  routesift: 'RouteSift',
  'video-management-system': 'Video Management System',
};
const approvedOrder = [
  'linux-desktop-environment',
  'video-management-system',
  'android-device-management',
  'industrial-hardware-diagnostics',
  'android-voip-softphone',
  'routesift',
];
/** @type {{ slug: string, Status: string }[]} */
const projectData = JSON.parse(await readFile('src/data/projects.json', 'utf8'));
if (JSON.stringify(projectData.map((project) => project.slug)) !== JSON.stringify(approvedOrder)) {
  throw new Error('Public projects are not in the approved order');
}
if (projectData.some((project) => project.Status !== 'Production')) {
  throw new Error('A public project has an unapproved production status');
}

for (const [slug, title] of Object.entries(expectedRoutes)) {
  const route = `projects/${slug}/index.html`;
  if (!normalized.includes(route)) throw new Error(`Missing case-study route: /${route}`);
  const html = await readFile(join(root, route), 'utf8');
  if (!html.includes(`<title>${title} | Mahdyar Shekari</title>`)) throw new Error(`Incorrect page title: /${route}`);
  if (!html.includes(`property="og:title" content="${title} | Mahdyar Shekari"`)) throw new Error(`Incorrect Open Graph title: /${route}`);
  if (!html.includes('name="description"')) throw new Error(`Missing page description: /${route}`);
  if (!html.includes(`href="https://mahdyarshk.github.io/projects/${slug}/"`)) throw new Error(`Missing canonical URL: /${route}`);
  const backLinks = [...html.matchAll(/<a\b[^>]*href="\/(?:\?project=[^"]+)?#work"[^>]*>← Back to projects<\/a>/g)];
  if (backLinks.length !== 1 || !html.includes(`href="/?project=${slug}#work"`)) throw new Error(`Invalid project navigation: /${route}`);
}

if (Object.keys(expectedRoutes).length !== 6) throw new Error('Expected exactly six case-study routes');
const allowedExtensions = /\.(?:html|css|js|xml|txt|ttf|jpg|pdf)$/i;
for (let index = 0; index < files.length; index += 1) {
  const path = paths[index];
  const name = normalized[index];
  if (!allowedExtensions.test(name)) throw new Error(`Unexpected public file: ${name}`);
  const data = await readFile(path);
  if (name === 'Mahdyar_Shekari_Resume.pdf') {
    const checksum = createHash('sha256').update(data).digest('hex');
    if (checksum !== '0a67b717210d11b6d8a3c0c2e17893ba7eaec43a43db3b37e946f92ecea7df38') {
      throw new Error('The approved résumé checksum does not match');
    }
    continue;
  }
  if (name.endsWith('.html') && data.toString('utf8').includes('\u2014')) {
    throw new Error(`Em dash found in generated HTML: ${name}`);
  }
  if (/START-HERE|design-reference|resume-reference|CONTENT-REVIEW|example-project|PRIVATE KEY|github_pat_|ghp_/i.test(data.toString('utf8'))) {
    throw new Error(`Internal or confidential content found in public output: ${name}`);
  }
}

const htmlPaths = normalized.filter((path) => path.endsWith('.html'));
for (const path of htmlPaths) {
  const html = await readFile(join(root, path), 'utf8');
  if (!html.includes('<html lang="en" dir="ltr">')) throw new Error(`Incorrect document language: ${path}`);
  if (html.includes('\u2014')) throw new Error(`Em dash found in generated HTML: ${path}`);
}

const homepage = await readFile(join(root, 'index.html'), 'utf8');
if (!homepage.includes('<title>Mahdyar Shekari | Software Engineer | Backend &amp; Platform</title>')) {
  throw new Error('Homepage title does not match the approved professional positioning');
}
if (homepage.includes('EF SET') || homepage.includes('B2 (EF SET')) throw new Error('Removed certification text is still public');
if (!homepage.includes('href="https://mahdyarshk.github.io/"')) throw new Error('Homepage canonical URL is missing');
for (const path of htmlPaths) {
  const html = await readFile(join(root, path), 'utf8');
  if (/[\u0600-\u06ff]/u.test(html)) throw new Error(`Persian content was found in ${path}`);
  if (html.includes('EF SET')) throw new Error(`Removed certification text was found in ${path}`);
}

const robots = await readFile(join(root, 'robots.txt'), 'utf8');
if (!robots.includes('Sitemap: https://mahdyarshk.github.io/sitemap-index.xml')) throw new Error('robots.txt sitemap URL is incorrect');
for (const link of ['mailto:mahdyarshk@gmail.com', 'https://github.com/mahdyarshk', 'https://www.linkedin.com/in/mahdyarshk/', '/Mahdyar_Shekari_Resume.pdf']) {
  if (!homepage.includes(link)) throw new Error(`Homepage contact or résumé link is missing: ${link}`);
}

const sitemap = await readFile(join(root, 'sitemap-0.xml'), 'utf8');
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
const expectedLocations = [
  'https://mahdyarshk.github.io/',
  ...Object.keys(expectedRoutes).map((slug) => `https://mahdyarshk.github.io/projects/${slug}/`),
];
if (locations.length !== expectedLocations.length || expectedLocations.some((url) => !locations.includes(url))) {
  throw new Error('Sitemap does not contain exactly the homepage and six case studies');
}
if (locations.some((url) => url.includes('/fa/'))) throw new Error('Legacy language route appears in the sitemap');

const legacyRedirect = await readFile(join(root, 'fa/index.html'), 'utf8');
if (!legacyRedirect.includes('url=/') || !legacyRedirect.includes('location.replace("/")')) {
  throw new Error('Legacy Persian route does not redirect to the homepage');
}

const routeSift = await readFile(join(root, 'projects/routesift/index.html'), 'utf8');
if (/href="https:\/\/github\.com\/(?!mahdyarshk(?:["/]))/i.test(routeSift)) {
  throw new Error('RouteSift exposes an unapproved GitHub link');
}
const videoCase = await readFile(join(root, 'projects/video-management-system/index.html'), 'utf8');
if (/\b(?:Go|React|PostgreSQL|GStreamer)\b/i.test(videoCase)) {
  throw new Error('An unverified technology appears in the video management case study');
}

for (const path of normalized.filter((entry) => entry.endsWith('.html'))) {
  const html = await readFile(join(root, path), 'utf8');
  const anchors = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);
  for (const href of anchors) {
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const target = new URL(href, 'https://mahdyarshk.github.io');
    const pathname = target.pathname;
    const fragment = target.hash.slice(1);
    const file = pathname === '/' || pathname === '' ? 'index.html' : `${pathname.replace(/^\//, '')}${pathname.endsWith('/') ? 'index.html' : ''}`;
    if (!normalized.includes(file)) throw new Error(`Broken internal link in ${path}: ${href}`);
    if (fragment && pathname === '/' && !homepage.includes(`id="${fragment}"`)) {
      throw new Error(`Broken homepage anchor in ${path}: ${href}`);
    }
  }
}

const sourceFiles = await readdir('src', { recursive: true, withFileTypes: true });
for (const file of sourceFiles.filter((entry) => entry.isFile() && /\.(?:astro|ts|json)$/i.test(entry.name))) {
  const source = await readFile(join(file.parentPath, file.name), 'utf8');
  if (source.includes('\u2014')) throw new Error(`Em dash found in public-facing source: ${file.name}`);
  if (/[\u0600-\u06ff]/u.test(source)) throw new Error(`Persian content found in public-facing source: ${file.name}`);
}
const readme = await readFile('README.md', 'utf8');
if (readme.includes('\u2014')) throw new Error('Em dash found in public documentation');

console.log(`Privacy, route, link, metadata, and résumé checks passed (${files.length} public files).`);
