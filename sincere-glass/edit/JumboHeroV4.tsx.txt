"use client";
// SG-JUMBO-GLASS-V1
import { useState, useMemo } from "react";
import Image from "next/image";
import { useQuote } from "@/lib/QuoteContext";

type BuildKey = "tempered" | "pvb-laminated" | "sgp-laminated" | "lowe-igu" | "structural-fin";

interface BuildOption {
  key: BuildKey;
  label: string;
  shortSpec: string;
  glassMm: number;
  interlayerKgPerM2: number;
  baseMin: number;
  baseMax: number;
  leadDays: string;
  hstNote: string;
}

const BUILDS: BuildOption[] = [
  {
    key: "tempered",
    label: "Jumbo Tempered (12-19 mm)",
    shortSpec: "15 mm Monolithic Tempered + HST",
    glassMm: 15,
    interlayerKgPerM2: 0,
    baseMin: 34,
    baseMax: 58,
    leadDays: "14-20 working days",
    hstNote: "EN 14179 Heat Soak Test strongly recommended for > 4 m2 panels",
  },
  {
    key: "pvb-laminated",
    label: "Jumbo PVB Laminated (17.52-25.52 mm)",
    shortSpec: "10T + 1.52 PVB + 10T Laminated",
    glassMm: 20,
    interlayerKgPerM2: 1.63,
    baseMin: 48,
    baseMax: 82,
    leadDays: "18-24 working days",
    hstNote: "Cleanroom layup + 140 C / 12 bar 3.3m x 15m jumbo autoclave",
  },
  {
    key: "sgp-laminated",
    label: "Jumbo SGP Structural (21.52-33.04 mm)",
    shortSpec: "12T + 1.52 SGP + 12T Structural",
    glassMm: 24,
    interlayerKgPerM2: 1.5,
    baseMin: 76,
    baseMax: 128,
    leadDays: "20-26 working days",
    hstNote: "5x stiffer than PVB; post-breakage retention for lobbies & malls",
  },
  {
    key: "lowe-igu",
    label: "Jumbo Double-Silver Low-E IGU",
    shortSpec: "10T Low-E + 16Ar + 10T (or Lam)",
    glassMm: 20,
    interlayerKgPerM2: 1.2,
    baseMin: 64,
    baseMax: 112,
    leadDays: "20-28 working days",
    hstNote: "Forced-convection tempering + CNC edge deletion + 90%+ Argon",
  },
  {
    key: "structural-fin",
    label: "Jumbo Low-Iron Glass Fin (3-Ply)",
    shortSpec: "12T+1.52SGP+12T+1.52SGP+12T",
    glassMm: 36,
    interlayerKgPerM2: 3.0,
    baseMin: 118,
    baseMax: 185,
    leadDays: "22-30 working days",
    hstNote: "Ultra-clear low-iron + CNC countersunk bolt holes + HST",
  },
];

