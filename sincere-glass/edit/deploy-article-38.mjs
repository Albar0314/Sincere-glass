// edit/deploy-article-38.mjs
// Deploy Article #38: /blog/acoustic-laminated-glass-guide
// Pure ASCII, CRLF-tolerant, idempotent, writes .bak backups.

import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const SLUG = "acoustic-laminated-glass-guide";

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
    "AcousticBuildUpConfigurator.tsx.txt",
    "src/components/blog/article-38/AcousticBuildUpConfigurator.tsx",
  ],
  [
    "CoincidenceDipVisualizer.tsx.txt",
    "src/components/blog/article-38/CoincidenceDipVisualizer.tsx",
  ],
  [
    "SiteAcousticLossChecklist.tsx.txt",
    "src/components/blog/article-38/SiteAcousticLossChecklist.tsx",
  ],
  [
    "page-article-38-acoustic-laminated-glass-guide.tsx.txt",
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
    `    title: "Acoustic Laminated Glass: STC, OITC, Interlayers & Facade Spec Guide",`,
    `    excerpt: "How acoustic laminated glass eliminates the 1,000-2,500 Hz coincidence dip. Compare STC vs. OITC vs. Rw, acoustic PVB vs. SGP, asymmetric acoustic IGUs, and Wuhan autoclave tolerances.",`,
    `    targetKeyword: "acoustic laminated glass",`,
    `    secondaryKeywords: [`,
    `      "acoustic glass STC rating",`,
    `      "acoustic PVB interlayer",`,
    `      "acoustic laminated IGU",`,
    `      "sound reduction laminated glass",`,
    `      "OITC vs STC glass",`,
    `    ],`,
    `    searchKeywords: [`,
    `      "acoustic laminated glass",`,
    `      "soundproof glass",`,
    `      "noise reduction glass",`,
    `      "acoustic PVB glass",`,
    `      "soundproof laminated IGU",`,
    `      "STC",`,
    `      "OITC",`,
    `      "Rw",`,
    `      "PVB",`,
    `      "SGP",`,
    `      "IGU",`,
    `      "ASTM E90",`,
    `      "\\u9694\\u97f3\\u5939\\u80f6\\u73bb\\u7483",`,
    `      "\\u58f0\\u5b66\\u5939\\u5c42\\u73bb\\u7483",`,
    `    ],`,
    `    publishDate: "2026-12-06",`,
    `    updatedDate: "2026-12-06",`,
    `    category: "Product Knowledge" as const,`,
    `    tags: ["laminated glass", "acoustic glass", "STC", "OITC", "PVB", "IGU"],`,
    `    heroImage: "/images/blog/${SLUG}-hero.webp",`,
    `    heroImageAlt: "Cross-section sample of acoustic laminated insulated glass showing translucent acoustic PVB interlayer, warm-edge spacer cavity, and asymmetric inner pane on dark slate",`,
    `    heroImagePrompt: "Macro architectural engineering studio photograph of a cross-section sample of acoustic laminated insulated glass standing upright on a dark matte charcoal slate workbench, clearly showing two outer glass panes bonded with a translucent acoustic PVB interlayer, a black warm-edge spacer cavity, and a thicker asymmetric inner glass pane, crisp polished edges illuminated by warm amber rim lighting and cool blue-slate architectural highlights against a dark navy-charcoal industrial workshop background, shallow depth of field, 85mm macro lens, clean documentary catalog aesthetic, 16:9, no text, no numbers, no labels, no watermarks, no logos, no hands.",`,
    `    author: DEFAULT_AUTHOR,`,
    `    reviewedBy: { name: "Albar", title: "Technical Lead" },`,
    `    articleType: "technical" as const,`,
    `    cluster: "product" as const,`,
    `    relatedProductSlugs: ["laminated-glass", "insulated-glass", "tempered-glass"],`,
    `    readingTime: 13,`,
    `    changelog: [`,
    `      { date: "2026-12-06", note: "Initial publication with STC/OITC estimator, coincidence-dip SVG curve, and field ASTC diagnostic." },`,
    `    ],`,
    `  },`,
  ].join(eol);

  // Match the end of the blogArticles array right before helper functions
  const anchorRe = /(\r?\n\];\r?\n\r?\n(?:\/\/|export\s+function\s+getAllArticles))/;
  if (!anchorRe.test(regSrc)) {
    throw new Error("Could not locate blogArticles closing anchor in src/lib/blog-registry.ts");
  }
  regSrc = regSrc.replace(anchorRe, `${eol}${entry}$1`);
  writeUtf8(regPath, regSrc);
  console.log(`[OK] Appended ${SLUG} to src/lib/blog-registry.ts`);
}

// 4. Inject reciprocal internal links into 3 existing laminated/IGU articles
const recipTargets = [
  {
    slug: "how-is-laminated-glass-made",
    marker: "SG-ART38-RECIP-V1",
    copy: "Specifying noise-control glazing? See how tri-layer viscoelastic films are autoclaved in our ",
    anchorText: "acoustic laminated glass STC & OITC guide",
  },
  {
    slug: "sgp-vs-pvb-interlayer-cost",
    marker: "SG-ART38-RECIP-V1",
    copy: "Comparing interlayers for soundproofing rather than wind load? Read why rigid ionoplasts lose damping in our ",
    anchorText: "acoustic laminated glass & interlayer damping guide",
  },
  {
    slug: "insulated-glass-vs-laminated-glass",
    marker: "SG-ART38-RECIP-V1",
    copy: "Need both thermal efficiency and highway/airport noise reduction? Explore asymmetric assemblies in our ",
    anchorText: "acoustic laminated glass & IGU specification guide",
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

  // Safely ensure Link is imported
  if (!/import\s+Link\s+from\s+["']next\/link["']/.test(src)) {
    src = src.replace(/(import\s+[^\r\n]+;\r?\n)/, `$1import Link from "next/link";${eol}`);
  }

  const block = [
    `        {/* ${t.marker} */}`,
    `        <div className="my-6 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-slate-800">`,
    `          <strong>Related Acoustic Guide:</strong> ${t.copy}`,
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

console.log("\n=== DEPLOY #38 COMPLETE ===");
console.log("Next steps:");
console.log("1. Convert Hero PNG/JPG to WebP -> public/images/blog/acoustic-laminated-glass-guide-hero.webp");
console.log("2. Run: npm run build");
console.log("3. Commit & push, then tell Gemini: '#38 live'");
