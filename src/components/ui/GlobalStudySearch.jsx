import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Clock3, Search, X } from 'lucide-react';
import { seoHubs, seoMaterials } from '../../data/seoMaterials';
import { gsebMaterials } from '../../data/gsebMaterials';
import { authorityGuides } from '../../data/authorityGuides';
import { growthPages } from '../../data/contentGrowth';
import { getExamSearchItems } from '../../data/examBank';
import { getPublishedCommerceResources } from '../../lib/commerceResourceStore';
import { commerceResourceContext } from '../../lib/commerceResourceModel';
import { verifiedQuizPacks } from '../../data/quizCatalog';
import { readStudentPreferences } from '../../lib/studentPreferences';
import { cbse12AccountancyPremiumMaterials } from '../../data/cbse12AccountancyPremium';
import { trackEvent } from '../../lib/analytics';

const BOOKMARKS_KEY = 'ssc-bookmarks-v1';
const RECENT_KEY = 'ssc-recent-learning-v1';

const coreItems = [
  { title: 'Commerce Learning Hub', subtitle: 'School → B.Com/M.Com → UGC NET/GSET', path: '/commerce-learning', type: 'Commerce Hub', keywords: 'commerce school college bcom mcom ugc net gset' },
  { title: 'College Commerce', subtitle: 'B.Com semesters 1–6 and M.Com semesters 1–4', path: '/college-commerce', type: 'College', keywords: 'bcom mcom bachelor master commerce semester college' },
  { title: 'B.Com Resource Roadmap', subtitle: 'Semester 1 to 6 — university-specific material coming soon', path: '/college-commerce/bcom', type: 'B.Com', keywords: 'bcom semester 1 2 3 4 5 6 notes subjects' },
  { title: 'M.Com Resource Roadmap', subtitle: 'Semester 1 to 4 — university-specific material coming soon', path: '/college-commerce/mcom', type: 'M.Com', keywords: 'mcom semester 1 2 3 4 notes subjects' },
  { title: 'UGC NET Commerce', subtitle: 'Subject 08/008 — syllabus, units, MCQs, PYQs and mocks', path: '/ugc-net-commerce', type: 'NET', keywords: 'ugc net nta commerce 08 008 syllabus mcq pyq' },
  { title: 'GSET Commerce', subtitle: 'Subject Code 17 — syllabus, units, MCQs, PYQs and mocks', path: '/gset-commerce', type: 'GSET', keywords: 'gset gujarat set commerce code 17 syllabus mcq pyq' },
  { title: 'Free CBSE Notes', subtitle: 'Class 11 & 12 Commerce', path: '/cbse-notes', type: 'Notes' },
  { title: 'Free CBSE Practice', subtitle: 'MCQs, important questions, case studies, numericals and revision', path: '/cbse-practice', type: 'Practice Library' },
  { title: 'GSEB Class 12 Economics', subtitle: 'All 12 free chapter notebooks and linked practice', path: '/gseb-class-12-economics.html', type: 'GSEB Notes' },
  { title: 'Study Material', subtitle: 'CBSE + GSEB chapter-wise PDFs', path: '/study-material', type: 'Resource' },
  { title: 'Daily 10', subtitle: 'Daily Commerce practice', path: '/daily-practice', type: 'Practice' },
  { title: 'Test Series', subtitle: 'Chapter and full syllabus tests', path: '/test-series', type: 'Tests' },
  { title: 'Advanced Exam Mode', subtitle: 'Timer, review palette, auto-submit and analysis', path: '/exam-mode', type: 'Exam' },
  { title: 'Learning Insights', subtitle: 'Unified weak-topic analysis from your practice', path: '/learning-insights', type: 'Progress' },
  { title: 'Study Coach', subtitle: 'Mastery and next study mission', path: '/study-coach', type: 'Coach' },
  { title: 'Flashcards', subtitle: 'Quick concept revision', path: '/flashcards', type: 'Revision' },
  { title: 'Quizzes', subtitle: 'Fast concept practice', path: '/quizzes', type: 'Practice' },
  { title: 'Ask a Doubt', subtitle: 'Commerce doubt support', path: '/ask', type: 'Help' },
  { title: 'Study Toolkit', subtitle: 'Bookmarks, recent learning and revision planner', path: '/study-tools', type: 'Tools' },
  { title: 'My Study Data', subtitle: 'Backup, restore and cloud sync controls', path: '/my-data', type: 'Data' },
];

function read(key) {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be blocked */ }
}

