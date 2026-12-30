#!/usr/bin/env node
// SG-ART48-LOWE-PILLAR-V1
// Idempotent, CRLF-safe deployment script for Article #48 (/blog/low-e-glass-complete-guide)
// Usage:
//   node edit\deploy-article-48.mjs --dry-run
//   node edit\deploy-article-48.mjs

import fs from "node:fs";
import path from "node:path";

const DRY = process.argv.includes("--dry-run");
const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const SLUG = "low-e-glass-complete-guide";
const MARKER = "SG-ART48-LOWE-PILLAR-V1";

function detectEOL(str) {
  return str.includes("\r\n") ? "\r\n" : "\n";
}

function backupAndWrite(filePath, content, label) {
  if (DRY) {
    console.log(`[DRY-RUN] Would write ${label}: ${path.relative(ROOT, filePath)} (${content.length} bytes)`);
    return;
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  if (fs.existsSync(filePath)) {
    const bak = `${filePath}.bak`;
    if (!fs.existsSync(bak)) fs.copyFileSync(filePath, bak);
  }
  fs.writeFileSync(filePath, content, "utf8");
  console.log(`[OK] Wrote ${label}: ${path.relative(ROOT, filePath)}`);
}

// 0. Check template files in edit/
const templates = [
  {
    src: "LowEClimateSpecCalculator.tsx.txt",
    dst: path.join(ROOT, "src/components/blog/article-48/LowEClimateSpecCalculator.tsx"),
  },
  {
    src: "LowESurfaceAnatomySVG.tsx.txt",
    dst: path.join(ROOT, "src/components/blog/article-48/LowESurfaceAnatomySVG.tsx"),
  },
  {
    src: "LowESilverEquivalencyMatrix.tsx.txt",
    dst: path.join(ROOT, "src/components/blog/article-48/LowESilverEquivalencyMatrix.tsx"),
  },
];

for (const t of templates) {
  const fullSrc = path.join(EDIT_DIR, t.src);
  if (!fs.existsSync(fullSrc)) {
    console.error(`[ERROR] Missing template file: ${fullSrc}`);
    process.exit(1);
  }
}
const pageTemplatePath = path.join(EDIT_DIR, "page-article-48-low-e-glass-complete-guide.tsx.txt");
if (!fs.existsSync(pageTemplatePath)) {
  console.error(`[ERROR] Missing page template: ${pageTemplatePath}`);
  process.exit(1);
}

// 1. Auto-detect ClusterHub prop name from src/components/blog/ClusterHub.tsx
let clusterHubCall = '<ClusterHub pillarSlug={SLUG} />';
const clusterHubFile = path.join(ROOT, "src/components/blog/ClusterHub.tsx");
if (fs.existsSync(clusterHubFile)) {
  const chSrc = fs.readFileSync(clusterHubFile, "utf8");
  if (/\bpillarSlug\b/.test(chSrc)) {
    clusterHubCall = '<ClusterHub pillarSlug={SLUG} />';
  } else if (/\bslug\b/.test(chSrc)) {
    clusterHubCall = '<ClusterHub slug={SLUG} />';
  }
}
console.log(`[INFO] Detected ClusterHub JSX call: ${clusterHubCall}`);

// 2. Write 3 interactive components + page.tsx
for (const t of templates) {
  const content = fs.readFileSync(path.join(EDIT_DIR, t.src), "utf8");
  backupAndWrite(t.dst, content, t.src);
}

let pageContent = fs.readFileSync(pageTemplatePath, "utf8");
pageContent = pageContent.replace("__CLUSTER_HUB_CALL__", clusterHubCall);
backupAndWrite(
  path.join(ROOT, `src/app/blog/${SLUG}/page.tsx`),
  pageContent,
  "Article #48 page.tsx"
);

// 3. Auto-copy Hero image if placed in edit/
const heroCandidates = [
  `${SLUG}-hero.webp`,
  `${SLUG}-hero.jpg`,
  `${SLUG}-hero.png`,
];
let heroFound = false;
for (const cand of heroCandidates) {
  const p = path.join(EDIT_DIR, cand);
  if (fs.existsSync(p)) {
    const dst = path.join(ROOT, "public/images/blog", cand);
    if (DRY) {
      console.log(`[DRY-RUN] Would copy hero image ${cand} -> public/images/blog/${cand}`);
    } else {
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(p, dst);
      console.log(`[OK] Copied hero image -> public/images/blog/${cand}`);
    }
    heroFound = true;
    break;
  }
}
if (!heroFound) {
  console.log(`[NOTE] Place ${SLUG}-hero.webp (1600x900) in public/images/blog/ before pushing.`);
}

// 4. Register Article #48 in src/lib/blog-registry.ts
const registryPath = path.join(ROOT, "src/lib/blog-registry.ts");
let regSrc = fs.readFileSync(registryPath, "utf8");
const regEOL = detectEOL(regSrc);

if (regSrc.includes(`slug: "${SLUG}"`) || regSrc.includes(`slug: '${SLUG}'`)) {
  console.log(`[SKIP] ${SLUG} already registered in blog-registry.ts`);
} else {
  const entry = [
    `  // ${MARKER}`,
    `  {`,
    `    slug: "${SLUG}",`,
    `    title: "Low-E Glass Guide: Single, Double & Triple Silver Specs (2026)",`,
    `    excerpt: "Engineering guide to architectural Low-E glass: single vs. double vs. triple silver coatings, Surface #2 vs. #3 placement, edge deletion, and 2026 FOB Wuhan pricing.",`,
    `    targetKeyword: "architectural low-e glass",`,
    `    secondaryKeywords: [`,
    `      "low-e glass complete guide",`,
    `      "double silver vs triple silver low-e",`,
    `      "solar control low-e glass",`,
    `      "low-e surface 2 vs 3",`,
    `      "commercial low-e glazing specification",`,
    `    ],`,
    `    searchKeywords: [`,
    `      "architectural low-e glass",`,
    `      "low-e glass guide",`,
    `      "single double triple silver low-e",`,
    `      "solar control low-e glass",`,
    `      "low-e surface 2 vs 3",`,
    `      "low-e edge deletion",`,
    `      "VLT",`,
    `      "SHGC",`,
    `      "Ug",`,
    `      "LSG",`,
    `      "IGU",`,
    `      "HST",`,
    `      "MTC",`,
    `      "\\u4f4e\\u8f90\\u5c04\\u73bb\\u7483",`,
    `      "\\u53cc\\u94f6Low-E",`,
    `      "\\u4e09\\u94f6Low-E",`,
    `    ],`,
    `    publishDate: "2026-12-29",`,
    `    updatedDate: "2026-12-29",`,
    `    category: "Product Knowledge" as const,`,
    `    tags: ["low-e glass", "solar control", "double silver", "triple silver", "IGU", "curtain wall"],`,
    `    heroImage: "/images/blog/low-e-glass-complete-guide-hero.webp",`,
    `    heroImageAlt: "Cross-section sample of commercial double-silver solar-control Low-E insulated glass unit manufactured by Sincere Glass Wuhan showing metallic coating sheen, perimeter edge deletion, and warm-edge spacer",`,
    `    heroImagePrompt: "Photorealistic architectural engineering photograph of a commercial solar-control Low-E insulated glass unit cross-section sample standing upright on a dark matte charcoal slate surface, showing subtle metallic blue-silver Low-E coating sheen on the inner cavity surface, clean perimeter edge deletion along the black warm-edge spacer and dual silicone seal, warm amber-gold raking rim light highlighting the crisp glass edges, soft-focus background of a sunlit modern commercial high-rise glass curtain wall facade under bright sky, 85mm macro lens, shallow depth of field, industrial catalog aesthetic, 16:9, no text, no numbers, no watermarks, no logos, no hands.",`,
    `    author: DEFAULT_AUTHOR,`,
    `    reviewedBy: { name: "Albar", title: "Technical Lead" },`,
    `    relatedProductSlugs: ["low-e-glass", "insulated-glass", "jumbo-glass"],`,
    `    articleType: "technical" as const,`,
    `    cluster: "product" as const,`,
    `    readingTime: 14,`,
    `    featured: true,`,
    `    isPillar: true,`,
    `  },`,
  ].join(regEOL);

  // Locate closing `];` of blogArticles array
  const arrAnchor = regSrc.search(/\r?\n\];[ \t]*(?:\r?\n)+[ \t]*(?:\/\/|\/\*\*|export\s+function)/);
  if (arrAnchor === -1) {
    console.error("[ERROR] Could not locate closing ]; of blogArticles in src/lib/blog-registry.ts");
    process.exit(1);
  }
  const updatedReg = regSrc.slice(0, arrAnchor) + regEOL + entry + regSrc.slice(arrAnchor);
  backupAndWrite(registryPath, updatedReg, "blog-registry.ts");
}

