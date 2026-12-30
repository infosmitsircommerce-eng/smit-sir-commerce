import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, FileQuestion, GraduationCap } from "lucide-react";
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
        <FreeLibraryShowcase search={search} setSearch={setSearch} submitSearch={submitSearch} />

        {recent && (
          <aside className="ssc-home-recent" aria-label="Continue learning">
            <BookOpen size={20} aria-hidden="true" />
            <span><small>Continue learning</small><Link to={recent.path} reloadDocument={/\.(?:pdf|html)(?:[?#]|$)/i.test(recent.path)}>{recent.title}<ArrowRight size={16} aria-hidden="true" /></Link></span>
          </aside>
        )}

        <aside className="ssc-home-update" aria-label="Mehsana tuition admissions">
          <p><strong>Mehsana Commerce tuition · 2027–28</strong><span>Class 11–12 Economics and Business Studies. Request a free demo; timing confirmed separately.</span></p>
          <Link to="/admissions-2027-28?from=mobile-home#admission-enquiry" onClick={() => void trackEvent("admissions_demo_click", { campaign: "admissions-2027-28", placement: "mobile-home" })}>Request free demo <ArrowRight size={17} aria-hidden="true" /></Link>
        </aside>

        <section className="ssc-home-next section-light" aria-labelledby="home-next-heading">
          <h2 id="home-next-heading">Practice and exam resources</h2>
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
            <Link to="/cbse/class-12/business-studies-notes">Class 12 BST notes</Link>
            <Link to="/premium/cbse-12-business-studies">2 free BST Premium demos</Link>
            <Link to="/tools">Check a numerical with a calculator</Link>
            <Link to="/board-exam-diagnostic">Try the free board diagnostic</Link>
            <Link to="/board-booster-packs">See Board Booster packs</Link>
          </div>
        </section>

        <aside className="ssc-home-update" aria-label="Microeconomics notes">
          <p><strong>CBSE Class 11 Microeconomics</strong><span>All 13 chapters are available as individual free PDFs.</span></p>
          <Link to="/cbse/class-11/microeconomics-notes">Browse 13 chapters <ArrowRight size={17} aria-hidden="true" /></Link>
          <a href="/materials/cbse/class-11/microeconomics/chapter-01-economics-and-economy.pdf?v=20261224" target="_blank" rel="noopener noreferrer">Open Chapter 1 PDF <ArrowRight size={17} aria-hidden="true" /></a>
        </aside>
      </div>
    </section>
  );
}
