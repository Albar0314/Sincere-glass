// edit/deploy-article-40.mjs
// Deploy Article #40: /blog/laminated-glass-cost
// Pure ASCII, CRLF-tolerant, idempotent, writes .bak backups.

import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const SLUG = "laminated-glass-cost";

function readUtf8(p) {
  return fs.readFileSync(p, "utf8");
}

function writeUtf8(p, content) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content, "utf8");
}

function backup(p) {
  if (fs.existsSync(p) && !fs.existsSync(p + ".bak")) {
    fs.copyFileSync(p, p + ".bak");
  }
}

// 1. Copy interactive components + page template
const filesToCopy = [
  [
    "LaminatedCostCalculator.tsx.txt",
    "src/components/blog/article-40/LaminatedCostCalculator.tsx",
  ],
  [
    "CostWaterfallSVG.tsx.txt",
    "src/components/blog/article-40/CostWaterfallSVG.tsx",
  ],
  [
    "ValueEngineeringChecklist.tsx.txt",
    "src/components/blog/article-40/ValueEngineeringChecklist.tsx",
  ],
  [
    "page-article-40-laminated-glass-cost.tsx.txt",
    `src/app/blog/${SLUG}/page.tsx`,
  ],
];

for (const [srcName, destRel] of filesToCopy) {
  const srcPath = path.join(EDIT_DIR, srcName);
  const destPath = path.join(ROOT, destRel);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing template file: ${srcPath}`);
  }
  writeUtf8(destPath, readUtf8(srcPath));
  console.log(`[OK] Wrote ${destRel}`);
}

// 2. Auto-copy Hero WebP if present in edit/
const heroSrc = path.join(EDIT_DIR, `${SLUG}-hero.webp`);
const heroDest = path.join(ROOT, "public/images/blog", `${SLUG}-hero.webp`);
if (fs.existsSync(heroSrc)) {
  fs.mkdirSync(path.dirname(heroDest), { recursive: true });
  fs.copyFileSync(heroSrc, heroDest);
  console.log(`[OK] Copied Hero image to public/images/blog/${SLUG}-hero.webp`);
} else {
  console.log(`[INFO] Place ${SLUG}-hero.webp in edit/ or public/images/blog/ before pushing.`);
}

// 3. Append registry entry to src/lib/blog-registry.ts (idempotent, safe anchor)
const regPath = path.join(ROOT, "src/lib/blog-registry.ts");
let regSrc = readUtf8(regPath);
if (regSrc.includes(`slug: "${SLUG}"`) || regSrc.includes(`slug: '${SLUG}'`)) {
  console.log(`[SKIP] ${SLUG} already exists in src/lib/blog-registry.ts`);
} else {
  backup(regPath);
  const eol = regSrc.includes("\r\n") ? "\r\n" : "\n";

  const entry = [
    `  {`,
    `    slug: "${SLUG}",`,
    `    title: "Laminated Glass Cost in 2026: FOB Wuhan & Landed Price Guide",`,
    `    excerpt: "2026 factory-direct laminated glass cost per m2 from Wuhan, China (6.38mm-21.52mm, PVB vs. SGP). Estimate landed pricing to Jebel Ali, Dammam, Singapore (FORM E), Manila, and Manzanillo.",`,
    `    targetKeyword: "laminated glass cost",`,
    `    secondaryKeywords: [`,
    `      "laminated glass price per square meter",`,
    `      "laminated safety glass cost",`,
    `      "6.38mm laminated glass price",`,
    `      "10.76mm laminated glass cost",`,
    `      "PVB vs SGP laminated glass price",`,
    `    ],`,
    `    searchKeywords: [`,
    `      "laminated glass cost",`,
    `      "laminated glass price",`,
    `      "laminated safety glass price per m2",`,
    `      "PVB laminated glass price",`,
    `      "SGP laminated glass cost",`,
    `      "laminated glass FOB China",`,
    `      "6.38mm laminated glass",`,
    `      "10.76mm laminated glass",`,
    `      "13.52mm laminated glass",`,
    `      "ASEAN FORM E glass",`,
    `      "Jebel Ali glass freight",`,
    `      "\\u5939\\u80f6\\u73bb\\u7483\\u4ef7\\u683c",`,
    `      "\\u5939\\u5c42\\u73bb\\u7483\\u6210\\u672c",`,
    `    ],`,
    `    publishDate: "2026-12-10",`,
    `    updatedDate: "2026-12-10",`,
    `    category: "Buyer Guide" as const,`,
    `    tags: ["laminated glass", "cost", "pricing", "PVB", "SGP", "export"],`,
    `    heroImage: "/images/blog/${SLUG}-hero.webp",`,
    `    heroImageAlt: "Three stepped laminated safety glass cross-section samples (clear PVB, bronze solar-control PVB, and structural SGP) beside a steel caliper on dark charcoal slate",`,
    `    heroImagePrompt: "Macro architectural engineering studio photograph of three stepped laminated safety glass cross-section samples standing upright on a dark matte charcoal slate workbench, showing clear architectural PVB interlayer, bronze solar-control PVB interlayer, and thicker structural ionoplast SGP laminated glass with crisp diamond-polished edges, a brushed steel vernier caliper resting beside the glass on the slate, warm amber rim lighting highlighting the multi-layer glass edges against a softly blurred dark navy-charcoal industrial glass factory and timber export crates in the background, shallow depth of field, 85mm macro lens, clean documentary catalog aesthetic, 16:9, no text, no numbers, no labels, no watermarks, no logos, no hands.",`,
    `    author: DEFAULT_AUTHOR,`,
    `    reviewedBy: { name: "Albar", title: "Technical Lead" },`,
    `    articleType: "buyer-guide" as const,`,
    `    cluster: "buyer-guide" as const,`,
    `    relatedProductSlugs: ["laminated-glass", "insulated-glass", "tempered-glass"],`,
    `    readingTime: 12,`,
    `    changelog: [`,
    `      { date: "2026-12-10", note: "Initial publication with 2026 FOB Wuhan & Middle East/ASEAN/LATAM landed cost estimator, SVG cost waterfall, and value-engineering simulator." },`,
    `    ],`,
    `  },`,
  ].join(eol);

  const anchorRe = /(\r?\n\];\r?\n\r?\n(?:\/\/|export\s+function\s+getAllArticles))/;
  if (!anchorRe.test(regSrc)) {
    throw new Error("Could not locate blogArticles closing anchor in src/lib/blog-registry.ts");
  }
  regSrc = regSrc.replace(anchorRe, `${eol}${entry}$1`);
  writeUtf8(regPath, regSrc);
  console.log(`[OK] Appended ${SLUG} to src/lib/blog-registry.ts`);
}

// 4. Inject reciprocal internal links into 3 existing laminated articles
const recipTargets = [
  {
    slug: "laminated-glass-thickness",
    marker: "SG-ART40-RECIP-V1",
    copy: "Budgeting a commercial tender after selecting your thickness? Compare FOB Wuhan factory pricing and landed sea freight to Jebel Ali, ASEAN (FORM E), and Manzanillo in our ",
    anchorText: "2026 laminated glass cost & landed price guide",
  },
  {
    slug: "acoustic-laminated-glass-guide",
    marker: "SG-ART40-RECIP-V1",
    copy: "Estimating project budget for acoustic PVB vs. standard PVB? Run container-scale FOB Wuhan and landed port calculations in our ",
    anchorText: "2026 laminated glass cost guide",
  },
  {
    slug: "sgp-vs-pvb-interlayer-cost",
    marker: "SG-ART40-RECIP-V1",
    copy: "Need full container landed pricing across 6.38mm-21.52mm thicknesses and Middle East, Asian, or Latin American ports? Use our ",
    anchorText: "2026 laminated glass cost & FOB Wuhan calculator",
  },
];

for (const t of recipTargets) {
  const p = path.join(ROOT, "src/app/blog", t.slug, "page.tsx");
  if (!fs.existsSync(p)) {
    console.log(`[WARN] Reciprocal target missing: ${t.slug}`);
    continue;
  }
  let src = readUtf8(p);
  if (src.includes(t.marker) || src.includes(`/blog/${SLUG}`)) {
    console.log(`[SKIP] Reciprocal link already present in ${t.slug}`);
    continue;
  }
  backup(p);
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  if (
    !/import\s+Link\s+from\s+["']next\/link["']/.test(src) &&
    !/import\s+Link\s+from\s+["']@\/components\/LocalizedLink["']/.test(src)
  ) {
    src = src.replace(/(import\s+[^\r\n]+;\r?\n)/, `$1import Link from "next/link";${eol}`);
  }

  const block = [
    `        {/* ${t.marker} */}`,
    `        <div className="my-6 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-slate-800">`,
    `          <strong>Related Pricing Guide:</strong> ${t.copy}`,
    `          <Link href="/blog/${SLUG}" className="font-semibold text-amber-900 underline hover:text-amber-700">`,
    `            ${t.anchorText}`,
    `          </Link>.`,
    `        </div>`,
    ``,
  ].join(eol);

  const faqRe = /(\s*<FAQ\b)/;
  if (!faqRe.test(src)) {
    console.log(`[WARN] <FAQ anchor not found in ${t.slug}; skipped`);
    continue;
  }
  src = src.replace(faqRe, `${eol}${block}$1`);
  writeUtf8(p, src);
  console.log(`[OK] Added reciprocal link to ${t.slug}`);
}

console.log("\n=== DEPLOY #40 COMPLETE ===");
console.log("Next steps:");
console.log("1. Convert Hero PNG/JPG to WebP -> public/images/blog/laminated-glass-cost-hero.webp");
console.log("2. Run: npm run build");
console.log("3. Commit & push, then reply '#40 live' to update the tracker");
