import { RETIRED_PUBLIC_PATHS, LEGACY_CALCULATOR_PATHS, isKnownStudyRedirect } from '../../src/lib/legacyStudyPaths.js';
import { retiredNotebookPdfs, retiredNotebookPaths } from '../../src/data/retiredNotebookPdfs.js';
import { readFile, access } from 'node:fs/promises';
import { freeNotesLibrary, libraryGroups, libraryPdfUrl } from '../../src/data/notesLibrary.js';
import { ccspMaterials } from '../../src/data/ccspMaterials.js';
import { studyAccessItems } from '../../src/data/studyAccess.js';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

import { validateCalculatorInputs } from '../../src/lib/calculatorInputs.js';
import { commerceTools } from '../../src/data/allCommerceTools.js';
import { prioritySearchSnippets, getPrioritySearchSnippet } from '../../src/data/prioritySearchSnippets.js';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const read = (path) => readFile(join(ROOT, path), 'utf8');
const failures = [];
const expect = (condition, message) => { if (!condition) failures.push(message); };

const [routes, routeSeo, checkout, status, webhook, purchaseUtils, vercel] = await Promise.all([
  read('src/routes/AppRoutes.jsx'),
  read('src/config/routeSeo.js'),
  read('api/create-checkout.js'),
  read('api/purchase-status.js'),
  read('api/cashfree-webhook.js'),
  read('api/_purchase-utils.js'),
  read('vercel.json'),
]);

