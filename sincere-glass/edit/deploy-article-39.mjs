#!/usr/bin/env node
/**
 * Sincere Glass - Deploy Article #39 (W2): /blog/laminated-glass-thickness
 * Pure ASCII, CRLF-tolerant, idempotent, writes .bak backups.
 * Marker: SG-ART39-RECIP-V1
 *
 * Usage:
 *   node edit\deploy-article-39.mjs --dry-run
 *   node edit\deploy-article-39.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const EDIT = path.join(ROOT, "edit");
const DRY_RUN = process.argv.includes("--dry-run");
const SLUG = "laminated-glass-thickness";
const MARKER = "SG-ART39-RECIP-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function ensureDir(dir) {
  if (!DRY_RUN && !fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function backupOnce(absPath, raw) {
  if (DRY_RUN) return;
  const bak = absPath + ".bak";
  if (!fs.existsSync(bak)) {
    fs.writeFileSync(bak, raw, "utf8");
    log("[bak]   " + path.relative(ROOT, bak));
  }
}

function copyTemplate(srcName, destRel) {
  const srcAbs = path.join(EDIT, srcName);
  const destAbs = path.join(ROOT, destRel);
  if (!fs.existsSync(srcAbs)) {
    console.error("[fatal] missing template: edit/" + srcName);
    process.exit(1);
  }
  ensureDir(path.dirname(destAbs));
  if (!DRY_RUN) {
    fs.writeFileSync(destAbs, fs.readFileSync(srcAbs, "utf8"), "utf8");
  }
  log("[copy]  edit/" + srcName + " -> " + destRel);
}

// 1. Copy 3 interactive components + article page
copyTemplate(
  "LaminatedThicknessCalculator.tsx.txt",
  "src/components/blog/article-39/LaminatedThicknessCalculator.tsx"
);
copyTemplate(
  "PvbVsEvaVsSgpMatrix.tsx.txt",
  "src/components/blog/article-39/PvbVsEvaVsSgpMatrix.tsx"
);
copyTemplate(
  "EffectiveThicknessDeflectionChart.tsx.txt",
  "src/components/blog/article-39/EffectiveThicknessDeflectionChart.tsx"
);
copyTemplate(
  "page-article-39-laminated-glass-thickness.tsx.txt",
  "src/app/blog/" + SLUG + "/page.tsx"
);

// 2. Auto-copy Hero image if present in edit/
const heroCandidates = [
  SLUG + "-hero.webp",
  SLUG + "-hero.jpg",
  SLUG + "-hero.jpeg",
];
let heroCopied = false;
for (const cand of heroCandidates) {
  const srcImg = path.join(EDIT, cand);
  if (fs.existsSync(srcImg)) {
    const destImg = path.join(ROOT, "public", "images", "blog", SLUG + "-hero.webp");
    ensureDir(path.dirname(destImg));
    if (!DRY_RUN) {
      fs.copyFileSync(srcImg, destImg);
    }
    log("[hero]  copied edit/" + cand + " -> public/images/blog/" + SLUG + "-hero.webp");
    heroCopied = true;
    break;
  }
}
if (!heroCopied) {
  log("[info]  no edit/" + SLUG + "-hero.webp found; save Hero WebP to public/images/blog/" + SLUG + "-hero.webp before push.");
}

// 3. Append Article #39 to src/lib/blog-registry.ts
const REGISTRY = path.join(ROOT, "src", "lib", "blog-registry.ts");
if (!fs.existsSync(REGISTRY)) {
  console.error("[fatal] src/lib/blog-registry.ts not found");
  process.exit(1);
}

const regRaw = fs.readFileSync(REGISTRY, "utf8");
const REG_EOL = regRaw.includes("\r\n") ? "\r\n" : "\n";

if (regRaw.includes("slug: '" + SLUG + "'") || regRaw.includes('slug: "' + SLUG + '"')) {
  log("[skip]  registry already contains slug '" + SLUG + "'");
} else {
  const ENTRY = [
    '  {',
    '    slug: "' + SLUG + '",',
    '    title: "Laminated Glass Thickness Guide (6.38mm-21.52mm+): PVB vs EVA & Structural Sizing",',
    '    excerpt: "How to specify laminated safety glass thickness from 6.38mm to 33.04mm. Compare standard build-ups, PVB vs. EVA vs. SGP interlayers, ASTM E1300 effective thickness, and Wuhan 3.3m x 15m autoclave limits.",',
    '    targetKeyword: "laminated glass thickness",',
    '    secondaryKeywords: [',
    '      "pvb vs eva laminated glass",',
    '      "6.38mm laminated glass",',
    '      "10.76mm laminated glass",',
    '      "13.52mm laminated glass",',
    '      "17.52mm laminated glass",',
    '      "21.52mm laminated glass",',
    '      "laminated safety glass thickness chart",',
    '    ],',
    '    searchKeywords: [',
    '      "laminated glass thickness",',
    '      "pvb vs eva laminated glass",',
    '      "6.38mm",',
    '      "8.76mm",',
    '      "10.76mm",',
    '      "13.52mm",',
    '      "17.52mm",',
    '      "21.52mm",',
    '      "PVB",',
    '      "EVA",',
    '      "SGP",',
    '      "ASTM C1172",',
    '      "ASTM E1300",',
    '      "EN 14449",',
    '      "\\u5939\\u80f6\\u73bb\\u7483\\u539a\\u5ea6",',
    '      "\\u5939\\u5c42\\u73bb\\u7483\\u89c4\\u683c",',
    '    ],',
    '    publishDate: "2026-12-09",',
    '    updatedDate: "2026-12-09",',
    '    category: "Product Knowledge" as const,',
    '    tags: ["laminated glass", "thickness", "PVB", "EVA", "SGP", "specifications"],',
    '    heroImage: "/images/blog/laminated-glass-thickness-hero.webp",',
    '    heroImageAlt: "Five laminated safety glass thickness samples standing in an ascending staircase lineup showing polished multi-ply edges and clear interlayers on dark slate",',
    '    heroImagePrompt: "Macro architectural studio photograph of five laminated safety glass thickness samples standing upright in an ascending diagonal staircase lineup from left to right on a dark matte charcoal slate workbench, progressing from thin double-pane laminated glass to thick structural multi-ply laminated glass, polished vertical edges clearly revealing two and three glass plies bonded by crystal-clear optical polymer interlayers catching warm amber-gold rim lighting against a dark navy-charcoal industrial workshop background, shallow depth of field, 85mm macro lens, crisp specular refractions, documentary engineering catalog aesthetic, 16:9, no text, no numbers, no rulers, no watermarks, no logos, no hands.",',
    '    author: DEFAULT_AUTHOR,',
    '    reviewedBy: { name: "Albar", title: "Technical Lead" },',
    '    articleType: "technical" as const,',
    '    cluster: "product" as const,',
    '    relatedProductSlugs: ["laminated-glass", "tempered-glass", "low-iron-glass", "insulated-glass"],',
    '    readingTime: 14,',
    '    changelog: [',
    '      { date: "2026-12-09", note: "Initial publication with laminated thickness calculator, PVB vs EVA vs SGP matrix, and ASTM E1300 effective-thickness SVG chart." },',
    '    ],',
    '  },',
  ].join(REG_EOL);

  const anchorRe = /(\r?\n\];\r?\n\r?\n(?:\/\/|export\s+function\s+getAllArticles))/;
  if (!anchorRe.test(regRaw)) {
    console.error("[fatal] could not locate blogArticles closing anchor in src/lib/blog-registry.ts");
    process.exit(2);
  }
  const updatedReg = regRaw.replace(anchorRe, REG_EOL + ENTRY + "$1");
  backupOnce(REGISTRY, regRaw);
  if (!DRY_RUN) {
    fs.writeFileSync(REGISTRY, updatedReg, "utf8");
  }
  log("[reg]   appended '" + SLUG + "' to src/lib/blog-registry.ts");
}

// 4. Inject reciprocal internal links into 4 existing laminated/balustrade articles
const recipTargets = [
  {
    slug: "acoustic-laminated-glass-guide",
    lead: "Need structural sizing for 6.38mm-21.52mm+ laminates or PVB vs. EVA selection?",
    body: "Use our ",
    anchor: "laminated glass thickness & interlayer sizing guide",
    tail: " to calculate dead load, effective stiffness, and Wuhan autoclave limits.",
  },
  {
    slug: "sgp-vs-pvb-interlayer-cost",
    lead: "Selecting exact ply combinations (6.38mm, 10.76mm, 13.52mm, 17.52mm, or 21.52mm)?",
    body: "Compare ASTM E1300 effective thickness and PVB vs. EVA vs. SGP trade-offs in our ",
    anchor: "complete laminated glass thickness guide",
    tail: ".",
  },
  {
    slug: "how-is-laminated-glass-made",
    lead: "Ready to translate autoclave lamination specs into a project glazing schedule?",
    body: "Run your panel dimensions through our ",
    anchor: "laminated glass thickness chart & PVB vs. EVA calculator",
    tail: ".",
  },
  {
    slug: "balustrade-glass-specification",
    lead: "Comparing 13.52mm vs. 17.52mm vs. 21.52mm laminated guardrails?",
    body: "Check caliper tolerances, effective stiffness, and base-shoe clearances in our ",
    anchor: "laminated glass thickness & interlayer engineering guide",
    tail: ".",
  },
];

for (const t of recipTargets) {
  const abs = path.join(ROOT, "src", "app", "blog", t.slug, "page.tsx");
  if (!fs.existsSync(abs)) {
    console.warn("[warn]  reciprocal target missing: " + t.slug);
    continue;
  }
  let raw = fs.readFileSync(abs, "utf8");
  if (raw.includes(MARKER) || raw.includes("/blog/" + SLUG)) {
    log("[skip]  reciprocal link already present in " + t.slug);
    continue;
  }
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  const faqRe = /([ \t]*)(<FAQ\b)/;
  const m = raw.match(faqRe);
  if (!m) {
    console.warn("[warn]  <FAQ anchor not found in " + t.slug);
    continue;
  }
  backupOnce(abs, raw);
  if (!/import\s+Link\s+from\s+["']next\/link["']/.test(raw)) {
    raw = raw.replace(/(import\s+[^\r\n]+;\r?\n)/, "$1import Link from \"next/link\";" + eol);
  }
  const indent = m[1];
  const block = [
    indent + "{/* " + MARKER + " */}",
    indent + '<div className="my-8 rounded-xl border border-[#DAA745]/35 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">',
    indent + '  <strong>' + t.lead + '</strong> ' + t.body + '<Link href="/blog/' + SLUG + '" className="font-semibold text-[#DAA745] underline">' + t.anchor + "</Link>" + t.tail,
    indent + "</div>",
    "",
    indent + m[2],
  ].join(eol);

  if (!DRY_RUN) {
    fs.writeFileSync(abs, raw.replace(faqRe, block), "utf8");
  }
  log("[recip] injected link into src/app/blog/" + t.slug + "/page.tsx");
}

log("=== Article #39 deploy complete! Next: verify Hero WebP & run `npm run build` ===");
