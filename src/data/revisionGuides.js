// Original short guides, independent of the archived notebooks and PremiumBooks.
const chapters = [
 [
  11,
  1,
  "Introduction to Statistics",
  "/materials/cbse/class-11/stats-revision/01-introduction-to-statistics.pdf"
 ],
 [
  11,
  2,
  "Collection of Data",
  "/materials/cbse/class-11/stats-revision/02-collection-of-data.pdf"
 ],
 [
  11,
  3,
  "Organisation of Data",
  "/materials/cbse/class-11/stats-revision/03-organisation-of-data.pdf"
 ],
 [
  11,
  4,
  "Presentation of Data",
  "/materials/cbse/class-11/stats-revision/04-presentation-of-data.pdf"
 ],
 [
  11,
  5,
  "Measures of Central Tendency",
  "/materials/cbse/class-11/stats-revision/05-measures-of-central-tendency.pdf"
 ],
 [
  11,
  6,
  "Correlation",
  "/materials/cbse/class-11/stats-revision/06-correlation.pdf"
 ],
 [
  11,
  7,
  "Index Numbers",
  "/materials/cbse/class-11/stats-revision/07-index-numbers.pdf"
 ],
 [
  12,
  1,
  "Partnership Accounting Fundamentals",
  "/materials/cbse/class-12/accounts-revision/01-partnership-accounting-fundamentals.pdf"
 ],
 [
  12,
  2,
  "Goodwill and Its Valuation",
  "/materials/cbse/class-12/accounts-revision/02-goodwill-and-its-valuation.pdf"
 ],
 [
  12,
  3,
  "Change in Profit-Sharing Ratio",
  "/materials/cbse/class-12/accounts-revision/03-change-in-profit-sharing-ratio.pdf"
 ],
 [
  12,
  4,
  "Admission of a Partner",
  "/materials/cbse/class-12/accounts-revision/04-admission-of-a-partner.pdf"
 ],
 [
  12,
  5,
  "Retirement or Death of a Partner",
  "/materials/cbse/class-12/accounts-revision/05-retirement-or-death-of-a-partner.pdf"
 ],
 [
  12,
  6,
  "Dissolution of a Partnership Firm",
  "/materials/cbse/class-12/accounts-revision/06-dissolution-of-a-partnership-firm.pdf"
 ],
 [
  12,
  7,
  "Accounting for Share Capital",
  "/materials/cbse/class-12/accounts-revision/07-accounting-for-share-capital.pdf"
 ],
 [
  12,
  8,
  "Issue of Debentures",
  "/materials/cbse/class-12/accounts-revision/08-issue-of-debentures.pdf"
 ],
 [
  12,
  9,
  "Financial Statements of a Company",
  "/materials/cbse/class-12/accounts-revision/09-financial-statements-of-a-company.pdf"
 ],
 [
  12,
  10,
  "Comparative and Common-Size Statements",
  "/materials/cbse/class-12/accounts-revision/10-comparative-and-common-size-statements.pdf"
 ],
 [
  12,
  11,
  "Accounting Ratios",
  "/materials/cbse/class-12/accounts-revision/11-accounting-ratios.pdf"
 ],
 [
  12,
  12,
  "Cash Flow Statement",
  "/materials/cbse/class-12/accounts-revision/12-cash-flow-statement.pdf"
 ]
];

export const revisionPaths = {
  11: '/cbse-class-11-statistics-for-economics-notes',
  12: '/cbse-class-12-accountancy-notes',
};

export const revisionGuides = chapters.map(([classLevel, chapterNumber, title, pdf]) => {
  const group = classLevel === 11 ? 'Statistics for Economics' : 'Accountancy';
  return {
    id: 'note:revision-' + classLevel + '-' + chapterNumber,
    classLevel, chapterNumber, group, title, pdf, path: revisionPaths[classLevel] + '#chapter-' + chapterNumber, board: 'CBSE',
    subject: classLevel === 11 ? 'Economics' : 'Accountancy', medium: 'english',
    available: true, pages: 3, label: 'Quick revision · Worked example and answers',
    formatLabel: 'Revision ' + chapterNumber,
  };
});
