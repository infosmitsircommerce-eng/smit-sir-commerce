import { readFile, readdir, writeFile } from 'node:fs/promises';
import { verifiedFreePdfStats as stats } from '../src/data/verifiedFreePdfStats.js';
import { netGsetLiveUnitCount } from '../src/data/netGsetStats.js';
import { localTuitionService } from '../src/data/localTuitionService.js';

const file = new URL('../dist/index.html', import.meta.url);
const assetDirectory = new URL('../dist/assets/', import.meta.url);
const title = 'Smit Sir Commerce | Free Commerce Notes, PDFs & Practice';
const description = 'Free Commerce study material for Class 11 and 12 students: CBSE and GSEB notes, Economics PDFs, Business Studies resources, Accountancy support, chapter-wise practice and useful study tools.';
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const number = value => Number(value).toLocaleString('en-IN');

if (!stats || !Number.isInteger(stats.total) || stats.total !== stats.school + stats.mocks + stats.net) {
  throw new Error('Homepage prerender requires the verified PDF inventory produced by prebuild.');
}

const assets = await readdir(assetDirectory);
const cssCandidates = await Promise.all(assets.filter(name => name.endsWith('.css')).map(async name => ({
  name,
  contents: await readFile(new URL(name, assetDirectory), 'utf8'),
})));
const homeCss = cssCandidates.filter(asset => asset.contents.includes('.ssc-home-refined'));
if (!homeCss.length) throw new Error('Compiled homepage styles are missing from dist/assets.');
const teacherPhoto = assets.find(name => /^teacher-photo-opt-.*\.(?:jpg|jpeg|webp)$/i.test(name));
const teacherPhotoPath = teacherPhoto ? '/assets/' + teacherPhoto : '/teacher.jpg';

