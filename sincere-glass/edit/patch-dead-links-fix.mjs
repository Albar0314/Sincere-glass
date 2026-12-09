#!/usr/bin/env node
/**
 * Sincere Glass - Fix Sitewide Broken Author Avatar & 3 Verified 404 External Links (EN + ES)
 * Marker: SG-DEAD-LINKS-FIX-V1
 *
 * Usage:
 *   node edit\patch-dead-links-fix.mjs --dry-run
 *   node edit\patch-dead-links-fix.mjs
 *   node edit\audit-dead-links.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-DEAD-LINKS-FIX-V1";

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

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === "node_modules" || ent.name === ".next" || ent.name === ".git") continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

// ---------------------------------------------------------------------------
// 1. Remove missing /images/author-images.jpg references in EN & ES blog-registry.ts
// ---------------------------------------------------------------------------
function patchAuthorImageRefs() {
  const targets = [
    "src/lib/blog-registry.ts",
    "src/_i18n/es/lib/blog-registry.ts",
  ];
  const lineRe = /^[ \t]*image:\s*['"]\/images\/author-images\.jpg['"],?[ \t]*\r?\n/gm;

  for (const rel of targets) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) continue;
    const src = fs.readFileSync(abs, "utf8");
    if (!lineRe.test(src)) {
      log("[SKIP] No broken author-images.jpg in " + rel);
      continue;
    }
    lineRe.lastIndex = 0;
    const next = src.replace(lineRe, "");
    writeWithBackup(abs, next);
  }
}

// ---------------------------------------------------------------------------
// 2. Add branded initials fallback to AuthorBioBox.tsx (EN + ES) when author.image is absent
// ---------------------------------------------------------------------------
function patchAuthorBioBoxes() {
  const targets = [
    "src/components/blog/AuthorBioBox.tsx",
    "src/_i18n/es/components/blog/AuthorBioBox.tsx",
  ];

  const imgBlockRe = /\{author\.image\s*&&\s*\(\s*<img[\s\S]*?\/>\s*\)\}/;

  for (const rel of targets) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) continue;
    const src = fs.readFileSync(abs, "utf8");
    if (src.includes(MARKER)) {
      log("[SKIP] Already patched: " + rel);
      continue;
    }
    if (!imgBlockRe.test(src)) {
      log("[WARN] Expected {author.image && (<img ... />)} block not found in " + rel);
      continue;
    }
    const eol = src.includes("\r\n") ? "\r\n" : "\n";
    const replacement = [
      `{/* ${MARKER}: graceful initials avatar fallback when author photo is pending */}`,
      `        {author.image ? (`,
      `          <img`,
      `            src={author.image}`,
      `            alt={\`\${author.name} profile photo\`}`,
      `            width={88}`,
      `            height={88}`,
      `            loading="lazy"`,
      `            className="rounded-full w-20 h-20 object-cover flex-shrink-0 border-2 border-[#DAA745]/40"`,
      `            itemProp="image"`,
      `          />`,
      `        ) : (`,
      `          <div`,
      `            aria-hidden="true"`,
      `            className="rounded-full w-20 h-20 flex-shrink-0 border-2 border-[#DAA745]/40 bg-[#DAA745]/10 text-[#DAA745] font-bold text-xl flex items-center justify-center tracking-wider"`,
      `          >`,
      `            {author.name`,
      `              .split(/\\s+/)`,
      `              .filter(Boolean)`,
      `              .slice(0, 2)`,
      `              .map((w) => w[0]?.toUpperCase() || "")`,
      `              .join("")}`,
      `          </div>`,
      `        )}`,
    ].join(eol);

    const next = src.replace(imgBlockRe, replacement);
    writeWithBackup(abs, next);
  }
}

// ---------------------------------------------------------------------------
// 3. Replace the 3 verified 404 external URLs across all src/ files (EN + ES)
// ---------------------------------------------------------------------------
const URL_REPLACEMENTS = [
  [
    "https://codes.iccsafe.org/content/IBC2021P7",
    "https://codes.iccsafe.org/content/IBC2021P1/chapter-24-glass-and-glazing",
  ],
  [
    "https://www.cpsc.gov/Regulations-Laws--Standards/Statutes/Safety-Standard-for-Architectural-Glazing-Materials",
    "https://www.ecfr.gov/current/title-16/chapter-II/subchapter-B/part-1201",
  ],
  [
    "https://www.ippc.int/en/core-activities/standards-setting/ispm-15/",
    "https://www.ippc.int/static/media/files/publication/en/2019/02/ISPM_15_2018_En_WoodPackaging_Post-CPM13_Rev_Annex1and2_Fixed_2019-02-01.pdf",
  ],
];

function patchExternal404s() {
  const files = walk(path.join(ROOT, "src")).filter(
    (f) => /\.(tsx|ts|jsx|js)$/.test(f) && !f.endsWith(".bak")
  );

  for (const abs of files) {
    let src = fs.readFileSync(abs, "utf8");
    let changed = false;
    for (const [oldUrl, newUrl] of URL_REPLACEMENTS) {
      if (src.includes(oldUrl)) {
        src = src.split(oldUrl).join(newUrl);
        changed = true;
      }
    }
    if (changed) {
      writeWithBackup(abs, src);
    }
  }
}

log("=== Running " + MARKER + " ===");
patchAuthorImageRefs();
patchAuthorBioBoxes();
patchExternal404s();
log("=== Done ===");