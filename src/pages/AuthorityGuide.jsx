import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Flame,
  Lightbulb,
  ListChecks,
  UserRound,
} from "lucide-react";
import SEO from "../components/ui/SEO";
import { authorityGuideByPath } from "../data/authorityGuides";
import { authorityEnhancements } from "../data/highIntentEnhancements";
import BoosterInlineCTA from "../components/growth/BoosterInlineCTA";
import StudyRevenueBridge from "../components/leads/StudyRevenueBridge";
import SearchTeachingGuide from "../components/growth/SearchTeachingGuide";

import SearchPractice from "../components/growth/SearchPractice";

const SITE = "https://www.smitsircommerce.in";

function structuredData(guide) {
  const hubPath = guide.hubPath || "/cbse-practice";
  const hubLabel = guide.hubLabel || "CBSE Practice";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        name: guide.title,
        description: guide.description,
        url: `${SITE}${guide.path}`,
        isAccessibleForFree: true,
        inLanguage: "en-IN",
        datePublished: guide.updated,
        dateModified: guide.updated,
        author: { "@id": `${SITE}/#teacher` },
        provider: { "@id": `${SITE}/#organization` },
        learningResourceType: guide.path.includes("case-study") ? "Practice questions" : "Revision guide",
        hasPart: guide.sections.flatMap((section) =>
          section.links.map(([path, label]) => ({
            "@type": "LearningResource",
            name: label,
            url: `${SITE}${path}`,
            isAccessibleForFree: true,
          })),
        ),
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: hubLabel,
            item: `${SITE}${hubPath}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.shortTitle,
            item: `${SITE}${guide.path}`,
          },
        ],
      },
    ],
  };
}

export default function AuthorityGuide() {
  const { pathname } = useLocation();
  const guide = authorityGuideByPath[pathname.replace(/\/$/, "")];
  if (!guide) return null;
  const enhancement = authorityEnhancements[guide.path] || {};
  const hubPath = guide.hubPath || "/cbse-practice";
  const hubLabel = guide.hubLabel || "CBSE Practice";
  const formatted = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${guide.updated}T00:00:00`));

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-ivory)" }}>
      <SEO
        title={guide.title}
        description={guide.description}
        path={guide.path}
        type="article"
        publishedTime={guide.updated}
        modifiedTime={guide.updated}
        structuredData={structuredData(guide)}
      />
      <section className="page-hero">
        <div className="page-container">
          <nav
            aria-label="Breadcrumb"
            className="text-sm flex flex-wrap gap-2 mb-7"
            style={{ color: "var(--muted)" }}
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to={hubPath}>{hubLabel}</Link>
            <span>/</span>
            <span style={{ color: "var(--gold)" }}>{guide.shortTitle}</span>
          </nav>
          <span className="eyebrow">{guide.eyebrow}</span>
          <h1 className="mt-5 max-w-5xl">{guide.title}</h1>
          <p
            className="mt-5 max-w-3xl text-lg leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            {guide.intro}
          </p>
          <div
            className="flex flex-wrap gap-3 mt-6 text-sm"
            style={{ color: "var(--muted)" }}
          >
            <span className="tile-paper px-3 py-2 inline-flex items-center gap-2">
              <UserRound className="w-4 h-4" style={{ color: "var(--gold)" }} />{" "}
              Prepared by Smit Sir
            </span>
            <span className="tile-paper px-3 py-2 inline-flex items-center gap-2">
              <CalendarDays
                className="w-4 h-4"
                style={{ color: "var(--gold)" }}
              />{" "}
              Updated {formatted}
            </span>
            <span className="tile-paper px-3 py-2 inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4" style={{ color: "var(--gold)" }} />{" "}
              Free revision resource
            </span>
            {enhancement.yearLabel && (
              <span className="tile-paper px-3 py-2 inline-flex items-center gap-2">
                <CheckCircle2
                  className="w-4 h-4"
                  style={{ color: "var(--green)" }}
                />{" "}
                {enhancement.yearLabel}
              </span>
            )}
          </div>
        </div>
      </section>

      <main className="page-container section-padding">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-8 items-start">
          <div className="space-y-7">
            <SearchPractice path={guide.path} />
            <SearchTeachingGuide path={guide.path} />
            {guide.path.includes("business-studies") && (
              <Link
                to="/quizzes"
                className="card-paper p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                onClick={() => void 0}
              >
                <div className="flex gap-3 items-start">
                  <span className="w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0" style={{ background: "var(--gold-bg)", color: "var(--gold)" }}>
                    <Flame className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="text-xs font-black tracking-wide" style={{ color: "var(--gold)" }}>EXAM TOMORROW?</div>
                    <strong className="block mt-1" style={{ color: "var(--ink)" }}>Open Business Studies practice</strong>
                    <span className="text-sm mt-1 block" style={{ color: "var(--muted)" }}>Choose chapter-wise quizzes and practise your weak topics.</span>
                  </div>
                </div>
                <span className="text-sm font-bold inline-flex items-center gap-1 shrink-0" style={{ color: "var(--gold)" }}>Start practice <ArrowRight className="w-4 h-4" /></span>
              </Link>
            )}
            {guide.path === "/cbse/class-12/business-studies-case-study-questions" && (
              <section className="card-paper p-5 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="eyebrow">Choose your chapter</span>
                    <h2
                      className="text-3xl mt-2"
                      style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
                    >
                      Jump straight to chapter-wise case studies
                    </h2>
                    <p className="mt-3 text-sm leading-7 max-w-2xl" style={{ color: "var(--muted)" }}>
                      If Google brought you here for one chapter, start there. Each chapter page is focused on application-style practice instead of making you search through the full syllabus.
                    </p>
                  </div>
                  <Link
                    to="/quizzes"
                    className="btn-secondary inline-flex items-center gap-2"
                  >
                    <Flame className="w-4 h-4" /> Practice quizzes
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
                  {guide.sections.flatMap((section) => section.links).map(([to, label], index) => (
                    <Link
                      key={to}
                      to={to}
                      className="tile-paper p-4 flex items-center justify-between gap-3 text-sm font-semibold"
                    >
                      <span>
                        <small className="block mb-1" style={{ color: "var(--muted)" }}>
                          Chapter {index + 1}
                        </small>
                        {label.replace(" - Case Studies", "")}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" style={{ color: "var(--gold)" }} />
                    </Link>
                  ))}
                </div>
              </section>
            )}
            <StudyRevenueBridge routeAware />
            <BoosterInlineCTA
              placement={`authority:${guide.shortTitle}`}
              compact
              targetPath={
                guide.path.includes("business-studies")
                  ? "/cbse/class-12/business-studies-diagnostic-test"
                  : guide.path.includes("economics")
                    ? "/cbse/class-12/economics-diagnostic-test"
                    : "/board-exam-diagnostic"
              }
            />
            {enhancement.answerFramework?.length > 0 && (
              <section className="card-paper p-5 sm:p-8">
                <div className="flex items-center gap-3">
                  <ListChecks
                    className="w-6 h-6"
                    style={{ color: "var(--gold)" }}
                  />
                  <h2
                    className="text-3xl"
                    style={{
                      fontFamily: "var(--font-serif)",
                      color: "var(--ink)",
                    }}
                  >
                    Board-ready answer framework
                  </h2>
                </div>
                <p
                  className="mt-3 text-sm leading-7"
                  style={{ color: "var(--muted)" }}
                >
                  Match the depth of your answer to what the question actually
                  asks. These are presentation guidelines for practice, not a
                  guarantee of marks.
                </p>
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  {enhancement.answerFramework.map(([label, text]) => (
                    <article key={label} className="tile-paper p-5">
                      <div
                        className="text-sm font-bold"
                        style={{ color: "var(--gold)" }}
                      >
                        {label}
                      </div>
                      <p
                        className="text-sm leading-7 mt-2"
                        style={{ color: "var(--charcoal)" }}
                      >
                        {text}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {enhancement.caseMethod?.length > 0 && (
              <section className="card-paper p-5 sm:p-8">
                <div className="flex items-center gap-3">
                  <Lightbulb
                    className="w-6 h-6"
                    style={{ color: "var(--gold)" }}
                  />
                  <h2
                    className="text-3xl"
                    style={{
                      fontFamily: "var(--font-serif)",
                      color: "var(--ink)",
                    }}
                  >
                    5-step case-study method
                  </h2>
                </div>
                <ol className="mt-6 space-y-3">
                  {enhancement.caseMethod.map((step, index) => (
                    <li key={step} className="tile-paper p-4 flex gap-3">
                      <span
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0"
                        style={{
                          background: "var(--gold-bg)",
                          color: "var(--gold)",
                        }}
                      >
                        {index + 1}
                      </span>
                      <span
                        className="text-sm leading-6"
                        style={{ color: "var(--charcoal)" }}
                      >
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {enhancement.clueMap?.length > 0 && (
              <section className="card-paper p-5 sm:p-8">
                <span className="eyebrow">Case-study clue map</span>
                <h2
                  className="text-3xl mt-3"
                  style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
                >
                  Spot the clue before you write the answer
                </h2>
                <p className="mt-3 text-sm leading-7" style={{ color: "var(--muted)" }}>
                  These words are not automatic answers. Use them as signals, then check the full situation before naming the concept.
                </p>
                <div className="grid md:grid-cols-2 gap-3 mt-6">
                  {enhancement.clueMap.map(([chapter, clues]) => (
                    <article key={chapter} className="tile-paper p-4">
                      <h3 className="font-semibold" style={{ color: "var(--ink)" }}>{chapter}</h3>
                      <p className="text-sm leading-6 mt-2" style={{ color: "var(--muted)" }}>{clues}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {guide.sections.map((section, sectionIndex) => (
              <section key={section.title} className="card-paper p-5 sm:p-8">
                <h2
                  className="text-3xl"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--ink)",
                  }}
                >
                  {section.title}
                </h2>
                <p className="mt-3 leading-8" style={{ color: "var(--muted)" }}>
                  {section.text}
                </p>
                {section.items?.length > 0 && (
                  <ol className="mt-5 space-y-2">
                    {section.items.map((item, itemIndex) => (
                      <li
                        key={`${section.title}-${itemIndex}`}
                        className="tile-paper p-4 flex gap-3 text-sm leading-7"
                      >
                        <span
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0"
                          style={{
                            background: "var(--gold-bg)",
                            color: "var(--gold)",
                          }}
                        >
                          {itemIndex + 1}
                        </span>
                        <span style={{ color: "var(--charcoal)" }}>{item}</span>
                      </li>
                    ))}
                  </ol>
                )}
                <div className="grid sm:grid-cols-2 gap-3 mt-6">
                  {section.links.map(([path, label]) => (
                    <Link
                      key={path}
                      to={path}
                      className="tile-paper p-4 flex items-center justify-between gap-3 text-sm font-semibold"
                    >
                      <span>{label}</span>
                      <ArrowRight
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: "var(--gold)" }}
                      />
                    </Link>
                  ))}
                </div>
                {sectionIndex === 0 && (
                  <div
                    className="mt-6 rounded-xl p-4 flex items-start gap-3"
                    style={{
                      background: "var(--gold-bg)",
                      color: "var(--charcoal)",
                    }}
                  >
                    <CheckCircle2
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: "var(--green)" }}
                    />
                    <p className="text-sm leading-7">
                      Use the linked material actively: recall first, check the
                      explanation second, then revisit the chapter note only
                      where your answer was incomplete.
                    </p>
                  </div>
                )}
              </section>
            ))}

            {enhancement.chapterStrategy?.length > 0 && (
              <section className="card-paper p-5 sm:p-8">
                <h2
                  className="text-3xl"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--ink)",
                  }}
                >
                  Chapter-by-chapter question focus
                </h2>
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  {enhancement.chapterStrategy.map(([chapter, focus]) => (
                    <article key={chapter} className="tile-paper p-5">
                      <h3
                        className="font-semibold"
                        style={{ color: "var(--ink)" }}
                      >
                        {chapter}
                      </h3>
                      <p
                        className="text-sm leading-6 mt-2"
                        style={{ color: "var(--muted)" }}
                      >
                        {focus}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {enhancement.caselets?.length > 0 && (
              <section className="card-paper p-5 sm:p-8">
                <span className="eyebrow">Original application practice</span>
                <h2
                  className="text-3xl mt-3"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--ink)",
                  }}
                >
                  {enhancement.caselets.length} caselets with answer guidance
                </h2>
                <p
                  className="mt-3 text-sm leading-7"
                  style={{ color: "var(--muted)" }}
                >
                  These caselets are original practice created for concept
                  application. They are not presented as official CBSE
                  questions.
                </p>
                <div className="space-y-4 mt-6">
                  {enhancement.caselets.map((item, index) => (
                    <details
                      key={`${item.chapter}-${index}`}
                      className="tile-paper p-5"
                    >
                      <summary className="cursor-pointer list-none">
                        <div
                          className="text-xs font-bold uppercase tracking-wider"
                          style={{ color: "var(--gold)" }}
                        >
                          Case {index + 1} · {item.chapter}
                        </div>
                        <p
                          className="mt-2 text-sm leading-7"
                          style={{ color: "var(--charcoal)" }}
                        >
                          {item.prompt}
                        </p>
                        <div
                          className="mt-3 font-semibold"
                          style={{ color: "var(--ink)" }}
                        >
                          {item.question}
                        </div>
                      </summary>
                      <div
                        className="mt-4 pt-4 text-sm leading-7"
                        style={{
                          borderTop: "1px solid var(--border-soft)",
                          color: "var(--muted)",
                        }}
                      >
                        <strong style={{ color: "var(--green)" }}>
                          Answer guidance:
                        </strong>{" "}
                        {item.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {enhancement.relatedLearning?.length > 0 && (
              <section className="card-paper p-5 sm:p-8">
                <h2
                  className="text-3xl"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--ink)",
                  }}
                >
                  Continue your Business Studies revision
                </h2>
                <div className="grid sm:grid-cols-2 gap-3 mt-5">
                  {enhancement.relatedLearning.map(([to, label]) => (
                    <Link
                      key={to}
                      to={to}
                      className="tile-paper p-4 flex items-center justify-between gap-3 text-sm font-semibold"
                    >
                      <span>{label}</span>
                      <ArrowRight
                        className="w-4 h-4"
                        style={{ color: "var(--gold)" }}
                      />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className="card-paper p-5 sm:p-8">
              <h2
                className="text-3xl"
                style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
              >
                Frequently asked questions
              </h2>
              <div
                className="divide-y mt-5"
                style={{ borderColor: "var(--border-soft)" }}
              >
                {guide.faqs.map(([question, answer], index) => (
                  <details key={question} className="py-4" open={index === 0}>
                    <summary
                      className="cursor-pointer font-semibold"
                      style={{ color: "var(--ink)" }}
                    >
                      {question}
                    </summary>
                    <p
                      className="mt-3 leading-7"
                      style={{ color: "var(--muted)" }}
                    >
                      {answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="card-paper p-5">
              <h2
                className="text-xl"
                style={{ fontFamily: "var(--font-serif)", color: "var(--ink)" }}
              >
                Editorial transparency
              </h2>
              <p
                className="text-sm leading-7 mt-3"
                style={{ color: "var(--muted)" }}
              >
                This page is a teacher-prepared learning resource from Smit Sir
                Commerce. Original practice is not presented as an official
                board paper, and students should use their current school or
                board-prescribed material for final syllabus and exam
                requirements.
              </p>
              <Link
                to="/about"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: "var(--gold)" }}
              >
                About Smit Sir <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <Link
              to={hubPath}
              className="btn-primary w-full inline-flex items-center justify-center gap-2"
            >
              Open {hubLabel} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/study-material"
              className="btn-secondary w-full inline-flex items-center justify-center gap-2"
            >
              Browse Study Material
            </Link>
          </aside>
        </div>
      </main>
    </div>
  );
}
