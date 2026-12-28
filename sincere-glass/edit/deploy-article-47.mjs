#!/usr/bin/env node
/**
 * Sincere Glass - One-Shot Deploy Script for Article #47
 * Route: /blog/importing-architectural-glass-from-china-to-southeast-asia
 * Marker: SG-ART47-SEA-IMPORT-V1
 *
 * Usage:
 *   node edit\deploy-article-47.mjs --dry-run
 *   node edit\deploy-article-47.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-ART47-SEA-IMPORT-V1";
const SLUG = "importing-architectural-glass-from-china-to-southeast-asia";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function ensureDir(dir) {
  if (DRY_RUN) return;
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function backupOnce(absPath) {
  if (DRY_RUN || !fs.existsSync(absPath)) return;
  const bak = absPath + ".bak";
  if (!fs.existsSync(bak)) fs.copyFileSync(absPath, bak);
}

function writeFileSafe(absPath, content) {
  if (DRY_RUN) {
    log("[WOULD WRITE] " + path.relative(ROOT, absPath));
    return;
  }
  ensureDir(path.dirname(absPath));
  backupOnce(absPath);
  fs.writeFileSync(absPath, content, "utf8");
  log("[WROTE] " + path.relative(ROOT, absPath));
}

function copyTextAsset(srcName, destRel) {
  const srcPath = path.join(EDIT_DIR, srcName);
  if (!fs.existsSync(srcPath)) {
    console.error("[ERROR] Missing source file in edit/: " + srcName);
    process.exit(1);
  }
  const content = fs.readFileSync(srcPath, "utf8");
  writeFileSafe(path.join(ROOT, destRel), content);
}

function copyHeroImage() {
  const candidates = [
    SLUG + "-hero.jpg",
    SLUG + "-hero.jpeg",
    SLUG + "-hero.webp",
    SLUG + "-hero.png",
  ];
  let found = null;
  for (const name of candidates) {
    const p = path.join(EDIT_DIR, name);
    if (fs.existsSync(p)) {
      found = { src: p, name };
      break;
    }
  }
  if (!found) {
    console.warn("[WARN] Hero image not found in edit/. Save it as edit\\" + SLUG + "-hero.jpg before final push.");
    return "/images/blog/" + SLUG + "-hero.jpg";
  }
  const destName = SLUG + "-hero.jpg";
  const destAbs = path.join(ROOT, "public", "images", "blog", destName);
  if (DRY_RUN) {
    log("[WOULD COPY HERO] edit\\" + found.name + " -> public\\images\\blog\\" + destName);
  } else {
    ensureDir(path.dirname(destAbs));
    fs.copyFileSync(found.src, destAbs);
    log("[COPIED HERO] public\\images\\blog\\" + destName);
  }
  return "/images/blog/" + destName;
}

function patchRegistry(heroPath) {
  const regAbs = path.join(ROOT, "src", "lib", "blog-registry.ts");
  if (!fs.existsSync(regAbs)) {
    console.error("[ERROR] Missing src/lib/blog-registry.ts");
    process.exit(1);
  }
  let src = fs.readFileSync(regAbs, "utf8");
  if (src.includes(SLUG)) {
    log("[SKIP] blog-registry.ts already contains " + SLUG);
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  const entry = [
    "  // " + MARKER,
    "  {",
    '    slug: "' + SLUG + '",',
    '    title: "Importing Architectural Glass from China to Southeast Asia (2026 FORM E & Landed Cost Guide)",',
    '    excerpt: "Cut ASEAN glass import tariffs to 0% with China-ASEAN FORM E. 2026 FOB/CIF landed cost calculator for Singapore, Manila, Bangkok, Ho Chi Minh City & Jakarta, plus tropical Low-E and anti-mold crating specs from Wuhan, China.",',
    '    targetKeyword: "import architectural glass from china to southeast asia",',
    '    secondaryKeywords: ["import glass from china to singapore", "import glass from china to philippines", "asean form e glass tariff china", "southeast asia glass shipping"],',
    "    searchKeywords: [",
    '      "import architectural glass from china to southeast asia", "import glass to singapore", "import glass to philippines",',
    '      "import glass to thailand", "import glass to vietnam", "import glass to indonesia",',
    '      "ASEAN FORM E", "ACFTA 0% tariff", "HS 7007", "HS 7008", "tropical Low-E IGU", "anti-mold glass crating",',
    '      "\u4e2d\u56fd\u51fa\u53e3\u4e1c\u5357\u4e9a\u73bb\u7483", "\u4e1c\u76dfFORM E \u73bb\u7483\u5173\u7a0e", "\u65b0\u52a0\u5761 \u83f2\u5f8b\u5bbe \u5efa\u7b51\u73bb\u7483\u91c7\u8d2d"',
    "    ],",
    '    publishDate: "2026-12-28",',
    '    updatedDate: "2026-12-28",',
    '    category: "Buyer Guide" as const,',
    '    tags: ["southeast asia", "ASEAN FORM E", "import glass", "landed cost", "tropical Low-E", "export crating"],',
    '    heroImage: "' + heroPath + '",',
    '    heroImageAlt: "Export-grade architectural glass panels in fumigation-free plywood crates with desiccant packs being loaded into a 20ft container for Southeast Asia shipment from Wuhan, China",',
    "    author: DEFAULT_AUTHOR,",
    '    reviewedBy: { name: "Albar", title: "Technical Lead" },',
    '    articleType: "buyer-guide" as const,',
    '    cluster: "buyer-guide" as const,',
    '    relatedProductSlugs: ["low-e-glass", "laminated-glass", "jumbo-glass"],',
    "    readingTime: 14,",
    "    featured: true,",
    "  },",
  ].join(eol);

  // Anchor right before the closing `];` of blogArticles array
  const closeArrRe = /(\r?\n\];\r?\n\r?\nexport function getAllArticles)/;
  if (!closeArrRe.test(src)) {
    const fallbackRe = /(\r?\n\];\r?\n)/;
    if (!fallbackRe.test(src)) {
      console.error("[ERROR] Could not locate blogArticles closing ]; anchor in blog-registry.ts");
      process.exit(1);
    }
    src = src.replace(fallbackRe, eol + entry + "$1");
  } else {
    src = src.replace(closeArrRe, eol + entry + "$1");
  }

  writeFileSafe(regAbs, src);
}

const RECIP_PATCHES = [
  {
    slug: "how-to-import-glass-from-china",
    html: 'Shipping to ASEAN ports (Singapore, Manila, Bangkok, Ho Chi Minh City, or Jakarta)? Use our dedicated <Link href="/blog/' + SLUG + '" className="font-semibold text-[#DAA745] underline underline-offset-2">Southeast Asia glass import &amp; ASEAN FORM E 0% tariff guide</Link> for port-by-port landed costs and tropical anti-mold crating specs.',
  },
  {
    slug: "importing-architectural-glass-from-china-to-middle-east",
    html: 'Managing projects across both the Gulf and ASEAN? Compare our GCC SABER playbook with our <Link href="/blog/' + SLUG + '" className="font-semibold text-[#DAA745] underline underline-offset-2">China-to-Southeast Asia architectural glass import &amp; FORM E guide</Link>.',
  },
  {
    slug: "glass-shipping-container-loading-guide",
    html: 'Booking 20&apos;GP or 40&apos;OT glass containers into humid tropical ports? Review our <Link href="/blog/' + SLUG + '" className="font-semibold text-[#DAA745] underline underline-offset-2">Southeast Asia glass shipping, anti-mold crating &amp; FORM E customs guide</Link>.',
  },
  {
    slug: "laminated-glass-cost",
    html: 'Calculating delivered laminated glass budgets for Singapore, the Philippines, Thailand, Vietnam, or Indonesia? Model 0% ACFTA duty savings in our <Link href="/blog/' + SLUG + '" className="font-semibold text-[#DAA745] underline underline-offset-2">Southeast Asia landed cost &amp; FORM E glass import calculator</Link>.',
  },
  {
    slug: "tempered-low-e-glass",
    html: 'Exporting forced-convection tempered Low-E IGUs to 80-90% RH tropical markets? See our <Link href="/blog/' + SLUG + '" className="font-semibold text-[#DAA745] underline underline-offset-2">Southeast Asia tropical Low-E specification &amp; FORM E import guide</Link>.',
  },
];

function patchReciprocalLinks() {
  for (const item of RECIP_PATCHES) {
    const abs = path.join(ROOT, "src", "app", "blog", item.slug, "page.tsx");
    if (!fs.existsSync(abs)) {
      console.warn("[WARN] Missing reciprocal target: " + item.slug);
      continue;
    }
    let src = fs.readFileSync(abs, "utf8");
    if (src.includes(SLUG)) {
      log("[SKIP] Reciprocal link already present in " + item.slug);
      continue;
    }
    const eol = src.includes("\r\n") ? "\r\n" : "\n";
    const faqRe = /^([ \t]*)(<FAQ\b[^\r\n]*\/>)/m;
    const m = src.match(faqRe);
    if (!m) {
      console.warn("[WARN] <FAQ anchor not found in " + item.slug);
      continue;
    }
    const indent = m[1];
    const block = [
      indent + "{/* " + MARKER + " */}",
      indent + '<div className="not-prose my-6 rounded-xl border border-[#3A4250]/60 bg-[#181B22] p-4 text-sm text-[#C4CBD6]">',
      indent + '  <strong className="text-[#F2F0ED]">ASEAN Import Guide: </strong>',
      indent + "  " + item.html,
      indent + "</div>",
      "",
    ].join(eol);
    src = src.replace(faqRe, block + "$1$2");
    writeFileSafe(abs, src);
  }
}

log("=== Running " + MARKER + " ===");
const heroPath = copyHeroImage();
copyTextAsset("SeaLandedCostCalculator.tsx.txt", "src/components/blog/article-47/SeaLandedCostCalculator.tsx");
copyTextAsset("AseanFormEFlowSVG.tsx.txt", "src/components/blog/article-47/AseanFormEFlowSVG.tsx");
copyTextAsset("TropicalGlassSpecMatrix.tsx.txt", "src/components/blog/article-47/TropicalGlassSpecMatrix.tsx");
copyTextAsset(
  "page-article-47-" + SLUG + ".tsx.txt",
  "src/app/blog/" + SLUG + "/page.tsx"
);
patchRegistry(heroPath);
patchReciprocalLinks();
log("=== Done! Run `npm run build` to verify TypeScript & static build. ===");
