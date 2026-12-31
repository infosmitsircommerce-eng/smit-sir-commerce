import { revisionGuides } from './revisionGuides.js';
import { isRetiredNotebookPdf } from './retiredNotebookPdfs.js';
import { seoMaterials, seoHubs } from './seoMaterials.js';
import { gsebMaterials } from './gsebMaterials.js';
import { ccspMaterials } from './ccspMaterials.js';
import { commerceWorkbooks } from './commerceWorkbooks.js';

const groupNames = {
  'class-11-accountancy': 'Accountancy',
  'class-11-microeconomics': 'Microeconomics',
  'class-12-macroeconomics': 'Macroeconomics',
  'class-12-indian-economic-development': 'Indian Economic Development',
  'class-12-business-studies': 'Business Studies',
  'class-11-business-studies': 'Business Studies',
};
const groupOrder = ['Microeconomics', 'Macroeconomics', 'Indian Economic Development', 'Statistics for Economics', 'Economics', 'Business Studies', 'Business Administration', 'Accountancy', 'Accountancy — Part 1', 'Accountancy — Part 2', 'Statistics', 'Statistics — Part 1', 'Statistics — Part 2', 'Commercial Correspondence', 'Secretarial Practice'];
const chapterNotes = [...seoMaterials, ...gsebMaterials, ...ccspMaterials]
  .filter(item => item.is_free === true && item.file_url)
  .map(item => ({
    id: 'note:' + item.id,
    board: item.board || 'CBSE',
    classLevel: Number(item.class_level ?? item.class),
    subject: item.subject,
    group: groupNames[item.hubId] || item.section || item.subject,
    chapterNumber: item.chapterNumber || null,
    title: item.chapter || item.title,
    pages: Number(item.pages) || null,
    pdf: item.file_url,
    available: item.available !== false,
    path: item.seo_path || item.file_url,
    cacheVersion: item.notebook?.group ? '20261227' : item.cacheVersion,
    isNew: ['class-11-accountancy','class-11-microeconomics','class-11-business-studies','class-12-business-studies'].includes(item.hubId),
    ...(item.notebook ? { formatLabel: (item.notebook.group ? 'Chapter ' : 'Topic ') + item.chapterNumber } : {}),
    label: item.notebook ? 'Unit ' + item.unit + ' · ' + item.notebook.range : item.collectionLabel || '',
    medium: /gujarati|ગુજરાતી/i.test([item.medium, item.language, item.collectionLabel, item.file_url, item.title].join(' ')) ? 'gujarati' : (item.board === 'CBSE' || !item.board || /english/i.test([item.medium, item.language, item.collectionLabel, item.provenance].join(' '))) ? 'english' : 'unspecified',
  }));
const workbookNotes = commerceWorkbooks.map(item => ({
  id: 'note:commerce-workbook-' + item.key,
  board: 'CBSE',
  classLevel: item.classLevel,
  subject: item.subject,
  group: item.key === 'stats11' ? 'Statistics for Economics' : item.subject,
  chapterNumber: null,
  title: 'Free revision workbook',
  pages: Number(item.pages) || null,
  pdf: item.file,
  available: true,
  path: '/cbse-commerce-workbooks.html#' + item.key,
  label: 'Complete workbook',
  medium: 'english',
}));
export const completeNotebooks = seoHubs.filter(hub => hub.fullNotebook).map(hub => ({
  ...hub.fullNotebook, board: 'CBSE', classLevel: hub.classLevel, subject: hub.subject,
  group: groupNames[hub.id], chapterNumber: null, formatLabel: 'Complete notebook',
  path: hub.path, available: true, medium: 'english',
}));
export const freeNotesLibrary = [...chapterNotes, ...revisionGuides, ...completeNotebooks, ...workbookNotes].filter((item, index, all) =>
  !isRetiredNotebookPdf(item.pdf) && ['CBSE','GSEB'].includes(item.board) && [11,12].includes(item.classLevel) &&
  all.findIndex(other => other.board === item.board && other.classLevel === item.classLevel && other.pdf === item.pdf) === index
);
export function libraryGroups(board, classLevel, medium = '') {
  const groups = new Map();
  for (const item of freeNotesLibrary) {
    if (item.board !== board || item.classLevel !== Number(classLevel) || (medium && item.medium !== medium)) continue;
    if (!groups.has(item.group)) groups.set(item.group, []);
    groups.get(item.group).push(item);
  }
  const rank = name => groupOrder.includes(name) ? groupOrder.indexOf(name) : groupOrder.length;
  return [...groups.entries()].sort(([a],[b]) => rank(a)-rank(b) || a.localeCompare(b))
    .map(([name, items]) => ({ name, items: items.sort((a,b) => (a.chapterNumber ?? 999)-(b.chapterNumber ?? 999) || a.title.localeCompare(b.title)) }));
}
export function libraryPdfUrl(item) {
  if (item.available === false) return null;
  if (item.cacheVersion) return item.pdf + '?v=' + item.cacheVersion;
  return item.isNew ? item.pdf + '?v=20261224' : item.pdf;
}

export function selectLibrarySubject(groups, value) {
  const requested = String(value || "").trim();
  const matched = requested ? groups.filter(group => group.name === requested || group.name.startsWith(requested + " — Part ")) : groups;
  return requested && matched.length ? { subject: requested, groups: matched } : { subject: "", groups };
}

