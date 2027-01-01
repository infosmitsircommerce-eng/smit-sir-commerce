import { isKnownStudyRedirect } from "../src/lib/legacyStudyPaths.js";
import { quizDiscovery } from "../src/data/quizDiscovery.js";
import { writeFile } from "node:fs/promises";
import { seoHubs, seoMaterials } from "../src/data/seoMaterials.js";
import { gsebMaterials } from "../src/data/gsebMaterials.js";
import { authorityGuides } from "../src/data/authorityGuides.js";
import { localSeoPages } from "../src/data/localSeoPages.js";
import { commerceTools } from "../src/data/allCommerceTools.js";
import { toolClusters } from "../src/data/toolClusters.js";
import {
  localizedPilotPages,
  localizedAlternatesByPath,
} from "../src/data/localizedPilot.js";
import { silentSearchPages } from "../src/data/silentSearchPages.js";
import { genuineTrafficPages } from "../src/data/genuineTrafficPages.js";
import { localActionPages } from "../src/data/localActionPages.js";
import { DIAGNOSTIC_ROUTES } from "../src/data/boardDiagnostic.js";
import { growthManifest } from "./growth-manifest.mjs";

const BASE = "https://www.smitsircommerce.in";

const basePages = [
  ["/admissions-2027-28", "weekly", "0.9"],
  ["/concept-lab", "monthly", "0.85"],
  ...quizDiscovery.map((p) => [p.path, "monthly", "0.8"]),
  ["/quizzes", "weekly", "0.95"],
  ["/premium", "weekly", "0.9"],
  ["/premium/cbse-12-accountancy", "weekly", "0.92"],
  ["/cbse-class-12-accountancy-financial-ratios-notes", "weekly", "0.96"],
  ["/board-exam-diagnostic", "weekly", "0.98"],
  ["/board-booster-packs", "weekly", "0.98"],
  ...Object.values(DIAGNOSTIC_ROUTES).map((page) => [
    page.path,
    "weekly",
    "0.97",
  ]),
  ["/", "weekly", "1.0"],
  ["/board-exam-2027", "monthly", "0.85"],
  ["/board-exam-2027/cbse-class-11", "monthly", "0.85"],
  ["/board-exam-2027/cbse-class-12", "monthly", "0.85"],
  ["/board-exam-2027/gseb-class-11-english", "monthly", "0.85"],
  ["/board-exam-2027/gseb-class-11-gujarati", "monthly", "0.85"],
  ["/board-exam-2027/gseb-class-12-english", "monthly", "0.85"],
  ["/board-exam-2027/gseb-class-12-gujarati", "monthly", "0.85"],
  ["/gseb-commerce-practice", "monthly", "0.8"],
  ["/study-material", "weekly", "1.0"],
  ["/gseb-class-11-accountancy-notes", "weekly", "1.0"],
  ["/premium/accountancy", "weekly", "0.92"],
  [
    "/school-resource/gseb/class-11/business-administration/ch-1-nature-purpose-and-scope-of-business-gseb-class-11",
    "weekly",
    "0.9",
  ],
  [
    "/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-1-nature-and-significance-of-management-notes",
    "weekly",
    "0.92",
  ],
  [
    "/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-2-principles-of-management-notes",
    "weekly",
    "0.92",
  ],
  [
    "/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-3-planning-notes",
    "weekly",
    "0.92",
  ],
  [
    "/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-4-organizing-notes",
    "weekly",
    "0.92",
  ],
  [
    "/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-5-staffing-notes",
    "weekly",
    "0.92",
  ],
  [
    "/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-6-directing-notes",
    "weekly",
    "0.92",
  ],
  [
    "/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-7-controlling-notes",
    "weekly",
    "0.92",
  ],
  [
    "/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-8-financial-management-notes",
    "weekly",
    "0.92",
  ],
  [
    "/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-9-financial-market-notes",
    "weekly",
    "0.92",
  ],
  [
    "/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-10-marketing-management-notes",
    "weekly",
    "0.92",
  ],
  [
    "/school-resource/gseb/class-12/business-administration/gseb-class-12-ocm-chapter-11-consumer-protection-notes",
    "weekly",
    "0.92",
  ],
  ["/teacher-guides", "weekly", "0.97"],
  ["/services-for-teachers", "weekly", "0.97"],
  ["/ai-discovery.html", "monthly", "0.95"],
  ["/cbse-notes", "weekly", "0.98"],
  ["/cbse-commerce-workbooks.html", "weekly", "0.92"],
  ["/gseb-class-12-economics", "weekly", "0.98"],
  ["/gseb-class-12-economics-practice.html", "weekly", "0.9"],
  ["/daily-practice", "weekly", "0.86"],
  ["/study-coach", "weekly", "0.92"],
  ["/tools", "weekly", "0.94"],
  ["/online-batch", "weekly", "0.82"],
  ["/commerce-coaching-mehsana", "weekly", "0.9"],
  ["/about", "monthly", "0.64"],
  ["/contact", "monthly", "0.7"],
  ["/faq", "monthly", "0.56"],
  ["/privacy", "yearly", "0.25"],
  ["/terms", "yearly", "0.25"],
  ["/access-policy", "yearly", "0.3"],
  ["/disclaimer", "yearly", "0.3"],
  ["/content-provenance", "monthly", "0.45"],
];

