import { readdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve, relative } from 'node:path';
import { freeNotesLibrary, libraryPdfUrl } from '../src/data/notesLibrary.js';
import { freePracticePapers } from '../src/data/freePracticePapers.js';
import { isRetiredNotebookPdf } from '../src/data/retiredNotebookPdfs.js';

const verifyDist = process.argv.includes('--verify-dist');
const root = resolve(verifyDist ? 'dist' : 'public');
const redirects = JSON.parse(await readFile('vercel.json', 'utf8')).redirects || [];
const frozen = JSON.parse(await readFile(resolve(root, 'net-gset-pdfs/frozen/manifest.json'), 'utf8'));
const candidates = [
  ...freeNotesLibrary.filter(item => libraryPdfUrl(item)).map(item => ({ ...item, collection: 'school' })),
  ...freePracticePapers.map(item => ({ ...item, collection: 'mock' })),
  ...Object.entries(frozen.files).map(([key, pdf]) => ({ id: 'net:' + key, pdf, collection: 'net' })),
];
const excluded = [];
const verified = [];
const seen = new Set();
const chapterKeys = new Set();
const subjects = new Set();
const boards = new Set();
const classes = new Set();
let school = 0, mocks = 0, net = 0;
for (const item of candidates) {
  const path = String(item.pdf || '').split(/[?#]/)[0];
  const skip = reason => excluded.push({ id: item.id, path, reason });
  if (!/^\/(?!\/).+\.pdf$/i.test(path) || /(?:^|\/)(?:premium|private|archive)(?:\/|$)/i.test(path) || isRetiredNotebookPdf(path)) { skip('not a verified local free PDF'); continue; }
  if (redirects.some(rule => rule.source === path)) { skip('redirected file'); continue; }
  const filename = resolve(root, '.' + path);
  if (relative(root, filename).startsWith('..')) { skip('invalid path'); continue; }
  try {
    const bytes = await readFile(filename);
    if (bytes.subarray(0, 5).toString() !== '%PDF-' || !bytes.subarray(-2048).includes(Buffer.from('%%EOF'))) { skip('invalid PDF signature or missing EOF'); continue; }
    const hash = createHash('sha256').update(bytes).digest('hex');
    if (seen.has(hash)) { skip('duplicate file bytes'); continue; }
    seen.add(hash);
    verified.push({ id: item.id, path, sha256: hash, collection: item.collection });
    if (item.collection === 'net') net++;
    else if (item.collection === 'mock') mocks++;
    else {
      school++;
      boards.add(item.board); classes.add(item.classLevel);
      subjects.add(item.subject === 'CCSP' ? 'SPCC' : item.subject);
      if (item.chapterNumber) chapterKeys.add([item.board, item.classLevel, item.group, item.chapterNumber].join('|'));
    }
  } catch { skip('file missing or unreadable'); }
}
const stats = { total: verified.length, school, mocks, net, chapters: chapterKeys.size, subjects: subjects.size, boards: [...boards].sort(), classes: [...classes].sort() };

// Audit the actual public learning directories independently of the catalogues.
// This catches a new linked PDF being omitted from the homepage count, while
// preserving one count for identical NET/GSET aliases and excluding outreach art.
async function uncountedLearningPdfs(directory) {
  let entries;
  try { entries = await readdir(directory, { withFileTypes: true }); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
  const missing = [];
  for (const entry of entries) {
    const filename = resolve(directory, entry.name);
    const path = '/' + relative(root, filename).replaceAll('\\', '/');
    if (/(?:^|\/)(?:premium|private|archive)(?:\/|$)/i.test(path)) continue;
    if (entry.isDirectory()) missing.push(...await uncountedLearningPdfs(filename));
    else if (entry.isFile() && /\.pdf$/i.test(entry.name)) {
      if (isRetiredNotebookPdf(path) || redirects.some(rule => rule.source === path)) continue;
      const bytes = await readFile(filename);
      if (!seen.has(createHash('sha256').update(bytes).digest('hex'))) missing.push(path);
    }
  }
  return missing;
}
const uncounted = (await Promise.all(['materials', 'downloads', 'net-gset-pdfs'].map(directory => uncountedLearningPdfs(resolve(root, directory))))).flat();
if (uncounted.length) throw Error('Public learning PDFs are missing from the verified catalogue. Review their integrity and register valid free resources before publishing: ' + uncounted.join(', '));

const report = { stats, verified, excluded };
if (verifyDist) {
  const expected = JSON.parse(await readFile('public/free-pdf-inventory.json', 'utf8'));
  if (JSON.stringify(report) !== JSON.stringify(expected)) throw Error('Published PDF inventory differs from the verified build input.');
} else {
  await writeFile('src/data/verifiedFreePdfStats.js', '// Generated from verified PDF bytes. Do not hand edit.\nexport const verifiedFreePdfStats = ' + JSON.stringify(stats) + ';\n');
  await writeFile('public/free-pdf-inventory.json', JSON.stringify(report, null, 2) + '\n');
}
if (!stats.school) throw Error('No verified school PDFs.');
console.log('[free-pdf-inventory] ' + (verifyDist ? 'DIST PASS ' : 'BUILD ') + JSON.stringify(stats) + ' · ' + excluded.length + ' excluded');
for (const entry of excluded) console.warn('[free-pdf-excluded] ' + entry.path + ' · ' + entry.reason);
