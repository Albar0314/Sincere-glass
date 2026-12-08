#!/usr/bin/env node
/**
 * Sincere Glass - Low-E V4 Grok Upgrades:
 *   1. LowESurfaceSelector (Interactive Surface #2 vs #3 Climate Decision Card)
 *   2. LowEWhyUsComparison (Sincere vs. Traders vs. Small Shops - In-House Tempering & Auto Edge Deletion)
 *   3. Full OpenGraph + Twitter large image metadata
 * Marker: SG-LOWE-V4-GROK-UPGRADE
 *
 * Usage:
 *   node edit\patch-lowe-v4-grok-upgrades.mjs --dry-run
 *   node edit\patch-lowe-v4-grok-upgrades.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-LOWE-V4-GROK-UPGRADE";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(absPath, content) {
  if (DRY_RUN) {
    log("[WOULD WRITE] " + path.relative(ROOT, absPath));
    return;
  }
  if (fs.existsSync(absPath)) {
    const bak = absPath + ".pre-grok.bak";
    if (!fs.existsSync(bak)) {
      fs.copyFileSync(absPath, bak);
    }
  }
  fs.writeFileSync(absPath, content, "utf8");
  log("[WRITTEN] " + path.relative(ROOT, absPath));
}

// Auto-detect valid OG image
const hasLowEImg = fs.existsSync(path.join(ROOT, "public", "images", "products", "low-e.jpg"));
const ogImageUrl = hasLowEImg
  ? "https://sincereglass.com/images/products/low-e.jpg"
  : "https://sincereglass.com/images/products/insulated.jpg";
log("[OG IMAGE] Selected: " + ogImageUrl);

// ---------------------------------------------------------------------------
// 1. Create src/components/products/low-e/LowESurfaceSelector.tsx
// ---------------------------------------------------------------------------
const SURFACE_SELECTOR = [
  `"use client";`,
  `// ${MARKER}`,
  `import { useState } from "react";`,
  `import { useQuote } from "@/lib/QuoteContext";`,
  ``,
  `const CLIMATES = [`,
  `  {`,
  `    id: "hot",`,
  `    label: "Hot / Cooling-Dominated",`,
  `    regions: "Middle East, SE Asia, Southern US, Australia",`,
  `    surface: 2,`,
  `    badge: "Surface #2 (Inner Face of Outer Pane)",`,
  `    coating: "Double-Silver or Triple-Silver Soft-Coat Low-E",`,
  `    targetU: "1.3 - 1.4 W/m2K",`,
  `    targetSHGC: "0.20 - 0.30",`,
  `    why: "Stops solar infrared heat at the outer pane before it crosses the argon cavity — cutting AC cooling loads by 35%-50% without making the glass overly dark.",`,
  `  },`,
  `  {`,
  `    id: "mixed",`,
  `    label: "Mixed / 4-Season Climate",`,
  `    regions: "Central Europe, US Mid-Atlantic, East Asia",`,
  `    surface: 2,`,
  `    badge: "Surface #2 (Balanced Solar Control)",`,
  `    coating: "Single-Silver or Moderate Double-Silver Low-E",`,
  `    targetU: "1.4 - 1.6 W/m2K",`,
  `    targetSHGC: "0.32 - 0.42",`,
  `    why: "Balances summer glare/heat rejection with winter indoor heat retention — the most widely specified commercial office and hotel facade setup.",`,
  `  },`,
  `  {`,
  `    id: "cold",`,
  `    label: "Cold / Heating-Dominated",`,
  `    regions: "Northern Europe, Canada, Northern US (IECC 5-8)",`,
  `    surface: 3,`,
  `    badge: "Surface #3 (Outer Face of Inner Pane)",`,
  `    coating: "High-Solar-Gain Single-Silver Low-E (Double or Triple IGU)",`,
  `    targetU: "0.9 - 1.5 W/m2K",`,
  `    targetSHGC: "0.45 - 0.58",`,
  `    why: "Lets free passive winter sunlight warm the interior while reflecting indoor radiator/HVAC heat back into the room.",`,
  `  },`,
  `];`,
  ``,
  `export default function LowESurfaceSelector() {`,
  `  const { openQuote } = useQuote();`,
  `  const [selected, setSelected] = useState(CLIMATES[0]);`,
  ``,
  `  const quoteNote =`,
  `    "Low-E Climate Selection: " +`,
  `    selected.label +`,
  `    " -> Recommended " +`,
  `    selected.badge +`,
  `    " (" +`,
  `    selected.coating +`,
  `    ", U " +`,
  `    selected.targetU +`,
  `    ", SHGC " +`,
  `    selected.targetSHGC +`,
  `    "). Please recommend matching glass build-up and FOB Wuhan pricing.";`,
  ``,
  `  return (`,
  `    <section className="py-16 md:py-20 bg-brand-dark text-white border-b border-white/10">`,
  `      <div className="max-w-7xl mx-auto px-6 md:px-12">`,
  `        <div className="max-w-3xl mb-8">`,
  `          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">`,
  `            Interactive Spec Selector`,
  `          </p>`,
  `          <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">`,
  `            Surface #2 vs. Surface #3: Where Should Your Low-E Coating Go?`,
  `          </h2>`,
  `          <p className="mt-2 text-sm text-white/70">`,
  `            Putting the right coating on the wrong surface can increase annual HVAC bills. Pick your project climate to see the exact coating surface and thermal targets.`,
  `          </p>`,
  `        </div>`,
  ``,
  `        {/* Climate Toggle Buttons */}`,
  `        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">`,
  `          {CLIMATES.map((c) => {`,
  `            const active = selected.id === c.id;`,
  `            return (`,
  `              <button`,
  `                key={c.id}`,
  `                type="button"`,
  `                onClick={() => setSelected(c)}`,
  `                className={`,
  `                  "text-left p-4 rounded-xl border transition-all cursor-pointer " +`,
  `                  (active`,
  `                    ? "bg-brand-accent text-brand-dark border-brand-accent shadow-lg"`,
  `                    : "bg-white/5 text-white border-white/15 hover:border-brand-accent/60")`,
  `                }`,
  `              >`,
  `                <div className="font-display font-bold text-sm">{c.label}</div>`,
  `                <div className={"text-xs mt-1 " + (active ? "text-brand-dark/80" : "text-white/60")}>`,
  `                  {c.regions}`,
  `                </div>`,
  `              </button>`,
  `            );`,
  `          })}`,
  `        </div>`,
  ``,
  `        {/* Active Visual Diagram + Decision Card */}`,
  `        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">`,
  `          {/* Left: IGU Cross-Section Diagram (#1 #2 | Argon | #3 #4) */}`,
  `          <div className="lg:col-span-5 rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between">`,
  `            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-white/55 mb-4">`,
  `              <span>&larr; Exterior (Sun)</span>`,
  `              <span>Interior (Room) &rarr;</span>`,
  `            </div>`,
  ``,
  `            <div className="grid grid-cols-11 gap-1.5 items-stretch h-44 my-2">`,
  `              {/* Outer Glass Pane (#1 & #2) */}`,
  `              <div className="col-span-4 rounded-lg bg-sky-300/20 border border-sky-200/30 relative flex items-center justify-between px-2.5">`,
  `                <span className="text-xs font-bold text-white/70">#1</span>`,
  `                <span className="text-[10px] uppercase tracking-wider text-white/50 text-center">Outer<br />Pane</span>`,
  `                <span className={"text-xs font-bold " + (selected.surface === 2 ? "text-brand-accent" : "text-white/70")}>#2</span>`,
  `                {selected.surface === 2 && (`,
  `                  <div className="absolute right-0 inset-y-1 w-1.5 rounded-full bg-brand-accent shadow-[0_0_12px_rgba(245,158,11,0.9)]" />`,
  `                )}`,
  `              </div>`,
  ``,
  `              {/* Argon Cavity */}`,
  `              <div className="col-span-3 rounded-lg bg-white/5 border border-dashed border-white/20 flex flex-col items-center justify-center text-center px-1">`,
  `                <span className="text-[11px] font-semibold text-white/80">90% Argon</span>`,
  `                <span className="text-[10px] text-white/50 mt-0.5">12-16 mm</span>`,
  `              </div>`,
  ``,
  `              {/* Inner Glass Pane (#3 & #4) */}`,
  `              <div className="col-span-4 rounded-lg bg-sky-300/20 border border-sky-200/30 relative flex items-center justify-between px-2.5">`,
  `                {selected.surface === 3 && (`,
  `                  <div className="absolute left-0 inset-y-1 w-1.5 rounded-full bg-brand-accent shadow-[0_0_12px_rgba(245,158,11,0.9)]" />`,
  `                )}`,
  `                <span className={"text-xs font-bold " + (selected.surface === 3 ? "text-brand-accent" : "text-white/70")}>#3</span>`,
  `                <span className="text-[10px] uppercase tracking-wider text-white/50 text-center">Inner<br />Pane</span>`,
  `                <span className="text-xs font-bold text-white/70">#4</span>`,
  `              </div>`,
  `            </div>`,
  ``,
  `            <div className="mt-4 pt-3 border-t border-white/10 text-xs text-white/70 flex items-center gap-2">`,
  `              <span className="inline-block w-2.5 h-2.5 rounded-full bg-brand-accent flex-shrink-0" />`,
  `              <span>Active Low-E Coating Position: <strong className="text-white">Surface #{selected.surface}</strong> (sealed inside cavity)</span>`,
  `            </div>`,
  `          </div>`,
  ``,
  `          {/* Right: Recommended Spec & Direct Quote CTA */}`,
  `          <div className="lg:col-span-7 rounded-2xl bg-white text-brand-dark p-6 sm:p-7 flex flex-col justify-between">`,
  `            <div>`,
  `              <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-accent/15 text-brand-dark text-xs font-bold">`,
  `                Recommended: {selected.badge}`,
  `              </div>`,
  `              <h3 className="mt-3 font-display text-xl font-bold text-brand-dark">`,
  `                {selected.coating}`,
  `              </h3>`,
  `              <p className="mt-2 text-sm text-brand-muted leading-relaxed">`,
  `                {selected.why}`,
  `              </p>`,
  ``,
  `              <div className="mt-5 grid grid-cols-2 gap-3">`,
  `                <div className="rounded-lg bg-brand-lighter p-3.5 border border-black/5">`,
  `                  <div className="text-[11px] uppercase tracking-wider text-brand-muted font-medium">Target U-Value</div>`,
  `                  <div className="mt-0.5 font-display text-base font-bold text-brand-dark">{selected.targetU}</div>`,
  `                </div>`,
  `                <div className="rounded-lg bg-brand-lighter p-3.5 border border-black/5">`,
  `                  <div className="text-[11px] uppercase tracking-wider text-brand-muted font-medium">Target SHGC</div>`,
  `                  <div className="mt-0.5 font-display text-base font-bold text-brand-dark">{selected.targetSHGC}</div>`,
  `                </div>`,
  `              </div>`,
  `            </div>`,
  ``,
  `            <div className="mt-6 pt-5 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">`,
  `              <span className="text-xs text-brand-muted">`,
  `                Not sure if your local code requires Surface #2 or #3? Send your city &amp; window schedule.`,
  `              </span>`,
  `              <button`,
  `                type="button"`,
  `                onClick={() => openQuote("Low-E Glass", quoteNote)}`,
  `                className="flex-shrink-0 px-5 py-3 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer"`,
  `              >`,
  `                Quote This Climate Setup &rarr;`,
  `              </button>`,
  `            </div>`,
  `          </div>`,
  `        </div>`,
  ``,
  `        {/* SSR Quick Rule Summary for GEO / Fast Scanning */}`,
  `        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-white/70">`,
  `          <div className="rounded-lg bg-white/5 border border-white/10 p-4">`,
  `            <strong className="text-white">Rule for Surface #2 (Cooling-Dominated):</strong> Place Double- or Triple-Silver Low-E on the inside of the outer lite to reflect solar infrared heat outdoors (SHGC 0.20&ndash;0.32).`,
  `          </div>`,
  `          <div className="rounded-lg bg-white/5 border border-white/10 p-4">`,
  `            <strong className="text-white">Rule for Surface #3 (Heating-Dominated):</strong> Place Single-Silver High-Gain Low-E on the outside of the inner lite to admit winter sun while trapping indoor heat (U-value 0.9&ndash;1.5 W/m&sup2;K).`,
  `          </div>`,
  `        </div>`,
  `      </div>`,
  `    </section>`,
  `  );`,
  `}`,
  ``,
].join("\n");

