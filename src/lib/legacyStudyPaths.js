// Known legacy student routes only; do not redirect unrelated missing URLs.
export const LEGACY_STUDY_PATHS = Object.freeze({
  '/practice/cbse/class-11/microeconomics/demand-important-questions': '/practice/cbse/class-11/microeconomics/theory-of-demand-important-questions',
  '/cbse/class-11/microeconomics/demand-notes': '/cbse/class-11/microeconomics/theory-of-demand-notes',
  '/practice/cbse/class-11/microeconomics/demand-mcqs': '/practice/cbse/class-11/microeconomics/theory-of-demand-mcqs',
  '/test-series': '/quizzes',
  '/exam-tomorrow': '/quizzes',
  '/exam-tomorrow/:chapterSlug': '/quizzes',
});
