import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { gsebFreeEconomicsMaterials as free, gsebPremiumEconomicsMaterials as premium } from '../src/data/gsebMaterials.js';
const output = new URL(process.argv.includes('--public') ? '../public/' : '../dist/', import.meta.url);
const source = new URL('../public/', import.meta.url);
const base = 'https://www.smitsircommerce.in';
const accessPath = '/premium/economics?board=GSEB';
const freeByChapter = new Map(free.map(m => [m.chapterNumber, m]));
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const htmlPath = path => path.endsWith('.html') ? path : path + '.html';
const templates = new Map();
for (const m of premium) templates.set(m.chapterNumber, await readFile(new URL('.' + htmlPath(m.seo_path), source), 'utf8'));
const originalHub = await readFile(new URL('gseb-class-12-economics.html', source), 'utf8');
const style = originalHub.match(/<style>([\s\S]*?)<\/style>/)[1];
const links = `<div class="heroactions"><a class="btn gold" href="/gseb-class-12-economics-practice.html">Free chapter practice</a><a class="btn" href="${accessPath}">Premium revision PDFs</a><a class="btn" href="/study-material?board=GSEB">All GSEB material</a></div>`;
const missing = Array.from({length: 12}, (_, i) => i + 1).filter(n => !freeByChapter.has(n));
const notice = `<div class="notice"><strong>Free notes available:</strong> Chapters ${free.map(m => m.chapterNumber).join(', ')}. ${missing.length ? `Free PDFs for Chapters ${missing.join(', ')} are not yet available. ` : ''} The original revision PDFs for Chapters 2–11 are in the separate Premium library.</div>`;
for (const pdfDirectory of [false,true]) {
  const filePath = pdfDirectory ? '/gseb-class-12-economics-notes-pdf.html' : '/gseb-class-12-economics.html';
  const canonicalPath = pdfDirectory ? '/gseb-class-12-economics-notes-pdf' : '/gseb-class-12-economics';
  const name = pdfDirectory ? 'GSEB Class 12 Economics Free PDF Downloads' : 'GSEB Class 12 Economics Chapter Notes';
  const title = pdfDirectory ? name : 'GSEB Class 12 Economics Notes & Free PDFs';
  const cards = free.map(m => `<article class="card"><div class="num">Chapter ${m.chapterNumber} · Free · ${m.pages} pages</div><h2>${esc(m.chapter)}</h2><p>${esc((templates.get(m.chapterNumber)?.match(/<ul>([\s\S]*?)<\/ul>/)?.[1] || m.keyTopics?.join(' · ') || '').replace(/<[^>]*>/g,' · ').replace(/(?: · )+/g,' · ').replace(/^ · | · $/g,''))}.</p><div class="actions"><a class="btn small gold" href="${pdfDirectory ? m.file_url : m.seo_path}" aria-label="${pdfDirectory ? 'Download free PDF' : 'Open chapter notes'}: ${esc(m.chapter)}" ${pdfDirectory ? 'download' : ''}>${pdfDirectory ? 'Download free PDF' : 'Open chapter notes'}</a><a class="btn small" href="${pdfDirectory ? m.seo_path : m.file_url}" aria-label="${pdfDirectory ? 'Chapter guide' : 'Download free PDF'}: ${esc(m.chapter)}" ${pdfDirectory ? '' : 'download'}>${pdfDirectory ? 'Chapter guide' : 'Download free PDF'}</a>${m.practice_path ? `<a class="btn small" href="${m.practice_path}">Practice Chapter ${m.chapterNumber}</a>` : ""}</div></article>`).join('\n');
  const premiumCards = premium.map(m => `<article class="card"><div class="num">Chapter ${m.chapterNumber} · Premium · ${m.pages} pages</div><h3>${esc(m.chapter)}</h3><p>Original revision edition · Read and download with Premium access.</p><a class="btn small gold" href="${accessPath}&amp;chapter=${m.chapterNumber}">View Premium PDF</a></article>`).join('');
  const premiumCatalog = `<section class="wrap"><h2>Premium revision PDFs — Chapters 2–11</h2><p>Browse every original revision chapter below. Click View Premium PDF to open your notes if you have Premium, or view the payment QR for access.</p><div class="grid">${premiumCards}</div></section>`;
  const body = `<header class="top"><div class="wrap topin"><a class="brand" href="/">Smit Sir Commerce</a><a class="back" href="/study-material?board=GSEB">Study Material</a></div></header><main><section class="hero"><div class="wrap"><span class="eyebrow">GSEB · Standard 12 · Economics · English Medium</span><h1>${name}</h1><p>${pdfDirectory ? 'Download the published free Economics PDFs chapter by chapter. Each file is the new complete concept notes edition, with its page count shown below. No payment or account is required for these free downloads.' : 'Study Gujarat Board Standard 12 Economics with free complete concept notes, a dedicated guide for each available chapter and linked revision practice. Choose your chapter, read the concepts, then check your understanding with questions.'}</p>${notice}${links}</div></section><section class="wrap grid">${cards}</section>${premiumCatalog}<section class="wrap card"><h2>Build your chapter revision routine</h2><p>Read the textbook topic and the chapter notes together. Write down the meaning of each economic term, then organise causes, effects and measures under separate headings. For a difference question, compare the two concepts using the same basis in each row. For an explanation question, start with the definition and support it with the chapter's relevant points.</p><p>After reading, close the PDF and attempt the chapter practice questions from memory. Check your answer for missing keywords and revise the specific section again. The practice collection remains free, including topics with notes still being prepared.</p><h2>Original revision notes in Premium</h2><p>Premium accounts can read and download the earlier revision PDFs for Chapters 2–11 from the existing Economics library. This is a separate edition from the new free complete concept notes. Sign in with the account that has Premium access to open those revision files.</p><a class="btn" href="${accessPath}">Open GSEB Premium library</a></section></main><footer class="footer"><div class="wrap"><a href="${pdfDirectory ? '/gseb-class-12-economics.html' : '/gseb-class-12-economics-practice.html'}">${pdfDirectory ? 'Chapter notes hub' : 'Free chapter practice'}</a> · <a href="/gseb-economics-tuition-mehsana">GSEB Economics tuition in Mehsana</a></div></footer>`;
  const description = pdfDirectory ? 'Download free GSEB Class 12 Economics chapter PDFs in English medium.' : 'Read English-medium GSEB Class 12 Economics chapter notes. Download free PDFs and revise with linked practice questions.';
  const schema = {'@context':'https://schema.org','@type':'CollectionPage',name,url:base+canonicalPath,isAccessibleForFree:true,hasPart:free.map(m=>({'@type':'LearningResource',name:m.title,url:base+m.seo_path,isAccessibleForFree:true}))};
  await writeFile(new URL('.'+filePath,output),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | Smit Sir Commerce</title><meta name="description" content="${description}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${base+canonicalPath}"><script type="application/ld+json">${JSON.stringify(schema)}</script><style>${style}</style></head><body>${body}</body></html>`);
}
for(const m of premium) {
  const current=freeByChapter.get(m.chapterNumber);
  let html=templates.get(m.chapterNumber).replace(/<!-- economics-access-start -->[\s\S]*?<!-- economics-access-end -->/g,'');
  const section=current ? `<section class="card"><h2>Free complete concept notes PDF</h2><p>The new GSEB Class 12 Economics Chapter ${m.chapterNumber} complete concept notes are available free in English Medium. This edition has ${current.pages} pages. Read the concepts and examples at your own pace, then attempt the linked chapter practice questions.</p><div class="btns"><a class="btn gold" href="${current.file_url}" aria-label="Read free PDF: ${esc(m.chapter)}">Read free PDF</a><a class="btn" href="${current.file_url}" aria-label="Download free PDF: ${esc(m.chapter)}" download>Download free PDF · ${current.pages} pages</a></div></section>` : `<section class="card"><h2>New free PDF coming later</h2><p>The new free complete concept notes PDF for Chapter ${m.chapterNumber} has not been uploaded yet. You can still use the topic overview and chapter practice here. The original ${m.pages}-page revision PDF is available to Premium accounts.</p></section>`;
  const premiumSection=`<section class="card"><h2>Premium revision edition</h2><p>The earlier Chapter ${m.chapterNumber} revision notes (${m.pages} pages) are now in the existing Premium Economics library. Sign in with your Premium account to read or download this separate revision edition.</p><a class="btn" href="${accessPath}&amp;chapter=${m.chapterNumber}">View Premium Chapter ${m.chapterNumber} PDF</a></section>`;
  const study=`<section class="card"><h2>Revise with understanding</h2><p>Start by reading the topic definitions, then make a short outline of the chapter under clear headings. Explain each point in your own words. Keep causes, effects and policy measures separate so your answer directly addresses the question asked.</p><p>After studying, try the chapter practice without looking at your notes. Review any incomplete answer, identify the missing concept and return to that section. Use the Economics hub to move to a related chapter when the same idea appears again.</p></section>`;
  html=html.replace('<section class="card"><h2>Study flow',`<!-- economics-access-start -->${section}${premiumSection}${study}<!-- economics-access-end --><section class="card"><h2>Study flow`);
  // Previously unavailable free chapter-guide templates carried noindex. Publish only when the verified free notebook exists.
  if (current?.notebookId) html = html.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="index,follow,max-image-preview:large">');
  if(!current) html=html.replace(/<meta name="robots" content="[^"]*">/,'<meta name="robots" content="noindex,follow">').replace(/Free GSEB/g,'GSEB').replace('Revision page based on the uploaded', 'Chapter overview and free practice for');
  if (m.chapterNumber === 3 && current) {
    const chapterUrl = base + m.seo_path;
    const chapterSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'LearningResource', '@id': chapterUrl + '#notes', url: chapterUrl, name: m.chapter,
          inLanguage: 'en-IN', educationalLevel: 'Class 12', learningResourceType: 'Chapter guide',
          isAccessibleForFree: true, publisher: { '@id': base + '/#organization', '@type': 'EducationalOrganization', name: 'Smit Sir Commerce', url: base + '/' } },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: base + '/' },
          { '@type': 'ListItem', position: 2, name: 'GSEB Class 12 Economics', item: base + '/gseb-class-12-economics' },
          { '@type': 'ListItem', position: 3, name: m.chapter, item: chapterUrl },
        ] },
      ],
    };
    html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(chapterSchema).replaceAll('<', '\\u003c')}</script></head>`);
  }
  const outputPath = htmlPath(m.seo_path);
  const directoryPath = m.seo_path.replace(/\/$/, '') + '/index.html';
  await mkdir(dirname(new URL('.'+outputPath,output).pathname),{recursive:true});
  await mkdir(dirname(new URL('.'+directoryPath,output).pathname),{recursive:true});
  await writeFile(new URL('.'+outputPath,output),html);
  await writeFile(new URL('.'+directoryPath,output),html);
}
console.log(`Finalized GSEB Economics: ${free.length} free PDFs, 10 Premium revision editions; missing free PDFs labelled.`);