// ---------------------------------------------------------------------------
// 2. Create src/components/products/low-e/LowEWhyUsComparison.tsx
// ---------------------------------------------------------------------------
const LOWE_WHY_US = [
  `// ${MARKER}`,
  `const LOWE_COMPARISON = [`,
  `  {`,
  `    factor: "In-House Tempering After Coating",`,
  `    sincere: "Convection furnaces temper coated Low-E jumbo sheets in-house — zero third-party handoff, no coating scratches or thermal haze",`,
  `    trader: "Buys coated sheets from Plant A, ships to Plant B for tempering, Plant C for IGU",`,
  `    smallShop: "Older radiation furnaces overheat silver layers, causing iridescence and bow",`,
  `  },`,
  `  {`,
  `    factor: "Automated Perimeter Edge Deletion",`,
  `    sincere: "Precision automated grinding removes soft-coat silver at the seal zone so PIB/silicone bonds to bare glass (zero edge oxidation)",`,
  `    trader: "Cannot inspect whether sub-factory actually deleted the coating edge",`,
  `    smallShop: "Manual hand-grinding or skipped deletion — coating corrodes and blackens in 1-2 years",`,
  `  },`,
  `  {`,
  `    factor: "Coating Batch Color Consistency",`,
  `    sincere: "Locks Tier-1 float (CSG / Xinyi / Taiwan Glass) from a single coating campaign across your entire facade elevation",`,
  `    trader: "Sources leftover stock from mixed mills — visible patchwork tint on building facades",`,
  `    smallShop: "Buys small-lot distributor remnants with no batch traceability",`,
  `  },`,
  `  {`,
  `    factor: "Argon Fill & Dual-Seal Integration",`,
  `    sincere: "Tempered Low-E moves directly to our automated 90%+ argon IGU press within hours (prevents open-air silver oxidation)",`,
  `    trader: "Long transport gaps between plants expose soft-coat silver to workshop humidity",`,
  `    smallShop: "Manual gas injection + single-seal butyl that leaks argon and fogs early",`,
  `  },`,
  `  {`,
  `    factor: "Pricing & Documentation",`,
  `    sincere: "Direct Wuhan factory quote in 24h; China 3C, float MTC, and ASTM/EN third-party testing on request",`,
  `    trader: "15%-25% broker markup with opaque lump-sum quotes",`,
  `    smallShop: "No export crating standard or verifiable mill test certificates",`,
  `  },`,
  `];`,
  ``,
  `export default function LowEWhyUsComparison() {`,
  `  return (`,
  `    <section className="py-16 md:py-20 bg-white border-b border-black/5">`,
  `      <div className="max-w-7xl mx-auto px-6 md:px-12">`,
  `        <div className="max-w-3xl mb-8">`,
  `          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">`,
  `            Low-E Processing Control`,
  `          </p>`,
  `          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">`,
  `            Sincere Glass vs. Trading Companies vs. Small Shops on Low-E Processing`,
  `          </h2>`,
  `          <p className="mt-2 text-sm text-brand-muted">`,
  `            Soft-coat Low-E fails when factories cut corners on convection tempering or skip perimeter edge deletion. Here is what actually separates a direct architectural plant.`,
  `          </p>`,
  `        </div>`,
  ``,
  `        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white shadow-sm">`,
  `          <table className="w-full text-left border-collapse min-w-[780px]">`,
  `            <thead>`,
  `              <tr className="border-b border-black/10 text-xs uppercase tracking-wider">`,
  `                <th className="py-4 px-5 font-semibold text-brand-dark bg-brand-lighter/70 w-[20%]">`,
  `                  Critical Process`,
  `                </th>`,
  `                <th className="py-4 px-5 font-bold text-white bg-brand-dark w-[34%]">`,
  `                  Sincere Glass (Direct Factory)`,
  `                </th>`,
  `                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[23%]">`,
  `                  Trading Companies`,
  `                </th>`,
  `                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[23%]">`,
  `                  Small Workshops`,
  `                </th>`,
  `              </tr>`,
  `            </thead>`,
  `            <tbody className="divide-y divide-black/10 text-sm">`,
  `              {LOWE_COMPARISON.map((row) => (`,
  `                <tr key={row.factor}>`,
  `                  <td className="py-4 px-5 font-semibold text-brand-dark bg-brand-lighter/30 align-top">`,
  `                    {row.factor}`,
  `                  </td>`,
  `                  <td className="py-4 px-5 font-medium text-brand-dark bg-emerald-50/40 border-x border-emerald-200/60 align-top">`,
  `                    <span className="text-emerald-700 font-bold mr-1.5">&#10003;</span>`,
  `                    {row.sincere}`,
  `                  </td>`,
  `                  <td className="py-4 px-5 text-brand-muted align-top">{row.trader}</td>`,
  `                  <td className="py-4 px-5 text-brand-muted align-top">{row.smallShop}</td>`,
  `                </tr>`,
  `              ))}`,
  `            </tbody>`,
  `          </table>`,
  `        </div>`,
  `      </div>`,
  `    </section>`,
  `  );`,
  `}`,
  ``,
].join("\n");

