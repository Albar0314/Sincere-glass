#!/usr/bin/env node
// edit/patch-gsc-opt-202612.mjs
// Marker: SG-GSC-OPT-202612-V1
// Round-2 lightweight CTR & regional-alignment metadata patch based on 2026-12-10 GSC review:
//   1. EN /products/insulated-glass (page.tsx + layout.tsx) -> front-load "Insulated Glazing & IGU" + Solar Control Low-E
//   2. EN src/lib/blog-registry.ts -> 4 high-impression / page-1 CTR opportunities:
//      - insulated-glass-complete-guide (164 impr @ pos 6.18 for "insulated glazing", 0 clicks)
//      - architectural-glass-specification-guide (370 impr @ pos 8.15, 0 clicks in last 16d)
//      - 12mm-tempered-glass-specifications (704 impr @ pos 9.37 -> add "& Price" CTR hook)
//      - spandrel-glass-guide (186 impr @ pos 7.34, 0 clicks -> broaden from US-only ASTM to universal facade specs)
//   3. ES /es/products/insulated-glass/layout.tsx (NEW) -> fixes missing page-level ES metadata (53 impr @ pos 9.64, 0 clicks)
//   4. ES src/_i18n/es/lib/blog-registry.ts -> LatAm DVH/Vidrio Insulado title & excerpt calibration for:
//      - how-is-insulated-glass-made (80 impr @ pos 13.40, old title 117 chars truncated)
//      - insulated-glass-complete-guide (old title 126 chars truncated)
//
// Usage:
//   node edit\patch-gsc-opt-202612.mjs --dry-run
//   node edit\patch-gsc-opt-202612.mjs

import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-GSC-OPT-202612-V1";

const stats = { updated: 0, created: 0, skipped: 0, warnings: 0 };

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function warn(msg) {
  stats.warnings += 1;
  console.error("[WARN] " + msg);
}

function detectEol(text) {
  return text.includes("\r\n") ? "\r\n" : "\n";
}

function writeWithBackup(relPath, nextContent, isCreate) {
  const fullPath = path.join(ROOT, relPath);
  if (DRY_RUN) {
    log((isCreate ? "Would create: " : "Would update: ") + relPath);
    if (isCreate) stats.created += 1;
    else stats.updated += 1;
    return;
  }
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  if (fs.existsSync(fullPath)) {
    const bakPath = fullPath + ".bak";
    if (!fs.existsSync(bakPath)) {
      fs.writeFileSync(bakPath, fs.readFileSync(fullPath, "utf8"), "utf8");
      log("Backup saved: " + relPath + ".bak");
    }
  }
  fs.writeFileSync(fullPath, nextContent, "utf8");
  log((isCreate ? "Created: " : "Updated: ") + relPath);
  if (isCreate) stats.created += 1;
  else stats.updated += 1;
}

