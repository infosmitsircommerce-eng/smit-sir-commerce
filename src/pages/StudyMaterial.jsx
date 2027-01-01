import { notesTitle, notesHeading, notesDescription, notesIntro, notesShortcuts } from '../data/commerceNotesDiscovery.js';
import { revisionTools, workedChecks } from '../data/revisionTools.js';
import { MICRO_DEMO, MICRO_LIBRARY } from '../data/microPremiumBooks';
import { chapterHint, libraryDemoLink, NOTES_CONTEXT } from '../lib/notesEnquiry.js';
import SpccPremiumCatalogue from '../components/premium/SpccPremiumCatalogue';
import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Download, Eye, FileText, ArrowRight, MessageCircle } from 'lucide-react';
import { localTuitionService } from '../data/localTuitionService';
import { trackWhatsAppEnquiry } from '../components/ui/WhatsAppButton';
import SEO from '../components/ui/SEO';
import { freeNotesLibrary, libraryGroups, libraryPdfUrl, selectLibrarySubject } from '../data/notesLibrary.js';
import { trackEvent } from '../lib/analytics';
import { verifiedFreePdfStats } from '../data/verifiedFreePdfStats.js';
import { seoHubs } from '../data/seoMaterials.js';
import '../styles/notes-library-v2.css';

const PATH = '/study-material';
const TITLE = notesTitle;
const DESCRIPTION = notesDescription;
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
    const entry = { id: item.id, title: item.chapterNumber ? (item.formatLabel || 'Chapter ' + item.chapterNumber) + ' - ' + item.title : item.title, path: item.id.startsWith('note:revision-') ? item.pdf : item.path,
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
  const chapter = item.formatLabel || (item.chapterNumber ? 'Chapter ' + item.chapterNumber : 'Workbook');
  const mediumLabel = item.medium === 'gujarati' ? 'Gujarati' : item.medium === 'english' ? 'English' : 'Medium not specified';
  return <article className="nl-pdf">
    <div className="nl-document" aria-hidden="true"><FileText strokeWidth={1.7} /><span>PDF</span></div>
    <div className="nl-pdf-content">
      <div className="nl-chapter">{chapter}{item.pages ? ' · ' + item.pages + ' pages' : ''} · {mediumLabel}</div>
      <h3>{href ? <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => remember(item, 'pdf_open')}>{item.title}</a> : item.title}</h3>
      {item.label && item.label !== 'Complete workbook' && <p>{item.label}</p>}
      {href ? <div className="nl-actions">
        <a className="nl-open" href={href} target="_blank" rel="noopener noreferrer" aria-label={'Open ' + chapter + ': ' + item.title} onClick={() => remember(item, 'pdf_open')}><Eye size={16} aria-hidden="true" /> Open PDF</a>
        <a className="nl-download" data-pdf-action="pdf_download" href={href} download={!remote ? true : undefined} target={remote ? '_blank' : undefined} rel={remote ? 'noopener noreferrer' : undefined} title={remote ? 'Open hosted PDF and use its download button' : 'Download PDF'} aria-label={remote ? 'Open and save ' + item.title : 'Download ' + item.title} onClick={() => remember(item, 'pdf_download')}><Download size={16} aria-hidden="true" /> {remote ? 'Save PDF' : 'Download PDF'}</a>
      {item.path !== item.pdf && item.path.startsWith('/') && <Link to={item.path} reloadDocument={item.path.includes('.html') || item.id.startsWith('note:revision-')} className="nl-guide" onClick={() => remember(item, 'guide_open')}><BookOpen size={16} aria-hidden="true" /> Study guide</Link>}
      </div> : <p className="nl-unavailable"><strong>PDF temporarily unavailable.</strong> This chapter is retained in the library while its file is restored.</p>}
    </div>
  </article>;
}

