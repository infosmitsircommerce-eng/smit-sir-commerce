import { demos, shelf, totalPages } from '../src/data/premiumShelf.js';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { verifiedFreePdfStats as stats } from '../src/data/verifiedFreePdfStats.js';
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
const book = demos.find(b=>b.id==='bst11-1') || demos.find(b=>b.id==='micro-1');
const economicsLesson = demos.find(b => b.id === 'micro-1');
const backCovers = ['bst-2','bst-9'].map((id,i)=>`<img alt="" class="ss-leaf leaf-${i}" width="816" height="1154" src="/bookshelf/${id}.webp">`).join('');
const homeBody = `<main data-prerendered="home-refined" class="ssc-home-refined section-light">
  <div class="ssc-home-shell">
    <nav class="ssc-home-support-links" aria-label="Primary navigation"><a href="/" class="ssc-home-brand" data-brand-mark="home-prerender"><img src="/favicon-96.png" width="48" height="48" alt="" aria-hidden="true" /> Smit Sir Commerce</a><a href="/study-material">Notes</a><a href="/quizzes">Practice</a><a href="/premium">Premium</a><a href="/commerce-coaching-mehsana">Tuition in Mehsana</a><a href="/contact">Contact</a></nav>
    <div class="notebook-front">
      <div class="notebook-start">
        <header><p class="ssc-home-eyebrow"><span class="ink-stroke"></span>CBSE &amp; GSEB / Classes 11 &amp; 12</p>
          <h1>Commerce, but<br><em>make it interesting.</em></h1>
          <p class="ssc-home-lead">Pick your class for free English-medium notes, worked examples and practice. No login needed.</p></header>
        <div class="board-launch">${boardLinks}</div>
        <a class="ssc-home-search" style="height:56px;color:#104d42" href="/study-material">Find a subject or chapter →</a>
        <div class="notebook-mini"><a href="#minute-class" class="try-story">Try a 60-second class ↓</a><a href="#meet-smit">Meet Smit Sir ↓</a><a href="#gujarati-medium">ગુજરાતી માધ્યમ ↓</a></div>
      </div>
      <figure class="ss-stand">
        <div class="ss-display"><div class="ss-stack">${backCovers}
          <a class="ss-book" href="${escape(book.demo)}"><img fetchpriority="high" src="${escape(book.cover)}" width="816" height="1154" alt="${escape(book.title)}"><span class="ss-bookmark"></span></a>
        </div></div>
        <figcaption><div><strong>${escape(book.title)}</strong><a href="${escape(book.demo)}">Read free PDF ↗</a><span>1 / 3 · ${book.pages} pages</span></div></figcaption>
      </figure>
    </div>
    <div class="library-facts"><span><strong>${number(stats.total)}</strong> free PDFs</span><span><strong>${number(stats.school)}</strong> school notes &amp; workbooks</span><span><strong>${number(stats.mocks)}</strong> practice papers</span><a href="/net-gset-commerce"><strong>${number(stats.net)}</strong> NET/GSET ↗</a></div>
    <section class="ssc-minute section-light" id="minute-class">
      <div class="minute-head"><div><p class="ssc-home-eyebrow">Smit Sir explains</p><h2>Try a 60-second class</h2></div></div>
      <div class="minute-sheet"><div class="minute-story">
        <span class="minute-label">Class 11 · Economics / Ch. 1</span>
        <div class="minute-art"><img src="${escape(economicsLesson.cover)}" alt="" width="816" height="1154"></div>
        <h3>The last ₹40</h3><p>Asha has ₹40. She can buy a notebook or a fruit bowl. She picks the notebook.</p></div>
        <div class="minute-quiz"><h3>What is her opportunity cost?</h3>
          <details class="minute-key"><summary>Show the answer</summary>The fruit bowl was her next best choice. Opportunity cost is the value of the next best alternative forgone.</details>
          <a href="${escape(economicsLesson.demo)}">Read the free chapter ↗</a>
        </div>
      </div>
    </section>
    <nav class="study-shelf" aria-label="Study shortcuts">
      <div><h2>CBSE notes</h2><a href="/cbse/class-11/microeconomics-notes">Class 11 Microeconomics</a><a href="/cbse/class-12/business-studies-notes">Class 12 Business Studies</a><a href="/study-material">All boards and subjects</a></div>
      <div id="gujarati-medium"><h2>GSEB · ગુજરાતી માધ્યમ</h2><a href="/study-material?board=GSEB&amp;class=11&amp;medium=gujarati">ધોરણ 11 નોટ્સ</a><a href="/study-material?board=GSEB&amp;class=12&amp;medium=gujarati">ધોરણ 12 નોટ્સ</a><a href="/premium#spcc-premium">SPCC Premium</a></div>
      <div><h2>Exam practice</h2><a href="/quizzes">Chapter quizzes</a><a href="/board-exam-diagnostic">Free board diagnostic</a><a href="/tools">Commerce calculators</a></div>
    </nav>
    <details class="ss-notes"><summary>Inside the free notes <span>Mind map &amp; worked example</span></summary>
      <a href="/materials/cbse/class-12/business-studies/2026-27/chapter-02-principles-of-management.pdf#page=3">Open the free Principles of Management PDF ↗</a></details>
    <section class="ssc-universe-launch section-light" aria-labelledby="ssc-universe-title"><div class="ssc-universe-emblem" aria-hidden="true">CU</div><div class="ssc-universe-copy"><span>NEW · FREE EARLY ACCESS</span><h2 id="ssc-universe-title">Commerce Universe</h2><p>Solve business mysteries, experiment with prices and practise exam concepts. 7 subject sectors, 14 interactive cases. English-medium pilot.</p></div><div class="ssc-universe-actions"><a class="ssc-universe-link" href="/universe-casefiles">Explore the Universe →</a><a class="ssc-chronicle-link" href="/commerce-chronicle">Read the Daily Chronicle →</a></div></section>
    <section id="compare-books" class="ss-editions">
      <div class="edition-copy"><p class="ssc-home-eyebrow">PremiumBooks · CBSE · English</p><h2>One chapter. Two ways to study.</h2>
        <p>Use the free notes for a quick revision. Open the full PremiumBook to work through examples, practise questions and check the solutions.</p>
        <div class="edition-demo"><strong>${escape(book.title)}</strong><div class="edition-links"><a href="/materials/cbse/class-11/business-studies/01-business-trade-and-commerce.pdf">Free notes ↗</a><a href="${escape(book.demo)}">Free Premium sample · ${book.pages} pages ↗</a></div></div>
      </div>
      <div class="edition-art">${['micro-5','bst-4',book.id].map(id=>`<img width="816" height="1154" src="/bookshelf/${id}.webp" loading="lazy" alt="">`).join('')}</div>
      <div class="edition-decision"><p>Class 11 Microeconomics + Class 11 &amp; 12 Business Studies · ${totalPages} pages across ${shelf.length} books, including ${demos.length} free samples</p><a href="/premium?subject=bst11#chapters">Explore PremiumBooks →</a></div>
    </section>
  </div>
  <div class="ssc-home-below"><div class="ssc-home-shell">
    <section id="meet-smit" class="ssc-home-teacher section-light" aria-labelledby="home-teacher-heading">
      <div class="ss-portrait"><img src="${escape(teacherPhotoPath)}" alt="Smit Thaker, Commerce teacher in Mehsana" width="594" height="700" loading="lazy" decoding="async" /></div>
      <div><p class="ssc-home-eyebrow">Mehsana · In person &amp; online</p><h2 id="home-teacher-heading">Meet Smit Sir</h2>
      <p>Bring one question you’re stuck on to a free demo. Ask Smit Thaker how to explain it with an everyday example and turn that example into an exam answer.</p>
      <p>Classes 11 &amp; 12 · Economics, Business Studies and Entrepreneurship</p>
      <div class="ssc-home-teacher-actions"><a class="ssc-home-primary" href="/book-demo">Request a free demo →</a><a class="ss-watch" href="https://www.instagram.com/reel/DhSweCgS2KI/">Watch a lesson</a></div></div>
      <aside class="ss-reviews"><div><strong>4.9</strong> / 5</div><b>9 Google reviews of the classes</b><small>Checked 31 Dec 2026</small><a href="${escape(localTuitionService.mapsUrl)}">Read reviews on Google ↗</a></aside>
    </section>
    <nav class="ssc-home-support-links ss-info" aria-label="Tuition and help"><a href="/about">About Smit Sir</a><a href="/commerce-coaching-mehsana">Tuition in Mehsana</a><a href="/admissions-2027-28">2027–28 admissions</a><a href="/faq">Common questions</a><a href="/contact">Contact</a><a href="tel:${escape(localTuitionService.phone)}">${escape(localTuitionService.phoneLabel)}</a></nav>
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
