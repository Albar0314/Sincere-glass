import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-INSULATED-GLAZING-ROUTING-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(targetPath, content) {
  const rel = path.relative(ROOT, targetPath);
  const existing = fs.readFileSync(targetPath, "utf8");
  if (existing === content) {
    log("[SKIP]    " + rel + " (already identical)");
    return;
  }
  if (DRY_RUN) {
    log("[WOULD UPDATE] " + rel);
    return;
  }
  const bak = targetPath + ".bak";
  if (!fs.existsSync(bak)) {
    fs.writeFileSync(bak, existing, "utf8");
    log("[BACKUP]  " + path.relative(ROOT, bak));
  }
  fs.writeFileSync(targetPath, content, "utf8");
  log("[UPDATED] " + rel);
}

function patchHowIsInsulatedGlassMade() {
  const rel = "src/app/blog/how-is-insulated-glass-made/page.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    throw new Error("Missing file: " + rel);
  }
  let src = fs.readFileSync(full, "utf8");
  if (src.includes(MARKER)) {
    log("[SKIP]    " + rel + " (already patched with " + MARKER + ")");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  // 1. Add Link import if not present
  if (!/import\s+Link\s+from\s+['"]next\/link['"]/.test(src)) {
    const firstImportRe = /^(import\s+[^\r\n]+\r?\n)/;
    if (!firstImportRe.test(src)) {
      throw new Error("Could not find import block in " + rel);
    }
    src = src.replace(firstImportRe, '$1import Link from "next/link";' + eol);
  }

  // 2. Insert top routing callout before <h2 id="not-just-two-panes">
  const anchorRe = /^([ \t]*)<h2 id="not-just-two-panes">/m;
  const match = src.match(anchorRe);
  if (!match) {
    throw new Error('Anchor <h2 id="not-just-two-panes"> not found in ' + rel);
  }
  const ind = match[1] || "        ";
  const callout = [
    ind + "{/* " + MARKER + " */}",
    ind + '<div className="not-prose my-6 rounded-xl border border-[#DAA745]/40 bg-[#1B212C] p-4 text-sm text-[#CBD5E1]">',
    ind + '  <strong className="text-white">Looking for full insulated glazing specs or factory pricing?</strong>{" "}',
    ind + '  This page focuses strictly on the factory assembly process. For U-values, SHGC, spacer &amp; gas selection, read our{" "}',
    ind + '  <Link href="/blog/insulated-glass-complete-guide" className="font-semibold text-[#DAA745] underline hover:text-[#e5b85c]">',
    ind + "    complete insulated glazing guide",
    ind + '  </Link>{" "}',
    ind + '  or request direct Wuhan quotes for custom{" "}',
    ind + '  <Link href="/products/insulated-glass" className="font-semibold text-[#DAA745] underline hover:text-[#e5b85c]">',
    ind + "    insulated glazing units (IGUs)",
    ind + "  </Link>.",
    ind + "</div>",
    "",
  ].join(eol);

  src = src.slice(0, match.index) + callout + src.slice(match.index);
  writeWithBackup(full, src);
}

function patchInsulatedVsLaminated() {
  const rel = "src/app/blog/insulated-glass-vs-laminated-glass/page.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    throw new Error("Missing file: " + rel);
  }
  let src = fs.readFileSync(full, "utf8");
  if (src.includes(MARKER)) {
    log("[SKIP]    " + rel + " (already patched with " + MARKER + ")");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  // Link is already imported on line 2, verify just in case
  if (!/import\s+Link\s+from\s+['"]next\/link['"]/.test(src)) {
    const firstImportRe = /^(import\s+[^\r\n]+\r?\n)/;
    src = src.replace(firstImportRe, '$1import Link from "next/link";' + eol);
  }

  const anchorRe = /^([ \t]*)<h2 id="five-scenarios">/m;
  const match = src.match(anchorRe);
  if (!match) {
    throw new Error('Anchor <h2 id="five-scenarios"> not found in ' + rel);
  }
  const ind = match[1] || "        ";
  const callout = [
    ind + "{/* " + MARKER + " */}",
    ind + '<div className="not-prose my-6 rounded-xl border border-[#DAA745]/40 bg-[#1B212C] p-4 text-sm text-[#CBD5E1]">',
    ind + '  <strong className="text-white">Need a deep dive on insulated glazing alone?</strong>{" "}',
    ind + '  If you have already decided on double or triple glazing, jump straight to our{" "}',
    ind + '  <Link href="/blog/insulated-glass-complete-guide" className="font-semibold text-[#DAA745] underline hover:text-[#e5b85c]">',
    ind + "    insulated glazing specification guide",
    ind + '  </Link>{" "}',
    ind + '  or explore factory-direct{" "}',
    ind + '  <Link href="/products/insulated-glass" className="font-semibold text-[#DAA745] underline hover:text-[#e5b85c]">',
    ind + "    insulated glazing units (IGUs)",
    ind + "  </Link>{" + '" "' + "}manufactured in Wuhan.",
    ind + "</div>",
    "",
  ].join(eol);

  src = src.slice(0, match.index) + callout + src.slice(match.index);
  writeWithBackup(full, src);
}

function patchBlogRegistry() {
  const rel = "src/lib/blog-registry.ts";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    throw new Error("Missing file: " + rel);
  }
  let src = fs.readFileSync(full, "utf8");
  if (src.includes(MARKER)) {
    log("[SKIP]    " + rel + " (already patched with " + MARKER + ")");
    return;
  }

  const oldTitle = 'title: "How Is Insulated Glass Made? Inside the 25-Year Sealed System That Cuts Heat Loss by 70%",';
  const newTitleLine = 'title: "How Is Insulated Glass Made? Insulated Glazing (IGU) Process", /* ' + MARKER + ' */';

  const oldExcerpt = 'excerpt: "An IGU is not just two panes with a gap. Five components, 8 assembly stations, dual-seal chemistry, argon fill mechanics, and the QC tests that separate a 30-year unit from a 10-year failure. Factory walk-through from Wuhan.",';
  const newExcerptLine = 'excerpt: "Inside an insulated glazing (IGU) factory line in Wuhan: 5 components, dual-seal chemistry, argon fill mechanics, and QC tests for 25+ year seal life.",';

  if (!src.includes(oldTitle)) {
    throw new Error("Could not find exact old title for how-is-insulated-glass-made in " + rel);
  }
  if (!src.includes(oldExcerpt)) {
    throw new Error("Could not find exact old excerpt for how-is-insulated-glass-made in " + rel);
  }

  src = src.replace(oldTitle, newTitleLine);
  src = src.replace(oldExcerpt, newExcerptLine);

  // Update updatedDate inside how-is-insulated-glass-made block specifically
  const slugIdx = src.indexOf("slug: 'how-is-insulated-glass-made'");
  if (slugIdx !== -1) {
    const blockEnd = src.indexOf("readingTime:", slugIdx);
    if (blockEnd !== -1) {
      const block = src.slice(slugIdx, blockEnd);
      const updatedBlock = block.replace("updatedDate: '2026-10-07',", "updatedDate: '2026-12-24',");
      src = src.slice(0, slugIdx) + updatedBlock + src.slice(blockEnd);
    }
  }

  writeWithBackup(full, src);
}

function main() {
  log("=== Applying Insulated Glazing Routing Patch (" + MARKER + ") ===");
  patchHowIsInsulatedGlassMade();
  patchInsulatedVsLaminated();
  patchBlogRegistry();
  log("=== Done! Run `npm run build` next to verify clean build. ===");
}

main();
