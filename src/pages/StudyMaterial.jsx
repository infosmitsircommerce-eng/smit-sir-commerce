import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Download, Eye, FileText, ArrowRight } from 'lucide-react';
import SEO from '../components/ui/SEO';
import { freeNotesLibrary, libraryGroups, libraryPdfUrl } from '../data/notesLibrary.js';
import { trackEvent } from '../lib/analytics';
import '../styles/notes-library-v2.css';

const PATH = '/study-material';
const TITLE = 'Free Commerce Notes PDF — CBSE & GSEB Class 11 and 12 | Smit Sir Commerce';
const DESCRIPTION = 'Browse all free chapter-wise CBSE and GSEB Commerce PDFs. Choose your board and class, then open or download any published chapter directly.';
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: TITLE,
  description: DESCRIPTION,
  url: 'https://www.smitsircommerce.in' + PATH,
  isAccessibleForFree: true,
};

function readPreference() {
  try { return JSON.parse(localStorage.getItem('ssc-resource-finder-v1') || '{}') || {}; }
  catch { return {}; }
}
function remember(item, action) {
  try {
    const recent = JSON.parse(localStorage.getItem('ssc-resource-recents-v1') || '[]');
    const entry = { id: item.id, title: item.chapterNumber ? 'Chapter ' + item.chapterNumber + ' - ' + item.title : item.title, path: item.path,
      board: item.board, classLevel: item.classLevel, subject: item.subject, kind: 'Notes', viewedAt: new Date().toISOString() };
    localStorage.setItem('ssc-resource-recents-v1', JSON.stringify([entry, ...(Array.isArray(recent) ? recent : []).filter(old => old.id !== item.id)].slice(0, 5)));
    window.dispatchEvent(new CustomEvent('ssc-study-state-changed'));
  } catch { /* Links remain available without local storage. */ }
  void trackEvent('resource_open', { resourceId: item.id, resourceType: 'Notes', action, board: item.board, classLevel: item.classLevel, subject: item.subject, hasPdf: true });
}
function Choice({ legend, values, value, onChange }) {
  return <fieldset className="nl-choice"><legend>{legend}</legend><div className="nl-options">
    {values.map(([key, label]) => <button key={key} type="button" aria-pressed={value === key} onClick={() => onChange(key)}>{label}</button>)}
  </div></fieldset>;
}
function PdfCard({ item }) {
  const href = libraryPdfUrl(item);
  const remote = Boolean(href && /^https?:/.test(href));
  const chapter = item.chapterNumber ? 'Chapter ' + item.chapterNumber : 'Workbook';
  return <article className="nl-pdf">
    <div className="nl-document" aria-hidden="true"><FileText strokeWidth={1.7} /><span>PDF</span></div>
    <div className="nl-pdf-content">
      <div className="nl-chapter">{chapter}{item.pages ? ' · ' + item.pages + ' pages' : ''}</div>
      <h3>{href ? <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => remember(item, 'pdf_open')}>{item.title}</a> : item.title}</h3>
      {item.label && item.label !== 'Complete workbook' && <p>{item.label}</p>}
      {href ? <div className="nl-actions">
        <a className="nl-open" href={href} target="_blank" rel="noopener noreferrer" aria-label={'Open ' + chapter + ': ' + item.title} onClick={() => remember(item, 'pdf_open')}><Eye size={16} aria-hidden="true" /> Open PDF</a>
        <a className="nl-download" href={href} download={!remote ? true : undefined} target={remote ? '_blank' : undefined} rel={remote ? 'noopener noreferrer' : undefined} title={remote ? 'Open hosted PDF and use its download button' : 'Download PDF'} aria-label={remote ? 'Open and save ' + item.title : 'Download ' + item.title} onClick={() => remember(item, 'pdf_download')}><Download size={16} aria-hidden="true" /> {remote ? 'Save PDF' : 'Download PDF'}</a>
      </div> : <p className="nl-unavailable"><strong>PDF temporarily unavailable.</strong> This chapter is retained in the library while its file is restored.</p>}
    </div>
  </article>;
}

