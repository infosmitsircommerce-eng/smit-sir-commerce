import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { gsebMaterials } from '../../src/data/gsebMaterials.js';
import { earlierBusinessNotesPath, gsebBusinessCase } from '../../src/data/gsebBusinessCases.js';
import { advertisingPrivacy } from '../../src/data/advertisingPrivacy.js';
import { MICRO_DEMO } from '../../src/data/microPremiumBooks.js';

const dist = new URL('../../dist/', import.meta.url);
const read = path => readFile(new URL(path, dist), 'utf8');
const home = await read('index.html');
const seller = (await read('ads.txt')).match(/^google\.com, (pub-\d+), DIRECT,/m)?.[1];
assert.ok(seller && home.includes(`name="google-adsense-account" content="ca-${seller}"`));
assert.doesNotMatch(home, /pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle/);
const story = home.match(/<section[^>]*id="minute-class"[\s\S]*?<\/section>/)?.[0];
assert.ok(story?.includes('opportunity cost') && story.includes(`href="${MICRO_DEMO}"`));

const headings = {
  contact: 'Contact Smit Sir Commerce',
  privacy: 'Privacy Policy',
  terms: 'Terms of Use',
  'access-policy': 'Access & Learning Policy',
  games: 'Free Commerce Games for Class 11 & 12 Students',
};
for (const [route, heading] of Object.entries(headings)) {
  for (const suffix of ['.html', '/index.html']) {
    const html = await read(route + suffix);
    const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(m => m[1].replaceAll('&amp;', '&'));
    assert.deepEqual(headings, [heading], route + suffix);
    assert.ok(html.includes(`rel="canonical" href="https://www.smitsircommerce.in/${route}"`), route);
    if (route === 'privacy') {
      for (const { href } of advertisingPrivacy.links) assert.ok(html.includes(`href="${href}"`), href);
    }
  }
}

const cases = gsebMaterials.filter(m => gsebBusinessCase(m.seo_path, m.notebookId));
assert.equal(cases.length, 11);
for (const material of [...cases, { seo_path: earlierBusinessNotesPath }]) {
  const { title } = gsebBusinessCase(material.seo_path, material.notebookId);
  const page = await read(material.seo_path.slice(1) + '.html');
  assert.ok(page.includes('data-business-case') && page.includes(title), material.seo_path);
  assert.ok(!page.includes('data-search-revenue="gseb-ba"'), material.seo_path);
}
console.log('Publisher checks passed for site ownership, ad loading, five route bodies, the Economics demo and twelve classroom cases.');
