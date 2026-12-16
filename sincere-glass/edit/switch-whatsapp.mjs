#!/usr/bin/env node
/**
 * Sincere Glass - Switch WhatsApp Number Sitewide (with --dry-run & --revert)
 * Old: 8613487671210 / +86 134 8767 1210
 * New: 8615927343932 / +86 159 2734 3932
 *
 * Usage:
 *   node edit\switch-whatsapp.mjs --dry-run
 *   node edit\switch-whatsapp.mjs
 *   node edit\switch-whatsapp.mjs --revert --dry-run
 *   node edit\switch-whatsapp.mjs --revert
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const REVERT = process.argv.includes("--revert");

const OLD_RAW = "8613487671210";
const NEW_RAW = "8615927343932";
const OLD_FMT = "+86 134 8767 1210";
const NEW_FMT = "+86 159 2734 3932";

const FROM_RAW = REVERT ? NEW_RAW : OLD_RAW;
const TO_RAW = REVERT ? OLD_RAW : NEW_RAW;
const FROM_FMT = REVERT ? NEW_FMT : OLD_FMT;
const TO_FMT = REVERT ? OLD_FMT : NEW_FMT;

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === "node_modules" || ent.name === ".next" || ent.name === ".git") continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|js|mjs|json)$/.test(ent.name) && !ent.name.endsWith(".bak")) {
      out.push(full);
    }
  }
  return out;
}

const files = walk(path.join(ROOT, "src"));
let changedFiles = 0;
let totalReplacements = 0;

console.log(
  `=== WhatsApp Switch (${REVERT ? "REVERT" : "APPLY"} | ${DRY_RUN ? "DRY-RUN" : "LIVE"}) ===`
);
console.log(`Target: ${FROM_RAW} -> ${TO_RAW} | ${FROM_FMT} -> ${TO_FMT}\n`);

for (const abs of files) {
  const raw = fs.readFileSync(abs, "utf8");
  if (!raw.includes(FROM_RAW) && !raw.includes(FROM_FMT)) continue;

  const rawHits = raw.split(FROM_RAW).length - 1;
  const fmtHits = raw.split(FROM_FMT).length - 1;
  const next = raw.split(FROM_RAW).join(TO_RAW).split(FROM_FMT).join(TO_FMT);

  const rel = path.relative(ROOT, abs).split(path.sep).join("/");
  console.log(`[${DRY_RUN ? "DRY" : "OK"}] ${rel} (raw:${rawHits}, fmt:${fmtHits})`);

  if (!DRY_RUN) {
    const bak = abs + ".bak";
    if (!fs.existsSync(bak)) {
      fs.writeFileSync(bak, raw, "utf8");
    }
    fs.writeFileSync(abs, next, "utf8");
  }

  changedFiles++;
  totalReplacements += rawHits + fmtHits;
}

console.log(`\nSummary: files=${changedFiles}, replacements=${totalReplacements}`);