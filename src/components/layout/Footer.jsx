import { Link } from "react-router-dom";
import {
  Instagram,
  Mail,
  MapPin,
  ShieldCheck,
  CircleHelp,
  FileText,
  LockKeyhole,
} from "lucide-react";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Study Material", path: "/study-material" },
  { label: "Quizzes", path: "/quizzes" },
  { label: "Premium", path: "/premium" },
  { label: "Study Tools", path: "/tools" },
  { label: "Board Boosters", path: "/board-booster-packs" },
  { label: "Contact", path: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", path: "/privacy", icon: ShieldCheck },
  { label: "FAQ / Help", path: "/faq", icon: CircleHelp },
  { label: "Terms of Use", path: "/terms", icon: FileText },
  { label: "Access Policy", path: "/access-policy", icon: LockKeyhole },
  { label: "Disclaimer", path: "/disclaimer", icon: FileText },
  { label: "Content Provenance", path: "/content-provenance", icon: FileText },
];

const mutedLink = { color: "var(--muted-on-ink)" };
const headingStyle = {
  fontFamily: "var(--font-serif)",
  fontWeight: 700,
  color: "var(--ivory-on-ink)",
};

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="text-sm transition-colors"
      style={mutedLink}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "var(--gold-bright)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "var(--muted-on-ink)";
      }}
    >
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(120deg,#062f30,#0c2835)",
        "--muted-on-ink": "#c5ded6",
        "--gold-bright": "#ffd57b",
        borderTop: "1px solid rgba(201,160,80,0.2)",
      }}
    >
      <div
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(201,160,80,0.4), transparent)",
        }}
      />
      <div style={{ height: "2px" }} />
      <div
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(201,160,80,0.15), transparent)",
        }}
      />

      <div className="page-container py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5">
              <img
                src="/brand-logo.webp"
                alt=""
                aria-hidden="true"
                width="48"
                height="48"
                className="w-12 h-12 rounded-xl object-contain shrink-0"
                style={{ boxShadow: "0 4px 18px rgba(184,135,47,0.3)" }}
              />
              <div>
                <div className="text-lg leading-tight" style={headingStyle}>
                  Smit Sir
                </div>
                <div
                  className="text-sm leading-tight"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    color: "var(--gold-bright)",
                  }}
                >
                  COMMERCE
                </div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-3" style={mutedLink}>
              A student-first Class 11 &amp; 12 Commerce learning platform with
              CBSE and GSEB notes, practice, quizzes, tools and exam-focused
              support created around currently published resources.
            </p>
            <a
              href="mailto:infosmitsircommerce@gmail.com"
              className="text-sm font-semibold transition-colors inline-block"
              style={{ color: "var(--gold-bright)" }}
            >
              Email support
            </a>
          </div>

          <div>
            <h2 className="text-base mb-5" style={headingStyle}>
              Explore
            </h2>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <FooterLink to={link.path}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-base mb-5" style={headingStyle}>
              Legal &amp; Help
            </h2>
            <ul className="space-y-3">
              {legalLinks.map(({ label, path, icon: Icon }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="group flex items-center gap-2.5 text-sm transition-colors"
                    style={mutedLink}
                  >
                    <Icon
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color: "var(--gold-bright)" }}
                    />
                    <span className="group-hover:text-amber-300 transition-colors">
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <FooterLink to="/about">About Smit Sir Commerce</FooterLink>
              </li>
              <li>
                <FooterLink to="/contact">Contact &amp; Support</FooterLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-base mb-5" style={headingStyle}>
              Contact &amp; Local Area
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                  style={{ color: "var(--gold-bright)" }}
                />
                <a
                  href="mailto:infosmitsircommerce@gmail.com"
                  className="text-sm break-all"
                  style={mutedLink}
                >
                  infosmitsircommerce@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                  style={{ color: "var(--gold-bright)" }}
                />
                <div className="text-sm" style={mutedLink}>
                  Mehsana, Gujarat, India
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Instagram className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--gold-bright)" }} aria-hidden="true" />
                <a href="https://www.instagram.com/smit.sircommerce/" target="_blank" rel="noopener noreferrer" className="text-sm" style={mutedLink}>@smit.sircommerce · Instagram</a>
              </li>
            </ul>
            <div className="mt-5 flex flex-col gap-2 items-start">
              <Link
                to="/services-for-teachers"
                className="btn-gold text-sm py-2 px-4 inline-flex"
              >
                Teacher Studio Services
              </Link>
              <FooterLink to="/free-commerce-study-pack">
                Free Commerce Study Pack
              </FooterLink>
              <FooterLink to="/book-demo">
                Free Paper Analysis / Demo
              </FooterLink>
              <FooterLink to="/tools">Free Commerce calculators</FooterLink>
              <FooterLink to="/teacher-guides">Teacher Guides</FooterLink>
              <FooterLink to="/commerce-coaching-mehsana">
                Commerce tuition in Mehsana
              </FooterLink>
              <FooterLink to="/mehsana-commerce-student-resources.html">
                Mehsana Student Resources
              </FooterLink>
            </div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(243,236,221,0.10)" }}>
        <div className="page-container py-5 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p
            className="text-sm text-center lg:text-left"
            style={{ color: "rgba(200,190,176,0.82)" }}
          >
            © 2026{" "}
            <strong style={{ color: "var(--ivory-on-ink)", fontWeight: 600 }}>
              Smit Sir Commerce
            </strong>
            . All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2">
            <FooterLink to="/privacy">Privacy Policy</FooterLink>
            <FooterLink to="/faq">FAQ</FooterLink>
            <FooterLink to="/terms">Terms of Use</FooterLink>
            <FooterLink to="/access-policy">Access Policy</FooterLink>
            <FooterLink to="/disclaimer">Disclaimer</FooterLink>
            <FooterLink to="/content-provenance">Content Provenance</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
