import { readFile, writeFile } from 'node:fs/promises';
import { gsebNotebookManifest } from '../src/data/gsebNotebookManifest.js';
import { gsebMaterials } from '../src/data/gsebMaterials.js';

if (gsebNotebookManifest.length) {
  const root = new URL('../dist/', import.meta.url);
  const base = 'https://www.smitsircommerce.in';
  const rows = gsebMaterials.filter(row => row.notebookId);
  const llms = new URL('llms.txt', root);
  let text = await readFile(llms, 'utf8');
  text = text.replace(/\n## Published original GSEB notebooks[\s\S]*?(?=\n## |$)/,'');
  text += '\n## Published original GSEB notebooks\nEnglish medium, original syllabus-aligned notes; only checked chapters are listed.\n' +
    rows.map(row => `- GSEB Class ${row.class_level} ${row.subject}${row.part ? ` Part ${row.part}` : ''}, Chapter ${row.chapterNumber}: ${row.chapter} (${row.pages} pages): ${base}${row.file_url}\n`).join('');
  await writeFile(llms,text);
  const aiPath = new URL('ai-summary.json',root);
  const ai = JSON.parse(await readFile(aiPath,'utf8'));
  ai.publishedGsebNotebookChapters = rows.map(row => ({classLevel:row.class_level,subject:row.subject,part:row.part,chapter:row.chapterNumber,title:row.chapter,pages:row.pages,language:'English',access:'free',url:base+row.seo_path,pdf:base+row.file_url,updated:row.updated,provenance:row.provenance}));
  await writeFile(aiPath,JSON.stringify(ai,null,2)+'\n');
}