// Keep the crawlable document aligned with Home.jsx, MobileLearningHome,
// FreeLibraryShowcase and HomeBelowFold. Use the same verified build input for
// the public count; never keep an old deployment's count in static HTML.
const boardLinks = ['GSEB', 'CBSE'].map(board => `<div class="ssc-home-board"><h3>${board}</h3><p>English-medium notes &amp; guides</p><div>${['11', '12'].map(classLevel => `<a href="/study-material?board=${board}&amp;class=${classLevel}&amp;medium=english" aria-label="${board} Class ${classLevel} English-medium free notes">Class ${classLevel}</a>`).join('')}</div></div>`).join('');
const homeBody = `<main data-prerendered="home-refined" class="ssc-home-refined section-light">
  <div class="ssc-home-shell">
    <nav class="ssc-home-support-links" aria-label="Primary navigation"><a href="/">Smit Sir Commerce</a><a href="/study-material">Notes</a><a href="/quizzes">Practice</a><a href="/premium">Premium</a><a href="/commerce-coaching-mehsana">Tuition in Mehsana</a><a href="/contact">Contact</a></nav>
    <p><a href="/admissions-2027-28">Mehsana offline tuition · 2027–28 enquiries · Request a free demo →</a></p>
    <header class="ssc-home-intro"><p class="ssc-home-eyebrow">SMIT SIR COMMERCE · CBSE &amp; GSEB</p><h1>Class 11 &amp; 12 Commerce,<br class="ssc-home-wide-break"> one chapter at a time.</h1><p class="ssc-home-lead">Find free chapter notes, practise what you learn, and get support from Smit Sir in Mehsana.</p></header>
    <p><a class="ssc-home-library-all" href="/study-material">Find a chapter in the free library</a></p>
    <section class="ssc-home-library section-light" aria-labelledby="free-library-heading">
      <div class="ssc-home-library-heading"><div><p class="ssc-home-eyebrow">THE FREE PDF LIBRARY</p><h2 id="free-library-heading">Choose your board and class.</h2><p>Open the chapter you need. Free PDFs require no login.</p><a class="ssc-home-library-all" href="/study-material">Explore Free Notes →</a></div><div class="ssc-home-library-total"><span class="ssc-free-pdf-count" data-verified-free-pdf-count="${stats.total}">${number(stats.total)}</span><p class="ssc-free-pdf-label">Free educational PDFs</p><p>${number(stats.school)} school notes &amp; workbooks · ${number(stats.mocks)} practice papers · ${number(stats.net)} NET/GSET PDFs</p></div></div>
      <div class="ssc-home-board-grid">${boardLinks}</div>
      <div class="ssc-home-medium"><p><strong>Gujarati-medium resources</strong><span>Check current free-PDF availability or view the separate SPCC Premium collection.</span></p><div><a href="/study-material?board=GSEB&amp;class=11&amp;medium=gujarati">Class 11 availability</a><a href="/study-material?board=GSEB&amp;class=12&amp;medium=gujarati">Class 12 availability</a><a href="/premium#spcc-premium">Gujarati SPCC Premium</a></div></div>
      <p class="ssc-home-count-note">The count covers unique verified public files across the school, practice-paper and NET/GSET catalogues. Premium resources are separate.</p>
    </section>
    <section class="ssc-home-next section-light" aria-labelledby="home-next-heading"><h2 id="home-next-heading">After your notes</h2><div class="ssc-home-next-grid">
      <article class="ssc-home-resource"><h3>Practise your chapter</h3><p>Try free questions and quizzes. Review the explanations before moving on.</p><a href="/quizzes">Open practice →</a></article>
      <article class="ssc-home-resource"><h3>Explore Premium PDFs</h3><p>Check samples, published resources and access details. GSEB SPCC notes have English and Gujarati options.</p><a href="/premium">View Premium options →</a></article>
      <article class="ssc-home-resource"><h3>NET / GSET Commerce</h3><p>${number(stats.net)} free PDFs across ${netGsetLiveUnitCount} units, with a dedicated library for Commerce candidates.</p><a href="/net-gset-commerce">Open NET / GSET notes →</a></article>
    </div><div class="ssc-home-support-links"><a href="/tools">Check a numerical with a calculator</a><a href="/board-exam-diagnostic">Try the free board diagnostic</a><a href="/board-booster-packs">See Board Booster packs</a></div></section>
    <aside class="ssc-home-update" aria-label="New free notes"><p><strong>New: CBSE Class 11 Microeconomics</strong><span>All 13 chapters are available as individual free PDFs.</span></p><a href="/cbse/class-11/microeconomics-notes">Browse 13 chapters →</a><a href="/materials/cbse/class-11/microeconomics/chapter-01-economics-and-economy.pdf?v=20261224" target="_blank" rel="noopener noreferrer">Open Chapter 1 PDF →</a></aside>
  </div>
  <div class="ssc-home-below"><div class="ssc-home-shell">
    <section class="ssc-home-teacher section-light" aria-labelledby="home-teacher-heading"><img src="${escape(teacherPhotoPath)}" alt="Smit Thaker, Commerce teacher in Mehsana" width="594" height="700" loading="lazy" decoding="async"><div><p class="ssc-home-eyebrow">YOUR COMMERCE TEACHER</p><h2 id="home-teacher-heading">Meet Smit Sir</h2><p>Smit Thaker teaches Economics, Business Studies and Entrepreneurship, with a focus on clear explanations, practice and exam preparation.</p><p>Students and parents can enquire about Class 11 and 12 tuition in Mehsana or online support. Timings, fees and availability are confirmed before you join.</p><div class="ssc-home-teacher-actions"><a class="ssc-home-primary" href="/commerce-coaching-mehsana">Tuition &amp; free demo details →</a><a href="/about">About Smit Sir →</a></div></div></section>
    <section class="ssc-home-help section-light" aria-labelledby="home-help-heading"><div><h2 id="home-help-heading">Need help choosing a resource?</h2><p>Share your board, class, medium and subject so we can point you to the right material.</p><a href="/contact">Contact Smit Sir →</a><a href="tel:${escape(localTuitionService.phone)}">${escape(localTuitionService.phoneLabel)}</a></div><div><h3>Before you start</h3><p>Free PDFs open without an account. Premium products show their own price and access details; Gujarati SPCC notes are available by enquiry.</p><a href="/faq">Read common questions →</a></div></section>
    <p class="ssc-home-social-note">Commerce through real-life examples: <a href="https://www.instagram.com/reel/DhSweCgS2KI/" target="_blank" rel="noopener noreferrer">Watch Smit Sir’s Economics reel on Instagram</a></p>
    <footer class="ssc-home-support-links"><a href="/about">About</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Use</a><a href="/disclaimer">Disclaimer &amp; Content Originality</a></footer>
  </div></div>
</main>`;

let html = await readFile(file, 'utf8');
const homePattern = /<main\b[^>]*data-prerendered="(?:trust-home|home-refined)"[^>]*>[\s\S]*?<\/main>/i;
if (!homePattern.test(html)) throw new Error('Expected the existing trust homepage prerender before aligning homepage content.');
html = html.replace(homePattern, homeBody);
html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escape(title)}</title>`);
html = html.replace(/(<meta\s+(?:property="og:title"|name="twitter:title")\s+content=")[^"]*(">)/gi, (_, before, after) => before + escape(title) + after);
html = html.replace(/(<meta\s+(?:name="description"|property="og:description"|name="twitter:description")\s+content=")[^"]*(">)/gi, (_, before, after) => before + escape(description) + after);
for (const asset of homeCss) {
  const path = '/assets/' + asset.name;
  if (!html.includes(`href="${path}"`)) html = html.replace('</head>', `<link rel="stylesheet" href="${path}">\n</head>`);
}

await writeFile(file, html, 'utf8');
console.log(`Aligned crawlable homepage with the simplified student page and ${stats.total} verified free PDFs.`);

// Retain the existing contextual internal-link pass for other resource routes.
await import('./link-final-orphan-pages.mjs');
