import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { examTests } from "../src/data/examBank.js";
import { authorityGuides } from "../src/data/authorityGuides.js";
import { conceptLabMeta, inflationCases } from "../src/data/conceptLab.js";
import { gsebFreeAccountancyMaterials, accountancy11Part1Coverage, accountancy11Part1Status, accountancy11Part1Numericals } from "../src/data/gsebMaterials.js";
import { libraryGroups, libraryPdfUrl } from "../src/data/notesLibrary.js";
import { PREMIUM_MEGA_PACK } from "../src/data/premiumMegaPack.js";
import {
  DIAGNOSTIC_ROUTES,
  DIAGNOSTIC_TESTS,
} from "../src/data/boardDiagnostic.js";

const BASE = "https://www.smitsircommerce.in";
const SITE = "Smit Sir Commerce";
const source = await readFile(
  new URL("../dist/index.html", import.meta.url),
  "utf8",
);
const distRoot = new URL("../dist/", import.meta.url);
const accountancyChapterLinks = gsebFreeAccountancyMaterials
  .map((item) => `<li><a href="${item.seo_path}">Chapter ${item.chapterNumber}: ${item.chapter} notes PDF</a> — ${item.pages} pages</li>`)
  .join("");

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function notesLibraryHtml(boards = ['CBSE', 'GSEB'], classes = [11, 12], medium = '') {
  return boards.flatMap(board => classes.map(classLevel =>
    `<section data-notes-library-board="${board}-${classLevel}"><h2>${board} Class ${classLevel} — free PDFs</h2>${libraryGroups(board, classLevel, medium).map(group =>
      `<section><h3>${esc(group.name)}</h3><ul>${group.items.map(item => {
        const pdfUrl = libraryPdfUrl(item);
        const label = `${item.chapterNumber ? 'Chapter ' + item.chapterNumber + ': ' : ''}${esc(item.title)}${item.pages ? ' — ' + item.pages + ' pages' : ''} · ${item.medium === 'english' ? 'English medium' : item.medium === 'gujarati' ? 'Gujarati medium' : 'Medium unspecified'}`;
        if (!pdfUrl) return `<li>${label} · <strong>PDF temporarily unavailable.</strong></li>`;
        const href = esc(pdfUrl);
        const resource = esc(`${board} Class ${classLevel} ${group.name}: ${item.title}`);
        const remote = /^https?:/.test(pdfUrl);
        return `<li>${item.cacheVersion ? `<a href="${esc(item.path)}">${label}</a>` : label} · <a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="Open PDF: ${resource}">Open PDF</a> · <a href="${href}" aria-label="${remote ? 'Save' : 'Download'} PDF: ${resource}" ${remote ? 'target="_blank" rel="noopener noreferrer"' : 'download'}>${remote ? 'Save PDF' : 'Download PDF'}</a></li>`;
      }).join('')}</ul></section>`).join('')}</section>`)).join('');
}

function coreNav() {
  return (
    '<nav aria-label="Explore Smit Sir Commerce"><h2>Continue learning</h2><ul>' +
    '<li><a href="/study-material">Notes & PDFs</a></li>' +
    '<li><a href="/quizzes">Practice</a></li>' +
    '<li><a href="/board-exam-diagnostic">Free Board Diagnostic</a></li>' +
    '<li><a href="/tools">Study tools</a></li>' +
    '<li><a href="/premium">₹999 Complete Commerce</a></li>' +
    '<li><a href="/faq">Help & FAQ</a></li>' +
    "</ul></nav>"
  );
}

