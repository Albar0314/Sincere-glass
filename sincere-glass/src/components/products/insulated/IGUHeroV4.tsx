"use client";
// SG-INSULATED-V4-CONVERSION-ENGINE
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
                    ${estLow} &ndash; ${estHigh} / m&sup2;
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
