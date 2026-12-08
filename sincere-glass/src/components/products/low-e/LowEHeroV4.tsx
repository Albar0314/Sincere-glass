"use client";
// SG-LOWE-V4-CONVERSION-ENGINE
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
                    ${estLow} &ndash; ${estHigh} / m&sup2;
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
