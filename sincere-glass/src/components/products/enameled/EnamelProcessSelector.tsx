"use client";
// SG-ENAMELED-V41-CONVERSION-ENGINE
import { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

const SCENARIOS = [
  {
    id: "silk",
    label: "Large Facade / Repeating Pattern",
    sub: "300+ m2 · Single-color dots, lines, or solid spandrel",
    method: "Silk-Screen Ceramic Frit",
    surface: "Surface #2 (Inside IGU) or Interlayer Face (Laminated)",
    costRule: "Lowest per-m2 cost once order exceeds ~200-300 m2 (one-time screen setup fee amortized across volume).",
    caution: "Avoid placing frit on exterior Surface #1 (weathering & dirt pickup). For dark spandrels, specify heat-strengthened or tempered glass to prevent thermal shock breakage.",
  },
  {
    id: "digital",
    label: "Gradients / Multi-Color / Small Batch",
    sub: "Under 250 m2 or variable panel-to-panel artwork",
    method: "Digital Ceramic Frit Printing",
    surface: "Surface #2 (Inside IGU) or Surface #4 (Interior Feature Wall)",
    costRule: "Zero screen-making fee — ideal for multi-color logos, fading dot gradients, or unique panel-by-panel artwork.",
    caution: "Digital inks are still true inorganic ceramic frit fired at 620 C, so opacity is slightly lighter than heavy roller-coated spandrel unless double-printed.",
  },
  {
    id: "spandrel",
    label: "Pure White / Pastel Spandrel",
    sub: "Hiding floor slabs & HVAC behind curtain walls",
    method: "Full-Coverage Frit on Low-Iron Float",
    surface: "Surface #2 (Monolithic) or Surface #4 (IGU Spandrel)",
    costRule: "Upgrading the outer lite to ultra-clear low-iron (+$7-$10/m2) eliminates the green cast that turns white ceramic frit mint-green.",
    caution: "Always verify fallback insulation & ventilation cavity behind spandrel glass to avoid heat buildup and thermal stress.",
  },
];

export default function EnamelProcessSelector() {
  const { openQuote } = useQuote();
  const [selected, setSelected] = useState(SCENARIOS[0]);

  const quoteNote =
    "Ceramic Frit Process Recommendation: " +
    selected.label +
    " -> " +
    selected.method +
    " | Target Surface: " +
    selected.surface +
    ". Please review my pattern/RAL code and quote FOB Wuhan.";

  return (
    <section className="py-16 md:py-20 bg-brand-dark text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Interactive Spec Selector
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
            Silk-Screen vs. Digital Frit &amp; Which Glass Surface Should It Face?
          </h2>
          <p className="mt-2 text-sm text-white/70">
            Picking the wrong printing method wastes budget on screen fees or per-m&sup2; ink costs &mdash; and putting frit on the wrong surface causes weathering or color shift. Pick your scenario below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {SCENARIOS.map((s) => {
            const active = selected.id === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelected(s)}
                className={
                  "text-left p-4 rounded-xl border transition-all cursor-pointer " +
                  (active
                    ? "bg-brand-accent text-brand-dark border-brand-accent shadow-lg"
                    : "bg-white/5 text-white border-white/15 hover:border-brand-accent/60")
                }
              >
                <div className="font-display font-bold text-sm">{s.label}</div>
                <div className={"text-xs mt-1 " + (active ? "text-brand-dark/80" : "text-white/60")}>
                  {s.sub}
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-white text-brand-dark p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-accent/15 text-brand-dark text-xs font-bold">
              Recommended Process: {selected.method}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-brand-lighter p-4 border border-black/5">
                <div className="text-[11px] uppercase tracking-wider text-brand-muted font-semibold">Recommended Surface</div>
                <div className="mt-1 text-sm font-bold text-brand-dark">{selected.surface}</div>
              </div>
              <div className="rounded-xl bg-brand-lighter p-4 border border-black/5">
                <div className="text-[11px] uppercase tracking-wider text-brand-muted font-semibold">Cost &amp; MOQ Rule</div>
                <div className="mt-1 text-xs text-brand-dark/85 leading-relaxed">{selected.costRule}</div>
              </div>
            </div>
            <p className="text-xs text-brand-muted leading-relaxed">
              <strong className="text-brand-dark">Engineering Note:</strong> {selected.caution}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3 lg:border-l lg:border-black/10 lg:pl-6">
            <p className="text-xs text-brand-muted">
              Send your CAD pattern, dot spacing, or RAL/Pantone code &mdash; we&apos;ll confirm whether silk-screen or digital saves you more.
            </p>
            <button
              type="button"
              onClick={() => openQuote("Ceramic Frit Glass", quoteNote)}
              className="w-full py-3.5 px-5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer"
            >
              Quote This Frit Setup &rarr;
            </button>
          </div>
        </div>

        {/* SSR Rule Summary for GEO */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-white/70">
          <div className="rounded-lg bg-white/5 border border-white/10 p-4">
            <strong className="text-white">Silk-Screen vs. Digital Threshold:</strong> Choose silk-screen for 300+ m&sup2; single-color repeating patterns (lowest unit cost); choose digital ceramic frit for gradients, multi-color art, or sub-250 m&sup2; runs to avoid screen-making fees.
          </div>
          <div className="rounded-lg bg-white/5 border border-white/10 p-4">
            <strong className="text-white">Surface Placement Rule:</strong> Never expose ceramic frit on exterior Surface #1. Place frit on Surface #2/#3 inside a sealed IGU or bonded inside a PVB/SGP laminated interlayer.
          </div>
        </div>
      </div>
    </section>
  );
}
