import { access, copyFile, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { render } from '../src/home.mjs';
import { absolute, escape } from '../src/layout.mjs';
import { comparisonCSV, editorialPages, renderEditorial } from '../src/pages.mjs';
import { heroPhoto, photos } from '../src/photos.mjs';

const productionOrigin = 'https://chickfilamenuguide.com';
const stagingOrigin = 'https://chickfila-menu-guide.axialcream4.chatgpt.site';
const url = new URL(process.env.SITE_URL || productionOrigin);
const canonicalPath = url.pathname.replace(/\/$/, '');
const basePath = (process.env.SITE_BASE_PATH ?? url.pathname).replace(/\/$/, '');
const sitePathPattern = /^(?:\/[a-z0-9._-]+)*$/i;
if (url.protocol !== 'https:' || !sitePathPattern.test(canonicalPath) || url.search || url.hash ||
    url.username || url.password || /[<>&"']/.test(url.origin)) {
  throw new Error('SITE_URL must be an HTTPS site address with an optional project path.');
}
if (!sitePathPattern.test(basePath)) {
  throw new Error('SITE_BASE_PATH must be empty or a path starting with a slash.');
}

function optionalSetting(name, pattern) {
  const value = process.env[name]?.trim();
  if (value && !pattern.test(value)) throw new Error(name + ' has an invalid format.');
  return value || undefined;
}

const site = {
  origin: url.origin,
  canonicalPath,
  basePath,
  indexable: url.origin !== stagingOrigin && process.env.SITE_NOINDEX !== 'true',
  contactEmail: optionalSetting('SITE_CONTACT_EMAIL', /^[a-z0-9.!#$%&'*+/=?^_{}|~-]+@[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$/i)
    ?? 'menuguidesupport@gmail.com',
  searchToken: optionalSetting('GOOGLE_SITE_VERIFICATION', /^[A-Za-z0-9_-]{10,256}$/),
  publisherId: optionalSetting('ADSENSE_PUBLISHER_ID', /^pub-\d{16}$/),
  photos,
};

const target = 'dist';
const foodSource = 'public/licensed-food';
await Promise.all(['small', 'social'].map((size) => access(foodSource + '/' + heroPhoto + '-' + size + '.webp')));
await mkdir(target + '/assets', { recursive: true });
await Promise.all([
  cp(foodSource, target + '/assets/food', { recursive: true }),
  copyFile('public/assets/favicon.png', target + '/assets/favicon.png'),
  copyFile('src/menu-filter.js', target + '/assets/menu-filter.js'),
]);
const tailwind = JSON.parse(await readFile('node_modules/@tailwindcss/cli/package.json', 'utf8')).bin.tailwindcss;
const result = spawnSync(process.execPath, [
  resolve('node_modules/@tailwindcss/cli', tailwind),
  '--input', 'src/site.css', '--output', target + '/assets/site.css', '--minify',
], { stdio: 'inherit' });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

const pages = editorialPages(site);
await Promise.all(['data', ...pages.map(({ path }) => path.slice(1, -1))].map((folder) => mkdir(target + '/' + folder, { recursive: true })));
const sitemap = ['/', ...pages.filter((page) => page.indexable !== false).map(({ path }) => path)]
  .map((page) => '<url><loc>' + escape(absolute(site, page)) + '</loc></url>').join('\n');
const adsFile = target + '/ads.txt';
await Promise.all([
  writeFile(target + '/index.html', render(site)),
  ...pages.map((page) => writeFile(target + page.path + 'index.html', renderEditorial(site, page))),
  writeFile(target + '/data/chick-fil-a-price-comparison.csv', comparisonCSV()),
  writeFile(target + '/robots.txt', 'User-agent: *\nAllow: /\n' + (site.indexable ? 'Sitemap: ' + absolute(site, '/sitemap.xml') + '\n' : '')),
  writeFile(target + '/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + sitemap + '\n</urlset>\n'),
  site.publisherId
    ? writeFile(adsFile, 'google.com, ' + site.publisherId + ', DIRECT, f08c47fec0942fa0\n')
    : rm(adsFile, { force: true }),
]);
console.log('Static build ready in dist/.');