export default function JumboHeroV4() {
  const { openQuote } = useQuote();
  const [buildKey, setBuildKey] = useState<BuildKey>("sgp-laminated");
  const [widthMm, setWidthMm] = useState<number>(2800);
  const [heightMm, setHeightMm] = useState<number>(6000);
  const [qty, setQty] = useState<number>(24);

  const build = useMemo(
    () => BUILDS.find((b) => b.key === buildKey) || BUILDS[0],
    [buildKey]
  );

  const calc = useMemo(() => {
    const w = Math.max(500, Math.min(3300, widthMm || 2800));
    const h = Math.max(1000, Math.min(15000, heightMm || 6000));
    const n = Math.max(1, Math.min(2000, qty || 24));
    const areaPerPanel = (w / 1000) * (h / 1000);
    const totalArea = areaPerPanel * n;
    const kgPerM2 = build.glassMm * 2.5 + build.interlayerKgPerM2;
    const panelWeightKg = Math.round(areaPerPanel * kgPerM2);
    const totalNetTons = (panelWeightKg * n) / 1000;

    // Container mode rule:
    // Standard 40'HQ internal door height ~2.58m -> safe glass width <= 2400mm & length <= 3660mm
    // Over 2400mm width or 3660mm length -> 40' Open-Top (OT) or 40' Flat-Rack (FR)
    const fitsStandardHQ = w <= 2400 && h <= 3660;
    const needsFlatRack = w > 2800 || h > 11800;
    const containerMode = fitsStandardHQ
      ? "Standard 40'HQ / 20'GP (Economical Freight)"
      : needsFlatRack
        ? "40' Flat-Rack / In-Gauge Steel A-Frame"
        : "40' Open-Top (OT) Container + Heavy Steel Rack";

    const oversizeMultiplier =
      h > 9000 || w > 3000 ? 1.35 : h > 6000 || w > 2600 ? 1.18 : fitsStandardHQ ? 0.92 : 1.05;

    const unitMin = Math.round(build.baseMin * oversizeMultiplier);
    const unitMax = Math.round(build.baseMax * oversizeMultiplier);
    const exceedsEnvelope = widthMm > 3300 || heightMm > 15000;

    return {
      w,
      h,
      n,
      areaPerPanel,
      totalArea,
      panelWeightKg,
      totalNetTons,
      fitsStandardHQ,
      containerMode,
      unitMin,
      unitMax,
      exceedsEnvelope,
    };
  }, [build, widthMm, heightMm, qty]);

  const handleRequestQuote = () => {
    const msg =
      "Jumbo Glass Spec Request: " +
      build.label +
      " | Panel: " +
      calc.w +
      " x " +
      calc.h +
      " mm (" +
      calc.areaPerPanel.toFixed(2) +
      " m2/pc, ~" +
      calc.panelWeightKg +
      " kg/pc) | Qty: " +
      calc.n +
      " pcs (~" +
      Math.round(calc.totalArea) +
      " m2 total) | Est. Container: " +
      calc.containerMode +
      ". Please verify manufacturability, steel rack crating, and FOB Wuhan / CIF quote.";
    openQuote("Jumbo Glass", msg);
  };

  const waText = encodeURIComponent(
    "Hi Sincere Glass Wuhan, I need a factory quote for Jumbo Glass: " +
      build.shortSpec +
      ", " +
      calc.w +
      "x" +
      calc.h +
      "mm, " +
      calc.n +
      " pcs (~" +
      Math.round(calc.totalArea) +
      " m2)."
  );

  return (
    <section className="relative bg-brand-dark pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <Image
          src="/images/products/jumbo.jpg"
          alt="Jumbo oversized architectural glass curtain wall manufactured in Wuhan, China"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-brand-dark/75" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left column: Value proposition */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-5">
              <span>Wuhan Direct Factory</span>
              <span>|</span>
              <span>Max 3.3 m x 15 m</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Jumbo Architectural Glass Manufacturer in China
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
              Factory-direct oversized tempered, PVB/SGP laminated, structural glass fins, and
              forced-convection Low-E IGUs up to <strong className="text-white">3,300 x 15,000 mm</strong>.
              Processed in-house at our 20,000 m2 Wuhan &amp; Honghu plants for commercial lobbies,
              airports, and flagship malls across the Middle East, Southeast Asia, and Latin America.
            </p>

            {/* 4 hard capability badges */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                <div className="text-xl font-bold text-brand-accent">3.3 x 15 m</div>
                <div className="text-xs text-white/60 mt-0.5">Furnace &amp; Autoclave</div>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                <div className="text-xl font-bold text-brand-accent">EN 14179</div>
                <div className="text-xs text-white/60 mt-0.5">Heat Soak (HST)</div>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                <div className="text-xl font-bold text-brand-accent">OT / FR</div>
                <div className="text-xs text-white/60 mt-0.5">Heavy Steel Racks</div>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                <div className="text-xl font-bold text-brand-accent">24h</div>
                <div className="text-xs text-white/60 mt-0.5">CAD &amp; FOB Quote</div>
              </div>
            </div>

            {/* Trust strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/65">
              <span>China 3C Certified</span>
              <span>|</span>
              <span>Tier-1 Float MTC (CSG / Xinyi)</span>
              <span>|</span>
              <span>SGS / Intertek / TUV Inspection on Request</span>
              <span>|</span>
              <span>SABER &amp; ASEAN FORM E Docs</span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleRequestQuote}
                className="px-6 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer"
              >
                Get 24h Jumbo FOB Quote
              </button>
              <a
                href={"https://wa.me/8615927343932?text=" + waText}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 border border-white/25 hover:border-white/50 text-white font-semibold text-sm rounded-lg transition-colors"
              >
                WhatsApp CAD Drawings (+86 159 2734 3932)
              </a>
            </div>
          </div>

          {/* Right column: Interactive 3-Step Jumbo Feasibility & Container Estimator */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#161B24] border border-white/15 p-5 sm:p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                    Instant Factory Check
                  </p>
                  <h2 className="text-lg font-bold text-white mt-0.5">
                    Jumbo Size, Weight &amp; Container Estimator
                  </h2>
                </div>
                <span className="text-[11px] px-2.5 py-1 rounded bg-white/10 text-white/80 font-mono">
                  FOB Wuhan 2026
                </span>
              </div>

              {/* Step 1: Build-up */}
              <div className="mt-4">
                <label className="block text-xs font-semibold text-white/75 mb-2">
                  1. Select Jumbo Glass Build-Up
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {BUILDS.map((b) => {
                    const active = b.key === buildKey;
                    return (
                      <button
                        key={b.key}
                        type="button"
                        onClick={() => setBuildKey(b.key)}
                        className={
                          "text-left px-3 py-2 rounded-lg border text-xs transition-all cursor-pointer " +
                          (active
                            ? "bg-brand-accent/15 border-brand-accent text-white font-semibold"
                            : "bg-white/5 border-white/10 text-white/70 hover:border-white/25")
                        }
                      >
                        <div>{b.label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Dimensions & Qty */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="jumbo-w" className="block text-xs font-semibold text-white/75 mb-1">
                    Width (mm)
                  </label>
                  <input
                    id="jumbo-w"
                    type="number"
                    min={500}
                    max={3600}
                    step={100}
                    value={widthMm}
                    onChange={(e) => setWidthMm(Number(e.target.value))}
                    className="w-full rounded-lg bg-brand-dark border border-white/20 px-3 py-2 text-sm text-white focus:border-brand-accent focus:outline-none"
                  />
                  <span className="text-[10px] text-white/45">Max 3,300 mm</span>
                </div>
                <div>
                  <label htmlFor="jumbo-h" className="block text-xs font-semibold text-white/75 mb-1">
                    Height / Length (mm)
                  </label>
                  <input
                    id="jumbo-h"
                    type="number"
                    min={1000}
                    max={16000}
                    step={500}
                    value={heightMm}
                    onChange={(e) => setHeightMm(Number(e.target.value))}
                    className="w-full rounded-lg bg-brand-dark border border-white/20 px-3 py-2 text-sm text-white focus:border-brand-accent focus:outline-none"
                  />
                  <span className="text-[10px] text-white/45">Max 15,000 mm</span>
                </div>
                <div>
                  <label htmlFor="jumbo-q" className="block text-xs font-semibold text-white/75 mb-1">
                    Panels (pcs)
                  </label>
                  <input
                    id="jumbo-q"
                    type="number"
                    min={1}
                    max={2000}
                    step={2}
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="w-full rounded-lg bg-brand-dark border border-white/20 px-3 py-2 text-sm text-white focus:border-brand-accent focus:outline-none"
                  />
                  <span className="text-[10px] text-white/45">MOQ project-based</span>
                </div>
              </div>

              {calc.exceedsEnvelope && (
                <div className="mt-3 rounded-lg bg-red-500/15 border border-red-400/40 px-3 py-2 text-xs text-red-200">
                  Input exceeds our 3,300 x 15,000 mm physical furnace/autoclave envelope. Values below are clamped to max capacity.
                </div>
              )}

              {/* Step 3: Live Engineering & Cost Output */}
              <div className="mt-4 rounded-xl bg-brand-dark/90 border border-white/10 p-4 space-y-3">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-lg bg-white/5 p-2.5">
                    <div className="text-[11px] text-white/55">Single Panel</div>
                    <div className="text-base font-bold text-white mt-0.5">
                      {calc.panelWeightKg.toLocaleString()} kg
                    </div>
                    <div className="text-[10px] text-white/50">
                      {calc.areaPerPanel.toFixed(1)} m2/pc
                    </div>
                  </div>
                  <div className="rounded-lg bg-white/5 p-2.5">
                    <div className="text-[11px] text-white/55">Batch Total</div>
                    <div className="text-base font-bold text-white mt-0.5">
                      {Math.round(calc.totalArea).toLocaleString()} m2
                    </div>
                    <div className="text-[10px] text-white/50">
                      ~{calc.totalNetTons.toFixed(1)} net tons
                    </div>
                  </div>
                  <div className="rounded-lg bg-brand-accent/15 border border-brand-accent/30 p-2.5">
                    <div className="text-[11px] text-brand-accent">Est. FOB Wuhan</div>
                    <div className="text-base font-bold text-white mt-0.5">
                      ${calc.unitMin}-${calc.unitMax}
                    </div>
                    <div className="text-[10px] text-white/60">USD / m2 ref.</div>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-white/55">Container Mode:</span>
                    <span className={calc.fitsStandardHQ ? "text-emerald-300 font-semibold text-right" : "text-amber-300 font-semibold text-right"}>
                      {calc.containerMode}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-white/55">Production Lead Time:</span>
                    <span className="text-white font-medium text-right">{build.leadDays}</span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-white/55">Process Note:</span>
                    <span className="text-white/80 text-right">{build.hstNote}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRequestQuote}
                className="mt-4 w-full py-3.5 rounded-lg bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm transition-colors cursor-pointer"
              >
                Send This Spec for Exact FOB / CIF Quote
              </button>
              <p className="mt-2 text-[11px] text-white/45 text-center">
                Reference FOB pricing excludes ocean freight &amp; Open-Top steel rack surcharge. Exact quote returned within 24h.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
