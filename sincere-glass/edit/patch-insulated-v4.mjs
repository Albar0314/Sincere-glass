#!/usr/bin/env node
/**
 * Sincere Glass - Insulated Glass (IGU) Product Page V4 (Conversion + Competitor Comparison + SSOT)
 * Marker: SG-INSULATED-V4-CONVERSION-ENGINE
 *
 * Usage:
 *   node edit\patch-insulated-v4.mjs --dry-run
 *   node edit\patch-insulated-v4.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-INSULATED-V4-CONVERSION-ENGINE";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(absPath, content) {
  if (DRY_RUN) {
    log("[WOULD WRITE] " + path.relative(ROOT, absPath));
    return;
  }
  if (fs.existsSync(absPath)) {
    const bak = absPath + ".v1.bak";
    if (!fs.existsSync(bak)) {
      fs.copyFileSync(absPath, bak);
    }
  }
  fs.writeFileSync(absPath, content, "utf8");
  log("[WRITTEN] " + path.relative(ROOT, absPath));
}

// ---------------------------------------------------------------------------
// 1. Create src/components/products/insulated/IGUHeroV4.tsx
// ---------------------------------------------------------------------------
const HERO_V4 = `"use client";
// ${MARKER}
import { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

const CONFIGS = [
  { id: "6+12+6-clear", label: "6T+12A+6T Clear", baseLow: 36, baseHigh: 44, uVal: "2.6 W/m2K" },
  { id: "6+12+6-lowe", label: "6T+12Ar+6T Low-E", baseLow: 48, baseHigh: 58, uVal: "1.6 W/m2K" },
  { id: "8+16+8-lowe", label: "8T+16Ar+8T Low-E", baseLow: 58, baseHigh: 70, uVal: "1.5 W/m2K" },
  { id: "triple-lowe", label: "Triple Pane Low-E", baseLow: 76, baseHigh: 94, uVal: "0.9-1.1 W/m2K" },
  { id: "lami-igu", label: "Laminated + IGU", baseLow: 68, baseHigh: 86, uVal: "1.6 W/m2K" },
];

const SPACERS = [
  { id: "alu-air", label: "Aluminum + Air", add: 0 },
  { id: "alu-argon", label: "Aluminum + 90% Argon", add: 3 },
  { id: "warm-argon", label: "Warm Edge + 90% Argon", add: 7 },
];

const VOLUMES = [
  { id: "100-300", label: "100-300 m2" },
  { id: "300-1000", label: "300-1,000 m2" },
  { id: "1000+", label: "1,000+ m2" },
  { id: "sample", label: "Need Sample First" },
];

const KEY_METRICS = [
  { label: "Spacer Widths", value: "6 - 20 mm" },
  { label: "Gas Fill Line", value: "90%+ Auto Argon" },
  { label: "Standard MOQ", value: "100 m2" },
  { label: "Lead Time", value: "10 - 18 Days" },
];

export default function IGUHeroV4() {
  const { openQuote } = useQuote();
  const [config, setConfig] = useState(CONFIGS[1]);
  const [spacer, setSpacer] = useState(SPACERS[1]);
  const [volume, setVolume] = useState(VOLUMES[0]);

  const estLow = config.baseLow + spacer.add;
  const estHigh = config.baseHigh + spacer.add;

  const specSummary =
    "Insulated Glass (IGU) Spec Request: " +
    config.label +
    " | Spacer/Gas: " +
    spacer.label +
    " | Est. Quantity: " +
    volume.label +
    ". Please send itemized EXW/FOB Wuhan factory quote and lead time.";

  const waUrl =
    "https://wa.me/8613487671210?text=" + encodeURIComponent(specSummary);

  return (
    <section className="relative bg-brand-dark text-white pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Factory Positioning + Hard Specs */}
          <div className="lg:col-span-7 pt-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-5">
              Factory Direct &middot; 20,000 m&sup2; Wuhan &amp; Honghu Plants &middot; 2 Automated IG Lines
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Custom Insulated Glass Units (Double &amp; Triple IGU)
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Dual-seal insulated glass (PIB primary + structural silicone secondary) with automated online argon gas filling (90%+ fill consistency) and U-values down to 1.4 W/m&sup2;&middot;K. China 3C (GB/T 11944) certified, fabricated to ASTM E2190 &amp; EN 1279 standards.
            </p>

            {/* 4-Metric Buyer Snapshot */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KEY_METRICS.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg bg-white/5 border border-white/10 px-3.5 py-3"
                >
                  <div className="text-[11px] uppercase tracking-wider text-white/55">
                    {m.label}
                  </div>
                  <div className="mt-1 font-display text-sm sm:text-base font-bold text-brand-accent">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Proof Bullets */}
            <ul className="mt-7 space-y-2.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Automated Online Argon Filling:</strong> Consistent 90%+ gas fill inside the press &mdash; not manual hole-drilling that leaks within years.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">20+ Year Dual-Seal Durability:</strong> Continuous bent aluminum or warm-edge spacers sealed with PIB butyl + structural silicone to prevent condensation.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Full In-House Integration:</strong> Cutting, edging, tempering, Low-E edge deletion, lamination, and IGU sealing all completed under one roof.
                </span>
              </li>
            </ul>
          </div>

          {/* Right: 3-Step Instant IGU Spec & Quote Builder Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-brand-dark p-6 sm:p-7 shadow-2xl border border-white/15">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                    Instant IGU Configurator
                  </div>
                  <h2 className="font-display text-lg font-bold text-brand-dark mt-0.5">
                    Get a 24h Factory Quote
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">
                  Direct Factory
                </span>
              </div>

              {/* Step 1: Configuration */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  1. Select IGU Build-Up
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {CONFIGS.map((item) => {
                    const active = config.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setConfig(item)}
                        className={
                          "px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " +
                          (active
                            ? "bg-brand-dark text-white border-brand-dark"
                            : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")
                        }
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Spacer & Gas */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  2. Select Spacer &amp; Gas Fill
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {SPACERS.map((item) => {
                    const active = spacer.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSpacer(item)}
                        className={
                          "px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " +
                          (active
                            ? "bg-brand-dark text-white border-brand-dark"
                            : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")
                        }
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Order Volume */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  3. Estimated Project Area
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {VOLUMES.map((item) => {
                    const active = volume.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setVolume(item)}
                        className={
                          "px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " +
                          (active
                            ? "bg-brand-dark text-white border-brand-dark"
                            : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")
                        }
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Indicative Price Strip */}
              <div className="mt-5 rounded-xl bg-brand-lighter p-3.5 border border-black/5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-brand-muted font-medium">
                    Indicative FOB Wuhan
                  </div>
                  <div className="font-display text-lg font-bold text-brand-dark">
                    \${estLow} &ndash; \${estHigh} / m&sup2;
                  </div>
                </div>
                <div className="text-right text-[11px] text-brand-muted leading-tight">
                  Target U-value: {config.uVal}<br />
                  Subject to formal RFQ
                </div>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => openQuote("Insulated Glass", specSummary)}
                  className="w-full py-3.5 px-5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer shadow-sm"
                >
                  Get 24h Factory Quote for This Spec &rarr;
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 px-5 border border-black/15 hover:border-brand-dark text-brand-dark font-semibold text-sm rounded-lg transition-colors text-center"
                >
                  WhatsApp This Spec Directly
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`;

// ---------------------------------------------------------------------------
// 2. Create src/components/products/insulated/IGUPriceMatrixV4.tsx
// ---------------------------------------------------------------------------
const PRICE_MATRIX_V4 = `"use client";
// ${MARKER}
import { useQuote } from "@/lib/QuoteContext";

const IGU_ROWS = [
  {
    spec: "6T + 12Ar + 6T (Clear Float)",
    uVal: "2.6 W/m2K",
    shgc: "0.70",
    use: "Standard commercial windows, interior partitions",
    price: "$36 - $44 / m2",
    lead: "10-18 days",
  },
  {
    spec: "6T + 12Ar + 6T (Single-Silver Low-E #2)",
    uVal: "1.6 W/m2K",
    shgc: "0.38 - 0.45",
    use: "Energy-efficient facades, mixed-climate offices",
    price: "$48 - $58 / m2",
    lead: "10-18 days",
  },
  {
    spec: "6T + 12Ar + 6T (Double-Silver Low-E #2)",
    uVal: "1.4 W/m2K",
    shgc: "0.24 - 0.32",
    use: "Hot-climate curtain walls, high solar control",
    price: "$54 - $66 / m2",
    lead: "12-18 days",
  },
  {
    spec: "8T + 16Ar + 8T (Low-E + Warm Edge)",
    uVal: "1.4 W/m2K",
    shgc: "0.28 - 0.38",
    use: "High-wind-load towers, large-format glazing",
    price: "$62 - $76 / m2",
    lead: "15-22 days",
  },
  {
    spec: "6T + 12Ar + 6T + 12Ar + 6T (Triple Low-E)",
    uVal: "0.9 - 1.1 W/m2K",
    shgc: "0.25 - 0.35",
    use: "Cold climates (IECC Zones 5-8), Passive House",
    price: "$78 - $96 / m2",
    lead: "18-25 days",
  },
  {
    spec: "6+0.76PVB+6 + 16Ar + 8T Low-E (Acoustic IGU)",
    uVal: "1.5 W/m2K",
    shgc: "0.30 - 0.40",
    use: "Airports, hotels, highway-facing facades (STC 42+)",
    price: "$72 - $90 / m2",
    lead: "18-25 days",
  },
];

export default function IGUPriceMatrixV4() {
  const { openQuote } = useQuote();

  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
              2026 Factory Reference Matrix
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
              Insulated Glass Configurations, Thermal Data &amp; Indicative FOB Pricing
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Compare center-of-glass thermal performance and indicative 2026 FOB Wuhan pricing. Click any row to pre-fill your RFQ with exact specs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuote("Insulated Glass")}
            className="self-start md:self-auto px-5 py-2.5 bg-brand-dark hover:bg-brand-dark/90 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
          >
            Request Custom IGU Spec
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-brand-dark text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">IGU Configuration</th>
                <th className="py-3.5 px-4 font-semibold">U-Value</th>
                <th className="py-3.5 px-4 font-semibold">SHGC</th>
                <th className="py-3.5 px-4 font-semibold">Best For</th>
                <th className="py-3.5 px-4 font-semibold">Indicative FOB Wuhan</th>
                <th className="py-3.5 px-4 font-semibold">Lead Time</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {IGU_ROWS.map((row) => (
                <tr key={row.spec} className="hover:bg-brand-lighter/60 transition-colors">
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">
                    {row.spec}
                  </td>
                  <td className="py-4 px-4 font-medium text-brand-dark whitespace-nowrap">
                    {row.uVal}
                  </td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">
                    {row.shgc}
                  </td>
                  <td className="py-4 px-4 text-brand-muted">{row.use}</td>
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">
                    {row.price}
                  </td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">
                    {row.lead}
                  </td>
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        openQuote(
                          "Insulated Glass",
                          "Requesting factory quote for IGU: " +
                            row.spec +
                            " (U-value " +
                            row.uVal +
                            ", SHGC " +
                            row.shgc +
                            "). Indicative ref: " +
                            row.price +
                            "."
                        )
                      }
                      className="px-3.5 py-1.5 rounded-md bg-brand-accent/15 hover:bg-brand-accent text-brand-dark font-semibold text-xs transition-colors cursor-pointer"
                    >
                      Quote Spec &rarr;
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-brand-muted">
          * 2026 reference pricing, FOB Wuhan factory, standard rectangular panels (&le;2.4 m &times; 3.6 m), MOQ 100 m&sup2;. Subject to formal quotation based on exact sizes, Low-E coating brand, low-iron upgrade, and order volume.
        </p>
      </div>
    </section>
  );
}
`;

// ---------------------------------------------------------------------------
// 3. Create src/components/products/insulated/IGUWhyUsComparison.tsx
// ---------------------------------------------------------------------------
const WHY_US_COMPARISON = `// ${MARKER}
const COMPARISON_ROWS = [
  {
    factor: "Argon Gas Filling",
    sincere: "Automated online press-filling (90%+ fill consistency)",
    trader: "Unknown; cannot verify actual factory gas fill",
    smallShop: "Manual hole-drilling & injection (high leak rate)",
  },
  {
    factor: "Edge Seal System",
    sincere: "True dual-seal (PIB primary + structural silicone secondary, 20+ yr design life)",
    trader: "Depends on whichever sub-factory quotes cheapest",
    smallShop: "Single-seal or cheap polysulfide (condensation risk in 3-5 yrs)",
  },
  {
    factor: "In-House Tempering & Low-E",
    sincere: "100% in-house cutting, edging, tempering, edge-deletion & IGU sealing",
    trader: "Outsources to 2-3 plants; 15%-25% middleman markup",
    smallShop: "Buys tempered lites externally; color & bow mismatch",
  },
  {
    factor: "Oversized / Jumbo Capacity",
    sincere: "20,000 m2 dual plants; 3.3 m x 15 m furnaces & ultra-large IG line",
    trader: "Splits large orders across multiple vendors",
    smallShop: "Capped at standard residential window sizes",
  },
  {
    factor: "Export Crating & Breakage",
    sincere: "Fumigation-free plywood crates, interleaving paper, 20GP/40HQ/OT engineering",
    trader: "Basic standard crating; slow claims handling",
    smallShop: "Domestic A-frames only; not ocean-freight ready",
  },
  {
    factor: "QC & Traceability",
    sincere: "China 3C (GB/T 11944), float MTC, batch inspection & live factory video",
    trader: "Generic PDF certificates; no direct floor access",
    smallShop: "Minimal documentation; no third-party test support",
  },
];

export default function IGUWhyUsComparison() {
  return (
    <section className="py-16 md:py-20 bg-brand-lighter border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Direct Factory Advantage
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Why Source IGUs from Sincere Glass vs. Trading Companies &amp; Small Shops
          </h2>
          <p className="mt-2 text-sm text-brand-muted">
            Most IGU seal failures (fogging, argon loss, thermal stress cracks) happen because buyers cannot see how the unit was sealed. Here is the exact difference.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-black/10 text-xs uppercase tracking-wider">
                <th className="py-4 px-5 font-semibold text-brand-dark bg-brand-lighter/70 w-[20%]">
                  Procurement Factor
                </th>
                <th className="py-4 px-5 font-bold text-white bg-brand-dark w-[32%]">
                  Sincere Glass (Direct Factory)
                </th>
                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[24%]">
                  Trading Companies / Brokers
                </th>
                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[24%]">
                  Small Local Workshops
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.factor}>
                  <td className="py-4 px-5 font-semibold text-brand-dark bg-brand-lighter/30">
                    {row.factor}
                  </td>
                  <td className="py-4 px-5 font-medium text-brand-dark bg-emerald-50/40 border-x border-emerald-200/60">
                    <span className="text-emerald-700 font-bold mr-1.5">&#10003;</span>
                    {row.sincere}
                  </td>
                  <td className="py-4 px-5 text-brand-muted">{row.trader}</td>
                  <td className="py-4 px-5 text-brand-muted">{row.smallShop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
`;

// ---------------------------------------------------------------------------
// 4. Create src/components/products/insulated/IGUSpecTableV4.tsx
// ---------------------------------------------------------------------------
const SPEC_TABLE_V4 = `// ${MARKER}
const SPEC_DATA = [
  { param: "Unit Structure", value: "Double-glazed (2-ply), Triple-glazed (3-ply), Laminated-IGU, Stepped-edge structural IGU" },
  { param: "Glass Substrates", value: "Clear float, Ultra-clear low-iron (Fe2O3 < 0.01%), Soft/Hard-coat Low-E, Tinted, Reflective, Ceramic Frit" },
  { param: "Pane Thickness", value: "4 mm, 5 mm, 6 mm, 8 mm, 10 mm, 12 mm (annealed, heat-strengthened, or tempered)" },
  { param: "Spacer Widths & Types", value: "6 mm, 9 mm, 12 mm, 15 mm, 20 mm — Continuous bent aluminum or Warm-Edge spacer" },
  { param: "Gas Fill Options", value: "Dehydrated Air or Automated Online Argon (90%+ fill rate consistency)" },
  { param: "Sealing System", value: "Dual-seal: Primary Polyisobutylene (PIB) + Secondary Structural Silicone (20+ year design life)" },
  { param: "Thermal Performance (U-Value)", value: "1.4 - 2.8 W/m2K (Double IGU); down to 0.9 - 1.1 W/m2K (Triple Low-E Argon)" },
  { param: "Shading Coefficient / SHGC", value: "0.22 - 0.49 (configurable by Low-E coating & tint selection)" },
  { param: "Wind Pressure Resistance", value: "Up to 1.5x single-pane glass of equivalent thickness" },
  { param: "Standards & Certifications", value: "China 3C (GB/T 11944-2012), aligned with ASTM E2190 & EN 1279; float MTC provided" },
  { param: "MOQ & Production Lead Time", value: "MOQ 100 m2 (stock) / 200-500 m2 (triple/jumbo); 10-18 working days standard, 18-25 days oversized/Low-E" },
];

export default function IGUSpecTableV4() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Technical Data Sheet
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Insulated Glass Unit (IGU) Specification Summary
          </h2>
        </div>

        <div className="overflow-hidden rounded-xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse">
            <tbody className="divide-y divide-black/10 text-sm">
              {SPEC_DATA.map((row, idx) => (
                <tr key={row.param} className={idx % 2 === 0 ? "bg-brand-lighter/40" : "bg-white"}>
                  <th className="py-3.5 px-5 font-semibold text-brand-dark w-1/3 align-top">
                    {row.param}
                  </th>
                  <td className="py-3.5 px-5 text-brand-muted leading-relaxed">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
`;

// ---------------------------------------------------------------------------
// 5. Create src/components/products/insulated/IGUMobileStickyCTA.tsx
// ---------------------------------------------------------------------------
const MOBILE_STICKY_IGU = `"use client";
// ${MARKER}
import { useQuote } from "@/lib/QuoteContext";

export default function IGUMobileStickyCTA() {
  const { openQuote } = useQuote();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-brand-dark/95 backdrop-blur border-t border-white/15 px-4 py-3 flex items-center gap-3 shadow-2xl">
      <a
        href="https://wa.me/8613487671210?text=Hi%2C%20I%20need%20a%20factory%20quote%20for%20insulated%20glass%20units%20(IGU)."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-2.5 px-3 rounded-lg border border-white/25 text-white text-xs font-semibold text-center"
      >
        WhatsApp Specs
      </a>
      <button
        type="button"
        onClick={() => openQuote("Insulated Glass")}
        className="flex-[1.3] py-2.5 px-3 rounded-lg bg-brand-accent text-brand-dark text-xs font-bold text-center cursor-pointer"
      >
        Get 24h Factory Quote
      </button>
    </div>
  );
}
`;

// ---------------------------------------------------------------------------
// 6. Rewrite src/app/products/insulated-glass/page.tsx (Server Component + V4)
// ---------------------------------------------------------------------------
const PAGE_V4 = `// ${MARKER}
import { Metadata } from "next";
import QuoteButton from "@/components/products/QuoteButton";
import Link from "@/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import { makeAlternates } from "@/lib/i18n";
import IGUHeroV4 from "@/components/products/insulated/IGUHeroV4";
import IGUPriceMatrixV4 from "@/components/products/insulated/IGUPriceMatrixV4";
import IGUWhyUsComparison from "@/components/products/insulated/IGUWhyUsComparison";
import IGUSpecTableV4 from "@/components/products/insulated/IGUSpecTableV4";
import IGUMobileStickyCTA from "@/components/products/insulated/IGUMobileStickyCTA";
import InsulatedApplications from "@/components/products/insulated/InsulatedApplications";
import InsulatedFAQ from "@/components/products/insulated/InsulatedFAQ";
import ProductEquipmentShowcase from "@/components/ProductEquipmentShowcase";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";

export const metadata: Metadata = {
  title: "Insulated Glass (IGU) Manufacturer China — Automated Argon Fill & Dual Seal",
  description:
    "Factory-direct double & triple insulated glass units (IGU) from Wuhan, China. Automated 90%+ argon fill, PIB + silicone dual seal, U-value 1.4-2.8 W/m2K, MOQ 100 m2, 3C certified.",
  openGraph: {
    title: "Insulated Glass (IGU) Manufacturer — Sincere Glass",
    description:
      "Dual-seal insulated glass units with automated argon fill and Low-E options. 10-18 day lead time, 3C certified, factory direct.",
    url: "https://sincereglass.com/products/insulated-glass",
    images: [{ url: "https://sincereglass.com/images/products/insulated.jpg" }],
  },
  alternates: makeAlternates("/products/insulated-glass"),
};

const faqItems = [
  {
    q: "What is the MOQ and lead time for custom insulated glass (IGU) orders?",
    a: "Standard MOQ is 100 m2 for common double-glazed builds (such as 6T+12Ar+6T) and 200-500 m2 for triple-pane, special Low-E coatings, or oversized units. Standard lead time is 10-18 working days; oversized or triple-glazed Low-E batches take 18-25 working days EXW/FOB Wuhan.",
  },
  {
    q: "How do you guarantee argon gas fill rates and prevent fogging over time?",
    a: "Our Honghu & Wuhan facilities operate two insulating glass lines, including an automated online argon-filling press that maintains 90%+ fill consistency. Every unit uses a true dual-seal system (PIB primary moisture barrier + structural silicone secondary seal) designed for 20+ years of condensation-free service.",
  },
  {
    q: "What spacer widths and warm-edge options do you manufacture?",
    a: "We produce IGUs with 6mm, 9mm, 12mm, 15mm, and 20mm cavity widths using continuous bent aluminum or warm-edge spacers filled with 3A molecular sieve desiccant. For most Low-E double units, 12mm or 16mm argon cavities deliver the optimal thermal U-value.",
  },
  {
    q: "Can you combine Low-E coatings, low-iron glass, and laminated lites in one IGU?",
    a: "Yes. Because we run cutting, tempering, lamination, and IGU sealing in-house across our 20,000 m2 facilities, we regularly build hybrid assemblies such as low-iron outboard + Low-E #2, or acoustic laminated + argon cavity + tempered inner lite for high-STC curtain walls.",
  },
  {
    q: "How are insulated glass units packed for ocean freight?",
    a: "Export IGUs are packed in fumigation-free plywood crates with interleaving paper, corner guards, and steel-strapped A-frame blocking engineered for 20ft GP, 40ft HQ, or Open-Top containers. Standard container-friendly dimensions stay within 2.4 m x 3.6 m to avoid open-top surcharges.",
  },
  {
    q: "What details do you need for a 24-hour IGU factory quotation?",
    a: "Send your build-up (glass thicknesses, Low-E or clear, spacer width, air vs. argon), panel dimensions and quantities, structural silicone vs. standard seal requirement, and destination port. We reply within 24 hours with itemized EXW/FOB Wuhan pricing.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Architectural Glass Manufacturing",
  name: "Insulated Glass Unit (IGU)",
  description:
    "Energy-efficient double and triple insulated glass units with automated argon gas fill and dual-seal technology. 3C certified.",
  image: "https://sincereglass.com/images/products/insulated.jpg",
  category: "Architectural Glass",
  provider: {
    "@type": "Organization",
    name: "Sincere Glass",
    url: "https://sincereglass.com",
  },
  areaServed: {
    "@type": "Place",
    name: "Worldwide",
  },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Architects, Contractors, Facade Engineers, Glass Importers",
  },
};

const otherProducts = products.filter((p) => p.slug !== "insulated-glass");

export default function InsulatedGlassPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <main className="pb-20 md:pb-0">
        {/* 1. V4 Conversion Hero with 3-Step Instant IGU Configurator */}
        <IGUHeroV4 />

        {/* 2. Indicative FOB Pricing & Thermal Performance Matrix */}
        <IGUPriceMatrixV4 />

        {/* 3. Why Sincere Glass vs. Traders & Small Shops */}
        <IGUWhyUsComparison />

        {/* 4. Parseable Technical Specification Table + Free Building Codes PDF */}
        <IGUSpecTableV4 />

        <section className="py-10 bg-brand-lighter border-b border-black/5">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="rounded-2xl bg-brand-dark text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                  Free Specifier Resource (11-Page PDF)
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Comparing US IBC, EU EN 1279 &amp; China GB Glazing Codes?
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Download our 11-page Global Architectural Glass Building Codes Comparison PDF covering thermal, safety, and certification standards &mdash; instant download, no signup.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a
                  href="/downloads/glass-building-codes-comparison.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-white hover:bg-white/90 text-brand-dark font-semibold text-sm rounded-lg transition-colors"
                >
                  Download Free PDF &darr;
                </a>
                <QuoteButton
                  product="Insulated Glass"
                  label="Ask an Engineer"
                  className="px-5 py-3 border border-white/25 hover:border-brand-accent text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Factory Proof — Automated IGU Production & Vacuum Lifter Footage */}
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Factory Footage
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Dual-Seal IGU Production Line &amp; Automated Argon Fill
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Automated spacer bending, desiccant filling, and online argon injection &mdash; 90%+ fill rate consistency.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed
                videoId="qcSV4WG8nL0"
                title="Dual-seal IGU production line"
                aspectRatio="16/9"
                autoLoad
              />
              <VideoSchema
                videoId="qcSV4WG8nL0"
                name="Dual-seal insulated glass production line"
                description="Insulated glass unit assembly on the dual-seal production line at Sincere Glass Wuhan."
                uploadDate="2026-11-03"
                duration="PT20S"
              />
            </div>

            <div className="mt-10">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Finished IGU Handling
              </p>
              <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2">
                Vacuum Lifter Loading onto A-Frame Transport Racks
              </h3>
              <p className="mb-4 text-sm text-white/60">
                Overhead vacuum lifter transferring finished insulated glass units onto steel A-frame transport racks.
              </p>
              <div className="rounded-xl overflow-hidden">
                <YouTubeEmbed
                  videoId="aKs0cPhugtk"
                  title="Vacuum lifter handling insulated glass onto transport A-frame"
                  aspectRatio="16/9"
                />
                <VideoSchema
                  videoId="aKs0cPhugtk"
                  name="Vacuum lifter handling insulated glass onto transport A-frame"
                  description="Overhead vacuum lifter transferring finished large-format insulated glass units onto steel A-frame transport racks at Sincere Glass Wuhan."
                  uploadDate="2026-12-01"
                  duration="PT22S"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 bg-brand-lighter">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase
              categoryKey="insulating"
              heading="Dual-seal IGU assembly, automated argon fill"
              tagline="Two IG lines including one ultra-large automatic argon-fill unit."
            />
          </div>
        </section>

        {/* 6. Architectural Applications + Technical Reading Strip */}
        <InsulatedApplications />

        <div className="bg-white border-y border-black/5 py-6">
          <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-brand-muted">
            <span>Need deeper thermal modeling or spacer comparisons?</span>
            <div className="flex flex-wrap gap-4 font-medium">
              <Link
                href="/blog/insulated-glass-complete-guide"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                IGU Complete Guide &rarr;
              </Link>
              <Link
                href="/blog/double-pane-vs-triple-pane-glass"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                Double vs. Triple Pane &rarr;
              </Link>
              <Link
                href="/blog/argon-vs-krypton-gas-fill-igu"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                Argon vs. Krypton Fill &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* 7. Buyer-Intent FAQ + Final Conversion CTA */}
        <InsulatedFAQ faqItems={faqItems} />

        <section className="py-20 md:py-24 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">
              24-Hour Factory Response
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Send Your Glazing Schedule for a Direct Wuhan IGU Quote
            </h2>
            <p className="mt-4 text-white/65 text-base sm:text-lg">
              Share your target U-value, SHGC, panel dimensions, and destination port. We respond within 24 hours with itemized EXW/FOB pricing and container loading specs.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteButton product="Insulated Glass" label="Get a Free Factory Quote" />
              <a
                href="https://wa.me/8613487671210?text=Hi%2C%20I%20would%20like%20a%20factory%20quote%20for%20insulated%20glass%20units%20(IGU)."
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 border border-white/25 hover:border-brand-accent text-white font-medium rounded-md transition-colors text-center"
              >
                WhatsApp Engineering Sales
              </a>
              <a
                href="mailto:inquiry@sincereglass.com"
                className="px-7 py-3.5 border border-white/15 hover:border-white/40 text-white/80 font-medium rounded-md transition-colors text-center"
              >
                inquiry@sincereglass.com
              </a>
            </div>
          </div>
        </section>

        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:product-hub */}
        <section className="border-t border-black/5 bg-white py-14">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight">
              Engineering Tools &amp; Deep-Dive Guides
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Model energy payback, plan IGU export containers, and explore thermal performance trade-offs.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link
                href="/tools/triple-pane-roi-calculator"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Triple-Pane ROI Calculator
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Compare double vs. triple IGU payback by IECC climate zone.
                </p>
              </Link>
              <Link
                href="/tools/glass-container-load-calculator"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Container Load Calculator
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Plan IGU thickness, crate spacing, and container utilization.
                </p>
              </Link>
              <Link
                href="/blog/insulated-glass-complete-guide"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Pillar Guide
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Insulated Glass Complete Guide
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Full breakdown of cavity widths, spacers, gas fill, and seals.
                </p>
              </Link>
              <Link
                href="/blog/double-pane-vs-triple-pane-glass"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Comparison
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Double Pane vs. Triple Pane Glass
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  U-factor, weight, framing cost, and when triple glazing pays off.
                </p>
              </Link>
              <Link
                href="/blog/u-factor-and-shgc-explained"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Thermal
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  U-Factor and SHGC Explained
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  How to balance winter heat retention and summer solar control.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="py-16 md:py-24 bg-brand-lighter">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight mb-8">
              Other Architectural Glass Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherProducts.map((p) => (
                <Link
                  key={p.slug}
                  href={"/products/" + p.slug}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-xs text-brand-muted line-clamp-1">
                      {p.tagline}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Sticky Dual-Channel Conversion Bar */}
      <IGUMobileStickyCTA />
    </>
  );
}
`;

// ---------------------------------------------------------------------------
// 7. SSOT Sync: Align 10+10 PVB price in LaminatedHeroV3.tsx to $46-$55
// ---------------------------------------------------------------------------
function syncLaminatedSSOT() {
  const lamHero = path.join(ROOT, "src", "components", "products", "laminated", "LaminatedHeroV3.tsx");
  if (!fs.existsSync(lamHero)) return;
  const src = fs.readFileSync(lamHero, "utf8");
  const updated = src.replace(
    '{ id: "10+10", label: "10+10 mm (21.52)", baseLow: 48, baseHigh: 60 }',
    '{ id: "10+10", label: "10+10 mm (21.52)", baseLow: 46, baseHigh: 55 }'
  );
  if (updated !== src) {
    if (DRY_RUN) {
      log("[WOULD SYNC SSOT] LaminatedHeroV3.tsx (10+10 -> $46-$55)");
    } else {
      fs.writeFileSync(lamHero, updated, "utf8");
      log("[SYNCED SSOT] LaminatedHeroV3.tsx (10+10 -> $46-$55)");
    }
  }
}

log("=== Running " + MARKER + " ===");
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "insulated", "IGUHeroV4.tsx"),
  HERO_V4
);
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "insulated", "IGUPriceMatrixV4.tsx"),
  PRICE_MATRIX_V4
);
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "insulated", "IGUWhyUsComparison.tsx"),
  WHY_US_COMPARISON
);
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "insulated", "IGUSpecTableV4.tsx"),
  SPEC_TABLE_V4
);
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "insulated", "IGUMobileStickyCTA.tsx"),
  MOBILE_STICKY_IGU
);
writeWithBackup(
  path.join(ROOT, "src", "app", "products", "insulated-glass", "page.tsx"),
  PAGE_V4
);
syncLaminatedSSOT();
log("=== Done ===");