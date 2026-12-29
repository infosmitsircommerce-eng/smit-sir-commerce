import { gsebNotebookManifest } from './gsebNotebookManifest.js';

const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const notebookGroup = (subject, part) => part ? `${subject} — Part ${part}` : subject;

export function overlayGsebNotebooks(legacy, matches, aliases = [], manifest = gsebNotebookManifest) {
  const rows = manifest.filter(matches);
  const replaced = new Set();
  const build = (row, base = {}) => {
    const medium = row.medium ?? 'english';
    const mediumLabel = medium === 'gujarati' ? 'Gujarati' : 'English';
    const alias = aliases.find(item => (item.medium ?? 'english') === medium && item.chapterNumber === row.chapterNumber && item.class_level === row.classLevel && item.subject === row.subject);
    const subjectSlug = slug(row.subject);
    const title = `${row.part ? `Part ${row.part} · ` : ''}Chapter ${row.chapterNumber} - ${row.title}`;
    return {
      ...base,
      id: base.id || `gseb-notebook-${row.notebookId}`,
      notebookId: row.notebookId,
      board: 'GSEB', class_level: row.classLevel, subject: row.subject,
      part: row.part, section: notebookGroup(row.subject, row.part),
      chapterNumber: row.chapterNumber, chapter: row.title, title,
      type: 'Original Notebook Notes', collectionKey: 'gseb-original-notebooks',
      medium, collectionLabel: row.supplementary ? `Supplementary Notes · ${mediumLabel} Medium` : `Original Notebook Notes · ${mediumLabel} Medium`,
      pages: row.pages, is_free: true, available: true,
      ...(typeof row.numericalsIncluded === 'boolean' ? { numericalsIncluded: row.numericalsIncluded } : {}),
      file_url: row.fileUrl,
      seo_path: base.seo_path || alias?.seo_path || `/school-resource/gseb/class-${row.classLevel}/${subjectSlug}/gseb-class-${row.classLevel}-${subjectSlug}-${row.part ? `part-${row.part}-` : ''}chapter-${row.chapterNumber}-${row.slug || slug(row.title)}${medium === 'gujarati' ? '-gujarati' : ''}-notes`,
      practice_path: base.practice_path || alias?.practice_path,
      description: row.description, keyTopics: row.keyTopics,
      updated: row.updated, cacheVersion: row.sha256.slice(0, 12),
      provenance: row.supplementary ? `Supplementary ${mediumLabel}-medium notes based on the publicly listed chapter topic and agricultural extension guidance; exact alignment with the revised textbook remains unverified.` : `Original ${mediumLabel}-medium chapter notes aligned to the prescribed GSSTB textbook, with independently written examples and practice.`,
    };
  };
  const result = legacy.map(item => {
    const row = rows.find(entry => entry.fileUrl === item.file_url);
    if (!row) return item;
    replaced.add(row.notebookId);
    return build(row, item);
  });
  for (const row of rows) if (!replaced.has(row.notebookId)) result.push(build(row));
  return result;
}
