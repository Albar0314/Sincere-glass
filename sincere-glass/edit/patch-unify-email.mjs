#!/usr/bin/env node
/**
 * Sincere Glass - Unify all contact, schema, ES mirror & API fallback emails
 * Target email: inquiry@sincereglass.com
 * Marker: SG-EMAIL-UNIFY-V1
 *
 * Usage:
 *   node edit\patch-unify-email.mjs --dry-run
 *   node edit\patch-unify-email.mjs
 *   node edit\patch-unify-email.mjs --keep-qq   (optional: keep Honghu QQ email)
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const KEEP_QQ = process.argv.includes("--keep-qq");
const NEW_EMAIL = "inquiry@sincereglass.com";

const API_FILES = [
  "src/app/api/contact/route.ts",
  "src/app/api/lead-magnet/route.ts",
  "src/app/api/quote/route.ts",
];

const SITE_FILES = [
  "src/app/products/enameled-glass/page.tsx",
  "src/app/products/insulated-glass/page.tsx",
  "src/app/products/laminated-glass/page.tsx",
  "src/app/products/low-e-glass/page.tsx",
  "src/app/es/products/enameled-glass/page.tsx",
  "src/app/es/products/insulated-glass/page.tsx",
  "src/app/es/products/laminated-glass/page.tsx",
  "src/app/es/products/low-e-glass/page.tsx",
  "src/components/contact/ContactClient.tsx",
  "src/components/equipment/EquipmentClient.tsx",
  "src/components/Footer.tsx",
  "src/components/home/QuoteForm.tsx",
  "src/components/products/tempered/TemperedCTA.tsx",
  "src/lib/schema.ts",
  "src/_i18n/es/components/contact/ContactClient.tsx",
  "src/_i18n/es/components/equipment/EquipmentClient.tsx",
  "src/_i18n/es/components/home/QuoteForm.tsx",
  "src/_i18n/es/components/products/tempered/TemperedCTA.tsx",
];

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function backupOnce(absPath, raw) {
  if (DRY_RUN) return;
  const bak = absPath + ".bak";
  if (!fs.existsSync(bak)) {
    fs.writeFileSync(bak, raw, "utf8");
  }
}

let patchedFiles = 0;
let skippedFiles = 0;
let totalReplacements = 0;

function processFile(relPath, pairs) {
  const abs = path.join(ROOT, relPath);
  if (!fs.existsSync(abs)) {
    console.error("[missing] " + relPath);
    process.exit(1);
  }
  const raw = fs.readFileSync(abs, "utf8");
  let next = raw;
  let fileHits = 0;

  for (const [fromStr, toStr] of pairs) {
    if (next.includes(fromStr)) {
      const count = next.split(fromStr).length - 1;
      next = next.split(fromStr).join(toStr);
      fileHits += count;
    }
  }

  if (fileHits === 0) {
    log("[skip]  " + relPath + " (already clean)");
    skippedFiles++;
    return;
  }

  backupOnce(abs, raw);
  if (!DRY_RUN) {
    fs.writeFileSync(abs, next, "utf8");
  }
  log("[patch] " + relPath + " (" + fileHits + " replacement" + (fileHits > 1 ? "s" : "") + ")");
  patchedFiles++;
  totalReplacements += fileHits;
}

log("=== Unifying site emails -> " + NEW_EMAIL + (KEEP_QQ ? " (keeping QQ email)" : " (all emails)") + " ===");

for (const f of API_FILES) {
  processFile(f, [["sales@sincereglass.com", NEW_EMAIL]]);
}

const sitePairs = [["xcglass@sina.cn", NEW_EMAIL]];
if (!KEEP_QQ) {
  sitePairs.push(["1348767121@qq.com", NEW_EMAIL]);
}

for (const f of SITE_FILES) {
  processFile(f, sitePairs);
}

log("=== Summary: patched=" + patchedFiles + " files, skipped=" + skippedFiles + ", replacements=" + totalReplacements + " ===");

const envLocal = path.join(ROOT, ".env.local");
if (fs.existsSync(envLocal)) {
  const envTxt = fs.readFileSync(envLocal, "utf8");
  if (/NOTIFICATION_EMAIL=/.test(envTxt) && !envTxt.includes("NOTIFICATION_EMAIL=" + NEW_EMAIL)) {
    console.log("[note]  Remember to also update NOTIFICATION_EMAIL in .env.local if you test forms locally.");
  }
}
