import { demos, shelf, totalPages } from '../src/data/premiumShelf.js';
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
const boardLinks = ['CBSE','GSEB'].map(board => `<div><h2>${board}</h2>${['11','12'].map(level=>`<a href="/study-material?board=${board}&amp;class=${level}&amp;medium=english" aria-label="${board} Class ${level} English-medium free notes">Class ${level} →</a>`).join('')}</div>`).join('');
const book = demos.find(b=>b.id==='micro-1');
const backCovers = ['bst-2','bst-9'].map((id,i)=>`<img alt="" class="ss-leaf leaf-${i}" width="816" height="1154" src="/bookshelf/${id}.webp">`).join('');
const homeBody = `<main data-prerendered="home-refined" class="ssc-home-refined section-light">
  <div class="ssc-home-shell">
    <nav class="ssc-home-support-links" aria-label="Primary navigation"><a href="/" class="ssc-home-brand" data-brand-mark="home-prerender"><img src="/favicon-96.png" width="48" height="48" alt="" aria-hidden="true" /> Smit Sir Commerce</a><a href="/study-material">Notes</a><a href="/quizzes">Practice</a><a href="/premium">Premium</a><a href="/commerce-coaching-mehsana">Tuition in Mehsana</a><a href="/contact">Contact</a></nav>
    <div class="notebook-front">
      <div class="notebook-start">
        <header><p class="ssc-home-eyebrow"><span class="ink-stroke"></span>CBSE &amp; GSEB / Classes 11 &amp; 12</p>
          <h1>Commerce, but<br><em>make it interesting.</em></h1>
          <p class="ssc-home-lead">Free English-medium notes, worked examples and practice questions. Pick your class to start without signing in.</p></header>
        <div class="board-launch">${boardLinks}</div>
        <a class="ssc-home-search" style="height:56px;color:#104d42" href="/study-material">Find a subject or chapter →</a>
        <div class="notebook-mini"><a href="#minute-class" class="try-story">Try a 60-second class ↓</a><a href="/study-material">All free notes</a><a href="#gujarati-medium">ગુજરાતી માધ્યમ ↓</a></div>
      </div>
      <figure class="ss-stand">
        <div class="ss-display"><div class="ss-stack">${backCovers}
          <a class="ss-book" href="${escape(book.demo)}"><img fetchpriority="high" src="${escape(book.cover)}" width="816" height="1154" alt="${escape(book.title)}"><span class="ss-bookmark"></span></a>
        </div></div>
        <figcaption><div><a href="${escape(book.demo)}">Read free PDF ↗</a><span>1 / 3 · ${book.pages} pages</span></div></figcaption>
      </figure>
    </div>
    <div class="library-facts"><span><strong>${number(stats.total)}</strong> free PDFs</span><span><strong>${number(stats.school)}</strong> school notes &amp; workbooks</span><span><strong>${number(stats.mocks)}</strong> practice papers</span><span><strong>${number(stats.net)}</strong> NET/GSET</span></div>
    <section class="ssc-minute section-light" id="minute-class">
      <div class="minute-head"><div><p class="ssc-home-eyebrow">Smit Sir explains</p><h2>Try a 60-second class</h2></div></div>
      <div class="minute-sheet"><div class="minute-story">
        <span class="minute-label">Class 11 · Economics / Ch. 1</span>
        <div class="minute-art"><img src="${escape(book.cover)}" alt="" width="816" height="1154"></div>
        <h3>The last ₹40</h3><p>Asha has ₹40. She can buy a notebook or a fruit bowl. She picks the notebook.</p></div>
        <div class="minute-quiz"><h3>What is her opportunity cost?</h3>
          <details class="minute-key"><summary>Show the answer</summary>The fruit bowl was her next best choice. Opportunity cost is the value of the next best alternative forgone.</details>
          <a href="${escape(book.demo)}">Read the free chapter ↗</a>
        </div>
      </div>
    </section>
    <div class="ss-paths">
      <aside class="notebook-demo"><div><h2>Study with Smit Sir</h2><p>Commerce tuition in Mehsana and online</p></div><a href="/book-demo">Request a free demo</a><a href="/admissions-2027-28">2027–28 admissions</a></aside>
      <div id="gujarati-medium" class="ssc-home-medium"><p><strong>Gujarati-medium resources</strong>Choose your GSEB class or explore SPCC.</p><div><a href="/study-material?board=GSEB&amp;class=11&amp;medium=gujarati">ધોરણ 11</a><a href="/study-material?board=GSEB&amp;class=12&amp;medium=gujarati">ધોરણ 12</a><a href="/premium#spcc-premium">SPCC Premium</a></div></div>
    </div>
    <p class="ssc-home-support-links"><a href="/premium/cbse-12-business-studies">2 free BST Premium demos</a> <a href="/materials/cbse/class-12/business-studies/2026-27/chapter-02-principles-of-management.pdf#page=3">Open the free Principles of Management PDF</a></p>
    <section class="ssc-home-next section-light" aria-labelledby="home-next-heading"><h2 id="home-next-heading">Practice and exam resources</h2><div class="ssc-home-next-grid">
      <article class="ssc-home-resource"><h3>Practise your chapter</h3><p>Try free questions and quizzes. Review the explanations before moving on.</p><a href="/quizzes">Open practice →</a></article>
      <article class="ssc-home-resource"><h3>Try a Premium chapter</h3><p>Read a full Business Studies chapter with worked cases and answers before choosing a book.</p><a href="/premium?book=bst-2">Preview Chapter 2 →</a></article>
      <article class="ssc-home-resource"><h3>NET / GSET Commerce</h3><p>${number(stats.net)} free PDFs across ${netGsetLiveUnitCount} units, with a dedicated library for Commerce candidates.</p><a href="/net-gset-commerce">Open NET / GSET notes →</a></article>
    </div><div class="ssc-home-support-links"><a href="/tools">Check a numerical with a calculator</a><a href="/board-exam-diagnostic">Try the free board diagnostic</a><a href="/board-booster-packs">See Board Booster packs</a></div></section>
    <aside class="ssc-home-update" aria-label="New free notes"><p><strong>CBSE Class 11 Microeconomics</strong><span>All 13 chapters are available as individual free PDFs.</span></p><a href="/cbse/class-11/microeconomics-notes">Browse 13 chapters →</a><a href="/materials/cbse/class-11/microeconomics/chapter-01-economics-and-economy.pdf?v=20261224" target="_blank" rel="noopener noreferrer">Open Chapter 1 PDF →</a></aside>
    <section class="ss-editions">
      <div class="edition-art">${['micro-5','bst-4','micro-6'].map(id=>`<img width="816" height="1154" src="/bookshelf/${id}.webp" loading="lazy" alt="">`).join('')}</div>
      <div class="edition-copy"><p class="ssc-home-eyebrow">PremiumBooks · CBSE · English</p><h2>From the first example to the exam answer.</h2>
        <p>Use the free notes for a quick recap. For a closer look, follow a worked example, try a case study and check your answer against the solution.</p>
        <p>Class 11 Microeconomics and Class 12 Business Studies · ${totalPages} pages across ${shelf.length} books</p>
        <div class="edition-links"><a href="/premium">Explore PremiumBooks</a><a href="${escape(book.demo)}">Read a full chapter free ↗</a></div></div>
    </section>
  </div>
  <div class="ssc-home-below"><div class="ssc-home-shell">
    <section class="ssc-home-teacher section-light" aria-labelledby="home-teacher-heading"><div class="ss-portrait"><img src="${escape(teacherPhotoPath)}" alt="Smit Thaker, Commerce teacher in Mehsana" width="594" height="700" loading="lazy" decoding="async"><div><p class="ssc-home-eyebrow">YOUR COMMERCE TEACHER</p><h2 id="home-teacher-heading">Meet Smit Sir</h2><p>What does a ₹40 decision at the market have to do with Economics? That’s how Smit Thaker teaches. Start with a choice you recognise, name the concept, then put it into exam language.</p><p>For Class 11 and 12 Economics, Business Studies and Entrepreneurship, try a demo lesson and ask about timings and fees before you enrol.</p><div class="ssc-home-teacher-actions"><a class="ssc-home-primary" href="/book-demo">Request a free demo →</a><a class="ss-watch" href="https://www.instagram.com/reel/DhSweCgS2KI/">Watch an Economics lesson</a><a href="/about">About Smit Sir →</a></div></div></section>
    <section class="ssc-home-help section-light" aria-labelledby="home-help-heading"><div><h2 id="home-help-heading">Need help choosing a resource?</h2><p>Share your board, class, medium and subject so we can point you to the right material.</p><a href="/contact">Contact Smit Sir →</a><a href="tel:${escape(localTuitionService.phone)}">${escape(localTuitionService.phoneLabel)}</a></div><div><h3>Before you start</h3><p>Free PDFs open without an account. You can read three complete PremiumBooks chapters before buying. Ask us separately about Gujarati SPCC notes.</p><a href="/faq">Read common questions →</a></div></section>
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
