import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, FileQuestion, GraduationCap, Search } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import FreeLibraryShowcase from "./FreeLibraryShowcase";
import { readStudentPreferences, studyPath } from "../../lib/studentPreferences";
import { trackEvent } from "../../lib/analytics";
import { netGsetFreePdfCount, netGsetLiveUnitCount } from "../../data/netGsetStats.js";

function readArray(key) {
  try {
    const items = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(items) ? items : [];
  } catch { return []; }
}

function readContinueLearning() {
  const candidates = [
    ...readArray("ssc-resource-recents-v1"),
    ...readArray("ssc-recent-learning-v1"),
    ...readArray("ssc-chapter-progress-v1"),
  ].filter(item => typeof item?.title === "string" && typeof item?.path === "string" && /^\/(?!\/)/.test(item.path));
  return candidates.sort((a, b) => new Date(b.viewedAt || b.updatedAt || 0) - new Date(a.viewedAt || a.updatedAt || 0))[0] || null;
}

export default function MobileLearningHome() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [recent, setRecent] = useState(readContinueLearning);
  const [preferences, setPreferences] = useState(() => readStudentPreferences(profile));

  useEffect(() => {
    const refresh = () => setRecent(readContinueLearning());
    window.addEventListener("storage", refresh);
    window.addEventListener("ssc-study-state-changed", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("ssc-study-state-changed", refresh);
    };
  }, []);

  useEffect(() => {
    const refresh = event => setPreferences(event?.detail || readStudentPreferences(profile));
    refresh();
    window.addEventListener("ssc-student-preferences-changed", refresh);
    return () => window.removeEventListener("ssc-student-preferences-changed", refresh);
  }, [profile]);

  const submitSearch = event => {
    event.preventDefault();
    const query = search.trim();
    if (query) {
      window.dispatchEvent(new CustomEvent("ssc-open-search", { detail: { query } }));
      void trackEvent("global_search_submit", { placement: "home", queryLength: query.length });
    } else {
      navigate(studyPath("/study-material", preferences));
    }
  };

  return (
    <section className="ssc-home-refined section-light" aria-label="Commerce study resources">
      <div className="ssc-home-shell">
        <header className="ssc-home-intro">
          <p className="ssc-home-eyebrow">SMIT SIR COMMERCE · CBSE &amp; GSEB</p>
          <h1>Class 11 &amp; 12 Commerce,<br className="ssc-home-wide-break" /> one chapter at a time.</h1>
          <p className="ssc-home-lead">Find free chapter notes, practise what you learn, and get support from Smit Sir in Mehsana.</p>
        </header>

        <form className="ssc-home-search" onSubmit={submitSearch} role="search">
          <Search size={20} aria-hidden="true" />
          <label className="sr-only" htmlFor="home-chapter-search">Search study notes and chapters</label>
          <input id="home-chapter-search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search a chapter or topic…" enterKeyHint="search" />
          <button type="submit">Search <ArrowRight size={17} aria-hidden="true" /></button>
        </form>

        <FreeLibraryShowcase />

        {recent && (
          <aside className="ssc-home-recent" aria-label="Continue learning">
            <BookOpen size={20} aria-hidden="true" />
            <span><small>Continue learning</small><Link to={recent.path} reloadDocument={/\.(?:pdf|html)(?:[?#]|$)/i.test(recent.path)}>{recent.title}<ArrowRight size={16} aria-hidden="true" /></Link></span>
          </aside>
        )}

        <section className="ssc-home-next section-light" aria-labelledby="home-next-heading">
          <h2 id="home-next-heading">After your notes</h2>
          <div className="ssc-home-next-grid">
            <article className="ssc-home-resource">
              <FileQuestion size={24} aria-hidden="true" />
              <h3>Practise your chapter</h3>
              <p>Try free questions and quizzes. Review the explanations before moving on.</p>
              <Link to={studyPath("/quizzes", preferences)}>Open practice <ArrowRight size={17} aria-hidden="true" /></Link>
            </article>
            <article className="ssc-home-resource">
              <BookOpen size={24} aria-hidden="true" />
              <h3>Explore Premium PDFs</h3>
              <p>Check samples, published resources and access details. GSEB SPCC notes have English and Gujarati options.</p>
              <Link to="/premium">View Premium options <ArrowRight size={17} aria-hidden="true" /></Link>
            </article>
            <article className="ssc-home-resource">
              <GraduationCap size={24} aria-hidden="true" />
              <h3>NET / GSET Commerce</h3>
              <p>{netGsetFreePdfCount} free PDFs across {netGsetLiveUnitCount} units, with a dedicated library for Commerce candidates.</p>
              <a href="/net-gset-commerce" onClick={() => void trackEvent("home_net_gset_click", { source: "homepage_exam_library" })}>Open NET / GSET notes <ArrowRight size={17} aria-hidden="true" /></a>
            </article>
          </div>
          <div className="ssc-home-support-links">
            <Link to="/tools">Check a numerical with a calculator</Link>
            <Link to="/board-exam-diagnostic">Try the free board diagnostic</Link>
            <Link to="/board-booster-packs">See Board Booster packs</Link>
          </div>
        </section>

        <aside className="ssc-home-update" aria-label="New free notes">
          <p><strong>New: CBSE Class 11 Microeconomics</strong><span>All 13 chapters are available as individual free PDFs.</span></p>
          <Link to="/cbse/class-11/microeconomics-notes">Browse 13 chapters <ArrowRight size={17} aria-hidden="true" /></Link>
          <a href="/materials/cbse/class-11/microeconomics/chapter-01-economics-and-economy.pdf?v=20261224" target="_blank" rel="noopener noreferrer">Open Chapter 1 PDF <ArrowRight size={17} aria-hidden="true" /></a>
        </aside>
      </div>
    </section>
  );
}
