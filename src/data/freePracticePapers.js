import { commerceWorkbooks } from './commerceWorkbooks.js';

// Public practice PDFs are separate from chapter notes and retired workbooks.
// Keep every linked paper here so the verified homepage count covers the full set.
export const freePracticePapers = [
  {
    id: 'mock:commerce-2027-multi',
    boards: ['CBSE','GSEB'],
    classLevels: [11,12],
    subject: 'Commerce',
    title: '2027 Class 11 and 12 Commerce mini tests with worked answers',
    pdf: '/downloads/commerce-2027-mini-mocks.pdf',
    medium: 'English and Gujarati',
    marks: 6,
    sets: 6,
    pages: 13,
  },
  ...commerceWorkbooks.map(item => ({
    id: 'mock:' + item.key,
    board: 'CBSE',
    classLevel: item.classLevel,
    subject: item.subject,
    title: item.subject + ' — Class ' + item.classLevel + ' practice paper',
    pdf: item.mock,
    medium: 'english',
    marks: 40,
  })),
  {
    id: 'mock:economics11',
    board: 'CBSE',
    classLevel: 11,
    subject: 'Economics',
    title: 'Class 11 Economics — Statistics and Microeconomics practice paper',
    pdf: '/downloads/commerce-workbooks/cbse-economics-class-11-80-mark-practice-mock-2026-27.pdf',
    medium: 'english',
    marks: 80,
  },
  {
    id: 'mock:economics12',
    board: 'CBSE',
    classLevel: 12,
    subject: 'Economics',
    title: 'Class 12 Economics — Macroeconomics and Indian Economic Development practice paper',
    pdf: '/downloads/commerce-workbooks/cbse-economics-class-12-80-mark-practice-mock-2026-27.pdf',
    medium: 'english',
    marks: 80,
  },
];
