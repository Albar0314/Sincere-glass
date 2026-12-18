#!/usr/bin/env node
/**
 * Sincere Glass - Deploy Article #43: /blog/hard-coat-vs-soft-coat-low-e-glass
 *
 * Flat edit\ deployment script:
 *   1. Copies 3 interactive components from edit\*.tsx.txt -> src/components/blog/article-43/
 *   2. Copies page template from edit\page-article-43-hard-coat-vs-soft-coat-low-e-glass.tsx.txt
 *      -> src/app/blog/hard-coat-vs-soft-coat-low-e-glass/page.tsx
 *   3. Auto-detects hero image in edit\ (hard-coat-vs-soft-coat-low-e-glass-hero.{webp,png,jpg,jpeg})
 *      and copies/converts to public/images/blog/hard-coat-vs-soft-coat-low-e-glass-hero.webp
 *   4. Registers article in src/lib/blog-registry.ts (CRLF-safe, idempotent, auto-matches BlogCategory)
 *   5. Injects 4 reciprocal internal links (marker SG-ART43-RECIP-V1) into:
 *        - src/app/blog/u-factor-and-shgc-explained/page.tsx
 *        - src/app/blog/insulated-glass-complete-guide/page.tsx
 *        - src/app/blog/double-pane-vs-triple-pane-glass/page.tsx
 *        - src/app/blog/architectural-glass-types-guide/page.tsx
 *
 * Usage:
 *   node edit\deploy-article-43.mjs --dry-run
 *   node edit\deploy-article-43.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const DRY_RUN = process.argv.includes("--dry-run");
const SLUG = "hard-coat-vs-soft-coat-low-e-glass";
const RECIP_MARKER = "SG-ART43-RECIP-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function detectEol(text) {
  return text.includes("\r\n") ? "\r\n" : "\n";
}

function backupOnce(absPath, raw) {
  if (DRY_RUN) return;
  const bak = absPath + ".bak";
  if (!fs.existsSync(bak)) {
    fs.writeFileSync(bak, raw, "utf8");
    log("[BAK]     " + path.relative(ROOT, bak));
  }
}

function copyTemplate(srcFilename, destRelPath) {
  const srcAbs = path.join(EDIT_DIR, srcFilename);
  const destAbs = path.join(ROOT, destRelPath);
  if (!fs.existsSync(srcAbs)) {
    throw new Error("Missing source file in edit\\: " + srcFilename);
  }
  const content = fs.readFileSync(srcAbs, "utf8");
  if (DRY_RUN) {
    log("[WOULD WRITE]  " + destRelPath + " (" + Buffer.byteLength(content, "utf8") + " bytes)");
    return;
  }
  fs.mkdirSync(path.dirname(destAbs), { recursive: true });
  if (fs.existsSync(destAbs)) {
    if(fs.readFileSync(destAbs,'utf8')===content){log('[SKIP]    '+destRelPath);return;} backupOnce(destAbs,fs.readFileSync(destAbs,'utf8'));
  }
  fs.writeFileSync(destAbs, content, "utf8");
  log("[WRITTEN] " + destRelPath);
}

async function copyHeroImage() {
  const destRel = path.join("public", "images", "blog", SLUG + "-hero.webp");
  const destAbs = path.join(ROOT, destRel);
  const candidates = [
    SLUG + "-hero.webp",
    SLUG + "-hero.png",
    SLUG + "-hero.jpg",
    SLUG + "-hero.jpeg",
  ];
  const found = candidates.find((name) => fs.existsSync(path.join(EDIT_DIR, name)));
  if (!found) {
    if (fs.existsSync(destAbs)) {
      log("[OK]      Hero image already exists at " + destRel);
    } else {
      log("[WARN]    Hero image not found in edit\\. Save the 16:9 Hero image as edit\\" + SLUG + "-hero.png (or .webp) and re-run, or place WebP at " + destRel);
    }
    return;
  }

  const srcAbs = path.join(EDIT_DIR, found);
  if (DRY_RUN) {
    log("[WOULD COPY/CONVERT HERO] edit\\" + found + " -> " + destRel);
    return;
  }
  fs.mkdirSync(path.dirname(destAbs), { recursive: true });
  if (found.endsWith(".webp")) {
    fs.copyFileSync(srcAbs, destAbs);
    log("[COPIED]  Hero WebP -> " + destRel);
    return;
  }

  try {
    const sharpMod = await import("sharp");
    const sharp = sharpMod.default || sharpMod;
    await sharp(srcAbs)
      .resize(1600, 900, { fit: "cover" })
      .webp({ quality: 85 })
      .toFile(destAbs);
    log("[CONVERTED] Hero " + found + " -> 1600x900 WebP (q85) at " + destRel);
  } catch (err) {
    fs.copyFileSync(srcAbs, destAbs);
    log("[COPIED-RAW] sharp unavailable (" + err.message + "); copied raw bytes to " + destRel + ". Convert to WebP if needed.");
  }
}

function resolveComparisonCategory(registryRaw) {
  // Inspect existing comparison article or BlogCategory union so TS never fails
  const compMatch = registryRaw.match(/slug:\s*['"]insulated-glass-vs-laminated-glass['"][\s\S]{0,600}?category:\s*['"]([^'"]+)['"]/);
  if (compMatch && compMatch[1]) return compMatch[1];
  const unionMatch = registryRaw.match(/export\s+type\s+BlogCategory\s*=([^;]+);/);
  if (unionMatch && unionMatch[1]) {
    if (/Comparisons/.test(unionMatch[1])) return "Comparisons";
    if (/Glass Comparisons/.test(unionMatch[1])) return "Glass Comparisons";
    if (/Comparison/.test(unionMatch[1])) return "Comparison";
  }
  return "Product Knowledge";
}

function registerArticle() {
  const rel = path.join("src", "lib", "blog-registry.ts");
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    throw new Error("Missing file: " + rel);
  }
  const raw = fs.readFileSync(abs, "utf8");
  if (raw.includes('"' + SLUG + '"') || raw.includes("'" + SLUG + "'")) {
    log("[SKIP]    " + rel + " already contains slug " + SLUG);
    return;
  }

  const eol = detectEol(raw);
  const categoryVal = resolveComparisonCategory(raw);
  log("[INFO]    Resolved valid BlogCategory for comparison article: " + JSON.stringify(categoryVal));

  const arrStart = raw.indexOf("export const blogArticles");
  if (arrStart === -1) {
    throw new Error("Could not find `export const blogArticles` in " + rel);
  }

  const afterStart = raw.slice(arrStart);
  const closeRe = /(\r?\n)\];[ \t]*((?:\r?\n)+[ \t]*(?:\/\/|\/\*\*|export\s+function|function))/;
  const m = afterStart.match(closeRe);
  if (!m || typeof m.index !== "number") {
    console.error("--- TAIL 400 CHARS OF blog-registry.ts ---");
    console.error(raw.slice(-400));
    throw new Error("Could not find CRLF-safe closing `];` for blogArticles array in " + rel);
  }

  const insertPos = arrStart + m.index;
  const beforeClose = raw.slice(0, insertPos);
  const needsComma = !/,\s*$/.test(beforeClose);

  const entryLines = [
    "  {",
    '    slug: "hard-coat-vs-soft-coat-low-e-glass",',
    '    title: "Hard-Coat vs. Soft-Coat Low-E Glass: Solar Control, Edge Deletion & Spec Guide",',
    '    excerpt: "Compare pyrolytic hard-coat vs. sputtered soft-coat Low-E glass (single, double & triple silver). Solar control SHGC for hot climates, 10-15mm edge deletion, FOB Wuhan pricing & spec rules.",',
    '    targetKeyword: "hard coat vs soft coat low-e glass",',
    "    secondaryKeywords: [",
    '      "hard coat low e",',
    '      "soft coat low e glass",',
    '      "solar control low e glass",',
    '      "hard coat vs soft coat",',
    '      "pyrolytic vs sputtered low e glass",',
    '      "low e coating edge deletion",',
    "    ],",
    "    searchKeywords: [",
    '      "hard coat vs soft coat low e",',
    '      "hard coat low e glass",',
    '      "soft coat low e glass",',
    '      "pyrolytic low e",',
    '      "sputtered low e",',
    '      "solar control low e glass",',
    '      "single silver vs double silver low e",',
    '      "triple silver low e glass",',
    '      "edge deletion low e",',
    '      "SHGC",',
    '      "VLT",',
    '      "LSG",',
    '      "IGU",',
    '      "\\u786c\\u9540Low-E",',
    '      "\\u8f6f\\u9540Low-E",',
    '      "\\u79bb\\u7ebfLow-E\\u9664\\u819c",',
    "    ],",
    '    publishDate: "2026-12-17",',
    '    updatedDate: "2026-12-17",',
    "    category: " + JSON.stringify(categoryVal) + " as const,",
    '    tags: ["low-e glass", "solar control", "hard coat", "soft coat", "edge deletion", "IGU", "SHGC"],',
    '    heroImage: "/images/blog/hard-coat-vs-soft-coat-low-e-glass-hero.webp",',
    '    heroImageAlt: "Side-by-side macro comparison of monolithic 6mm pyrolytic hard-coat Low-E glass and double-glazed sputtered soft-coat solar control Low-E IGU with dark warm-edge spacer",',
    '    heroImagePrompt: "Macro architectural engineering studio photograph of two vertical glass cross-section samples standing side by side on a dark matte charcoal slate workbench: on the left, a single monolithic 6mm pyrolytic hard-coat Low-E glass panel; on the right, a double-glazed 6+12+6 sputtered soft-coat solar control Low-E IGU with dark grey warm-edge spacer and black dual-seal silicone perimeter. Raking warm amber rim light, 85mm macro lens, 16:9, no text, no logos.",',
    "    author: DEFAULT_AUTHOR,",
    '    reviewedBy: { name: "Albar", title: "Technical Lead" },',
    "    tldr: [",
    '      "Hard-coat pyrolytic Low-E resists open-air humidity for monolithic glazing (SHGC 0.56-0.72), while soft-coat Double/Triple-Silver achieves SHGC 0.20-0.32 for hot-climate facades.",',
    '      "Soft-coat silver stacks must be sealed inside a dual-seal argon IGU with 10-15 mm CNC perimeter edge deletion to prevent tropical humidity oxidation.",',
    '      "Place soft-coat Low-E on Surface #2 for Middle East, ASEAN, and LATAM cooling-dominated projects; FOB Wuhan runs $48-$78/m2 for soft-coat IGUs vs. $28-$36/m2 monolithic hard-coat.",',
    "    ],",
    '    relatedProductSlugs: ["low-e-glass", "insulated-glass", "tempered-glass"],',
    '    articleType: "comparison" as const,',
    '    cluster: "comparison" as const,',
    "    changelog: [",
    '      { date: "2026-12-17", note: "Initial publication with Q4 2026 FOB Wuhan pricing, climate Low-E selector, and edge-deletion failure audit." },',
    "    ],",
    "    readingTime: 14,",
    "  },",
  ];

  const injection = (needsComma ? "," : "") + eol + entryLines.join(eol);
  const updated = beforeClose + injection + raw.slice(insertPos);

  if (DRY_RUN) {
    log("[WOULD UPDATE] " + rel + " (append Article #43 entry)");
    return;
  }
  backupOnce(abs, raw);
  fs.writeFileSync(abs, updated, "utf8");
  log("[UPDATED] " + rel);
}

function patchReciprocalLink(targetSlug, anchorText, leadSentence) {
  const rel = path.join("src", "app", "blog", targetSlug, "page.tsx");
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    log("[WARN]    Reciprocal target missing: " + rel);
    return;
  }
  const raw = fs.readFileSync(abs, "utf8");
  if (raw.includes(RECIP_MARKER) || raw.includes("/blog/" + SLUG)) {
    log("[SKIP]    " + rel + " already links to /blog/" + SLUG);
    return;
  }

  const eol = detectEol(raw);
  let next = raw;

  // Wide check for Link import (compatible with both next/link and LocalizedLink)
  if (!/import\s+Link\s+from/.test(next)) {
    next = 'import Link from "next/link";' + eol + next;
  }

  const faqRe = /([ \t]*)(<FAQ\b)/;
  const m = next.match(faqRe);
  if (!m) {
    log("[WARN]    <FAQ anchor not found in " + rel + "; skipping reciprocal link");
    return;
  }
  const indent = m[1];
  const block = [
    indent + "{/* " + RECIP_MARKER + " */}",
    indent + '<div className="my-6 rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-4 text-sm text-[#CBD5E1]">',
    indent + '  <strong className="text-[#DAA745]">Related Low-E Coating Guide: </strong>',
    indent + "  " + leadSentence + '{" "}',
    indent + '  <Link href="/blog/' + SLUG + '" className="text-[#DAA745] underline hover:text-[#F2F0ED]">',
    indent + "    " + anchorText,
    indent + "  </Link>.",
    indent + "</div>",
    "",
    m[1] + m[2],
  ].join(eol);

  next = next.replace(faqRe, block);

  if (DRY_RUN) {
    log("[WOULD UPDATE] " + rel + " (inject " + RECIP_MARKER + ")");
    return;
  }
  backupOnce(abs, raw);
  fs.writeFileSync(abs, next, "utf8");
  log("[UPDATED] " + rel + " (" + RECIP_MARKER + ")");
}

