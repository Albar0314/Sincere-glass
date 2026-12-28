#!/usr/bin/env node
/**
 * Sincere Glass - Dec 2026 GSC Technical SEO & Cannibalization Recovery Patch
 * Marker: SG-GSC-TECH-CANNIB-202612-V1
 *
 * Fixes 5 verified source targets:
 *   1. src/components/VideoSchema.tsx
 *      - Normalize YYYY-MM-DD uploadDate to ISO 8601 with +08:00 timezone
 *      - Emit [maxresdefault, hqdefault] thumbnailUrl array for reliable YouTube Shorts/HD indexing
 *   2. next.config.js
 *      - Add X-Robots-Tag: noindex, follow header for /downloads/test-reports/:path* (stops 13 bare PDFs stealing SERP spots)
 *   3. src/lib/blog-registry.ts
 *      - #35 low-iron-glass-suppliers: reposition from product term to Factory Audit / Fe2O3 Checklist (fixes 28d 0-impr cannibalization with /products/low-iron-glass)
 *      - #20 architectural-glass-specification-guide: restore "Specifications for Architects" hook (recovers 325-impr / pos 11.5 zero-click slide)
 *      - #16 architectural-glass-china-buyer-guide: refresh excerpt & updatedDate (2026-12-28) to serve as regional hub
 *   4. src/app/blog/low-iron-glass-suppliers/page.tsx
 *      - Add top routing callout pointing direct buyers to /products/low-iron-glass
 *   5. src/app/blog/architectural-glass-china-buyer-guide/page.tsx
 *      - Add Link import + 2026 Regional & Core Sourcing Hub box routing equity to #46 Middle East, #47 Southeast Asia, #13 Import, #15 Vetting, #14 Container Loading
 *
 * Usage:
 *   node edit\patch-seo-cannib-tech-202612.mjs --dry-run
 *   node edit\patch-seo-cannib-tech-202612.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-GSC-TECH-CANNIB-202612-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(absPath, content) {
  if (DRY_RUN) {
    log("[WOULD UPDATE] " + path.relative(ROOT, absPath));
    return;
  }
  const bak = absPath + ".bak";
  if (!fs.existsSync(bak)) {
    fs.copyFileSync(absPath, bak);
  }
  fs.writeFileSync(absPath, content, "utf8");
  log("[UPDATED] " + path.relative(ROOT, absPath));
}

// ---------------------------------------------------------------------------
// 1. Patch src/components/VideoSchema.tsx
// ---------------------------------------------------------------------------
function patchVideoSchema() {
  const abs = path.join(ROOT, "src/components/VideoSchema.tsx");
  if (!fs.existsSync(abs)) {
    console.error("[ERROR] Missing src/components/VideoSchema.tsx");
    process.exit(1);
  }
  let src = fs.readFileSync(abs, "utf8");
  if (src.includes(MARKER)) {
    log("[SKIP] VideoSchema.tsx already patched");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  const thumbRe =
    /const resolvedThumb =\s*thumbnailUrl \|\|\s*\(videoId \? `https:\/\/i\.ytimg\.com\/vi\/\$\{videoId\}\/maxresdefault\.jpg` : undefined\);/;
  if (!thumbRe.test(src)) {
    console.error("[ERROR] Could not locate resolvedThumb anchor in VideoSchema.tsx");
    process.exit(1);
  }

  const thumbReplacement = [
    "// " + MARKER + ": array thumbnail fallback + ISO 8601 timezone for Google VideoObject validation",
    "  const resolvedThumb = thumbnailUrl",
    "    ? thumbnailUrl",
    "    : videoId",
    "    ? [",
    "        `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,",
    "        `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,",
    "      ]",
    "    : undefined;",
    "",
    "  const resolvedUploadDate = /^\\d{4}-\\d{2}-\\d{2}$/.test(uploadDate)",
    "    ? `${uploadDate}T08:00:00+08:00`",
    "    : uploadDate;",
  ].join(eol);

  src = src.replace(thumbRe, thumbReplacement);

  const uploadLineRe = /^([ \t]*)uploadDate,$/m;
  if (!uploadLineRe.test(src)) {
    console.error("[ERROR] Could not locate uploadDate property in VideoSchema.tsx");
    process.exit(1);
  }
  src = src.replace(uploadLineRe, "$1uploadDate: resolvedUploadDate,");

  writeWithBackup(abs, src);
}

// ---------------------------------------------------------------------------
// 2. Patch next.config.js (X-Robots-Tag: noindex, follow for bare test-report PDFs)
// ---------------------------------------------------------------------------
function patchNextConfig() {
  const abs = path.join(ROOT, "next.config.js");
  if (!fs.existsSync(abs)) {
    console.error("[ERROR] Missing next.config.js");
    process.exit(1);
  }
  let src = fs.readFileSync(abs, "utf8");
  if (src.includes(MARKER) || src.includes("X-Robots-Tag")) {
    log("[SKIP] next.config.js already has X-Robots-Tag / marker");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  const anchorRe = /(\r?\n\};\r?\n\r?\nmodule\.exports = nextConfig;)/;
  if (!anchorRe.test(src)) {
    console.error("[ERROR] Could not locate nextConfig closing anchor in next.config.js");
    process.exit(1);
  }

  const headersBlock = [
    "",
    "  // " + MARKER + ": keep bare test-report PDFs downloadable while preventing SERP index cannibalization",
    "  async headers() {",
    "    return [",
    "      {",
    '        source: "/downloads/test-reports/:path*",',
    "        headers: [",
    '          { key: "X-Robots-Tag", value: "noindex, follow" },',
    "        ],",
    "      },",
    "    ];",
    "  },",
  ].join(eol);

  src = src.replace(anchorRe, headersBlock + "$1");
  writeWithBackup(abs, src);
}

// ---------------------------------------------------------------------------
// 3. Patch src/lib/blog-registry.ts (#35, #20, #16)
// ---------------------------------------------------------------------------
function updateDateInEntry(src, slug, newDate) {
  const slugIdx = src.indexOf(slug);
  if (slugIdx < 0) return src;
  const nextEntryIdx = src.indexOf("slug:", slugIdx + slug.length);
  const endIdx = nextEntryIdx > 0 ? nextEntryIdx : src.length;
  const segment = src.slice(slugIdx, endIdx);
  const updatedSeg = segment.replace(
    /(updatedDate:\s*['"])\d{4}-\d{2}-\d{2}(['"])/,
    "$1" + newDate + "$2"
  );
  return src.slice(0, slugIdx) + updatedSeg + src.slice(endIdx);
}

function patchBlogRegistry() {
  const abs = path.join(ROOT, "src/lib/blog-registry.ts");
  if (!fs.existsSync(abs)) {
    console.error("[ERROR] Missing src/lib/blog-registry.ts");
    process.exit(1);
  }
  let src = fs.readFileSync(abs, "utf8");
  if (src.includes(MARKER)) {
    log("[SKIP] blog-registry.ts already patched");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  // 3A. #35 low-iron-glass-suppliers: decouple from /products/low-iron-glass
  const old35Block = [
    '    title: "Low Iron Glass Suppliers: 2026 Buyer\'s Checklist & Factory Audit Guide",',
    '    excerpt: "How to vet low iron glass suppliers and China fabricators: verify Fe2O3 <= 0.010% mill certificates, separate real factories from brokers, and lock batch color consistency.",',
    '    targetKeyword: "low iron glass suppliers",',
    "    secondaryKeywords: [",
    '      "low iron glass manufacturers",',
    '      "ultra clear glass supplier china",',
    '      "how to vet low iron glass factory",',
    '      "low iron float vs fabricator",',
    "    ],",
  ].join(eol);

  const new35Block = [
    "    // " + MARKER + ": reposition #35 to Factory Audit intent to avoid /products/low-iron-glass cannibalization",
    '    title: "How to Vet a Low Iron Glass Factory: Fe2O3 Audit & Checklist",',
    '    excerpt: "Audit checklist for sourcing ultra-clear low iron glass from China: verify Fe2O3 <= 0.010% mill certificates, spot trading brokers, and lock single-lot color.",',
    '    targetKeyword: "how to vet low iron glass factory",',
    "    secondaryKeywords: [",
    '      "low iron glass factory audit",',
    '      "low iron float vs fabricator",',
    '      "verify Fe2O3 mill certificate",',
    '      "ultra clear glass sourcing checklist",',
    "    ],",
  ].join(eol);

  if (!src.includes(old35Block)) {
    console.error("[ERROR] Could not match exact #35 block in blog-registry.ts");
    process.exit(1);
  }
  src = src.replace(old35Block, new35Block);
  src = updateDateInEntry(src, "low-iron-glass-suppliers", "2026-12-28");

  // 3B. #20 architectural-glass-specification-guide: restore "Specifications for Architects" hook
  const old20Block = [
    '    title: "Architectural Glass Specification: Specs, Sizes & RFQ Guide",',
    '    excerpt: "Specify architectural glass without errors: ASTM/EN tolerances, 4-19mm thickness limits up to 3.3x15m, glazing schedule format & Wuhan factory RFQ tips.",',
  ].join(eol);

  const new20Block = [
    '    title: "Architectural Glass Specifications for Architects (2026)",',
    '    excerpt: "Glazing specifications for architects & facade engineers: ASTM/EN tolerances, 4-19mm limits up to 3.3x15m, makeup codes & Wuhan factory RFQ templates.",',
  ].join(eol);

  if (!src.includes(old20Block)) {
    console.error("[ERROR] Could not match exact #20 block in blog-registry.ts");
    process.exit(1);
  }
  src = src.replace(old20Block, new20Block);
  src = updateDateInEntry(src, "architectural-glass-specification-guide", "2026-12-28");

  // 3C. #16 architectural-glass-china-buyer-guide: refresh excerpt to reflect regional hub role
  const old16Excerpt =
    '    excerpt: "A hub guide for buyers sourcing architectural glass from Chinese factories. Covers the 6-phase sourcing lifecycle, 4 buyer archetypes, honest landed-cost math, and the 5 risks first-time buyers underestimate. Links to the three deep-dive chapters on vetting, importing, and shipping.",';
  const new16Excerpt =
    '    excerpt: "2026 China architectural glass sourcing hub: 6-phase lifecycle, landed-cost math, and links to vetting, shipping, Middle East SABER & ASEAN FORM E guides.",';

  if (!src.includes(old16Excerpt)) {
    console.error("[ERROR] Could not match exact #16 excerpt in blog-registry.ts");
    process.exit(1);
  }
  src = src.replace(old16Excerpt, new16Excerpt);
  src = updateDateInEntry(src, "architectural-glass-china-buyer-guide", "2026-12-28");

  writeWithBackup(abs, src);
}

// ---------------------------------------------------------------------------
// 4. Patch src/app/blog/low-iron-glass-suppliers/page.tsx
// ---------------------------------------------------------------------------
function patchArt35Page() {
  const abs = path.join(ROOT, "src/app/blog/low-iron-glass-suppliers/page.tsx");
  if (!fs.existsSync(abs)) {
    console.error("[ERROR] Missing low-iron-glass-suppliers/page.tsx");
    process.exit(1);
  }
  let src = fs.readFileSync(abs, "utf8");
  if (src.includes(MARKER)) {
    log("[SKIP] low-iron-glass-suppliers/page.tsx already patched");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const anchor = "{/* Short Verdict Box (SOP v3.0 C9: <150 words, If X and Y then Z) */}";
  if (!src.includes(anchor)) {
    console.error("[ERROR] Missing Short Verdict Box anchor in low-iron-glass-suppliers/page.tsx");
    process.exit(1);
  }

  const routingBox = [
    "{/* " + MARKER + ": clear intent split -> product buyers route to /products/low-iron-glass */}",
    '        <div className="not-prose my-5 rounded-xl border border-[#DAA745]/40 bg-[#181B22] p-4 text-sm text-[#C4CBD6]">',
    '          <strong className="text-[#DAA745]">Looking for direct factory specifications, MOQ &amp; FOB pricing? </strong>',
    "          Visit our ",
    '          <Link href="/products/low-iron-glass" className="font-semibold text-[#F2F0ED] underline underline-offset-2 hover:text-[#DAA745]">',
    "            Low Iron Glass Manufacturer (Wuhan, China) product page",
    "          </Link>",
    "          . Use this guide below as your independent technical audit checklist to verify Fe2O3 mill certificates and separate real deep-processing plants from trading brokers.",
    "        </div>",
    "",
    "        ",
  ].join(eol);

  src = src.replace(anchor, routingBox + anchor);
  writeWithBackup(abs, src);
}

