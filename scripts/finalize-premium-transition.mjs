import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { shelf, demos, totalPages, subjects } from '../src/data/premiumShelf.js';
import { PREMIUM_MEGA_PACK, PREMIUM_MEGA_SECTIONS } from '../src/data/premiumMegaPack.js';
import { PREPARING_PREMIUM_LIBRARIES, PREMIUM_PURCHASE_DISCLOSURE } from '../src/data/premiumPublication.js';
import { gseb11AccountancyPremiumMaterials } from '../src/data/gsebAccountancyPremium.js';
import { cbse12AccountancyPremiumMaterials } from '../src/data/cbse12AccountancyPremium.js';
import { cbse12BusinessStudiesPremiumMaterials } from '../src/data/cbse12BusinessStudiesPremium.js';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE = 'https://www.smitsircommerce.in';
const PREMIUM_PATH = '/premium';
const TITLE = 'Premium Commerce Notes, PDFs & Quizzes | Smit Sir Commerce';
const DESCRIPTION = `Preview ${shelf.length} CBSE PremiumBooks and read ${demos.length} full chapters free. Choose one chapter or the full collection with verified PhonePe payment.`;

function esc(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

function replaceMeta(html, key, value, attribute = 'name') {
  const pattern = new RegExp(`<meta\\s+${attribute}=["']${key}["'][^>]*>`, 'i');
  const tag = `<meta ${attribute}="${key}" content="${esc(value)}">`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `${tag}\n</head>`);
}

function premiumBody() {
  // Cashfree still serves the separate legacy packs. PremiumBooks orders use PhonePe.
  return `<main class="page-container section-padding" data-prerendered="core-page"><article>
    <h1>The PremiumBooks Collection</h1>
    <p>“There’s no such thing as a free lunch.” If waiting for a free sandwich means missing your cricket game, the game is your opportunity cost.</p>
    <p>${esc(DESCRIPTION)} ${totalPages} pages across Class 11 Microeconomics and Class 11 &amp; 12 Business Studies.</p>
    <h2>Read a complete chapter</h2>
    <p>New: <a href="/premium?subject=bst11#chapters">CBSE Class 11 Business Studies PremiumBooks</a> — 11 chapter workbooks, 594 pages, two free full chapters. Pay only for the books you want; the remaining nine unlock after payment verification.</p>
    <ul>${demos.map(b=>`<li><a href="${b.demo}">${esc(b.title)} · ${b.pages} pages</a></li>`).join('')}</ul>
    <h2>First-page previews</h2>
    <p>One paid chapter ₹299 or all ${shelf.length} books ₹999 during the New Year offer through 10 January 2027 IST; thereafter ₹854 and ₹3,223 respectively. Payment references are checked by Smit Sir before private PDF access is granted.</p>
    <ul>${shelf.map(b=>`<li><a href="${b.cover}">${esc(subjects[b.subject])} · ${b.n}. ${esc(b.title)}</a></li>`).join('')}</ul>
    <p><a href="/premium/cbse-12-business-studies">Business Studies</a> · <a href="/premium/economics?board=CBSE">Economics</a> · <a href="/my-purchases">My purchases</a> · <a href="/study-material">Free study material</a></p>
  </article></main>`;
}

function premiumSchema() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${BASE}${PREMIUM_PATH}#webpage`,
        url: `${BASE}${PREMIUM_PATH}`,
        name: 'Premium Commerce Notes, PDFs & Quizzes',
        description: DESCRIPTION,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': `${BASE}/#organization` },
        mainEntity: { '@id': `${BASE}${PREMIUM_PATH}#complete-commerce` },
      },
      {
        '@type': 'Product',
        '@id': `${BASE}${PREMIUM_PATH}#complete-commerce`,
        name: 'PremiumBooks collection',
        description: DESCRIPTION + ` ${totalPages} original pages across Class 11 Microeconomics and Class 11 and 12 Business Studies.`,
        brand: { '@type': 'Brand', name: 'Smit Sir Commerce' },
        offers: [{
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: String(PREMIUM_MEGA_PACK.price),
          priceValidUntil: '2027-01-10',
          availability: 'https://schema.org/InStock',
          url: `${BASE}${PREMIUM_PATH}`,
        }, {
          '@type': 'Offer', priceCurrency: 'INR', price: '3223',
          validFrom: '2027-01-11T00:00:00+05:30',
          availability: 'https://schema.org/InStock', url: `${BASE}${PREMIUM_PATH}`,
        }],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: 'Premium', item: `${BASE}${PREMIUM_PATH}` },
        ],
      },
    ],
  }).replaceAll('<', '\\u003c');
}

