import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { libraryGroups, freeNotesLibrary, selectLibrarySubject } from '../../src/data/notesLibrary.js';
import { gsebNotebookManifest } from '../../src/data/gsebNotebookManifest.js';
import { calculatorStudyLinks } from '../../src/data/toolLearningLinks.js';
import { commerceTools } from '../../src/data/allCommerceTools.js';
import { validateCalculatorInputs } from '../../src/lib/calculatorInputs.js';
import { seoMaterials } from '../../src/data/seoMaterials.js';
import { searchPractice } from '../../src/data/searchPractice.js';
import { prioritySearchSnippets } from '../../src/data/prioritySearchSnippets.js';
const dist = new URL('../../dist/', import.meta.url);
const pub = new URL('../../public/', import.meta.url);
const load = name => readFile(new URL(name,dist),'utf8');
const visibleLength = value => value.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#039;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>').length;
const gseb12 = libraryGroups('GSEB',12), available=freeNotesLibrary.filter(item=>item.available!==false);
const allStats=selectLibrarySubject(gseb12,'Statistics');
assert.deepEqual(allStats.groups.map(group=>group.name),['Statistics — Part 1','Statistics — Part 2']);
// The unfiltered library includes both media; verify each medium independently.
assert.equal(selectLibrarySubject(gseb12,'Accountancy — Part 2').groups[0].items.length,12);
const gseb12English = libraryGroups('GSEB',12,'english');
const gseb12Gujarati = libraryGroups('GSEB',12,'gujarati');
for (const [subject, count] of [['Accountancy — Part 1',7],['Accountancy — Part 2',6],['Statistics — Part 1',4],['Statistics — Part 2',5],['Economics',12],['Business Administration',12]]) {
  for (const groups of [gseb12English,gseb12Gujarati]) {
    const selected = selectLibrarySubject(groups,subject).groups.find(group => group.name === subject);
    assert(selected, `Missing ${subject} medium group`);
    assert.deepEqual(selected.items.map(item => item.chapterNumber).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),subject);
  }
}
assert.equal(selectLibrarySubject(libraryGroups('GSEB',11,'english'),'Economics').groups[0].items.length,12);
const gseb11Gujarati = libraryGroups('GSEB',11,'gujarati');
for (const [subject, count] of [['Economics',12],['Business Administration',11],['Accountancy — Part 1',11],['Accountancy — Part 2',11],['Statistics',9]]) {
  const { groups } = selectLibrarySubject(gseb11Gujarati, subject);
  const chosen = groups.find(group => group.name === subject);
  assert(chosen, 'Missing Gujarati Class 11 group: '+subject);
  assert.deepEqual(chosen.items.map(item => item.chapterNumber).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),subject);
}
const naturalFarming = gsebNotebookManifest.find(row => row.notebookId === 'eco11-12-gu');
assert(naturalFarming?.supplementary && naturalFarming.title.includes('પૂરક'), 'Natural farming must be labelled supplementary until the revised textbook is verified');
assert.equal(selectLibrarySubject(gseb12,'invalid').subject,'');
assert.equal(selectLibrarySubject(gseb12,'invalid').groups.length,gseb12.length);
for(const value of ['Statistics','Statistics — Part 2','Accountancy — Part 1']) {
  const url = new URL('/study-material?'+new URLSearchParams({board:'GSEB',class:'12',subject:value}),'https://www.smitsircommerce.in');
  assert.equal(selectLibrarySubject(gseb12,url.searchParams.get('subject')).subject,value);
}
for(const tool of commerceTools.filter(tool=>calculatorStudyLinks(tool.slug).length)) {
  const values=Object.fromEntries(tool.fields.map(field=>[field.key,field.placeholder]));
  assert.equal(validateCalculatorInputs(tool.fields,values),null,tool.slug);
  assert(!tool.calculate(values).error,tool.slug);
  for(const link of calculatorStudyLinks(tool.slug)) {
    const url=new URL(link.href,'https://www.smitsircommerce.in');
    if(url.pathname==='/study-material') {
      const selected=selectLibrarySubject(libraryGroups(url.searchParams.get('board'),Number(url.searchParams.get('class'))),url.searchParams.get('subject'));
      assert.equal(selected.subject,url.searchParams.get('subject'));
      assert(selected.groups.length);
    }
  }
}

