import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { localSeoPages } from '../src/data/localSeoPages.js';
import { localTuitionService, localTuitionChannels } from '../src/data/localTuitionService.js';

const BASE = 'https://www.smitsircommerce.in';
const SITE = 'Smit Sir Commerce';
const source = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const distRoot = new URL('../dist/', import.meta.url);

function esc(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}

function renderLocalTuitionDetails(showFaqs = true) {
  return `<section data-local-tuition-details="true"><h2>${esc(localTuitionService.heading)}</h2><p>${esc(localTuitionService.intro)}</p>${localTuitionService.modes.map((mode) => `<h3>${esc(mode.title)}</h3><p>${esc(mode.description)}</p>`).join('')}<p><a href="/book-demo?from=local-lesson-options&amp;mode=Offline">Enquire about tuition</a> · <a href="tel:${localTuitionService.phone}">Call ${localTuitionService.phoneLabel}</a></p>${showFaqs ? localTuitionService.faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('') : ''}</section>`;
}

function renderProofLinks(page) {
  if (!page.proofLinks?.length) return '';
  return `<section data-free-proof-links="true"><h2>Try the free resources before deciding</h2><p>You do not need to trust a tuition claim first. Use these free resources to judge the explanation and practice approach for yourself.</p><ul>${page.proofLinks.map(([href, label]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join('')}</ul></section>`;
}

function seoTags({ path, title, description, structuredData, imageAlt }) {
  const fullTitle = `${title} | ${SITE}`;
  const url = `${BASE}${path}`;
  const robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  return `\n<meta name="description" content="${esc(description)}"><meta name="robots" content="${robots}"><meta name="googlebot" content="${robots}"><meta name="bingbot" content="${robots}"><link rel="canonical" href="${esc(url)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${SITE}"><meta property="og:locale" content="en_IN"><meta property="og:title" content="${esc(fullTitle)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${BASE}/og-image.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(imageAlt || title)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(fullTitle)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${BASE}/og-image.jpg"><meta name="twitter:image:alt" content="${esc(imageAlt || title)}"><script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`;
}

