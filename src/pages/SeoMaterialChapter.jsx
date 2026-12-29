import { cbse12BusinessStudiesPremiumMaterials } from '../data/cbse12BusinessStudiesPremium';
import { NotebookLessons } from '../components/notes/NotebookCollection';
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleHelp,
  Download,
  Eye,
  FileQuestion,
  FileText,
  Flame,
  UserRound,
} from "lucide-react";
import { quizPageById } from "../data/quizDiscovery";
import BoosterInlineCTA from "../components/growth/BoosterInlineCTA";
import StudyRevenueBridge from "../components/leads/StudyRevenueBridge";
import SearchTeachingGuide from "../components/growth/SearchTeachingGuide";
import SEO from "../components/ui/SEO";
import {
  getChapterMcqs,
  getHubMaterials,
  getImportantQuestions,
  getMaterialFaqs,
  getMaterialPresentation,
  getMaterialStructuredData,
  materialByPath,
  hubByPath,
  seoHubs,
} from "../data/seoMaterials";
import { getGrowthPagesForMaterial } from "../data/contentGrowth";

function BstWorkbookLink({ chapter }) {
  const book = cbse12BusinessStudiesPremiumMaterials.find(c => c.chapterNumber === Number(chapter));
  if (book?.demoPdf) {
    return <a href={book.demoPdf} target="_blank" rel="noopener noreferrer">Read the full Premium demo · {book.pages} pages</a>;
  }
  return <Link to={`/premium/cbse-12-business-studies#chapter-${chapter}`}>Explore the Premium workbook</Link>;
}

function ChapterNotFound({ pathname }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--bg-ivory)" }}
    >
      <SEO
        title="Chapter Notes Not Found"
        description="The requested chapter notes could not be found."
        path={pathname}
        noindex
      />
      <div className="card-paper max-w-lg w-full p-8 text-center">
        <FileText
          className="w-10 h-10 mx-auto mb-4"
          style={{ color: "var(--gold)" }}
        />
        <h1
          className="text-2xl mb-3"
          style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
        >
          Chapter notes not found
        </h1>
        <Link
          to="/study-material"
          className="btn-primary inline-flex items-center gap-2"
        >
          Browse study material
        </Link>
      </div>
    </div>
  );
}

