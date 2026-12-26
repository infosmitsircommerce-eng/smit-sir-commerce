import { Link } from "react-router-dom";
import { ArrowRight, BookOpenCheck, FileText } from "lucide-react";
import { trackEvent } from "../../lib/analytics";

export default function AccountancyPremiumPreview({ variant = "compact" }) {
  const showcase = variant === "showcase";
  const headingId = showcase ? "premium-sample-title" : "home-premium-sample-title";

  return (
    <section
      aria-labelledby={headingId}
      className={showcase ? "page-container max-w-6xl py-8 sm:py-10 section-light" : "w-full section-light"}
      style={showcase ? undefined : { gridColumn: "1 / -1" }}
    >
      <div className="rounded-2xl border p-6 sm:p-8" style={{ background: "#fffaf0", borderColor: "#dfd6c4" }}>
        <p className="flex items-center gap-2 text-xs font-bold tracking-wider" style={{ color: "#805a14" }}>
          <BookOpenCheck className="w-4 h-4" aria-hidden="true" /> FREE ACCOUNTANCY WEB GUIDE
        </p>
        <h2 id={headingId} className="text-2xl sm:text-3xl mt-3" style={{ color: "#172c29", fontFamily: "var(--font-serif)" }}>
          Financial Ratios: formulas and worked examples.
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-7" style={{ color: "#52605b" }}>
          Read the four ratio families, core formula ingredients and two Current Ratio examples online. The web guide is free and requires no account.
        </p>
        <p className="flex items-start gap-2 mt-4 text-sm leading-6" style={{ color: "#6f561f" }}>
          <FileText className="w-4 h-4 shrink-0 mt-1" aria-hidden="true" />
          <span>The downloadable PDF sample is temporarily unavailable. The web guide remains available below.</span>
        </p>
        <Link
          to="/cbse-class-12-accountancy-financial-ratios-notes"
          className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 mt-5"
          onClick={() => void trackEvent("premium_accountancy_sample_landing_click", {
            placement: showcase ? "premium_accountancy_page" : "homepage",
            resource: "financial_ratios_web_guide",
          })}
        >
          Read free Financial Ratios web guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
