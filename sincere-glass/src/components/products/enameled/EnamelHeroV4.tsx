"use client";
// SG-ENAMELED-V41-CONVERSION-ENGINE
import { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

const PROCESSES = [
  { id: "silk", label: "Silk-Screen Frit", baseLow: 24, baseHigh: 32, note: "Best for 300+ m2 repeating dots/lines" },
  { id: "spandrel", label: "Full Spandrel Opacifier", baseLow: 22, baseHigh: 30, note: "100% coverage slab-edge concealment" },
  { id: "digital", label: "Digital Ceramic Frit", baseLow: 38, baseHigh: 52, note: "Zero screen fee, gradients & multi-color" },
  { id: "birdsafe", label: "Bird-Safe 2x4 Frit", baseLow: 28, baseHigh: 38, note: "Complies with 2x4 / 2x2 facade rules" },
];

const SUBSTRATES = [
  { id: "clear", label: "Clear Float (6-12mm)", add: 0 },
  { id: "lowiron", label: "Low-Iron Ultra-Clear (True White)", add: 7 },
];

const COLORS = [
  { id: "ral", label: "Standard RAL / White / Black", add: 0 },
  { id: "custom", label: "Custom Pantone + Physical Sample", add: 4 },
];

const VOLUMES = [
  { id: "100-300", label: "100-300 m2" },
  { id: "300-1000", label: "300-1,000 m2" },
  { id: "1000+", label: "1,000+ m2" },
  { id: "sample", label: "Color Sample First" },
];

const KEY_METRICS = [
  { label: "Firing Temp", value: "620 C Fused" },
  { label: "Max Panel Size", value: "3.3 m x 15 m" },
  { label: "Standard MOQ", value: "100 m2" },
  { label: "Quote / Lead", value: "24h / 12-20d" },
];

export default function EnamelHeroV4() {
  const { openQuote } = useQuote();
  const [proc, setProc] = useState(PROCESSES[0]);
  const [substrate, setSubstrate] = useState(SUBSTRATES[0]);
  const [color, setColor] = useState(COLORS[0]);
  const [volume, setVolume] = useState(VOLUMES[0]);

  const estLow = proc.baseLow + substrate.add + color.add;
  const estHigh = proc.baseHigh + substrate.add + color.add;

  const specSummary =
    "Ceramic Frit / Enameled Glass Spec Request: " +
    proc.label +
    " | Substrate: " +
    substrate.label +
    " | Color: " +
    color.label +
    " | Est. Area: " +
    volume.label +
    ". Please send itemized EXW/FOB Wuhan factory quote and sample timeline.";

  const waUrl =
    "https://wa.me/8613487671210?text=" + encodeURIComponent(specSummary);

  return (
    <section className="relative bg-brand-dark text-white pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Sharp Buyer-Pain Value Prop */}
          <div className="lg:col-span-7 pt-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-5">
              620&deg;C Permanent Ceramic Frit &middot; Physical Color Mockup &middot; 24h Quote
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Custom Enameled &amp; Ceramic Frit Glass &mdash; Fused Permanently Into Tempered Glass
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Inorganic ceramic enamel screen-printed or digitally printed and permanently fired into the glass surface during tempering at 620&deg;C &mdash; never peels, bubbles, or fades like cold-painted glass. Ready for curtain-wall spandrels, solar-control patterns, and bird-safe facades.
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

            {/* Sharp Risk-Elimination Bullets */}
            <ul className="mt-7 space-y-2.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">True Whites Without Green Shift:</strong> Pair white or pastel RAL/Pantone ceramic frit with our ultra-clear low-iron float (Fe2O3 &lt; 0.01%) for crisp architectural color accuracy.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Physical Color Sample Before Mass Run:</strong> We fire a real glass swatch in your exact RAL/Pantone code for your architect&apos;s sign-off before running full production.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Direct Integration Into IGU &amp; Laminated Units:</strong> Printing, tempering, heat-soak testing (HST), lamination, and argon IGU sealing all run inside our 20,000 m&sup2; Wuhan plant.
                </span>
              </li>
            </ul>
          </div>

          {/* Right: 4-Step Instant Ceramic Frit Configurator */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-brand-dark p-6 sm:p-7 shadow-2xl border border-white/15">
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-black/10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                    Instant Ceramic Frit Configurator
                  </div>
                  <h2 className="font-display text-lg font-bold text-brand-dark mt-0.5">
                    Get a 24h Factory Quote
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">
                  Direct Factory
                </span>
              </div>

              {/* Step 1: Frit Process */}
              <div className="mt-3.5">
                <div className="text-xs font-semibold text-brand-dark/80 mb-1.5">
                  1. Printing &amp; Pattern Type
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {PROCESSES.map((item) => {
                    const active = proc.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setProc(item)}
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

              {/* Step 2: Glass Substrate */}
              <div className="mt-3.5">
                <div className="text-xs font-semibold text-brand-dark/80 mb-1.5">
                  2. Float Substrate (Color Accuracy)
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {SUBSTRATES.map((item) => {
                    const active = substrate.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSubstrate(item)}
                        className={
                          "px-2 py-2 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer text-center " +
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

              {/* Step 3: Color Match */}
              <div className="mt-3.5">
                <div className="text-xs font-semibold text-brand-dark/80 mb-1.5">
                  3. Color Matching
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {COLORS.map((item) => {
                    const active = color.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setColor(item)}
                        className={
                          "px-2 py-2 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer text-center " +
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

              {/* Step 4: Volume */}
              <div className="mt-3.5">
                <div className="text-xs font-semibold text-brand-dark/80 mb-1.5">
                  4. Estimated Area
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {VOLUMES.map((item) => {
                    const active = volume.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setVolume(item)}
                        className={
                          "px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " +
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
              <div className="mt-4 rounded-xl bg-brand-lighter p-3.5 border border-black/5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-brand-muted font-medium">
                    Indicative FOB Wuhan (6mm Mono)
                  </div>
                  <div className="font-display text-lg font-bold text-brand-dark">
                    ${estLow} &ndash; ${estHigh} / m&sup2;
                  </div>
                </div>
                <div className="text-right text-[11px] text-brand-muted leading-tight max-w-[140px]">
                  {proc.note}
                </div>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="mt-4 space-y-2">
                <button
                  type="button"
                  onClick={() => openQuote("Ceramic Frit Glass", specSummary)}
                  className="w-full py-3.5 px-5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer shadow-sm"
                >
                  Get 24h Factory Quote for This Spec &rarr;
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-2.5 px-5 border border-black/15 hover:border-brand-dark text-brand-dark font-semibold text-sm rounded-lg transition-colors text-center"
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
