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
  name: 'Complete Commerce — Published Premium Resources',
  shortName: 'Complete Commerce',
  price: 999,
  board: 'CBSE + GSEB',
  classLevel: '11 & 12',
  subject: 'Commerce',
  accessPath: '/premium',
  previewPath: '/premium',
  badge: 'BEST VALUE',
  focus: 'Access to the listed published Premium Economics guides, extra notes and advanced practice. SPCC packs are sold separately; unpublished Accountancy and Business Studies PDFs are not currently deliverable.',
};

export const PREMIUM_MEGA_SECTIONS = [
  {
    title: 'GSEB Std. 11 Accountancy — Part 1',
    status: 'preparing',
    meta: 'In preparation · protected PDFs unavailable',
    detail: 'Use the published free concept notes while the numerical library is prepared.',
    href: '/premium/accountancy',
  },
  {
    title: 'CBSE Class 12 Accountancy — Parts I & II',
    status: 'preparing',
    meta: 'In preparation · protected PDFs unavailable',
    detail: 'The free Financial Ratios web guide is available; its PDF is temporarily unavailable. The protected library is not currently deliverable.',
    href: '/premium/cbse-12-accountancy',
  },
  {
    title: 'CBSE Class 12 Business Studies — Premium Notebooks',
    status: 'preparing',
    meta: '2 free full chapters · 10 open for enquiries',
    detail: 'Read Principles of Management and Financial Management without signing in. No current checkout unlocks the remaining workbooks.',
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
    meta: '13 PremiumBooks PDFs · 515 pages · 260 concept explanations · 260 worked challenges',
    detail: 'Read Chapter 1 free. Chapters 2–13 include illustrated notes, worked examples, practice and solutions.',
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