function patchPremium(html) {
  let next = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(TITLE)}</title>`);
  next = replaceMeta(next, 'description', DESCRIPTION);
  next = replaceMeta(next, 'og:title', TITLE, 'property');
  next = replaceMeta(next, 'og:description', DESCRIPTION, 'property');
  next = replaceMeta(next, 'twitter:title', TITLE);
  next = replaceMeta(next, 'twitter:description', DESCRIPTION);
  const schema = premiumSchema();
  next = next.replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, match =>
    match.includes('/premium#webpage') || match.includes('Smit Sir Commerce Premium')
      ? `<script type="application/ld+json">${schema}</script>`
      : match);
  return next.replace(/<main\b[^>]*data-prerendered=["']core-page["'][^>]*>[\s\S]*?<\/main>/i, premiumBody());
}

const files = await walk(DIST);
let changed = 0;
for (const file of files) {
  const before = await readFile(file, 'utf8');
  const normalized = file.replaceAll('\\', '/');
  const after = normalized.endsWith('/premium.html') || normalized.endsWith('/premium/index.html') ? patchPremium(before) : before;
  if (after !== before) {
    await writeFile(file, after, 'utf8');
    changed += 1;
  }
}

// Give crawlers the same availability information as the React catalogues.
// Reuse a rendered page shell; never advertise source-only page counts as PDFs.
const chapterCatalogues = {
  'gseb-11-accountancy-part1': gseb11AccountancyPremiumMaterials,
  'cbse-12-accountancy': cbse12AccountancyPremiumMaterials,
  'cbse-12-business-studies': cbse12BusinessStudiesPremiumMaterials,
};
const fallbackShell = await readFile(join(DIST, 'premium/cbse-12-accountancy.html'), 'utf8');
for (const [productId, library] of Object.entries(PREPARING_PREMIUM_LIBRARIES)) {
  const title = library.enquiryOnly ? library.title + ' PremiumBooks' : `${library.title} Premium — In Preparation`;
  const description = library.enquiryOnly ? 'Read two full CBSE Class 12 Business Studies Premium PDF demos for free. Browse all 12 English-medium workbooks by Smit Sir.' : `See the planned ${library.title} Premium catalogue and use the available free resources. Protected PDFs are in preparation.`;
  const chapters = chapterCatalogues[productId];
  const body = library.enquiryOnly ? `<main class="page-container section-padding" data-prerendered="premium-preparation"><article>
    <h1>${esc(library.title)} PremiumBooks</h1>
    <p>${chapters.length} chapter PDFs · ${chapters.reduce((sum,c) => sum + c.pages, 0)} pages · English medium</p>
    <h2>Read two full Premium demos for free</h2>
    <p>No sign-in needed. Each PDF opens in a new tab.</p>
    <ul>${chapters.filter(c => c.demoPdf).map(c => `<li><a href="${esc(c.demoPdf)}" target="_blank" rel="noopener noreferrer">Chapter ${c.chapterNumber} · ${esc(c.title)} · ${c.pages} pages</a></li>`).join('')}</ul>
    <p>Preview the first page of every chapter. Visit the PremiumBooks collection for current prices and checkout.</p>
    <p><a href="/premium?subject=bst">Preview the collection</a> · <a href="/cbse/class-12/business-studies-notes">Read the free chapters</a></p>
    <ol>${chapters.map(c => `<li id="${esc(c.resourceKey)}"><strong>${c.chapterNumber}. ${esc(c.title)}</strong> · ${c.pages} pages · ${c.questions} MCQs · ${esc(c.caseTitle)}</li>`).join('')}</ol>
    </article></main>` : `<main class="page-container section-padding" data-prerendered="premium-preparation"><article>
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/premium">Premium</a> / ${esc(library.title)}</nav>
    <p><strong>Premium PDFs · In preparation · ${esc(library.medium)}</strong></p>
    <h1>${esc(library.title)}</h1>
    <p>The protected PDFs in this catalogue are being prepared. They are not available to download today, including with Complete Commerce access. Published page counts and download buttons will appear after the files are checked.</p>
    <h2>Study with the available free resources</h2>
    <ul>${library.freeResources.map(resource => `<li><a href="${esc(resource.href)}">${esc(resource.label)}</a></li>`).join('')}<li><a href="/quizzes">Open chapter practice</a></li></ul>
    <h2>Planned chapter coverage</h2>
    <p>This is a catalogue of work in preparation. It does not represent a downloadable book or a promised release date.</p>
    <ol>${chapters.map(chapter => `<li id="${esc(chapter.resourceKey)}">${chapter.part ? `Part ${esc(chapter.part)} · ` : ''}Chapter ${esc(chapter.chapterNumber)}: ${esc(chapter.title)} — In preparation</li>`).join('')}</ol>
    <p><a href="/premium">See currently published Premium options</a> or <a href="/study-material">browse free study material</a>. You can inspect these catalogues without signing in.</p>
  </article></main>`;
  const schema = JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${BASE}${library.path}#webpage`, url: `${BASE}${library.path}`, name: title, description, inLanguage: 'en-IN', isAccessibleForFree: true, isPartOf: { '@id': `${BASE}/#website` }, publisher: { '@id': `${BASE}/#organization` } }).replaceAll('<', '\\u003c');
  for (const relative of [`${library.path.slice(1)}.html`, `${library.path.slice(1)}/index.html`]) {
    const file = join(DIST, relative);
    let html = await readFile(file, 'utf8').catch(() => fallbackShell);
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(title)} | Smit Sir Commerce</title>`);
    html = html.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, '');
    html = html.replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');
    html = replaceMeta(html, 'description', description);
    html = replaceMeta(html, 'og:title', title, 'property');
    html = replaceMeta(html, 'og:description', description, 'property');
    html = replaceMeta(html, 'og:url', `${BASE}${library.path}`, 'property');
    html = replaceMeta(html, 'twitter:title', title);
    html = replaceMeta(html, 'twitter:description', description);
    html = html.replace('</head>', `<link rel="canonical" href="${BASE}${library.path}"><script type="application/ld+json">${schema}</script></head>`);
    if (!/<main\b[^>]*data-prerendered=/.test(html)) throw new Error(`Missing rendered Premium shell for ${relative}`);
    html = html.replace(/<main\b[^>]*data-prerendered=["'][^"']+["'][^>]*>[\s\S]*?<\/main>/i, body);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html, 'utf8');
    changed += 1;
  }
}

console.log(`Finalized Premium publication status and checkout copy in ${changed} static HTML files.`);


