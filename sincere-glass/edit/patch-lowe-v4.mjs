#!/usr/bin/env node
/**
 * Sincere Glass - Low-E Glass Product Page V4 + Shared Plain-Spoken WhyWorkWithUs Component
 * Marker: SG-LOWE-V4-CONVERSION-ENGINE
 *
 * Usage:
 *   node edit\patch-lowe-v4.mjs --dry-run
 *   node edit\patch-lowe-v4.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-LOWE-V4-CONVERSION-ENGINE";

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
// 1. Create Shared Component: src/components/products/WhyWorkWithUs.tsx
// ---------------------------------------------------------------------------
const WHY_WORK_WITH_US = `"use client";
// ${MARKER}
import { useQuote } from "@/lib/QuoteContext";

const HEADACHES = [
  {
    headache: "Drawings have a hidden mistake — glass arrives and won't fit.",
    solution:
      "We double-check your drawings before cutting a single pane. If a hole is too close to an edge or a size risks breaking in the furnace, we call it out first — and help tweak panel layouts to cut 8-15% off material waste.",
  },
  {
    headache: "Nobody tells you when you're overpaying for the wrong spec.",
    solution:
      "We tell you where to save money. We'll flag when standard PVB beats SGP, when only the outer pane needs Low-Iron, or how keeping panels under 2.4 x 3.6 m saves you from expensive Open-Top container fees.",
  },
  {
    headache: "You wire a deposit and hear nothing for three weeks.",
    solution:
      "No radio silence. We send real photos and short videos of your glass being tempered, measured, crated, and strapped into the container — before we seal the doors.",
  },
  {
    headache: "Crates show up messy, or one broken pane stalls your crew.",
    solution:
      "Packed by floor or zone so your team unloads in order. Fumigation-free plywood crates with interleaving paper between every lite — plus we remind you to add 2-3% spare panes for critical sizes.",
  },
  {
    headache: "Middlemen blame 'the factory' whenever anything goes wrong.",
    solution:
      "One roof, one team accountable. Cutting, edging, tempering, laminating, and IGU sealing all run inside our 20,000 m2 Wuhan & Honghu plants. No brokers, no finger-pointing.",
  },
  {
    headache: "Vague lump-sum quotes and missing customs paperwork.",
    solution:
      "Clear line-by-line quotes in 24 hours. Glass, CNC holes, crating, and FOB costs broken out clearly. Every order includes China 3C certs, float mill certificates (MTC), and batch QC reports (ASTM/EN third-party tests arranged on request).",
  },
];

export default function WhyWorkWithUs({ product = "" }: { product?: string }) {
  const { openQuote } = useQuote();

  return (
    <section className="py-16 md:py-20 bg-brand-lighter border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-10">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Why Buyers Stick With Us
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Buying glass from China shouldn&apos;t feel like a gamble.
          </h2>
          <p className="mt-3 text-base text-brand-muted leading-relaxed">
            You&apos;re not just buying sheets of glass &mdash; you&apos;re buying a project that stays on schedule. Here is how we save you the usual headaches.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-black/10 text-xs uppercase tracking-wider">
                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[38%]">
                  The Usual Headache
                </th>
                <th className="py-4 px-5 font-bold text-white bg-brand-dark w-[62%]">
                  How Sincere Glass Handles It
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {HEADACHES.map((item) => (
                <tr key={item.headache}>
                  <td className="py-4 px-5 font-semibold text-brand-dark/80 bg-brand-lighter/25 align-top">
                    <span className="text-rose-600 font-bold mr-1.5">&times;</span>
                    {item.headache}
                  </td>
                  <td className="py-4 px-5 text-brand-dark leading-relaxed bg-emerald-50/30 border-l border-emerald-200/60 align-top">
                    <span className="text-emerald-700 font-bold mr-1.5">&#10003;</span>
                    {item.solution}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 rounded-xl bg-white border border-black/10 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <p className="text-sm font-medium text-brand-dark max-w-2xl">
            Got a glazing schedule or rough CAD? Send it over &mdash; we&apos;ll check manufacturability for free and send a clear EXW/FOB quote within 24 hours.
          </p>
          <button
            type="button"
            onClick={() => openQuote(product)}
            className="flex-shrink-0 px-6 py-3 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer"
          >
            Send Drawings for Free Check &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
`;

// ---------------------------------------------------------------------------
// 2. Create src/components/products/low-e/LowEHeroV4.tsx
// ---------------------------------------------------------------------------
const HERO_V4 = `"use client";
// ${MARKER}
import { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

const COATINGS = [
  { id: "single-silver", label: "Single-Silver Low-E", baseLow: 48, baseHigh: 58, uVal: "1.6 W/m2K", shgc: "0.38-0.45" },
  { id: "double-silver", label: "Double-Silver Low-E", baseLow: 54, baseHigh: 66, uVal: "1.4 W/m2K", shgc: "0.24-0.32" },
  { id: "triple-silver", label: "Triple-Silver Low-E", baseLow: 64, baseHigh: 78, uVal: "1.3 W/m2K", shgc: "0.20-0.27" },
  { id: "hard-coat", label: "Hard-Coat (Pyrolytic)", baseLow: 28, baseHigh: 36, uVal: "3.6 (Mono)", shgc: "0.65-0.72" },
];

const ASSEMBLIES = [
  { id: "6+12+6", label: "6T+12Ar+6T IGU", add: 0 },
  { id: "8+16+8", label: "8T+16Ar+8T IGU", add: 10 },
  { id: "triple", label: "Triple-Pane IGU", add: 26 },
  { id: "lami-igu", label: "Laminated + Low-E IGU", add: 22 },
];

const VOLUMES = [
  { id: "100-300", label: "100-300 m2" },
  { id: "300-1000", label: "300-1,000 m2" },
  { id: "1000+", label: "1,000+ m2" },
  { id: "sample", label: "Need Sample First" },
];

const KEY_METRICS = [
  { label: "U-Value (IGU)", value: "1.3 - 1.6 W/m2K" },
  { label: "Energy Savings", value: "30% - 50%" },
  { label: "Standard MOQ", value: "100 m2" },
  { label: "Lead Time", value: "10 - 18 Days" },
];

export default function LowEHeroV4() {
  const { openQuote } = useQuote();
  const [coating, setCoating] = useState(COATINGS[1]);
  const [assembly, setAssembly] = useState(ASSEMBLIES[0]);
  const [volume, setVolume] = useState(VOLUMES[0]);

  const isMonoHard = coating.id === "hard-coat";
  const estLow = isMonoHard ? coating.baseLow : coating.baseLow + assembly.add;
  const estHigh = isMonoHard ? coating.baseHigh : coating.baseHigh + assembly.add;

  const specSummary =
    "Low-E Glass Spec Request: " +
    coating.label +
    " | Assembly: " +
    (isMonoHard ? "Monolithic / Custom" : assembly.label) +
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
              Factory Direct &middot; In-House Tempering, Edge Deletion &amp; Argon IGU Sealing
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Custom Low-E Coated Glass (Single, Double &amp; Triple Silver)
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              High-performance soft-coat (sputtered) and hard-coat (pyrolytic) Low-E architectural glass processed in-house &mdash; precision edge-deletion, convection tempering, and automated 90%+ argon IGU sealing. China 3C certified, aligned with ASTM E2190 &amp; EN 1279.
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
                  <strong className="text-white">Climate-Matched Coatings:</strong> High-solar-gain Low-E for cold regions (Surface #3) or low-SHGC Double/Triple Silver for hot facades (Surface #2).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Zero Third-Party Handoffs:</strong> Automated Low-E edge deletion, convection tempering, and dual-seal IGU assembly all run under one roof to prevent coating oxidation.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Low-Iron Upgrade Available:</strong> Pair Double-Silver Low-E with ultra-clear low-iron float (Fe2O3 &lt; 0.01%) for neutral, high-VLT facades.
                </span>
              </li>
            </ul>
          </div>

          {/* Right: 3-Step Instant Low-E Configurator */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-brand-dark p-6 sm:p-7 shadow-2xl border border-white/15">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                    Instant Low-E Configurator
                  </div>
                  <h2 className="font-display text-lg font-bold text-brand-dark mt-0.5">
                    Get a 24h Factory Quote
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">
                  Direct Factory
                </span>
              </div>

              {/* Step 1: Coating Type */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  1. Select Low-E Coating
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {COATINGS.map((item) => {
                    const active = coating.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCoating(item)}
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

              {/* Step 2: Assembly */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  2. Select Glazing Assembly
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {ASSEMBLIES.map((item) => {
                    const active = assembly.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setAssembly(item)}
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
                  U: {coating.uVal} | SHGC: {coating.shgc}<br />
                  Subject to formal RFQ
                </div>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => openQuote("Low-E Glass", specSummary)}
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
// 3. Create src/components/products/low-e/LowEPriceMatrixV4.tsx
// ---------------------------------------------------------------------------
const PRICE_MATRIX_V4 = `"use client";
// ${MARKER}
import { useQuote } from "@/lib/QuoteContext";

const LOWE_ROWS = [
  {
    spec: "6T + 12Ar + 6T (Single-Silver Low-E #2)",
    vlt: "70% - 75%",
    uVal: "1.6 W/m2K",
    shgc: "0.38 - 0.45",
    price: "$48 - $58 / m2",
    lead: "10-18 days",
  },
  {
    spec: "6T + 12Ar + 6T (Double-Silver Low-E #2)",
    vlt: "60% - 68%",
    uVal: "1.4 W/m2K",
    shgc: "0.24 - 0.32",
    price: "$54 - $66 / m2",
    lead: "12-18 days",
  },
  {
    spec: "6T + 12Ar + 6T (Triple-Silver Low-E #2)",
    vlt: "50% - 62%",
    uVal: "1.3 W/m2K",
    shgc: "0.20 - 0.27",
    price: "$64 - $78 / m2",
    lead: "15-22 days",
  },
  {
    spec: "8T + 16Ar + 8T (Double-Silver + Warm Edge)",
    vlt: "58% - 66%",
    uVal: "1.4 W/m2K",
    shgc: "0.24 - 0.32",
    price: "$64 - $78 / m2",
    lead: "15-22 days",
  },
  {
    spec: "6T + 12Ar + 6T + 12Ar + 6T (Triple Low-E)",
    vlt: "52% - 60%",
    uVal: "0.9 - 1.1 W/m2K",
    shgc: "0.25 - 0.35",
    price: "$78 - $96 / m2",
    lead: "18-25 days",
  },
  {
    spec: "6mm Monolithic Hard-Coat Low-E (Tempered)",
    vlt: "78% - 82%",
    uVal: "3.6 W/m2K",
    shgc: "0.65 - 0.72",
    price: "$28 - $36 / m2",
    lead: "10-15 days",
  },
];

export default function LowEPriceMatrixV4() {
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
              Low-E Glass Coatings, Optical/Thermal Data &amp; Indicative FOB Pricing
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Compare VLT, U-value, SHGC, and 2026 FOB Wuhan reference pricing across soft-coat and hard-coat Low-E builds. Click any row to pre-fill your RFQ.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuote("Low-E Glass")}
            className="self-start md:self-auto px-5 py-2.5 bg-brand-dark hover:bg-brand-dark/90 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
          >
            Request Custom Low-E Spec
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-brand-dark text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Low-E Build-Up</th>
                <th className="py-3.5 px-4 font-semibold">VLT</th>
                <th className="py-3.5 px-4 font-semibold">U-Value</th>
                <th className="py-3.5 px-4 font-semibold">SHGC</th>
                <th className="py-3.5 px-4 font-semibold">Indicative FOB Wuhan</th>
                <th className="py-3.5 px-4 font-semibold">Lead Time</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {LOWE_ROWS.map((row) => (
                <tr key={row.spec} className="hover:bg-brand-lighter/60 transition-colors">
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">
                    {row.spec}
                  </td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">{row.vlt}</td>
                  <td className="py-4 px-4 font-medium text-brand-dark whitespace-nowrap">{row.uVal}</td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">{row.shgc}</td>
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">{row.price}</td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">{row.lead}</td>
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        openQuote(
                          "Low-E Glass",
                          "Requesting factory quote for Low-E: " +
                            row.spec +
                            " (VLT " +
                            row.vlt +
                            ", U-value " +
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
          * 2026 reference pricing, FOB Wuhan factory, standard rectangular panels (&le;2.4 m &times; 3.6 m), MOQ 100 m&sup2;. Final quotation depends on coating brand, low-iron substrate, CNC holes, and order volume.
        </p>
      </div>
    </section>
  );
}
`;

// ---------------------------------------------------------------------------
// 4. Create src/components/products/low-e/LowESpecTableV4.tsx
// ---------------------------------------------------------------------------
const SPEC_TABLE_V4 = `// ${MARKER}
const SPEC_DATA = [
  { param: "Coating Technologies", value: "Soft-Coat (Magnetron Sputtered: Single, Double & Triple Silver) and Hard-Coat (Pyrolytic Online)" },
  { param: "Emissivity (e)", value: "0.02 - 0.08 (Soft-Coat) | 0.15 - 0.20 (Hard-Coat) vs. 0.84 for uncoated clear glass" },
  { param: "Coating Placement", value: "Surface #2 (hot/cooling-dominated climates) or Surface #3 (cold/heating-dominated climates) inside sealed IGU" },
  { param: "Substrates & Thicknesses", value: "Clear float, Ultra-clear low-iron (Fe2O3 < 0.01%), Tinted (Grey, Blue, Green, Bronze); 4 mm to 12 mm" },
  { param: "Edge Deletion", value: "Automated perimeter coating removal prior to PIB/silicone IGU sealing to prevent edge corrosion" },
  { param: "Thermal & Solar Range", value: "U-value 0.9 - 1.6 W/m2K (IGU); SHGC 0.20 - 0.45; UV rejection 75% - 95% (99%+ with laminated ply)" },
  { param: "Max Processing Size", value: "Up to 3.3 m x 15 m tempering envelope; standard ocean-freight economical size <= 2.4 m x 3.6 m" },
  { param: "Standards & Certifications", value: "China 3C (GB 15763 / GB/T 11944), aligned with ASTM E2190 & EN 1279; float MTC & batch QC included" },
  { param: "MOQ & Lead Time", value: "MOQ 100 m2 (standard) / 200-500 m2 (triple-silver or jumbo); 10-18 working days standard, 18-25 days oversized" },
];

export default function LowESpecTableV4() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Technical Data Sheet
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Low-E Coated Glass Specification Summary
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
// 5. Create src/components/products/low-e/LowEMobileStickyCTA.tsx
// ---------------------------------------------------------------------------
const MOBILE_STICKY_LOWE = `"use client";
// ${MARKER}
import { useQuote } from "@/lib/QuoteContext";

export default function LowEMobileStickyCTA() {
  const { openQuote } = useQuote();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-brand-dark/95 backdrop-blur border-t border-white/15 px-4 py-3 flex items-center gap-3 shadow-2xl">
      <a
        href="https://wa.me/8613487671210?text=Hi%2C%20I%20need%20a%20factory%20quote%20for%20Low-E%20coated%20glass."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-2.5 px-3 rounded-lg border border-white/25 text-white text-xs font-semibold text-center"
      >
        WhatsApp Specs
      </a>
      <button
        type="button"
        onClick={() => openQuote("Low-E Glass")}
        className="flex-[1.3] py-2.5 px-3 rounded-lg bg-brand-accent text-brand-dark text-xs font-bold text-center cursor-pointer"
      >
        Get 24h Factory Quote
      </button>
    </div>
  );
}
`;

// ---------------------------------------------------------------------------
// 6. Rewrite src/app/products/low-e-glass/page.tsx (V4 Conversion Flow)
// ---------------------------------------------------------------------------
const PAGE_V4 = `// ${MARKER}
import { Metadata } from "next";
import QuoteButton from "@/components/products/QuoteButton";
import WhyWorkWithUs from "@/components/products/WhyWorkWithUs";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";
import Link from "@/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import LowEHeroV4 from "@/components/products/low-e/LowEHeroV4";
import LowEPriceMatrixV4 from "@/components/products/low-e/LowEPriceMatrixV4";
import LowESpecTableV4 from "@/components/products/low-e/LowESpecTableV4";
import LowEMobileStickyCTA from "@/components/products/low-e/LowEMobileStickyCTA";
import LowEApps from "@/components/products/low-e/LowEApps";
import LowEFAQ from "@/components/products/low-e/LowEFAQ";
import ProductEquipmentShowcase from "@/components/ProductEquipmentShowcase";
import { makeAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Low-E Glass Manufacturer China — Energy-Efficient Coated Glass",
  description:
    "Custom Low-E glass from China. Soft-coat (Single/Double/Triple Silver) & hard-coat options, 30-50% energy savings, U-value down to 1.3 W/m2K, MOQ 100 m2, 3C certified.",
  openGraph: {
    title: "Low-E Glass Manufacturer — Sincere Glass",
    description:
      "Energy-efficient Low-E coated glass. Reflects heat, transmits light. 3C certified, factory direct.",
    url: "https://sincereglass.com/products/low-e-glass",
  },
  alternates: makeAlternates("/products/low-e-glass"),
};

const faqItems = [
  {
    q: "What is the MOQ and lead time for custom Low-E glass orders?",
    a: "Standard MOQ is 100 m2 for common single-silver or double-silver Low-E IGUs and 200-500 m2 for triple-silver, custom tints, or oversized panels. Standard production lead time is 10-18 working days; oversized or triple-pane Low-E orders take 18-25 working days EXW/FOB Wuhan.",
  },
  {
    q: "Should I specify soft-coat or hard-coat Low-E for my project?",
    a: "For 90% of commercial facades and residential windows, soft-coat (sputtered) Low-E sealed inside an argon IGU delivers far better U-values (1.3-1.6 W/m2K) and solar control (SHGC 0.20-0.45). Hard-coat (pyrolytic) Low-E is only needed when the glass must be used as a single monolithic pane or bent after coating.",
  },
  {
    q: "Should the Low-E coating go on Surface #2 or Surface #3?",
    a: "Put Low-E on Surface #2 (inner face of the outer pane) in hot or mixed climates to block summer solar heat gain before it enters the building. Put it on Surface #3 (outer face of the inner pane) in cold, heating-dominated climates to maximize passive winter solar gain while keeping indoor heat inside.",
  },
  {
    q: "How do you prevent Low-E coating oxidation or edge failure?",
    a: "Soft-coat Low-E contains microscopic silver layers that oxidize if exposed to moisture. In our Wuhan plant, we run automated perimeter edge deletion before dual-seal PIB + structural silicone IGU assembly so the coating is permanently sealed inside a dry argon cavity.",
  },
  {
    q: "Can you temper Low-E glass and match color across batches?",
    a: "Yes. We source temperable Low-E jumbo sheets from Tier-1 Chinese float mills (CSG, Xinyi, Taiwan Glass) from the same coating run, then cut, edge, temper, and seal in-house on our convection furnaces to maintain uniform exterior reflectance and color consistency.",
  },
  {
    q: "What details do you need for a 24-hour Low-E factory quote?",
    a: "Send your target U-value and SHGC (or coating preference: Single/Double/Triple Silver), glass build-up (e.g., 6T+12Ar+6T), panel dimensions and quantities, and destination port. We check manufacturability and reply within 24 hours with itemized EXW/FOB Wuhan pricing.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Architectural Glass Manufacturing",
  name: "Low-E Glass",
  description:
    "Energy-efficient low-emissivity coated glass (Single, Double & Triple Silver soft-coat and hard-coat). Reflects heat, transmits light.",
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

const otherProducts = products.filter((p) => p.slug !== "low-e-glass").slice(0, 3);

export default function LowEGlassPage() {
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
        {/* 1. V4 Conversion Hero with 3-Step Instant Low-E Configurator */}
        <LowEHeroV4 />

        {/* 2. Indicative FOB Pricing & Optical/Thermal Matrix */}
        <LowEPriceMatrixV4 />

        {/* 3. Plain-Spoken Service & Headache-Prevention Matrix */}
        <WhyWorkWithUs product="Low-E Glass" />

        {/* 4. Parseable Technical Specification Table + Free Building Codes PDF */}
        <LowESpecTableV4 />

        <section className="py-10 bg-brand-lighter border-b border-black/5">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="rounded-2xl bg-brand-dark text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                  Free Specifier Resource (11-Page PDF)
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Still Checking IECC, EN 1279 or GB Energy Codes?
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Download our 11-page Global Architectural Glass Building Codes Comparison PDF &mdash; instant download, no signup required.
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
                  product="Low-E Glass"
                  label="Ask an Engineer"
                  className="px-5 py-3 border border-white/25 hover:border-brand-accent text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Factory Proof — Equipment + Warehouse & Dispatch Footage */}
        <section className="py-10 bg-brand-lighter">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase
              categoryKey="tempering"
              heading="Low-E panels tempered in-house, no third-party handoff"
              tagline="Coated glass arrives at our Wuhan plant and is cut, edged, and tempered on-site before shipping."
            />
          </div>
        </section>

        {/* SG-FACTORY-VIDEOS-202612 */}
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-8">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Warehouse &amp; Dispatch
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Finished Glass Storage and Factory Dispatch
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Every Low-E order is staged on steel A-frame racks in our 20,000 m&sup2; Wuhan facility and dispatched directly from the factory gate.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed
                    videoId="ISj_xLTZYEc"
                    title="Finished architectural glass A-frame rack storage"
                    aspectRatio="16/9"
                  />
                  <VideoSchema
                    videoId="ISj_xLTZYEc"
                    name="Finished architectural glass A-frame rack storage"
                    description="Finished architectural safety glass panels organized on heavy-duty steel A-frame racks inside the Sincere Glass Wuhan warehouse before dispatch."
                    uploadDate="2026-12-01"
                    duration="PT10S"
                  />
                </div>
                <p className="mt-3 text-xs text-white/60">
                  Finished safety glass panels staged on steel A-frame racks in our Wuhan finished-goods warehouse.
                </p>
              </div>
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed
                    videoId="7jN6dhjsXls"
                    title="Loaded glass transport truck departing Wuhan factory gate"
                    aspectRatio="16/9"
                  />
                  <VideoSchema
                    videoId="7jN6dhjsXls"
                    name="Loaded glass transport truck departing Wuhan factory gate"
                    description="Finished architectural glass order loaded onto a transport truck and departing the Sincere Glass factory gate in Wuhan, China."
                    uploadDate="2026-12-01"
                  />
                </div>
                <p className="mt-3 text-xs text-white/60">
                  Loaded architectural glass shipment departing directly from our Wuhan factory gate.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Applications + Buyer-Intent FAQ */}
        <LowEApps />
        <LowEFAQ faqItems={faqItems} />

        {/* 7. Final Conversion CTA */}
        <section className="py-20 md:py-24 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">
              24-Hour Factory Response
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Send Your Thermal Targets for a Direct Wuhan Low-E Quote
            </h2>
            <p className="mt-4 text-white/65 text-base sm:text-lg">
              Share your target U-value, SHGC, panel sizes, and destination port. We&apos;ll recommend the most cost-effective Low-E build-up and send an itemized EXW/FOB quote within 24 hours.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteButton product="Low-E Glass" label="Get a Free Factory Quote" />
              <a
                href="https://wa.me/8613487671210?text=Hi%2C%20I%20would%20like%20a%20factory%20quote%20for%20Low-E%20glass."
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
              Engineering Tools &amp; Technical Guides
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Quantify Low-E energy savings, calculate container shipments, and optimize facade glazing specs.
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
                  Triple-Pane &amp; Low-E ROI Calculator
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Estimate annual HVAC savings and glazing payback period.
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
                  Estimate 20ft and 40ft shipment capacity for coated IGU units.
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
                  Selecting surface #2 vs. #3 Low-E coatings by climate.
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
                  Combining soft-coat Low-E with double or triple cavities.
                </p>
              </Link>
              <Link
                href="/blog/curtain-wall-glass-specification"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Facade
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Curtain Wall Glass Specification
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Thermal stress, optical coatings, and facade code compliance.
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
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Sticky Dual-Channel Conversion Bar */}
      <LowEMobileStickyCTA />
    </>
  );
}
`;

log("=== Running " + MARKER + " ===");
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "WhyWorkWithUs.tsx"),
  WHY_WORK_WITH_US
);
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "low-e", "LowEHeroV4.tsx"),
  HERO_V4
);
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "low-e", "LowEPriceMatrixV4.tsx"),
  PRICE_MATRIX_V4
);
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "low-e", "LowESpecTableV4.tsx"),
  SPEC_TABLE_V4
);
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "low-e", "LowEMobileStickyCTA.tsx"),
  MOBILE_STICKY_LOWE
);
writeWithBackup(
  path.join(ROOT, "src", "app", "products", "low-e-glass", "page.tsx"),
  PAGE_V4
);
log("=== Done ===");