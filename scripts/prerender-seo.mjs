import { renderBusinessCase } from './render-business-case.mjs';
import { cbseRevision } from '../src/data/commerceNotesDiscovery.js';
import { englishLesson } from '../src/data/gsebEnglishPractice.js';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { seoHubs, seoMaterials, getChapterMcqs, getHubMaterials, getHubPdfUrl, getImportantQuestions, getMaterialFaqs, getHubStructuredData, getMaterialStructuredData, getHubPresentation, getMaterialPresentation, hasPublishedPdf } from '../src/data/seoMaterials.js';
import { examTests } from '../src/data/examBank.js';
import { gujaratiLesson, otherEdition } from '../src/data/gujaratiPractice.js';
import { gsebMaterials } from '../src/data/gsebMaterials.js';
import { renderStudySupport } from './study-support-html.mjs';

const BASE = 'https://www.smitsircommerce.in';
const SITE = 'Smit Sir Commerce';
const source = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const distRoot = new URL('../dist/', import.meta.url);
const cbseNotesPath = '/cbse-notes';
const cbseNotesTitle = 'Free CBSE Commerce Notes Class 11 & 12';
const cbseNotesDescription = 'Free CBSE Class 11 and 12 Commerce notes: Accountancy, Microeconomics, Business Studies, Macroeconomics and Indian Economic Development PDFs.';
const cbseNotesFaqs = [
  {
    question: 'Are these CBSE Commerce notes free?',
    answer: 'Yes. The online guides and published PDFs are free without registration. PDF downloads are shown only where a file is available.',
  },
  {
    question: 'Which Class 11 Commerce notes are available?',
    answer: 'Class 11 includes 10 free Accountancy chapter notebooks, Microeconomics and Business Studies notes. Statistics for Economics notebook editions are in preparation.',
  },
  {
    question: 'Which Class 12 Commerce notes are available?',
    answer: 'Class 12 Economics includes six Macroeconomics PDFs, eight Indian Economic Development topics and a complete 91-page IED notebook. Business Studies includes 12 free chapter PDFs and a complete 176-page notebook with solved cases and mind maps.',
  },
  {
    question: 'Can I download the CBSE notes PDF?',
    answer: 'Yes. Where a chapter PDF is available, students can view it online and use the download option from the chapter page.',
  },
  {
    question: 'How should I use these notes for exam preparation?',
    answer: 'Read one chapter, revise its key concepts and definitions, then practise questions from the same chapter. After that, use sample-paper and exam-preparation resources to test recall and application.',
  },
];

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}

function renderNotebookCollection(hub, materials) {
  const book = hub.fullNotebook;
  const bst = hub.id === 'class-12-business-studies';
  const url = escapeHtml(book.pdf);
  const topics = hub.units.map(unit => {
    const entries = materials.filter(m => (m.notebook?.group ?? m.unit) === unit.number).map(m => {
      const pdf = getHubPdfUrl(m);
      const index = m.notebook.lessons.map(({ page, title }) =>
        `<li><a href="${escapeHtml(pdf)}#page=${page}">${escapeHtml(title)} · p. ${page}</a></li>`
      ).join('');
      return `<article><h3><a href="${escapeHtml(m.seo_path)}">${bst ? 'Chapter' : 'Topic'} ${m.chapterNumber} · ${escapeHtml(m.chapter)}</a></h3>
        <p>${escapeHtml(m.notebook.range)} · ${m.pages} pages</p><p>${escapeHtml(m.summary)}</p>
        <p><a href="${escapeHtml(pdf)}">Open PDF</a> · <a href="${escapeHtml(pdf)}" download>Download PDF</a></p>
        <details><summary>Jump to a lesson</summary><ol>${index}</ol></details></article>`;
    }).join('');
    return `<section id="${bst ? 'bst' : 'ied'}-unit-${unit.number}"><h2>${bst ? 'Units' : 'Unit'} ${unit.number} · ${escapeHtml(unit.title)} · ${unit.marks} marks</h2>${entries}</section>`;
  }).join('');
  return `<h2>Complete ${bst ? 'BST' : 'IED'} notebook · ${book.pages} pages</h2><p>${escapeHtml(book.label)}</p>
    <p><a href="${url}">Open full notebook</a> · <a href="${url}" download>Download full PDF</a></p>${topics}`;
}

