import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { gsebNotebookManifest } from '../../src/data/gsebNotebookManifest.js';
import { overlayGsebNotebooks } from '../../src/data/gsebNotebookOverlay.js';
import { gsebMaterials } from '../../src/data/gsebMaterials.js';
import { freeNotesLibrary } from '../../src/data/notesLibrary.js';
import { studyAccessItems } from '../../src/data/studyAccess.js';
const publicRoot = new URL('../../public/', import.meta.url);
const distRoot = new URL('../../dist/', import.meta.url);
// In-memory fixture: replace same URL/id, preserve untouched object, and distinguish same-number parts.
const fixture = {notebookId:'fixture-a',classLevel:12,subject:'Accountancy',part:1,chapterNumber:1,title:'Example',fileUrl:'/materials/gseb/class-12/accountancy/part-1/chapter-01-example.pdf',pages:20,sha256:'a'.repeat(64),updated:'2026-01-01',keyTopics:['Example'],description:'Example'};
const legacy = {id:'legacy-keep',file_url:fixture.fileUrl,seo_path:'/legacy-example-route'};
const untouched = {id:'untouched',file_url:'/unrelated.pdf'};
const fixtureB = {...fixture,notebookId:'fixture-b',part:2,fileUrl:'/materials/gseb/class-12/accountancy/part-2/chapter-01-example.pdf'};
const test = overlayGsebNotebooks([legacy,untouched],()=>true,[],[fixture,fixtureB]);
assert.equal(test.length,3);
assert.equal(test[0].id,'legacy-keep');
assert.equal(test[0].seo_path,'/legacy-example-route');
assert.equal(test[1],untouched);
assert.match(test[2].seo_path,/part-2/);
assert.notEqual(test[0].section,test[2].section);
const unique = new Set();
for (const row of gsebNotebookManifest) {
  const key = [row.classLevel,row.subject,row.part,row.chapterNumber,row.medium ?? 'english'].join('|');
  assert(!unique.has(key), `Duplicate notebook chapter: ${key}`);
  unique.add(key);
  assert([11,12].includes(row.classLevel));
  assert(['Business Administration','Economics','Statistics','Accountancy'].includes(row.subject));
  assert(/^\/materials\/gseb\/class-(11|12)\/(business-administration|economics|statistics|accountancy)\/[a-z0-9/-]+\.pdf$/.test(row.fileUrl));
  assert(!row.fileUrl.includes('/premium/'));
  assert(Number.isInteger(row.pages) && row.pages > 0 && /^[a-f0-9]{64}$/.test(row.sha256));
  const bytes = await readFile(new URL('.'+row.fileUrl,publicRoot));
  assert.equal(bytes.subarray(0,5).toString(),'%PDF-');
  assert.equal(createHash('sha256').update(bytes).digest('hex'),row.sha256);
  const published = gsebMaterials.filter(m=>m.notebookId===row.notebookId && m.file_url===row.fileUrl);
  assert.equal(published.length,1);
  const m=published[0];
  assert.equal(m.pages,row.pages);
  assert.equal(gsebMaterials.filter(item=>item.file_url===row.fileUrl).length,1);
  assert.equal(freeNotesLibrary.filter(item=>item.pdf===row.fileUrl && item.medium===(row.medium ?? 'english')).length,1);
  assert.equal(studyAccessItems.filter(item=>item.pdf===row.fileUrl && item.access==='free').length,1);
  const output = await readFile(new URL('.'+row.fileUrl,distRoot));
  assert.equal(createHash('sha256').update(output).digest('hex'),row.sha256);
  const pdfSite = await readFile(new URL('pdf-sitemap.xml',distRoot),'utf8');
  assert(pdfSite.includes(row.fileUrl),`PDF sitemap missing ${row.fileUrl}`);
  const page = await readFile(new URL('.'+m.seo_path+'.html',distRoot),'utf8');
  assert(page.includes(row.fileUrl),`Chapter page missing current download ${m.seo_path}`);
}
console.log(`GSEB notebook contracts: ${unique.size} published chapters checked (manifest, bytes, discovery, generated pages).`);

const study = await readFile(new URL('study-material.html',distRoot),'utf8');
let guCount=0, switchCount=0, guideCount=0;
for (const item of freeNotesLibrary.filter(i=>i.available)) {
  if(item.path === item.pdf || !item.path.startsWith('/')) continue;
  if(!study.includes('href="'+item.path+'"')) throw Error('Missing library chapter link: '+item.path);
  guideCount++;
  if (item.board !== 'GSEB' || item.medium !== 'gujarati') continue;
  const html = await readFile(new URL('.'+item.path+'.html',distRoot),'utf8');
  assert(html.includes('data-gu-practice') && html.includes('lang="gu-IN"'), 'Gujarati prompt missing '+item.path);
  guCount++;
  const en = freeNotesLibrary.find(i=>i.board==='GSEB' && i.classLevel===item.classLevel && i.medium==='english' && i.group===item.group && i.chapterNumber===item.chapterNumber && i.available);
  if (en && en.path !== en.pdf) {
    assert(html.includes('href="'+en.path+'"'),'Check matching English edition: '+item.path);
    switchCount++;
  }
}
console.log('[lesson-audit] '+guideCount+' links, '+guCount+' Gujarati lessons, '+switchCount+' paired English links.');

const worksheet=await readFile(new URL('gseb-commerce-practice.html',distRoot),'utf8');
assert(study.includes('href="/gseb-commerce-practice"'));
let enTotal=0;
for (const m of gsebMaterials.filter(m=>m.notebookId && m.is_free && m.available!==false)){
  const html=await readFile(new URL('.'+m.seo_path+'.html',distRoot),'utf8');
  assert(worksheet.includes('href="'+m.seo_path+'"'),m.seo_path);
  if(m.medium==='english'){
    assert(html.includes('data-en-practice') && html.includes('data-medium-link'),m.seo_path);
    enTotal++;
  }
}
assert.equal(enTotal,guCount);
console.log('[bilingual] Checked '+enTotal+' English lessons and reciprocal navigation.');
