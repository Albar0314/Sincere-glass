#!/usr/bin/env node
// edit/patch-es-latam-glossary.mjs
// Marker: SG-ES-LATAM-DVH-GLOSSARY-V1
// Updates ES glossary, dict.ts navigation label, and invalidates stale
// "vidrio aislante" / "UVA" entries in translation/cache/es.json so the
// next `node scripts/translate-all.mjs es` run re-translates them using
// LatAm-standard "vidrio insulado" / "DVH" terminology.
//
// Usage:
//   node edit\patch-es-latam-glossary.mjs --dry-run
//   node edit\patch-es-latam-glossary.mjs

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-ES-LATAM-DVH-GLOSSARY-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function detectEol(text) {
  return text.includes("\r\n") ? "\r\n" : "\n";
}

function backupAndWrite(relPath, content) {
  const fullPath = path.join(ROOT, relPath);
  if (DRY_RUN) {
    log("Would update: " + relPath);
    return;
  }
  const bakPath = fullPath + ".dvh.bak";
  if (!fs.existsSync(bakPath) && fs.existsSync(fullPath)) {
    fs.copyFileSync(fullPath, bakPath);
    log("Backup saved: " + relPath + ".dvh.bak");
  }
  fs.writeFileSync(fullPath, content, "utf8");
  log("Updated: " + relPath);
}

function patchGlossary() {
  const relPath = "translation/glossary/es.json";
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    console.error("[WARN] Missing file: " + relPath);
    process.exitCode = 1;
    return;
  }

  const raw = fs.readFileSync(fullPath, "utf8");
  const data = JSON.parse(raw);

  if (!data._meta) data._meta = {};
  data._meta.lastUpdated = "2026-12-10";

  if (!data.productTypes) data.productTypes = {};
  const prodUpdates = {
    "insulated glass": "vidrio insulado",
    "insulated glazing": "vidrio insulado (doble acristalamiento DVH)",
    "insulated glass unit": "unidad de vidrio insulado (DVH)",
    "IGU": "DVH (Vidrio Insulado)",
    "double-glazed": "doble acristalamiento (DVH)"
  };

  for (const [k, v] of Object.entries(prodUpdates)) {
    const prev = data.productTypes[k];
    data.productTypes[k] = v;
    log('  glossary.productTypes["' + k + '"]: ' + JSON.stringify(prev) + " -> " + JSON.stringify(v));
  }

  if (!data.performance) data.performance = {};
  const prevSolar = data.performance["solar control"];
  data.performance["solar control"] = "control solar";
  log('  glossary.performance["solar control"]: ' + JSON.stringify(prevSolar) + ' -> "control solar"');

  backupAndWrite(relPath, JSON.stringify(data, null, 2) + "\n");
}

function patchDict() {
  const relPath = "src/lib/dict.ts";
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    console.error("[WARN] Missing file: " + relPath);
    process.exitCode = 1;
    return;
  }

  let src = fs.readFileSync(fullPath, "utf8");
  let changed = false;

  const newName = "Vidrio insulado (DVH)";
  const newDesc = "Control solar, t\u00e9rmico y ac\u00fastico (DVH)";

  const nameRe = /('product\.insulated\.name'\s*:\s*)'Vidrio aislante'(,?)/;
  if (nameRe.test(src)) {
    src = src.replace(nameRe, "$1'" + newName + "'$2");
    log("  dict.ts ES product.insulated.name -> " + newName);
    changed = true;
  } else if (src.includes("'" + newName + "'")) {
    log("  [SKIP] dict.ts ES product.insulated.name already updated");
  } else {
    console.error("[WARN] Could not match ES product.insulated.name in src/lib/dict.ts");
  }

  const descRe = /('product\.insulated\.desc'\s*:\s*)'Aislamiento t\u00e9rmico y ac\u00fastico'(,?)/;
  if (descRe.test(src)) {
    src = src.replace(descRe, "$1'" + newDesc + "'$2");
    log("  dict.ts ES product.insulated.desc -> " + newDesc);
    changed = true;
  } else if (src.includes("'" + newDesc + "'")) {
    log("  [SKIP] dict.ts ES product.insulated.desc already updated");
  } else {
    console.error("[WARN] Could not match ES product.insulated.desc in src/lib/dict.ts");
  }

  if (changed) {
    backupAndWrite(relPath, src);
  }
}

function pruneStaleCache() {
  const relPath = "translation/cache/es.json";
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    console.error("[WARN] Missing file: " + relPath);
    process.exitCode = 1;
    return;
  }

  const cache = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  const keys = Object.keys(cache);
  const staleRe = /vidrio aislante|\bUVA\b/i;

  let removed = 0;
  for (const k of keys) {
    const val = cache[k];
    const text = typeof val === "string" ? val : (val && val.translation ? String(val.translation) : JSON.stringify(val));
    if (staleRe.test(text)) {
      delete cache[k];
      removed += 1;
    }
  }

  log("  cache/es.json: total=" + keys.length + ", stale removed=" + removed + ", kept=" + (keys.length - removed));
  if (removed > 0) {
    backupAndWrite(relPath, JSON.stringify(cache, null, 2) + "\n");
  } else {
    log("  [SKIP] No stale vidrio aislante / UVA cache entries found");
  }
}

function main() {
  log("=== Running " + MARKER + " ===");
  patchGlossary();
  patchDict();
  pruneStaleCache();
  log("=== Done ===");
  if (DRY_RUN) {
    log("Dry-run complete. Re-run without --dry-run to apply, then run `node scripts\\translate-all.mjs es`.");
  } else {
    log("Applied cleanly. Next steps:");
    log("  1) node scripts\\translate-all.mjs es --dry-run");
    log("  2) node scripts\\translate-all.mjs es");
    log("  3) node edit\\patch-gsc-opt-202612-v2.mjs");
    log("  4) npm run build");
  }
}

main();
