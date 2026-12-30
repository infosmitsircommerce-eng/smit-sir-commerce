// Classify public learning routes independently of the React tracker.
// Exact path segments prevent subject hubs from swallowing chapter views.
const MEHSANA_PATHS = new Set([
  '/commerce-coaching-mehsana',
  '/cbse-commerce-classes-mehsana',
  '/class-11-commerce-tuition-mehsana',
  '/class-12-commerce-tuition-mehsana',
  '/economics-tuition-mehsana',
  '/gseb-economics-tuition-mehsana',
  '/business-studies-tuition-mehsana',
  '/mehsana-commerce-student-resources',
  '/admissions-2027-28',
]);

function canonicalPath(pathname) {
  return pathname.replace(/\/+$/, '').replace(/\.html$/i, '') || '/';
}

export function isMehsanaLanding(pathname) {
  return MEHSANA_PATHS.has(canonicalPath(pathname));
}

export function funnelEventForPath(pathname) {
  const path = canonicalPath(pathname);
  if (path === '/') return 'funnel_home_view';
  if (path === '/cbse-notes' || path === '/study-material') return 'funnel_notes_library_view';
  if (path === '/cbse-pyq') return 'funnel_exam_prep_view';
  if (/^\/(?:cbse|gseb)\/class-(?:11|12)\/[^/]+\/[^/]+-notes$/.test(path)) return 'funnel_chapter_open';
  if (/^\/school-resource\/(?:cbse|gseb)\/class-(?:11|12)\/[^/]+\/[^/]+-notes$/.test(path)) return 'funnel_chapter_open';
  if (/^\/(?:cbse|gseb)\/class-(?:11|12)\/[^/]+-notes$/.test(path)) return 'funnel_subject_notes_view';
  if (path === '/gseb-class-11-accountancy-notes') return 'funnel_subject_notes_view';
  if (path === '/pdf-viewer') return 'funnel_pdf_open';
  if (path === '/cbse-practice' || path.startsWith('/practice/')) return 'funnel_practice_start';
  if (path === '/daily-practice' || path === '/exam-mode') return 'funnel_practice_start';
  if (isMehsanaLanding(path)) return 'local_mehsana_landing_view';
  if (path === '/book-demo') return 'funnel_demo_open';
  if (path === '/demo-success') return 'funnel_demo_success';
  if (path === '/premium') return 'premium_offer_view';
  if (path.startsWith('/premium/')) return 'premium_library_view';
  if (path === '/marks-recovery') return 'marks_recovery_view';
  if (path.startsWith('/tools/topics/')) return 'calculator_cluster_view';
  if (/^\/tools\/[^/]+$/.test(path)) return 'calculator_view';
  return null;
}

// Versioned PDF links and viewer links must be classified as PDF actions, not notes-page links.
export function isPdfResourceHref(href) {
  const path = String(href || '').split(/[?#]/)[0];
  return /^\/pdf-viewer\/?$/.test(path.replace(/^https?:\/\/[^/]+/i, '')) || /\.pdf$/i.test(path);
}