function schemaFor(page) {
  const graph = [
    {
      "@type": page.collection ? "CollectionPage" : "WebPage",
      "@id": BASE + page.path + "#webpage",
      url: BASE + page.path,
      name: page.title,
      description: page.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": BASE + "/#website" },
      publisher: { "@id": BASE + "/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" },
        {
          "@type": "ListItem",
          position: 2,
          name: page.title,
          item: BASE + page.path,
        },
      ],
    },
  ];
  if (page.product) {
    graph.push({
      "@type": "Product",
      name: "Smit Sir Commerce Premium",
      description: page.description,
      brand: { "@type": "Brand", name: SITE },
      offers: {
        "@type": "Offer",
        price: String(PREMIUM_MEGA_PACK.price),
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: BASE + page.path,
      },
    });
  }
  if (page.boosterProducts?.length) {
    graph.push({
      "@type": "ItemList",
      name: "Class 12 Commerce Board Booster Packs",
      itemListElement: page.boosterProducts.map((name, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name,
          brand: { "@type": "Brand", name: SITE },
          offers: {
            "@type": "Offer",
            price: "199",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: BASE + page.path,
          },
        },
      })),
    });
  }
  if (page.serviceOffers?.length) {
    graph.push({
      "@type": "Service",
      "@id": BASE + page.path + "#service",
      name: "Teaching Material and Website Services for Teachers",
      serviceType:
        "Custom question papers, branded notes, classroom presentations, worksheets and teacher websites",
      provider: { "@id": BASE + "/#organization" },
      areaServed: { "@type": "Country", name: "India" },
      audience: { "@type": "EducationalAudience", educationalRole: "teacher" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Smit Sir Teacher Studio services",
        itemListElement: page.serviceOffers.map(([name, price]) => ({
          "@type": "Offer",
          name,
          price,
          priceCurrency: "INR",
          url: BASE + page.path,
          itemOffered: { "@type": "Service", name },
        })),
      },
    });
  }
  if (page.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }
  if (page.learningResources?.length) {
    graph.push({
      "@type": "ItemList",
      name: "Free GSEB Class 11 Accountancy chapter notes",
      numberOfItems: page.learningResources.length,
      itemListElement: page.learningResources.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "LearningResource",
          name: item.title,
          url: BASE + item.seo_path,
          contentUrl: BASE + item.file_url,
          educationalLevel: "GSEB Class 11",
          learningResourceType: "Concept notes PDF",
          isAccessibleForFree: true,
          inLanguage: "en-IN",
        },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

function buildHtml(page) {
  const fullTitle = page.title + " | " + SITE;
  const canonical = BASE + page.path;
  const robots =
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const structuredData = schemaFor(page);
  const tags = [
    '<meta name="description" content="' + esc(page.description) + '">',
    '<meta name="robots" content="' + robots + '">',
    '<meta name="googlebot" content="' + robots + '">',
    '<meta name="bingbot" content="' + robots + '">',
    '<link rel="canonical" href="' + esc(canonical) + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="' + SITE + '">',
    '<meta property="og:locale" content="en_IN">',
    '<meta property="og:title" content="' + esc(fullTitle) + '">',
    '<meta property="og:description" content="' + esc(page.description) + '">',
    '<meta property="og:url" content="' + esc(canonical) + '">',
    '<meta property="og:image" content="' + BASE + '/og-image.jpg">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + esc(fullTitle) + '">',
    '<meta name="twitter:description" content="' + esc(page.description) + '">',
    '<meta name="twitter:image" content="' + BASE + '/og-image.jpg">',
    '<script type="application/ld+json">' +
      JSON.stringify(structuredData).replaceAll("<", "\\u003c") +
      "</script>",
  ].join("\n");

  return source
    .replace(/<title>.*?<\/title>/s, "<title>" + esc(fullTitle) + "</title>")
    .replace("</head>", tags + "\n</head>")
    .replace('<div id="root"></div>', '<div id="root">' + page.body + "</div>");
}

async function writeRoute(path, html) {
  const relative = path.replace(/^\//, "");
  const clean = join(distRoot.pathname, relative + ".html");
  const directory = join(distRoot.pathname, relative, "index.html");
  await mkdir(dirname(clean), { recursive: true });
  await mkdir(dirname(directory), { recursive: true });
  await writeFile(clean, html, "utf8");
  await writeFile(directory, html, "utf8");
}

const examList = examTests
  .map(
    (test) =>
      '<li><a href="/tests/' +
      esc(test.slug) +
      '">' +
      esc(test.name) +
      "</a> — CBSE Class " +
      test.classLevel +
      " " +
      esc(test.subject) +
      "</li>",
  )
  .join("");

const guideList = authorityGuides
  .map(
    (guide) =>
      '<li><a href="' + esc(guide.path) + '">' + esc(guide.title) + "</a></li>",
  )
  .join("");

const faqs = [
  [
    "Are the published study resources free?",
    "Yes. Published public notes and learning resources marked free can be opened without payment. Some advanced or future features may be labelled separately.",
  ],
  [
    "Which boards are supported?",
    "The website currently separates CBSE and GSEB resources so students can choose the correct board and chapter collection.",
  ],
  [
    "Can I use the website without joining tuition?",
    "Yes. Public notes, practice pages and calculators can be used independently of tuition.",
  ],
  [
    "Where can I read the access rules?",
    "The Access & Learning Policy explains how public learning resources and restricted areas are handled.",
  ],
  [
    "How are original practice questions labelled?",
    "Original Smit Sir Commerce practice is presented as learning material and is not described as an official CBSE or GSEB previous-year paper unless an official source is explicitly identified.",
  ],
  [
    "Are the downloadable PDFs official board textbooks?",
    "No. Public downloadable PDFs on Smit Sir Commerce are study notes, revision resources and learning aids. Prescribed textbooks remain separate source references and are not republished as Smit Sir Commerce material.",
  ],
  [
    "Can I report an error or copyright concern?",
    "Yes. Use the Contact page and share the exact resource URL and concern. The material can then be reviewed, corrected, credited, restricted or removed when appropriate.",
  ],
  [
    "Do free resources require admission?",
    "No. Public notes, quizzes, calculators and study pages can be used without joining a tuition batch or booking a demo.",
  ],
];

const diagnosticLandingPages = Object.values(DIAGNOSTIC_ROUTES).map((route) => {
  const test = DIAGNOSTIC_TESTS[route.testId];
  const topicList = route.topics
    .map((topic) => `<li>${esc(topic)}</li>`)
    .join("");
  return {
    path: route.path,
    title: route.title,
    description: route.description,
    faqs: [
      [
        `Is the ${test.label} diagnostic free?`,
        "Yes. The 15-question test, score, weak-topic analysis and seven-day plan are free and do not require login.",
      ],
      [
        "Does this predict my official board marks?",
        "No. It is an original educational self-check designed to identify revision priorities, not an official marks prediction.",
      ],
    ],
    body:
      `<main class="page-container section-padding" data-prerendered="subject-diagnostic"><article><p><strong>${esc(route.eyebrow)}</strong></p><h1>${esc(route.heading)}</h1><p>${esc(route.intro)}</p><p>Answer 15 original questions and immediately receive a percentage score, topic-by-topic diagnosis, three weak areas and a personalised seven-day revision plan. No account or payment is needed.</p><h2>Topics checked</h2><ul>${topicList}</ul><h2>What you receive</h2><ul><li>Instant readiness score</li><li>Weak-topic analysis</li><li>Seven-day recovery plan</li><li>Downloadable and shareable scorecard</li></ul><p>This self-check is not an official board paper or a guaranteed marks prediction. The ₹199 subject-pack reservation and ₹699 Mega Premium option are separate and optional.</p><p><a href="${esc(route.path)}">Start the free ${esc(test.shortLabel)} diagnostic</a> · <a href="${esc(test.revisionPath)}">Open free revision resources</a> · <a href="/board-exam-diagnostic">See every diagnostic</a></p>` +
      coreNav() +
      "</article></main>",
  };
});

const pages = [
  {
    path: "/cbse-class-12-accountancy-financial-ratios-notes",
    title: "CBSE Class 12 Financial Ratios — Free Web Guide",
    description:
      "Free CBSE Class 12 Accountancy web guide to the four ratio families, core formula ingredients and worked Current Ratio examples. Read online without an account.",
    collection: false,
    faqs: [
      ["Can I download the Financial Ratios PDF?", "The downloadable PDF sample is temporarily unavailable. This online guide, its formulas and worked Current Ratio examples remain free to read without an account."],
      ["Does this web guide include numericals?", "Yes. This page includes two worked Current Ratio examples: a direct calculation from current assets and current liabilities, and a reverse calculation using working capital."],
      ["What is the Current Ratio formula?", "Current Ratio equals Current Assets divided by Current Liabilities."],
      ["What is the Quick Ratio formula?", "Quick Ratio equals Quick Assets divided by Current Liabilities."],
    ],
    body:
      '<main class="page-container section-padding" data-prerendered="financial-ratios"><article><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/premium">Premium</a> / Financial Ratios</nav><p><strong>CBSE Class 12 · Accountancy · Free web guide</strong></p><h1>Financial Ratios explained visually.</h1><p>Learn the four ratio families, identify the correct figures and work through two Current Ratio examples. This free CBSE Class 12 guide introduces the logic behind the formulas and links to calculators for further practice.</p><p role="status"><strong>PDF sample temporarily unavailable.</strong> The download link has been removed while access is restored. You can read all the web-guide content below without signing in.</p><h2>The four ratio families</h2><ul><li><strong>Liquidity:</strong> Can the business meet short-term obligations? Examples: Current Ratio and Quick Ratio.</li><li><strong>Solvency:</strong> How safely is long-term debt financed? Examples: Debt-Equity, Proprietary and Interest Coverage.</li><li><strong>Activity:</strong> How efficiently are assets and working capital used? Examples: Inventory, Receivables, Payables and Turnover Ratios.</li><li><strong>Profitability:</strong> How effectively does the business generate profit? Examples: Gross Profit, Operating, Net Profit and ROI.</li></ul><h2 id="ratio-formulas">Core formula ingredients</h2><ul><li><strong>Current Ratio:</strong> Current Assets ÷ Current Liabilities</li><li><strong>Quick Ratio:</strong> Quick Assets ÷ Current Liabilities</li><li><strong>Working Capital:</strong> Current Assets − Current Liabilities</li><li><strong>Average Inventory:</strong> (Opening Inventory + Closing Inventory) ÷ 2</li><li><strong>Capital Employed:</strong> Shareholders’ Funds + Long-term Debt</li><li><strong>EBIT / PBIT:</strong> Profit before Interest and Tax</li></ul><h2>Ratio analysis is mostly a classification problem</h2><p>The arithmetic is usually short. Select the correct accounting figures, place them in the right numerator and denominator, and explain what the result means. Check whether the answer should be written as :1, a percentage or times.</p><h2>Current Ratio — direct and reverse thinking</h2><h3>Direct: CA ₹7,20,000 · CL ₹3,00,000</h3><p>Current Ratio = Current Assets ÷ Current Liabilities = ₹7,20,000 ÷ ₹3,00,000 = 2.40 : 1.</p><h3>Reverse: WC ₹4,50,000 · CL ₹3,00,000</h3><p>Current Assets = Working Capital + Current Liabilities = ₹7,50,000. Current Ratio = ₹7,50,000 ÷ ₹3,00,000 = 2.50 : 1.</p><h2>Practise, then verify your method</h2><p>Work out the ratio first, then use the calculator to check the formula and arithmetic. The web guide and calculators remain free while the downloadable sample is unavailable.</p><p><a href="/tools/current-ratio-calculator">Use the Current Ratio calculator</a> · <a href="/tools/debt-equity-ratio-calculator">Use the Debt-Equity calculator</a> · <a href="/premium/cbse-12-accountancy">Check Accountancy Premium availability</a></p><h2>Can I download the Financial Ratios PDF?</h2><p>The downloadable PDF sample is temporarily unavailable. This online guide, its formulas and worked Current Ratio examples remain free to read without an account.</p><h2>Does this web guide include numericals?</h2><p>Yes. This page includes two worked Current Ratio examples: a direct calculation from current assets and current liabilities, and a reverse calculation using working capital.</p><h2>What is the Current Ratio formula?</h2><p>Current Ratio equals Current Assets divided by Current Liabilities.</p><h2>What is the Quick Ratio formula?</h2><p>Quick Ratio equals Quick Assets divided by Current Liabilities.</p>' +
      coreNav() +
      "</article></main>",
  },
  {
    ...conceptLabMeta,
    body: `<main class="page-container section-padding"><article><p>Smit Sir Commerce · Free interactive practice</p><h1>Commerce Concept Lab: Make economics click.</h1><p>Explore how inflation and income changes affect purchasing power. Change the basket price and income sliders, then explain five everyday situations. Explanations are available in English and Hindi. No account or payment is required.</p><h2>The purchasing-power experiment</h2><p>A fictional starting income of ₹10,000 buys ten ₹1,000 baskets. With a 25% basket price rise and unchanged income, it buys eight baskets: 20% less purchasing power. Equal percentage increases in income and prices preserve purchasing power.</p><h2>Find the clue in each case</h2>${inflationCases.map(item => `<section><h3>${esc(item.title)}</h3><p>${esc(item.story)}</p><p>${esc(item.exam)}</p></section>`).join('')}<p>Each case includes a new follow-up question, a model exam explanation and a shareable case link. Progress is remembered on this device when local storage is available.</p><p><a href="/gseb/class-12/economics/money-and-inflation-notes.html">GSEB Money and Inflation notes</a> · <a href="/quizzes?board=GSEB&amp;class=12&amp;subject=Economics">GSEB chapter quizzes</a> · <a href="/cbse/class-12/macroeconomics-notes">CBSE Macroeconomics notes</a></p>${coreNav()}</article></main>`,
  },
  {
    path: "/board-booster-packs",
    title: "₹199 Class 12 Commerce Board Booster Packs",
    description:
      "Original CBSE and GSEB Class 12 Commerce Board Booster packs with a seven-day plan, three exam-style tests, answers, weak-topic worksheet and final revision checklist.",
    collection: true,
    boosterProducts: [
      "CBSE Class 12 Business Studies Board Booster",
      "CBSE Class 12 Economics Board Booster",
      "GSEB Class 12 Economics Board Booster",
    ],
    faqs: [
      [
        "What is included in each Board Booster pack?",
        "Each 14-page pack includes a chapter-priority roadmap, seven-day timetable, high-yield concepts, common mistakes, three original 20-mark tests, complete answers, a weak-topic worksheet and final checklist.",
      ],
      [
        "Is the ₹199 reservation a payment?",
        "No. The form only reserves the launch price. The exact pack, official payment recipient and delivery terms are confirmed before payment.",
      ],
      [
        "Are these official board papers?",
        "No. They are original educational practice packs designed for focused revision. Students should verify the latest official syllabus and school instructions.",
      ],
    ],
    body:
      '<main class="page-container section-padding" data-prerendered="board-booster-catalog"><article><p><strong>Prepared revision packs · ₹199 each</strong></p><h1>Class 12 Commerce Board Booster Packs</h1><p>Choose a focused revision system for CBSE Class 12 Business Studies, CBSE Class 12 Economics or GSEB Class 12 Economics. Each product is already prepared and is delivered privately after payment verification.</p><h2>Choose a subject</h2><ul><li>CBSE Class 12 Business Studies Board Booster</li><li>CBSE Class 12 Economics Board Booster</li><li>GSEB Class 12 Economics Board Booster</li></ul><h2>Included in every 14-page pack</h2><ul><li>Chapter-priority roadmap and seven-day timetable</li><li>High-yield concepts and common mistakes</li><li>Three original 20-mark exam-style tests</li><li>Complete answers and suggested checking guidance</li><li>Weak-topic improvement worksheet and final checklist</li></ul><p>The reservation form does not collect payment. Pay only after the exact subject pack, official payment recipient and delivery terms are confirmed. These are original educational practice packs, not official board papers or guaranteed marks.</p><p><a href="/board-booster-packs">View packs and reserve</a> · <a href="/board-exam-diagnostic">Take the free diagnostic first</a></p>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/board-exam-diagnostic",
    title: "Free Class 12 Commerce Board Exam Diagnostic Test",
    description:
      "Take a free 15-question CBSE or GSEB Class 12 Commerce diagnostic and get an instant weak-topic report with a seven-day revision plan.",
    faqs: [
      [
        "Is the Board Exam Diagnostic free?",
        "Yes. The 15-question diagnostic, score, weak-topic analysis and seven-day plan are free and do not require login.",
      ],
      [
        "Which subjects are available?",
        "The initial diagnostic supports CBSE Class 12 Business Studies, CBSE Class 12 Economics and GSEB Class 12 Economics.",
      ],
    ],
    body:
      '<main class="page-container section-padding" data-prerendered="board-exam-diagnostic"><article><p><strong>Free five-minute assessment</strong></p><h1>Class 12 Commerce Board Exam Diagnostic Test</h1><p>Answer 15 mixed questions and immediately see your readiness score, three weakest topics and a practical seven-day revision plan. No login or payment is required for the diagnostic.</p><h2>Choose a free diagnostic</h2><ul><li>CBSE Class 12 Business Studies</li><li>CBSE Class 12 Economics</li><li>GSEB Class 12 Economics</li></ul><h2>What the result includes</h2><ul><li>A percentage score and readiness band.</li><li>Topic-by-topic performance.</li><li>Your three weakest areas.</li><li>A personalised seven-day recovery plan.</li><li>A branded scorecard you can download and share.</li></ul><p>The result is an educational self-check and not an official predicted board score. A ₹199 subject-focused Board Booster and the separate ₹699 Mega Premium plan are optional; free public resources remain free.</p><p><a href="/board-exam-diagnostic">Start the free diagnostic</a> · <a href="/cbse/class-12/business-studies-important-questions">Revise Business Studies</a> · <a href="/cbse/class-12/economics-revision-guide">Revise Economics</a></p>' +
      coreNav() +
      "</article></main>",
  },
  ...diagnosticLandingPages,
  {
    path: "/services-for-teachers",
    title: "Question Paper, Notes & PPT Services for Teachers",
    description:
      "Custom question papers, answer keys, branded notes, teaching PPTs, worksheets and websites for teachers, schools and coaching classes in India. Pricing from ₹499.",
    collection: true,
    serviceOffers: [
      ["Custom exam paper and answer key", "499"],
      ["Branded chapter notes PDF", "999"],
      ["Teaching PPT, worksheet and test bundle", "1499"],
      ["Teacher or coaching website", "4999"],
      ["Monthly teaching content package", "2999"],
    ],
    faqs: [
      [
        "Are these fixed final prices?",
        "They are starting prices for the listed standard scope. The final price is confirmed after the chapter, length, format, deadline and revision requirement are checked.",
      ],
      [
        "Do I pay before submitting the form?",
        "No. Submit the requirement first and pay only after the exact scope, final price, delivery date and payment recipient are confirmed.",
      ],
      [
        "Can you copy another publisher’s PDF or question bank?",
        "No. The service creates original material from the syllabus and the client’s instructions. Copyrighted publications are not copied or rebranded.",
      ],
      [
        "Which boards are supported?",
        "CBSE and GSEB Commerce are the strongest current focus. Other curricula can be considered after the source material and scope are checked.",
      ],
    ],
    body:
      '<main class="page-container section-padding" data-prerendered="teacher-services"><article><p><strong>Smit Sir Teacher Studio</strong> · Services for teachers, schools and coaching classes</p><h1>Custom question papers, branded notes, teaching PPTs and websites</h1><p>Order original, classroom-ready teaching material without building every paper, worksheet and presentation from zero. Every project starts with a written scope, final price and delivery-date confirmation before payment.</p><h2>Services and starting prices</h2><ul><li><strong>Custom exam paper + answer key — ₹499:</strong> syllabus-aligned questions, marks pattern, instructions and separate answer key.</li><li><strong>Branded chapter notes / PDF — ₹999:</strong> original concept explanations, examples, recap boxes and print-ready teacher branding.</li><li><strong>PPT + worksheet + test bundle — ₹1,499:</strong> connected classroom slides, student practice and assessment.</li><li><strong>Teacher or coaching website — from ₹4,999:</strong> mobile-friendly pages, enquiry focus, basic search setup and deployment guidance.</li><li><strong>Monthly teaching content package — ₹2,999/month:</strong> an agreed monthly mix of teaching and promotion assets.</li></ul><h2>How an order works</h2><ol><li>Send the curriculum, topic, format, branding and deadline through the private request form.</li><li>Receive the exact deliverables, final quote, delivery date and payment instructions.</li><li>Review the first draft, request the included standard revision and receive the final files.</li></ol><h2>Payment and copyright protection</h2><p>Do not pay only because a starting price appears on this page. Pay after the scope, final amount, delivery date and official recipient are confirmed. The service creates original material and does not copy or rebrand third-party copyrighted publications.</p><h2>Inspect real published work</h2><ul><li><a href="/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-1-nature-and-significance-of-management-notes">GSEB Class 12 OCM notes sample</a></li><li><a href="/cbse/class-12/business-studies-case-study-questions">Business Studies question-writing sample</a></li><li><a href="/quizzes">Commerce practice system sample</a></li><li><a href="/teacher-guides">Free teacher resource hub</a></li></ul><p><a href="/services-for-teachers#teacher-service-order">Request a Teacher Studio quote</a> · <a href="/terms">Terms of Use</a> · <a href="/privacy">Privacy Policy</a></p>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/premium",
    title: "₹699 Commerce Mega Premium — All Current Premium Resources",
    description:
      "Get the complete current Smit Sir Commerce Premium ecosystem for ₹699 one time: protected Commerce PDFs, Accountancy and Economics libraries, advanced practice and Premium study tools.",
    product: true,
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><p><strong>Smit Sir Commerce Premium</strong></p><h1>Commerce Mega Premium — complete current Premium access for ₹699</h1><p>The ₹699 Commerce Mega Premium Pack is the all-in-one option for students who want the complete Premium ecosystem currently published on Smit Sir Commerce. Free public notes and practice remain available without buying Premium.</p><h2>What the ₹699 Mega Premium includes</h2><ul><li><strong>GSEB Std. 11 Accountancy Part 1:</strong> 720-page master book plus 10 detailed chapter PDFs with formats, worked numericals, practice and MCQs.</li><li><strong>CBSE Class 12 Accountancy Parts I & II:</strong> 10 Premium master chapters across 521 pages.</li><li><strong>GSEB Std. 12 Economics:</strong> 10 Premium revision PDFs across 117 pages plus Hard and Extreme practice.</li><li><strong>CBSE Class 12 Economics:</strong> 18 chapter deep-dives, 360 concept explanations and 360 worked challenges.</li><li><strong>CBSE Class 11 Microeconomics:</strong> 13 chapter deep-dives, 260 concept explanations and 260 worked challenges.</li><li><strong>Premium practice and tools:</strong> Pro-labelled tests, Hard and Extreme practice and the Premium-gated study features currently published on the platform.</li></ul><h2>How secure access works</h2><ol><li><a href="/login">Create or sign in to your student account</a>.</li><li>Choose Mega Premium or a focused ₹199 Board Booster if you only need one subject.</li><li>Secure Cashfree checkout creates an order tied to the signed-in student account.</li><li>Access is granted only after the server verifies the successful payment status.</li></ol><p>Existing free resources remain free, and existing legacy full-library Premium accounts continue to be recognised.</p><p><a href="/board-booster-packs">Compare ₹199 focused packs</a> · <a href="/quizzes">Try free practice first</a> · <a href="/my-purchases">Open My Purchases</a> · <a href="/terms">Read the Terms</a></p>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/premium/cbse-12-accountancy",
    title: "CBSE Class 12 Accountancy Premium Notes — Parts I & II",
    description:
      "Browse 10 Smit Sir Commerce CBSE Class 12 Accountancy Premium master chapters across Parts I and II: 521 pages of concepts, numericals, formats, MCQs, cases and exam practice.",
    collection: true,
    body:
      '<main class="page-container section-padding" data-prerendered="cbse12-accountancy-premium"><article><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/premium">Premium</a> / CBSE Class 12 Accountancy</nav><p><strong>CBSE · Class 12 · Accountancy · Premium</strong></p><h1>CBSE Class 12 Accountancy Premium — Parts I & II</h1><p>Find all 10 Premium master chapters in one organised library. Part I contains six partnership-accounting chapters (143 pages). Part II contains four company-accounts and financial-analysis chapters (378 pages). Total: 521 pages.</p><h2>Part I — Partnership Accounts</h2><ol><li><a href="/premium/cbse-12-accountancy?chapter=part-1-chapter-1">Partnership Accounting — Fundamentals — 54 pages</a></li><li><a href="/premium/cbse-12-accountancy?chapter=part-1-chapter-2">Goodwill: Nature and Valuation — 20 pages</a></li><li><a href="/premium/cbse-12-accountancy?chapter=part-1-chapter-3">Change in Profit-Sharing Ratio — 15 pages</a></li><li><a href="/premium/cbse-12-accountancy?chapter=part-1-chapter-4">Admission of a Partner — 20 pages</a></li><li><a href="/premium/cbse-12-accountancy?chapter=part-1-chapter-5">Retirement or Death of a Partner — 17 pages</a></li><li><a href="/premium/cbse-12-accountancy?chapter=part-1-chapter-6">Dissolution of a Partnership Firm — 17 pages</a></li></ol><h2>Part II — Company Accounts & Financial Analysis</h2><ol><li><a href="/premium/cbse-12-accountancy?chapter=part-2-chapter-1">Issue of Share Capital — 62 pages</a></li><li><a href="/premium/cbse-12-accountancy?chapter=part-2-chapter-2">Issue of Debentures — 91 pages</a></li><li><a href="/premium/cbse-12-accountancy?chapter=part-2-chapter-3">Financial Statements & Analysis — 93 pages</a></li><li><a href="/premium/cbse-12-accountancy?chapter=part-2-chapter-4">Comparative & Common-Size Statements — 132 pages</a></li></ol><h2>What students get</h2><p>The collection is built around teacher-style concepts, accounting logic, formats, journal-entry treatment, worked numericals, MCQs, cases, revision and exam practice. The chapter list is public; protected PDF files open only after matching Premium access is verified.</p><p><a href="/study-material?board=CBSE&class=12&subject=Accountancy">Find it from Study Material</a> · <a href="/premium">See full Premium</a> · <a href="/quizzes">Open Practice</a></p>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/courses",
    title: "Commerce Courses — Class 11 & 12",
    description:
      "Explore Class 11 and 12 Commerce learning resources for Economics, Business Studies and related school Commerce preparation.",
    collection: true,
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><h1>Commerce courses for Class 11 & 12</h1><p>This course hub is built around the school Commerce topics that are actually published on Smit Sir Commerce. Students can begin with chapter notes, then move into one clear practice desk and useful calculators instead of treating every activity as a separate product.</p><p>For Class 11, the strongest current learning path is Microeconomics, where chapter resources can be used together with concept practice and numerical tools. For Class 12, students can revise Economics and Business Studies through chapter-wise material, exam practice and topic-specific support. The site also includes Entrepreneurship and Physical Education learning support where published.</p><h2>How to use the course hub</h2><p>Choose your class and subject first. Read one chapter resource, close the notes and try to explain the idea in your own words. Then attempt chapter practice. If the mistake is numerical, use the relevant calculator only to verify your method after you have attempted the working yourself. Use timed Exam Mode only when you specifically want exam-condition practice.</p><h2>Start learning now</h2><ul><li><a href="/study-material">Free chapter-wise study material</a></li><li><a href="/cbse-notes">CBSE Commerce notes</a></li><li><a href="/quizzes">Commerce practice</a></li><li><a href="/live-classes">Live-class information</a></li></ul>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/study-material",
    title: "Free CBSE & GSEB Commerce Study Material",
    description:
      "Free CBSE and GSEB Class 11–12 Commerce notes by subject and chapter. Open the original notebook PDFs and study guides directly, without login.",
    collection: true,
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><h1>Notes &amp; PDF Library</h1><p>Find free Class 11 and 12 Commerce notes by board, subject and chapter. Each listing identifies the language of the material. Open or download available PDFs without signing in.</p>' +
      notesLibraryHtml() +
      '<h2>More resources</h2><p><a href="/cbse-commerce-workbooks.html">Practice papers</a> · <a href="/quizzes">Practice</a> · <a href="/premium">Premium resources</a></p><h2>Need a teacher’s help in Mehsana?</h2><p>Free notes stay free. For personal Economics, Business Studies or Entrepreneurship tuition, <a href="/commerce-coaching-mehsana">ask about a demo and batch availability</a>.</p>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/gseb-class-11-accountancy-notes",
    title: "GSEB Class 11 Accountancy Notes PDF — Free Chapters",
    description:
      `Download free GSEB Class 11 Accountancy Part 1 notes PDF. ${accountancy11Part1Coverage} ${accountancy11Part1Numericals}`,
    collection: true,
    learningResources: gsebFreeAccountancyMaterials,
    faqs: [
      ["Are these GSEB Class 11 Accountancy notes free?", "Yes. Every currently available chapter can be opened or downloaded without payment or registration."],
      ["Do these PDFs contain Accountancy numericals?", accountancy11Part1Numericals],
      ["Which chapter is currently missing?", accountancy11Part1Status],
      ["Which Premium chapters will be free demos?", "When the detailed numerical collection is published, Chapters 1 and 2 are planned as free demos. Chapters 3–10 will form the Premium numerical collection."],
    ],
    body:
      '<main class="page-container section-padding" data-prerendered="gseb-accountancy-hub"><article><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/study-material">Study Material</a> / GSEB Class 11 Accountancy</nav><p><strong>GSEB · Class 11 · Accountancy</strong></p><h1>Free GSEB Class 11 Accountancy Notes PDF</h1><p>Study Gujarat Board Accountancy chapter by chapter with simple English-medium concept explanations. ' + accountancy11Part1Coverage + ' ' + accountancy11Part1Numericals + '</p><h2>Free chapter-wise Accountancy notes</h2><ol>' +
      accountancyChapterLinks +
      '</ol><p>' + accountancy11Part1Status + '</p><h2>Your Accountancy Quest</h2><p>Students can mark each available chapter as studied, see their progress and continue automatically from the next unfinished chapter. Progress is saved on the student’s device without requiring an account.</p><h2>Free concept notes and future numerical practice</h2><p>' + accountancy11Part1Numericals + ' No unavailable PDF is presented as ready.</p><h2>How to study these chapters</h2><ol><li>Read one concept or format at a time.</li><li>Close the notes and recall the main idea in your own words.</li><li>Match the concept with your current GSEB textbook and school work.</li><li>Attempt written sums separately when numerical practice is available.</li></ol><h2>Frequently asked questions</h2><h3>Are these notes free?</h3><p>Yes. All available chapter PDFs can be opened or downloaded without registration.</p><h3>Which chapter is missing?</h3><p>' + accountancy11Part1Status + '</p><p><a href="/study-material">Browse all study material</a> · <a href="/quizzes">Practise Commerce quizzes</a></p>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/quizzes",
    title: "Commerce Practice — Class 11 & 12",
    description:
      "Source-backed Commerce practice for Class 11 and 12, organised by board, class, subject, chapter and four levels: Easy, Moderate, Hard and Extreme.",
    collection: true,
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><h1>Commerce practice — Class 11 & 12</h1><p>Start with Class 11 Microeconomics, Class 12 Macroeconomics or Indian Economic Development. Choose a chapter and difficulty, answer each question and read the explanation.</p><ul><li><a href="/quizzes?subject=micro">Class 11 Microeconomics practice</a></li><li><a href="/quizzes?subject=macro">Class 12 Macroeconomics practice</a></li><li><a href="/quizzes?subject=ied">Indian Economic Development practice</a></li></ul><h2>Four levels in every verified practice pack</h2><ul><li><strong>Easy:</strong> definitions and direct recall.</li><li><strong>Moderate:</strong> concept understanding.</li><li><strong>Hard:</strong> application and tricky choices.</li><li><strong>Extreme:</strong> higher-level application.</li></ul><h2>Full Economics practice banks now published</h2><p>CBSE Class 11 Introductory Microeconomics contains 13 chapter quiz packs with 520 questions. CBSE Class 12 Economics is separated into 5 Introductory Macroeconomics units with 200 questions and 13 Indian Economic Development chapter packs with 520 questions. Each pack has 10 Easy, 10 Moderate, 10 Hard and 10 Extreme questions. Business Studies and GSEB practice remains source-controlled separately.</p><h2>Accuracy before quantity</h2><p>Subjects without a reliable source remain marked as source needed instead of showing fake quiz counts or broken start buttons. An automated quiz audit checks pack IDs, levels, question counts, answer indexes, four-option structure, explanations and source labels before production builds are allowed to deploy.</p><ul><li><a href="/study-material">Study material</a></li><li><a href="/daily-practice">Daily Commerce practice</a></li><li><a href="/teacher-guides">Teacher Guides</a></li></ul>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/exam-mode",
    title: "Advanced CBSE Commerce Exam Mode",
    description:
      "Take timed CBSE Commerce practice tests with question navigation, review and post-test weak-topic analysis.",
    collection: true,
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><h1>Advanced Commerce exam mode</h1><p>Use timed practice when you want to test recall and decision-making under exam conditions. Select a published exam below, then review your weak topics after submission.</p><h2>Choose an exam</h2><ul>' +
      examList +
      '</ul><p><a href="/quizzes">Return to Commerce Practice</a>.</p>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/daily-practice",
    title: "Daily 10 Commerce Practice",
    description:
      "Build a consistent Commerce revision habit with short daily CBSE questions, then continue to chapter practice and full tests.",
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><h1>Daily Commerce practice</h1><p>Short daily practice helps reveal weak concepts before they accumulate. The goal is not to spend hours on random questions; it is to keep important definitions, relationships and numerical steps active in memory between larger revision sessions.</p><p>A simple routine is to attempt the daily questions without notes, check the explanation, and write down only the concepts you could not justify confidently. If a mistake comes from forgetting a definition, revise that definition with an example. If it comes from a numerical step, redo the calculation from the beginning rather than memorising the final answer. If the same topic appears weak for several days, move from daily practice to the full chapter resource.</p><h2>Use the right level of practice</h2><p>Daily questions are best for consistency. Chapter practice is better when one topic needs focused work, while a timed test is useful only after several chapters have been revised. This progression keeps practice connected to learning instead of turning it into repeated guessing.</p><ul><li><a href="/quizzes">Chapter practice</a></li><li><a href="/cbse-practice">CBSE written practice</a></li><li><a href="/study-coach">Study coach and chapter mastery</a></li></ul>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/study-coach",
    title: "Commerce Study Coach & Chapter Mastery",
    description:
      "Use chapter mastery and study missions to organise Commerce revision around weak topics and consistent practice.",
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><h1>Commerce study coach</h1><p>Turn scattered revision into a simple cycle: learn a chapter, practise it, identify weak areas and return to the exact topic that needs work. The study coach is designed to organise that cycle; it is not a replacement for your textbook, class teaching or your own written practice.</p><p>Begin by selecting the chapter you are currently studying. After reading, try a short practice activity without notes. A low score is useful only if you can classify the reason: concept not understood, formula forgotten, question misread, weak answer structure or lack of revision. Once the reason is clear, choose the smallest next action that fixes it. For example, a formula mistake needs a fresh numerical attempt, while a Business Studies keyword mistake may need a short recall card and one written answer.</p><h2>Build mastery gradually</h2><p>Do not try to make every chapter perfect in one sitting. Revisit weak areas after a gap, use mixed tests when several chapters are ready, and compare your newer attempts with the earlier ones. The aim is to make your next revision session more specific and useful.</p><ul><li><a href="/study-material">Choose study material</a></li><li><a href="/daily-practice">Build a daily practice habit</a></li><li><a href="/study-tools">Use revision and calculator tools</a></li><li><a href="/marks-recovery">Find where marks are being lost</a></li></ul>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/study-tools",
    title: "Commerce Study Toolkit",
    description:
      "Use free Commerce study tools, revision planning and topic resources for Class 11 and 12 Economics, Business Studies and Accountancy learning.",
    collection: true,
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><h1>Commerce study toolkit</h1><p>Combine notes with calculators, chapter practice, revision guides and exam preparation instead of using each resource in isolation.</p><h2>Free calculators and diagnostics</h2><ul><li><a href="/tools">Commerce calculator hub</a></li><li><a href="/marks-recovery">Marks Recovery diagnostic</a></li><li><a href="/cbse-practice">CBSE chapter practice</a></li></ul><h2>Exam-focused learning guides</h2><ul>' +
      guideList +
      "</ul>" +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/live-classes",
    title: "CBSE Commerce Live Classes",
    description:
      "Learn about live CBSE Commerce class options and continue with free notes, tests and online or offline batch information.",
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><h1>CBSE Commerce live classes</h1><p>Live classes are intended for students who want real-time explanation, question discussion and a regular study routine in addition to the public resources on the website. Joining a batch is not required to use the free notes, calculators and practice pages.</p><p>Before choosing a live class, compare what you actually need. A student who understands concepts but lacks revision may benefit more from structured tests and practice. A student who repeatedly gets stuck while learning a chapter may benefit from live explanation and the chance to ask questions immediately. Bringing a recent school test or a list of weak chapters to a demo makes the discussion more useful than choosing a batch only from a timetable.</p><h2>What to do before a demo</h2><p>Review one difficult topic, note the exact point where you get confused and keep your latest test paper nearby if available. During the demo or paper analysis, focus on whether the explanation helps you solve the problem independently. Current batch timing, mode and availability should be confirmed before making any admission decision.</p><ul><li><a href="/online-batch">Online Commerce batch</a></li><li><a href="/offline-batch">Offline Commerce batch in Mehsana</a></li><li><a href="/book-demo">Request a free demo or paper analysis</a></li><li><a href="/study-material">Use free study material</a></li></ul>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/online-batch",
    title: "Online CBSE Commerce Coaching",
    description:
      "Online CBSE Commerce learning support for Class 11 and 12 with connected notes, practice, tests and demo information.",
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><h1>Online CBSE Commerce coaching</h1><p>Online learning support is designed to combine live concept teaching with the same free notes, practice pages, calculators and tests available on the website. It can suit students who need a fixed learning routine but cannot attend regularly in Mehsana.</p><p>The useful part of online coaching is not simply watching a class on a screen. A student should still solve questions independently, write answers and return with specific doubts. For Economics, that may mean attempting the numerical before class and checking the step where the calculation went wrong. For Business Studies, it may mean writing a short answer and checking whether the correct concept and keywords were used.</p><h2>Check fit before joining</h2><p>Use the free resources first and request a demo if you want to understand the teaching approach. Confirm the current schedule, subjects covered, learning mode and batch availability before making an admission decision. If your main need is only extra practice, the public practice desk may already be useful without joining a batch.</p><ul><li><a href="/live-classes">Live-class information</a></li><li><a href="/offline-batch">Compare offline learning in Mehsana</a></li><li><a href="/book-demo">Request a free demo</a></li><li><a href="/cbse-notes">Use free CBSE notes first</a></li></ul>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/offline-batch",
    title: "Offline Commerce Coaching in Mehsana",
    description:
      "Offline CBSE Commerce coaching information for Class 11 and 12 students in Mehsana with free learning resources and demo support.",
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><h1>Offline Commerce coaching in Mehsana</h1><p>Offline Commerce support in Mehsana is for students who prefer face-to-face explanation, a fixed study routine and the ability to discuss doubts directly during class. The website remains useful before and after class because the public notes, calculators and practice can be used independently.</p><p>Before deciding whether offline coaching is suitable, identify the problem you actually want to solve. Some students need concept explanation, some need answer-writing discipline and others mainly need consistent testing. A recent school paper is especially useful because it shows whether marks are being lost through understanding, calculation, interpretation, presentation or incomplete revision.</p><h2>Try the learning approach first</h2><p>Students can use the free public resources and request a paper analysis or demo before making an admission decision. Bring one difficult chapter or recent test to the discussion and judge the class by whether the explanation helps you solve a similar question yourself. Current batch timing, seat availability and subject coverage should always be confirmed directly because these can change during the academic year.</p><ul><li><a href="/commerce-coaching-mehsana">Commerce tuition in Mehsana</a></li><li><a href="/live-classes">Live-class information</a></li><li><a href="/online-batch">Compare online learning</a></li><li><a href="/book-demo">Request a free demo or paper analysis</a></li></ul>' +
      coreNav() +
      "</article></main>",
  },
  {
    path: "/faq",
    title: "CBSE Commerce Coaching FAQ",
    description:
      "Answers about Smit Sir Commerce subjects, free study resources, batches, demo classes and access policies.",
    faqs,
    body:
      '<main class="page-container section-padding" data-prerendered="core-page"><article><h1>Smit Sir Commerce frequently asked questions</h1>' +
      faqs
        .map(([q, a]) => "<h2>" + esc(q) + "</h2><p>" + esc(a) + "</p>")
        .join("") +
      '<p><a href="/access-policy">Read the Access & Learning Policy</a> · <a href="/content-provenance">Content Provenance</a> · <a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms of Use</a></p>' +
      coreNav() +
      "</article></main>",
  },
];

// The library stays canonical. Each Gujarati shortcut has its own initial view
// so the availability answer is readable before the interactive filters load.
const notesPage = pages.find(page => page.path === '/study-material');
for (const classLevel of [11, 12]) {
  const groups = libraryGroups('GSEB', classLevel, 'gujarati');
  const count = groups.flatMap(group => group.items).filter(item => item.available).length;
  const availability = count
    ? `${count} verified free Gujarati-medium ${count === 1 ? 'PDF is' : 'PDFs are'} available for GSEB Class ${classLevel}.`
    : `No free Gujarati-medium PDFs are currently verified for GSEB Class ${classLevel}.`;
  const heading = `GSEB Class ${classLevel} Gujarati-medium notes availability`;
  const body = `<main class="page-container section-padding" data-prerendered="notes-medium"><article>
    <h1>${heading}</h1><p>${availability}</p>
    ${count ? notesLibraryHtml(['GSEB'], [classLevel], 'gujarati') : ''}
    <h2>Free English-medium alternatives</h2><p><a href="/study-material?board=GSEB&amp;class=${classLevel}&amp;medium=english">Browse GSEB Class ${classLevel} English-medium PDFs</a></p>
    ${classLevel === 12 ? '<h2>Paid Gujarati SPCC notes</h2><p><a href="/premium#spcc-premium">View Gujarati SPCC Premium samples and access details</a></p>' : ''}
    <p><a href="/study-material/gujarati-${classLevel === 11 ? 12 : 11}">Check Gujarati-medium availability for Class ${classLevel === 11 ? 12 : 11}</a></p>
    <p><a href="/study-material">Browse all free notes</a> · <a href="/contact">Ask about study resources</a></p>
  </article></main>`;
  const variant = { ...notesPage, title: heading, description: availability, body };
  await writeRoute(`/study-material/gujarati-${classLevel}`, buildHtml(variant));
}

for (const page of pages) {
  await writeRoute(page.path, buildHtml(page));
}

console.log(
  "Pre-rendered " +
    pages.length +
    " core indexable SPA pages with crawlable HTML and connected internal links.",
);