function patchRegistryFile(relPath, updates) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    warn("File not found: " + relPath);
    return;
  }
  let src = fs.readFileSync(fullPath, "utf8");
  const eol = detectEol(src);
  let fileChanged = false;

  for (const item of updates) {
    const slugRe = new RegExp("slug\\s*:\\s*['\"]" + item.slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "['\"]");
    const slugMatch = slugRe.exec(src);
    if (!slugMatch) {
      warn(relPath + ": slug not found -> " + item.slug);
      continue;
    }

    const startIdx = slugMatch.index;
    const tail = src.slice(startIdx);
    const endMatch = /\r?\n\s*(?:searchKeywords|publishDate)\s*:/.exec(tail);
    if (!endMatch) {
      warn(relPath + ": could not bound entry for -> " + item.slug);
      continue;
    }
    const endIdx = startIdx + endMatch.index;
    let block = src.slice(startIdx, endIdx);
    const origBlock = block;

    const alreadyHasTitle = block.includes(JSON.stringify(item.title));
    const alreadyHasExcerpt = block.includes(JSON.stringify(item.excerpt));
    const needKw = Boolean(item.addSecondaryKeyword && !block.toLowerCase().includes(item.addSecondaryKeyword.toLowerCase()));

    if (alreadyHasTitle && alreadyHasExcerpt && !needKw) {
      log("[SKIP] " + relPath + " [" + item.slug + "] already up to date");
      stats.skipped += 1;
      continue;
    }

    const titleRe = /(title\s*:\s*)(?:\r?\n\s*)?(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/;
    if (!titleRe.test(block)) {
      warn(relPath + " [" + item.slug + "]: title field not matched");
      continue;
    }
    block = block.replace(titleRe, (_, prefix) => prefix + JSON.stringify(item.title));

    const excerptRe = /(excerpt\s*:\s*)(?:\r?\n\s*)?(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/;
    if (!excerptRe.test(block)) {
      warn(relPath + " [" + item.slug + "]: excerpt field not matched");
      continue;
    }
    block = block.replace(excerptRe, (_, prefix) => prefix + JSON.stringify(item.excerpt));

    if (needKw) {
      const secRe = /(secondaryKeywords\s*:\s*\[)([\s\S]*?)(\])/;
      const secMatch = secRe.exec(block);
      if (secMatch) {
        const inner = secMatch[2];
        const isMultiline = /\r?\n/.test(inner);
        const kwLit = JSON.stringify(item.addSecondaryKeyword);
        let nextSec;
        if (isMultiline) {
          const indentMatch = inner.match(/\r?\n([ \t]+)['"]/);
          const ind = indentMatch ? indentMatch[1] : "      ";
          nextSec = secMatch[1] + eol + ind + kwLit + "," + inner + secMatch[3];
        } else {
          nextSec = secMatch[1] + kwLit + ", " + inner.trimStart() + secMatch[3];
        }
        block = block.slice(0, secMatch.index) + nextSec + block.slice(secMatch.index + secMatch[0].length);
      } else {
        warn(relPath + " [" + item.slug + "]: secondaryKeywords array not found for keyword injection");
      }
    }

    if (block !== origBlock) {
      log("  [" + relPath + " :: " + item.slug + "]");
      log("    title   (" + item.title.length + "c): " + item.title);
      log("    excerpt (" + item.excerpt.length + "c): " + item.excerpt);
      if (needKw) {
        log("    +secondaryKeyword: " + item.addSecondaryKeyword);
      }
      src = src.slice(0, startIdx) + block + src.slice(endIdx);
      fileChanged = true;
    }
  }

  if (fileChanged) {
    writeWithBackup(relPath, src, false);
  }
}

function patchInsulatedProductPage() {
  const relPath = "src/app/products/insulated-glass/page.tsx";
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    warn("File not found: " + relPath);
    return;
  }
  const src = fs.readFileSync(fullPath, "utf8");
  const eol = detectEol(src);

  if (src.includes(MARKER)) {
    log("[SKIP] " + relPath + " already has " + MARKER);
    stats.skipped += 1;
    return;
  }

  const metaRe = /export const metadata:\s*Metadata\s*=\s*\{[\s\S]*?alternates:\s*makeAlternates\(["']\/products\/insulated-glass["']\),?\r?\n\};/;
  if (!metaRe.test(src)) {
    warn(relPath + ": export const metadata block not matched. Preview:\n" + src.slice(0, 600));
    return;
  }

  const newMeta = [
    "// " + MARKER,
    "export const metadata: Metadata = {",
    '  title: "Insulated Glazing & IGU Manufacturer China | Double & Triple",',
    "  description:",
    '    "Factory-direct insulated glazing (IGU) from Wuhan, China. Solar-control Low-E, 90%+ argon fill, dual seal, up to 3.3x15m. 3C certified, 24h FOB quote.",',
    "  openGraph: {",
    '    title: "Insulated Glazing & IGU Manufacturer China - Sincere Glass",',
    "    description:",
    '      "Double & triple insulated glazing units (IGU) with solar-control Low-E, 90%+ argon fill, and dual seal. 10-18 day lead time, 3C certified, factory direct from Wuhan.",',
    '    url: "https://sincereglass.com/products/insulated-glass",',
    '    images: [{ url: "https://sincereglass.com/images/products/insulated.jpg" }],',
    "  },",
    "  twitter: {",
    '    card: "summary_large_image",',
    '    title: "Insulated Glazing & IGU Manufacturer China - Sincere Glass",',
    '    description: "Solar-control double & triple insulated glazing (IGU) with 90%+ argon fill. 10-18 day lead time, 24h FOB Wuhan quote.",',
    '    images: ["https://sincereglass.com/images/products/insulated.jpg"],',
    "  },",
    '  alternates: makeAlternates("/products/insulated-glass"),',
    "};"
  ].join(eol);

  const next = src.replace(metaRe, newMeta);
  writeWithBackup(relPath, next, false);
}

function patchInsulatedProductLayoutEN() {
  const relPath = "src/app/products/insulated-glass/layout.tsx";
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    log("[SKIP] " + relPath + " not found");
    stats.skipped += 1;
    return;
  }
  const src = fs.readFileSync(fullPath, "utf8");
  const eol = detectEol(src);

  if (src.includes(MARKER)) {
    log("[SKIP] " + relPath + " already has " + MARKER);
    stats.skipped += 1;
    return;
  }

  const metaRe = /export const metadata:\s*Metadata\s*=\s*\{[\s\S]*?\r?\n\};/;
  if (!metaRe.test(src)) {
    warn(relPath + ": export const metadata block not matched");
    return;
  }

  const newMeta = [
    "// " + MARKER,
    "export const metadata: Metadata = {",
    '  title: "Insulated Glazing & IGU Manufacturer China | Double & Triple",',
    '  description: "Factory-direct insulated glazing (IGU) from Wuhan, China. Solar-control Low-E, 90%+ argon fill, dual seal, up to 3.3x15m. 3C certified, 24h FOB quote.",',
    "  openGraph: {",
    '    title: "Insulated Glazing & IGU Manufacturer China - Sincere Glass",',
    '    description: "Double & triple insulated glazing units (IGU) with solar-control Low-E, 90%+ argon fill, and dual seal. 3C certified, Wuhan factory direct.",',
    '    url: "https://sincereglass.com/products/insulated-glass",',
    '    images: [{ url: "https://sincereglass.com/images/products/insulated.jpg" }],',
    "  },",
    "};"
  ].join(eol);

  const next = src.replace(metaRe, newMeta);
  writeWithBackup(relPath, next, false);
}

function createInsulatedProductLayoutES() {
  const relPath = "src/app/es/products/insulated-glass/layout.tsx";
  const fullPath = path.join(ROOT, relPath);
  const exists = fs.existsSync(fullPath);

  if (exists) {
    const existing = fs.readFileSync(fullPath, "utf8");
    if (existing.includes(MARKER)) {
      log("[SKIP] " + relPath + " already has " + MARKER);
      stats.skipped += 1;
      return;
    }
  }

  const eol = exists ? detectEol(fs.readFileSync(fullPath, "utf8")) : "\n";
  const esTitle = "Vidrio Insulado y Doble Acristalamiento (DVH) | Fabricante";
  const esDesc = "Fabricante directo de vidrio insulado (DVH/IGU) en Wuhan, China. Control solar Low-E, arg\u00f3n 90%, doble sello, hasta 3.3x15m. Certificaci\u00f3n 3C y cotizaci\u00f3n 24h.";
  const esOgTitle = "Vidrio Insulado (DVH/IGU) | Fabricante en China - Sincere Glass";
  const esOgDesc = "Unidades de doble y triple acristalamiento (DVH) con Low-E de control solar, relleno de arg\u00f3n 90% y doble sello. Plazo 10-18 d\u00edas desde f\u00e1brica en Wuhan.";

  const content = [
    "// " + MARKER,
    'import type { Metadata } from "next";',
    'import { makeAlternates } from "@/lib/i18n";',
    "",
    "export const metadata: Metadata = {",
    "  title: " + JSON.stringify(esTitle) + ",",
    "  description: " + JSON.stringify(esDesc) + ",",
    "  openGraph: {",
    "    title: " + JSON.stringify(esOgTitle) + ",",
    "    description: " + JSON.stringify(esOgDesc) + ",",
    '    url: "https://sincereglass.com/es/products/insulated-glass",',
    '    images: [{ url: "https://sincereglass.com/images/products/insulated.jpg" }],',
    "  },",
    '  alternates: makeAlternates("/products/insulated-glass", "es"),',
    "};",
    "",
    "export default function EsInsulatedGlassLayout({",
    "  children,",
    "}: {",
    "  children: React.ReactNode;",
    "}) {",
    "  return <>{children}</>;",
    "}",
    ""
  ].join(eol);

  writeWithBackup(relPath, content, !exists);
}

function main() {
  log("=== Running " + MARKER + " (Round-2 GSC CTR & Regional Calibration) ===");

  patchInsulatedProductPage();
  patchInsulatedProductLayoutEN();

  patchRegistryFile("src/lib/blog-registry.ts", [
    {
      slug: "insulated-glass-complete-guide",
      title: "Insulated Glazing (IGU) Guide: SHGC, Specs & 25-Yr Life",
      excerpt: "Complete insulated glazing (IGU) spec guide from our Wuhan factory: double vs triple build-ups, low SHGC solar control, argon fill, 3.3x15m limits & 3C QC.",
      addSecondaryKeyword: "insulated glazing"
    },
    {
      slug: "architectural-glass-specification-guide",
      title: "Architectural Glass Specification: Specs, Sizes & RFQ Guide",
      excerpt: "Specify architectural glass without errors: ASTM/EN tolerances, 4-19mm thickness limits up to 3.3x15m, glazing schedule format & Wuhan factory RFQ tips."
    },
    {
      slug: "12mm-tempered-glass-specifications",
      title: "12mm Tempered Glass: Weight, Max Size, Specs & Price",
      excerpt: "12mm tempered glass specs: 30 kg/m2 weight, max jumbo size 3.3x15m, balustrade & storefront load limits, plus 2026 FOB Wuhan pricing & 10-15 day lead time."
    },
    {
      slug: "spandrel-glass-guide",
      title: "Spandrel Glass: Ceramic Frit, Thermal Stress & Facade Specs",
      excerpt: "Prevent facade spandrel glass thermal breakage & color mismatch. Compare ceramic frit vs opacifier film, heat-strengthened vs tempered specs, and shadow boxes."
    }
  ]);

  createInsulatedProductLayoutES();

  patchRegistryFile("src/_i18n/es/lib/blog-registry.ts", [
    {
      slug: "how-is-insulated-glass-made",
      title: "C\u00f3mo se Fabrica el Vidrio Insulado (DVH): Proceso 25 A\u00f1os",
      excerpt: "Proceso real en f\u00e1brica de Wuhan para fabricar vidrio insulado (DVH): 5 componentes, relleno de arg\u00f3n 90%, doble sello PIB+silicona y control de punto de roc\u00edo."
    },
    {
      slug: "insulated-glass-complete-guide",
      title: "Vidrio Insulado y Doble Acristalamiento (DVH): Gu\u00eda T\u00e9cnica",
      excerpt: "Gu\u00eda de f\u00e1brica sobre vidrio insulado (DVH/IGU): control solar (SHGC), arg\u00f3n 90%, doble sello, formatos hasta 3.3x15m y calidad 3C desde Wuhan, China."
    }
  ]);

  log("=== Summary: updated=" + stats.updated + ", created=" + stats.created + ", skipped=" + stats.skipped + ", warnings=" + stats.warnings + " ===");
  if (stats.warnings > 0) {
    process.exitCode = 1;
  } else {
    log(DRY_RUN ? "Dry-run passed with 0 warnings. Run without --dry-run to apply." : "Patch applied cleanly. Next: run `npm run build` to verify.");
  }
}

main();