for (const route of ['/', '/study-material', '/quizzes', '/premium', '/login', '/reset-password', '/my-purchases', '/purchase-status']) {
  const needle = route === '/' ? 'path="/" ' : `path="${route}"`;
  expect(routes.includes(needle), `Critical student route missing from centralized route table: ${route}`);
}
for (const privateRoute of ['/login', '/reset-password', '/dashboard', '/learning-insights', '/my-data']) {
  expect(routeSeo.includes(`"${privateRoute}"`), `Private route missing from centralized SEO policy: ${privateRoute}`);
}
expect(checkout.includes('verifyUser(authorization)'), 'Checkout must authenticate the student.');
expect(checkout.includes('getProduct(req.body?.productId)'), 'Checkout must resolve products server-side.');
expect(checkout.includes('hasProductAccess(authorization, product.id)'), 'Checkout must prevent accidental duplicate ownership.');
expect(checkout.includes("provider: 'cashfree'"), 'Checkout provider contract changed unexpectedly.');
expect(status.includes('local.user_id !== user.id'), 'Purchase status must enforce order ownership.');
expect(status.includes('reconcileCashfreeOrder(providerOrderId, user.id)'), 'Purchase status must reconcile with Cashfree server-side.');
expect(webhook.includes('verifyCashfreeWebhook(raw, timestamp, signature)'), 'Cashfree webhook signature verification is missing.');
expect(webhook.includes('reconcileCashfreeOrder(providerOrderId)'), 'Cashfree webhook must reconcile the provider order before granting access.');
expect(purchaseUtils.includes('timingSafeEqual'), 'Webhook signature comparison must remain timing-safe.');
expect(/"source"\s*:\s*"\/login"[\s\S]*?"X-Robots-Tag"[\s\S]*?"noindex/.test(vercel), 'Login must remain server-level noindex.');
expect(/"source"\s*:\s*"\/test-series"[\s\S]*?"destination"\s*:\s*"\/quizzes"/.test(vercel), 'Retired Test Series must redirect to Practice.');
expect(/"source"\s*:\s*"\/commerce-city"[\s\S]*?"destination"\s*:\s*"\/study-material"/.test(vercel), 'Retired Commerce Hub must redirect to Notes.');
expect(/"source"\s*:\s*"\/exam-tomorrow"[\s\S]*?"destination"\s*:\s*"\/quizzes"/.test(vercel), 'Retired Exam Tomorrow must redirect to Practice.');
expect(!routes.includes('path="/test-series"'), 'Test Series must not return as a duplicate top-level route.');
expect(!routes.includes('path="/commerce-city"'), 'Commerce Hub must not return to the student route table.');
expect(!routes.includes('path="/exam-tomorrow"'), 'Exam Tomorrow must not return to the student route table.');


// Retired placeholders must never return as independently rendered pages.
const retiredPublicPages = RETIRED_PUBLIC_PATHS;
expect(!isKnownStudyRedirect("/unrelated-missing-page"), "Unknown URLs must remain real 404s");
const sitemapXml = await read('public/sitemap.xml');
const retiredRedirects = JSON.parse(vercel).redirects;
for (const [source, destination] of Object.entries(retiredPublicPages)) {
  expect(retiredRedirects.some(rule => rule.source === source && rule.destination === destination && rule.permanent === true), 'Missing permanent redirect for retired page: ' + source);
  expect(routes.includes("Object.entries(RETIRED_PUBLIC_PATHS).flatMap"), "SPA must redirect exact retired pages");
  expect(isKnownStudyRedirect(source) && isKnownStudyRedirect(source + ".html"), "Known aliases must not briefly emit a 404 title: " + source);
  expect(!sitemapXml.includes('https://www.smitsircommerce.in' + source + '</loc>'), 'Retired page must stay out of sitemap: ' + source);
}

// Legacy calculator links are fixed in both server and SPA; published calculators are retained.
for (const [source, destination] of Object.entries(LEGACY_CALCULATOR_PATHS)) {
  expect(retiredRedirects.some(rule => rule.source === source && rule.destination === destination && rule.permanent === true), 'Broken calculator alias must redirect: ' + source);
  expect(isKnownStudyRedirect(source), 'SPA must resolve legacy calculator alias: ' + source);
  expect(!sitemapXml.includes('https://www.smitsircommerce.in' + source + '</loc>'), 'Legacy calculator URL must stay out of sitemap: ' + source);
  expect(!((await read('src/data/localizedPilot.js')) + (await read('src/data/teacherContentGuides.js'))).includes("'" + source + "'"), 'Direct study links must use the canonical destination: ' + source);
}
// Verify all calculator examples and guard against silent blank-to-zero coercion.
for (const tool of commerceTools) {
  const example = Object.fromEntries(tool.fields.map(field => [field.key, field.placeholder]));
  expect(validateCalculatorInputs(tool.fields, example) === null, `Invalid example input: ${tool.slug}`);
  expect(!tool.calculate(example).error, `Example calculation failed: ${tool.slug}`);
  for (const field of tool.fields) {
    if (!field.optional) {
      expect(Boolean(validateCalculatorInputs(tool.fields, { ...example, [field.key]: '' })), `Blank required field accepted: ${tool.slug} / ${field.key}`);
    }
  }
}
expect(validateCalculatorInputs([{ key: 'x', label: 'X' }], { x: '0' }) === null, 'Explicit zero must remain valid.');
expect(validateCalculatorInputs([{ key: 'x', label: 'X', optional: true }], { x: '' }) === null, 'Optional blank field must remain valid.');
expect(Boolean(validateCalculatorInputs([{ key: 'x', label: 'X' }], { x: 'Infinity' })), 'Nonfinite input must be rejected.');

for (const [path, snippet] of Object.entries(prioritySearchSnippets)) {
  expect((snippet.title + ' | Smit Sir Commerce').length <= 64, `Search title too long: ${path}`);
  expect(snippet.description.length <= 160, `Search description too long: ${path}`);
  expect(getPrioritySearchSnippet(path + '.html') === snippet, `Static HTML mismatch: ${path}`);
  expect(getPrioritySearchSnippet(path) === snippet, `Client route mismatch: ${path}`);
}
for (const board of ['CBSE','GSEB']) {
  for (const classLevel of [11,12]) {
    const retiredClass = board === 'CBSE' && classLevel === 12 && retiredNotebookPdfs.filter(item => item.classLevel === 12).length === 28;
    expect(libraryGroups(board,classLevel).length > 0 || retiredClass, 'Notes library must show published subject groups for ' + board + ' ' + classLevel);
  }
}
expect(libraryGroups('CBSE',11).find(group => group.name === 'Microeconomics')?.items.length === 13, 'All 13 CBSE Class 11 Microeconomics chapters must remain visible.');
for (const material of ccspMaterials) {
  const id = 'note:' + material.id;
  const item = freeNotesLibrary.find(note => note.id === id);
  const available = material.available !== false;
  expect(item && item.available === available, 'CCSP availability must be preserved in the library: ' + id);
  expect(item && Boolean(libraryPdfUrl(item)) === available, 'Only available CCSP files may have open/download links: ' + id);
  expect(studyAccessItems.some(note => note.id === id) === available, 'Study finder must only offer available CCSP PDFs: ' + id);
  if (available) {
    expect(material.file_url.startsWith('/materials/gseb/class-12/ccsp/'), 'Restored CCSP files must be hosted by the site: ' + id);
    expect(Number.isInteger(material.pages) && material.pages > 0, 'Restored CCSP file must have a verified page count: ' + id);
    const finder = studyAccessItems.find(note => note.id === id);
    const reader = finder ? new URL(finder.path, 'https://www.smitsircommerce.in') : null;
    expect(reader?.pathname === '/pdf-viewer' && reader.searchParams.get('file') === material.file_url, 'Study finder reader must open the restored CCSP PDF: ' + id);
    try {
      const content = await readFile(join(ROOT, 'public', material.file_url));
      expect(content.subarray(0, 5).toString() === '%PDF-', 'Restored CCSP file must be a valid PDF: ' + id);
      expect(createHash('sha256').update(content).digest('hex') === material.sha256, 'Restored CCSP PDF must match verified bytes: ' + id);
    } catch {
      expect(false, 'Restored CCSP file must be readable: ' + id);
    }
  }
}
const { redirects, rewrites } = JSON.parse(vercel);
for (const route of ['/login', '/reset-password']) {
  expect(![...redirects, ...rewrites].some(rule => rule.source === route), `Email callback must serve its own HTML entry: ${route}`);
}
for (const item of retiredNotebookPdfs) {
  expect(!freeNotesLibrary.some(note=>note.pdf===item.pdf), 'Retired PDF leaked into school library: '+item.pdf);
  expect(!studyAccessItems.some(note=>note.pdf===item.pdf), 'Retired PDF leaked into study finder: '+item.pdf);
  expect(redirects.some(r=>r.source===item.pdf && r.destination==='/notebook-updates' && r.permanent===false), 'Retired PDF needs a temporary notice redirect: '+item.pdf);
  try {
    const bytes=await readFile(join(ROOT,item.archive));
    expect(createHash('sha256').update(bytes).digest('hex')===item.sha256,'Original backup bytes changed: '+item.pdf);
  } catch { expect(false,'Original backup missing: '+item.pdf); }
}

for (const item of freeNotesLibrary) {
  expect(!item.pdf.startsWith('/premium'), 'Premium file must not appear in free notes library: ' + item.id);
  if (item.pdf.startsWith('/')) {
    try { await access(join(ROOT, 'public', item.pdf)); } catch { expect(false, 'Public notes PDF missing: ' + item.pdf); }
  }
}

if (failures.length) {
  for (const failure of failures) console.error('[critical-journey-contract] ' + failure);
  process.exitCode = 1;
} else {
  console.log('[critical-journey-contract] PASS — core student routes and payment security invariants are intact.');
}
