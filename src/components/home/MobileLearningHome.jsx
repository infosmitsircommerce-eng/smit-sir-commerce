import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Instagram,
  Clapperboard,
  Play,
  BarChart3,
  BookOpen,
  FileQuestion,
  FileText,
  GraduationCap,
  Search,
  SlidersHorizontal,
  ChevronRight,
  Wrench,
  Rocket,
  LockKeyhole,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import teacherPhoto from "../../assets/teacher-photo-opt.jpg";
import MobileStudySetup from "./MobileStudySetup";
import FreeLibraryShowcase from "./FreeLibraryShowcase";
import { readStudentPreferences, studyPath } from "../../lib/studentPreferences";
import { trackEvent } from "../../lib/analytics";
import LanguageSwitcher from "../ui/LanguageSwitcher";
import { netGsetFreePdfCount, netGsetLiveUnitCount, netGsetStudyPageCount } from "../../data/netGsetStats.js";

const QUICK_ACTIONS = [
  { label: "Study Notes", icon: FileText, to: "/study-material", tone: "gold" },
  { label: "Practice", icon: FileQuestion, to: "/quizzes", tone: "violet" },
  { label: "Board Boosters", icon: Rocket, to: "/board-booster-packs", tone: "coral" },
  { label: "Study Tools", icon: Wrench, to: "/tools", tone: "teal" },
  { label: "Premium Library", icon: LockKeyhole, to: "/premium", tone: "premium", featured: true, status: "Master PDFs · Hard practice · Board-focused resources" },
];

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

const CLASSES = [
  {
    label: "Class 11",
    detail: "Commerce",
    icon: BookOpen,
    to: "/study-material?class=11",
  },
  {
    label: "Class 12",
    detail: "Commerce",
    icon: GraduationCap,
    to: "/study-material?class=12",
  },
];

