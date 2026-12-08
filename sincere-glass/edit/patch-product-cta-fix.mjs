#!/usr/bin/env node
/**
 * Sincere Glass - Fix Dead Product Page CTA Buttons (EN + ES) & QuoteModal Preselect
 * Marker: SG-PRODUCT-CTA-FIX-V1
 *
 * Usage:
 *   node edit\patch-product-cta-fix.mjs --dry-run
 *   node edit\patch-product-cta-fix.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-PRODUCT-CTA-FIX-V1";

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
// 1. Create src/components/products/QuoteButton.tsx
// ---------------------------------------------------------------------------
function createQuoteButton() {
  const target = path.join(ROOT, "src", "components", "products", "QuoteButton.tsx");
  if (fs.existsSync(target)) {
    log("[SKIP] QuoteButton.tsx already exists");
    return;
  }
  const code = [
    `"use client";`,
    `// ${MARKER}`,
    `import { useQuote } from "@/lib/QuoteContext";`,
    ``,
    `export default function QuoteButton({`,
    `  product = "",`,
    `  label = "Get a Free Quote",`,
    `  className = "px-7 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-semibold rounded-md transition-colors cursor-pointer",`,
    `}: {`,
    `  product?: string;`,
    `  label?: string;`,
    `  className?: string;`,
    `}) {`,
    `  const { openQuote } = useQuote();`,
    `  return (`,
    `    <button type="button" onClick={() => openQuote(product)} className={className}>`,
    `      {label}`,
    `    </button>`,
    `  );`,
    `}`,
    ``,
  ].join("\n");

  writeWithBackup(target, code);
}

// ---------------------------------------------------------------------------
// 2. Patch 8 product pages (4 EN + 4 ES)
// ---------------------------------------------------------------------------
const PAGE_TARGETS = [
  { file: "src/app/products/enameled-glass/page.tsx", product: "Ceramic Frit Glass", label: "Get a Free Quote" },
  { file: "src/app/products/insulated-glass/page.tsx", product: "Insulated Glass", label: "Get a Free Quote" },
  { file: "src/app/products/laminated-glass/page.tsx", product: "Laminated Glass", label: "Get a Free Quote" },
  { file: "src/app/products/low-e-glass/page.tsx", product: "Low-E Glass", label: "Get a Free Quote" },
  { file: "src/app/es/products/enameled-glass/page.tsx", product: "Ceramic Frit Glass", label: "Obtener Cotizaci\u00f3n Gratuita" },
  { file: "src/app/es/products/insulated-glass/page.tsx", product: "Insulated Glass", label: "Obtener Cotizaci\u00f3n Gratuita" },
  { file: "src/app/es/products/laminated-glass/page.tsx", product: "Laminated Glass", label: "Obtener Cotizaci\u00f3n Gratuita" },
  { file: "src/app/es/products/low-e-glass/page.tsx", product: "Low-E Glass", label: "Obtener Cotizaci\u00f3n Gratuita" },
];

function patchProductPages() {
  const btnRe = /<button\s+className="px-7 py-3\.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-semibold rounded-md transition-colors"[^>]*>[\s\S]*?<\/button>/;

  for (const t of PAGE_TARGETS) {
    const abs = path.join(ROOT, t.file);
    if (!fs.existsSync(abs)) {
      console.warn("[WARN] Missing file: " + t.file);
      continue;
    }
    let src = fs.readFileSync(abs, "utf8");
    const eol = src.includes("\r\n") ? "\r\n" : "\n";

    if (src.includes("QuoteButton")) {
      log("[SKIP] Already uses QuoteButton: " + t.file);
      continue;
    }
    if (!btnRe.test(src)) {
      console.error("[ERROR] Target <button> not found in " + t.file);
      process.exit(1);
    }

    // Add import after first import line
    src = src.replace(/(import\s+[^\r\n]+;)/, `$1${eol}import QuoteButton from "@/components/products/QuoteButton";`);
    // Replace dead/fragile button with QuoteButton
    src = src.replace(btnRe, `<QuoteButton product="${t.product}" label="${t.label}" />`);

    writeWithBackup(abs, src);
  }
}

// ---------------------------------------------------------------------------
// 3. Patch src/components/QuoteModal.tsx (missing options + alias normalizer)
// ---------------------------------------------------------------------------
function patchQuoteModal() {
  const abs = path.join(ROOT, "src", "components", "QuoteModal.tsx");
  if (!fs.existsSync(abs)) {
    console.error("[ERROR] Missing src/components/QuoteModal.tsx");
    process.exit(1);
  }
  let src = fs.readFileSync(abs, "utf8");
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  if (src.includes(MARKER)) {
    log("[SKIP] QuoteModal.tsx already patched");
    return;
  }

  // 3a. Add alias normalizer right after useQuote()
  const hookRe = /(const\s*\{\s*isOpen,\s*closeQuote,\s*preselectedProduct,\s*prefillMessage\s*\}\s*=\s*useQuote\(\);)/;
  if (!hookRe.test(src)) {
    console.error("[ERROR] useQuote() anchor not found in QuoteModal.tsx");
    process.exit(1);
  }
  const aliasMap = [
    `$1`,
    `  // ${MARKER}`,
    `  const PRODUCT_ALIAS: Record<string, string> = {`,
    `    tempered: "Tempered Glass",`,
    `    insulated: "Insulated Glass",`,
    `    laminated: "Laminated Glass",`,
    `    enameled: "Ceramic Frit Glass",`,
    `    "ceramic-frit": "Ceramic Frit Glass",`,
    `    "low-e": "Low-E Glass",`,
    `    "low-iron": "Low Iron Glass",`,
    `    "curved-tempered": "Curved Tempered Glass",`,
    `  };`,
    `  const normalizedProduct = PRODUCT_ALIAS[(preselectedProduct || "").toLowerCase()] || preselectedProduct || "";`,
  ].join(eol);
  src = src.replace(hookRe, aliasMap);

  // 3b. Switch defaultValue to normalizedProduct
  src = src.replace(/defaultValue=\{preselectedProduct \|\| ""\}/, `defaultValue={normalizedProduct}`);

  // 3c. Add Low Iron Glass & Curved Tempered Glass before Other
  const otherOptRe = /([ \t]*)(<option value="Other">)/;
  if (!otherOptRe.test(src)) {
    console.error("[ERROR] <option value=\"Other\"> anchor not found in QuoteModal.tsx");
    process.exit(1);
  }
  const newOpts = [
    `$1<option value="Low Iron Glass">{t("product.lowIron.name")}</option>`,
    `$1<option value="Curved Tempered Glass">{t("product.curvedTempered.name")}</option>`,
    `$1$2`,
  ].join(eol);
  src = src.replace(otherOptRe, newOpts);

  writeWithBackup(abs, src);
}

log("=== Running " + MARKER + " ===");
createQuoteButton();
patchProductPages();
patchQuoteModal();
log("=== Done ===");