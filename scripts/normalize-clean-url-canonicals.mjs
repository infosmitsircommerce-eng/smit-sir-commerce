import { access, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const DIST = join(ROOT, 'dist');
const BASE = 'https://www.smitsircommerce.in';
const config = JSON.parse(await readFile(join(ROOT, 'vercel.json'), 'utf8'));
const sitemapFile = join(DIST, 'sitemap.xml');
const sitemap = await readFile(sitemapFile, 'utf8');

// Vercel cleanUrls redirects /page.html to /page. Static filenames stay intact,
// but sitemap entries, canonical tags and discovery links must name the final URL.
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const mappings = new Map();
let sitemapRedirectCount = 0;
if (config.cleanUrls) {
  const explicitRedirects = new Set((config.redirects || []).filter(rule => !rule.has).map(rule => rule.source));
  for (const url of urls) {
    const parsed = new URL(url);
    const path = parsed.pathname;
    if (parsed.origin !== BASE || path === '/' || path.endsWith('/index.html')) continue;
    const legacyPath = path.endsWith('.html') ? path : path + '.html';
    const cleanPath = legacyPath.slice(0, -5);
    if (path.endsWith('.html')) {
      if (explicitRedirects.has(path)) throw new Error('An explicit redirect unexpectedly remains in the sitemap: ' + path);
      await access(join(DIST, path.slice(1)));
      if (explicitRedirects.has(cleanPath)) throw new Error('Clean sitemap target itself redirects: ' + cleanPath);
      sitemapRedirectCount++;
    } else {
      if (explicitRedirects.has(legacyPath) || explicitRedirects.has(cleanPath)) continue;
      // Some sitemap entries are already clean but internal links still use
      // their actual static filenames. Align those links with the sitemap too.
      try { await access(join(DIST, legacyPath.slice(1))); } catch { continue; }
    }
    mappings.set(legacyPath, cleanPath);
  }
}

function normalizeAbsolute(text) {
  for (const [path, clean] of mappings) {
    const escaped = (BASE + path).replace(/[.*+?^$(){}|[\]\\]/g, '\\$&');
    text = text.replace(new RegExp(escaped + '(?=$|[\\s"\'?#<])', 'g'), BASE + clean);
  }
  return text;
}
function normalizeHtml(text) {
  const absolute = normalizeAbsolute(text);
  return absolute.replace(/(\bhref=["'])(\/[^"'?#]+)(?=["'?#])/gi,
    (match, prefix, path) => prefix + (mappings.get(path) || path));
}
const normalized = normalizeAbsolute(sitemap);
const finalUrls = [...normalized.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
if (new Set(finalUrls).size !== finalUrls.length) throw new Error('Clean URL normalization would duplicate a sitemap target.');
await writeFile(sitemapFile, normalized, 'utf8');

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(path);
  }
  return files;
}
let changedFiles = 0;
for (const file of await walk(DIST)) {
  const before = await readFile(file, 'utf8');
  const after = normalizeHtml(before);
  if (after !== before) {
    await writeFile(file, after, 'utf8');
    changedFiles++;
  }
}
for (const path of ['llms.txt', 'ai-summary.json']) {
  const file = join(DIST, path);
  const before = await readFile(file, 'utf8');
  const after = normalizeAbsolute(before);
  if (after !== before) await writeFile(file, after, 'utf8');
}
console.log('[clean-urls] Normalized ' + sitemapRedirectCount + ' sitemap URLs and ' + changedFiles + ' HTML files to the final Vercel paths.');