export default function StudyMaterial() {
  const [params, setParams] = useSearchParams();
  const lastRead = useMemo(() => {
    try {
      const [last] = JSON.parse(localStorage.getItem('ssc-resource-recents-v1') || '[]');
      return freeNotesLibrary.find(item => item.available && item.id === last?.id && item.pdf && (item.path === last.path || item.pdf === last.path));
    } catch { return null; }
  }, []);
  const initialPreference = useMemo(readPreference, []);
  const board = params.has('board') ? (params.get('board')?.toUpperCase() === 'GSEB' ? 'GSEB' : 'CBSE') : initialPreference.board === 'GSEB' ? 'GSEB' : 'CBSE';
  const classLevel = ['11','12'].includes(params.get('class')) ? params.get('class') : String(initialPreference.classLevel) === '12' ? '12' : '11';
  const medium = ['english','gujarati'].includes(params.get('medium')) ? params.get('medium') : '';
  const allGroups = useMemo(() => libraryGroups(board, classLevel, medium), [board, classLevel, medium]);
  const {subject, groups: subjectGroups} = selectLibrarySubject(allGroups, params.get('subject'));
  const search = params.get('search') || '';
  const query = search.trim().toLowerCase();
  const groups = query ? subjectGroups.map(group => ({
    ...group,
    items: group.items.filter(item => {
      const chapter = item.formatLabel || (item.chapterNumber ? 'Chapter ' + item.chapterNumber : 'Workbook');
      const chapterNumber = /^(?:chapter\s+)?(\d+)$/i.exec(query);
      if (chapterNumber) return item.chapterNumber === Number(chapterNumber[1]);
      return [group.name, chapter, item.title, item.label].join(' ').toLowerCase().includes(query);
    }),
  })).filter(group => group.items.length) : subjectGroups;
  const enquiryTopic = [board, 'Class ' + classLevel, medium && medium + ' medium', subject, query && '“' + search.trim() + '”'].filter(Boolean).join(', ');
  const enquiryUrl = 'https://wa.me/' + localTuitionService.phone.replace(/\D/g, '') + '?text=' +
    encodeURIComponent('Hello Smit Sir, could you help me find notes for ' + enquiryTopic + '?');
  const selectedSubject = subject || (query && groups.length === 1 ? groups[0].name : '');
  const demoUrl = libraryDemoLink({ board, classLevel, medium, subject: selectedSubject });
  const customTopic = [board, 'Class ' + classLevel, medium && medium + ' medium', selectedSubject, chapterHint(groups, search)].filter(Boolean).join(', ');
  const customNotesUrl = 'https://wa.me/' + localTuitionService.phone.replace(/\D/g, '') + '?text=' +
    encodeURIComponent('Hello Smit Sir, I would like to enquire about personalised commerce notes for ' + customTopic + '. Please share the available options and quotation.');

  function trackLibraryCta(action) {
    const metadata = { action, board, classLevel, medium: medium || 'all', subject: selectedSubject || 'all', placement: NOTES_CONTEXT };
    void trackEvent('notes_library_cta', metadata);
    try { window.gtag?.('event', 'notes_library_cta', metadata); } catch { /* Learning links must still work. */ }
  }

  function updateSearch(value) {
    const next = new URLSearchParams(params);
    if (value) next.set('search', value);
    else next.delete('search');
    setParams(next, { replace: true, preventScrollReset: true });
  }
  const pdfCount = groups.reduce((total, group) => total + group.items.filter(item => item.available).length, 0);
  const unavailableCount = groups.reduce((total, group) => total + group.items.filter(item => !item.available).length, 0);
  const englishGroups = useMemo(() => libraryGroups(board, classLevel, 'english'), [board, classLevel]);
  const englishPdfCount = englishGroups.reduce((total, group) => total + group.items.filter(item => item.available).length, 0);
  const englishGuides = board === 'CBSE'
    ? seoHubs.filter(hub => hub.id.startsWith(`class-${classLevel}-`)).map(hub => ({ path: hub.path, title: hub.label }))
    : englishGroups.map(group => {
      const item = group.items.find(resource => resource.available && resource.path !== resource.pdf && resource.path.startsWith('/'));
      return item ? { path: item.path, title: `${group.name}: ${item.title}` } : null;
    }).filter(Boolean).slice(0, 3);
  const englishLibraryPath = `${PATH}?${new URLSearchParams({ board, class: classLevel, medium: 'english' })}`;
  const mediumLabel = medium === 'gujarati' ? 'Gujarati' : medium === 'english' ? 'English' : 'All languages';

  function selectMedium(nextMedium) {
    const next = new URLSearchParams(params);
    next.set('board', board); next.set('class', classLevel); next.delete('subject');
    if (nextMedium) next.set('medium', nextMedium); else next.delete('medium');
    setParams(next, { replace: true, preventScrollReset: true });
  }

  function selectSubject(nextSubject) {
    const next = new URLSearchParams(params);
    next.set('board', board); next.set('class', classLevel);
    if (nextSubject) next.set('subject', nextSubject); else next.delete('subject');
    setParams(next, { replace: true, preventScrollReset: true });
  }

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
        <div><h1>{notesHeading}</h1><p>{notesIntro}</p><p><a className="underline font-semibold" href="/board-exam-2027">2027 Commerce revision · mock tests, solved questions and papers</a></p><p><a className="underline font-semibold" href="/gseb-commerce-practice">GSEB Commerce practice · English and Gujarati worksheets</a></p></div>
        <div className="nl-total"><BookOpen aria-hidden="true" /><strong>{verifiedFreePdfStats?.school ?? freeNotesLibrary.filter(item => item.available).length}</strong><span>Free PDFs</span></div>
      </header>

      <nav aria-label="Commerce notes shortcuts" className="mb-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
        {notesShortcuts.map(([href, label, lang]) =>
          <a key={href} href={href} lang={lang} className="underline underline-offset-4">{label}</a>)}
      </nav>
      {lastRead && lastRead.board === board && lastRead.classLevel === Number(classLevel) && (!medium || lastRead.medium === medium) && !query && !subject &&
        <p className="my-3"><a className="underline font-semibold" href={libraryPdfUrl(lastRead)} target="_blank" rel="noopener noreferrer" onClick={() => remember(lastRead,'resume_pdf')}>Reopen your last PDF · {lastRead.group} · {lastRead.title}</a></p>}
      <section className="nl-filters" aria-label="Choose board and class">
        <Choice legend="Board" values={ [['CBSE','CBSE'],['GSEB','GSEB']] } value={board} onChange={next => select(next, classLevel)} />
        <Choice legend="Class" values={ [['11','Class 11'],['12','Class 12']] } value={classLevel} onChange={next => select(board, next)} />
        <Choice legend="Medium" values={ [['','All'],['english','English'],['gujarati','Gujarati']] } value={medium} onChange={selectMedium} />
        <label className="nl-subject-select"><span>Subject</span><select value={subject} onChange={event => selectSubject(event.target.value)}>
          <option value="">All subjects</option>
          {subject && !allGroups.some(group => group.name === subject) && <option value={subject}>{subject} — all parts</option>}
          {allGroups.map(group => <option key={group.name} value={group.name}>{group.name} ({group.items.filter(item => item.available).length})</option>)}
        </select></label>
        <label className="nl-chapter-search"><span>Find a chapter</span>
          <input type="search" value={search} maxLength={120} placeholder="Chapter name or number, e.g. Chapter 3" onChange={event => updateSearch(event.target.value)} />
        </label>
      </section>

      <div className="nl-results" id="chapter-finder">
        <div><h2>{board} · Class {classLevel}{subject ? " · " + subject : ""}</h2><p aria-live="polite">{mediumLabel} · {pdfCount} free {pdfCount === 1 ? 'PDF' : 'PDFs'} available{unavailableCount > 0 && ` · ${unavailableCount} temporarily unavailable`}</p></div>
        <a className="nl-ask" href={enquiryUrl} target="_blank" rel="noopener noreferrer" data-ssc-contact-tracked="true" onClick={() => trackWhatsAppEnquiry('notes-library', PATH)}>
          <MessageCircle size={17} aria-hidden="true" /> Ask Smit Sir on WhatsApp
        </a>
      </div>
      <aside className="nl-support" aria-label="Optional additional study support">
        <div><strong>Need more than free notes?</strong><p>Free downloads stay free. Explore optional premium resources, request customised PDFs, or enquire about a demo.</p></div>
        <div className="nl-support-actions">
          <Link to={`/premium?from=${NOTES_CONTEXT}`} onClick={() => trackLibraryCta('premium')}>Premium resources <ArrowRight size={15} aria-hidden="true" /></Link>
          <a href={customNotesUrl} target="_blank" rel="noopener noreferrer" data-ssc-contact-tracked="true" onClick={() => { trackLibraryCta('personalised_notes'); trackWhatsAppEnquiry('notes-library-personalised', PATH); }}>Personalised PDF enquiry on WhatsApp <MessageCircle size={15} aria-hidden="true" /></a>
          <Link to={demoUrl} onClick={() => trackLibraryCta('demo')}>Request a free demo <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </aside>
      {query && subjectGroups.length > 0 && !groups.length && <section className="nl-empty section-light">
        <h2>No chapters match “{search.trim()}”</h2>
        <button type="button" className="nl-clear" onClick={() => updateSearch('')}>Show all chapters in this selection</button>
      </section>}
      {pdfCount === 0 && (!query || subjectGroups.length === 0 || groups.length > 0) && <section className="nl-empty section-light" aria-labelledby="library-empty-heading">
        <h2 id="library-empty-heading">{medium === 'gujarati' ? 'Gujarati free-PDF availability' : 'No free PDFs for this selection'}</h2>
        <p role="status">{medium === 'gujarati'
          ? `No free Gujarati-medium PDFs are currently available for this selection. Browse the English editions or choose a different subject or class.`
          : `No free PDFs are currently available for this selection. You can use the online guides below or choose another board, class or medium.`}</p>
        {englishGuides.length > 0 && <><h3>Free English online guides · {board} Class {classLevel}</h3><ul>{englishGuides.map(guide => <li key={guide.path}><Link to={guide.path}>{guide.title} <ArrowRight size={15} aria-hidden="true" /></Link></li>)}</ul></>}
        <div className="nl-empty-actions">
          {medium !== 'english' && englishPdfCount > 0 && <Link to={englishLibraryPath}>View {englishPdfCount} English free PDFs <ArrowRight size={16} aria-hidden="true" /></Link>}
          <Link to={`/quizzes?${new URLSearchParams({ board, class: classLevel })}`}>Open practice library <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link to="/contact">Ask about study resources <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        {board === 'GSEB' && medium === 'gujarati' && <p className="nl-empty-premium">Gujarati SPCC Premium notes are a separate paid option. See the clearly labelled collection below for samples, price and access enquiries.</p>}
      </section>}
      {groups.map(group => <section className="nl-subject section-light" key={group.name} aria-label={group.name}>
        <header className="nl-subject-heading"><div><h2>{group.name}</h2><p>{group.items.filter(item => item.available).length} {group.items.filter(item => item.available).length === 1 ? 'PDF' : 'PDFs'} available{group.items.some(item => !item.available) && ` · ${group.items.filter(item => !item.available).length} temporarily unavailable`}</p></div>{group.items.some(item => item.isNew) && <span className="nl-new">New notebook notes</span>}</header>
        {board === 'CBSE' && classLevel === '11' && group.name === 'Microeconomics' && !query && (
          <aside className="rounded-2xl p-4 mb-5" style={{ background: '#e4f3eb', color: '#123f38' }}>
            <strong>PremiumBooks · Free sample</strong>
            <p className="my-2">Try the full 35-page illustrated first chapter with a workbook and solutions. The regular notes below remain free.</p>
            <div className="flex gap-4 flex-wrap font-bold"><a className="underline" href={MICRO_DEMO} onClick={() => trackLibraryCta("sample_micro_11")} target="_blank" rel="noopener noreferrer">Read Chapter 1 free</a><Link className="underline" to={MICRO_LIBRARY}>All 13 PremiumBooks chapters</Link></div>
          </aside>
        )}
        {board === 'CBSE' && group.name === 'Business Studies' && !query && (
          <aside className="rounded-2xl p-4 mb-5" style={{background:'#e4f3eb',color:'#123f38'}}>
            <strong>Business Studies · Try a full PremiumBooks chapter</strong>
            <p className="my-2">Work through a case study and check your answer before choosing more chapters.</p>
            <div className="flex gap-4 flex-wrap font-bold">
              {(classLevel === '12'
                ? [['2','Principles of Management','bst-principles-of-management'],['9','Financial Management','bst-financial-management']]
                : [['1','Business, Trade and Commerce','cbse-11-bst-chapter-01'],['8','Sources of Business Finance','cbse-11-bst-chapter-08']]
              ).map(([number,title,file]) => <a key={file} href={'/premium/demos/'+file+'.pdf'} className="underline" onClick={() => trackLibraryCta('sample_bst_'+classLevel+'_'+number)} target="_blank" rel="noopener noreferrer">Free PDF · Ch {number} · {title}</a>)}
              <Link className="underline" to={classLevel==='12'?'/premium?subject=bst':'/premium#class11-business-studies'} onClick={()=>trackLibraryCta('bst_edition_'+classLevel)}>Explore Class {classLevel} workbooks</Link>
            </div>
          </aside>
        )}
        {board === 'GSEB' && classLevel === '11' && group.name === 'Accountancy — Part 1' && medium !== 'english' && !query &&
          <p className="mb-4" lang="gu-IN"><a className="underline font-semibold" href="/gseb-class-11-gujarati-accountancy-premium.html#samples" onClick={()=>trackLibraryCta('sample_gu_11_accounts')}>ગુજરાતી માધ્યમ · પ્રીમિયમ પુસ્તક પસંદ કરતાં પહેલાં પ્રથમ બે પ્રકરણ મફત વાંચો</a></p>}
        {board === 'CBSE' && revisionTools[group.name] && !query && (
          <aside className="mb-5 grid gap-3 sm:grid-cols-2" aria-label="Worked examples">
            {revisionTools[group.name].map(([url,label],i) => {
              const [title, example] = workedChecks[group.name][i];
              return <details open key={url} className="rounded-2xl p-4" style={{background:'#e6f3ed',color:'#123f38'}}>
                <summary className="cursor-pointer font-semibold">{title}</summary>
                <p className="mt-3 mb-2 leading-7">{example}</p>
                <a className="underline" href={url}>{label}</a>
                {group.name==='Microeconomics' && <a className="underline block mt-2" href="/cbse/class-11/microeconomics/concepts-of-cost-notes">Revise total, average and marginal cost</a>}
              </details>;
            })}
          </aside>
        )}
        <div className="nl-grid">{group.items.map(item => <PdfCard key={item.id} item={item} />)}</div>
      </section>)}
      {board === 'GSEB' && <SpccPremiumCatalogue classLevel={classLevel} placement="study-material" pathname={PATH} />}
      <aside className="nl-more"><div><h2>More study resources</h2><p>Practice questions, premium material and exam resources are available separately.</p></div><div><Link to="/quizzes">Practice <ArrowRight size={15} /></Link><Link to="/premium">Premium <ArrowRight size={15} /></Link><a href="/cbse-commerce-workbooks.html">Practice papers <ArrowRight size={15} /></a><a href="/net-gset-commerce">NET/GSET <ArrowRight size={15} /></a></div></aside>
    <aside className="nl-local"><div><h2>Need a teacher’s help in Mehsana?</h2><p>Free notes stay free. For personal Economics, Business Studies or Entrepreneurship tuition, ask about a demo and batch availability.</p></div><Link to="/commerce-coaching-mehsana">Commerce tuition in Mehsana <ArrowRight size={15} aria-hidden="true" /></Link></aside>
    </main>
  </div>;
}
