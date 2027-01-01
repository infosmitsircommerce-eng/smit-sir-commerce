import { bstCollection, bstChapter } from './bstNotebook2026.js';
import { acc11Hub, acc11Chapters } from './cbse11AccountancyNotebook.js';
import { isRetiredNotebookPdf, notebookUpdateNotice } from './retiredNotebookPdfs.js';
const SITE_URL = 'https://www.smitsircommerce.in';

export const seoHubs = [
  {
    id: 'class-12-business-studies',
    path: '/cbse/class-12/business-studies-notes',
    classLevel: 12,
    subject: 'Business Studies',
    subjectSlug: 'business-studies',
    label: 'Class 12 Business Studies',
    seoTitle: 'Free CBSE Class 12 Business Studies Notes PDF',
    ...bstCollection,
  },
  {
    id: 'class-11-microeconomics',
    path: '/cbse/class-11/microeconomics-notes',
    classLevel: 11,
    subject: 'Economics',
    subjectSlug: 'microeconomics',
    label: 'Class 11 Microeconomics',
    seoTitle: 'Free CBSE Class 11 Microeconomics Notes PDF',
    description: 'View and download free chapter-wise CBSE Class 11 Microeconomics notes PDFs with concepts, diagrams, numericals and exam-focused revision.',
    intro: 'Start from the basics with 13 newly updated notebook-style chapters. Read simple explanations, clearly labelled diagrams and worked examples, then practise the questions. Open or download each chapter free — no sign-in or payment required.',
  },
  {
    id: 'class-12-macroeconomics',
    path: '/cbse/class-12/macroeconomics-notes',
    classLevel: 12,
    subject: 'Economics',
    subjectSlug: 'macroeconomics',
    label: 'Class 12 Macroeconomics',
    seoTitle: 'Free CBSE Class 12 Macroeconomics Notes PDF',
    description: 'View and download free CBSE Class 12 Macroeconomics chapter-wise notes PDFs prepared for concept clarity and board exam revision.',
    intro: 'Six free notebooks cover 12 chapters. Start with the introduction or choose a topic below. Each PDF includes worked examples, quick checks and practice questions with answers.',
  },  {
  "id": "class-12-indian-economic-development",
  "path": "/cbse/class-12/indian-economic-development-notes",
  "classLevel": 12,
  "subject": "Economics",
  "subjectSlug": "indian-economic-development",
  "label": "Class 12 Indian Economic Development",
  "seoTitle": "Free CBSE Class 12 Indian Economic Development Notes PDF",
  "description": "Free CBSE Class 12 Indian Economic Development notes for 2026–27. Get the 91-page notebook or eight PDFs with examples, charts and solved questions.",
  "intro": "Study Part B of CBSE Class 12 Economics with the complete notebook or eight topic PDFs. Each topic includes worked examples, quick checks and practice questions with answers.",
  "fullNotebook": {
    "id": "note:cbse-12-ied-complete",
    "title": "Indian Economic Development · Complete notebook",
    "pdf": "/materials/class-12/economics/ied-2026/indian-economic-development-complete-notebook.pdf",
    "pages": 91,
    "label": "All 13 book chapters, including Poverty and Infrastructure as extra reading."
  },
  "units": [
    { "number": 6, "title": "Development and economic reforms", "marks": 12 },
    { "number": 7, "title": "Challenges facing the Indian economy", "marks": 20 },
    { "number": 8, "title": "India and its neighbours", "marks": 8 }
  ]
},
{
  "id": "class-11-business-studies",
  "path": "/cbse/class-11/business-studies-notes",
  "classLevel": 11,
  "subject": "Business Studies",
  "subjectSlug": "business-studies",
  "label": "Class 11 Business Studies",
  "seoTitle": "Free CBSE Class 11 Business Studies Notes PDF",
  "description": "Download 11 free detailed CBSE Class 11 Business Studies notebook-style chapter PDFs, with simple explanations, examples, concept maps and exam practice.",
  "intro": "Study all 11 NCERT chapters in the detailed notebook edition, with simple English, practical examples, concept maps and exam questions. The 11 chapters cover the 10 CBSE theory units, including Formation of a Company separately. Open or download each PDF free without signing in."
},
  acc11Hub,
];

const hubById = Object.fromEntries(seoHubs.map((hub) => [hub.id, hub]));

function makeMaterial({
  hubId,
  chapterNumber,
  notebook,
  slug,
  chapter,
  pages,
  fileUrl,
  seoTitle,
  summary,
  keyTopics,
  examFocus,
  gscTitle,
  gscDescription,
  gscH1,
  gscIntro,
  updated = '2026-08-31',
  quizId,
  quizIds,
  unit,
  questions,
  mcqs,
  practiceNote,
  sources,
}) {
  const hub = hubById[hubId];
  const subjectKeyword = hub.subjectSlug === 'accountancy'
    ? 'Accountancy'
    : hub.subjectSlug === 'business-studies'
    ? 'Business Studies'
    : hub.subjectSlug === 'microeconomics'
      ? 'Microeconomics'
      : hub.subjectSlug === 'indian-economic-development'
        ? 'Indian Economic Development'
        : 'Macroeconomics';
  const seoPath = `/cbse/class-${hub.classLevel}/${hub.subjectSlug}/${slug}-notes`;
  return {
    id: `${hubId}-chapter-${String(chapterNumber).padStart(2, '0')}`,
    title: `${notebook && !notebook.group ? 'Topic' : 'Chapter'} ${chapterNumber} - ${chapter}`,
    ...(notebook ? { notebook } : {}),
    chapter,
    chapterNumber,
    subject: hub.subject,
    subjectLabel: hub.label,
    board: 'CBSE',
    class_level: hub.classLevel,
    type: 'PDF Notes',
    pages,
    is_free: true,
    file_url: fileUrl,
    available: !isRetiredNotebookPdf(fileUrl),
    seo_path: seoPath,
    hub_path: hub.path,
    hubId,
    seoTitle: seoTitle
      ? `CBSE ${seoTitle}`
      : `CBSE Class ${hub.classLevel} ${subjectKeyword} Chapter ${chapterNumber} ${chapter} Notes PDF`,
    description: `Free CBSE Class ${hub.classLevel} ${subjectKeyword} Chapter ${chapterNumber} ${chapter} notes PDF. View online or download chapter-wise notes with key concepts, questions, MCQs and exam revision.`,
    summary,
    keyTopics,
    examFocus,
    gscTitle,
    gscDescription,
    gscH1,
    gscIntro,
    updated,
    quizId,
    quizIds,
    unit,
    questions,
    mcqs,
    practiceNote,
    sources,
  };
}