function makeHtml({ path, title, description, body, structuredData, imageAlt }) {
  const fullTitle = `${title} | ${SITE}`;
  const tags = seoTags({ path, title, description, structuredData, imageAlt });
  return source
    .replace(/<title>.*?<\/title>/s, `<title>${esc(fullTitle)}</title>`)
    .replace('</head>', `${tags}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

async function writeRoute(path, content) {
  const relative = path.replace(/^\//, '');
  const clean = join(distRoot.pathname, `${relative}.html`);
  const directory = join(distRoot.pathname, relative, 'index.html');
  await mkdir(dirname(clean), { recursive: true });
  await mkdir(dirname(directory), { recursive: true });
  await writeFile(clean, content, 'utf8');
  await writeFile(directory, content, 'utf8');
}

const mainPath = '/commerce-coaching-mehsana';
const mainTitle = localTuitionService.title;
const mainDescription = localTuitionService.description;
const mainFaqs = [
  ['Where is Smit Sir Commerce tuition available?', 'Smit Sir Commerce serves students in Mehsana, Gujarat, with offline Commerce tuition and also provides online learning options for students who cannot attend locally.'],
  ['Which classes and subjects are covered for Commerce tuition in Mehsana?', 'The tuition is focused on Class 11 and Class 12 students. Smit Sir personally teaches Economics, Business Studies, Entrepreneurship and Physical Education. Accountancy calculators and study resources are available free on the website as separate learning support.'],
  ['Can I get help before deciding to join?', 'Yes. Students can request a free paper analysis and demo class first. Students who already attend another tuition do not need to leave it just to experience the teaching approach.'],
  ['Can I take a demo class before joining?', 'Yes. Students and parents can use the website to request a demo class before deciding on a batch.'],
  ['Are free CBSE Commerce notes available?', 'Yes. Smit Sir Commerce publishes free chapter-wise CBSE Commerce notes, calculators and practice resources that can be viewed from the website.'],
];
mainFaqs.push(...localTuitionService.faqs);
const mainStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': `${BASE}${mainPath}#webpage`, url: `${BASE}${mainPath}`, name: 'Commerce Tuition in Mehsana for Class 11 & 12', description: mainDescription, inLanguage: 'en-IN', about: { '@id': `${BASE}${mainPath}#service` }, isPartOf: { '@id': `${BASE}/#website` } },
    { '@type': 'Service', '@id': `${BASE}${mainPath}#service`, name: 'Class 11 & 12 Commerce Tuition in Mehsana', serviceType: 'Class 11 and Class 12 Commerce tuition and coaching', availableChannel: localTuitionChannels(BASE), provider: { '@id': `${BASE}/#organization` }, areaServed: { '@type': 'City', name: 'Mehsana' }, offers: { '@type': 'Offer', url: `${BASE}/book-demo`, description: 'Request a free paper analysis and demo class before joining a Commerce batch.' } },
    { '@type': 'FAQPage', mainEntity: mainFaqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` }, { '@type': 'ListItem', position: 2, name: 'Commerce Tuition in Mehsana', item: `${BASE}${mainPath}` }] },
  ],
};
const mainBody = `<main class="page-container section-padding" data-prerendered="local-seo"><nav aria-label="Breadcrumb"><a href="/">Home</a> / Commerce Tuition in Mehsana</nav><article><p>Mehsana, Gujarat · Class 11 &amp; 12 Commerce</p><h1>Commerce Tuition &amp; Coaching in Mehsana for Class 11 &amp; 12</h1><p>Commerce learning focused on concept clarity, exam-style practice and chapter-wise revision for local Class 11 and 12 students. The website supports CBSE Commerce learning and free GSEB Economics, Business Administration, Accountancy, Statistics, Commercial Correspondence and Secretarial Practice notes, while Smit Sir personally teaches Economics, Business Studies, Entrepreneurship and Physical Education. The website also provides free Accountancy calculators and learning resources, separate from personal tuition.</p><p><a href="/admissions-2027-28">2027–28 offline tuition enquiries</a> · <a href="/book-demo?from=mehsana-hub&amp;mode=Offline">Ask about tuition / free demo</a> · <a href="/cbse-notes">Free CBSE notes</a> · <a href="/study-material?board=GSEB&amp;class=11">Free GSEB notes for Class 11 &amp; 12</a> · <a href="https://wa.me/916353709585">WhatsApp tuition enquiry</a></p><p>Free notes remain available without joining tuition. For personally taught subjects, request a free demo and confirm venue, fees and availability.</p>${renderLocalTuitionDetails(false)}<section><h2>Already studying somewhere but still losing marks?</h2><p>You do not need to leave your current tuition. Bring your latest test paper for a free academic analysis, identify weak topics and experience the teaching approach before making any admission decision.</p></section><section><h2>Explore Commerce tuition options in Mehsana</h2><ul>${localSeoPages.map((page) => `<li><a href="${esc(page.path)}">${esc(page.h1)}</a></li>`).join('')}</ul></section><section><h2>Frequently asked questions</h2>${mainFaqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section></article></main>`;
await writeRoute(mainPath, makeHtml({ path: mainPath, title: mainTitle, description: mainDescription, body: mainBody, structuredData: mainStructuredData, imageAlt: 'Commerce Tuition in Mehsana — Smit Sir Commerce' }));

for (const page of localSeoPages) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${BASE}${page.path}#webpage`, url: `${BASE}${page.path}`, name: page.h1, description: page.description, inLanguage: 'en-IN', isPartOf: { '@id': `${BASE}/#website` }, about: { '@id': `${BASE}${page.path}#service` } },
      { '@type': 'Service', '@id': `${BASE}${page.path}#service`, name: page.serviceName, serviceType: page.serviceType, availableChannel: localTuitionChannels(BASE), provider: { '@id': `${BASE}/#organization` }, areaServed: { '@type': 'City', name: 'Mehsana', containedInPlace: { '@type': 'State', name: 'Gujarat' } }, offers: { '@type': 'Offer', url: `${BASE}/book-demo`, description: 'Request a free paper analysis and demo class before choosing a Commerce batch.' } },
      { '@type': 'FAQPage', mainEntity: page.faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` }, { '@type': 'ListItem', position: 2, name: 'Commerce Tuition in Mehsana', item: `${BASE}${mainPath}` }, { '@type': 'ListItem', position: 3, name: page.h1, item: `${BASE}${page.path}` }] },
    ],
  };
  const related = localSeoPages.filter((item) => item.path !== page.path);
  const body = `<main class="page-container section-padding" data-prerendered="local-keyword-seo"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="${mainPath}">Commerce Tuition in Mehsana</a> / ${esc(page.h1)}</nav><article><p>${esc(page.eyebrow)}</p><h1>${esc(page.h1)}</h1><p>${esc(page.intro)}</p><p><a href="/book-demo">Get a free paper analysis + demo</a> · <a href="/cbse-notes">Free CBSE Commerce notes</a></p>${renderProofLinks(page)}${renderLocalTuitionDetails()}<section><h2>${esc(page.sectionTitle)}</h2><p>${esc(page.sectionText)}</p><ul>${page.focus.map(([title, text]) => `<li><strong>${esc(title)}:</strong> ${esc(text)}</li>`).join('')}</ul></section><section><h2>Questions students and parents ask</h2>${page.faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section><section><h2>Related Commerce tuition in Mehsana</h2><ul>${related.map((item) => `<li><a href="${esc(item.path)}">${esc(item.h1)}</a></li>`).join('')}</ul></section><p><a href="/study-material">Study material</a> · <a href="/mehsana-commerce-student-resources.html">Mehsana student resources</a> · <a href="/test-series">Commerce tests</a> · <a href="/contact">Contact Smit Sir Commerce</a></p></article></main>`;
  await writeRoute(page.path, makeHtml({ path: page.path, title: page.title, description: page.description, body, structuredData, imageAlt: `${page.h1} — Smit Sir Commerce` }));
}

console.log(`Pre-rendered Mehsana local Commerce tuition landing page plus ${localSeoPages.length} local keyword pages.`);

const admissionPath = '/admissions-2027-28';
const admissionTitle = 'Commerce Tuition Admissions 2027–28 in Mehsana | Class 11 & 12';
const admissionDescription = 'Enquire about offline Class 11 and 12 Commerce tuition in Mehsana for 2027–28. Economics and Business Studies with Smit Sir. Request a free demo and discuss batch availability.';
const admissionBody = `<main class="page-container section-padding"><article><nav><a href="/">Home</a> / <a href="/commerce-coaching-mehsana">Mehsana tuition</a></nav><h1>Commerce made simple: 2027–28 tuition enquiries in Mehsana</h1><p>Offline tuition enquiries for Class 11 and 12 Economics and Business Studies with Smit Sir. Moving from Class 10 into Commerce or preparing for Class 12? Start with a free demo and discuss your board, subjects and preferred batch. No payment or commitment to enquire.</p><p><a href="/book-demo?from=admissions-2027-28&amp;mode=Offline">Request a free demo</a> · <a href="https://wa.me/916353709585">WhatsApp Smit Sir</a></p><h2>What students can expect</h2><ul><li>Simple explanations and concept clarity</li><li>Chapter-wise revision and exam-style practice</li><li>Free learning resources and a no-obligation demo request</li></ul><p>Exact venue, fees, dates and batch availability will be confirmed directly before enrolment. Parents may submit an enquiry or call <a href="tel:+916353709585">+91 63537 09585</a>.</p><h2>Try the learning approach first</h2><p><a href="/cbse-commerce-workbooks.html">Free revision workbooks</a> · <a href="/commerce-coaching-mehsana">Local tuition details</a> · <a href="/privacy">Privacy policy</a></p></article></main>`;
await writeRoute(admissionPath, makeHtml({path:admissionPath,title:admissionTitle,description:admissionDescription,body:admissionBody,structuredData:{'@context':'https://schema.org','@type':'WebPage',name:admissionTitle,url:BASE+admissionPath,description:admissionDescription,about:{'@type':'Service',name:'Class 11 and 12 Commerce tuition enquiries 2027–28',areaServed:{'@type':'City',name:'Mehsana'},provider:{'@id':BASE+'/#organization'}}},imageAlt:'Smit Sir Commerce tuition in Mehsana'}));
