#!/usr/bin/env node
/**
 * Sincere Glass - Wire /privacy into Footer.tsx and src/app/sitemap.ts
 * Marker: SG-PRIVACY-LINKS-V1
 *
 * Safe against /es/privacy 404 while ES translation proxy is paused:
 *   1. src/components/Footer.tsx: uses next/link (as NextLink) in the bottom legal bar
 *      so EN and ES pages both resolve to /privacy (HTTP 200), without colliding with
 *      LocalizedLink or requiring dict.ts edits.
 *   2. src/app/sitemap.ts: appends a standalone EN-only entry for /privacy instead of
 *      pushing into staticPaths (which would otherwise emit a 404 /es/privacy URL).
 *
 * Usage:
 *   node edit\patch-privacy-links.mjs --dry-run
 *   node edit\patch-privacy-links.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-PRIVACY-LINKS-V1";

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

function writeSafe(absPath, original, updated) {
  if (DRY_RUN) {
    log("[WOULD UPDATE] " + path.relative(ROOT, absPath));
    return;
  }
  backupOnce(absPath, original);
  fs.writeFileSync(absPath, updated, "utf8");
  log("[UPDATED] " + path.relative(ROOT, absPath));
}

function patchFooter() {
  const rel = path.join("src", "components", "Footer.tsx");
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    throw new Error("Missing file: " + rel);
  }
  const raw = fs.readFileSync(abs, "utf8");
  if (raw.includes(MARKER)) {
    log("[SKIP]    " + rel + " already has " + MARKER);
    return;
  }
  const eol = detectEol(raw);
  let next = raw;

  // 1. Add NextLink import without colliding with LocalizedLink
  if (!/import\s+NextLink\s+from\s+["']next\/link["']/.test(next)) {
    const locImportRe = /(import\s+Link\s+from\s+["']@\/components\/LocalizedLink["'];)/;
    if (!locImportRe.test(next)) {
      throw new Error("LocalizedLink import anchor not found in " + rel);
    }
    next = next.replace(locImportRe, '$1' + eol + 'import NextLink from "next/link";');
  }

  // 2. Replace copyright bar to include Privacy Policy link
  const barRe =
    /([ \t]*)<div className="border-t border-white\/10 mt-12 pt-6 text-sm text-center text-white\/40">\r?\n[ \t]*&copy; \{new Date\(\)\.getFullYear\(\)\} Sincere Glass\. \{t\("footer\.allRightsReserved"\)\}\r?\n[ \t]*<\/div>/;
  const match = next.match(barRe);
  if (!match) {
    throw new Error("Copyright bar anchor not found in " + rel);
  }
  const indent = match[1];
  const replacement = [
    indent + "{/* " + MARKER + " */}",
    indent + '<div className="border-t border-white/10 mt-12 pt-6 text-sm text-center text-white/40 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">',
    indent + '  <span>&copy; {new Date().getFullYear()} Sincere Glass. {t("footer.allRightsReserved")}</span>',
    indent + '  <span className="hidden sm:inline text-white/20" aria-hidden="true">&middot;</span>',
    indent + '  <NextLink href="/privacy" className="hover:text-white transition-colors">',
    indent + "    Privacy Policy",
    indent + "  </NextLink>",
    indent + "</div>",
  ].join(eol);

  next = next.replace(barRe, replacement);
  writeSafe(abs, raw, next);
}

function patchSitemap() {
  const rel = path.join("src", "app", "sitemap.ts");
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    throw new Error("Missing file: " + rel);
  }
  const raw = fs.readFileSync(abs, "utf8");
  if (raw.includes(MARKER) || raw.includes('"/privacy"') || raw.includes("'/privacy'")) {
    log("[SKIP]    " + rel + " already includes /privacy or " + MARKER);
    return;
  }
  const eol = detectEol(raw);
  const returnRe = /(\r?\n)([ \t]*)(return entries;)/;
  const match = raw.match(returnRe);
  if (!match) {
    throw new Error("return entries; anchor not found in " + rel);
  }
  const indent = match[2];
  const injection = [
    "",
    indent + "// " + MARKER + ": EN-only legal page (move to staticPaths once /es/privacy is synced)",
    indent + "entries.push({",
    indent + '  url: SITE + "/privacy",',
    indent + "  lastModified: now,",
    indent + '  changeFrequency: "yearly",',
    indent + "  priority: 0.3,",
    indent + "});",
    "",
    indent + "return entries;",
  ].join(eol);

  const next = raw.replace(returnRe, eol + injection);
  writeSafe(abs, raw, next);
}

log("=== Running " + MARKER + " ===");
patchFooter();
patchSitemap();
log("=== Done! Run `npm run build` next to verify. ===");
