import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import HomeEditions from "./HomeEditions";
import FreeLibraryShowcase from "./FreeLibraryShowcase";
import { readStudentPreferences, studyPath } from "../../lib/studentPreferences";
import { trackEvent } from "../../lib/analytics";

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
        <FreeLibraryShowcase search={search} setSearch={setSearch} submitSearch={submitSearch} practicePath={studyPath("/quizzes", preferences)} />

        {recent && (
          <aside className="ssc-home-recent" aria-label="Continue learning">
            <BookOpen size={20} aria-hidden="true" />
            <span><small>Continue learning</small><Link to={recent.path} reloadDocument={/\.(?:pdf|html)(?:[?#]|$)/i.test(recent.path)}>{recent.title}<ArrowRight size={16} aria-hidden="true" /></Link></span>
          </aside>
        )}

        <section className="ssc-universe-launch section-light" aria-labelledby="ssc-universe-title">
          <div className="ssc-universe-emblem" aria-hidden="true">CU</div>
          <div className="ssc-universe-copy">
            <span>NEW · FREE EARLY ACCESS</span>
            <h2 id="ssc-universe-title">Commerce Universe</h2>
            <p>Solve business mysteries, experiment with prices and practise exam concepts. 7 subject sectors, 14 interactive cases. English-medium pilot.</p>
          </div>
          <div className="ssc-universe-actions"><a href="/universe-casefiles" className="ssc-universe-link">Explore the Universe <ArrowRight size={18} aria-hidden="true" /></a><a href="/commerce-chronicle" className="ssc-chronicle-link">Read the Daily Chronicle <ArrowRight size={16} aria-hidden="true" /></a></div>
        </section>
        <HomeEditions />
      </div>
    </section>
  );
}