// 5. Register Low-E Topic Cluster in src/lib/blog-clusters.ts
const clustersPath = path.join(ROOT, "src/lib/blog-clusters.ts");
let clSrc = fs.readFileSync(clustersPath, "utf8");
const clEOL = detectEOL(clSrc);

if (clSrc.includes(`"${SLUG}"`)) {
  console.log(`[SKIP] ${SLUG} already registered in blog-clusters.ts`);
} else {
  const clusterBlock = [
    ``,
    `  // ---- Low-E Glass cluster (Pillar = article #48, ${MARKER}) ----`,
    `  "${SLUG}": [`,
    `    "hard-coat-vs-soft-coat-low-e-glass",`,
    `    "tempered-low-e-glass",`,
    `    "u-factor-and-shgc-explained",`,
    `    "insulated-glass-complete-guide",`,
    `    "double-pane-vs-triple-pane-glass",`,
    `    "argon-vs-krypton-gas-fill-igu",`,
    `    "curtain-wall-glass-specification",`,
    `  ],`,
  ].join(clEOL);

  const closeIdx = clSrc.search(/\r?\n\};\r?\n\r?\n\/\*\*/);
  if (closeIdx === -1) {
    console.error("[ERROR] Could not locate closing }; of TOPIC_CLUSTERS in src/lib/blog-clusters.ts");
    process.exit(1);
  }
  const updatedCl = clSrc.slice(0, closeIdx) + clusterBlock + clSrc.slice(closeIdx);
  backupAndWrite(clustersPath, updatedCl, "blog-clusters.ts");
}