function renderHub(hub) {
  const materials = getHubMaterials(hub.id);
  const presentation = getHubPresentation(hub);
  const relatedHubs = seoHubs.filter((item) => item.id !== hub.id);
  return `<main class="page-container section-padding" data-prerendered="seo-hub"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/study-material">Study Material</a> / ${escapeHtml(hub.label)}</nav><article><h1>${escapeHtml(presentation.title)}</h1><p>${escapeHtml(presentation.intro)}</p><p>${presentation.pdfCount} PDFs available · ${escapeHtml(presentation.accessText)}</p>${hub.fullNotebook ? renderNotebookCollection(hub, materials) : `<h2>${presentation.hasPdfs ? 'Free chapter-wise PDFs and guides' : 'Free online chapter guides'}</h2><ol>${materials.map((item) => `<li><a href="${escapeHtml(item.seo_path)}">Chapter ${item.chapterNumber}: ${escapeHtml(item.chapter)} ${hasPublishedPdf(item) ? 'notes PDF' : 'study guide'}</a> — ${hasPublishedPdf(item) ? item.pages + " pages" : "Online guide · PDF notebook in preparation"}${getHubPdfUrl(item) ? ` · <a href="${escapeHtml(getHubPdfUrl(item))}">Open PDF</a> · <a href="${escapeHtml(getHubPdfUrl(item))}" download>Download PDF</a>` : ''}</li>`).join('')}</ol>`}<h2>How to use these notes</h2><p>${escapeHtml(presentation.studyInstructions)}</p><h2>Explore other CBSE Commerce subjects</h2><ul>${relatedHubs.map((item) => `<li><a href="${escapeHtml(item.path)}">${escapeHtml(getHubPresentation(item).linkLabel)}</a></li>`).join('')}</ul><p><a href="/cbse-notes">Browse all free CBSE Commerce notes</a>.</p></article></main>`;
}

function renderCbseNotes() {
  const totalChapters = seoMaterials.filter(hasPublishedPdf).length;
  const popularNotes = seoHubs.flatMap((hub) => getHubMaterials(hub.id).slice(0, 3));
  const class11Hub = seoHubs.find((hub) => hub.id === 'class-11-microeconomics');
  const class12Hubs = seoHubs.filter((hub) => hub.classLevel === 12);

  return `<main class="page-container section-padding" data-prerendered="cbse-notes"><nav aria-label="Breadcrumb"><a href="/">Home</a> / Free CBSE Commerce Notes</nav><article><h1>${escapeHtml(cbseNotesTitle)}</h1><p>Find free CBSE Commerce notes for Class 11 and Class 12 in one organised library. Use available chapter notebooks, chapter guides and practice. Class 11 Accountancy has 10 free chapter notebooks. Class 12 Economics includes both Macroeconomics and Indian Economic Development.</p><nav aria-label="CBSE revision shortcuts">${cbseRevision.map(([subject,links]) =>
    `<p><strong>${escapeHtml(subject)}</strong> · ${links.map(([url,label]) =>
      `<a href="${escapeHtml(url)}">${escapeHtml(label)}</a>`).join(' · ')}</p>`).join('')}
    <a href="/study-material">All free Commerce notes for CBSE and GSEB</a></nav><p><strong>${totalChapters} chapter-wise PDFs are currently available.</strong> Public notes can be opened without registration.</p><h2>Free revision workbooks and practice papers</h2><p>Use the available Accountancy, Business Studies and Statistics for Economics practice papers. Replacement revision workbooks are in preparation.</p><p><a href="/cbse-commerce-workbooks.html">Open free practice papers</a>.</p><h2>CBSE Commerce notes by class and subject</h2><ul>${seoHubs.map((hub) => `<li><a href="${escapeHtml(hub.path)}">${escapeHtml(getHubPresentation(hub).linkLabel)}</a> — ${getHubPresentation(hub).pdfCount} PDFs currently available</li>`).join('')}</ul><h2>Free Class 11 Commerce notes</h2>${class11Hub ? `<p>Class 11 students can use the Microeconomics collection to build their foundation chapter by chapter. The available material covers core concepts such as scarcity and choice, demand, production, cost, revenue and market-related topics as the collection develops.</p><p><a href="${escapeHtml(class11Hub.path)}">Open Class 11 Microeconomics notes PDF</a>.</p>` : ''}<h2>Free Class 12 Commerce notes</h2><p>Class 12 students can revise Business Studies chapter by chapter and use the Macroeconomics and Indian Economic Development notes for concept clarity. Each subject hub connects the online chapter guides and practice. Choose one of six Macroeconomics PDFs, explore eight IED topics by unit or download the complete IED notebook.</p><ul>${class12Hubs.map((hub) => `<li><a href="${escapeHtml(hub.path)}">${escapeHtml(hub.label)} ${getHubPresentation(hub).hasPdfs ? "notes PDF" : "study guides"}</a></li>`).join('')}</ul><h2>Featured free CBSE Commerce notes and guides</h2><ul>${popularNotes.map((item) => `<li><a href="${escapeHtml(item.seo_path)}">CBSE Class ${item.class_level} Chapter ${item.chapterNumber}: ${escapeHtml(item.chapter)} ${hasPublishedPdf(item) ? "notes PDF" : "study guide"}</a></li>`).join('')}</ul><h2>How to use these Commerce notes effectively</h2><ol><li>Read the online chapter guide or an available PDF and understand each concept before trying to memorise it.</li><li>Mark definitions, formulas, diagrams, differences and important headings for revision.</li><li>Practise questions from the same chapter while the concepts are fresh.</li><li>Use sample-paper and exam-preparation resources to test recall and application.</li></ol><p><a href="/cbse-practice">Open the CBSE Commerce practice library</a> after revision, or continue to the <a href="/cbse-pyq">exam-preparation hub</a>.</p><h2>CBSE Commerce notes FAQ</h2>${cbseNotesFaqs.map((faq) => `<h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p>`).join('')}</article></main>`;
}

function getCbseNotesStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${BASE}${cbseNotesPath}#collection`,
        name: cbseNotesTitle,
        description: cbseNotesDescription,
        url: `${BASE}${cbseNotesPath}`,
        isAccessibleForFree: true,
        inLanguage: 'en-IN',
        about: [
          'CBSE Class 11 Commerce notes',
          'CBSE Class 12 Commerce notes',
          'Economics notes',
          'Business Studies notes',
          'Microeconomics notes',
          'Macroeconomics notes',
        'Indian Economic Development notes',
        ],
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: seoHubs.length,
          itemListElement: seoHubs.map((hub, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: hub.label,
            url: `${BASE}${hub.path}`,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: cbseNotesFaqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

function renderMaterial(material) {
  const hub = seoHubs.find((item) => item.id === material.hubId);
  const siblings = getHubMaterials(material.hubId);
  const currentIndex = siblings.findIndex((item) => item.id === material.id);
  const previous = currentIndex > 0 ? siblings[currentIndex - 1] : null;
  const next = currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null;
  const relatedHubs = seoHubs.filter((item) => item.id !== material.hubId);
  const importantQuestions = getImportantQuestions(material);
  const chapterMcqs = getChapterMcqs(material);
  const faqs = getMaterialFaqs(material);
  const presentation = getMaterialPresentation(material);
  const pdfAccess = !presentation.hasPdf
    ? '<p role="status"><strong>New notebook edition in preparation.</strong> Use the free chapter guide and practice on this page.</p>'
    : `<p class="chapter-pdf-access"><a href="${escapeHtml(material.file_url)}">Open the free ${escapeHtml(material.chapter)} notes PDF</a> · <a href="${escapeHtml(material.file_url)}" download>Download PDF</a> (${material.pages} pages; no sign-in required).</p>`;
  const notebookHelp = material.notebook && presentation.hasPdf
    ? `<p>Unit ${material.unit} · ${escapeHtml(material.notebook.range)}</p><p>${escapeHtml(material.notebook.outcome)}</p><p><a href="${escapeHtml(hub.fullNotebook.pdf)}">Open the complete ${hub.fullNotebook.pages}-page ${material.notebook.group ? 'BST' : 'IED'} notebook</a></p>` : '';
  const practiceIntro = `${material.practiceNote ? `<p>${escapeHtml(material.practiceNote)}</p>` : ''}${material.sources?.length ? `<ul>${material.sources.map((item) => `<li><a href="${escapeHtml(item.url)}">${escapeHtml(item.label)}</a></li>`).join('')}</ul>` : ''}`;
  return `<main class="page-container section-padding" data-prerendered="seo-chapter"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/study-material">Study Material</a> / <a href="${escapeHtml(hub.path)}">${escapeHtml(hub.label)}</a> / ${material.notebook && !material.notebook.group ? 'Topic' : 'Chapter'} ${material.chapterNumber}</nav><article><h1>${escapeHtml(presentation.heading)}</h1><p>${escapeHtml(material.summary)}</p><p><strong>Board:</strong> CBSE · <strong>Class:</strong> ${material.class_level} · <strong>Updated:</strong> ${escapeHtml(material.updated)} · <strong>Access:</strong> Free, no registration</p>${pdfAccess}${renderStudySupport(material.seo_path, { subject: material.subject, classLevel: Number(material.class_level) })}${notebookHelp}<h2>Important topics covered</h2><ul>${material.keyTopics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join('')}</ul><h2>Exam-focused revision checklist</h2><ol>${material.examFocus.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ol><h2>${material.practiceNote ? "Practice questions with worked answers" : "Important questions with answer guidance"}</h2>${practiceIntro}${importantQuestions.map((item) => `<h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p>`).join('')}<h2>Chapter MCQs with answers</h2>${chapterMcqs.map((mcq, index) => `<section><h3>MCQ ${index + 1}: ${escapeHtml(mcq.question)}</h3><ol type="A">${mcq.options.map((option) => `<li>${escapeHtml(option)}</li>`).join('')}</ol><p><strong>Answer: ${String.fromCharCode(65 + mcq.answer)}.</strong> ${escapeHtml(mcq.explanation)}</p></section>`).join('')}<h2>Why you can trust this study resource</h2><p>This chapter-specific resource is organised by Smit Sir for Class ${material.class_level} Commerce students. ${escapeHtml(presentation.accessText)} Use it alongside NCERT questions and the latest official CBSE sample papers.</p><h2>Frequently asked questions</h2>${faqs.map((faq) => `<h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p>`).join('')}<h2>Continue learning</h2><ul>${previous ? `<li><a href="${escapeHtml(previous.seo_path)}">Previous: ${previous.notebook && !previous.notebook.group ? 'Topic' : 'Chapter'} ${previous.chapterNumber} ${escapeHtml(previous.chapter)} notes</a></li>` : ''}${next ? `<li><a href="${escapeHtml(next.seo_path)}">Next: ${next.notebook && !next.notebook.group ? 'Topic' : 'Chapter'} ${next.chapterNumber} ${escapeHtml(next.chapter)} notes</a></li>` : ''}<li><a href="${escapeHtml(hub.path)}">All ${escapeHtml(hub.label)} notes</a></li><li><a href="/cbse-notes">All free CBSE Commerce notes</a></li></ul><h2>Other free CBSE Commerce subjects</h2><ul>${relatedHubs.map((item) => `<li><a href="${escapeHtml(item.path)}">${escapeHtml(getHubPresentation(item).linkLabel)}</a></li>`).join('')}</ul></article></main>`;
}

const gsebChapterDetails = {
  'gseb-11-ocm-ch01': {
    summary: 'Build a clear foundation in business by understanding economic and non-economic activities, the meaning and characteristics of business, profession and employment, and the relationship between industry, trade and commerce.',
    topics: ['Economic and non-economic activities', 'Business, profession and employment', 'Industry, trade and commerce', 'Objectives of business', 'Business risk and classification of activities'],
  },
  'gseb-11-ocm-ch02': {
    summary: 'Understand the services that support modern business, including insurance, postal services, warehousing and transportation. The PDF explains their purpose, important features and practical role through simple examples.',
    topics: ['Insurance and its principles', 'Postal and related services', 'Godown and warehousing', 'Importance of transportation', 'Major modes of transport'],
  },
  'gseb-11-ocm-ch03': {
    summary: 'Learn how banks support individuals and businesses through accounts, deposits, loans, payment services and electronic banking. The notes connect textbook terminology with familiar banking examples.',
    topics: ['Meaning and functions of banks', 'Types of bank accounts', 'Drafts, RTGS and NEFT', 'Loans, overdraft and cash credit', 'ATM, cards and electronic banking'],
  },
  'gseb-11-ocm-ch04': {
    summary: 'Study the communication process, internet and e-commerce, online transaction risks, outsourcing, BPO and KPO in one connected chapter. The explanations focus on concepts, comparisons and board-answer presentation.',
    topics: ['Meaning and process of communication', 'Internet and network types', 'E-commerce transactions and risks', 'Meaning and need for outsourcing', 'BPO, KPO and their differences'],
  },
};

function gsebSubjectName(material) {
  const subject = material.subject === 'Business Administration' ? 'Business Administration (OCM)' : material.subject;
  return subject + (material.part ? ` Part ${material.part}` : '');
}

function renderGsebMaterial(material) {
  const details = (!material.notebookId && gsebChapterDetails[material.id]) || {
    summary: material.description || `Revise ${material.chapter} with organised explanations, examples and exam-focused notes prepared for GSEB Commerce students.`,
    topics: material.keyTopics || [material.chapter, 'Important definitions', 'Concept explanations', 'Examples and applications', 'Exam-focused revision'],
  };
  const siblings = gsebMaterials
    .filter((item) => item.class_level === material.class_level && item.subject === material.subject && item.part === material.part && item.medium === material.medium)
    .sort((a, b) => a.chapterNumber - b.chapterNumber);
  const currentIndex = siblings.findIndex((item) => item.id === material.id);
  const previous = currentIndex > 0 ? siblings[currentIndex - 1] : null;
  const next = currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null;
  const subject = gsebSubjectName(material);
  const medium = material.medium === 'gujarati' ? 'Gujarati' : 'English';
  const accountancyGuide = material.subject === 'Accountancy' && !material.notebookId
    ? '<ol><li>Read the concept and understand why each account or book is used.</li><li>Revise the format, rules and key terminology before written practice.</li><li>Close the PDF and recall the main headings in your own words.</li><li>Use this free concept edition first; keep detailed numerical practice for the separate Premium edition.</li><li>Return to weak sections, then continue to the next available chapter.</li></ol>'
    : '<ol><li>Read the concept explanation and connect every definition with its example.</li><li>Underline the exact headings required for short and long board answers.</li><li>Revise comparisons in a basis-wise format so the differences remain clear.</li><li>Close the PDF and recall the main headings before beginning written practice.</li><li>Return to weak sections and then continue to the next chapter.</li></ol>';
  const exercise = englishLesson(material);
  const exerciseHtml = exercise ? `<section data-en-practice><h2>Try it yourself</h2><p>${escapeHtml(exercise.question)}</p><details><summary>Show worked answer</summary><p>${escapeHtml(exercise.answer)}</p></details></section><p><a href="/gseb-commerce-practice">More practice in English and Gujarati</a></p>` : '';
  const editionNote = material.numericalsIncluded === false
    ? '<p><strong>Edition:</strong> This edition has no separate numerical practice set.</p>'
    : '';
  const collectionPath = material.medium !== 'gujarati' && material.subject === 'Accountancy' && material.class_level === 11 && material.part === 1
    ? '/gseb-class-11-accountancy-notes'
    : `/study-material?board=GSEB&class=${material.class_level}&subject=${encodeURIComponent(material.section || material.subject)}${material.medium === 'gujarati' ? '&medium=gujarati' : ''}`;

  const copy = gujaratiLesson(material);
  const alt = otherEdition(material,gsebMaterials);
  const switcher = alt ? `<p><a data-medium-link lang="${alt.lang}" href="${escapeHtml(alt.path)}">${escapeHtml(alt.text)}</a></p>` : '';
  if (copy) {
    const e = escapeHtml;
    return `<main lang="gu-IN" class="page-container section-padding" data-prerendered="gseb-chapter">
      <nav aria-label="અભ્યાસક્રમ"><a href="/">Smit Sir Commerce</a> / <a href="${e(collectionPath)}">GSEB · ગુજરાતી માધ્યમ</a></nav>
      <article><p>${e(copy.label)}</p><h1>${e(material.chapter)}</h1><p>${e(details.summary)}</p>
      <p><a href="${e(material.file_url)}">${e(material.chapter)} · મફત PDF ખોલો (${material.pages} પાનાં)</a></p>
      <section data-gu-practice><h2>જાતે અજમાવો</h2><p>${e(copy.question)}</p><details><summary>જવાબ અને સમજૂતી</summary><p>${e(copy.answer)}</p></details></section>
      <p><a href="/gseb-commerce-practice">વધુ અભ્યાસ · ગુજરાતી અને અંગ્રેજી</a></p>${switcher}<h2>પ્રકરણના મુખ્ય મુદ્દા</h2><ul>${details.topics.map(t=>'<li>'+e(t)+'</li>').join('')}</ul>
      <p lang="en-IN">${e(material.provenance || '')}</p>
      <nav aria-label="બીજાં પ્રકરણો">${[previous,next].filter(Boolean).map(m=>'<p><a href="'+e(m.seo_path)+'">પ્રકરણ '+m.chapterNumber+' · '+e(m.chapter)+'</a></p>').join('')}
      <a href="${e(collectionPath)}">આ વિષયનાં બધાં પ્રકરણો</a></nav></article></main>`;
  }
  return `<main class="page-container section-padding" data-prerendered="gseb-chapter"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/study-material?board=GSEB">GSEB Study Material</a> / Class ${material.class_level} ${escapeHtml(subject)} / Chapter ${material.chapterNumber}</nav><article><h1>${escapeHtml(material.chapter)} Notes PDF - GSEB Class ${material.class_level} ${escapeHtml(subject)}</h1><p>${escapeHtml(details.summary)}</p><p><strong>Board:</strong> GSEB · <strong>Medium:</strong> ${medium} · <strong>Class:</strong> ${material.class_level} · <strong>Subject:</strong> ${escapeHtml(subject)} · <strong>PDF:</strong> ${material.pages} pages · <strong>Access:</strong> Free</p>${editionNote}${renderBusinessCase(material.seo_path, material.notebookId, escapeHtml)}${exerciseHtml}${switcher}<h2>What these chapter notes cover</h2><ul>${details.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join('')}</ul><h2>How to study this ${escapeHtml(subject)} chapter</h2>${accountancyGuide}<h2>Free chapter PDF</h2><p><a href="${escapeHtml(material.file_url)}">View or download the free ${escapeHtml(material.chapter)} notes PDF</a>. The document is arranged for clear reading on mobile and printing on A4 paper.</p><h2>Prepared for focused GSEB Commerce revision</h2><p>These original chapter-wise notes are prepared by Smit Thaker for students who want straightforward explanations rather than scattered material. Use the PDF with your current school textbook and teacher guidance. Definitions, examples and answer-writing points should be revised together because board questions may test both memory and application.</p><h2>Frequently asked questions</h2><h3>Is this GSEB Class ${material.class_level} ${escapeHtml(subject)} PDF free?</h3><p>Yes. The available chapter PDF can be opened or downloaded without registration.</p><h3>Can I study this chapter on a mobile phone?</h3><p>Yes. Open the chapter page, use the PDF viewer or download the file for later revision.</p><h3>Are more GSEB ${escapeHtml(subject)} chapters being added?</h3><p>Yes. Only completed and checked chapters are marked as available; unfinished chapters are not shown as downloads.</p><h2>Continue studying</h2><ul>${previous ? `<li><a href="${escapeHtml(previous.seo_path)}">Previous: Chapter ${previous.chapterNumber} - ${escapeHtml(previous.chapter)}</a></li>` : ''}${next ? `<li><a href="${escapeHtml(next.seo_path)}">Next: Chapter ${next.chapterNumber} - ${escapeHtml(next.chapter)}</a></li>` : ''}<li><a href="${escapeHtml(collectionPath)}">Browse all GSEB Class ${material.class_level} ${escapeHtml(subject)} notes</a></li><li><a href="/quizzes">Practise with Commerce quizzes</a></li></ul></article></main>`;
}

function getGsebMaterialStructuredData(material) {
  const details = material.notebookId ? {summary: material.description} : gsebChapterDetails[material.id];
  const subject = gsebSubjectName(material);
  return {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: `${material.chapter} Notes PDF - GSEB Class ${material.class_level} ${subject}`,
    description: details?.summary || `Free GSEB Class ${material.class_level} ${subject} chapter notes PDF.`,
    url: `${BASE}${material.seo_path}`,
    educationalLevel: `Class ${material.class_level}`,
    learningResourceType: material.notebookId ? 'Original notebook notes PDF' : 'Chapter notes',
    ...(material.notebookId ? {contentUrl: BASE + material.file_url, dateModified: material.updated, copyrightNotice: material.provenance} : {}),
    teaches: material.chapter,
    isAccessibleForFree: true,
    inLanguage: material.medium === 'gujarati' ? 'gu-IN' : 'en-IN',
    provider: { '@type': 'EducationalOrganization', name: SITE, url: BASE, logo: `${BASE}/og-image.jpg` },
  };
}

function examFaq(test) {
  return [
    { question: `Is the ${test.name} timed?`, answer: `Yes. Exam Mode gives this test a ${test.minutes}-minute countdown with automatic submission when time ends.` },
    { question: 'Can I mark questions for review?', answer: 'Yes. You can mark questions, move through a question palette and review unanswered questions before submitting.' },
    { question: 'What happens after submission?', answer: 'You receive your score, topic-wise accuracy, answer explanations, time-per-question information and weak-topic guidance.' },
  ];
}

function renderExam(test) {
  const topics = [...new Set(test.questions.map((question) => question.topic))];
  return `<main class="page-container section-padding" data-prerendered="seo-exam"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/test-series">Test Series</a> / ${escapeHtml(test.name)}</nav><article><h1>${escapeHtml(test.name)} — CBSE Class ${test.classLevel} ${escapeHtml(test.subject)}</h1><p>Take a ${test.minutes}-minute ${escapeHtml(test.difficulty.toLowerCase())} practice exam covering ${escapeHtml(test.chapter)}. Advanced Exam Mode includes a real countdown, question palette, mark-for-review, automatic submission, refresh recovery and topic-wise performance analysis.</p><p><strong>Questions:</strong> ${test.questions.length} · <strong>Time:</strong> ${test.minutes} minutes · <strong>Access:</strong> ${test.isFree ? 'Free' : 'Pro-labelled'}</p><h2>Topics represented</h2><ul>${topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join('')}</ul><h2>What students can practise</h2><ul><li>Timed question solving</li><li>Question navigation and mark-for-review</li><li>Weak-topic analysis after submission</li><li>Answer explanations and retry of wrong questions</li><li>Automatic Mistake Book capture for incorrect answers</li></ul><p><a href="/exam-mode?test=${escapeHtml(test.slug)}">Start ${escapeHtml(test.name)} in Advanced Exam Mode</a>.</p><h2>Frequently asked questions</h2>${examFaq(test).map((faq) => `<h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p>`).join('')}<p>This is a learning practice test and is not an official CBSE examination.</p></article></main>`;
}

function getExamStructuredData(test) {
  return [
    { '@context': 'https://schema.org', '@type': 'LearningResource', name: test.name, description: `CBSE Class ${test.classLevel} ${test.subject} timed practice test covering ${test.chapter}.`, educationalLevel: `Class ${test.classLevel}`, learningResourceType: 'Practice test', teaches: test.chapter, isAccessibleForFree: test.isFree, provider: { '@type': 'Organization', name: SITE, url: BASE } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: examFaq(test).map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) },
  ];
}

function buildHtml({ path, title, description, body, schema, type = 'website', modifiedTime = null }) {
  const fullTitle = `${title} | ${SITE}`;
  const url = `${BASE}${path}`;
  const robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const image = `${BASE}/og-image.jpg`;
  const tags = `\n    <meta name="description" content="${escapeHtml(description)}" />\n    <meta name="robots" content="${robots}" />\n    <meta name="googlebot" content="${robots}" />\n    <meta name="bingbot" content="${robots}" />\n    <link rel="canonical" href="${escapeHtml(url)}" />\n    <meta property="og:type" content="${type}" />\n    <meta property="og:site_name" content="${SITE}" />\n    <meta property="og:locale" content="en_IN" />\n    <meta property="og:title" content="${escapeHtml(fullTitle)}" />\n    <meta property="og:description" content="${escapeHtml(description)}" />\n    <meta property="og:url" content="${escapeHtml(url)}" />\n    <meta property="og:image" content="${image}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <meta property="og:image:alt" content="${escapeHtml(fullTitle)}" />\n    ${type === 'article' && modifiedTime ? `<meta property="article:published_time" content="${escapeHtml(modifiedTime)}" /><meta property="article:modified_time" content="${escapeHtml(modifiedTime)}" />` : ''}\n    <meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:title" content="${escapeHtml(fullTitle)}" />\n    <meta name="twitter:description" content="${escapeHtml(description)}" />\n    <meta name="twitter:image" content="${image}" />\n    <meta name="twitter:image:alt" content="${escapeHtml(fullTitle)}" />\n    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`;
  return source.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(fullTitle)}</title>`).replace('</head>', `${tags}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

async function writeRoute(path, html) {
  const relative = path.replace(/^\//, '');
  const cleanFile = join(distRoot.pathname, `${relative}.html`);
  const directoryFile = join(distRoot.pathname, relative, 'index.html');
  await mkdir(dirname(cleanFile), { recursive: true });
  await mkdir(dirname(directoryFile), { recursive: true });
  await writeFile(cleanFile, html, 'utf8');
  await writeFile(directoryFile, html, 'utf8');
}

// Email callbacks need their own HTML entry instead of the public homepage fallback.
const appModule = source.match(/<script\b[^>]*type="module"[^>]*><\/script>/)?.[0];
const appStyles = source.match(/<link\b[^>]*rel="stylesheet"[^>]*href="\/assets\/[^>]+>/g) || [];
if (!appModule || !appStyles.length) throw new Error('Cannot build student account pages without the app bundle.');
for (const [path, pageTitle] of [['/login', 'Student sign in'], ['/reset-password', 'Reset your password']]) {
  await writeRoute(path, `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="referrer" content="no-referrer">
  <title>${pageTitle} | ${SITE}</title>
  <link rel="icon" href="/favicon.ico">
  ${appStyles.join('\n  ')}
  ${appModule}
</head>
<body style="background:#f7f5ee">
  <div id="root"><main class="mx-auto max-w-xl px-5 py-10"><h1 class="text-2xl font-bold">${pageTitle}</h1><p class="mt-3" role="status">Opening the student account page…</p><p class="mt-4"><a href="/study-material" class="underline">Browse free notes</a></p></main></div>
  <noscript>Enable JavaScript to use your student account.</noscript>
</body>
</html>`);
}

await writeRoute(cbseNotesPath, buildHtml({ path: cbseNotesPath, title: cbseNotesTitle, description: cbseNotesDescription, body: renderCbseNotes(), schema: getCbseNotesStructuredData() }));
for (const hub of seoHubs) {
  const presentation = getHubPresentation(hub);
  await writeRoute(hub.path, buildHtml({ path: hub.path, title: presentation.title, description: presentation.description, body: renderHub(hub), schema: getHubStructuredData(hub) }));
}
for (const material of seoMaterials) {
  const presentation = getMaterialPresentation(material);
  await writeRoute(material.seo_path, buildHtml({ path: material.seo_path, title: presentation.title, description: presentation.description, body: renderMaterial(material), schema: getMaterialStructuredData(material), type: 'article', modifiedTime: material.updated }));
}
for (const material of gsebMaterials.filter((item) => item.class_level === 11 || (item.notebookId && item.seo_path.startsWith('/school-resource/')))) {
  const subject = gsebSubjectName(material);
  const title = material.medium === 'gujarati' ? `${material.chapter} PDF · GSEB Class ${material.class_level} Gujarati` : `${material.chapter} Notes PDF - GSEB Class ${material.class_level} ${subject}`;
  const description = material.medium === 'gujarati' ? material.description : `Download free GSEB Class ${material.class_level} ${subject} Chapter ${material.chapterNumber} ${material.chapter} notes PDF with simple explanations, examples and exam-focused revision.`;
  const lesson = gujaratiLesson(material);
  const content = lesson || englishLesson(material);
  const page = buildHtml({ path: material.seo_path, title:content?.title || title, description:content?.description || description, body: renderGsebMaterial(material), schema: getGsebMaterialStructuredData(material), type: 'article', modifiedTime: content ? '2027-01-01' : material.updated });
  await writeRoute(material.seo_path, lesson ? page.replace('<html lang="en-IN"', '<html lang="gu-IN"').replace('property="og:locale" content="en_IN"', 'property="og:locale" content="gu_IN"') : page);
}
for (const test of examTests) {
  const path = `/tests/${test.slug}`;
  await writeRoute(path, buildHtml({ path, title: `${test.name} — CBSE Class ${test.classLevel} ${test.subject}`, description: `Take a ${test.minutes}-minute CBSE Class ${test.classLevel} ${test.subject} practice exam on ${test.chapter} with answers, explanations and weak-topic analysis.`, body: renderExam(test), schema: getExamStructuredData(test) }));
}

console.log(`Pre-rendered ${1 + seoHubs.length + seoMaterials.length + gsebMaterials.filter((item) => item.class_level === 11 || (item.notebookId && item.seo_path.startsWith('/school-resource/'))).length + examTests.length} SEO landing pages.`);