export default function SeoMaterialChapter() {
  const { pathname } = useLocation();
  const [activeSection, setActiveSection] = useState(() => window.location.hash || "#chapter-overview");
  useEffect(() => {
    const update = () => setActiveSection(window.location.hash || "#chapter-overview");
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, [pathname]);
  const material = materialByPath[pathname.replace(/\/$/, "")];
  if (!material) return <ChapterNotFound pathname={pathname} />;

  const quizPage = material.quizId ? quizPageById[material.quizId] :
    material.class_level === 11 && material.hubId?.includes("micro")
      ? quizPageById[`cbse-11-micro-ch${material.chapterNumber}`]
      : null;
  const relatedQuizPages = material.quizIds?.length ? material.quizIds.map(id => quizPageById[id]).filter(Boolean) : quizPage ? [quizPage] : [];
  const hub = hubByPath[material.hub_path];
  const siblings = getHubMaterials(material.hubId);
  const currentIndex = siblings.findIndex((item) => item.id === material.id);
  const previous = currentIndex > 0 ? siblings[currentIndex - 1] : null;
  const next =
    currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null;
  const presentation = getMaterialPresentation(material);
  const micro = material.hubId === 'class-11-microeconomics';
  const accountancy11 = material.hubId === 'class-11-accountancy';
  const nativePdfView = micro || accountancy11 || Boolean(material.notebook);
  const downloadUrl = micro ? `${material.file_url}?v=20261224` : material.file_url;
  const viewerUrl = nativePdfView ? downloadUrl : `/pdf-viewer?file=${encodeURIComponent(material.file_url)}&title=${encodeURIComponent(material.title)}`;
  const importantQuestions = getImportantQuestions(material);
  const chapterMcqs = getChapterMcqs(material);
  const faqs = getMaterialFaqs(material);
  const chapterPractice = getGrowthPagesForMaterial(material.id);
  const caseStudyPractice = chapterPractice.find((item) =>
    /case stud/i.test(item.label || item.path || ""),
  );
  const relatedHubs = seoHubs.filter((item) => item.id !== material.hubId);
  const formattedUpdated = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${material.updated}T00:00:00`));

  return (
    <div className="mobile-chapter-page min-h-screen" style={{ background: "var(--bg-ivory)" }}>
      <SEO
        title={presentation.title}
        description={presentation.description}
        path={material.seo_path}
        type="article"
        publishedTime={material.updated}
        modifiedTime={material.updated}
        structuredData={getMaterialStructuredData(material)}
      />

      <nav className="mobile-chapter-nav lg:hidden" aria-label="Chapter shortcuts">
        <a href="#chapter-overview" aria-current={activeSection === "#chapter-overview" ? "location" : undefined}>Overview</a>
        {presentation.hasPdf && <Link to={viewerUrl} reloadDocument={nativePdfView}>Notes PDF</Link>}
        <a href="#chapter-questions" aria-current={activeSection === "#chapter-questions" ? "location" : undefined}>Questions</a>
        <a href="#chapter-mcqs" aria-current={activeSection === "#chapter-mcqs" ? "location" : undefined}>Practice</a>
      </nav>
      <section className="page-hero">
        <div className="page-container">
          <nav
            aria-label="Breadcrumb"
            className="text-sm mb-7 flex flex-wrap items-center gap-2"
            style={{ color: "var(--muted)" }}
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/study-material">Study Material</Link>
            <span>/</span>
            <Link to={hub.path}>{hub.label}</Link>
            <span>/</span>
            <span style={{ color: "var(--gold)" }}>
              {material.notebook && !material.notebook.group ? 'Topic' : 'Chapter'} {material.chapterNumber}
            </span>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-9 items-start">
            <div>
              <span className="eyebrow">
                Free CBSE Class {material.class_level} notes
                {material.notebook && <> · Unit {material.unit} · {material.notebook.range}</>}
              </span>
              <h1 className="mt-5">
                {presentation.heading}
              </h1>
              <p
                className="mt-5 text-lg leading-relaxed max-w-3xl"
                style={{ color: "var(--muted)" }}
              >
                {presentation.intro}
              </p>
              <style>{`
                .ssc-chapter-open .btn-primary{background:#154b3e!important;color:#fff!important;border:1px solid #154b3e!important;box-shadow:none!important;min-height:48px}
                .ssc-chapter-open .btn-secondary{background:#fff!important;color:#154b3e!important;border:1px solid #24654f!important;min-height:48px}
                .ssc-chapter-open a:focus-visible,.ssc-next-links a:focus-visible{outline:3px solid #885419;outline-offset:4px}
                .ssc-next-links{display:flex;align-items:center;flex-wrap:wrap;gap:2px 18px;margin-top:13px}
                .ssc-next-links a{font-weight:700;color:#19483c;text-decoration:underline;text-underline-offset:4px;display:inline-flex;align-items:center;min-height:44px;font-size:14px}
              `}</style>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 mt-7 ssc-chapter-open">
                {!presentation.hasPdf ? <p role="status">New notebook edition in preparation. Use the chapter overview and practice below.</p> : <>
                <Link
                  to={viewerUrl}
                  reloadDocument={nativePdfView}
                  className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" /> View PDF online
                </Link>
                <a
                  href={downloadUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </a>
                </>}
                {material.subject === "Business Studies" && caseStudyPractice && (
                  <Link
                    to={caseStudyPractice.path}
                    className="btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2"
                  >
                    <FileQuestion className="w-4 h-4" /> Chapter Case Studies
                  </Link>
                )}
              </div>
              <div className="ssc-next-links">
                <Link to={hub.path}>All {material.subject} chapters</Link>
                {accountancy11 && <a href={'https://wa.me/916353709585?text=' + encodeURIComponent('Hi Smit Sir! I am studying CBSE Class 11 Accountancy Chapter ' + material.chapterNumber + '. Please share details of your Premium notes.')} target="_blank" rel="noopener noreferrer">Ask about Premium notes</a>}
                {material.subject === "Business Studies" && Number(material.class_level) === 12 &&
                  <BstWorkbookLink chapter={material.chapterNumber} />}
                <Link to="/book-demo">Request a free demo with Smit Sir</Link>
              </div>
              <StudyRevenueBridge subject={material.subject} classLevel={Number(material.class_level)} routeAware />
              {material.notebook && presentation.hasPdf && (
                <div className="mt-6 max-w-3xl">
                  <p className="text-sm leading-6" style={{ color: 'var(--muted)' }}>
                    <strong>After this {material.notebook.group ? 'chapter' : 'topic'}</strong> · {material.notebook.outcome}
                  </p>
                  <NotebookLessons material={material} />
                  <a href={hub.fullNotebook.pdf} target="_blank" rel="noopener noreferrer"
                     className="mt-4 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--gold)' }}>
                    <BookOpen size={16} aria-hidden="true" /> Open the complete {hub.fullNotebook.pages}-page {material.notebook.group ? 'BST' : 'IED'} notebook
                  </a>
                </div>
              )}
            </div>
            <aside className="card-paper p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ background: "var(--gold-bg)", color: "var(--gold)" }}
                >
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs" style={{ color: "var(--subtle)" }}>
                    RESOURCE DETAILS
                  </div>
                  <div
                    className="font-semibold"
                    style={{ color: "var(--ink)" }}
                  >
                    {material.notebook && !material.notebook.group ? 'Topic' : 'Chapter'} {material.chapterNumber}
                  </div>
                </div>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <dt style={{ color: "var(--muted)" }}>Board</dt>
                  <dd className="font-semibold" style={{ color: "var(--ink)" }}>
                    CBSE
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt style={{ color: "var(--muted)" }}>Class</dt>
                  <dd className="font-semibold" style={{ color: "var(--ink)" }}>
                    {material.class_level}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt style={{ color: "var(--muted)" }}>Subject</dt>
                  <dd
                    className="font-semibold text-right"
                    style={{ color: "var(--ink)" }}
                  >
                    {hub.label.replace(`Class ${material.class_level} `, "")}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt style={{ color: "var(--muted)" }}>Length</dt>
                  <dd className="font-semibold" style={{ color: "var(--ink)" }}>
                    {!presentation.hasPdf ? "Notebook in preparation" : material.pages + " pages"}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt style={{ color: "var(--muted)" }}>Updated</dt>
                  <dd className="font-semibold" style={{ color: "var(--ink)" }}>
                    {formattedUpdated}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt style={{ color: "var(--muted)" }}>Price</dt>
                  <dd
                    className="font-semibold"
                    style={{ color: "var(--green)" }}
                  >
                    Free
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <div className="page-container section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start">
          <div className="space-y-7">
            <SearchTeachingGuide path={material.seo_path} />
            {material.subject === "Business Studies" && (
              <section className="card-paper p-5 sm:p-6">
                <div className="grid md:grid-cols-[1fr_auto] gap-4 items-center">
                  <div>
                    <span className="eyebrow">Turn notes into marks</span>
                    <h2
                      className="text-2xl mt-2"
                      style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
                    >
                      Now apply {material.chapter} in a case study
                    </h2>
                    <p className="text-sm leading-7 mt-2" style={{ color: "var(--muted)" }}>
                      Reading is passive. Use the case-study hub to identify clue words, name the exact concept and practise connecting evidence to your answer.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row md:flex-col gap-2">
                    <Link
                      to="/cbse/class-12/business-studies-case-study-questions"
                      className="btn-primary inline-flex items-center justify-center gap-2"
                    >
                      <FileQuestion className="w-4 h-4" /> Case Studies
                    </Link>
                    <Link
                      to="/exam-tomorrow"
                      className="btn-secondary inline-flex items-center justify-center gap-2"
                    >
                      <Flame className="w-4 h-4" /> Exam Tomorrow
                    </Link>
                  </div>
                </div>
              </section>
            )}
            {Number(material.class_level) === 12 && ['Economics', 'Business Studies'].includes(material.subject) && (
              <BoosterInlineCTA
                placement={`notes:${material.chapter}`}
                compact
                targetPath={
                  material.subject === "Business Studies"
                    ? "/cbse/class-12/business-studies-diagnostic-test"
                    : "/cbse/class-12/economics-diagnostic-test"
                }
              />
            )}
            <section id="chapter-overview" className="card-paper p-5 sm:p-7 md:p-9">
              <h2
                className="text-3xl mb-5"
                style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
              >
                Chapter overview
              </h2>
              <p className="leading-8" style={{ color: "var(--muted)" }}>
                {material.summary && presentation.intro?.trim() !== material.summary?.trim() && <>{material.summary} </>}
                {material.notebook?.outcome || (importantQuestions?.length
                  ? "Try this before opening the answer key. " + (importantQuestions[0]?.question || "Write a definition from memory, then give an example of the concept in action.")
                  : "Pick one topic below. Explain it in your own words, then use a real example to show how it works.")}
              </p>
            </section>

            <section className="card-paper p-5 sm:p-7 md:p-9">
              <h2
                className="text-3xl mb-5"
                style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
              >
                Why you can trust this study resource
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="tile-paper p-4">
                  <strong
                    className="block mb-2"
                    style={{ color: "var(--ink)" }}
                  >
                    Teacher prepared
                  </strong>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    Organised by Smit Sir for Class {material.class_level}{" "}
                    Commerce students.
                  </p>
                </div>
                <div className="tile-paper p-4">
                  <strong
                    className="block mb-2"
                    style={{ color: "var(--ink)" }}
                  >
                    Chapter specific
                  </strong>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    Topics, questions and MCQs focus only on {material.chapter}.
                  </p>
                </div>
                <div className="tile-paper p-4">
                  <strong
                    className="block mb-2"
                    style={{ color: "var(--ink)" }}
                  >
                    Transparent access
                  </strong>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    {presentation.accessText}
                  </p>
                </div>
              </div>
            </section>

            <section className="card-paper p-5 sm:p-7 md:p-9">
              <h2
                className="text-3xl mb-6"
                style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
              >
                Important topics covered
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {material.keyTopics.map((topic) => (
                  <div
                    key={topic}
                    className="tile-paper p-4 flex items-start gap-3"
                  >
                    <CheckCircle2
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: "var(--green)" }}
                    />
                    <span
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--charcoal)" }}
                    >
                      {topic}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="card-paper p-5 sm:p-7 md:p-9">
              <h2
                className="text-3xl mb-6"
                style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
              >
                Exam-focused revision checklist
              </h2>
              <ol className="space-y-4">
                {material.examFocus.map((point, index) => (
                  <li key={point} className="flex items-start gap-4">
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{
                        background: "var(--gold-bg)",
                        color: "var(--gold)",
                      }}
                    >
                      {index + 1}
                    </span>
                    <span
                      className="leading-relaxed pt-1"
                      style={{ color: "var(--muted)" }}
                    >
                      {point}
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            {relatedQuizPages.length > 0 && (
              <section className="card-paper p-6">
                <h2 className="text-2xl mb-3">Practise this chapter</h2>
                <div className="flex flex-wrap gap-3">
                  {relatedQuizPages.map(page => <Link key={page.id} to={page.path} className="btn-primary inline-flex">{page.title} — start free</Link>)}
                </div>
              </section>
            )}
            {chapterPractice.length > 0 && (
              <section
                className="card-paper p-5 sm:p-7 md:p-9"
                aria-labelledby="chapter-practice-heading"
              >
                <span className="eyebrow">Next step</span>
                <h2
                  id="chapter-practice-heading"
                  className="text-3xl mt-3 mb-3"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--ink)",
                  }}
                >
                  Now practise {material.chapter}
                </h2>
                <p className="leading-7 mb-6" style={{ color: "var(--muted)" }}>
                  Reading is step one. Use these chapter-specific pages to
                  retrieve the concepts, apply them and find what still needs
                  revision.
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {chapterPractice.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="tile-paper p-4 flex items-center justify-between gap-3 font-semibold text-sm"
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: "var(--gold)" }}
                      />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section id="chapter-questions" className="card-paper p-5 sm:p-7 md:p-9">
              <div className="flex items-center gap-3 mb-6">
                <FileQuestion
                  className="w-7 h-7 flex-shrink-0"
                  style={{ color: "var(--gold)" }}
                />
                <h2
                  className="text-3xl"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--ink)",
                  }}
                >
                  {material.practiceNote ? "Practice questions with worked answers" : "Important questions with answer guidance"}
                </h2>
              </div>
              {material.practiceNote && (
                <p className="mb-4 leading-7" style={{ color: "var(--muted)" }}>
                  {material.practiceNote}
                </p>
              )}
              {material.sources?.length > 0 && (
                <ul className="mb-5 text-sm">
                  {material.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} className="underline">{source.label}</a>
                    </li>
                  ))}
                </ul>
              )}
              <div
                className="divide-y"
                style={{ borderColor: "var(--border-soft)" }}
              >
                {importantQuestions.map((item, index) => (
                  <details
                    key={item.question}
                    className="py-4 group"
                    open={index === 0}
                  >
                    <summary
                      className="cursor-pointer font-semibold list-none flex gap-3"
                      style={{ color: "var(--ink)" }}
                    >
                      <span style={{ color: "var(--gold)" }}>Q{index + 1}</span>
                      <span>{item.question}</span>
                    </summary>
                    <p
                      className="mt-3 leading-7"
                      style={{ color: "var(--muted)" }}
                    >
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section id="chapter-mcqs" className="card-paper p-5 sm:p-7 md:p-9">
              <div className="flex items-center gap-3 mb-6">
                <CircleHelp
                  className="w-7 h-7 flex-shrink-0"
                  style={{ color: "var(--gold)" }}
                />
                <h2
                  className="text-3xl"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--ink)",
                  }}
                >
                  Chapter MCQs with answers
                </h2>
              </div>
              <div className="space-y-6">
                {chapterMcqs.map((mcq, index) => (
                  <article
                    key={`${mcq.question}-${index}`}
                    className="tile-paper p-4 sm:p-5"
                  >
                    <h3
                      className="font-semibold leading-relaxed mb-3"
                      style={{ color: "var(--ink)" }}
                    >
                      Q{index + 1}. {mcq.question}
                    </h3>
                    <ol
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm"
                      type="A"
                    >
                      {mcq.options.map((option, optionIndex) => (
                        <li
                          key={`${option}-${optionIndex}`}
                          className="rounded-xl px-3 py-2.5"
                          style={{
                            background: "var(--bg-ivory)",
                            color: "var(--charcoal)",
                          }}
                        >
                          {String.fromCharCode(65 + optionIndex)}. {option}
                        </li>
                      ))}
                    </ol>
                    <details className="mt-4">
                      <summary
                        className="cursor-pointer font-semibold text-sm"
                        style={{ color: "var(--gold)" }}
                      >
                        Show answer
                      </summary>
                      <p
                        className="mt-2 text-sm leading-relaxed"
                        style={{ color: "var(--muted)" }}
                      >
                        <strong style={{ color: "var(--ink)" }}>
                          Answer: {String.fromCharCode(65 + mcq.answer)}.
                        </strong>{" "}
                        {mcq.explanation}
                      </p>
                    </details>
                  </article>
                ))}
              </div>
            </section>

            <section className="card-paper p-5 sm:p-7 md:p-9">
              <h2
                className="text-3xl mb-5"
                style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
              >
                Frequently asked questions
              </h2>
              <div
                className="divide-y"
                style={{ borderColor: "var(--border-soft)" }}
              >
                {faqs.map((faq) => (
                  <details key={faq.question} className="py-4 group">
                    <summary
                      className="cursor-pointer font-semibold list-none flex justify-between gap-4"
                      style={{ color: "var(--ink)" }}
                    >
                      {faq.question}
                      <span style={{ color: "var(--gold)" }}>+</span>
                    </summary>
                    <p
                      className="mt-3 leading-relaxed pr-8"
                      style={{ color: "var(--muted)" }}
                    >
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="card-paper p-6">
              <div className="flex items-center gap-3 mb-4">
                <UserRound
                  className="w-6 h-6"
                  style={{ color: "var(--gold)" }}
                />
                <h2
                  className="text-xl"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--ink)",
                  }}
                >
                  Prepared by Smit Sir
                </h2>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                Teacher for Economics, Business Studies and Entrepreneurship for
                Classes 11 and 12. Accountancy content on this website is
                provided as learning resources and calculators.
              </p>
              <Link
                to="/about"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold"
                style={{ color: "var(--gold)" }}
              >
                About the teacher <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {chapterPractice.length > 0 && (
              <div className="card-paper p-6">
                <h2
                  className="text-xl mb-4"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--ink)",
                  }}
                >
                  Practise this chapter
                </h2>
                <div className="space-y-3">
                  {chapterPractice.slice(0, 5).map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="tile-paper p-3 flex items-center justify-between gap-3 text-sm"
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: "var(--gold)" }}
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <div className="card-paper p-6">
              <h2
                className="text-xl mb-4"
                style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
              >
                Continue learning
              </h2>
              <div className="space-y-3">
                {previous && (
                  <Link
                    to={previous.seo_path}
                    className="tile-paper p-3 flex items-center gap-3 text-sm"
                  >
                    <ArrowLeft
                      className="w-4 h-4"
                      style={{ color: "var(--gold)" }}
                    />
                    <span>
                      {previous.notebook && !previous.notebook.group ? 'Topic' : 'Chapter'} {previous.chapterNumber}: {previous.chapter}
                    </span>
                  </Link>
                )}
                {next && (
                  <Link
                    to={next.seo_path}
                    className="tile-paper p-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <span>
                      {next.notebook && !next.notebook.group ? 'Topic' : 'Chapter'} {next.chapterNumber}: {next.chapter}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color: "var(--gold)" }}
                    />
                  </Link>
                )}
                <Link
                  to={hub.path}
                  className="tile-paper p-3 flex items-center gap-3 text-sm"
                >
                  <BookOpen
                    className="w-4 h-4"
                    style={{ color: "var(--gold)" }}
                  />
                  All {hub.label} notes
                </Link>
                <Link
                  to="/cbse-notes"
                  className="tile-paper p-3 flex items-center gap-3 text-sm"
                >
                  <BookOpen
                    className="w-4 h-4"
                    style={{ color: "var(--gold)" }}
                  />
                  All free CBSE Commerce notes
                </Link>
              </div>
            </div>
            <div className="card-paper p-6">
              <h2
                className="text-xl mb-4"
                style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
              >
                Explore other subjects
              </h2>
              <div className="space-y-3">
                {relatedHubs.map((related) => (
                  <Link
                    key={related.id}
                    to={related.path}
                    className="tile-paper p-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <span>Free {related.label} notes</span>
                    <ArrowRight
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color: "var(--gold)" }}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

