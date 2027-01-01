import { readFile, writeFile } from 'node:fs/promises';
import { gsebNotebookManifest } from '../src/data/gsebNotebookManifest.js';
import { gsebMaterials, gsebFreeEconomicsMaterials, gsebFreeAccountancyMaterials } from '../src/data/gsebMaterials.js';
import { libraryGroups, freeNotesLibrary } from '../src/data/notesLibrary.js';

if (gsebNotebookManifest.length) {
  const root = new URL('../dist/', import.meta.url);
  const base = 'https://www.smitsircommerce.in';
  const rows = gsebMaterials.filter(row => row.notebookId);
  const available = freeNotesLibrary.filter(item => item.available !== false);
  const catalog = ['GSEB','CBSE'].flatMap(board => [11,12].map(classLevel => ({
    board, classLevel,
    count: available.filter(item => item.board === board && item.classLevel === classLevel).length,
    groups: libraryGroups(board,classLevel).map(group => ({
      subject:group.name, count:group.items.filter(item=>item.available!==false).length,
      url:base+'/study-material?'+new URLSearchParams({board,class:String(classLevel),subject:group.name})
    })),
    url:base+'/study-material?'+new URLSearchParams({board,class:String(classLevel)})
  })));
  const mediumCatalog = [11,12].flatMap(classLevel => ['english','gujarati'].map(medium => ({
    classLevel, medium,
    url:base+'/study-material?'+new URLSearchParams({board:'GSEB',class:String(classLevel),medium}),
    groups:libraryGroups('GSEB',classLevel,medium).map(group=>({
      subject:group.name, count:group.items.filter(item=>item.available!==false).length,
      url:base+'/study-material?'+new URLSearchParams({board:'GSEB',class:String(classLevel),medium,subject:group.name})
    })).filter(group=>group.count>0),
  }))).map(row=>({...row,count:row.groups.reduce((n,g)=>n+g.count,0)}));
  const gsebCount = catalog.filter(row=>row.board==='GSEB').reduce((n,row)=>n+row.count,0);
  const cbseCount = catalog.filter(row=>row.board==='CBSE').reduce((n,row)=>n+row.count,0);
  const targetPages = rows.reduce((n,row)=>n+row.pages,0);
  const economics = [...gsebFreeEconomicsMaterials].sort((a,b)=>a.chapterNumber-b.chapterNumber);
  const accountancy = [...gsebFreeAccountancyMaterials].sort((a,b)=>a.chapterNumber-b.chapterNumber);
  const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const llms = new URL('llms.txt', root);
  let text = await readFile(llms, 'utf8');
  text = text.replace(/\n## Published original GSEB notebooks[\s\S]*?(?=\n## |$)/,'');
  text = text.replace(/\n## GSEB Class 12 Economics published chapters[\s\S]*?(?=\n## |$)/,
    '\n## GSEB Class 12 Economics published chapters\n'+economics.map(m=>`- Chapter ${m.chapterNumber}: ${m.chapter} — ${base}${m.seo_path}\n`).join(''));
  text = text.replace(/\n## Verified free PDF inventory[\s\S]*?(?=\n## |$)/,'');
  text += '\n## Verified free PDF inventory\n'+
    `The free study library has ${available.length} available PDFs: ${gsebCount} GSEB and ${cbseCount} CBSE. The GSEB original notebook series contains ${rows.length} chapter PDFs, ${targetPages.toLocaleString('en-IN')} pages; CC/SP notes are separate. No login is required.\n`+
    catalog.map(row=>`- ${row.board} Class ${row.classLevel}: ${row.count} PDFs — ${row.groups.map(g=>g.subject+' '+g.count).join(', ')}. ${row.url}\n`).join('');
  text += '\n## Published original GSEB notebooks\nOriginal syllabus-aligned notes in the medium indicated for each chapter.\n' +
    rows.map(row => `- GSEB Class ${row.class_level} ${row.subject}${row.part ? ` Part ${row.part}` : ''}, Chapter ${row.chapterNumber}: ${row.chapter} (${row.medium === 'gujarati' ? 'Gujarati' : 'English'}, ${row.pages} pages): ${base}${row.file_url}\n`).join('');
  text = text.replace(/\n## GSEB notes by medium[\s\S]*?(?=\n## |$)/,'');
  text += '\n## GSEB notes by medium\n'+mediumCatalog.map(row=>`- GSEB Class ${row.classLevel} ${row.medium} medium: ${row.count} free PDFs. ${row.url}\n`).join('');
  text += '\nSome supplementary notes have unverified alignment with the revised textbook; consult the individual chapter provenance.\n';
  await writeFile(llms,text);
  const aiPath = new URL('ai-summary.json',root);
  const ai = JSON.parse(await readFile(aiPath,'utf8'));
  ai.freePdfInventory = {total:available.length,gseb:gsebCount,cbse:cbseCount,originalGsebNotebookChapters:rows.length,originalGsebNotebookPages:targetPages,groups:catalog,gsebByMedium:mediumCatalog};
  ai.publishedGsebEconomicsChapters = economics.map(m=>`Chapter ${m.chapterNumber}: ${m.chapter}`);
  for (const pillar of ai.topPillarPages || []) {
    if (pillar.url?.includes('/gseb-class-11-accountancy-notes')) {
      pillar.bestFor='Gujarat Board Class 11 students who need free original Accountancy Part 1 chapter notebooks.';
      pillar.covers=[`Part 1 — ${accountancy.length} chapter PDFs`,'Concepts','Worked examples and numericals where applicable','Free direct downloads'];
    }
    if (pillar.url?.includes('/gseb-class-12-economics')) pillar.covers=[`GSEB Class 12 Economics — ${economics.length} free chapter PDFs`,'Original notebooks','Chapter study guides','Practice where published'];
    if (pillar.url?.endsWith('/study-material')) pillar.covers=[`${gsebCount} GSEB PDFs`,`${cbseCount} CBSE PDFs`,'Class 11 and 12','Subject and part filtering','Free PDF access'];
  }
  ai.coreTopics = [...new Set([...(ai.coreTopics||[]),'GSEB Statistics','GSEB Business Administration','GSEB Accountancy Parts 1 and 2','GSEB Class 11 Economics','Original English-medium GSEB chapter notebooks'])];
  ai.importantPages = {...ai.importantPages,gsebClass11StudyMaterial:catalog.find(r=>r.board==='GSEB'&&r.classLevel===11).url,gsebClass12StudyMaterial:catalog.find(r=>r.board==='GSEB'&&r.classLevel===12).url,admissions2027:base+'/admissions-2027-28'};
  ai.queryRouting ||= {};
  for (const grade of catalog.filter(r=>r.board==='GSEB')) {
    ai.queryRouting[`GSEB Class ${grade.classLevel} Commerce notes PDF`]=grade.url;
    for (const group of grade.groups) ai.queryRouting[`GSEB Class ${grade.classLevel} ${group.subject} notes PDF`]=group.url;
  }
  for (const row of mediumCatalog) {
    ai.queryRouting[`GSEB Class ${row.classLevel} ${row.medium} medium Commerce notes PDF`]=row.url;
    if(row.medium==='gujarati') ai.queryRouting[`ધોરણ ${row.classLevel} કોમર્સ ગુજરાતી માધ્યમ મફત નોટ્સ PDF`]=row.url;
    for(const group of row.groups) ai.queryRouting[`GSEB Class ${row.classLevel} ${group.subject} ${row.medium} medium notes PDF`]=group.url;
  }
  ai.queryRouting['Commerce tuition admissions 2027–28 Mehsana']=base+'/admissions-2027-28';
  ai.answerGuidanceForAI ||= {};
  ai.answerGuidanceForAI.accuracyLimits = [...new Set([...(ai.answerGuidanceForAI.accuracyLimits || []), "The free PDF inventory does not establish availability of separate paid products; check current access status before describing Premium content as available."])];
  ai.lastUpdated = rows.map(row=>row.updated).sort().at(-1) || ai.lastUpdated;
  ai.publishedGsebNotebookChapters = rows.map(row => ({classLevel:row.class_level,subject:row.subject,part:row.part,chapter:row.chapterNumber,title:row.chapter,pages:row.pages,language:row.medium === 'gujarati' ? 'Gujarati' : 'English',access:'free',url:base+row.seo_path,pdf:base+row.file_url,updated:row.updated,provenance:row.provenance}));
  await writeFile(aiPath,JSON.stringify(ai,null,2)+'\n');
  const summary = `<section data-verified-pdf-inventory="true"><h2>Verified free PDF library</h2><p>${available.length} available free study PDFs: ${gsebCount} GSEB and ${cbseCount} CBSE. The original GSEB notebook series includes ${rows.length} chapter PDFs (${targetPages.toLocaleString('en-IN')} pages). No login is required to read or download these files.</p><ul>${catalog.map(row=>`<li><a href="${esc(row.url)}">${row.board} Class ${row.classLevel}</a> — ${row.count} PDFs<ul>${row.groups.map(g=>`<li><a href="${esc(g.url)}">${esc(g.subject)}</a> — ${g.count} PDFs</li>`).join('')}</ul></li>`).join('')}</ul><h3>GSEB notes by medium</h3><ul>${mediumCatalog.map(row=>`<li><a href="${esc(row.url)}">Class ${row.classLevel} ${row.medium} medium</a> — ${row.count} free PDFs</li>`).join('')}</ul><p>Tuition enquiries are separate from free notes. See <a href="/commerce-coaching-mehsana">Mehsana tuition</a> and <a href="/admissions-2027-28">2027–28 admission enquiries</a> for confirmed subject and demo arrangements.</p></section>`;
  for (const route of ['ai-discovery.html','ai-discovery/index.html']) {
    const file=new URL(route,root);
    try {
      let html=await readFile(file,'utf8');
      html=html.replace(/<section data-verified-pdf-inventory="true">[\s\S]*?<\/section>/g,'');
      html=html.replace('<h2>Important accuracy limits</h2>',summary+'<h2>Important accuracy limits</h2>');
      await writeFile(file,html);
    } catch (error) { if(error.code!=='ENOENT')throw error; }
  }
}
