import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  LogOut,
  Search,
  User,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { isLightRoute } from "../../lib/theme";
import LanguageSwitcher from "../ui/LanguageSwitcher";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Notes", path: "/study-material" },
  { label: "Practice", path: "/quizzes" },
  { label: "Premium", path: "/premium" },
  {
    label: "More",
    children: [
      { label: "Board Boosters", path: "/board-booster-packs" },
      { label: "Extras · Notes & Questions", path: "/extras-notes" },
      { label: "Study Tools", path: "/tools" },
      { label: "Free Diagnostic", path: "/board-exam-diagnostic" },
      { label: "NET / GSET Commerce", path: "/net-gset-commerce", fullPage: true },
      { label: "Tuition in Mehsana", path: "/commerce-coaching-mehsana" },
      { label: "Contact", path: "/contact" },
    ],
  },
];

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navRef = useRef(null);
  const moreTriggerRef = useRef(null);
  const accountTriggerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, displayName, initials, isPremium, isAdmin, signOut } = useAuth();

  const light = isLightRoute(location.pathname);

  async function handleLogout() {
    await signOut();
    setUserMenuOpen(false);
    navigate("/");
  }

  useEffect(() => {
    setOpenDropdown(null);
    setUserMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (!openDropdown && !userMenuOpen) return undefined;
    const dismissOutside = event => {
      if (!navRef.current?.contains(event.target)) {
        setOpenDropdown(null);
        setUserMenuOpen(false);
      }
    };
    const dismissWithEscape = event => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      const trigger = openDropdown ? moreTriggerRef.current : accountTriggerRef.current;
      setOpenDropdown(null);
      setUserMenuOpen(false);
      trigger?.focus();
    };
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissWithEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissWithEscape);
    };
  }, [openDropdown, userMenuOpen]);

  const T = light
    ? {
        bg: {
          background: "rgba(247,248,252,0.985)",
          borderBottom: "1px solid rgba(225,230,239,0.98)",
          boxShadow: "0 2px 10px rgba(16,24,40,0.035)",
        },
        linkColor: "var(--charcoal)",
        linkActive: "var(--gold)",
        linkHoverBg: "rgba(184,135,47,0.07)",
        brandTop: "var(--ink)",
        dropdownBg: {
          background: "#FFFFFF",
          border: "1px solid var(--border)",
          boxShadow: "var(--shadow-md)",
        },
        dropdownItem: "var(--charcoal)",
        dropdownItemHoverBg: "var(--bg-ivory)",
      }
    : {
        bg: {
          background: "rgba(10,15,44,0.985)",
          borderBottom: "1px solid rgba(212,175,55,0.12)",
          boxShadow: "0 2px 12px rgba(0,0,0,0.16)",
        },
        linkColor: "#c7d7fe",
        linkActive: "#D9AC5C",
        linkHoverBg: "rgba(184,135,47,0.14)",
        brandTop: "#fff",
        dropdownBg: {
          background: "#121B32",
          border: "1px solid rgba(212,175,55,0.22)",
          boxShadow: "0 16px 36px rgba(0,0,0,0.35)",
        },
        dropdownItem: "#c7d7fe",
        dropdownItemHoverBg: "rgba(184,135,47,0.12)",
      };

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path.split("?")[0]);
  const linkStyle = (active) => ({
    color: active ? T.linkActive : T.linkColor,
    fontFamily: "var(--font-sans)",
  });

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      style={T.bg}
      className="fixed top-0 left-0 right-0 z-50 hidden lg:block"
    >
      <div className="page-container">
        <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img
              src="/brand-logo.webp"
              alt=""
              aria-hidden="true"
              width="48"
              height="48"
              className="w-12 h-12 object-contain rounded-xl shrink-0 group-hover:scale-105 transition-transform"
              style={{ boxShadow: "0 4px 12px rgba(184,135,47,0.18)" }}
            />
            <div>
              <div
                className="text-sm leading-tight"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontWeight: 800,
                  color: T.brandTop,
                }}
              >
                Smit Sir
              </div>
              <div
                className="text-xs leading-tight"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: "var(--gold)",
                }}
              >
                COMMERCE
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenDropdown(null);
                    }
                  }}
                >
                  <button
                    ref={moreTriggerRef}
                    className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
                    style={{
                      ...linkStyle(false),
                      background: openDropdown === link.label ? T.linkHoverBg : "transparent",
                      color: openDropdown === link.label ? T.linkActive : T.linkColor,
                    }}
                    type="button"
                    aria-controls="desktop-more-navigation"
                    aria-expanded={openDropdown === link.label}
                    onClick={() => {
                      setUserMenuOpen(false);
                      setOpenDropdown((current) =>
                        current === link.label ? null : link.label,
                      );
                    }}
                  >
                    {link.label}
                    <ChevronDown
                      className="w-3 h-3 transition-transform"
                      style={{
                        transform:
                          openDropdown === link.label
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                      }}
                    />
                  </button>
                  {openDropdown === link.label && (
                    <div
                      id="desktop-more-navigation"
                      className="absolute top-full left-0 mt-1 rounded-xl py-2 min-w-[240px] max-h-[70vh] overflow-y-auto"
                      style={T.dropdownBg}
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          reloadDocument={child.fullPage}
                          aria-current={isActive(child.path) ? "page" : undefined}
                          className="block px-4 py-2 text-sm font-semibold transition-colors"
                          style={{ color: T.dropdownItem }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = T.dropdownItemHoverBg;
                            e.currentTarget.style.color = T.linkActive;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = T.dropdownItem;
                          }}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={isActive(link.path) ? "page" : undefined}
                  className="relative px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
                  style={linkStyle(isActive(link.path))}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <span
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
                      style={{ background: "var(--gold)" }}
                    />
                  )}
                </Link>
              ),
            )}
          </div>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <LanguageSwitcher tone={light ? "light" : "dark"} />
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("ssc-open-resource-finder"))}
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              title="Find notes and tests"
              aria-label="Find notes and tests"
              style={
                light
                  ? {
                      background: "var(--bg-white)",
                      border: "1px solid var(--border)",
                      color: "var(--ink)",
                    }
                  : {
                      background: "#3730a3",
                      border: "1px solid #4338c2",
                      color: "#fff",
                    }
              }
            >
              <Search className="w-4 h-4" />
            </button>
            {user ? (
              <div className="relative" onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setUserMenuOpen(false);
              }}>
                <button
                  ref={accountTriggerRef}
                  type="button"
                  aria-label="Account options"
                  aria-expanded={userMenuOpen}
                  aria-controls="desktop-account-navigation"
                  onClick={() => {
                    setOpenDropdown(null);
                    setUserMenuOpen(o => !o);
                  }}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 transition-colors"
                  style={
                    light
                      ? {
                          background: "var(--bg-white)",
                          border: "1px solid var(--border)",
                        }
                      : { background: "#3730a3", border: "1px solid #4338c2" }
                  }
                >
                  <div
                    id="desktop-account-navigation"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background: "linear-gradient(135deg, #C9A050, #B8872F)",
                      color: "#1E1812",
                    }}
                  >
                    {initials}
                  </div>
                  <span
                    className="text-sm font-medium max-w-[100px] truncate"
                    style={{ color: light ? "var(--ink)" : "#fff" }}
                  >
                    {displayName}
                  </span>
                  {isPremium && (
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-full font-bold"
                      style={{
                        background: "rgba(184,135,47,0.12)",
                        color: "var(--gold)",
                        border: "1px solid rgba(184,135,47,0.3)",
                      }}
                    >
                      PRO
                    </span>
                  )}
                  <ChevronDown
                    className="w-3.5 h-3.5"
                    style={{ color: light ? "var(--subtle)" : "#8193f1" }}
                  />
                </button>
                {userMenuOpen && (
                  <div
                    className="absolute right-0 top-full mt-2 rounded-xl py-2 min-w-[200px] z-50"
                    style={T.dropdownBg}
                  >
                    <Link to="/dashboard" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm" style={{ color: T.dropdownItem }}>
                      <User className="w-4 h-4" /> My Dashboard
                    </Link>
                    <Link to="/learning-insights" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm" style={{ color: T.dropdownItem }}>
                      Learning Insights
                    </Link>
                    <Link to="/my-data" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm" style={{ color: T.dropdownItem }}>
                      My Study Data
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm font-bold" style={{ color: "var(--gold)" }}>
                        Owner Panel
                      </Link>
                    )}
                    {isAdmin && (
                      <Link to="/admin-studio" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm" style={{ color: "var(--gold)" }}>
                        Admin Studio
                      </Link>
                    )}
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400">
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="text-sm py-2 px-4 rounded-xl font-semibold"
                style={
                  light
                    ? {
                        color: "var(--ink)",
                        border: "1px solid var(--border)",
                        background: "var(--bg-white)",
                      }
                    : {
                        color: "#fff",
                        border: "1px solid #4338c2",
                        background: "#3730a3",
                      }
                }
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
