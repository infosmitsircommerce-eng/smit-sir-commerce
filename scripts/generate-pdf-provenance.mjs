import { revisionGuides } from '../src/data/revisionGuides.js';
import { readdir, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import { gsebNotebookManifest } from "../src/data/gsebNotebookManifest.js";
const notebookPaths = new Map(gsebNotebookManifest.map(row => [row.fileUrl.slice(1), row]));

const root = fileURLToPath(new URL("../", import.meta.url));
const publicRoot = join(root, "public");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".pdf")) files.push(full);
  }
  return files;
}

function classify(path) {
  const guide = revisionGuides.find(item => item.pdf === '/' + path);
  if (guide) return {
    collection: 'CBSE Class ' + guide.classLevel + ' ' + guide.group + ' revision guides',
    provenance: 'creator_resource',
    basis: 'Original Smit Sir Commerce summaries, tables, worked examples and questions for the CBSE 2026-27 syllabus. No textbook or paid pages reproduced.',
  };
  if (path === "premium/demos/cbse-11-microeconomics-chapter-01.pdf") {
    return {
      collection: "CBSE Class 11 Microeconomics PremiumBooks demo",
      provenance: "creator_resource",
      basis: "Full Chapter 1, Economics and Economy. Original Smit Sir Commerce explanations, diagrams, practice questions and illustrations, approved for free public access."
    };
  }
  if (["premium/demos/cbse-11-bst-chapter-01.pdf", "premium/demos/cbse-11-bst-chapter-08.pdf"].includes(path)) {
    return {
      collection: "CBSE Class 11 Business Studies PremiumBooks demos",
      provenance: "creator_resource",
      basis: "Full Chapter 1 and Chapter 8 from original Smit Sir Commerce notebook-style explanations, examples, diagrams and practice questions aligned to NCERT and CBSE 2026–27. Creator approved both chapters for free public access; textbook PDFs are not published."
    };
  }
  const notebook = notebookPaths.get(path);
  if (notebook) return {collection:`GSEB Class ${notebook.classLevel} ${notebook.subject}${notebook.part ? ` Part ${notebook.part}` : ''} original notebook notes`, provenance:"creator_resource", basis:`Original Smit Sir Commerce ${notebook.medium === 'gujarati' ? 'Gujarati' : 'English'}-medium chapter notebook aligned to the prescribed GSSTB textbook, with independently written explanations, examples and practice.`};
  if (["admissions-assets/commerce-admissions-parent-poster.pdf", "admissions-assets/commerce-admissions-student-poster.pdf"].includes(path)) {
    return {collection:"2027–28 admissions outreach posters", provenance:"creator_resource", basis:"Original Smit Sir Commerce admissions artwork with campaign QR links; no third-party content."};
  }
  if (path.startsWith("downloads/")) {
    return {
      collection: "Smit Sir Commerce revision downloads",
      provenance: "creator_resource",
      basis: "Branded/generated Smit Sir Commerce revision material."
    };
  }
  if (path.startsWith("net-gset-pdfs/")) {
    return {
      collection: "GSET / UGC NET Commerce chapter-wise notes",
      provenance: "creator_resource",
      basis: "Smit Sir Commerce-branded NET/GSET study notes supplied by the creator, organized into original chapter-wise learning and revision resources."
    };
  }
  if (path.includes("cbse/class-11/accountancy/")) {
    return { collection: "CBSE Class 11 Accountancy notebooks", provenance: "creator_resource", basis: "Original Smit Sir Commerce free study notebooks with original explanations, examples, formats and practice, aligned with the CBSE Accountancy syllabus 2026-27. No textbook scans." };
  }
  if (path.includes("cbse/class-11/microeconomics/")) {
    return {
      collection: "CBSE Class 11 Microeconomics notes",
      provenance: "creator_resource",
      basis: "Smit Sir-branded chapter notes derived from the CBSE/NCERT syllabus with original explanation, examples and revision structure."
    };
  }
  if (/^materials\/cbse\/class-11\/business-studies\/\d{2}-[a-z-]+\.pdf$/.test(path)) {
    return { collection: "CBSE Class 11 Business Studies notebook notes", provenance: "creator_resource", basis: "Original Smit Sir Commerce notebook-style explanations, examples, concept maps and practice, developed with NCERT and reference books as private study sources; no textbook scans published." };
  }
  if (path.includes("cbse/class-12/business-studies/")) {
    return {
      collection: "CBSE Class 12 Business Studies notes",
      provenance: "creator_resource",
      basis: "Smit Sir Commerce-branded notes carrying creator branding/copyright and original learning structure."
    };
  }
  if (path.includes("materials/class-12/economics/")) {
    return {
      collection: "Class 12 Economics notes",
      provenance: "creator_resource",
      basis: "Smit Sir Commerce learning notes created for the website."
    };
  }
  if (path.includes("gseb/class-11/accountancy/")) {
    return {
      collection: "GSEB Class 11 Accountancy notes",
      provenance: "creator_resource",
      basis: "Smit Sir Commerce notes created from the prescribed syllabus with original explanation, examples and practice."
    };
  }
  if (path.includes("gseb/class-11/business-administration/")) {
    return {
      collection: "GSEB Class 11 Business Administration notes",
      provenance: "creator_resource",
      basis: "Smit Sir Commerce notes created from the prescribed syllabus with original explanation and practice."
    };
  }
  if (path.includes("gseb/class-12/business-administration/")) {
    return {
      collection: "GSEB Class 12 Business Administration notes",
      provenance: "creator_resource",
      basis: "Smit Sir Commerce-branded notes prepared from the GSEB syllabus/textbook context with original explanation and practice."
    };
  }
  if (/^materials\/gseb\/class-12\/ccsp\/(?:commercial-correspondence\/cc-ch0[1-6]|secretarial-practice\/sp-ch0[1-7])-[a-z-]+\.pdf$/.test(path)) {
    return {
      collection: "GSEB Class 12 CCSP English-medium notebook notes",
      provenance: "creator_resource",
      basis: "Original Smit Sir Commerce notebook-style study notes, explanations, examples and revision practice based on the prescribed GSSTB English-medium textbook as a private reference; no official textbook scans or textbook PDF are published."
    };
  }
  if (path.includes("gseb/class-12/economics/")) {
    return {
      collection: "GSEB Class 12 Economics notes",
      provenance: "creator_resource",
      basis: "Smit Sir Commerce notes prepared by Smit Thaker from the GSEB syllabus/textbook context with original explanation, examples and revision guidance."
    };
  }
  return {
    collection: "Other Smit Sir Commerce PDF",
    provenance: "review_required",
    basis: "Public PDF present in the repository but not matched to a known learning-resource collection."
  };
}

