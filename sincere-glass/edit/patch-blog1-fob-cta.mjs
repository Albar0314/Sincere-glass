#!/usr/bin/env node
/**
 * Sincere Glass - Fix FOB Reference Pricing Dead-Click & Add Prefill Quote CTAs
 * Target: /blog/tempered-glass-vs-laminated-glass + InlineQuoteCTA prefillMessage support
 * Marker: SG-BLOG1-FOB-CTA-V1
 *
 * Usage:
 *   node edit\patch-blog1-fob-cta.mjs --dry-run
 *   node edit\patch-blog1-fob-cta.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-BLOG1-FOB-CTA-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(absPath, content) {
  if (DRY_RUN) {
    log("[WOULD WRITE] " + path.relative(ROOT, absPath));
    return;
  }
  if (fs.existsSync(absPath)) {
    const bak = absPath + ".bak";
    if (!fs.existsSync(bak)) {
      fs.copyFileSync(absPath, bak);
    }
  }
  fs.writeFileSync(absPath, content, "utf8");
  log("[UPDATED] " + path.relative(ROOT, absPath));
}

// ---------------------------------------------------------------------------
// 1. Extend InlineQuoteCTA.tsx with optional prefillMessage prop (backwards-compatible)
// ---------------------------------------------------------------------------
function patchInlineQuoteCTA() {
  const abs = path.join(ROOT, "src", "components", "products", "InlineQuoteCTA.tsx");
  if (!fs.existsSync(abs)) {
    console.error("[ERROR] Missing src/components/products/InlineQuoteCTA.tsx");
    process.exit(1);
  }
  let src = fs.readFileSync(abs, "utf8");
  if (src.includes("prefillMessage")) {
    log("[SKIP] InlineQuoteCTA.tsx already supports prefillMessage");
    return;
  }

  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  const propDefaultRe = /(variant\s*=\s*"default",)/;
  const propTypeRe = /(variant\?:\s*"default"\s*\|\s*"dark"\s*\|\s*"compact";)/;
  const callRe = /openQuote\(product\)/g;

  if (!propDefaultRe.test(src) || !propTypeRe.test(src) || !callRe.test(src)) {
    console.error("[ERROR] Expected anchors not found in InlineQuoteCTA.tsx");
    process.exit(1);
  }

  src = src.replace(propDefaultRe, `$1${eol}  prefillMessage = "",`);
  src = src.replace(propTypeRe, `$1${eol}  prefillMessage?: string;`);
  src = src.replace(callRe, "openQuote(product, prefillMessage)");

  writeWithBackup(abs, src);
}

// ---------------------------------------------------------------------------
// 2. Patch src/app/blog/tempered-glass-vs-laminated-glass/page.tsx
// ---------------------------------------------------------------------------
function patchBlogArticle1() {
  const abs = path.join(
    ROOT,
    "src",
    "app",
    "blog",
    "tempered-glass-vs-laminated-glass",
    "page.tsx"
  );
  if (!fs.existsSync(abs)) {
    console.error("[ERROR] Missing tempered-glass-vs-laminated-glass/page.tsx");
    process.exit(1);
  }
  let src = fs.readFileSync(abs, "utf8");
  if (src.includes(MARKER)) {
    log("[SKIP] tempered-glass-vs-laminated-glass/page.tsx already patched");
    return;
  }

  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  // 2a. Add InlineQuoteCTA import
  if (!src.includes("InlineQuoteCTA")) {
    const impAnchor = "import CostDisclaimer from '@/components/blog/CostDisclaimer';";
    if (!src.includes(impAnchor)) {
      console.error("[ERROR] Import anchor not found in page.tsx");
      process.exit(1);
    }
    src = src.replace(
      impAnchor,
      `${impAnchor}${eol}import InlineQuoteCTA from '@/components/products/InlineQuoteCTA';`
    );
  }

  // 2b. Insert FOB Quote CTA directly under TLDRBox (catches 01:26 dead-click intent)
  const tldrCloseRe = /(<TLDRBox[\s\S]*?\/>)/;
  if (!tldrCloseRe.test(src)) {
    console.error("[ERROR] <TLDRBox ... /> anchor not found in page.tsx");
    process.exit(1);
  }
  const tldrCta = [
    `$1`,
    ``,
    `        {/* ${MARKER}: FOB pricing click-intent capture under TLDRBox */}`,
    `        <div className="not-prose my-6">`,
    `          <InlineQuoteCTA`,
    `            variant="dark"`,
    `            product="Tempered Glass"`,
    `            text="Need exact 2026 FOB Wuhan factory pricing for tempered or laminated glass?"`,
    `            prefillMessage="Requesting 2026 FOB Wuhan factory reference pricing for tempered vs. laminated glass (from comparison guide)."`,
    `          />`,
    `        </div>`,
  ].join(eol);
  src = src.replace(tldrCloseRe, tldrCta);

  // 2c. Insert compact quote trigger right under the 7-metric FOB comparison table
  const tableAnchor = `            </tbody>${eol}          </table>${eol}        </div>`;
  if (!src.includes(tableAnchor)) {
    console.error("[ERROR] Comparison table closing anchor not found in page.tsx");
    process.exit(1);
  }
  const tableCta = [
    tableAnchor,
    `        {/* ${MARKER}: Compact FOB quote trigger below comparison table */}`,
    `        <div className="not-prose -mt-4 mb-6 flex justify-end">`,
    `          <InlineQuoteCTA`,
    `            variant="compact"`,
    `            product="Tempered Glass"`,
    `            text="Get a side-by-side FOB Wuhan quote for your specs"`,
    `            prefillMessage="Requesting a side-by-side FOB Wuhan quote comparing tempered vs. laminated glass for my project."`,
    `          />`,
    `        </div>`,
  ].join(eol);
  src = src.replace(tableAnchor, tableCta);

  // 2d. Insert dark Quote CTA directly below Section 7 CostDisclaimer
  const costAnchor = "<CostDisclaimer />";
  if (!src.includes(costAnchor)) {
    console.error("[ERROR] <CostDisclaimer /> anchor not found in page.tsx");
    process.exit(1);
  }
  const costCta = [
    costAnchor,
    ``,
    `        {/* ${MARKER}: Section 7 FOB pricing cards conversion CTA */}`,
    `        <div className="not-prose my-6">`,
    `          <InlineQuoteCTA`,
    `            variant="dark"`,
    `            product="Laminated Glass"`,
    `            text="Send your dimensions & volume for a binding FOB Wuhan or CIF quotation within 24 hours."`,
    `            prefillMessage="Requesting a binding FOB Wuhan / CIF quotation (tempered, laminated, or tempered-laminated hybrid)."`,
    `          />`,
    `        </div>`,
  ].join(eol);
  src = src.replace(costAnchor, costCta);

  writeWithBackup(abs, src);
}

log("=== Running " + MARKER + " ===");
patchInlineQuoteCTA();
patchBlogArticle1();
log("=== Done ===");