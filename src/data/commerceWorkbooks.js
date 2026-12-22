// Only our published, original free workbooks are whitelisted for the viewer.
export const commerceWorkbooks = [
  {
    "key": "bst12",
    "classLevel": 12,
    "subject": "Business Studies",
    "title": "Business Studies · Free revision workbook",
    "file": "/downloads/commerce-workbooks/cbse-bst12-revision-workbook-2026-27.pdf",
    "mock": "/downloads/commerce-workbooks/cbse-bst12-practice-mock-2026-27.pdf",
    "pages": 25,
    "topics": 12
  },
  {
    "key": "bst11",
    "classLevel": 11,
    "subject": "Business Studies",
    "title": "Business Studies · Free revision workbook",
    "file": "/downloads/commerce-workbooks/cbse-bst11-revision-workbook-2026-27.pdf",
    "mock": "/downloads/commerce-workbooks/cbse-bst11-practice-mock-2026-27.pdf",
    "pages": 21,
    "topics": 10
  },
  {
    "key": "acc12",
    "classLevel": 12,
    "subject": "Accountancy",
    "title": "Accountancy · Free revision workbook",
    "file": "/downloads/commerce-workbooks/cbse-acc12-revision-workbook-2026-27.pdf",
    "mock": "/downloads/commerce-workbooks/cbse-acc12-practice-mock-2026-27.pdf",
    "pages": 23,
    "topics": 11
  },
  {
    "key": "acc11",
    "classLevel": 11,
    "subject": "Accountancy",
    "title": "Accountancy · Free revision workbook",
    "file": "/downloads/commerce-workbooks/cbse-acc11-revision-workbook-2026-27.pdf",
    "mock": "/downloads/commerce-workbooks/cbse-acc11-practice-mock-2026-27.pdf",
    "pages": 21,
    "topics": 10
  },
  {
    "key": "stats11",
    "classLevel": 11,
    "subject": "Economics",
    "title": "Statistics for Economics · Free revision workbook",
    "file": "/downloads/commerce-workbooks/cbse-stats11-revision-workbook-2026-27.pdf",
    "mock": "/downloads/commerce-workbooks/cbse-stats11-practice-mock-2026-27.pdf",
    "pages": 15,
    "topics": 7
  }
];
export const commerceWorkbookPdfPaths = new Set(commerceWorkbooks.flatMap(item => [item.file, item.mock]));