const files = (await walk(publicRoot))
  .map((file) => relative(publicRoot, file).replaceAll("\\", "/"))
  .sort();

const items = files.map((path) => ({ path: "/" + path, ...classify(path) }));
const reviewRequired = items.filter((item) => item.provenance === "review_required");

const manifest = {
  site: "https://www.smitsircommerce.in",
  lastReviewed: "2026-12-25",
  publicPdfCount: items.length,
  reviewRequiredCount: reviewRequired.length,
  policyUrl: "https://www.smitsircommerce.in/content-provenance",
  statement:
    "This inventory covers PDFs intentionally published under the website's public directory. Official board textbooks used privately as source references are not part of this public PDF inventory.",
  items
};

await writeFile(join(publicRoot, "pdf-provenance.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");
await writeFile(
  join(publicRoot, "content-provenance.txt"),
  [
    "Smit Sir Commerce - Public PDF Provenance",
    "Last reviewed: 2026-12-25",
    "",
    manifest.statement,
    "",
    "Public PDF count: " + manifest.publicPdfCount,
    "Files requiring provenance review: " + manifest.reviewRequiredCount,
    "Policy: " + manifest.policyUrl,
    "",
    ...items.map((item) => item.path + " | " + item.collection + " | " + item.provenance)
  ].join("\n") + "\n",
  "utf8"
);

if (reviewRequired.length) {
  console.warn("[provenance] REVIEW REQUIRED for " + reviewRequired.length + " PDF(s): " + reviewRequired.map((x) => x.path).join(", "));
  process.exitCode = 1;
} else {
  console.log("[provenance] PASS - " + items.length + " public PDFs classified; 0 require review.");
}