// 6. Inject Reciprocal Internal Links into 5 Spoke Articles
const recipTargets = [
  {
    slug: "hard-coat-vs-soft-coat-low-e-glass",
    anchorText: "Architectural Low-E Glass Complete Guide (Single, Double & Triple Silver Specs)",
    sentence: "Comparing single-silver, double-silver, and triple-silver solar-control stacks or checking Surface #2 vs. #3 placement rules? Read our ",
  },
  {
    slug: "tempered-low-e-glass",
    anchorText: "Complete Architectural Low-E Glass Pillar Guide",
    sentence: "For full optical/thermal baselines across all five Low-E coating tiers, international spec equivalency, and 2026 FOB Wuhan pricing, see our ",
  },
  {
    slug: "u-factor-and-shgc-explained",
    anchorText: "Architectural Low-E Glass Complete Guide (2026)",
    sentence: "Ready to translate target U-value and SHGC figures into single-, double-, or triple-silver coating specifications? Explore our ",
  },
  {
    slug: "insulated-glass-complete-guide",
    anchorText: "Low-E Glass Complete Guide: Coating Tiers, Surface #2 vs. #3 & FOB Pricing",
    sentence: "Specifying solar-control or thermal Low-E coatings inside your double- or triple-pane IGU? Review our ",
  },
  {
    slug: "double-pane-vs-triple-pane-glass",
    anchorText: "Architectural Low-E Glass Complete Guide",
    sentence: "Need to select Surface #2 vs. #3 or dual #2+#5 Low-E coatings for double- and triple-pane commercial glazing? See our ",
  },
];

for (const item of recipTargets) {
  const p = path.join(ROOT, `src/app/blog/${item.slug}/page.tsx`);
  if (!fs.existsSync(p)) {
    console.warn(`[WARN] Reciprocal target not found: ${item.slug}`);
    continue;
  }
  let src = fs.readFileSync(p, "utf8");
  if (src.includes(`SG-ART48-RECIP`) || src.includes(`/blog/${SLUG}`)) {
    console.log(`[SKIP] Reciprocal link already present in ${item.slug}`);
    continue;
  }
  const eol = detectEOL(src);
  const faqMatch = src.match(/^[ \t]*<FAQ\b/m);
  if (!faqMatch || faqMatch.index === undefined) {
    console.warn(`[WARN] <FAQ anchor not found in ${item.slug}, skipping.`);
    continue;
  }
  const box = [
    `        {/* SG-ART48-RECIP */}`,
    `        <div className="not-prose my-6 rounded-xl border border-[#DAA745]/40 bg-[#DAA745]/10 p-4 text-sm text-[#C5CCD6]">`,
    `          <strong className="text-[#DAA745]">Low-E Cluster Hub: </strong>`,
    `          ${item.sentence}`,
    `          <Link href="/blog/${SLUG}" className="text-[#DAA745] underline font-semibold">`,
    `            ${item.anchorText}`,
    `          </Link>`,
    `          .`,
    `        </div>`,
    ``,
  ].join(eol);

  const updated = src.slice(0, faqMatch.index) + box + src.slice(faqMatch.index);
  backupAndWrite(p, updated, `Reciprocal link -> ${item.slug}`);
}

console.log(`\n[DONE] ${MARKER} ${DRY ? "(DRY-RUN complete, 0 files modified)" : "deployed successfully."}`);
