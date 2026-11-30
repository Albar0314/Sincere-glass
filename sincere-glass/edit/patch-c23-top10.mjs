#!/usr/bin/env node
/**
 * Sincere Glass - Batch C23 Prefill Quote CTA for Top 10 High-Impression Blog Articles
 * Marker: SG-C23-TOP10-V1
 *
 * Usage:
 *   node edit\patch-c23-top10.mjs --dry-run
 *   node edit\patch-c23-top10.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-C23-TOP10-V1";

const TARGETS = [
  {
    file: "src/components/blog/article-3/StrengthSimulator.tsx",
    productExpr: '"Tempered Glass"',
    msgExpr:
      '"Inquiry from Tempered vs. Annealed Glass Strength Simulator - requesting factory quote for tempered safety glass (ASTM C1048 / EN 12150)."',
    label: "Get Factory Quote for Tempered Glass",
  },
  {
    file: "src/components/blog/article-4/ProductionLineTimeline.tsx",
    productExpr: '"Tempered Glass"',
    msgExpr:
      "`Inquiry from Tempered Glass Production Line (Stage: ${active}) - requesting Wuhan factory quote for custom tempered glass.`",
    label: "Request Wuhan Factory Tempered Quote",
  },
  {
    file: "src/components/blog/article-10/ThicknessCalculator.tsx",
    productExpr: '"Tempered Glass"',
    msgExpr:
      "`Shower Glass Quote Request | Support: ${support} | Type: ${useCase} | Panel: ${widthMm}mm x ${heightMm}mm (Tempered Safety Glass)`",
    label: "Quote This Shower Glass Spec",
  },
  {
    file: "src/components/blog/article-16/MaxPanelSizeCalculator.tsx",
    productExpr: '"Tempered Glass"',
    msgExpr:
      "`12mm Tempered Glass Quote Request | Support: ${support} | Wind Load: ${wind} | Max Panel: ${result.w}mm x ${result.h}mm (${area.toFixed(2)} m2)`",
    label: "Quote 12mm Tempered for This Spec",
  },
  {
    file: "src/components/blog/article-20/CurvedPremiumCalculator.tsx",
    productExpr: '"Tempered Glass"',
    msgExpr:
      "`Curved Glass Quote Request | Geometry: ${geometry} | Radius: ${radius}mm | Area: ${area} m2`",
    label: "Quote Curved Glass for This Spec",
  },
  {
    file: "src/components/blog/article-25/CostPremiumCalculatorV2.tsx",
    productExpr: '"Tempered Glass"',
    msgExpr:
      "`Low Iron Glass Quote Request | Thickness: ${thickness}mm | Process: ${process} | Panel: ${width}mm x ${height}mm x ${quantity} pcs (${result.totalAreaM2.toFixed(1)} m2)`",
    label: "Get Binding FOB Quote for This Spec",
  },
  {
    file: "src/components/blog/ShgcClimateAdvisor.tsx",
    productExpr: '"Low-E Glass"',
    msgExpr:
      "`Low-E / SHGC IGU Quote Request | Climate Zone: ${zone} | Orientation: ${orient}`",
    label: "Quote Low-E IGU for Zone {zone}",
    inlineStyle: true,
  },
  {
    file: "src/components/blog/pillar-product/SpecificationBuilder.tsx",
    productExpr: '"Tempered Glass"',
    msgExpr: "`Custom Architectural Glass Spec: ${code} | ${fullDescriptor}`",
    label: "Request Factory Quote for This Spec",
  },
  {
    file: "src/components/blog/article-6/IGUAnatomyExplorer.tsx",
    productExpr: '"Insulated Glass"',
    msgExpr:
      "`Insulated Glass (IGU) Quote Request | Component: ${current.title} - requesting custom double/triple-glazed IGU quote.`",
    label: "Request Custom IGU Factory Quote",
  },
  {
    file: "src/components/blog/article-2/BuyerScenarioPicker.tsx",
    productExpr: '"Insulated Glass"',
    msgExpr:
      "`IGU vs. Laminated Glass Quote Request | Recommended: ${label[current.recommendation]}`",
    label: "Get Factory Quote for This Option",
  },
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

let patched = 0;
let skipped = 0;

for (const t of TARGETS) {
  const abs = path.join(ROOT, t.file);
  if (!fs.existsSync(abs)) {
    console.error("[missing] " + t.file);
    process.exit(1);
  }
  const raw = fs.readFileSync(abs, "utf8");
  if (raw.includes(MARKER) || raw.includes("useQuote")) {
    log("[skip]  already has useQuote/marker: " + t.file);
    skipped++;
    continue;
  }

  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  let code = raw;

  // 1. Inject import { useQuote } after the first import statement
  const impRe = /(import\s+[^\r\n]+;)/;
  if (!impRe.test(code)) {
    console.error("[fatal] import anchor not found in " + t.file);
    process.exit(1);
  }
  code = code.replace(impRe, `$1${eol}import { useQuote } from "@/lib/QuoteContext";`);

  // 2. Inject const { openQuote } = useQuote(); inside export default function
  const fnRe = /(export\s+default\s+function\s+\w+\s*\([^)]*\)\s*\{)/;
  if (!fnRe.test(code)) {
    console.error("[fatal] export default function anchor not found in " + t.file);
    process.exit(1);
  }
  code = code.replace(fnRe, `$1${eol}  const { openQuote } = useQuote();`);

  // 3. Locate the closing `</div>\n  );\n}` of the default exported component
  const fnIdx = code.search(fnRe);
  const tailSlice = code.slice(fnIdx);
  const closeRe = /([ \t]*<\/div>\r?\n[ \t]*\);\r?\n\})/;
  const m = tailSlice.match(closeRe);
  if (!m || m.index === undefined) {
    console.error("[fatal] component closing </div>\\n  );\\n} not found in " + t.file);
    process.exit(1);
  }

  const ctaBlock = t.inlineStyle
    ? [
        `      {/* ${MARKER} */}`,
        `      <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid rgba(58,66,80,0.4)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>`,
        `        <span style={{ fontSize: 12, color: "#8B95A5" }}>Need factory pricing for this specification?</span>`,
        `        <button`,
        `          type="button"`,
        `          onClick={() => openQuote(${t.productExpr}, ${t.msgExpr})}`,
        `          style={{ background: "#DAA745", color: "#1C1F26", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}`,
        `        >`,
        `          ${t.label}`,
        `        </button>`,
        `      </div>`,
      ].join(eol)
    : [
        `      {/* ${MARKER} */}`,
        `      <div className="mt-5 pt-4 border-t border-[#3A4250]/40 flex flex-wrap items-center justify-between gap-3">`,
        `        <span className="text-xs text-[#8B95A5]">Need factory pricing for this configuration?</span>`,
        `        <button`,
        `          type="button"`,
        `          onClick={() => openQuote(${t.productExpr}, ${t.msgExpr})}`,
        `          className="rounded-lg bg-[#DAA745] px-4 py-2 text-xs font-bold text-[#1C1F26] transition hover:bg-[#e5b85c] cursor-pointer"`,
        `        >`,
        `          ${t.label}`,
        `        </button>`,
        `      </div>`,
      ].join(eol);

  const insertPos = fnIdx + m.index;
  code = code.slice(0, insertPos) + ctaBlock + eol + code.slice(insertPos);

  backupOnce(abs, raw);
  if (!DRY_RUN) {
    fs.writeFileSync(abs, code, "utf8");
  }
  log("[patch] " + t.file);
  patched++;
}

log(`=== Summary: patched=${patched}, skipped=${skipped} ===`);
