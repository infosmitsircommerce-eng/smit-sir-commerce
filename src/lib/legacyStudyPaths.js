// Exact historical calculator slugs (all destinations are existing, verified public pages).
export const LEGACY_CALCULATOR_PATHS = Object.freeze({
  "/tools/change-in-income-calculator": "/tools/multiplier-income-change-calculator",
  "/tools/inflation-impact-calculator": "/concept-lab",
  "/tools/gdp-gnp-ndp-nnp-calculator": "/tools/topics/national-income-gdp",
  "/tools/net-indirect-taxes-calculator": "/tools/net-indirect-tax-calculator",
  "/tools/national-income-calculator": "/tools/topics/national-income-gdp"
});

// Known legacy student routes only; do not redirect unrelated missing URLs.
export const LEGACY_STUDY_PATHS = Object.freeze({
  ...LEGACY_CALCULATOR_PATHS,
  '/practice/cbse/class-11/microeconomics/demand-important-questions': '/practice/cbse/class-11/microeconomics/theory-of-demand-important-questions',
  '/cbse/class-11/microeconomics/demand-notes': '/cbse/class-11/microeconomics/theory-of-demand-notes',
  '/practice/cbse/class-11/microeconomics/demand-mcqs': '/practice/cbse/class-11/microeconomics/theory-of-demand-mcqs',
  '/test-series': '/quizzes',
  '/commerce-city': '/study-material',
  '/exam-tomorrow': '/quizzes',
  '/exam-tomorrow/:chapterSlug': '/quizzes',
});

// Exact, retired public placeholders and historical aliases. Keep genuine resource routes.
export const RETIRED_PUBLIC_PATHS = Object.freeze({
  "/college-commerce": "/study-material",
  "/college-commerce/bcom": "/study-material",
  "/college-commerce/mcom": "/study-material",
  "/commerce-exams": "/net-gset-commerce",
  "/ugc-net-commerce": "/ugc-net-commerce-notes",
  "/gset-commerce": "/gset-commerce-code-17-notes",
  "/lectures": "/study-material",
  "/courses": "/study-material",
  "/live-classes": "/online-batch",
  "/parent-info": "/admissions-2027-28",
  "/commerce-learning": "/study-material"
});

export function isKnownStudyRedirect(pathname) {
  const path = pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  return Object.hasOwn(RETIRED_PUBLIC_PATHS, path) || Object.hasOwn(LEGACY_STUDY_PATHS, path) || /^\/exam-tomorrow\/[^/]+$/.test(path);
}