export function getBookmarks() { return read(BOOKMARKS_KEY); }
export function getRecentLearning() { return read(RECENT_KEY); }
export function toggleBookmark(item) {
  const current = read(BOOKMARKS_KEY);
  const exists = current.some((entry) => entry.path === item.path);
  const next = exists ? current.filter((entry) => entry.path !== item.path) : [{ ...item, savedAt: new Date().toISOString() }, ...current].slice(0, 100);
  write(BOOKMARKS_KEY, next);
  window.dispatchEvent(new CustomEvent('ssc-study-state-changed'));
  return next;
}

function trackRecent(item) {
  if (!item?.path) return;
  const current = read(RECENT_KEY).filter((entry) => entry.path !== item.path);
  write(RECENT_KEY, [{ ...item, viewedAt: new Date().toISOString() }, ...current].slice(0, 30));
  window.dispatchEvent(new CustomEvent('ssc-study-state-changed'));
}

export default function GlobalStudySearch({ initialOpen = false, initialQuery = '' }) {
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const [open, setOpen] = useState(initialOpen);
  const [query, setQuery] = useState(initialQuery);
  const [bookmarks, setBookmarks] = useState(() => getBookmarks());
  const [commerceResources, setCommerceResources] = useState([]);

  const index = useMemo(() => [
    ...coreItems,
    ...authorityGuides.map((guide) => ({ title: guide.shortTitle, subtitle: guide.description, path: guide.path, type: 'Revision Guide', keywords: `${guide.title} ${guide.eyebrow}` })),
    ...seoHubs.map((hub) => ({ title: hub.label, subtitle: hub.description, path: hub.path, type: 'Subject', keywords: `${hub.subject} class ${hub.classLevel}` })),
    ...seoMaterials.map((m) => ({ title: m.chapter, subtitle: `CBSE Class ${m.class_level} · ${m.subjectLabel}`, path: m.seo_path, type: 'Chapter', board: 'CBSE', classLevel: String(m.class_level), subject: m.subject, keywords: `${m.subject} ${m.keyTopics?.join(' ') || ''}` })),
    ...gsebMaterials.map((m) => ({ title: m.chapter, subtitle: `GSEB Class ${m.class_level} · ${m.subject}${m.part ? ` Part ${m.part}` : ""} · ${m.pages} pages`, path: m.seo_path, type: 'GSEB Chapter', board: 'GSEB', classLevel: String(m.class_level), subject: m.subject, keywords: `gseb gujarat board ${m.subject} class ${m.class_level} ${m.part ? `part ${m.part} ` : ""}chapter ${m.chapterNumber} ${m.chapter}` })),
    ...cbse12AccountancyPremiumMaterials.map(item => ({
      title: `Part ${item.part} · Chapter ${item.chapterNumber} · ${item.title}`,
      subtitle: `CBSE Class 12 · Accountancy · Premium · ${item.pages} pages`,
      path: `/premium/cbse-12-accountancy?chapter=${item.resourceKey}`,
      type: 'Premium Accountancy',
      board: 'CBSE',
      classLevel: '12',
      subject: 'Accountancy',
      keywords: `cbse class 12 accountancy accounts part ${item.part} chapter ${item.chapterNumber} ${item.title} premium pdf notes numericals`,
    })),
    ...verifiedQuizPacks.map(pack => ({ title: `${pack.chapter} · ${pack.title} MCQ test`, subtitle: `${pack.board} Class ${pack.classLevel} · ${pack.subject} · 4 levels`, path: `/quizzes?board=${pack.board}&class=${pack.classLevel}&subject=${encodeURIComponent(pack.subject)}&pack=${pack.id}`, type: 'Chapter Test', board: pack.board, classLevel: String(pack.classLevel), subject: pack.subject, keywords: `${pack.board} ${pack.subject} class ${pack.classLevel} ${pack.title} quiz test MCQ` })),
    ...growthPages.map((page) => ({ id: page.id, title: `${page.chapter} ${page.label}`, subtitle: `Class ${page.classLevel} · ${page.subject}`, path: page.path, type: 'Chapter Practice', keywords: `${page.chapter} ${page.subject} ${page.label} ${page.type}` })),
    ...getExamSearchItems(),
    ...commerceResources.map((resource) => ({
      title: resource.title,
      subtitle: commerceResourceContext(resource),
      path: resource.path,
      type: resource.resourceType || 'Commerce Resource',
      keywords: [
        resource.stage,
        resource.university,
        resource.degree,
        resource.semester,
        resource.exam,
        resource.unit,
        resource.subject,
        resource.subjectCode,
        resource.academicYear,
        ...(resource.keyTopics || []),
      ].filter(Boolean).join(' '),
    })),
  ], [commerceResources]);

  useEffect(() => {
    let active = true;
    getPublishedCommerceResources()
      .then((items) => { if (active) setCommerceResources(items); })
      .catch(() => { if (active) setCommerceResources([]); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); setOpen(true);
      }
      if (event.key === 'Escape') setOpen(false);
    };
    const onOpen = (event) => {
      setQuery(event?.detail?.query || '');
      setOpen(true);
    };
    const onState = () => setBookmarks(getBookmarks());
    window.addEventListener('keydown', onKey);
    window.addEventListener('ssc-open-search', onOpen);
    window.addEventListener('ssc-study-state-changed', onState);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('ssc-open-search', onOpen);
      window.removeEventListener('ssc-study-state-changed', onState);
    };
  }, []);

  useEffect(() => {
    const item = index.find((entry) => entry.path === location.pathname);
    if (item && location.pathname !== '/') trackRecent(item);
    if (previousPath.current !== location.pathname) {
      previousPath.current = location.pathname;
      setOpen(false);
      setQuery('');
    }
  }, [location.pathname, index]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const preferences = readStudentPreferences();
    const matches = q ? index.filter((item) => `${item.title} ${item.subtitle || ''} ${item.type} ${item.keywords || ''}`.toLowerCase().includes(q)) : index;
    return matches.map((item, order) => ({ item, order, score: (item.board === preferences?.board ? 4 : 0) + (String(item.classLevel) === preferences?.classLevel ? 3 : 0) + (item.subject === preferences?.subject ? 2 : 0) }))
      .sort((a, b) => b.score - a.score || a.order - b.order).slice(0, q ? 20 : 12).map(entry => entry.item);
  }, [query, index]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[180] p-3 sm:p-6 overflow-y-auto" style={{ background: 'rgba(30,24,18,.72)', backdropFilter: 'blur(10px)' }} onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div role="dialog" aria-modal="true" aria-label="Search all study resources" className="max-w-3xl mx-auto mt-10 sm:mt-20 card-paper overflow-hidden">
        <div className="flex items-center gap-3 p-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <Search aria-hidden="true" className="w-5 h-5" style={{ color: 'var(--gold)' }} />
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search school, B.Com, M.Com, NET, GSET, notes, tests…" className="flex-1 bg-transparent outline-none text-base" style={{ color: 'var(--ink)' }} />
          <button onClick={() => setOpen(false)} aria-label="Close search" className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--bg-ivory)' }}><X className="w-4 h-4" /></button>
        </div>
        <div className="p-3 sm:p-4 max-h-[65vh] overflow-y-auto">
          {results.length === 0 ? <div className="p-8 text-center text-sm" style={{ color: 'var(--muted)' }}>No matching study resource or practice question found.</div> : results.map((item) => {
            const saved = bookmarks.some((entry) => entry.path === item.path);
            const isStaticDocument = item.path.split(/[?#]/)[0].endsWith('.html');
            const ResultLink = isStaticDocument ? 'a' : Link;
            const resultLinkProps = isStaticDocument ? { href: item.path } : { to: item.path };
            return <div key={`${item.id || item.type}-${item.path}-${item.title}`} className="flex items-center gap-2 rounded-xl hover:bg-black/[.025] transition-colors">
              <ResultLink {...resultLinkProps} className="flex-1 min-w-0 p-3" onClick={() => { trackRecent(item); setOpen(false); void trackEvent('global_search_result_click', { resultType: item.type, destination: item.path, position: results.indexOf(item) + 1, queryLength: query.trim().length }); }}>
                <div className="flex items-center gap-2"><span className="text-[10px] uppercase tracking-wider font-bold" style={{ color: 'var(--gold)' }}>{item.type}</span></div>
                <div className="font-semibold mt-1 line-clamp-2" style={{ color: 'var(--ink)' }}>{item.title}</div>
                <div className="text-xs mt-1 truncate" style={{ color: 'var(--muted)' }}>{item.subtitle}</div>
              </ResultLink>
              <button onClick={() => setBookmarks(toggleBookmark(item))} className="w-10 h-10 rounded-xl flex items-center justify-center mr-2 flex-shrink-0" title={saved ? 'Remove bookmark' : 'Bookmark'} style={{ background: saved ? 'var(--gold-bg)' : 'var(--bg-ivory)', color: saved ? 'var(--gold)' : 'var(--muted)' }}>
                {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              </button>
            </div>;
          })}
        </div>
        <div className="px-4 py-3 flex items-center justify-between text-xs border-t" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
          <span className="inline-flex items-center gap-1"><Clock3 className="w-3.5 h-3.5" /> Ctrl/⌘ + K anywhere</span>
          <Link to="/study-tools" style={{ color: 'var(--gold)' }}>Open Study Toolkit</Link>
        </div>
      </div>
    </div>
  );
}
