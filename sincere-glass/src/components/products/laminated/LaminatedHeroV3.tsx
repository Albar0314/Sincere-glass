"use client";
// SG-LAMINATED-V3-CONVERSION-ENGINE
import { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

const BUILDUPS = [
  { id: "5+5", label: "5+5 mm (10.76)", baseLow: 24, baseHigh: 30 },
  { id: "6+6", label: "6+6 mm (12.76)", baseLow: 29, baseHigh: 36 },
  { id: "8+8", label: "8+8 mm (17.52)", baseLow: 38, baseHigh: 48 },
  { id: "10+10", label: "10+10 mm (21.52)", baseLow: 46, baseHigh: 55 },
  { id: "custom", label: "Jumbo / Multi-Ply", baseLow: 65, baseHigh: 110 },
];

const INTERLAYERS = [
  { id: "pvb", label: "Standard PVB", mult: 1.0 },
  { id: "apvb", label: "Acoustic PVB", mult: 1.18 },
  { id: "sgp", label: "SGP Structural", mult: 1.48 },
  { id: "milky", label: "Milky / Color PVB", mult: 1.12 },
];

const VOLUMES = [
  { id: "100-300", label: "100-300 m2" },
  { id: "300-1000", label: "300-1,000 m2" },
  { id: "1000+", label: "1,000+ m2" },
  { id: "sample", label: "Need Sample First" },
];

const KEY_METRICS = [
  { label: "Max Autoclave Size", value: "3.3 m x 15 m" },
  { label: "Interlayer Options", value: "PVB / aPVB / SGP" },
  { label: "Standard MOQ", value: "100 m2" },
  { label: "Lead Time", value: "10 - 18 Days" },
];

export default function LaminatedHeroV3() {
  const { openQuote } = useQuote();
  const [buildup, setBuildup] = useState(BUILDUPS[1]);
  const [interlayer, setInterlayer] = useState(INTERLAYERS[0]);
  const [volume, setVolume] = useState(VOLUMES[0]);

  const estLow = Math.round(buildup.baseLow * interlayer.mult);
  const estHigh = Math.round(buildup.baseHigh * interlayer.mult);

  const specSummary =
    "Laminated Glass Spec Request: " +
    buildup.label +
    " | Interlayer: " +
    interlayer.label +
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
              Factory Direct &middot; 20,000 m&sup2; Wuhan Plant &middot; 2 High-Pressure Autoclaves
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Custom Laminated Safety Glass (PVB &amp; SGP)
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Tempered, heat-strengthened, acoustic, and structural laminated glass bonded in-house at 140&deg;C and 12 bar &mdash; up to 3.3 m &times; 15 m jumbo panels. China 3C (GB 15763.3) certified, fabricated to ASTM C1172, EN 14449 &amp; ANSI Z97.1 tolerances.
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
                  <strong className="text-white">Zero Outsourcing:</strong> Cutting, CNC edging/drilling, tempering, cleanroom layup, and autoclave bonding all under one roof.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Verified Interlayer Supply:</strong> Standard clear PVB, tri-layer acoustic PVB (STC 38&ndash;45), and rigid SGP for exposed-edge balustrades &amp; floors.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">24-Hour Factory Quote:</strong> Send dimensions or CAD schedule for itemized EXW / FOB Wuhan pricing and container loading plan.
                </span>
              </li>
            </ul>
          </div>

          {/* Right: 3-Step Instant Spec & Quote Builder Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-brand-dark p-6 sm:p-7 shadow-2xl border border-white/15">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                    Instant Spec Configurator
                  </div>
                  <h2 className="font-display text-lg font-bold text-brand-dark mt-0.5">
                    Get a 24h Factory Quote
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">
                  Direct Factory
                </span>
              </div>

              {/* Step 1: Glass Build-up */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  1. Select Glass Build-Up
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BUILDUPS.map((item) => {
                    const active = buildup.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setBuildup(item)}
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

              {/* Step 2: Interlayer */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  2. Select Interlayer
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {INTERLAYERS.map((item) => {
                    const active = interlayer.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setInterlayer(item)}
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
                  Tempered clear float<br />
                  Subject to formal RFQ
                </div>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => openQuote("Laminated Glass", specSummary)}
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
