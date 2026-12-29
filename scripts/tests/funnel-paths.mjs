import assert from 'node:assert/strict';
import { funnelEventForPath, isMehsanaLanding, isPdfResourceHref } from '../../src/lib/funnelPath.js';

const cases = [
  ['/', 'funnel_home_view'],
  ['/study-material', 'funnel_notes_library_view'],
  ['/cbse-notes', 'funnel_notes_library_view'],
  ['/cbse/class-11/microeconomics-notes', 'funnel_subject_notes_view'],
  ['/cbse/class-11/microeconomics/concepts-of-cost-notes', 'funnel_chapter_open'],
  ['/cbse/class-11/microeconomics/supply-notes/', 'funnel_chapter_open'],
  ['/cbse/class-12/business-studies/controlling-notes.html', 'funnel_chapter_open'],
  ['/gseb/class-12/economics/population-notes', 'funnel_chapter_open'],
  ['/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-1-nature-and-significance-of-management-notes', 'funnel_chapter_open'],
  ['/gseb-class-11-accountancy-notes', 'funnel_subject_notes_view'],
  ['/cbse/class-12/business-studies-case-study-questions', null],
  ['/pdf-viewer', 'funnel_pdf_open'],
  ['/cbse-practice', 'funnel_practice_start'],
  ['/practice/cbse/class-11/microeconomics/concept-of-revenue-numericals', 'funnel_practice_start'],
  ['/daily-practice', 'funnel_practice_start'],
  ['/exam-mode', 'funnel_practice_start'],
  ['/cbse-pyq', 'funnel_exam_prep_view'],
  ['/commerce-coaching-mehsana', 'local_mehsana_landing_view'],
  ['/mehsana-commerce-student-resources.html', 'local_mehsana_landing_view'],
  ['/admissions-2027-28', 'local_mehsana_landing_view'],
  ['/book-demo', 'funnel_demo_open'],
  ['/demo-success', 'funnel_demo_success'],
  ['/premium', 'premium_offer_view'],
  ['/premium/accountancy', 'premium_library_view'],
  ['/premium/cbse-12-business-studies', 'premium_library_view'],
  ['/premium/economics', 'premium_library_view'],
  ['/marks-recovery', 'marks_recovery_view'],
  ['/tools/topics/national-income-gdp', 'calculator_cluster_view'],
  ['/tools/nfia-calculator', 'calculator_view'],
  ['/purchase-status', null],
  ['/admin', null],
  ['/unrelated/cbse/class-11/microeconomics-notes', null],
];
for (const [path, expected] of cases) assert.equal(funnelEventForPath(path), expected, path);
assert.equal(isMehsanaLanding('/admissions-2027-28'), true);
assert.equal(isMehsanaLanding('/mehsana-commerce-student-resources.html'), true);
assert.equal(isMehsanaLanding('/book-demo'), false);
console.log('Funnel path classification PASS — ' + (cases.length + 3) + ' assertions.');

for (const href of ['/materials/chapter-notes.pdf','/materials/chapter-notes.pdf?v=20261229','/materials/chapter.PDF#page=2','/pdf-viewer?file=x']) assert.equal(isPdfResourceHref(href), true, href);
for (const href of ['/study-material?search=pdf','/chapter-notes','/chapter-notes?file=example.pdf']) assert.equal(isPdfResourceHref(href), false, href);
console.log('Versioned PDF link classification PASS — 7 assertions.');
