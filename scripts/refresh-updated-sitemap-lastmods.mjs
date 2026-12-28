import { readFile, writeFile } from "node:fs/promises";

const BASE = "https://www.smitsircommerce.in";
const MODIFIED_DATE = "2026-09-16";
const SITEMAP = new URL("../public/sitemap.xml", import.meta.url);

// Only pages materially updated on 2026-09-16 or carried forward from the
// focused growth pass so search engines can discover the latest versions.
const UPDATED_PATHS = [
  "/",
  "/about",
  "/contact",
  "/commerce-coaching-mehsana",
  "/cbse-commerce-classes-mehsana",
  "/economics-tuition-mehsana",
  "/gseb-economics-tuition-mehsana",
  "/book-demo",
  "/online-batch",
  "/mehsana-commerce-student-resources",
  "/cbse/class-12/business-studies/business-environment-notes",
  "/cbse/class-12/business-studies/controlling-notes",
  "/cbse/class-12/business-studies-case-study-questions",
  "/cbse/class-12/business-studies-mcq",
  "/practice/cbse/class-12/business-studies/nature-and-significance-of-management-case-study-questions",
  "/practice/cbse/class-12/business-studies/principles-of-management-case-study-questions",
  "/practice/cbse/class-12/business-studies/planning-case-study-questions",
  "/school-resource/gseb/class-11/accountancy/gseb-class-11-accountancy-chapter-5-accounting-equation-notes",
  "/gseb/class-12/economics/indicators-of-growth-and-development-notes",
  "/gseb-economics-quizzes/class-12/foreign-trade-mcq",
  "/tools/topics/national-income-gdp",
  "/tools/net-indirect-tax-calculator",
  "/tools/debt-equity-ratio-calculator",
  "/tools/market-price-from-factor-cost-calculator",
];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

let xml = await readFile(SITEMAP, "utf8");
let updated = 0;
let missing = 0;

const calculatorUpdates = ['/tools/apc-aps-calculator', '/tools/net-indirect-tax-calculator'];
for (const path of new Set([...UPDATED_PATHS, ...calculatorUpdates])) {
  const modifiedDate = calculatorUpdates.includes(path) ? '2026-12-28' : MODIFIED_DATE;
  const absolute = `${BASE}${path}`;
  const blockPattern = new RegExp(
    `<url>\\s*<loc>${escapeRegex(absolute)}</loc>[\\s\\S]*?</url>`,
  );
  const match = xml.match(blockPattern);

  if (!match) {
    missing += 1;
    continue;
  }

  const block = match[0];
  const refreshed = /<lastmod>[^<]*<\/lastmod>/.test(block)
    ? block.replace(
        /<lastmod>[^<]*<\/lastmod>/,
        `<lastmod>${modifiedDate}</lastmod>`,
      )
    : block.replace(
        `<loc>${absolute}</loc>`,
        `<loc>${absolute}</loc>\n    <lastmod>${modifiedDate}</lastmod>`,
      );

  if (refreshed !== block) {
    xml = xml.replace(block, refreshed);
    updated += 1;
  }
}

await writeFile(SITEMAP, xml, "utf8");
console.log(
  `Refreshed sitemap lastmod=${MODIFIED_DATE} for ${updated} materially updated URLs${
    missing ? `; ${missing} listed paths were not present in the focused sitemap` : ""
  }.` ,
);