// ---------------------------------------------------------------------------
// 5. Patch src/app/blog/architectural-glass-china-buyer-guide/page.tsx
// ---------------------------------------------------------------------------
function patchArt16Page() {
  const abs = path.join(ROOT, "src/app/blog/architectural-glass-china-buyer-guide/page.tsx");
  if (!fs.existsSync(abs)) {
    console.error("[ERROR] Missing architectural-glass-china-buyer-guide/page.tsx");
    process.exit(1);
  }
  let src = fs.readFileSync(abs, "utf8");
  if (src.includes(MARKER)) {
    log("[SKIP] architectural-glass-china-buyer-guide/page.tsx already patched");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  if (!/import\s+Link\s+from\s+['"]next\/link['"]/.test(src)) {
    src = src.replace(
      'import type { Metadata } from "next";',
      'import type { Metadata } from "next";' + eol + 'import Link from "next/link";'
    );
  }

  const anchor = '        <p className="lead">';
  if (!src.includes(anchor)) {
    console.error("[ERROR] Missing <p className=\"lead\"> anchor in architectural-glass-china-buyer-guide/page.tsx");
    process.exit(1);
  }

  const hubBox = [
    "        {/* " + MARKER + ": 2026 Regional & Core Sourcing Hub routing */}",
    '        <div className="not-prose my-6 rounded-xl border border-[#3A4250]/60 bg-[#181B22] p-5 text-sm text-[#C4CBD6]">',
    '          <div className="text-xs font-bold uppercase tracking-wider text-[#DAA745] mb-2">',
    "            2026 China Glass Sourcing Hub - Jump to Your Exact Playbook",
    "          </div>",
    '          <ul className="space-y-1.5 m-0 pl-4 list-disc">',
    "            <li>",
    '              <strong className="text-[#F2F0ED]">Middle East (UAE, Saudi, Qatar, Oman):</strong>{" "}',
    '              <Link href="/blog/importing-architectural-glass-from-china-to-middle-east" className="text-[#DAA745] underline underline-offset-2">',
    "                GCC Import, SABER/SASO &amp; 4-Port Landed Cost Guide",
    "              </Link>",
    "            </li>",
    "            <li>",
    '              <strong className="text-[#F2F0ED]">Southeast Asia (Singapore, Philippines, Thailand, Vietnam, Indonesia):</strong>{" "}',
    '              <Link href="/blog/importing-architectural-glass-from-china-to-southeast-asia" className="text-[#DAA745] underline underline-offset-2">',
    "                ASEAN FORM E 0% Tariff &amp; Tropical Anti-Mold Guide",
    "              </Link>",
    "            </li>",
    "            <li>",
    '              <strong className="text-[#F2F0ED]">Core Global Chapters:</strong>{" "}',
    '              <Link href="/blog/how-to-import-glass-from-china" className="text-[#DAA745] underline underline-offset-2">Import Process &amp; Incoterms</Link>',
    " | ",
    '              <Link href="/blog/architectural-glass-supplier-china-vetting" className="text-[#DAA745] underline underline-offset-2">Factory Vetting Scorecard</Link>',
    " | ",
    '              <Link href="/blog/glass-shipping-container-loading-guide" className="text-[#DAA745] underline underline-offset-2">Container Loading &amp; Crating</Link>',
    "            </li>",
    "          </ul>",
    "        </div>",
    "",
  ].join(eol);

  src = src.replace(anchor, hubBox + anchor);
  writeWithBackup(abs, src);
}

log("=== Running " + MARKER + " ===");
patchVideoSchema();
patchNextConfig();
patchBlogRegistry();
patchArt35Page();
patchArt16Page();
log("=== Done! Run `npm run build` to verify TypeScript & Next.js headers. ===");