const ai=JSON.parse(await load('ai-summary.json'));
assert.equal(ai.freePdfInventory.total,available.length);
assert.equal(ai.freePdfInventory.originalGsebNotebookChapters,gsebNotebookManifest.length);
assert.equal(ai.publishedGsebEconomicsChapters.length,12);
assert.equal(ai.publishedGsebNotebookChapters.length,gsebNotebookManifest.length);
const llms=await load('llms.txt'),html=await load('ai-discovery.html');
assert(llms.includes('The free study library has '+available.length+' available PDFs'));
assert(html.includes('data-verified-pdf-inventory="true"'));
assert(!/Chapter 8 is coming later|Covers all 10 Part 1 chapters in a protected 720-page/i.test(llms));
assert(!/Chapters 1–7, 9 and 10|Chapter 8 clearly marked as coming soon/i.test(html));
for(const file of ['gseb-class-12-economics-chapter-wise-pdf-notes.html','free-class-12-commerce-study-pack.html']) assert(!/eight free complete|new free PDF coming later|Free complete notes cover Chapters 2, 3, 4, 5, 6, 9, 10 and 11/i.test(await load(file)),file);
const direct=await load('free-pdf-library.html');
assert(visibleLength(direct.match(/<title>(.*?)<\/title>/)?.[1]||'')<=64);
assert(visibleLength(direct.match(/<meta name="description" content="([^"]*)"/)?.[1]||'')<=160);
const local=await load('commerce-coaching-mehsana.html');
for(const question of ['Are Commerce classes available near me in Mehsana?','How much does Commerce tuition cost?']) assert.equal(local.split('<h3>'+question+'</h3>').length-1,1,question);
assert(local.includes('WhatsApp tuition enquiry'));
assert(visibleLength(local.match(/<title>(.*?)<\/title>/)?.[1]||'')<=64);
assert(visibleLength(local.match(/<meta name="description" content="([^"]*)"/)?.[1]||'')<=160);
assert(local.includes('/study-material?board=GSEB'));
for(const slug of ['proprietary-ratio-calculator','nfia-calculator','net-indirect-tax-calculator','cost-curves-calculator','factor-cost-from-market-price-calculator']) {
  const content=await load('tools/'+slug+'.html');
  for(const link of calculatorStudyLinks(slug)) assert(content.includes(link.href.replaceAll('&','&amp;'))||content.includes(link.href),`Missing guide ${slug}: ${link.href}`);
}
for (const item of available) {
  if (!item.pdf.startsWith('/')) continue;
  const src=await readFile(new URL('.'+item.pdf,pub)),output=await readFile(new URL('.'+item.pdf,dist));
  assert.equal(createHash('sha256').update(src).digest('hex'),createHash('sha256').update(output).digest('hex'),`PDF bytes changed during build: ${item.pdf}`);
}
console.log(`SEO/AEO contracts PASS — subject/part deep links, verified catalogue, truthful AI summary, concise snippets, visible local FAQ/enquiry, calculator guide paths, ${available.length} unchanged public/build PDF bytes.`);

const newLessons = ["economics-and-economy","central-problems-of-economy","consumers-equilibrium-utility-analysis","indifference-curve-analysis","price-elasticity-of-demand","producers-equilibrium","forms-of-market"];
const sprintChapters = [
  ...newLessons,
  'theory-of-demand', 'production-function-and-returns-to-a-factor',
  'concept-of-revenue', 'market-equilibrium',
];
for (const slug of sprintChapters) {
  const path = '/cbse/class-11/microeconomics/' + slug + '-notes';
  const material = seoMaterials.find(item => item.seo_path === path);
  assert(material?.questions?.length === 5 && material.mcqs?.length === 5, slug);
  assert(material.sources?.[0]?.url.startsWith('https://cbseacademic.nic.in/'), slug);
  for (const mcq of material.mcqs) {
    assert.equal(mcq.options.length, 4, slug);
    assert(Number.isInteger(mcq.answer) && mcq.answer >= 0 && mcq.answer < 4, slug);
    assert(mcq.explanation.length > 15, slug);
  }
  for (const suffix of ['.html', '/index.html']) {
    const html = await load(path.slice(1) + suffix);
    assert(html.includes('Original practice questions and worked answers'), path+suffix);
    assert(html.includes('Practice questions with worked answers'), path+suffix);
    if (newLessons.includes(slug)) {
      assert(!html.includes('What should students explain about'), path);
      assert(!html.includes('Which of the following is directly covered in Chapter'), path);
      assert(html.includes(material.file_url), path);
      assert.equal(new Set(material.questions.map(q => q.question)).size, 5);
      for (const item of material.mcqs) assert.equal(new Set(item.options).size, 4);
    }
    assert(html.includes('CBSE Economics syllabus 2026–27'), path+suffix);
  }
}
for (const slug of ['concepts-of-cost', 'supply', 'production-function-and-returns-to-a-factor', 'theory-of-demand', 'concept-of-revenue', 'market-equilibrium']) {
  const path = 'cbse/class-11/microeconomics/' + slug + '-notes';
  for (const suffix of ['.html', '/index.html']) {
    const html = await load(path + suffix);
    assert(visibleLength(html.match(/<title>(.*?)<\/title>/)?.[1] || '') <= 64, path+suffix);
    assert(visibleLength(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '') <= 160, path+suffix);
    assert(html.includes('https://www.smitsircommerce.in/' + path), path+suffix);
  }
}
for (const slug of ['apc-aps-calculator', 'net-indirect-tax-calculator']) {
  const html = await load('tools/' + slug + '.html');
  assert.equal((html.match(/id="practice-check-/g) || []).length, 5, slug);
  assert(html.includes('Added 28 December 2026'), slug);
  assert(html.includes('CBSE Economics syllabus 2026–27'), slug);
}
console.log('December search sprint contracts PASS — original practice, source links and focused search metadata.');

// The 29 December CTR sprint keeps learning material consistent in both public HTML variants.
for (const slug of ['cost-curves-calculator', 'factor-cost-from-market-price-calculator', 'mpc-mps-calculator']) {
  const path = '/tools/' + slug;
  const pack = searchPractice[path];
  assert.equal(pack?.questions.length, 5, slug);
  assert.equal(pack.updated, '29 December 2026', slug);
  for (const q of pack.questions) {
    assert.equal(q.options.length, 4, slug);
    assert(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4 && q.explanation.length > 20, slug);
  }
  for (const suffix of ['.html', '/index.html']) {
    const html = await load(path.slice(1) + suffix);
    assert.equal((html.match(/id="practice-check-/g) || []).length, 5, path + suffix);
    assert(html.includes('Added 29 December 2026') && html.includes('CBSE Economics syllabus 2026–27'), path + suffix);
    assert(html.includes(pack.next[0]), path + suffix);
    assert(visibleLength(html.match(/<title>(.*?)<\/title>/)?.[1] || '') <= 64, path + suffix);
    assert(visibleLength(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '') <= 160, path + suffix);
    if (prioritySearchSnippets[path]) assert(html.includes(prioritySearchSnippets[path].title.replaceAll('&', '&amp;')), path + suffix);
    assert(html.includes('https://www.smitsircommerce.in' + path), path + suffix);
  }
}
console.log('Calculator CTR sprint contracts PASS — 15 original questions, both HTML variants, concise snippets and canonical URLs.');

// Prevent the branded search and browser icon from reverting to a 404 or an HTML fallback.
const brandedHome = await load('index.html');
assert.match(brandedHome, /<link\b[^>]*rel="icon"[^>]*href="\/favicon-96\.png"/);
assert.match(brandedHome, /<link\b[^>]*rel="icon"[^>]*href="\/favicon\.ico"/);
assert.match(brandedHome, /data-brand-mark="home-prerender"[^>]*>\s*<img[^>]*src="\/favicon-96\.png"/);
assert.match(brandedHome, /class="startup-brand"[^>]*>\s*<img[^>]*src="\/favicon-96\.png"/);
const brandedPng = await readFile(new URL('favicon-96.png', dist));
assert.equal(brandedPng.subarray(0,8).toString('hex'), '89504e470d0a1a0a');
assert.equal(brandedPng.readUInt32BE(16), 96);
assert.equal(brandedPng.readUInt32BE(20), 96);
const brandedIco = await readFile(new URL('favicon.ico', dist));
assert.equal(brandedIco.readUInt16LE(0), 0);
assert.equal(brandedIco.readUInt16LE(2), 1);
const iconCount = brandedIco.readUInt16LE(4);
const sizes = Array.from({length:iconCount}, (_,i)=> [brandedIco[6+i*16], brandedIco[7+i*16]]);
for (const size of [16,32,48,96]) assert(sizes.some(([w,h])=>w===size && h===size), 'Missing favicon ICO size '+size);
console.log('Brand favicon contracts PASS — square PNG, multi-size ICO, crawlable and startup logos.');

const revised12 = seoMaterials.filter(m=>['class-12-business-studies','class-12-macroeconomics','class-12-indian-economic-development'].includes(m.hubId));
assert.equal(revised12.length, 26);
for (const m of revised12) {
  assert.equal(m.questions.length,5,m.seo_path);
  assert.equal(m.mcqs.length,5,m.seo_path);
  assert.equal(new Set([...m.questions,...m.mcqs].map(x=>x.question)).size,10,m.seo_path);
  for(const q of m.mcqs) assert(q.options.length===4 && q.options[q.answer] && q.explanation,m.seo_path);
  const html = await load(m.seo_path.slice(1)+'.html');
  assert(html.includes(m.file_url) && !html.includes('What should students explain about'),m.seo_path);
  const plain = html.replace(/&amp;/g,'&').replace(/&#039;|&#39;|&apos;/g,"'").replace(/&quot;/g,'"');
  assert(plain.includes(m.mcqs[4].question), 'Fifth MCQ missing from '+m.seo_path);
}
console.log('[Class12] 26 chapters checked with 130 worked questions and 130 MCQs.');

import { entrySignal, januaryWindow } from '../../src/lib/entrySignal.js';
assert.equal(entrySignal('https://www.google.co.in/','', 'https://www.smitsircommerce.in'),'google_referral');
assert.equal(entrySignal('https://google.com.example.org/',''),'other_referral');
assert.equal(entrySignal('https://www.google.com/','?gclid=test'),'ad_tag');
assert.equal(entrySignal('','?utm_source=whatsapp'),'tagged');
assert.equal(entrySignal('https://www.smitsircommerce.in/gseb-commerce-practice','', 'https://www.smitsircommerce.in'),'worksheet');
assert.equal(entrySignal('',''),'direct_or_unknown');
assert.equal(januaryWindow(Date.parse('2026-12-31T18:30:00Z')),true);
assert.equal(januaryWindow(Date.parse('2027-01-31T18:30:00Z')),false);