// ---------------------------------------------------------------------------
// 3. Patch src/app/products/low-e-glass/page.tsx
// ---------------------------------------------------------------------------
function patchLowEPage() {
  const pagePath = path.join(ROOT, "src", "app", "products", "low-e-glass", "page.tsx");
  if (!fs.existsSync(pagePath)) {
    console.error("[ERROR] Missing src/app/products/low-e-glass/page.tsx");
    process.exit(1);
  }
  let src = fs.readFileSync(pagePath, "utf8");
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  if (src.includes(MARKER)) {
    log("[SKIP] low-e-glass/page.tsx already has " + MARKER);
    return;
  }

  // 3a. Add imports for LowESurfaceSelector and LowEWhyUsComparison
  src = src.replace(
    `import LowEPriceMatrixV4 from "@/components/products/low-e/LowEPriceMatrixV4";`,
    [
      `import LowEPriceMatrixV4 from "@/components/products/low-e/LowEPriceMatrixV4";`,
      `import LowESurfaceSelector from "@/components/products/low-e/LowESurfaceSelector";`,
      `import LowEWhyUsComparison from "@/components/products/low-e/LowEWhyUsComparison";`,
    ].join(eol)
  );

  // 3b. Upgrade metadata with OG images + Twitter summary_large_image
  const metaRe = /openGraph:\s*\{[\s\S]*?\},\s*alternates:\s*makeAlternates\("\/products\/low-e-glass"\),/;
  if (!metaRe.test(src)) {
    console.error("[ERROR] metadata openGraph block not found in low-e-glass/page.tsx");
    process.exit(1);
  }
  const newMeta = [
    `// ${MARKER}`,
    `  openGraph: {`,
    `    title: "Low-E Glass Manufacturer China — Single, Double & Triple Silver | Sincere Glass",`,
    `    description:`,
    `      "Factory-direct soft-coat & hard-coat Low-E glass with in-house convection tempering, automated edge deletion & 90%+ argon IGU sealing. 3C certified.",`,
    `    url: "https://sincereglass.com/products/low-e-glass",`,
    `    type: "website",`,
    `    images: [`,
    `      {`,
    `        url: "${ogImageUrl}",`,
    `        width: 1200,`,
    `        height: 630,`,
    `        alt: "Sincere Glass custom Low-E coated architectural glass panels",`,
    `      },`,
    `    ],`,
    `  },`,
    `  twitter: {`,
    `    card: "summary_large_image",`,
    `    title: "Low-E Glass Manufacturer China — Sincere Glass",`,
    `    description:`,
    `      "Single, Double & Triple Silver Low-E glass processed in-house (convection tempering + automated edge deletion + 90% argon IGU). 24h FOB Wuhan quote.",`,
    `    images: ["${ogImageUrl}"],`,
    `  },`,
    `  alternates: makeAlternates("/products/low-e-glass"),`,
  ].join(eol);
  src = src.replace(metaRe, newMeta);

  // 3c. Mount LowESurfaceSelector + LowEWhyUsComparison right after LowEPriceMatrixV4
  const matrixAnchor = `<LowEPriceMatrixV4 />`;
  if (!src.includes(matrixAnchor)) {
    console.error("[ERROR] <LowEPriceMatrixV4 /> anchor not found");
    process.exit(1);
  }
  src = src.replace(
    matrixAnchor,
    [
      `<LowEPriceMatrixV4 />`,
      ``,
      `        {/* Interactive Surface #2 vs #3 Climate Decision Tool */}`,
      `        <LowESurfaceSelector />`,
      ``,
      `        {/* Low-E Specific Process Comparison: Sincere vs. Traders vs. Small Shops */}`,
      `        <LowEWhyUsComparison />`,
    ].join(eol)
  );

  writeWithBackup(pagePath, src);
}

log("=== Running " + MARKER + " ===");
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "low-e", "LowESurfaceSelector.tsx"),
  SURFACE_SELECTOR
);
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "low-e", "LowEWhyUsComparison.tsx"),
  LOWE_WHY_US
);
patchLowEPage();
log("=== Done ===");