const priorityToolSlugs = new Set([
  "mpc-mps-calculator",
  "investment-multiplier-calculator",
  "gdp-deflator-calculator",
  "real-gdp-calculator",
  "price-elasticity-demand-calculator",
  "tr-ar-mr-calculator",
  "cost-curves-calculator",
  "current-ratio-calculator",
  "quick-ratio-calculator",
  "debt-equity-ratio-calculator",
  "net-indirect-tax-calculator",
  "market-price-from-factor-cost-calculator",
  "gross-profit-ratio-calculator",
  "common-size-statement-calculator",
]);

function toAbsoluteUrl(path) {
  return path.startsWith("http") ? path : `${BASE}${path}`;
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function publicLocalActionPath(page) {
  return page.path === "/mehsana-commerce-student-resources.html"
    ? "/mehsana-commerce-student-resources"
    : page.path;
}

function urlEntry(path, changefreq, priority, lastmod = "") {
  const alternates = path.startsWith("http")
    ? []
    : localizedAlternatesByPath[path] || [];
  return [
    "  <url>",
    `    <loc>${xmlEscape(toAbsoluteUrl(path))}</loc>`,
    lastmod ? `    <lastmod>${xmlEscape(lastmod)}</lastmod>` : "",
    ...alternates.map(
      (item) =>
        `    <xhtml:link rel="alternate" hreflang="${xmlEscape(item.hreflang)}" href="${xmlEscape(item.href)}" />`,
    ),
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n");
}

import { revisionPaths } from '../src/data/revisionGuides.js';

const entries = [
  ...Object.values(revisionPaths).map(path => urlEntry(path, 'monthly', '0.8')),
  ...basePages.map(([p, f, pr]) => urlEntry(p, f, pr)),
  ...silentSearchPages
    .filter((page) => !page.path.startsWith("/gseb-class-12-economics-chapter-"))
    .map((page) => urlEntry(page.path, "weekly", "0.92", "2026-09-08")),
  ...genuineTrafficPages.map((page) =>
    urlEntry(page.path, "weekly", "0.9", "2026-09-08"),
  ),
  ...localActionPages
    .filter((page) => page.indexable !== false)
    .map((page) =>
      urlEntry(publicLocalActionPath(page), "weekly", "0.9", "2026-09-08"),
    ),
  ...localSeoPages.map((page) =>
    urlEntry(page.path, "weekly", "0.9", "2026-09-03"),
  ),
  ...seoHubs.map((hub) => urlEntry(hub.path, "weekly", "0.9", hub.updated || "2026-09-06")),
  ...seoMaterials.map((material) =>
    urlEntry(material.seo_path, "monthly", "0.8", material.updated),
  ),
  ...gsebMaterials.map((material) =>
    urlEntry(
      material.seo_path,
      "weekly",
      "0.88",
      material.updated || "2026-09-06",
    ),
  ),
  ...authorityGuides.map((guide) =>
    urlEntry(guide.path, "weekly", "0.86", guide.updated),
  ),
  ...growthManifest
    .filter((page) => page.indexable)
    .map((page) => urlEntry(page.path, "weekly", "0.88", page.updated || "2026-09-14")),
  ...toolClusters.map((cluster) =>
    urlEntry(`/tools/topics/${cluster.slug}`, "weekly", "0.9", "2026-09-03"),
  ),
  ...commerceTools
    .filter((tool) => priorityToolSlugs.has(tool.slug))
    .map((tool) =>
      urlEntry(`/tools/${tool.slug}`, "monthly", "0.82", "2026-09-03"),
    ),
  ...localizedPilotPages.map((page) =>
    urlEntry(page.path, "weekly", "0.82", page.updated),
  ),
];

const uniqueEntries = [
  ...new Map(
    entries.filter((entry) => !isKnownStudyRedirect(new URL(entry.match(/<loc>(.*?)<\/loc>/)?.[1] || BASE).pathname)).map((entry) => [
      entry.match(/<loc>(.*?)<\/loc>/)?.[1] || entry,
      entry,
    ]),
  ).values(),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${uniqueEntries.join("\n")}\n</urlset>\n`;

await writeFile(new URL("../public/sitemap.xml", import.meta.url), xml, "utf8");
console.log(
  `Generated focused sitemap with ${uniqueEntries.length} high-value indexable URLs for crawl-budget hygiene.`,
);