async function main() {
  log("=== Deploying Article #43 (" + SLUG + ") ===");

  copyTemplate(
    "LowECoatingSelectorCalculator.tsx.txt",
    path.join("src", "components", "blog", "article-43", "LowECoatingSelectorCalculator.tsx")
  );
  copyTemplate(
    "HardVsSoftStackSVG.tsx.txt",
    path.join("src", "components", "blog", "article-43", "HardVsSoftStackSVG.tsx")
  );
  copyTemplate(
    "LowEProcurementMatrix.tsx.txt",
    path.join("src", "components", "blog", "article-43", "LowEProcurementMatrix.tsx")
  );
  copyTemplate(
    "page-article-43-hard-coat-vs-soft-coat-low-e-glass.tsx.txt",
    path.join("src", "app", "blog", SLUG, "page.tsx")
  );

  await copyHeroImage();
  registerArticle();

  patchReciprocalLink(
    "u-factor-and-shgc-explained",
    "hard-coat vs. soft-coat Low-E glass comparison (solar control, edge deletion & FOB pricing)",
    "Choosing between pyrolytic tin-oxide and sputtered silver coatings to hit your target SHGC and U-value? See our"
  );
  patchReciprocalLink(
    "insulated-glass-complete-guide",
    "hard-coat vs. soft-coat Low-E glass specification and edge-deletion guide",
    "Need to select Single-Silver, Double-Silver, or Triple-Silver coatings inside your IGU cavity? Review our"
  );
  patchReciprocalLink(
    "double-pane-vs-triple-pane-glass",
    "hard-coat vs. soft-coat Low-E coating selector and climate comparison",
    "Before upgrading cavity count, verify whether Double-Silver or Triple-Silver coatings on Surface #2 solve your solar load in our"
  );
  patchReciprocalLink(
    "architectural-glass-types-guide",
    "pyrolytic hard-coat vs. sputtered soft-coat Low-E glass guide",
    "Specifying energy-efficient coated glass for hot-climate facades or monolithic retrofits? Compare coating chemistry in our"
  );

  log("=== Done! Run `npm run build` next to verify zero TS/SWC errors. ===");
}

main().catch((err) => {
  console.error("[ERROR]", err.message);
  process.exit(1);
});
