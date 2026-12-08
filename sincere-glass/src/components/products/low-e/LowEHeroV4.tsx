"use client";
// SG-PRODUCTS-GOLDEN-V5
import { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

const COATINGS = [
  { id: "single-silver", label: "Single-Silver Low-E", baseLow: 48, baseHigh: 58, uVal: "1.6 W/m2K", shgc: "0.38-0.45" },
  { id: "double-silver", label: "Double-Silver Low-E", baseLow: 54, baseHigh: 66, uVal: "1.4 W/m2K", shgc: "0.24-0.32" },
  { id: "triple-silver", label: "Triple-Silver Low-E", baseLow: 64, baseHigh: 78, uVal: "1.3 W/m2K", shgc: "0.20-0.27" },
  { id: "hard-coat", label: "Hard-Coat (Mono)", baseLow: 28, baseHigh: 36, uVal: "3.6 (Mono)", shgc: "0.65-0.72" },
];

const SETUPS = [
  { id: "s2-6", label: "6T+12Ar+6T (#2 Hot/Mixed)", add: 0 },
  { id: "s3-6", label: "6T+12Ar+6T (#3 Cold)", add: 0 },
  { id: "s2-8", label: "8T+16Ar+8T (#2 High-Wind)", add: 10 },
  { id: "triple", label: "Triple-Pane Argon IGU", add: 26 },
];

const VOLUMES = [
  { id: "100-300", label: "100-300 m2" },
  { id: "300-1000", label: "300-1,000 m2" },
  { id: "1000+", label: "1,000+ m2" },
  { id: "sample", label: "Need Sample First" },
];

const KEY_METRICS = [
  { label: "Edge Deletion", value: "100% Automated" },
  { label: "Gas Fill Line", value: "90%+ Auto Argon" },
  { label: "Standard MOQ", value: "100 m2" },
  { label: "Lead Time", value: "10 - 18 Days" },
];

export default function LowEHeroV4() {
  const { openQuote } = useQuote();
  const [coating, setCoating] = useState(COATINGS[1]);
  const [setup, setSetup] = useState(SETUPS[0]);
  const [volume, setVolume] = useState(VOLUMES[0]);

  const isMonoHard = coating.id === "hard-coat";
  const estLow = isMonoHard ? coating.baseLow : coating.baseLow + setup.add;
  const estHigh = isMonoHard ? coating.baseHigh : coating.baseHigh + setup.add;

  const specSummary =
    "Low-E Glass Spec Request: " +
    coating.label +
    " | Setup: " +
    (isMonoHard ? "Monolithic Hard-Coat" : setup.label) +
    " | Est. Area: " +
    volume.label +
    ". Please send itemized EXW/FOB Wuhan factory quote within 24h.";

  const waUrl = "https://wa.me/8613487671210?text=" + encodeURIComponent(specSummary);

  return (
    <section className="relative bg-brand-dark text-white pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 pt-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-5">
              Zero Coating Oxidation &middot; Same-Batch Color Match &middot; 24h Factory Quote
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Custom Low-E Glass &mdash; Tempered, Edge-Deleted &amp; Argon-Sealed Under One Roof
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Soft-coat Single, Double, and Triple Silver Low-E fails when factories outsource tempering or skip edge deletion. We lock Tier-1 float from one coating campaign and run convection tempering, automated edge deletion, and 90%+ argon IGU sealing in-house in Wuhan.
            </p>
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KEY_METRICS.map((m) => (
                <div key={m.label} className="rounded-lg bg-white/5 border border-white/10 px-3.5 py-3">
                  <div className="text-[11px] uppercase tracking-wider text-white/55">{m.label}</div>
                  <div className="mt-1 font-display text-sm sm:text-base font-bold text-brand-accent">{m.value}</div>
                </div>
              ))}
            </div>
            <ul className="mt-7 space-y-2.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5"><span className="text-brand-accent font-bold mt-0.5">&#10003;</span><span><strong className="text-white">No Blackened Edges:</strong> Automated perimeter edge deletion + immediate dual-seal 90%+ argon IGU assembly within hours of tempering.</span></li>
              <li className="flex items-start gap-2.5"><span className="text-brand-accent font-bold mt-0.5">&#10003;</span><span><strong className="text-white">Zero Facade Color Shift:</strong> Full-elevation orders pulled from the same Tier-1 float coating campaign (CSG / Xinyi / Taiwan Glass).</span></li>
              <li className="flex items-start gap-2.5"><span className="text-brand-accent font-bold mt-0.5">&#10003;</span><span><strong className="text-white">Climate-Matched Placement:</strong> Surface #2 for hot/mixed climates (blocks solar heat) or Surface #3 for cold climates (keeps indoor heat in).</span></li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-brand-dark p-6 sm:p-7 shadow-2xl border border-white/15">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">Instant Low-E Configurator</div>
                  <h2 className="font-display text-lg font-bold text-brand-dark mt-0.5">Get a 24h Factory Quote</h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">Direct Factory</span>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">1. Select Low-E Coating</div>
                <div className="grid grid-cols-2 gap-2">
                  {COATINGS.map((item) => {
                    const active = coating.id === item.id;
                    return (
                      <button key={item.id} type="button" onClick={() => setCoating(item)} className={"px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " + (active ? "bg-brand-dark text-white border-brand-dark" : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")}>
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">2. Select Climate Surface (#2 / #3) &amp; IGU</div>
                <div className="grid grid-cols-2 gap-2">
                  {SETUPS.map((item) => {
                    const active = setup.id === item.id && !isMonoHard;
                    return (
                      <button key={item.id} type="button" disabled={isMonoHard} onClick={() => setSetup(item)} className={"px-2 py-2 rounded-lg text-[11px] font-semibold border transition-all text-center " + (isMonoHard ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed" : active ? "bg-brand-dark text-white border-brand-dark cursor-pointer" : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent cursor-pointer")}>
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">3. Estimated Project Area</div>
                <div className="grid grid-cols-2 gap-2">
                  {VOLUMES.map((item) => {
                    const active = volume.id === item.id;
                    return (
                      <button key={item.id} type="button" onClick={() => setVolume(item)} className={"px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " + (active ? "bg-brand-dark text-white border-brand-dark" : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")}>
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-brand-lighter p-3.5 border border-black/5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-brand-muted font-medium">Indicative FOB Wuhan</div>
                  <div className="font-display text-lg font-bold text-brand-dark">${estLow} &ndash; ${estHigh} / m&sup2;</div>
                </div>
                <div className="text-right text-[11px] text-brand-muted leading-tight">
                  U: {coating.uVal} | SHGC: {coating.shgc}<br />Subject to formal RFQ
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <button type="button" onClick={() => openQuote("Low-E Glass", specSummary)} className="w-full py-3.5 px-5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer shadow-sm">
                  Get 24h Factory Quote for This Spec &rarr;
                </button>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="block w-full py-3 px-5 border border-black/15 hover:border-brand-dark text-brand-dark font-semibold text-sm rounded-lg transition-colors text-center">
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