export const seoMaterials = [
  makeMaterial({
  "hubId": "class-11-business-studies",
  "chapterNumber": 1,
  "slug": "business-trade-and-commerce",
  "chapter": "Business, Trade and Commerce",
  "pages": 32,
  "fileUrl": "/materials/cbse/class-11/business-studies/01-business-trade-and-commerce.pdf",
  "summary": "Study Business, Trade and Commerce from the basics with simple explanations, practical examples, visual concept maps and exam practice.",
  "keyTopics": [
    "History of Indian trade and commerce",
    "Economic and non-economic activities",
    "Business, profession and employment",
    "Objectives, industry and commerce",
    "Business risk"
  ],
  "examFocus": [
    "Explain history of indian trade and commerce using a practical business example.",
    "Revise economic and non-economic activities and practise the chapter questions."
  ],
  "updated": "2026-12-24",
  "unit": 1
}),
  makeMaterial({
  "hubId": "class-11-business-studies",
  "chapterNumber": 2,
  "slug": "forms-of-business-organisation",
  "chapter": "Forms of Business Organisation",
  "pages": 28,
  "fileUrl": "/materials/cbse/class-11/business-studies/02-forms-of-business-organisation.pdf",
  "summary": "Study Forms of Business Organisation from the basics with simple explanations, practical examples, visual concept maps and exam practice.",
  "keyTopics": [
    "Sole proprietorship and joint Hindu family business",
    "Partnership and types of partners",
    "Cooperative societies",
    "Joint stock companies and choice of organisation"
  ],
  "examFocus": [
    "Explain sole proprietorship and joint hindu family business using a practical business example.",
    "Revise partnership and types of partners and practise the chapter questions."
  ],
  "updated": "2026-12-24",
  "unit": 2
}),
  makeMaterial({
  "hubId": "class-11-business-studies",
  "chapterNumber": 3,
  "slug": "private-public-and-global-enterprises",
  "chapter": "Private, Public and Global Enterprises",
  "pages": 21,
  "fileUrl": "/materials/cbse/class-11/business-studies/03-private-public-and-global-enterprises.pdf",
  "summary": "Study Private, Public and Global Enterprises from the basics with simple explanations, practical examples, visual concept maps and exam practice.",
  "keyTopics": [
    "Private and public sectors",
    "Departmental undertakings",
    "Statutory corporations and government companies",
    "Global enterprises, joint ventures and PPP"
  ],
  "examFocus": [
    "Explain private and public sectors using a practical business example.",
    "Revise departmental undertakings and practise the chapter questions."
  ],
  "updated": "2026-12-24",
  "unit": 3
}),
  makeMaterial({
  "hubId": "class-11-business-studies",
  "chapterNumber": 4,
  "slug": "business-services",
  "chapter": "Business Services",
  "pages": 27,
  "fileUrl": "/materials/cbse/class-11/business-studies/04-business-services.pdf",
  "summary": "Study Business Services from the basics with simple explanations, practical examples, visual concept maps and exam practice.",
  "keyTopics": [
    "Nature and types of services",
    "Banking and digital payments",
    "Principles and types of insurance",
    "Postal and communication services"
  ],
  "examFocus": [
    "Explain nature and types of services using a practical business example.",
    "Revise banking and digital payments and practise the chapter questions."
  ],
  "updated": "2026-12-24",
  "unit": 4
}),
  makeMaterial({
  "hubId": "class-11-business-studies",
  "chapterNumber": 5,
  "slug": "emerging-modes-of-business",
  "chapter": "Emerging Modes of Business",
  "pages": 18,
  "fileUrl": "/materials/cbse/class-11/business-studies/05-emerging-modes-of-business.pdf",
  "summary": "Study Emerging Modes of Business from the basics with simple explanations, practical examples, visual concept maps and exam practice.",
  "keyTopics": [
    "E-business and its scope",
    "Traditional business versus e-business",
    "Online transactions, benefits and limitations",
    "Outsourcing"
  ],
  "examFocus": [
    "Explain e-business and its scope using a practical business example.",
    "Revise traditional business versus e-business and practise the chapter questions."
  ],
  "updated": "2026-12-24",
  "unit": 5
}),
  makeMaterial({
  "hubId": "class-11-business-studies",
  "chapterNumber": 6,
  "slug": "social-responsibilities-and-business-ethics",
  "chapter": "Social Responsibilities and Business Ethics",
  "pages": 23,
  "fileUrl": "/materials/cbse/class-11/business-studies/06-social-responsibilities-and-business-ethics.pdf",
  "summary": "Study Social Responsibilities and Business Ethics from the basics with simple explanations, practical examples, visual concept maps and exam practice.",
  "keyTopics": [
    "Social responsibility of business",
    "Stakeholders and their interests",
    "Environmental protection",
    "Business ethics"
  ],
  "examFocus": [
    "Explain social responsibility of business using a practical business example.",
    "Revise stakeholders and their interests and practise the chapter questions."
  ],
  "updated": "2026-12-24",
  "unit": 6
}),
  makeMaterial({
  "hubId": "class-11-business-studies",
  "chapterNumber": 7,
  "slug": "formation-of-a-company",
  "chapter": "Formation of a Company",
  "pages": 19,
  "fileUrl": "/materials/cbse/class-11/business-studies/07-formation-of-a-company.pdf",
  "summary": "Study Formation of a Company from the basics with simple explanations, practical examples, visual concept maps and exam practice.",
  "keyTopics": [
    "Promotion and feasibility",
    "Incorporation",
    "Memorandum and articles of association",
    "Capital subscription and commencement"
  ],
  "examFocus": [
    "Explain promotion and feasibility using a practical business example.",
    "Revise incorporation and practise the chapter questions."
  ],
  "updated": "2026-12-24",
  "unit": 2
}),
  makeMaterial({
  "hubId": "class-11-business-studies",
  "chapterNumber": 8,
  "slug": "sources-of-business-finance",
  "chapter": "Sources of Business Finance",
  "pages": 27,
  "fileUrl": "/materials/cbse/class-11/business-studies/08-sources-of-business-finance.pdf",
  "summary": "Study Sources of Business Finance from the basics with simple explanations, practical examples, visual concept maps and exam practice.",
  "keyTopics": [
    "Need and types of finance",
    "Owners' funds and borrowed funds",
    "Shares, debentures and retained earnings",
    "Factors affecting choice of finance"
  ],
  "examFocus": [
    "Explain need and types of finance using a practical business example.",
    "Revise owners' funds and borrowed funds and practise the chapter questions."
  ],
  "updated": "2026-12-24",
  "unit": 7
}),
  makeMaterial({
  "hubId": "class-11-business-studies",
  "chapterNumber": 9,
  "slug": "msme-and-business-entrepreneurship",
  "chapter": "MSME and Business Entrepreneurship",
  "pages": 24,
  "fileUrl": "/materials/cbse/class-11/business-studies/09-msme-and-business-entrepreneurship.pdf",
  "summary": "Study MSME and Business Entrepreneurship from the basics with simple explanations, practical examples, visual concept maps and exam practice.",
  "keyTopics": [
    "Entrepreneurship development",
    "MSME classification and role",
    "Intellectual property rights",
    "Institutional support for small business"
  ],
  "examFocus": [
    "Explain entrepreneurship development using a practical business example.",
    "Revise msme classification and role and practise the chapter questions."
  ],
  "updated": "2026-12-24",
  "unit": 8
}),
  makeMaterial({
  "hubId": "class-11-business-studies",
  "chapterNumber": 10,
  "slug": "internal-trade",
  "chapter": "Internal Trade",
  "pages": 26,
  "fileUrl": "/materials/cbse/class-11/business-studies/10-internal-trade.pdf",
  "summary": "Study Internal Trade from the basics with simple explanations, practical examples, visual concept maps and exam practice.",
  "keyTopics": [
    "Wholesale and retail trade",
    "Itinerant and fixed-shop retailers",
    "Large-scale retail formats",
    "Goods and Services Tax"
  ],
  "examFocus": [
    "Explain wholesale and retail trade using a practical business example.",
    "Revise itinerant and fixed-shop retailers and practise the chapter questions."
  ],
  "updated": "2026-12-24",
  "unit": 9
}),
  makeMaterial({
  "hubId": "class-11-business-studies",
  "chapterNumber": 11,
  "slug": "international-business",
  "chapter": "International Business",
  "pages": 29,
  "fileUrl": "/materials/cbse/class-11/business-studies/11-international-business.pdf",
  "summary": "Study International Business from the basics with simple explanations, practical examples, visual concept maps and exam practice.",
  "keyTopics": [
    "Domestic and international business",
    "Modes of entry and benefits",
    "Export and import procedures",
    "Trade documents and WTO"
  ],
  "examFocus": [
    "Explain domestic and international business using a practical business example.",
    "Revise modes of entry and benefits and practise the chapter questions."
  ],
  "updated": "2026-12-24",
  "unit": 10
}),
  makeMaterial({
    hubId: 'class-12-macroeconomics', chapterNumber: 1,
    slug: 'introduction-to-macroeconomics', chapter: 'Introduction to Macroeconomics', pages: 9,
    seoTitle: 'Introduction to Macroeconomics Notes — Class 12',
    fileUrl: '/materials/class-12/economics/macro-2026/chapter-01-introduction-to-macroeconomics.pdf',
    updated: '2026-12-27',
    summary: 'Chapter 1 introduces economy-wide questions. Compare micro and macro examples, meet the four sectors and see how one person’s spending becomes another person’s income.',
    keyTopics: ['Meaning and scope of macroeconomics', 'Difference between microeconomics and macroeconomics', 'Major sectors of an economy', 'Basic macroeconomic variables and aggregates'],
    examFocus: ['Use economy-wide examples when defining macroeconomics.', 'Learn the micro versus macro distinction with suitable examples.', 'Connect households, firms, government and the external sector through a circular-flow view.'],
  }),

  makeMaterial({
  "hubId": "class-12-macroeconomics",
  "chapterNumber": 2,
  "unit": 1,
  "slug": "national-income-and-related-aggregates",
  "chapter": "National Income and Related Aggregates",
  "pages": 28,
  "fileUrl": "/materials/class-12/economics/macro-2026/chapter-02-national-income-and-related-aggregates.pdf",
  "seoTitle": "Class 12 National Income and Related Aggregates Notes PDF",
  "summary": "Chapters 2–4 explain stocks and flows, circular flow, GDP and welfare. Follow worked examples for all three methods of measuring income and practise converting GDP to national income.",
  "keyTopics": [
    "Stocks, flows, goods and investment",
    "Circular flow and three methods",
    "GDP, GNP, NDP and NNP conversions",
    "Real GDP, GDP deflator and welfare"
  ],
  "examFocus": [
    "Avoid double counting intermediate goods.",
    "Subtract depreciation and net indirect taxes; add NFIA with its sign.",
    "Show each conversion step in numericals."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-macro-national-income",
  "questions": [
    {
      "question": "What is value added?",
      "answer": "It is output value minus intermediate consumption. For sales/output of Rs 250 and intermediate inputs of Rs 180, value added is Rs 70."
    },
    {
      "question": "How do you convert GDP at market price to national income?",
      "answer": "Subtract depreciation and net indirect taxes, then add NFIA. A negative NFIA reduces the result."
    }
  ],
  "mcqs": [
    {
      "question": "Which is a stock?",
      "options": [
        "Annual income",
        "Monthly spending",
        "Bank balance on 31 March",
        "Yearly investment"
      ],
      "answer": 2,
      "explanation": "A bank balance on one date is a stock."
    },
    {
      "question": "GDP MP = 1000, depreciation = 80, NIT = 100, NFIA = -20. Find NNP FC.",
      "options": [
        "800",
        "840",
        "1000",
        "1200"
      ],
      "answer": 0,
      "explanation": "1000 - 80 - 100 - 20 = 800."
    }
  ]
}),
  makeMaterial({
  "hubId": "class-12-macroeconomics",
  "chapterNumber": 3,
  "unit": 2,
  "slug": "money-and-banking",
  "chapter": "Money and Banking",
  "pages": 15,
  "fileUrl": "/materials/class-12/economics/macro-2026/chapter-03-money-and-banking.pdf",
  "seoTitle": "Class 12 Money and Banking Notes PDF",
  "summary": "Chapters 5–6 explain how money works and how banks create deposits. Follow the lending rounds and see how central bank policy affects credit.",
  "keyTopics": [
    "Functions of money and money supply",
    "Deposit multiplier",
    "Central bank roles",
    "CRR, SLR, repo, reverse repo and open market operations"
  ],
  "examFocus": [
    "Distinguish the reserve ratio from the multiplier.",
    "State the assumptions of the simple deposit model.",
    "Explain how tighter or easier credit affects spending."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-macro-money-banking",
  "questions": [
    {
      "question": "Why is money useful in exchange?",
      "answer": "Money removes the need for both traders to want what the other offers at the same time."
    },
    {
      "question": "Find the maximum total deposits from Rs 1,000 with a 20% reserve ratio.",
      "answer": "The simple multiplier is 1/0.20 = 5, so total deposits are Rs 5,000; additional deposits are Rs 4,000."
    }
  ],
  "mcqs": [
    {
      "question": "How does an RBI purchase of securities generally affect liquidity?",
      "options": [
        "Absorbs it",
        "Injects it",
        "Has no effect by definition",
        "Changes every banknote"
      ],
      "answer": 1,
      "explanation": "An open market purchase pays money into the banking system."
    },
    {
      "question": "If the reserve ratio is 25%, what is the simple multiplier?",
      "options": [
        "2",
        "2.5",
        "4",
        "25"
      ],
      "answer": 2,
      "explanation": "1 / 0.25 = 4 under the simplified assumptions."
    }
  ]
}),
  makeMaterial({
  "hubId": "class-12-macroeconomics",
  "chapterNumber": 4,
  "unit": 3,
  "slug": "determination-of-income-and-employment",
  "chapter": "Determination of Income and Employment",
  "pages": 24,
  "fileUrl": "/materials/class-12/economics/macro-2026/chapter-04-determination-of-income-and-employment.pdf",
  "seoTitle": "Class 12 Determination of Income and Employment Notes PDF",
  "summary": "Chapters 7–9 connect consumption and saving to equilibrium income. Read the graphs, calculate the multiplier and distinguish an output shortfall from a spending gap.",
  "keyTopics": [
    "AD, consumption and saving",
    "APC, APS, MPC and MPS",
    "Equilibrium output",
    "Investment multiplier and demand gaps"
  ],
  "examFocus": [
    "Use marginal rather than average propensity in the multiplier.",
    "Solve Y = C + I step by step.",
    "Match demand gaps with appropriate policy directions."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-macro-income-employment",
  "questions": [
    {
      "question": "How do you find equilibrium income if C = 100 + 0.8Y and I = 60?",
      "answer": "Y = 160 + 0.8Y, hence 0.2Y = 160 and Y = 800."
    },
    {
      "question": "What is deficient demand?",
      "answer": "Planned demand at full-employment output falls short of that output; firms may cut production and employment."
    }
  ],
  "mcqs": [
    {
      "question": "If MPC = 0.75, what is the multiplier?",
      "options": [
        "0.25",
        "1.33",
        "3",
        "4"
      ],
      "answer": 3,
      "explanation": "MPS = 0.25, so k = 1/0.25 = 4."
    },
    {
      "question": "Which measure can correct deficient demand in the simple model?",
      "options": [
        "Reduce government spending",
        "Increase government spending",
        "Raise all taxes",
        "Tighten credit"
      ],
      "answer": 1,
      "explanation": "Higher government spending increases aggregate demand."
    }
  ]
}),
  makeMaterial({
  "hubId": "class-12-macroeconomics",
  "chapterNumber": 5,
  "unit": 4,
  "slug": "government-budget-and-the-economy",
  "chapter": "Government Budget and the Economy",
  "pages": 11,
  "fileUrl": "/materials/class-12/economics/macro-2026/chapter-05-government-budget-and-the-economy.pdf",
  "seoTitle": "Class 12 Government Budget and the Economy Notes PDF",
  "summary": "Chapter 10 explains how the government raises and spends money. Classify receipts and expenditure, then calculate revenue, fiscal and primary deficits from one budget.",
  "keyTopics": [
    "Government budget objectives",
    "Revenue and capital receipts",
    "Revenue and capital expenditure",
    "Revenue, fiscal and primary deficits"
  ],
  "examFocus": [
    "Do not count borrowing as non-debt receipts.",
    "Separate interest from principal repayment.",
    "Write the formula before substituting figures."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-macro-government-budget",
  "questions": [
    {
      "question": "Why is loan recovery a capital receipt?",
      "answer": "It reduces the government's financial assets, rather than creating revenue."
    },
    {
      "question": "What is primary deficit if fiscal deficit is 200 and interest payments are 60?",
      "answer": "Primary deficit = fiscal deficit minus interest payments = 140."
    }
  ],
  "mcqs": [
    {
      "question": "Which is capital expenditure?",
      "options": [
        "Teacher salary",
        "Pension",
        "Interest payment",
        "Building a public road"
      ],
      "answer": 3,
      "explanation": "A road creates a government asset."
    },
    {
      "question": "Which receipt is excluded when calculating fiscal deficit?",
      "options": [
        "Tax",
        "Fees",
        "Borrowing",
        "Loan recovery"
      ],
      "answer": 2,
      "explanation": "Fiscal deficit measures financing requirements, so borrowings are excluded from receipts."
    }
  ]
}),
  makeMaterial({
  "hubId": "class-12-macroeconomics",
  "chapterNumber": 6,
  "unit": 5,
  "slug": "balance-of-payments",
  "chapter": "Balance of Payments and Foreign Exchange",
  "pages": 16,
  "fileUrl": "/materials/class-12/economics/macro-2026/chapter-06-balance-of-payments-and-foreign-exchange.pdf",
  "seoTitle": "Class 12 Balance of Payments and Foreign Exchange Notes PDF",
  "summary": "Chapters 11–12 explain how the rupee price of a dollar changes. Read the exchange rate graph and record imports, interest and loan repayments in the balance of payments.",
  "keyTopics": [
    "Current and capital accounts",
    "Trade balance and BoP financing",
    "Exchange rate demand and supply",
    "Fixed, flexible and managed floating rates"
  ],
  "examFocus": [
    "Distinguish the goods trade balance from current account balance.",
    "State the currency quotation before interpreting appreciation.",
    "Separate depreciation from official devaluation."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-macro-bop",
  "questions": [
    {
      "question": "What happens when the dollar rate rises from Rs 80 to Rs 84?",
      "answer": "A dollar costs more rupees, so the rupee has depreciated in a flexible rate system."
    },
    {
      "question": "Can a country have a trade deficit and a current account surplus?",
      "answer": "Yes. Net services, income and transfers may more than offset the goods trade deficit."
    }
  ],
  "mcqs": [
    {
      "question": "Which is generally a current account credit?",
      "options": [
        "Goods imported",
        "Foreign loan repayment",
        "Goods exported",
        "Purchase of foreign shares"
      ],
      "answer": 2,
      "explanation": "Exports of goods are current account credits."
    },
    {
      "question": "With supply unchanged, greater demand for dollars tends to do what?",
      "options": [
        "Lower rupees per dollar",
        "Raise rupees per dollar",
        "Fix the exchange rate",
        "Remove all imports"
      ],
      "answer": 1,
      "explanation": "Higher demand raises the price of dollars in the simple flexible market."
    }
  ]
}),


  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 1,
    ...bstChapter(1),
    slug: 'nature-and-significance-of-management', chapter: 'Nature and Significance of Management',
    seoTitle: 'Nature of Management Notes — Class 12 BST',
    keyTopics: ['Meaning, objectives and importance of management', 'Effectiveness and efficiency', 'Levels and functions of management', 'Management as art, science and profession', 'Coordination as the essence of management'],
    examFocus: ['Differentiate effectiveness from efficiency with an example.', 'Prepare the art-science-profession comparison in a structured format.', 'Explain why coordination is continuous and all-pervasive.'],
  }),
  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 2,
    ...bstChapter(2),
    slug: 'principles-of-management', chapter: 'Principles of Management',
    keyTopics: ['Nature and significance of management principles', 'Fayol’s 14 principles of management', 'Taylor’s scientific management principles', 'Techniques of scientific management', 'Fayol and Taylor comparison'],
    examFocus: ['Identify the principle hidden in a business situation.', 'Do not confuse unity of command with unity of direction.', 'Revise functional foremanship and differential piece wage system carefully.'],
  }),
  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 3,
    ...bstChapter(3),
    slug: 'business-environment', chapter: 'Business Environment',
    gscTitle: 'Business Environment Class 12 Notes PDF (Chapter 3)',
    gscDescription: 'Download free CBSE Business Environment Class 12 notes PDF for Chapter 3, with dimensions, importance, LPG reforms, questions and MCQs.',
    gscH1: 'Business Environment Class 12 Notes PDF — CBSE Chapter 3',
    keyTopics: ['Meaning and features of business environment', 'Importance of environmental understanding', 'Economic, social, technological, political and legal dimensions', 'Demonetisation and changing business conditions', 'Liberalisation, privatisation and globalisation'],
    examFocus: ['Classify examples under the correct environmental dimension.', 'Link environmental change with business opportunity or threat.', 'Prepare the impact of government policy changes on business and industry.'],
  }),
  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 4,
    ...bstChapter(4),
    slug: 'planning', chapter: 'Planning',
    keyTopics: ['Meaning, features and importance of planning', 'Limitations of planning', 'Steps in the planning process', 'Objectives, strategy, policy and procedure', 'Method, rule, programme and budget'],
    examFocus: ['Write planning steps in the correct sequence.', 'Distinguish policy, procedure, method and rule.', 'Support limitations such as rigidity and uncertain environments with examples.'],
  }),
  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 5,
    ...bstChapter(5),
    slug: 'organising', chapter: 'Organising',
    keyTopics: ['Meaning, importance and process of organising', 'Functional and divisional structures', 'Formal and informal organisation', 'Delegation: authority, responsibility and accountability', 'Decentralisation and its importance'],
    examFocus: ['Compare functional and divisional structures using suitable bases.', 'Remember the relationship among authority, responsibility and accountability.', 'Differentiate delegation from decentralisation.'],
  }),
  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 6,
    ...bstChapter(6),
    slug: 'staffing', chapter: 'Staffing',
    keyTopics: ['Meaning and importance of staffing', 'Staffing process and human resource management', 'Internal and external recruitment sources', 'Selection process', 'Training, development and training methods'],
    examFocus: ['Distinguish recruitment from selection.', 'Learn the selection steps in sequence.', 'Compare on-the-job and off-the-job training methods with examples.'],
  }),
  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 7,
    ...bstChapter(7),
    slug: 'directing', chapter: 'Directing',
    keyTopics: ['Meaning, features and importance of directing', 'Supervision and the role of a supervisor', 'Motivation and Maslow’s need hierarchy', 'Leadership styles and qualities', 'Communication process and barriers'],
    examFocus: ['Identify financial and non-financial incentives in case studies.', 'Learn each element of the communication process.', 'Suggest appropriate remedies for semantic, psychological, organisational and personal barriers.'],
  }),
  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 8,
    ...bstChapter(8),
    slug: 'controlling', chapter: 'Controlling',
    gscTitle: 'Controlling Class 12 Notes PDF | CBSE Business Studies',
    gscDescription: 'Download free Controlling Class 12 notes PDF for CBSE Business Studies Chapter 8, including the process, planning relationship, questions and MCQs.',
    gscH1: 'Controlling Class 12 Notes PDF — Free CBSE Chapter 8',
    keyTopics: ['Meaning, nature and importance of controlling', 'Relationship between planning and controlling', 'Steps in the controlling process', 'Critical point control and management by exception', 'Corrective action'],
    examFocus: ['Present the controlling steps in the correct order.', 'Explain planning and controlling as inseparable twins.', 'Apply management by exception to performance deviations.'],
  }),
  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 9,
    ...bstChapter(9),
    slug: 'financial-management', chapter: 'Financial Management',
    keyTopics: ['Objectives and role of financial management', 'Investment, financing and dividend decisions', 'Financial planning', 'Capital structure and its factors', 'Fixed and working capital requirements'],
    examFocus: ['Classify decisions as investment, financing or dividend decisions.', 'Connect risk, cost and control with capital structure choices.', 'Differentiate factors affecting fixed capital and working capital.'],
  }),
  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 10,
    ...bstChapter(10),
    slug: 'financial-markets', chapter: 'Financial Markets',
    keyTopics: ['Functions and types of financial markets', 'Money market instruments', 'Primary and secondary capital markets', 'Stock exchange and trading procedure', 'Objectives and functions of SEBI'],
    examFocus: ['Differentiate money market and capital market.', 'Match treasury bills, commercial paper and certificates of deposit with their features.', 'Learn the demat-based stock exchange trading steps.'],
  }),
  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 11,
    ...bstChapter(11),
    slug: 'marketing-management', chapter: 'Marketing Management',
    keyTopics: ['Meaning, functions and philosophies of marketing', 'Marketing mix: product, price, place and promotion', 'Branding, packaging and labelling', 'Advertising, personal selling, sales promotion and public relations', 'Channels of distribution and physical distribution'],
    examFocus: ['Identify the marketing philosophy used in a situation.', 'Differentiate selling from marketing.', 'Recognise branding, packaging, labelling and promotion decisions in case studies.'],
  }),
  makeMaterial({
    hubId: 'class-12-business-studies', chapterNumber: 12,
    ...bstChapter(12),
    slug: 'consumer-protection', chapter: 'Consumer Protection',
    keyTopics: ['Importance of consumer protection', 'Consumer rights and responsibilities', 'Who can file a consumer complaint', 'Redressal agencies and remedies', 'Role of consumer organisations and NGOs'],
    examFocus: ['Identify the violated consumer right from the facts of a case.', 'Know the appropriate relief that may be granted.', 'Revise responsibilities alongside rights for balanced answers.'],
  }),

  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 1,
    slug: 'economics-and-economy', chapter: 'Economics and Economy', pages: 17,
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-01-economics-and-economy.pdf',
    gscTitle: 'Economics and Economy Class 11 Notes PDF — Economics Chapter 1',
    gscDescription: 'Free Economics and Economy Class 11 notes PDF for CBSE Economics Chapter 1. Revise scarcity, choice, opportunity cost, economic activities, micro vs macro and types of economy.',
    gscH1: 'Economics and Economy Class 11 Notes PDF — Chapter 1',
    gscIntro: 'This Economics and Economy Class 11 notes page is built for CBSE Economics Chapter 1 revision. Start with scarcity, choice and opportunity cost, then revise economic activities, microeconomics versus macroeconomics and market, planned and mixed economies.',
    updated: '2026-12-24',
    summary: 'Economics and Economy introduces scarcity, choice and the allocation of limited resources. These notes establish the basic language of microeconomics and explain how economic activities and different types of economies are organised.',
    keyTopics: ['Meaning and scope of economics', 'Scarcity, choice and opportunity cost', 'Economic and non-economic activities', 'Microeconomics and macroeconomics', 'Market, planned and mixed economies'],
    examFocus: ['Use scarcity and alternative uses when explaining an economic problem.', 'Differentiate positive and normative ideas where applicable.', 'Support types of economies with simple examples.'],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 2,
    slug: 'central-problems-of-economy', chapter: 'Central Problems of an Economy', pages: 27,
    updated: '2026-12-24',
    seoTitle: 'Central Problems Notes — Class 11 Economics',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-02-central-problems-of-economy.pdf',
    summary: 'The Central Problems of an Economy arise because resources are scarce while wants are unlimited. This chapter explains what, how and for whom to produce and uses the production possibility curve to show choice, efficiency and opportunity cost.',
    keyTopics: ['What, how and for whom to produce', 'Production possibility curve and schedule', 'Opportunity cost and marginal opportunity cost', 'Efficient, inefficient and unattainable combinations', 'Shifts and rotations of the PPC'],
    examFocus: ['Draw and label the PPC accurately.', 'Explain movement versus shift using the correct cause.', 'Practise marginal opportunity cost calculations from a schedule.'],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 3,
    slug: 'consumers-equilibrium-utility-analysis', chapter: "Consumer's Equilibrium — Utility Analysis", pages: 30,
    updated: '2026-12-24',
    seoTitle: 'Consumer Equilibrium Utility Notes — Class 11',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-03-consumers-equilibrium-utility.pdf',
    summary: 'Utility Analysis explains how a consumer allocates limited income to obtain maximum satisfaction. The notes cover total and marginal utility, the law of diminishing marginal utility and equilibrium conditions for one and two commodities.',
    keyTopics: ['Meaning and measurement of utility', 'Total utility and marginal utility relationship', 'Law of diminishing marginal utility', 'Consumer equilibrium for one commodity', 'Equilibrium for two commodities and equi-marginal utility'],
    examFocus: ['Interpret TU and MU schedules correctly.', 'State both equilibrium conditions, including the falling-MU condition.', 'Practise numerical questions using MUx/Px and MUy/Py.'],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 4,
    slug: 'indifference-curve-analysis', chapter: "Consumer's Equilibrium — Indifference Curve Analysis", pages: 38,
    updated: '2026-12-24',
    seoTitle: 'Indifference Curve Notes — Class 11 Economics',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-04-indifference-curve-analysis.pdf',
    summary: 'Indifference Curve Analysis studies consumer choice without measuring satisfaction in numerical units. These notes explain preferences, indifference curves, marginal rate of substitution, the budget line and equilibrium through tangency.',
    keyTopics: ['Preferences and indifference sets', 'Indifference curve and indifference map', 'Properties of indifference curves', 'Budget set and budget line', 'Consumer equilibrium using MRS and price ratio'],
    examFocus: ['Draw convex indifference curves and explain their slope.', 'Show changes in the budget line caused by income or price.', 'State the tangency and convexity conditions together.'],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 5,
    slug: 'theory-of-demand', chapter: 'Theory of Demand', pages: 37,
    updated: '2026-12-28',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-05-theory-of-demand.pdf',
    summary: "Demand refers to the willingness and ability to buy a good at different prices during a stated period. The law of demand describes an inverse relationship between own price and quantity demanded, other things unchanged. A change in the good’s own price causes movement along an unchanged demand curve; income, tastes and related-goods prices can shift the curve.",
    keyTopics: ['Meaning and determinants of demand', 'Individual and market demand schedules', 'Law of demand and its assumptions', 'Movement along and shift of the demand curve', 'Normal, inferior, substitute and complementary goods'],
    examFocus: ["State willingness, ability, price and period when defining demand.","Use ceteris paribus: income, tastes, prices of related goods and other determinants are held constant.","Distinguish extension and contraction from increase and decrease in demand.","Classify a good as normal or inferior using the response to income; distinguish substitutes from complements."],
    gscTitle: "Theory of Demand Class 11 Notes PDF",
    gscDescription: "Free CBSE Class 11 demand notes: law and assumptions, determinants, individual and market demand, movement versus shift, solved examples and MCQs.",
    practiceNote: 'Original practice questions and worked answers, not official CBSE board questions. Use the current CBSE Economics syllabus and prescribed textbook to check exam scope.',
    sources: [{ label: 'CBSE Economics syllabus 2026–27', url: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf#page=3' }],
    questions: [
      {
        "question": "Why do price and quantity demanded normally move in opposite directions?",
        "answer": "With other determinants unchanged, a price fall makes a good cheaper relative to alternatives (substitution effect) and raises the purchasing power of given money income. For a normal good these effects support increased purchases. The law describes the usual inverse relationship, not an unconditional claim for every possible good."
      },
      {
        "question": "What are the assumptions of the law of demand?",
        "answer": "Keep the consumer’s money income, tastes and preferences, prices of substitutes and complements, expectations and other relevant demand determinants unchanged. Compare the same good, buyer or market and time period. Only its own price changes in the comparison."
      },
      {
        "question": "A notebook costs ₹40 and students demand 80 each week. Its price falls to ₹30 and demand rises to 110, with everything else fixed. Identify the change.",
        "answer": "This is an extension of quantity demanded, shown by moving downward along the same demand curve. It is not a rightward shift of the demand curve, because only own price changed."
      },
      {
        "question": "At ₹20, buyer A demands 7 pens and buyer B demands 5 pens per week. At ₹30 they demand 4 and 3. Obtain market demand.",
        "answer": "At ₹20, market quantity demanded is 7 + 5 = 12 pens per week. At ₹30, it is 4 + 3 = 7 pens per week. Add individual quantities at each common price and for the same period."
      },
      {
        "question": "Differentiate an inferior good from a Giffen good.",
        "answer": "An inferior good has demand that falls when income rises, other things unchanged. A Giffen good is an unusual inferior good for which the negative income effect of a price increase outweighs the substitution effect, leading to more quantity demanded at the higher price. Not every inferior good is Giffen."
      }
    ],
    mcqs: [
      {
        "question": "Which condition is essential for a movement along one demand curve?",
        "options": [
          "Change in tastes",
          "Change in own price only",
          "Change in income only",
          "Change in market population"
        ],
        "answer": 1,
        "explanation": "Own price changes quantity demanded; changing other determinants may shift demand."
      },
      {
        "question": "If tea and coffee are substitutes, a rise in the price of coffee generally makes demand for tea:",
        "options": [
          "Increase",
          "Decrease",
          "Necessarily zero",
          "Stay fixed by definition"
        ],
        "answer": 0,
        "explanation": "Consumers tend to switch toward the relatively cheaper substitute, other things unchanged."
      },
      {
        "question": "If income increases and demand for a good falls, the good is:",
        "options": [
          "Normal",
          "Always Giffen",
          "Inferior",
          "A complement"
        ],
        "answer": 2,
        "explanation": "An inferior good is defined by a negative response to income, not an upward-sloping demand curve."
      },
      {
        "question": "Own price falls with all other factors fixed. The usual movement is:",
        "options": [
          "Contraction",
          "Decrease in demand",
          "Increase in demand",
          "Extension of demand"
        ],
        "answer": 3,
        "explanation": "A fall in own price normally increases quantity demanded along the same curve."
      },
      {
        "question": "Market demand for a good at ₹50 is found by:",
        "options": [
          "Adding quantities demanded by all buyers at ₹50",
          "Adding every price",
          "Averaging all prices",
          "Adding quantities at unrelated prices"
        ],
        "answer": 0,
        "explanation": "Market demand sums individual quantities at a common price and period."
      }
    ],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 6,
    slug: 'price-elasticity-of-demand', chapter: 'Price Elasticity of Demand', pages: 36,
    updated: '2026-12-24',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-06-price-elasticity-of-demand.pdf',
    summary: 'Price Elasticity of Demand measures the responsiveness of quantity demanded to a price change. These notes cover degrees of elasticity, percentage and expenditure methods, geometric measurement and major determinants.',
    keyTopics: ['Meaning and degrees of price elasticity', 'Percentage method', 'Total expenditure method', 'Geometric or point method', 'Factors affecting elasticity of demand'],
    examFocus: ['Ignore the negative sign when reporting the degree unless specifically discussed.', 'Practise percentage and geometric numerical problems.', 'Connect the total expenditure direction with elastic, inelastic and unitary demand.'],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 7,
    slug: 'production-function-and-returns-to-a-factor', chapter: 'Production Function and Returns to a Factor', pages: 35,
    updated: '2026-12-28',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-07-production-function.pdf',
    summary: "A production function describes the maximum output obtainable from given inputs with a given technology. In the short run at least one input is fixed; in the long run all inputs can vary. When labour is the variable factor, AP = TP/L and MP = change in TP/change in L. Returns to a factor explain how extra units of labour affect output while other inputs are fixed.",
    keyTopics: ['Production function and factors of production', 'Short run and long run', 'Total, average and marginal product', 'Relationship among TP, AP and MP', 'Law of variable proportions and its stages'],
    examFocus: ["Calculate total, average and marginal product independently from a schedule; AP and MP need a non-zero denominator.","Use the sign of MP to explain whether TP increases, stops increasing or falls.","Explain diminishing marginal returns separately from negative marginal returns.","Draw and label the TP and MP curves; under standard smooth curves, MP intersects AP at its maximum."],
    gscTitle: "Production Function Class 11 Notes PDF",
    gscDescription: "Free CBSE Class 11 production function notes: short run, total, average and marginal product, returns to a factor, solved numericals and MCQs.",
    practiceNote: 'Original practice questions and worked answers, not official CBSE board questions. Use the current CBSE Economics syllabus and prescribed textbook to check exam scope.',
    sources: [{ label: 'CBSE Economics syllabus 2026–27', url: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf#page=4' }],
    questions: [
      {
        "question": "How is the short run different from the long run?",
        "answer": "The short run is a period in which at least one production input is fixed, such as factory space. The long run is a period in which all inputs can vary. These periods are defined by input flexibility, not by a fixed number of days or months."
      },
      {
        "question": "One worker makes 12 units, two make 30 and three make 42. Calculate TP, AP and MP for the third worker.",
        "answer": "TP = 42 units. AP = 42/3 = 14 units per worker. MP = (42 − 30)/(3 − 2) = 12 extra units per worker. MP is below AP, so the average is lower than it was with two workers (15 units)."
      },
      {
        "question": "Why does total product still rise when marginal product falls?",
        "answer": "Falling marginal product means each additional worker contributes less than the preceding worker. As long as MP remains positive, each new worker still adds to total product. In the example, MP falls from 18 to 12, but TP rises from 30 to 42."
      },
      {
        "question": "When labour increases from 4 to 5 workers, output stays at 54 units. What does this show?",
        "answer": "MP = (54 − 54)/(5 − 4) = 0. The extra worker adds no output. In a standard smooth TP curve, the maximum occurs where MP reaches zero and subsequently turns negative. A flat interval alone is not proof that output can never increase again."
      },
      {
        "question": "Explain why diminishing returns can begin before the point of maximum output.",
        "answer": "As additional workers share a fixed input, marginal product may eventually decline. This is diminishing marginal returns. Total output can still increase while MP is positive. Negative marginal returns are different: if MP becomes negative, total output falls."
      }
    ],
    mcqs: [
      {
        "question": "Which input must be fixed in the short run?",
        "options": [
          "All inputs",
          "At least one input",
          "No inputs",
          "Only labour"
        ],
        "answer": 1,
        "explanation": "The short run is defined by the existence of at least one fixed input."
      },
      {
        "question": "TP is 72 units with 6 workers. AP equals:",
        "options": [
          "12 units per worker",
          "6 units",
          "72 units per worker",
          "432 units"
        ],
        "answer": 0,
        "explanation": "AP = TP/L = 72/6 = 12 units per worker."
      },
      {
        "question": "TP increases from 80 to 90 when labour rises from 5 to 7. The marginal product over the interval is:",
        "options": [
          "10",
          "45",
          "5",
          "2"
        ],
        "answer": 2,
        "explanation": "MP = change in TP/change in labour = 10/2 = 5 units per additional worker over the interval."
      },
      {
        "question": "If MP is positive but declining, TP generally:",
        "options": [
          "Declines immediately",
          "Is constant",
          "Becomes negative",
          "Rises by smaller successive increments"
        ],
        "answer": 3,
        "explanation": "Positive MP still adds output; declining MP means smaller increments."
      },
      {
        "question": "If MP is below AP, increasing labour causes AP to:",
        "options": [
          "Rise",
          "Fall",
          "Always become zero",
          "Stay constant"
        ],
        "answer": 1,
        "explanation": "An incremental product below the previous average pulls the average down."
      }
    ],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 8,
    slug: 'concepts-of-cost', chapter: 'Concepts of Cost', pages: 37,
    gscTitle: "Concept of Cost Class 11 Notes PDF",
    gscDescription: "Free Class 11 Economics cost notes PDF: TC = TFC + TVC, AC, AVC, AFC and MC formulas, cost curves, solved numericals and MCQs.",
    updated: '2026-12-26',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-08-concepts-of-cost.pdf',
    summary: 'Short-run total cost is the sum of fixed and variable cost: TC = TFC + TVC. For positive output Q, average cost is AC = TC/Q = AFC + AVC. Marginal cost measures the extra cost per extra unit: MC = change in TC/change in Q. Use the free notes and solved questions below to calculate costs and explain how the cost curves are related.',
    keyTopics: ['Fixed, variable and total cost', 'Average fixed, average variable and average total cost', 'Marginal cost', 'Cost schedules and curves', 'Relationship between marginal and average cost'],
    examFocus: ['Write the formula, substitute values and state whether the answer is a total cost or cost per unit.', 'TFC is constant within the short-run capacity considered; AFC falls as positive output rises.', 'Calculate MC using the change in output, especially when output increases by more than one unit.', 'Use MC relative to AC or AVC to explain whether the corresponding average is rising or falling.'],
    practiceNote: 'These are original practice questions with worked answers, not questions from an official CBSE paper. Cost topics are part of Unit 6: Producer Behaviour and Supply in the 2026–27 Class 11 syllabus.',
    sources: [{ label: 'CBSE Economics syllabus 2026–27 — Class 11, Unit 6', url: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf#page=4' }],
    questions: [
      { question: 'How are total fixed cost, total variable cost and total cost different?', answer: 'Total fixed cost (TFC) does not vary with output within the short-run capacity considered, such as rent on an existing workshop. Total variable cost (TVC) changes as output changes, such as material used in production. Total cost is TC = TFC + TVC. In the standard short-run schedule, at zero output TVC is zero and TC equals TFC.' },
      { question: 'A firm produces 4 units with TFC ₹120 and TVC ₹200. Find TC, AFC, AVC and AC.', answer: 'TC = 120 + 200 = ₹320. AFC = 120/4 = ₹30 per unit; AVC = 200/4 = ₹50 per unit; AC = 320/4 = ₹80 per unit. Check: AC = AFC + AVC = 30 + 50 = ₹80. Average costs are not defined at zero output because their denominator would be zero.' },
      { question: 'Output rises from 4 to 5 units and TVC rises from ₹200 to ₹260. TFC remains ₹120. Find marginal cost.', answer: 'TC at 4 units is ₹320 and TC at 5 units is ₹380. MC = (380 − 320)/(5 − 4) = ₹60 per extra unit. The same answer comes from the change in TVC because fixed cost has not changed. If output changed by two units, divide the change in total cost by two.' },
      { question: 'Why can average cost fall even when marginal cost is positive?', answer: 'An extra unit costing less than the existing average pulls the average down. In the previous example, AC falls from ₹80 at 4 units to ₹76 at 5 units even though the extra unit costs ₹60. For standard smooth cost curves, MC below AC makes AC fall and MC above AC makes AC rise; MC crosses AC at its minimum. The corresponding relationship also holds between MC and AVC.' },
      { question: 'If fixed cost rises but variable cost at every output stays unchanged, what happens to MC and AC?', answer: 'Total cost and average cost rise at each positive output because TC includes fixed cost. Marginal cost does not change: the same fixed-cost increase applies to both output levels and cancels when the change in total cost is calculated. AVC also stays unchanged. This is a shift in the cost schedule, not movement along one unchanged schedule.' },
    ],
    mcqs: [
      { question: 'At 4 units of output, TFC is ₹120 and TVC is ₹200. What is average cost?', options: ['₹30 per unit', '₹80 per unit', '₹50 per unit', '₹320 per unit'], answer: 1, explanation: 'TC = ₹120 + ₹200 = ₹320; AC = ₹320/4 = ₹80 per unit.' },
      { question: 'Total cost rises from ₹460 to ₹560 when output rises from 6 to 8 units. What is marginal cost over this change?', options: ['₹100 per unit', '₹70 per unit', '₹20 per unit', '₹50 per unit'], answer: 3, explanation: 'MC = change in TC/change in Q = (560 − 460)/(8 − 6) = ₹50 per extra unit over this interval.' },
      { question: 'When marginal cost is below average cost, what happens to average cost as output increases?', options: ['It falls', 'It must be zero', 'It rises', 'It must equal total fixed cost'], answer: 0, explanation: 'An additional unit costing less than the current average reduces that average. MC can be positive while AC falls.' },
      { question: 'A fixed-cost increase leaves the variable-cost schedule unchanged. Which cost is unaffected at each output?', options: ['Total cost', 'Average fixed cost', 'Marginal cost', 'Average cost'], answer: 2, explanation: 'The fixed-cost increase cancels when the change in TC is calculated. MC depends on the change in variable cost in this short-run comparison.' },
      { question: 'Why does average fixed cost fall when positive output rises and total fixed cost stays constant?', options: ['Total fixed cost becomes negative', 'The same fixed cost is spread over more units', 'Marginal cost must be zero', 'Variable cost is subtracted from fixed cost'], answer: 1, explanation: 'AFC = TFC/Q. With a constant positive numerator, increasing output reduces fixed cost per unit.' },
    ],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 9,
    slug: 'concept-of-revenue', chapter: 'Concept of Revenue', pages: 33,
    updated: '2026-12-28',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-09-concept-of-revenue.pdf',
    summary: "Total revenue (TR) is the receipt from sales, equal to price × quantity when all units sell at the same price. Average revenue is TR/Q (equal to that price for Q greater than zero). Marginal revenue is ΔTR/ΔQ. Under perfect competition the firm takes a constant price, so AR = MR; if selling more requires a lower uniform price, MR is below AR.",
    keyTopics: ['Total, average and marginal revenue', 'Revenue schedules and calculations', 'AR as the firm’s demand curve', 'Revenue under perfect competition', 'Revenue under imperfect competition'],
    examFocus: ["Distinguish total sales receipts from revenue per unit and extra revenue per unit.","Calculate MR from the change in total revenue; do not take the change in price alone.","Compare constant-price and downward-sloping average revenue cases.","Read a schedule before drawing the TR, AR and MR curves; revenue is not profit."],
    gscTitle: "Concept of Revenue Class 11 Notes PDF",
    gscDescription: "Free Class 11 Economics revenue notes: TR, AR and MR formulas, constant and changing prices, solved schedules, practice questions and MCQs.",
    practiceNote: 'Original practice questions and worked answers, not official CBSE board questions. Use the current CBSE Economics syllabus and prescribed textbook to check exam scope.',
    sources: [{ label: 'CBSE Economics syllabus 2026–27', url: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf#page=4' }],
    questions: [
      {
        "question": "What do TR, AR and MR measure?",
        "answer": "TR is the total amount received from sales. AR is revenue per unit sold, TR/Q; it is undefined at zero sales. MR is the change in TR divided by the change in quantity. For profit, subtract total cost from TR; revenue alone does not measure profit."
      },
      {
        "question": "A shop sells 5 identical units for ₹20 each and 6 units for the same price per unit. Find TR, AR and MR at 6 units.",
        "answer": "TR = 6 × ₹20 = ₹120. AR = ₹120/6 = ₹20 per unit. MR = (120 − 100)/(6 − 5) = ₹20 per extra unit. With a constant price, AR and MR are equal to the price."
      },
      {
        "question": "A firm reduces its uniform selling price from ₹50 at 4 units to ₹45 at 5 units. Calculate marginal revenue.",
        "answer": "TR at 4 units = 4 × 50 = ₹200. TR at 5 units = 5 × 45 = ₹225. MR = (225 − 200)/(5 − 4) = ₹25. AR at 5 units is ₹45. MR is below AR because the lower price also applies to the four earlier units."
      },
      {
        "question": "How can marginal revenue be negative even when the price is positive?",
        "answer": "At a uniform price of ₹40, 5 units yield TR ₹200. At a lower price of ₹30, 6 units yield TR ₹180. MR = (180 − 200)/(6 − 5) = −₹20. The revenue lost on previous units exceeds the revenue earned by the additional sale."
      },
      {
        "question": "When is total revenue at a maximum in the standard smooth revenue diagram?",
        "answer": "For a differentiable curve, MR is the slope of TR. TR rises with positive MR and falls with negative MR. If MR changes from positive to negative through zero, TR is at a local maximum. Always check the sign change, not merely whether MR equals zero."
      }
    ],
    mcqs: [
      {
        "question": "A seller receives ₹360 for 12 units. AR is:",
        "options": [
          "₹30/unit",
          "₹360/unit",
          "₹12/unit",
          "₹4,320/unit"
        ],
        "answer": 0,
        "explanation": "AR = 360/12 = ₹30 per unit."
      },
      {
        "question": "TR rises from ₹100 to ₹160 as sales increase from 2 to 5 units. Average MR over the interval is:",
        "options": [
          "₹60",
          "₹20",
          "₹32",
          "₹15"
        ],
        "answer": 1,
        "explanation": "MR = (160 − 100)/(5 − 2) = ₹20 per additional unit."
      },
      {
        "question": "A price-taking firm sells more at the unchanged market price. Which equality holds?",
        "options": [
          "MR = TC",
          "AR = TR",
          "AR = MR = price",
          "TR = profit"
        ],
        "answer": 2,
        "explanation": "Each extra unit adds exactly the constant selling price to total revenue."
      },
      {
        "question": "If MR is negative, increasing quantity over that interval makes TR:",
        "options": [
          "Rise",
          "Stay fixed",
          "Always zero",
          "Fall"
        ],
        "answer": 3,
        "explanation": "Negative MR means total receipts fall as quantity increases."
      },
      {
        "question": "If TR is ₹500 and TC is ₹420, profit equals:",
        "options": [
          "₹80",
          "₹920",
          "₹500",
          "₹420"
        ],
        "answer": 0,
        "explanation": "Profit = TR − TC = 500 − 420 = ₹80; revenue and profit are not the same."
      }
    ],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 10,
    slug: 'producers-equilibrium', chapter: "Producer's Equilibrium", pages: 35,
    updated: '2026-12-24',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-10-producers-equilibrium.pdf',
    summary: 'Producer’s Equilibrium identifies the output level that maximises profit. These notes present the total revenue-total cost approach and the marginal revenue-marginal cost approach with schedules, diagrams and equilibrium conditions.',
    keyTopics: ['Meaning of profit and producer equilibrium', 'TR-TC approach', 'MR-MC approach', 'Equilibrium conditions', 'Numerical schedules and diagrams'],
    examFocus: ['State both MR-MC conditions, not only MR equals MC.', 'Use the rising-MC condition when selecting between equal points.', 'Practise profit calculations using TR minus TC.'],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 11,
    slug: 'supply', chapter: 'Supply', pages: 38,
    gscTitle: "Theory of Supply Class 11 Notes PDF",
    gscDescription: "Free Class 11 Economics supply notes PDF: law of supply, supply curve shifts, market supply and price elasticity with solved examples and MCQs.",
    updated: '2026-12-26',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-11-supply.pdf',
    summary: 'Supply describes the quantities a seller is willing and able to offer at different prices during a stated period. A change in the good’s own price causes movement along its supply curve, other things unchanged; a change in a non-price determinant shifts the curve. Use the free notes and solved questions below to practise market supply and percentage-change price elasticity of supply.',
    keyTopics: ['Meaning and determinants of supply', 'Individual and market supply schedules', 'Law of supply', 'Movement along and shift of the supply curve', 'Price elasticity of supply'],
    examFocus: ['State the price, units and time period when describing a quantity supplied.', 'Distinguish a movement caused by the good’s own price from a shift caused by input costs, technology or another determinant.', 'Add sellers’ quantities at the same price to obtain market supply.', 'Use the percentage-change method for price elasticity of supply, as specified in the 2026–27 CBSE syllabus.'],
    practiceNote: 'These are original practice questions with worked answers, not questions from an official CBSE paper. Supply and its percentage-change elasticity are part of Unit 6 in the 2026–27 Class 11 syllabus.',
    sources: [{ label: 'CBSE Economics syllabus 2026–27 — Class 11, Unit 6', url: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf#page=4' }],
    questions: [
      { question: 'What does the law of supply state, and what must be held constant?', answer: 'Other things unchanged, a higher price of a good generally leads to a higher quantity supplied and a lower price to a lower quantity supplied during a stated period. The comparison holds factors such as input prices, technology and government policy unchanged. It describes movement along a given supply curve, not the effect of changing several determinants at once.' },
      { question: 'How is an extension of supply different from an increase in supply?', answer: 'An extension means more is supplied because the good’s own price rises, with other determinants unchanged: move upward along the same supply curve. An increase in supply means more is supplied at each given price because a non-price factor changes, such as improved technology: shift the supply curve to the right. A price fall causes contraction; a leftward shift is a decrease in supply.' },
      { question: 'At ₹10, seller A offers 30 notebooks and seller B offers 20 per week. At ₹20, they offer 40 and 35. Find market supply.', answer: 'Add quantities at each common price and for the same period. At ₹10, market supply is 30 + 20 = 50 notebooks per week. At ₹20, it is 40 + 35 = 75 notebooks per week. Do not add prices or combine one seller’s quantity at ₹10 with another seller’s quantity at ₹20.' },
      { question: 'Price rises from ₹20 to ₹25 and quantity supplied rises from 100 to 150 units. Calculate price elasticity of supply using initial values.', answer: 'Percentage change in quantity supplied = (150 − 100)/100 × 100 = 50%. Percentage change in price = (25 − 20)/20 × 100 = 25%. Es = 50%/25% = 2. Supply is price elastic because quantity changes by a larger percentage than price. The elasticity coefficient has no currency or quantity unit.' },
      { question: 'What happens to supply when input prices rise or production technology improves?', answer: 'If input prices rise, production becomes more costly and firms generally offer less at each given selling price, shifting supply left. If improved technology reduces production cost, firms can generally offer more at each given price, shifting supply right. State that other determinants are unchanged; neither change is a movement caused by the good’s own price.' },
    ],
    mcqs: [
      { question: 'The price of a good rises while its other supply determinants stay unchanged. This is:', options: ['A rightward shift of supply', 'A decrease in supply', 'An extension along the supply curve', 'A leftward shift of supply'], answer: 2, explanation: 'The good’s own price changes quantity supplied along the same curve. A non-price determinant is needed for a shift.' },
      { question: 'Improved technology reduces a producer’s cost at each output. Other things unchanged, supply will generally:', options: ['Increase, shifting right', 'Contract along the same curve', 'Decrease, shifting left', 'Become perfectly inelastic'], answer: 0, explanation: 'Lower production costs allow more output to be offered at each given selling price, so the supply curve shifts right.' },
      { question: 'To calculate market supply, add individual sellers’ quantities:', options: ['At different prices', 'At the same price and for the same period', 'Only when every seller is identical', 'After averaging their prices'], answer: 1, explanation: 'Market supply is the sum of quantities offered by all sellers at a common price during the specified period.' },
      { question: 'Price increases from ₹20 to ₹25 and quantity supplied from 100 to 150. Using initial values, price elasticity of supply is:', options: ['0.5', '1', '2', '5'], answer: 2, explanation: 'Quantity rises by 50% and price by 25%; Es = 50/25 = 2, so supply is elastic.' },
      { question: 'Which change generally shifts supply to the left, other things unchanged?', options: ['A fall in input prices', 'Cost-saving technology', 'More sellers entering the market', 'A rise in input prices'], answer: 3, explanation: 'Higher input prices raise production costs, reducing the quantity firms are willing to offer at each given selling price.' },
    ],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 12,
    slug: 'forms-of-market', chapter: 'Forms of Market', pages: 31,
    updated: '2026-12-24',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-12-forms-of-market.pdf',
    summary: 'Forms of Market compares market structures according to number of firms, product nature, entry conditions and price control. These notes focus on perfect competition and the distinguishing features of monopoly, monopolistic competition and oligopoly.',
    keyTopics: ['Meaning and classification of markets', 'Features of perfect competition', 'Monopoly', 'Monopolistic competition', 'Oligopoly and market comparison'],
    examFocus: ['Compare structures using common bases.', 'Explain why a perfectly competitive firm is a price taker.', 'Use product differentiation and entry barriers correctly.'],
  }),
  makeMaterial({
    hubId: 'class-11-microeconomics', chapterNumber: 13,
    slug: 'market-equilibrium', chapter: 'Market Equilibrium', pages: 49,
    updated: '2026-12-28',
    fileUrl: '/materials/cbse/class-11/microeconomics/chapter-13-market-equilibrium.pdf',
    summary: "Under perfect competition, market equilibrium occurs where quantity demanded equals quantity supplied at the same price. Above equilibrium, excess supply tends to put downward pressure on price; below equilibrium, excess demand tends to put upward pressure on price. Shifts in demand or supply change the equilibrium. A binding price ceiling is below equilibrium; a binding floor is above it.",
    keyTopics: ['Equilibrium price and quantity', 'Excess demand and excess supply', 'Effects of changes in demand', 'Effects of changes in supply', 'Price ceiling and price floor'],
    examFocus: ["Find the price where demand and supply quantities are equal from a schedule.","Distinguish excess demand from excess supply at a specified price.","Analyse one curve shift at a time before discussing simultaneous shifts.","Explain when a price ceiling or price floor is binding, with the resulting shortage or surplus."],
    gscTitle: "Market Equilibrium Class 11 Notes PDF",
    gscDescription: "Free Class 11 Economics market equilibrium notes: demand and supply schedules, equilibrium price, excess demand and supply, price ceilings, floors and MCQs.",
    practiceNote: 'Original practice questions and worked answers, not official CBSE board questions. Use the current CBSE Economics syllabus and prescribed textbook to check exam scope.',
    sources: [{ label: 'CBSE Economics syllabus 2026–27', url: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf#page=4' }],
    questions: [
      {
        "question": "Find equilibrium from this schedule: at ₹10, Qd=90 and Qs=50; at ₹20, Qd=70 and Qs=70; at ₹30, Qd=50 and Qs=90.",
        "answer": "Equilibrium is ₹20 with 70 units traded in the basic model, because quantity demanded and quantity supplied are equal. At ₹10, excess demand is 40; at ₹30, excess supply is 40."
      },
      {
        "question": "What happens when the market price is below equilibrium?",
        "answer": "Quantity demanded exceeds quantity supplied under the usual downward-sloping demand and upward-sloping supply curves. Competition among buyers tends to bid price up toward equilibrium, provided prices can adjust and other determinants are unchanged."
      },
      {
        "question": "A cost-saving technology increases market supply while demand is unchanged. What is the likely effect?",
        "answer": "The supply curve shifts right. With a downward-sloping demand curve and upward-sloping supply curve, the equilibrium price falls and equilibrium quantity rises. Do not describe this as movement along the old supply curve."
      },
      {
        "question": "What is a binding price ceiling?",
        "answer": "A legally imposed maximum price set below the market-clearing equilibrium price is binding. At that price quantity demanded exceeds quantity supplied, so a shortage can arise. A ceiling above equilibrium is not binding in the simple competitive model."
      },
      {
        "question": "A government sets a minimum price at ₹30. Equilibrium price without the floor is ₹20; at ₹30, Qd=50 and Qs=90. Find the effect.",
        "answer": "The floor is binding because it exceeds equilibrium. Excess supply is 90 − 50 = 40 units. Unless additional buyers or other arrangements absorb the surplus, not all the quantity offered can be sold."
      }
    ],
    mcqs: [
      {
        "question": "Market equilibrium means:",
        "options": [
          "Price equals quantity",
          "Qd = Qs at the same price",
          "Qd is zero",
          "Qs is greater than Qd"
        ],
        "answer": 1,
        "explanation": "Equilibrium is equality of quantity demanded and quantity supplied at one price."
      },
      {
        "question": "If Qd=100 and Qs=75, the market has:",
        "options": [
          "25 units excess demand",
          "175 units excess demand",
          "25 units excess supply",
          "No imbalance"
        ],
        "answer": 0,
        "explanation": "Excess demand = Qd − Qs = 25 units."
      },
      {
        "question": "With supply unchanged, an increase in demand generally raises:",
        "options": [
          "Only quantity, never price",
          "Neither price nor quantity",
          "Both equilibrium price and quantity",
          "Only price under all conditions"
        ],
        "answer": 2,
        "explanation": "For normal sloping curves, a rightward demand shift raises both equilibrium values."
      },
      {
        "question": "A binding price floor generally creates:",
        "options": [
          "A shortage",
          "No change",
          "Zero demand necessarily",
          "Excess supply"
        ],
        "answer": 3,
        "explanation": "A floor above equilibrium generally causes quantity supplied to exceed quantity demanded."
      },
      {
        "question": "A ceiling above equilibrium is generally:",
        "options": [
          "Non-binding",
          "Binding with excess demand",
          "A price floor",
          "An increase in supply"
        ],
        "answer": 0,
        "explanation": "The market-clearing price is permitted under a maximum above equilibrium."
      }
    ],
  }),
  makeMaterial({
  "hubId": "class-12-indian-economic-development",
  "chapterNumber": 1,
  "unit": 6,
  "slug": "indian-economy-on-the-eve-of-independence",
  "chapter": "Indian Economy on the Eve of Independence",
  "pages": 10,
  "notebook": {
    "range": "Book chapter 1",
    "outcome": "Explain how trade policy affected weavers, farm productivity and the use of export earnings.",
    "lessons": [
      {"title":"Who earned from Indian cotton?","page":3},
      {"title":"What did India inherit in 1947?","page":4},
      {"title":"Why were crop yields so low?","page":5},
      {"title":"Where did the weavers go?","page":6},
      {"title":"A surplus that did little for India","page":7},
      {"title":"What do the social indicators show?","page":8},
      {"title":"Why build a railway to a port?","page":9},
      {"title":"Build a cause-and-effect answer","page":10}
    ]
  },
  "fileUrl": "/materials/class-12/economics/ied-2026/topic-01-indian-economy-on-the-eve-of-independence.pdf",
  "seoTitle": "Class 12 Indian Economy on the Eve of Independence Notes PDF",
  "summary": "Follow cotton from Indian farms to British mills. See how colonial trade shaped local jobs and why an export surplus could leave Indian households worse off.",
  "keyTopics": [
    "The economy India inherited",
    "Agriculture and industry",
    "Trade, population and work",
    "Infrastructure and the development challenge"
  ],
  "examFocus": [
    "Colonial priorities shaped production and trade.",
    "Farming: low productivity and weak land incentives.",
    "Industry: handicraft decline and narrow modern base.",
    "Demography: poor health, education and sanitation.",
    "Infrastructure existed but priorities and access were uneven."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-ied-ch1",
  "quizIds": [
    "cbse-12-ied-ch1"
  ],
  "questions": [
    {
      "question": "Why was agriculture stagnant?",
      "answer": "Insecure tenure and extraction weakened investment incentives; limited irrigation, technology and credit restricted productivity. Commercial crops did not automatically improve food supply or farm incomes."
    },
    {
      "question": "Explain two features of colonial trade.",
      "answer": "Exports concentrated on raw materials and primary products, while imported manufactured goods competed with domestic producers. Export surplus could finance external colonial payments instead of domestic development."
    },
    {
      "question": "Case: a railway takes cotton to a port but nearby villages lack health facilities. What does this show?",
      "answer": "Transport investment could serve extraction and trade without broad investment in social infrastructure. Railways could still help later market integration; state both sides."
    }
  ],
  "mcqs": [
    {
      "question": "Which feature best explains low farm productivity?",
      "options": [
        "Widespread modern irrigation",
        "Secure tenure everywhere",
        "Limited investment and technology",
        "Universal mechanisation"
      ],
      "answer": 2,
      "explanation": "Limited investment and technology reduced output per worker."
    },
    {
      "question": "Occupational structure measures:",
      "options": [
        "Distribution of workers across sectors",
        "Only total exports",
        "The price level",
        "Government receipts"
      ],
      "answer": 0,
      "explanation": "It shows the shares of people working in different sectors."
    },
    {
      "question": "An export surplus under colonial rule necessarily raised Indian welfare.",
      "options": [
        "Always true",
        "True only for cotton",
        "Cannot be judged from exports alone",
        "True whenever imports fall"
      ],
      "answer": 2,
      "explanation": "Trade revenue may not benefit domestic households."
    },
    {
      "question": "A consequence of weak industrial capacity was:",
      "options": [
        "More diverse factory jobs everywhere",
        "Limited non-farm employment",
        "Zero imports",
        "Universal literacy"
      ],
      "answer": 1,
      "explanation": "A narrow industrial base limited alternative livelihoods."
    }
  ]
}),
  makeMaterial({
  "hubId": "class-12-indian-economic-development",
  "chapterNumber": 2,
  "unit": 6,
  "slug": "indian-economy-1950-1990",
  "chapter": "Indian Economy 1950-1990",
  "pages": 24,
  "notebook": {
    "range": "Book chapters 2–5",
    "outcome": "Work out crop yields and tariff-inclusive prices, and weigh the gains from protection against its costs.",
    "lessons": [
      {"title":"Why plan after Independence?","page":4},
      {"title":"Why a mixed economy?","page":5},
      {"title":"Four goals of the Five Year Plans","page":6},
      {"title":"How did priorities change?","page":7},
      {"title":"What did planning achieve?","page":8},
      {"title":"Match each decision to a goal","page":9},
      {"title":"Why was agriculture a priority?","page":10},
      {"title":"Who controls the land?","page":11},
      {"title":"How did the Green Revolution work?","page":12},
      {"title":"When does a bigger harvest reach markets?","page":13},
      {"title":"Who gained and what did it cost?","page":14},
      {"title":"Use the farm figures","page":15},
      {"title":"Why did the state build steel plants?","page":16},
      {"title":"Industrial Policy Resolution, 1956","page":17},
      {"title":"Why protect small producers?","page":18},
      {"title":"What did protection achieve?","page":19},
      {"title":"Choose the right industrial policy","page":20},
      {"title":"What changed after Independence?","page":21},
      {"title":"What is import substitution?","page":22},
      {"title":"When should protection end?","page":23},
      {"title":"Tariff, quota or substitution?","page":24}
    ]
  },
  "fileUrl": "/materials/class-12/economics/ied-2026/topic-02-indian-economy-1950-1990.pdf",
  "seoTitle": "Class 12 Indian Economy 1950-1990 Notes PDF",
  "summary": "Compare the four goals of planning, then see how land reforms, the Green Revolution, industrial licensing and import duties changed decisions on farms and in factories.",
  "keyTopics": [
    "Planning and the mixed economy",
    "Agriculture: institutional reform",
    "Green Revolution: results and limitations",
    "Industry: IPR 1956 and small enterprises",
    "Trade policy and overall assessment"
  ],
  "examFocus": [
    "Mixed economy = state and private enterprise.",
    "Four goals: growth, modernisation, self-reliance, equity.",
    "Land reforms change rights; Green Revolution changes production methods.",
    "IPR 1956 and SSI shaped industrial development.",
    "Import substitution protects locally produced goods; long protection has costs."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-ied-ch2",
  "quizIds": [
    "cbse-12-ied-ch2",
    "cbse-12-ied-ch3",
    "cbse-12-ied-ch4",
    "cbse-12-ied-ch5"
  ],
  "questions": [
    {
      "question": "State the four common goals of planning.",
      "answer": "Growth: expand production; modernisation: improve technology and institutions; self-reliance: reduce excessive foreign dependence; equity: distribute opportunities and benefits more fairly."
    },
    {
      "question": "Explain two successes and two limitations of the Green Revolution.",
      "answer": "Higher yields and improved food security were successes. Unequal access to resources and environmental stress were limitations. Explain the mechanism for each."
    },
    {
      "question": "Why was import substitution used, and what was its drawback?",
      "answer": "Protection helped domestic infant industries build capacity and conserve foreign exchange. If protection continued too long, weak competition could reduce efficiency and raise costs."
    }
  ],
  "mcqs": [
    {
      "question": "Which goal addresses fair distribution?",
      "options": [
        "Equity",
        "Growth",
        "Modernisation",
        "Import substitution"
      ],
      "answer": 0,
      "explanation": "Equity concerns distribution and opportunity."
    },
    {
      "question": "The Green Revolution depended most directly on:",
      "options": [
        "Seeds alone",
        "A package of inputs and irrigation",
        "Removing all farm credit",
        "Import quotas alone"
      ],
      "answer": 1,
      "explanation": "High-yield seeds need complementary inputs."
    },
    {
      "question": "Which tool directly limits the quantity imported?",
      "options": [
        "Subsidy",
        "Income tax",
        "Quota",
        "Dividend"
      ],
      "answer": 2,
      "explanation": "A quota restricts physical quantity."
    },
    {
      "question": "Under IPR 1956, Schedule A primarily concerned:",
      "options": [
        "Only household firms",
        "No state role",
        "All foreign trade",
        "State responsibility"
      ],
      "answer": 3,
      "explanation": "Schedule A assigned primary responsibility to the state."
    }
  ]
}),
  makeMaterial({
  "hubId": "class-12-indian-economic-development",
  "chapterNumber": 3,
  "unit": 6,
  "slug": "liberalisation-privatisation-globalisation",
  "chapter": "Liberalisation, Privatisation and Globalisation",
  "pages": 11,
  "notebook": {
    "range": "Book chapter 6",
    "outcome": "Identify the policy in a business case and calculate the seller’s net tax payment.",
    "lessons": [
      {"title":"Why did India change course in 1991?","page":3},
      {"title":"Emergency action or lasting change?","page":4},
      {"title":"What could firms decide for themselves?","page":5},
      {"title":"Who owns and controls the enterprise?","page":6},
      {"title":"How can a service cross a border?","page":7},
      {"title":"Who benefited from the reforms?","page":8},
      {"title":"Demonetisation in India","page":9},
      {"title":"How GST avoids tax on tax","page":10},
      {"title":"Identify the policy and its effect","page":11}
    ]
  },
  "fileUrl": "/materials/class-12/economics/ied-2026/topic-03-liberalisation-privatisation-and-globalisation.pdf",
  "seoTitle": "Class 12 Liberalisation, Privatisation and Globalisation Notes PDF",
  "summary": "Start with the 1991 foreign exchange crisis. Distinguish liberalisation, privatisation and globalisation, then work through demonetisation and a GST input credit calculation.",
  "keyTopics": [
    "Why reforms became necessary",
    "Liberalisation",
    "Privatisation and globalisation",
    "Appraisal and later reforms"
  ],
  "examFocus": [
    "1991: crisis and reform.",
    "Liberalisation = less unnecessary control.",
    "Privatisation = private ownership/control; disinvestment can be partial.",
    "Globalisation = cross-border integration.",
    "2016 demonetisation; 2017 GST; evaluate intentions and outcomes separately."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-ied-ch6",
  "quizIds": [
    "cbse-12-ied-ch6"
  ],
  "questions": [
    {
      "question": "Differentiate liberalisation and privatisation.",
      "answer": "Liberalisation changes restrictions on activity; privatisation changes ownership/control. Allowing new firms is liberalisation; transferring government control of an enterprise is privatisation."
    },
    {
      "question": "Explain why GST can reduce cascading.",
      "answer": "Eligible businesses offset input tax against output tax. Tax is therefore applied more closely to value added rather than repeatedly taxing earlier tax, subject to credit rules."
    },
    {
      "question": "Evaluate LPG reforms with two benefits and two concerns.",
      "answer": "Benefits: competition and investment can improve technology and output; international integration can expand export opportunities. Concerns: uneven sectoral gains and adjustment pressure on smaller firms and workers."
    }
  ],
  "mcqs": [
    {
      "question": "Selling a minority government shareholding is necessarily privatisation.",
      "options": [
        "Yes",
        "Only in banking",
        "No, it may be disinvestment without control transfer",
        "Only in agriculture"
      ],
      "answer": 2,
      "explanation": "Disinvestment does not always transfer control."
    },
    {
      "question": "Which was introduced on 1 July 2017?",
      "options": [
        "GST",
        "WTO",
        "Green Revolution",
        "IPR 1956"
      ],
      "answer": 0,
      "explanation": "GST began in July 2017."
    },
    {
      "question": "A firm contracts its customer support to another company. This is:",
      "options": [
        "Import substitution",
        "Outsourcing",
        "Land reform",
        "Demonetisation"
      ],
      "answer": 1,
      "explanation": "Outsourcing contracts work to another provider."
    },
    {
      "question": "A balanced appraisal of reforms considers:",
      "options": [
        "Only stock market prices",
        "Only imports",
        "Only profits",
        "Benefits and adjustment costs"
      ],
      "answer": 3,
      "explanation": "Outcomes should be assessed across groups and sectors."
    }
  ]
}),
  makeMaterial({
  "hubId": "class-12-indian-economic-development",
  "chapterNumber": 4,
  "unit": 7,
  "slug": "human-capital-formation-in-india",
  "chapter": "Human Capital Formation in India",
  "pages": 9,
  "notebook": {
    "range": "Book chapter 8",
    "outcome": "Calculate gross and net enrolment ratios and explain how training affects productivity.",
    "lessons": [
      {"title":"When does a skill become capital?","page":3},
      {"title":"Five ways to build human capital","page":4},
      {"title":"How does education affect output?","page":5},
      {"title":"Human capital or human development?","page":6},
      {"title":"How did education expand in India?","page":7},
      {"title":"Can enrolment exceed 100%?","page":8},
      {"title":"Explain the return on learning","page":9}
    ]
  },
  "fileUrl": "/materials/class-12/economics/ied-2026/topic-04-human-capital-formation-in-india.pdf",
  "seoTitle": "Class 12 Human Capital Formation in India Notes PDF",
  "summary": "Compare human capital with human development. Use school data to see why gross enrolment can exceed 100% even when some children miss school.",
  "keyTopics": [
    "People become productive resources",
    "Sources of human capital",
    "Role in economic development",
    "Education in India: progress and gaps"
  ],
  "examFocus": [
    "People become resources through skills and health.",
    "Education, health, training, migration, information.",
    "Productivity and growth can reinforce investment.",
    "Human development is broader than productivity.",
    "Access, quality and equity all matter."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-ied-ch8",
  "quizIds": [
    "cbse-12-ied-ch8"
  ],
  "questions": [
    {
      "question": "Distinguish human capital from human development.",
      "answer": "Human capital focuses on people's productive abilities; human development focuses on widening their choices and well-being. Education and health matter in both approaches but have intrinsic value in human development."
    },
    {
      "question": "Explain three sources of human capital formation.",
      "answer": "Education improves knowledge; health improves ability to work and learn; on-the-job training raises practical skills. Migration and information can also improve opportunities."
    },
    {
      "question": "A region opens more schools but learning outcomes remain weak. Explain.",
      "answer": "Enrolment is an input/access measure; skills depend on teaching quality, attendance, resources and inclusion. Policy should check actual learning and barriers."
    }
  ],
  "mcqs": [
    {
      "question": "Which is human capital?",
      "options": [
        "A factory building",
        "A worker's training",
        "A machine",
        "Inventory"
      ],
      "answer": 1,
      "explanation": "Skills embodied in a person are human capital."
    },
    {
      "question": "Human development considers education:",
      "options": [
        "Only if it increases wages",
        "Only for entrepreneurs",
        "As intrinsically valuable",
        "Only as a tax cost"
      ],
      "answer": 2,
      "explanation": "Education widens people's capabilities."
    },
    {
      "question": "A benefit beyond an educated person's private earnings is:",
      "options": [
        "Social awareness",
        "Less information",
        "Guaranteed unemployment",
        "Lower literacy"
      ],
      "answer": 0,
      "explanation": "Education can have wider social benefits."
    },
    {
      "question": "Which measure best checks education quality?",
      "options": [
        "Number of buildings alone",
        "Budget alone",
        "Number enrolled alone",
        "What students actually learn"
      ],
      "answer": 3,
      "explanation": "Learning outcomes assess acquired knowledge and skills."
    }
  ]
}),
  makeMaterial({
  "hubId": "class-12-indian-economic-development",
  "chapterNumber": 5,
  "unit": 7,
  "slug": "rural-development",
  "chapter": "Rural Development",
  "pages": 10,
  "notebook": {
    "range": "Book chapter 9",
    "outcome": "Compare what a farmer keeps after costs and explain how cooperatives can improve bargaining power.",
    "lessons": [
      {"title":"What counts as rural development?","page":3},
      {"title":"Why borrow before the harvest?","page":4},
      {"title":"Who supplies rural credit?","page":5},
      {"title":"What happens after harvest?","page":6},
      {"title":"How does a milk cooperative help?","page":7},
      {"title":"Where does income come from in summer?","page":8},
      {"title":"What changes under organic farming?","page":9},
      {"title":"Choose the better market","page":10}
    ]
  },
  "fileUrl": "/materials/class-12/economics/ied-2026/topic-05-rural-development.pdf",
  "seoTitle": "Class 12 Rural Development Notes PDF",
  "summary": "Follow a Gujarat milk cooperative from collection to sale. Compare rural credit, crop diversification and organic farming, then choose between two markets after spoilage and transport costs.",
  "keyTopics": [
    "More than farming",
    "Credit and cooperatives",
    "Agricultural marketing",
    "Diversification and organic farming"
  ],
  "examFocus": [
    "Rural development includes non-farm livelihoods and basic services.",
    "Credit: affordable, timely and responsible.",
    "Cooperatives and SHGs pool resources.",
    "Marketing: storage, transport, information, fair price discovery.",
    "Diversification spreads risk; organic farming has trade-offs."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-ied-ch9",
  "quizIds": [
    "cbse-12-ied-ch9"
  ],
  "questions": [
    {
      "question": "Why is rural credit necessary?",
      "answer": "Farming expenses occur before harvest income. Affordable timely credit helps buy inputs and invest in assets; it can prevent distress borrowing when linked to viable repayment plans."
    },
    {
      "question": "Explain two benefits of cooperative marketing.",
      "answer": "Pooling output strengthens bargaining power and reduces per-unit transaction costs. Shared storage or processing can reduce post-harvest losses and improve quality."
    },
    {
      "question": "A farmer adds dairy to seasonal wheat and sells through a cooperative. Identify two strategies.",
      "answer": "Diversification creates an additional income source and spreads seasonal risk; cooperative marketing pools milk sales and may improve market access and price negotiation."
    }
  ],
  "mcqs": [
    {
      "question": "Which is an institutional credit source?",
      "options": [
        "Moneylender",
        "Trader's informal loan",
        "Regional rural bank",
        "Neighbour"
      ],
      "answer": 2,
      "explanation": "Regional rural banks are formal institutions."
    },
    {
      "question": "Distress sale is most likely when:",
      "options": [
        "Storage and cash are limited",
        "Farmers have ample storage",
        "Prices are guaranteed in all markets",
        "Transport is free"
      ],
      "answer": 0,
      "explanation": "Immediate cash needs and lack of storage force early sales."
    },
    {
      "question": "Dairy added to crop farming is:",
      "options": [
        "Demonetisation",
        "Diversification",
        "Import substitution",
        "Disinvestment"
      ],
      "answer": 1,
      "explanation": "It creates another livelihood activity."
    },
    {
      "question": "Organic farming always guarantees higher profit.",
      "options": [
        "True",
        "True in all seasons",
        "True with no certification costs",
        "False"
      ],
      "answer": 3,
      "explanation": "Yields, prices and costs determine profit."
    }
  ]
}),
  makeMaterial({
  "hubId": "class-12-indian-economic-development",
  "chapterNumber": 6,
  "unit": 7,
  "slug": "employment-growth-informalisation",
  "chapter": "Employment: Growth and Informalisation",
  "pages": 12,
  "notebook": {
    "range": "Book chapter 10",
    "outcome": "Choose the correct denominator for each rate and recognise disguised unemployment.",
    "lessons": [
      {"title":"Who counts as a worker?","page":3},
      {"title":"Population, labour force and workforce","page":4},
      {"title":"Which denominator should you use?","page":5},
      {"title":"How did participation change?","page":6},
      {"title":"What kind of work does a person do?","page":7},
      {"title":"Formal or informal work?","page":8},
      {"title":"Can a rising number mean a falling share?","page":9},
      {"title":"Why can growth leave workers behind?","page":10},
      {"title":"Which measure fits the job problem?","page":11},
      {"title":"Read the labour survey","page":12}
    ]
  },
  "fileUrl": "/materials/class-12/economics/ied-2026/topic-06-employment-and-informalisation.pdf",
  "seoTitle": "Class 12 Employment: Growth and Informalisation Notes PDF",
  "summary": "Use a survey of 1,000 people to calculate participation, employment and unemployment rates. Read the charts and explain how informal jobs can grow in number while their share falls.",
  "keyTopics": [
    "Who is a worker?",
    "Employment categories and sector changes",
    "Informalisation and jobless growth",
    "Unemployment and policy"
  ],
  "examFocus": [
    "Workforce = employed; labour force = employed + unemployed.",
    "WPR uses population; unemployment rate uses labour force.",
    "Self-employed, regular salaried, casual.",
    "Informal work can lack protection; jobless growth is about output versus jobs.",
    "Policy should address quantity and quality of work."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-ied-ch10",
  "quizIds": [
    "cbse-12-ied-ch10"
  ],
  "questions": [
    {
      "question": "Calculate WPR and unemployment rate from population 500, employed 240, unemployed 60.",
      "answer": "WPR = 240/500 x 100 = 48%. Labour force = 300. Unemployment rate = 60/300 x 100 = 20%."
    },
    {
      "question": "Distinguish disguised and seasonal unemployment.",
      "answer": "Disguised unemployment: some workers add no extra output in the stated situation. Seasonal unemployment: people cannot find work during certain months."
    },
    {
      "question": "GDP rises quickly but jobs rise slowly. What does it show and suggest?",
      "answer": "It illustrates jobless or employment-poor growth. Encourage labour-intensive activities, relevant training and conditions that support job creation and protection."
    }
  ],
  "mcqs": [
    {
      "question": "Unemployment rate uses which denominator?",
      "options": [
        "Total population",
        "Labour force",
        "Employed workers only",
        "GDP"
      ],
      "answer": 1,
      "explanation": "The unemployed are measured as a share of the labour force."
    },
    {
      "question": "Additional farm workers add no output. This illustrates:",
      "options": [
        "Seasonal unemployment",
        "Full employment",
        "Disguised unemployment",
        "Formal employment"
      ],
      "answer": 2,
      "explanation": "Their marginal contribution is zero in the example."
    },
    {
      "question": "A regular employee without protection may be:",
      "options": [
        "Informally employed",
        "Automatically formally employed",
        "Not a worker",
        "Always unemployed"
      ],
      "answer": 0,
      "explanation": "Contract and social protection matter."
    },
    {
      "question": "Jobless growth means:",
      "options": [
        "Output falls always",
        "Employment grows faster than output",
        "No people work",
        "Output grows without comparable job growth"
      ],
      "answer": 3,
      "explanation": "Growth in production does not automatically produce equal employment gains."
    }
  ]
}),
  makeMaterial({
  "hubId": "class-12-indian-economic-development",
  "chapterNumber": 7,
  "unit": 7,
  "slug": "environment-and-sustainable-development",
  "chapter": "Environment and Sustainable Development",
  "pages": 9,
  "notebook": {
    "range": "Book chapter 12",
    "outcome": "Calculate the change in a resource stock and choose a practical way to reduce environmental damage.",
    "lessons": [
      {"title":"What does the environment provide?","page":3},
      {"title":"Can a renewable resource run out?","page":4},
      {"title":"How much pressure can nature take?","page":5},
      {"title":"Why can GDP rise as a river gets dirtier?","page":6},
      {"title":"What causes global warming?","page":7},
      {"title":"What makes development sustainable?","page":8},
      {"title":"Follow the cost through time","page":9}
    ]
  },
  "fileUrl": "/materials/class-12/economics/ied-2026/topic-07-environment-and-sustainable-development.pdf",
  "seoTitle": "Class 12 Environment and Sustainable Development Notes PDF",
  "summary": "Track a village’s groundwater over one year. Compare extraction with recharge, trace the costs of river pollution and distinguish climate mitigation from adaptation.",
  "keyTopics": [
    "Environment and the economy",
    "Economic development and environmental pressure",
    "What sustainable development means",
    "Strategies and practical applications"
  ],
  "examFocus": [
    "Environment supplies, absorbs, supports and enriches life.",
    "Resource use and waste must stay within ecological limits.",
    "Global warming is caused by increased heat-trapping gases.",
    "Sustainable development considers future generations.",
    "Cleaner energy, conservation, waste treatment and fair policies."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-ied-ch12",
  "quizIds": [
    "cbse-12-ied-ch12"
  ],
  "questions": [
    {
      "question": "Explain carrying capacity using a village pond.",
      "answer": "A pond can absorb only a limited amount of waste and regenerate water at a limited rate. If pollution or extraction exceeds these limits, its quality and availability decline."
    },
    {
      "question": "Distinguish global warming and ozone depletion.",
      "answer": "Warming results mainly from increased greenhouse gases and heat trapping. Ozone depletion reduces stratospheric protection from ultraviolet radiation; they are different processes."
    },
    {
      "question": "A town replaces diesel buses with cleaner public transport and treats sewage. Explain two benefits.",
      "answer": "Cleaner transport can reduce local air pollution and emissions. Sewage treatment reduces water pollution and associated health costs; both support sustainable development."
    }
  ],
  "mcqs": [
    {
      "question": "A renewable resource can be depleted if:",
      "options": [
        "Use exceeds regeneration",
        "It always renews instantly",
        "It is never used",
        "Prices fall only"
      ],
      "answer": 0,
      "explanation": "Renewability depends on sustainable extraction."
    },
    {
      "question": "Which is a negative externality?",
      "options": [
        "A worker's salary",
        "A factory's pollution harming neighbours",
        "A student's exam result",
        "A firm's purchase invoice"
      ],
      "answer": 1,
      "explanation": "Others bear costs not fully reflected in the price."
    },
    {
      "question": "Sustainability concerns:",
      "options": [
        "Only current output",
        "Only forests",
        "Present and future needs",
        "Only government revenue"
      ],
      "answer": 2,
      "explanation": "Intergenerational well-being is central."
    },
    {
      "question": "Which strategy directly reduces water extraction pressure?",
      "options": [
        "More leakage",
        "Untreated sewage",
        "Wasteful irrigation",
        "Efficient irrigation"
      ],
      "answer": 3,
      "explanation": "Efficiency reduces water needed for output."
    }
  ]
}),
  makeMaterial({
  "hubId": "class-12-indian-economic-development",
  "chapterNumber": 8,
  "unit": 8,
  "slug": "comparative-development-india-china-pakistan",
  "chapter": "Comparative Development: India, China and Pakistan",
  "pages": 12,
  "notebook": {
    "range": "Book chapter 13",
    "outcome": "Use the same years and units to compare countries, then explain what the figures can establish.",
    "lessons": [
      {"title":"Why compare neighbouring economies?","page":3},
      {"title":"India and China before reform","page":4},
      {"title":"How did China open its economy?","page":5},
      {"title":"India and Pakistan","page":6},
      {"title":"Who grew fastest in each period?","page":7},
      {"title":"Size, growth and urbanisation","page":8},
      {"title":"Which sector supports the most jobs?","page":9},
      {"title":"How can we compare well-being?","page":10},
      {"title":"How to compare without listing facts","page":11},
      {"title":"Make a comparison with evidence","page":12}
    ]
  },
  "fileUrl": "/materials/class-12/economics/ied-2026/topic-08-india-china-and-pakistan.pdf",
  "seoTitle": "Class 12 Comparative Development: India, China and Pakistan Notes PDF",
  "summary": "Compare India, China and Pakistan using dated figures for growth, population, sector shares and living standards. See a worked answer that supports a comparison with evidence.",
  "keyTopics": [
    "Different starting paths",
    "China and Pakistan: policy experiences",
    "Compare population, growth and sectors",
    "Human development and data interpretation"
  ],
  "examFocus": [
    "India: planning from 1951; major reforms in 1991.",
    "China: PRC 1949; reforms from 1978.",
    "Pakistan: planning and changing public/private roles.",
    "Compare growth, population, output and work by sector.",
    "HDI measures health, education and income; cite year and source."
  ],
  "updated": "2026-12-27",
  "quizId": "cbse-12-ied-ch13",
  "quizIds": [
    "cbse-12-ied-ch13"
  ],
  "questions": [
    {
      "question": "Why is GDP alone insufficient to compare countries?",
      "answer": "Total GDP does not account for differences in population or distribution. Per capita measures and indicators of health, education and inequality give a fuller picture."
    },
    {
      "question": "Compare the reform timelines of China and India.",
      "answer": "China began gradual market-oriented reforms in 1978, including agricultural reforms and special economic zones. India undertook major liberalising reforms in 1991 after a macroeconomic crisis."
    },
    {
      "question": "Using 2023 HDI values 0.797, 0.685 and 0.544, compare China, India and Pakistan.",
      "answer": "China had the highest, India was next and Pakistan had the lowest among these three in UNDP's 2025 report. HDI combines health, education and income; it does not fully capture inequality or freedoms."
    }
  ],
  "mcqs": [
    {
      "question": "China's market-oriented reforms began in:",
      "options": [
        "1947",
        "1978",
        "1991",
        "2017"
      ],
      "answer": 1,
      "explanation": "The reform period began in 1978."
    },
    {
      "question": "Which is not a direct HDI dimension?",
      "options": [
        "Health",
        "Education",
        "Military expenditure",
        "Living standards"
      ],
      "answer": 2,
      "explanation": "HDI uses health, education and income measures."
    },
    {
      "question": "For a fair GDP growth comparison use:",
      "options": [
        "Same period and real growth measure",
        "Different periods at random",
        "Only nominal GDP",
        "Only population"
      ],
      "answer": 0,
      "explanation": "Comparable periods and definitions matter."
    },
    {
      "question": "A high services output share implies:",
      "options": [
        "Every worker is in services",
        "No agriculture",
        "No manufacturing",
        "Not necessarily an equally high services employment share"
      ],
      "answer": 3,
      "explanation": "GDP and employment shares measure different things."
    }
  ]
}),
  ...acc11Chapters.map(makeMaterial),
];

export const materialByPath = Object.fromEntries(seoMaterials.map((material) => [material.seo_path, material]));
export const hubByPath = Object.fromEntries(seoHubs.map((hub) => [hub.path, hub]));

export function getHubMaterials(hubId) {
  return seoMaterials
    .filter((material) => material.hubId === hubId)
    .sort((a, b) => a.chapterNumber - b.chapterNumber);
}

export function hasPublishedPdf(material) {
  return material.available !== false && Boolean(material.file_url);
}

export function getHubPdfUrl(material) {
  if (!hasPublishedPdf(material)) return null;
  if (material.hubId === 'class-11-accountancy') return material.file_url;
  if (material.hubId === 'class-11-microeconomics') return material.file_url + '?v=20261224';
  if (material.hubId === 'class-12-macroeconomics' || material.notebook) return material.file_url;
  return null;
}

export function getHubPresentation(hub) {
  const materials = getHubMaterials(hub.id);
  const pdfCount = materials.filter(hasPublishedPdf).length;
  const completePdfCollection = pdfCount > 0 && pdfCount === materials.length;
  return {
    pdfCount: pdfCount + (hub.fullNotebook ? 1 : 0),
    hasPdfs: pdfCount > 0,
    title: pdfCount > 0 ? hub.seoTitle : `Free CBSE ${hub.label} Study Guides`,
    description: completePdfCollection ? hub.description : `Read free CBSE ${hub.label} chapter guides, revision checklists, questions and MCQs. ${pdfCount > 0 ? `${pdfCount} chapter PDFs are available; other notebook editions are in preparation.` : 'PDF notebook editions are in preparation.'}`,
    intro: completePdfCollection ? hub.intro : `Study ${hub.label} with free online chapter overviews, important topics, exam checklists and practice. ${pdfCount > 0 ? `Open the ${pdfCount} published PDFs where a download is shown. Other notebook editions are still in preparation.` : 'PDF notebook editions are still in preparation; the web guides can be read now without an account.'}`,
    linkLabel: `Free ${hub.label} ${pdfCount > 0 ? 'notes PDF' : 'study guides'}`,
    accessText: pdfCount > 0 ? 'Free guides and published PDF downloads' : 'Free online guides · PDFs in preparation',
    studyInstructions: hub.id === 'class-12-business-studies'
      ? 'Open a chapter and use its mind map to recall the main ideas. Choose a lesson to jump to that page. Attempt the case and the six-mark question before reading the model answers.'
      : hub.fullNotebook
      ? 'Use the unit list to choose a topic. Open its lesson list to go to a specific PDF page. Try the quick checks before reading the answers, then use the online guide for MCQs and written practice.'
      : pdfCount > 0
      ? 'Read the chapter overview and key topics, open the PDF where a download is available, and practise the questions. Use the exam checklist to review what you have learned.'
      : 'Read the online chapter overview and key topics, use the exam checklist, and practise the questions and MCQs. Downloadable notebook editions are in preparation.',
  };
}

export function getMaterialPresentation(material) {
  const hasPdf = hasPublishedPdf(material);
  return {
    hasPdf,
    title: hasPdf ? (material.gscTitle || material.seoTitle) : (material.gscTitle || material.seoTitle).replace(/notes\s+pdf/ig, 'Study Guide'),
    description: hasPdf ? (material.gscDescription || material.description) : `Free CBSE Class ${material.class_level} ${material.chapter} online study guide with key topics, revision questions and MCQs. The PDF notebook is in preparation.`,
    heading: hasPdf ? (material.gscH1 || `${material.chapter} Notes PDF`) : (material.gscH1 || `${material.chapter} Study Guide`).replace(/notes\s+pdf/ig, 'Study Guide'),
    intro: hasPdf ? (material.gscIntro || material.summary) : material.summary,
    accessText: hasPdf ? 'Free to view and download with no account required.' : 'Free online guide with no account required. The PDF notebook is in preparation.',
  };
}

export function getImportantQuestions(material) {
  if (material.questions?.length) return material.questions;
  return material.keyTopics.slice(0, 4).map((topic, index) => ({
    question: `What should students explain about ${topic}?`,
    answer: `${topic} is an important part of ${material.chapter}. Begin with its meaning, explain the main elements or relationship clearly, and support the answer with an example, schedule or diagram wherever the chapter requires it. ${material.examFocus[index % material.examFocus.length]}`,
  }));
}

export function getChapterMcqs(material) {
  if (material.mcqs?.length) return material.mcqs;
  const sameSubjectSiblings = getHubMaterials(material.hubId).filter((item) => item.id !== material.id);
  const distractorPool = sameSubjectSiblings.length >= 3
    ? sameSubjectSiblings
    : seoMaterials.filter((item) => item.id !== material.id);
  return material.keyTopics.slice(0, 4).map((topic, index) => {
    const distractors = [1, 2, 3].map((offset) => {
      const sibling = distractorPool[(index + offset - 1) % distractorPool.length];
      return sibling.keyTopics[index % sibling.keyTopics.length];
    });
    const insertAt = (material.chapterNumber + index) % 4;
    const options = [...distractors];
    options.splice(insertAt, 0, topic);
    return {
      question: `Which of the following is directly covered in Chapter ${material.chapterNumber}: ${material.chapter}?`,
      options,
      answer: insertAt,
      explanation: `${topic} is one of the core topics covered in this chapter.`,
    };
  });
}

export function getMaterialFaqs(material) {
  return [
    {
      question: `Are these ${material.chapter} notes free?`,
      answer: !hasPublishedPdf(material) ? `Yes. The online chapter guide and practice are free without registration. ${notebookUpdateNotice}` : `Yes. The complete CBSE Class ${material.class_level} chapter PDF can be viewed online or downloaded without payment or registration.`,
    },
    {
      question: `What is covered in ${material.notebook && !material.notebook.group ? 'Topic' : 'Chapter'} ${material.chapterNumber}?`,
      answer: `The notes cover ${material.keyTopics.slice(0, 3).join(', ')} and the other important concepts listed on this page.`,
    },
    {
      question: 'How should I use these notes for CBSE exam revision?',
      answer: material.available === false ? 'Use the online chapter overview, exam checklist, important questions and MCQs while the notebook is being prepared.' : 'Start with the overview, revise each key topic, read the complete PDF and finish with the exam checklist, important questions and MCQs. Also practise NCERT questions and the latest official CBSE sample papers.',
    },
  ];
}

export function getMaterialStructuredData(material) {
  const hub = hubById[material.hubId];
  const faqs = getMaterialFaqs(material);
  const presentation = getMaterialPresentation(material);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LearningResource',
        '@id': `${SITE_URL}${material.seo_path}#resource`,
        name: presentation.title,
        description: presentation.description,
        url: `${SITE_URL}${material.seo_path}`,
        educationalLevel: `CBSE Class ${material.class_level}`,
        learningResourceType: 'Revision notes',
        isAccessibleForFree: true,
        inLanguage: 'en-IN',
        datePublished: material.updated,
        dateModified: material.updated,
        about: material.keyTopics,
        teaches: material.keyTopics,
        audience: {
          '@type': 'EducationalAudience',
          educationalRole: 'student',
        },
        author: { '@id': `${SITE_URL}/about#smit-thaker` },
        provider: { '@id': `${SITE_URL}/#organization` },
        ...(!presentation.hasPdf ? {} : { associatedMedia: {
          '@type': 'MediaObject',
          contentUrl: `${SITE_URL}${material.file_url}`,
          encodingFormat: 'application/pdf',
        } }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Study Material', item: `${SITE_URL}/study-material` },
          { '@type': 'ListItem', position: 3, name: hub.label, item: `${SITE_URL}${hub.path}` },
          { '@type': 'ListItem', position: 4, name: material.chapter, item: `${SITE_URL}${material.seo_path}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };
}

export function getHubStructuredData(hub) {
  const items = getHubMaterials(hub.id);
  const presentation = getHubPresentation(hub);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}${hub.path}#page`,
        name: presentation.title,
        description: presentation.description,
        url: `${SITE_URL}${hub.path}`,
        isAccessibleForFree: true,
        inLanguage: 'en-IN',
        provider: { '@id': `${SITE_URL}/#organization` },
        ...(hub.fullNotebook ? { hasPart: {
          '@type': 'DigitalDocument', name: hub.fullNotebook.title,
          url: SITE_URL + hub.fullNotebook.pdf, encodingFormat: 'application/pdf',
          isAccessibleForFree: true,
        } } : {}),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: items.length,
          itemListElement: items.map((material, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: material.chapter,
            url: `${SITE_URL}${material.seo_path}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Free CBSE Notes', item: `${SITE_URL}/cbse-notes` },
          { '@type': 'ListItem', position: 3, name: hub.label, item: `${SITE_URL}${hub.path}` },
        ],
      },
    ],
  };
}

