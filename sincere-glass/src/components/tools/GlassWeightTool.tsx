"use client";
// SG-TOOL-GLASS-WEIGHT-V1
import { useState, useMemo } from "react";
import Link from "next/link";
import { useQuote } from "@/lib/QuoteContext";

type BuildMode = "monolithic" | "laminated" | "igu" | "laminated-igu";
type InterlayerType = "pvb" | "sgp";

const MONO_MM = [3, 4, 5, 6, 8, 10, 12, 15, 19];
const INTERLAYER_MM = [0.76, 1.14, 1.52, 2.28, 3.04];

export default function GlassWeightTool() {
  const { openQuote } = useQuote();

  const [mode, setMode] = useState<BuildMode>("laminated");
  const [ply1, setPly1] = useState<number>(8);
  const [ply2, setPly2] = useState<number>(8);
  const [ply3, setPly3] = useState<number>(6);
  const [tripleIgu, setTripleIgu] = useState<boolean>(false);
  const [threePlyLami, setThreePlyLami] = useState<boolean>(false);
  const [interlayerType, setInterlayerType] = useState<InterlayerType>("sgp");
  const [interlayerMm, setInterlayerMm] = useState<number>(1.52);

  const [widthMm, setWidthMm] = useState<number>(1800);
  const [heightMm, setHeightMm] = useState<number>(3000);
  const [qty, setQty] = useState<number>(50);
  const [cratePct, setCratePct] = useState<number>(10);

  const calc = useMemo(() => {
    const w = Math.max(200, Math.min(3600, widthMm || 1800));
    const h = Math.max(200, Math.min(16000, heightMm || 3000));
    const n = Math.max(1, Math.min(10000, qty || 50));
    const areaPerPanel = (w / 1000) * (h / 1000);
    const totalArea = areaPerPanel * n;

    // Soda-lime float density = 2,500 kg/m3 -> 2.5 kg/m2 per mm
    // PVB density ~ 1,070 kg/m3 -> 1.07 kg/m2 per mm
    // SGP ionoplast density ~ 950 kg/m3 -> 0.95 kg/m2 per mm
    const interlayerDensity = interlayerType === "pvb" ? 1.07 : 0.95;

    let glassMmTotal = ply1;
    let interlayerWeightPerM2 = 0;
    let sealSpacerPerM2 = 0;
    let specLabel = "";
    let defaultProduct = "Tempered Glass";

    if (mode === "monolithic") {
      glassMmTotal = ply1;
      specLabel = ply1 + " mm Monolithic Float / Tempered";
      defaultProduct = "Tempered Glass";
    } else if (mode === "laminated") {
      const interlayersCount = threePlyLami ? 2 : 1;
      glassMmTotal = threePlyLami ? ply1 + ply2 + ply3 : ply1 + ply2;
      interlayerWeightPerM2 = interlayerMm * interlayerDensity * interlayersCount;
      const code = interlayerType.toUpperCase();
      specLabel = threePlyLami
        ? ply1 + "+" + interlayerMm + code + "+" + ply2 + "+" + interlayerMm + code + "+" + ply3 + " mm (3-Ply Laminated)"
        : ply1 + "+" + interlayerMm + code + "+" + ply2 + " mm Laminated";
      defaultProduct = "Laminated Glass";
    } else if (mode === "igu") {
      glassMmTotal = tripleIgu ? ply1 + ply2 + ply3 : ply1 + ply2;
      // Aluminum/warm-edge spacer + desiccant + PIB + secondary silicone allowance (~0.9 kg/m2 double, ~1.6 kg/m2 triple)
      sealSpacerPerM2 = tripleIgu ? 1.6 : 0.9;
      specLabel = tripleIgu
        ? ply1 + "+12Ar+" + ply2 + "+12Ar+" + ply3 + " mm Triple IGU"
        : ply1 + "+12Ar+" + ply2 + " mm Double IGU";
      defaultProduct = "Insulated Glass";
    } else {
      // Laminated IGU: Outboard ply1 + Argon cavity + Inboard laminated (ply2 + interlayer + ply3)
      glassMmTotal = ply1 + ply2 + ply3;
      interlayerWeightPerM2 = interlayerMm * interlayerDensity;
      sealSpacerPerM2 = 1.0;
      specLabel =
        ply1 + "T + 12Ar + (" + ply2 + "+" + interlayerMm + interlayerType.toUpperCase() + "+" + ply3 + ") Laminated IGU";
      defaultProduct = "Insulated Glass";
    }

    const kgPerM2 = glassMmTotal * 2.5 + interlayerWeightPerM2 + sealSpacerPerM2;
    const lbPerFt2 = kgPerM2 * 0.204816;
    const panelNetKg = areaPerPanel * kgPerM2;
    const panelNetLbs = panelNetKg * 2.20462;

    const totalNetKg = panelNetKg * n;
    const totalNetTons = totalNetKg / 1000;

    const isJumbo = w > 2400 || h > 3660;
    const exceedsWuhan = w > 3300 || h > 15000;
    const effectiveCratePct = isJumbo ? Math.max(cratePct, 14) : cratePct;
    const totalGrossTons = totalNetTons * (1 + effectiveCratePct / 100);

    // Rigging / handling tier
    let handlingTier = "Manual Carry (2 Glaziers + Suction Cups)";
    let handlingTone = "text-emerald-300";
    if (panelNetKg > 250) {
      handlingTier = "Heavy Crane + Powered Vacuum Lifter (Rigging Plan Required)";
      handlingTone = "text-red-300";
    } else if (panelNetKg > 100) {
      handlingTier = "Mechanical Vacuum Lifter / Mini-Crane Required";
      handlingTone = "text-amber-300";
    } else if (panelNetKg > 45) {
      handlingTier = "3-4 Glaziers with Heavy-Duty Suction Cups or A-Frame Dolly";
      handlingTone = "text-sky-300";
    }

    // Container count estimate (21.0 t gross road-safe limit per 20'GP / standard export container)
    const containers21t = Math.max(1, Math.ceil(totalGrossTons / 21.0));
    const containers25t = Math.max(1, Math.ceil(totalGrossTons / 25.0));

    return {
      w,
      h,
      n,
      areaPerPanel,
      totalArea,
      glassMmTotal,
      kgPerM2,
      lbPerFt2,
      panelNetKg,
      panelNetLbs,
      totalNetTons,
      totalGrossTons,
      effectiveCratePct,
      isJumbo,
      exceedsWuhan,
      handlingTier,
      handlingTone,
      containers21t,
      containers25t,
      specLabel,
      defaultProduct: isJumbo ? "Jumbo Glass" : defaultProduct,
    };
  }, [mode, ply1, ply2, ply3, tripleIgu, threePlyLami, interlayerType, interlayerMm, widthMm, heightMm, qty, cratePct]);

  const handleQuote = () => {
    const msg =
      "Glass Weight Calculator Spec: " +
      calc.specLabel +
      " | Size: " +
      calc.w +
      " x " +
      calc.h +
      " mm (" +
      calc.areaPerPanel.toFixed(2) +
      " m2/pc, " +
      calc.panelNetKg.toFixed(1) +
      " kg/pc) | Qty: " +
      calc.n +
      " pcs (" +
      Math.round(calc.totalArea) +
      " m2) | Est. Gross Weight: " +
      calc.totalGrossTons.toFixed(2) +
      " tons (~" +
      calc.containers21t +
      " container(s) at 21t road limit). Please quote FOB Wuhan / CIF.";
    openQuote(calc.defaultProduct, msg);
  };

  return (
    <div className="rounded-2xl border border-[#3A4250]/60 bg-[#151921] p-5 sm:p-7 shadow-2xl">
      {/* Mode selector tabs */}
      <div className="mb-6">
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-2">
          1. Select Glass Construction Type
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(
            [
              ["monolithic", "Monolithic (Single Lite)"],
              ["laminated", "Laminated (PVB / SGP)"],
              ["igu", "Insulated Glass (IGU)"],
              ["laminated-igu", "Laminated IGU"],
            ] as [BuildMode, string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              className={
                "px-3 py-2.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer " +
                (mode === k
                  ? "bg-[#DAA745]/20 border-[#DAA745] text-white"
                  : "bg-[#1C1F26] border-[#3A4250]/50 text-[#8B95A5] hover:border-white/30")
              }
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {/* Thickness & Interlayer inputs */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-6 border-b border-[#3A4250]/40">
        <div className="md:col-span-3">
          <label htmlFor="gw-ply1" className="block text-xs text-[#8B95A5] mb-1.5">
            {mode === "monolithic" ? "Glass Thickness (mm)" : "Outer Lite (mm)"}
          </label>
          <select
            id="gw-ply1"
            value={ply1}
            onChange={(e) => setPly1(Number(e.target.value))}
            className="w-full rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 px-3 py-2 text-sm text-white focus:border-[#DAA745] focus:outline-none"
          >
            {MONO_MM.map((m) => (
              <option key={m} value={m}>
                {m} mm
              </option>
            ))}
          </select>
        </div>

        {mode !== "monolithic" && (
          <div className="md:col-span-3">
            <label htmlFor="gw-ply2" className="block text-xs text-[#8B95A5] mb-1.5">
              {mode === "laminated-igu" ? "Inner Lami Ply A (mm)" : "Second Lite (mm)"}
            </label>
            <select
              id="gw-ply2"
              value={ply2}
              onChange={(e) => setPly2(Number(e.target.value))}
              className="w-full rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 px-3 py-2 text-sm text-white focus:border-[#DAA745] focus:outline-none"
            >
              {MONO_MM.map((m) => (
                <option key={m} value={m}>
                  {m} mm
                </option>
              ))}
            </select>
          </div>
        )}

        {(mode === "laminated-igu" || (mode === "igu" && tripleIgu) || (mode === "laminated" && threePlyLami)) && (
          <div className="md:col-span-3">
            <label htmlFor="gw-ply3" className="block text-xs text-[#8B95A5] mb-1.5">
              {mode === "laminated-igu" ? "Inner Lami Ply B (mm)" : "Third Lite (mm)"}
            </label>
            <select
              id="gw-ply3"
              value={ply3}
              onChange={(e) => setPly3(Number(e.target.value))}
              className="w-full rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 px-3 py-2 text-sm text-white focus:border-[#DAA745] focus:outline-none"
            >
              {MONO_MM.map((m) => (
                <option key={m} value={m}>
                  {m} mm
                </option>
              ))}
            </select>
          </div>
        )}

        {(mode === "laminated" || mode === "laminated-igu") && (
          <div className="md:col-span-3">
            <label htmlFor="gw-interlayer" className="block text-xs text-[#8B95A5] mb-1.5">
              Interlayer Type &amp; Gauge
            </label>
            <div className="flex gap-2">
              <select
                aria-label="Interlayer type"
                value={interlayerType}
                onChange={(e) => setInterlayerType(e.target.value as InterlayerType)}
                className="w-20 rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 px-2 py-2 text-sm text-white focus:border-[#DAA745] focus:outline-none"
              >
                <option value="pvb">PVB</option>
                <option value="sgp">SGP</option>
              </select>
              <select
                id="gw-interlayer"
                value={interlayerMm}
                onChange={(e) => setInterlayerMm(Number(e.target.value))}
                className="flex-1 rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 px-2.5 py-2 text-sm text-white focus:border-[#DAA745] focus:outline-none"
              >
                {INTERLAYER_MM.map((g) => (
                  <option key={g} value={g}>
                    {g} mm
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {mode === "igu" && (
          <div className="md:col-span-3 flex items-end">
            <label className="flex items-center gap-2 rounded-lg bg-[#1C1F26] border border-[#3A4250]/50 px-3 py-2 text-xs text-[#F2F0ED] cursor-pointer w-full">
              <input
                type="checkbox"
                checked={tripleIgu}
                onChange={(e) => setTripleIgu(e.target.checked)}
                className="accent-[#DAA745]"
              />
              <span>Triple-Pane IGU (3 Lites)</span>
            </label>
          </div>
        )}

        {mode === "laminated" && (
          <div className="md:col-span-3 flex items-end">
            <label className="flex items-center gap-2 rounded-lg bg-[#1C1F26] border border-[#3A4250]/50 px-3 py-2 text-xs text-[#F2F0ED] cursor-pointer w-full">
              <input
                type="checkbox"
                checked={threePlyLami}
                onChange={(e) => setThreePlyLami(e.target.checked)}
                className="accent-[#DAA745]"
              />
              <span>3-Ply Structural Fin</span>
            </label>
          </div>
        )}
      </div>

      {/* Dimensions, Qty & Crate Allowance */}
      <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label htmlFor="gw-w" className="block text-xs text-[#8B95A5] mb-1.5">
            Panel Width (mm)
          </label>
          <input
            id="gw-w"
            type="number"
            min={200}
            max={3600}
            step={100}
            value={widthMm}
            onChange={(e) => setWidthMm(Number(e.target.value))}
            className="w-full rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 px-3 py-2 text-sm text-white focus:border-[#DAA745] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="gw-h" className="block text-xs text-[#8B95A5] mb-1.5">
            Panel Height (mm)
          </label>
          <input
            id="gw-h"
            type="number"
            min={200}
            max={16000}
            step={100}
            value={heightMm}
            onChange={(e) => setHeightMm(Number(e.target.value))}
            className="w-full rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 px-3 py-2 text-sm text-white focus:border-[#DAA745] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="gw-qty" className="block text-xs text-[#8B95A5] mb-1.5">
            Quantity (panels)
          </label>
          <input
            id="gw-qty"
            type="number"
            min={1}
            max={10000}
            step={10}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="w-full rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 px-3 py-2 text-sm text-white focus:border-[#DAA745] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="gw-crate" className="block text-xs text-[#8B95A5] mb-1.5">
            Export Crate Weight (%)
          </label>
          <select
            id="gw-crate"
            value={cratePct}
            onChange={(e) => setCratePct(Number(e.target.value))}
            className="w-full rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 px-3 py-2 text-sm text-white focus:border-[#DAA745] focus:outline-none"
          >
            <option value={8}>8% (Heavy Plywood End-Cap)</option>
            <option value={10}>10% (Standard Export Crates)</option>
            <option value={14}>14% (Welded Steel A-Frames)</option>
          </select>
        </div>
      </div>

      {/* Jumbo Threshold Auto-Bridge to /products/jumbo-glass */}
      {calc.isJumbo && (
        <div className="mt-5 rounded-xl border border-[#DAA745]/60 bg-[#DAA745]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-[#F2F0ED] leading-relaxed">
            <strong className="text-[#DAA745] block mb-0.5">
              Jumbo Dimension Detected (&gt; 2,400 x 3,660 mm Standard 40&apos;HQ Limit)
            </strong>
            {calc.exceedsWuhan
              ? "Input exceeds our 3,300 x 15,000 mm Wuhan furnace/autoclave maximum. Contact our engineers to verify custom splicing."
              : "This panel fits our 3.3 m x 15 m Wuhan jumbo line, but requires 40' Open-Top / Flat-Rack loading and welded steel A-frames (+14% tare applied below)."}
          </div>
          <Link
            href="/products/jumbo-glass"
            className="shrink-0 px-4 py-2 rounded-lg bg-[#DAA745] hover:bg-[#e5b85c] text-[#14171D] text-xs font-bold text-center transition-colors"
          >
            View 3.3m x 15m Jumbo Specs &rarr;
          </Link>
        </div>
      )}

      {/* Results Dashboard */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-xl bg-[#1C1F26] border border-[#3A4250]/50 p-4">
          <div className="text-[11px] uppercase tracking-wider text-[#8B95A5]">Unit Weight</div>
          <div className="text-2xl font-bold text-white mt-1">
            {calc.kgPerM2.toFixed(2)} <span className="text-xs font-normal text-[#8B95A5]">kg/m2</span>
          </div>
          <div className="text-xs text-[#8B95A5] mt-0.5">{calc.lbPerFt2.toFixed(2)} lb/ft2</div>
        </div>

        <div className="rounded-xl bg-[#1C1F26] border border-[#3A4250]/50 p-4">
          <div className="text-[11px] uppercase tracking-wider text-[#8B95A5]">Single Panel Net</div>
          <div className="text-2xl font-bold text-[#DAA745] mt-1">
            {calc.panelNetKg.toFixed(1)} <span className="text-xs font-normal text-[#8B95A5]">kg</span>
          </div>
          <div className="text-xs text-[#8B95A5] mt-0.5">
            {Math.round(calc.panelNetLbs).toLocaleString()} lbs ({calc.areaPerPanel.toFixed(2)} m2/pc)
          </div>
        </div>

        <div className="rounded-xl bg-[#1C1F26] border border-[#3A4250]/50 p-4">
          <div className="text-[11px] uppercase tracking-wider text-[#8B95A5]">Total Net / Gross</div>
          <div className="text-2xl font-bold text-white mt-1">
            {calc.totalGrossTons.toFixed(2)} <span className="text-xs font-normal text-[#8B95A5]">tons gross</span>
          </div>
          <div className="text-xs text-[#8B95A5] mt-0.5">
            {calc.totalNetTons.toFixed(2)}t net + {calc.effectiveCratePct}% crates ({Math.round(calc.totalArea).toLocaleString()} m2)
          </div>
        </div>

        <div className="rounded-xl bg-[#1C1F26] border border-[#3A4250]/50 p-4">
          <div className="text-[11px] uppercase tracking-wider text-[#8B95A5]">Est. Containers</div>
          <div className="text-2xl font-bold text-white mt-1">
            {calc.containers21t} <span className="text-xs font-normal text-[#8B95A5]">x 20&apos;GP / OT</span>
          </div>
          <div className="text-xs text-[#8B95A5] mt-0.5">
            At 21t road limit ({calc.containers25t} at 25t sea max)
          </div>
        </div>
      </div>

      {/* Rigging & CTA Strip */}
      <div className="mt-5 rounded-xl bg-[#1C1F26] border border-[#3A4250]/40 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="text-xs space-y-1">
          <div className="text-[#8B95A5]">
            <strong className="text-white">Spec Summary:</strong> {calc.specLabel}
          </div>
          <div className="text-[#8B95A5]">
            <strong className="text-white">Site Rigging Advisory:</strong>{" "}
            <span className={calc.handlingTone + " font-semibold"}>{calc.handlingTier}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleQuote}
          className="shrink-0 px-5 py-3 rounded-lg bg-[#DAA745] hover:bg-[#e5b85c] text-[#14171D] text-xs font-bold transition-colors cursor-pointer"
        >
          Get 24h Factory Quote &amp; Packing List
        </button>
      </div>
    </div>
  );
}
