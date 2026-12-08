"use client";
// SG-PRODUCTS-GOLDEN-V5
import { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

const THICKNESSES = [
  { id: "6mm", label: "6 mm", baseLow: 11, baseHigh: 15, weight: "15 kg/m2" },
  { id: "8mm", label: "8 mm", baseLow: 14, baseHigh: 19, weight: "20 kg/m2" },
  { id: "10mm", label: "10 mm", baseLow: 18, baseHigh: 24, weight: "25 kg/m2" },
  { id: "12mm", label: "12 mm", baseLow: 22, baseHigh: 29, weight: "30 kg/m2" },
  { id: "15-19mm", label: "15-19 mm / Jumbo", baseLow: 38, baseHigh: 65, weight: "37.5-47.5 kg/m2" },
];

const OPTIONS = [
  { id: "clear", label: "Clear Float", add: 0 },
  { id: "lowiron", label: "Low-Iron Ultra-Clear", add: 7 },
  { id: "hst", label: "Clear + Heat-Soak (HST)", add: 4 },
  { id: "lowiron-hst", label: "Low-Iron + HST", add: 11 },
];

const VOLUMES = [
  { id: "100-300", label: "100-300 m2" },
  { id: "300-1000", label: "300-1,000 m2" },
  { id: "1000+", label: "1,000+ m2" },
  { id: "sample", label: "Need Sample First" },
];

const KEY_METRICS = [
  { label: "Thickness Range", value: "3.8 - 19 mm" },
  { label: "Max Furnace Size", value: "3.3 m x 15 m" },
  { label: "Standard MOQ", value: "100 m2" },
  { label: "Lead Time", value: "7 - 15 Days" },
];

export default function TemperedHeroGolden() {
  const { openQuote } = useQuote();
  const [thick, setThick] = useState(THICKNESSES[2]);
  const [opt, setOpt] = useState(OPTIONS[0]);
  const [volume, setVolume] = useState(VOLUMES[0]);

  const estLow = thick.baseLow + opt.add;
  const estHigh = thick.baseHigh + opt.add;

  const specSummary =
    "Tempered Glass Spec Request: " +
    thick.label +
    " | Option: " +
    opt.label +
    " | Est. Area: " +
    volume.label +
    ". Please send itemized EXW/FOB Wuhan factory quote and lead time.";

  const waUrl = "https://wa.me/8613487671210?text=" + encodeURIComponent(specSummary);

  return (
    <section className="relative bg-brand-dark text-white pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 pt-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-5">
              Factory Direct &middot; 20,000 m&sup2; Wuhan Plant &middot; 2 Convection Furnaces
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Custom Architectural Tempered Glass (3.8 &ndash; 19 mm)
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Cut, CNC-drilled, polished, heat-soaked (EN 14179), and tempered under one roof up to 3.3 m &times; 15 m jumbo sizes. China 3C (GB 15763.2) certified and aligned with ASTM C1048 &amp; EN 12150.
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
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span><strong className="text-white">Free CAD &amp; Hole Check Before Cutting:</strong> Tempered glass cannot be re-cut after firing &mdash; we flag risky edge distances and cutouts before your glass hits the furnace.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span><strong className="text-white">Low Roller Wave &amp; Tight Flatness:</strong> Forced-convection furnaces deliver 90&ndash;110 MPa compressive stress for distortion-free facades and frameless doors.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span><strong className="text-white">Fast 7&ndash;15 Day Turnaround:</strong> Four intelligent cutting lines and four edge-grinding lines keep standard orders moving without sub-factory delays.</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-brand-dark p-6 sm:p-7 shadow-2xl border border-white/15">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">Instant Tempered Configurator</div>
                  <h2 className="font-display text-lg font-bold text-brand-dark mt-0.5">Get a 24h Factory Quote</h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">Direct Factory</span>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">1. Select Glass Thickness</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {THICKNESSES.map((item) => {
                    const active = thick.id === item.id;
                    return (
                      <button key={item.id} type="button" onClick={() => setThick(item)} className={"px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " + (active ? "bg-brand-dark text-white border-brand-dark" : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")}>
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">2. Substrate &amp; Heat-Soak Option</div>
                <div className="grid grid-cols-2 gap-2">
                  {OPTIONS.map((item) => {
                    const active = opt.id === item.id;
                    return (
                      <button key={item.id} type="button" onClick={() => setOpt(item)} className={"px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " + (active ? "bg-brand-dark text-white border-brand-dark" : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")}>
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
                  Weight: {thick.weight}<br />Subject to formal RFQ
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <button type="button" onClick={() => openQuote("Tempered Glass", specSummary)} className="w-full py-3.5 px-5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer shadow-sm">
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
