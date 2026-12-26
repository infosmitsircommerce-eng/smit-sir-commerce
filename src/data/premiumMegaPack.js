export const PREMIUM_MEGA_PACK_ID = 'commerce-mega-699';

export const PREMIUM_MEGA_INCLUDED_PRODUCT_IDS = [
  'gseb-11-accountancy-part1',
  'cbse-12-accountancy',
  'cbse-12-business-studies',
  'gseb-12-economics',
  'cbse-12-economics',
  'cbse-11-microeconomics',
];

export const PREMIUM_MEGA_PACK = {
  id: PREMIUM_MEGA_PACK_ID,
  name: 'Complete Commerce — All Current Premium Resources',
  shortName: 'Complete Commerce',
  price: 999,
  board: 'CBSE + GSEB',
  classLevel: '11 & 12',
  subject: 'Commerce',
  accessPath: '/premium',
  previewPath: '/premium',
  badge: 'BEST VALUE',
  focus: 'One purchase for the complete Premium study ecosystem published on Smit Sir Commerce.',
};

export const PREMIUM_MEGA_SECTIONS = [
  {
    title: 'GSEB Std. 11 Accountancy — Part 1',
    meta: '720-page book catalogue · temporarily unavailable while files are restored',
    detail: 'Accounting formats, tables, worked numericals, chapter practice, MCQs and revision.',
    href: '/premium/accountancy',
  },
  {
    title: 'CBSE Class 12 Accountancy — Parts I & II',
    meta: '10 chapter catalogue · 521 planned pages; protected PDFs temporarily unavailable',
    detail: 'Partnership accounts, shares, debentures, financial statements, worked numericals, MCQs, cases and exam practice.',
    href: '/premium/cbse-12-accountancy',
  },
  {
    title: 'CBSE Class 12 Business Studies — Premium Master',
    meta: '12 chapter catalogue · protected Master PDFs temporarily unavailable',
    detail: 'Theory, case studies, MCQs, model answers and exam-writing guidance across the complete Class 12 Business Studies library.',
    href: '/premium/cbse-12-business-studies',
  },
  {
    title: 'GSEB Std. 12 Economics Premium',
    meta: '10 Premium revision PDFs · 117 pages',
    detail: 'Chapter-wise revision plus Hard + Extreme Premium Economics practice.',
    href: '/premium/economics?board=GSEB',
  },
  {
    title: 'CBSE Class 12 Economics Premium',
    meta: '18 chapter deep-dives · 360 concept explanations · 360 worked challenges',
    detail: 'Macroeconomics and Indian Economic Development with Hard + Extreme worked practice.',
    href: '/premium/economics?board=CBSE',
  },
  {
    title: 'CBSE Class 11 Microeconomics Premium',
    meta: '13 chapter deep-dives · 260 concept explanations · 260 worked challenges',
    detail: 'Concept-first Microeconomics learning with advanced solved practice.',
    href: '/premium/economics?board=CBSE',
  },
  {
    title: 'Extra Notes & Question Practice',
    meta: '34 locked chapter PDFs · 50 pages each · 1,700 pages',
    detail: 'Microeconomics, Business Studies and Accountancy chapter notes with guided examples, revision and question practice.',
    href: '/extras-notes',
  },
  {
    title: 'Premium MCQs, tests & exam practice',
    meta: 'Hard + Extreme questions, worked explanations and Pro-labelled tests',
    detail: 'Includes the Premium-gated quiz/test practice already published across the site.',
    href: '/quizzes',
  },
  {
    title: 'Premium study tools',
    meta: 'Exam Mode and other Premium-gated learning features',
    detail: 'Use the serious-practice tools connected to your Premium student account.',
    href: '/exam-mode',
  },
];