function AppLink({ to, children, ...props }) {
  const navigate = useNavigate();
  const staticPath = to.split(/[?#]/)[0];

  if (staticPath.endsWith('.html') || staticPath.endsWith('.pdf')) {
    return <a href={to} {...props}>{children}</a>;
  }

  const open = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(to);
  };

  return <Link to={to} onClick={open} {...props}>{children}</Link>;
}

export default function MobileLearningHome() {
  const { user, profile, displayName, initials } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [reelOpen, setReelOpen] = useState(false);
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
    const refresh = (event) => setPreferences(event?.detail || readStudentPreferences(profile));
    refresh();
    window.addEventListener("ssc-student-preferences-changed", refresh);
    return () => window.removeEventListener("ssc-student-preferences-changed", refresh);
  }, [profile]);
  const firstName = user ? displayName.trim().split(/\s+/)[0] : "Learner";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const submitSearch = (event) => {
    event.preventDefault();
    const query = search.trim();
    if (query) {
      window.dispatchEvent(new CustomEvent("ssc-open-search", { detail: { query } }));
      void trackEvent('global_search_submit', { placement: 'mobile_home', queryLength: query.length });
      return;
    }
    navigate(studyPath('/study-material', preferences));
  };

  const personalizedTo = (to) => {
    if (to.startsWith('/study-material?view=downloads') && preferences) {
      const params = new URLSearchParams({ view: 'downloads', board: preferences.board, class: preferences.classLevel, subject: preferences.subject });
      return `/study-material?${params}`;
    }
    return studyPath(to, preferences);
  };

  return (
    <section className="mobile-learning-home" aria-label="Student learning dashboard">
      <div className="mobile-learning-shell">
        <div className="learning-home-topline">
          <div className="mobile-welcome-row">
            <div>
              <small>{user ? `${greeting}, ${firstName} 👋` : `${greeting} 👋`}</small>
              <h1 className="mobile-welcome-kicker">Class 11 &amp; 12 Commerce Learning Hub</h1>
              <p className="mobile-welcome-subtitle">{user ? "Continue with notes, practice and revision." : "Free CBSE & GSEB notes, practice and study tools."}</p>
            </div>
            <div className="mobile-welcome-actions">
              <LanguageSwitcher compact />
              <AppLink to={user ? "/learning-insights" : "/login"} className="mobile-profile-button" aria-label={user ? "Open profile" : "Log in"}>
                {user ? initials : "SS"}
              </AppLink>
            </div>
          </div>
          <MobileStudySetup profile={profile} onSaved={setPreferences} />
        </div>

        <form className="mobile-study-search" onSubmit={submitSearch} role="search">
          <Search aria-hidden="true" />
          <label className="sr-only" htmlFor="mobile-home-search">Search study notes and chapters</label>
          <input
            id="mobile-home-search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search a chapter or topic…"
            enterKeyHint="search"
          />
          <button type="submit" aria-label="Search chapters"><SlidersHorizontal aria-hidden="true" /></button>
        </form>

        <FreeLibraryShowcase />

        <section aria-labelledby="instagram-reels-title" className="my-5 overflow-hidden rounded-2xl border border-[#dfd9c7] bg-[#fdf8e9] text-[#211e36]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-5">
            <div aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#ffcf40] text-[#211e36]">
              <Clapperboard size={28} />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-bold tracking-widest text-[#68542d]">NEW REEL · EPISODE 01 · 87 SEC</span>
              <h2 id="instagram-reels-title" className="mt-1 text-xl font-bold" style={{ color: "#211e36" }}>Did Thanos understand Economics?</h2>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: "#514a60" }}>Commerce, But Make It Interesting. Discover scarcity, choices and equilibrium through Marvel.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-stretch">
              <button
                type="button"
                aria-expanded={reelOpen}
                aria-controls="instagram-reel-player"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#211e36] px-4 py-2.5 text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: "#fff" }}
                onClick={() => {
                  setReelOpen(open => !open);
                  if (!reelOpen) void trackEvent("home_reel_embed_open", { episode: "01" });
                }}
              >
                <Play size={17} aria-hidden="true" /> {reelOpen ? "Close player" : "Watch here"}
              </button>
              <a
                href="https://www.instagram.com/reel/DhSweCgS2KI/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#211e36] px-4 py-2.5 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: "#211e36" }}
                onClick={() => void trackEvent("home_instagram_click", { placement: "featured_reel", episode: "01" })}
              >
                <Instagram size={17} aria-hidden="true" /> Open Reel <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div id="instagram-reel-player" hidden={!reelOpen}>
            {reelOpen && (
              <div className="border-t border-[#dfd9c7] px-3 py-4 sm:px-5">
                <iframe
                  src="https://www.instagram.com/reel/DhSweCgS2KI/embed/"
                  title="Instagram Reel: Thanos × Economics by Smit Sir Commerce"
                  className="mx-auto block w-full max-w-[400px] rounded-xl bg-white border-0"
                  style={{ height: "720px" }}
                  allow="encrypted-media; fullscreen; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <p className="mt-3 text-center text-xs" style={{ color: "#514a60" }}>
                  Player provided by Instagram. If it cannot load, use <a href="https://www.instagram.com/reel/DhSweCgS2KI/" target="_blank" rel="noopener noreferrer" className="font-bold underline" style={{ color: "#211e36" }}>Open Reel</a>.
                </p>
              </div>
            )}
          </div>
          <div className="border-t border-[#dfd9c7] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium" style={{ color: "#68542d" }}>
            <span>Learn with movies &amp; real life</span>
            <a href="https://www.instagram.com/smit.sircommerce/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold underline" style={{ color: "#211e36" }} onClick={() => void trackEvent("home_instagram_click", { placement: "follow_link" })}>
              <Instagram size={14} aria-hidden="true" /> Follow @smit.sircommerce
            </a>
          </div>
        </section>

        <a
          href="/net-gset-commerce"
          className="mobile-resume-card"
          style={{ margin: "18px 0 24px", textDecoration: "none" }}
          aria-label="Open UGC NET and GSET Commerce notes library"
          onClick={() => void trackEvent('home_net_gset_click', { source: 'homepage_exam_library' })}
        >
          <span className="mobile-resume-icon"><GraduationCap aria-hidden="true" /></span>
          <span className="mobile-resume-copy">
            <small>NEW · GSET CODE 17 · UGC NET COMMERCE</small>
            <strong>NET / GSET Commerce Notes</strong>
            <span>{netGsetLiveUnitCount} units live · {netGsetFreePdfCount} detailed PDFs · {netGsetStudyPageCount} study pages</span>
          </span>
          <span className="mobile-resume-arrow"><ArrowRight aria-hidden="true" /></span>
        </a>

        <div className="learning-home-primary-grid">
          <article className="mobile-focus-banner">
            <div className="mobile-focus-copy">
              <span>Your personal study desk</span>
              <h2>Master Commerce<br /><em>Your Way.</em></h2>
              <p>Notes · Practice · Revision<br />All in one place</p>
              <AppLink to={studyPath('/study-material', preferences)}>
                Start learning <ArrowRight aria-hidden="true" />
              </AppLink>
            </div>
            <div className="mobile-teacher-visual">
              <img src={teacherPhoto} alt="Smit Thaker, Commerce teacher" width="594" height="700" loading="eager" fetchPriority="high" decoding="async" />
              <span>Learn • Practice • Grow</span>
            </div>
          </article>

          <section className="learning-home-actions-panel" aria-labelledby="learning-actions-title">
            <div className="mobile-section-heading mobile-shortcuts-heading"><h2 id="learning-actions-title">Start here</h2><button type="button" className="mobile-chapter-finder-trigger" onClick={() => window.dispatchEvent(new CustomEvent("ssc-open-resource-finder"))}>Find a chapter <ChevronRight aria-hidden="true" /></button></div>
            <div className="mobile-action-grid" aria-label="Quick actions">
              {QUICK_ACTIONS.map(({ label, icon: Icon, to, tone, status, featured }) => (
                <AppLink key={label} to={personalizedTo(to)} data-tone={tone} className={`mobile-action-card mobile-action-${tone}`} aria-label={featured ? `Open ${label}: ${status}` : undefined} onClick={() => void trackEvent('mobile_quick_action_click', { action: label, board: preferences?.board, classLevel: Number(preferences?.classLevel), subject: preferences?.subject })}>
                  <span className={featured ? "mobile-premium-icon" : undefined}><Icon aria-hidden="true" /></span>
                  {featured ? (
                    <>
                      <div className="mobile-premium-copy">
                        <span className="mobile-premium-eyebrow">Premium study vault</span>
                        <strong>{label}</strong>
                        <small className="mobile-action-status">{status}</small>
                      </div>
                      <div className="mobile-premium-cta" aria-hidden="true">
                        <span>Explore</span>
                        <ArrowRight className="mobile-premium-chevron" />
                      </div>
                    </>
                  ) : (
                    <>
                      <strong>{label.split("\n").map((line) => <span key={line}>{line}</span>)}</strong>
                      {status && <small className="mobile-action-status">{status}</small>}
                    </>
                  )}
                </AppLink>
              ))}
            </div>
          </section>
        </div>

        <section className="card-paper w-full p-5 sm:p-7" style={{ gridColumn: "1 / -1", border: "1px solid var(--border)", background: "var(--bg-ivory)" }} aria-labelledby="home-micro-notes-title">
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            <div className="rounded-2xl p-4 flex-shrink-0" style={{ background: "var(--gold-bg)", color: "var(--gold)" }}><BookOpen className="w-10 h-10" aria-hidden="true" /></div>
            <div className="flex-1 min-w-0">
              <span className="eyebrow">NEW NOTEBOOK NOTES · CBSE CLASS 11</span>
              <h2 id="home-micro-notes-title" className="text-xl sm:text-2xl font-bold mt-2" style={{ color: "var(--ink)" }}>Chapter 1 — Economics and Economy</h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>17 pages of beginner-friendly notes. All 13 Microeconomics chapters are now available individually, free to open and download.</p>
              <div className="flex flex-wrap gap-2 mt-4">
                <a className="btn-primary inline-flex items-center gap-2" href="/materials/cbse/class-11/microeconomics/chapter-01-economics-and-economy.pdf?v=20261224" target="_blank" rel="noopener noreferrer">Open free PDF <ArrowRight className="w-4 h-4" /></a>
                <a className="btn-outline-ink inline-flex items-center gap-2" href="/materials/cbse/class-11/microeconomics/chapter-01-economics-and-economy.pdf?v=20261224" download>Download PDF</a>
                <Link className="btn-outline-ink inline-flex items-center gap-2" to="/cbse/class-11/microeconomics-notes">All 13 chapters</Link>
              </div>
            </div>
          </div>
        </section>

        <div className="learning-home-progress-grid">
          <section className="learning-home-continue-panel" aria-labelledby="continue-learning-title">
            <div className="mobile-section-heading">
              <h2 id="continue-learning-title">{recent ? "Continue Learning" : "A good place to start"}</h2>
              <AppLink to={studyPath('/study-material', preferences)}>View all <ChevronRight aria-hidden="true" /></AppLink>
            </div>
            <AppLink to={recent?.path || "/board-exam-diagnostic"} className="mobile-resume-card">
              <span className="mobile-resume-icon"><BookOpen aria-hidden="true" /></span>
              <span className="mobile-resume-copy">
                <small>{recent ? `${recent.board || "Commerce"} · ${recent.classLevel ? `Class ${recent.classLevel}` : "Study resource"}` : "FREE · KNOW YOUR STARTING POINT"}</small>
                <strong>{recent?.title || "Find your strengths in 5 minutes"}</strong>
                <span>{recent ? recent.completed ? "Completed · review anytime" : "Pick up where you left off" : "Try the board exam diagnostic"}</span>
              </span>
              <span className="mobile-resume-arrow"><ArrowRight aria-hidden="true" /></span>
            </AppLink>
          </section>

          <section className="learning-home-class-panel" aria-labelledby="browse-class-title">
            <div className="mobile-section-heading">
              <h2 id="browse-class-title">Browse by Class</h2>
              <AppLink to={studyPath('/study-material', preferences)}>View all <ArrowRight aria-hidden="true" /></AppLink>
            </div>

            <div className="mobile-class-grid">
              {CLASSES.map(({ label, detail, icon: Icon, to }) => (
                <AppLink key={label} to={`${to}&board=${preferences?.board || 'CBSE'}`} className="mobile-class-card">
                  <span><Icon aria-hidden="true" /></span>
                  <span><strong>{label}</strong><small>{detail}</small></span>
                  <i><ArrowRight aria-hidden="true" /></i>
                </AppLink>
              ))}
            </div>
          </section>

          <aside className="learning-home-insight-panel">
            <AppLink to="/board-exam-diagnostic" className="mobile-lab-link"><span><BarChart3 aria-hidden="true" /><strong>Not sure where to start?</strong></span><span>Take the free diagnostic <ChevronRight aria-hidden="true" /></span></AppLink>
            <blockquote className="mobile-quote-card">
              <strong>“Consistent practice<br />today, a confident tomorrow.”</strong>
              <span>— Smit Sir</span>
              <BarChart3 aria-hidden="true" />
            </blockquote>
          </aside>
        </div>
      </div>
    </section>
  );
}