export default function StudyMaterial() {
  const [params, setParams] = useSearchParams();
  const initialPreference = useMemo(readPreference, []);
  const board = params.has('board') ? (params.get('board')?.toUpperCase() === 'GSEB' ? 'GSEB' : 'CBSE') : initialPreference.board === 'GSEB' ? 'GSEB' : 'CBSE';
  const classLevel = ['11','12'].includes(params.get('class')) ? params.get('class') : String(initialPreference.classLevel) === '12' ? '12' : '11';
  const groups = useMemo(() => libraryGroups(board, classLevel), [board, classLevel]);
  const pdfCount = groups.reduce((total, group) => total + group.items.filter(item => item.available).length, 0);
  const unavailableCount = groups.reduce((total, group) => total + group.items.filter(item => !item.available).length, 0);

  function select(nextBoard, nextClass) {
    const next = new URLSearchParams(params);
    next.set('board', nextBoard);
    next.set('class', nextClass);
    next.delete('subject');
    next.delete('search');
    next.delete('pack');
    setParams(next, { replace: true, preventScrollReset: true });
    try { localStorage.setItem('ssc-resource-finder-v1', JSON.stringify({ ...readPreference(), board: nextBoard, classLevel: nextClass })); } catch {}
  }

  return <div className="nl-library">
    <SEO title={TITLE} description={DESCRIPTION} path={PATH} structuredData={structuredData} />
    <main className="page-container nl-main">
      <header className="nl-heading">
        <div><h1>Notes &amp; PDF Library</h1><p>Choose your board and class. Every available chapter is right here, ready to open or download.</p></div>
        <div className="nl-total"><BookOpen aria-hidden="true" /><strong>{freeNotesLibrary.filter(item => item.available).length}</strong><span>Free PDFs</span></div>
      </header>

      <section className="nl-filters" aria-label="Choose board and class">
        <Choice legend="Board" values={ [['CBSE','CBSE'],['GSEB','GSEB']] } value={board} onChange={next => select(next, classLevel)} />
        <Choice legend="Class" values={ [['11','Class 11'],['12','Class 12']] } value={classLevel} onChange={next => select(board, next)} />
      </section>

      <div className="nl-results" id="chapter-finder">
        <div><h2>{board} · Class {classLevel}</h2><p aria-live="polite">{pdfCount} free PDFs available{unavailableCount > 0 && ` · ${unavailableCount} temporarily unavailable`}</p></div>
        <span>No login required</span>
      </div>
      {groups.length ? groups.map(group => <section className="nl-subject" key={group.name} aria-label={group.name}>
        <header className="nl-subject-heading"><div><h2>{group.name}</h2><p>{group.items.filter(item => item.available).length} PDFs available{group.items.some(item => !item.available) && ` · ${group.items.filter(item => !item.available).length} temporarily unavailable`}</p></div>{group.items.some(item => item.isNew) && <span className="nl-new">New notebook notes</span>}</header>
        <div className="nl-grid">{group.items.map(item => <PdfCard key={item.id} item={item} />)}</div>
      </section>) : <p role="status" className="nl-empty">No free PDFs have been published for this selection yet. Please choose the other board or class.</p>}
      <aside className="nl-more"><div><h2>More study resources</h2><p>Practice questions, premium material and exam resources are available separately.</p></div><div><Link to="/quizzes">Practice <ArrowRight size={15} /></Link><Link to="/premium">Premium <ArrowRight size={15} /></Link><a href="/cbse-commerce-workbooks.html">Workbooks &amp; practice papers <ArrowRight size={15} /></a><a href="/net-gset-commerce">NET/GSET <ArrowRight size={15} /></a></div></aside>
    </main>
  </div>;
}
