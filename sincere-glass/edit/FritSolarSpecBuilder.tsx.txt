"use client";

import React, { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

type PatternType = "dots" | "lines" | "full-coverage";
type FritColor = "white" | "light-grey" | "charcoal";
type SubstrateType = "clear" | "low-iron";
type AssemblyType = "monolithic" | "laminated" | "igu";

interface ColorProfile {
  label: string;
  vltFactor: number;
  shgcBaseReduction: number;
  thermalAbsorbRisk: "Low" | "Moderate" | "High";
  colorNote: string;
}

const COLOR_PROFILES: Record<FritColor, ColorProfile> = {
  white: {
    label: "Pure White / RAL 9003",
    vltFactor: 0.32,
    shgcBaseReduction: 0.42,
    thermalAbsorbRisk: "Low",
    colorNote: "Reflects solar radiation cleanly; requires low-iron substrate to avoid mint-green tint shift."
  },
  "light-grey": {
    label: "Architectural Light Grey / RAL 7035",
    vltFactor: 0.22,
    shgcBaseReduction: 0.48,
    thermalAbsorbRisk: "Moderate",
    colorNote: "Balanced daylight diffusion and glare control; popular for office curtain wall vision bands."
  },
  charcoal: {
    label: "Charcoal / Jet Black / RAL 9005",
    vltFactor: 0.05,
    shgcBaseReduction: 0.56,
    thermalAbsorbRisk: "High",
    colorNote: "High solar absorption; full tempering (ASTM C1048 FT) and Heat-Soak Testing strongly recommended."
  }
};

export default function FritSolarSpecBuilder() {
  const [pattern, setPattern] = useState<PatternType>("dots");
  const [coverage, setCoverage] = useState<number>(40);
  const [color, setColor] = useState<FritColor>("white");
  const [substrate, setSubstrate] = useState<SubstrateType>("low-iron");
  const [thicknessMm, setThicknessMm] = useState<number>(8);
  const [assembly, setAssembly] = useState<AssemblyType>("igu");
  const { openQuote } = useQuote();

  const effectiveCoverage = pattern === "full-coverage" ? 100 : coverage;
  const profile = COLOR_PROFILES[color];

  // Base optical numbers (6-12mm architectural float engineering model)
  const baseVlt = substrate === "low-iron" ? 90.5 - (thicknessMm - 6) * 0.2 : 87.5 - (thicknessMm - 6) * 0.6;
  const baseShgc = assembly === "igu" ? 0.52 : assembly === "laminated" ? 0.72 : 0.81;

  const covRatio = effectiveCoverage / 100;
  const estVlt = Math.max(
    1,
    Math.round(baseVlt * (1 - covRatio * (1 - profile.vltFactor)) * (assembly === "igu" ? 0.88 : 1))
  );
  const estShgc = +(
    Math.max(0.14, baseShgc * (1 - covRatio * profile.shgcBaseReduction))
  ).toFixed(2);

  // Indicative 2026 FOB Wuhan USD/m2 range
  const baseFloatRate = substrate === "low-iron" ? 26 + thicknessMm * 1.9 : 17 + thicknessMm * 1.25;
  const fritAdder = pattern === "full-coverage" ? 9 : 12;
  const assemblyMult = assembly === "igu" ? 1.85 : assembly === "laminated" ? 1.65 : 1.0;
  const lowPrice = Math.round((baseFloatRate + fritAdder) * assemblyMult);
  const highPrice = Math.round(lowPrice * 1.22);

  const recommendedSurface =
    assembly === "igu"
      ? "Surface #2 (inside sealed cavity on outer lite)"
      : assembly === "laminated"
        ? "Surface #2 or #3 (encapsulated or interior face; verify PVB/SGP adhesion)"
        : "Surface #2 (interior side, protected from exterior weather)";

  const hstAdvice =
    color === "charcoal" || effectiveCoverage >= 60
      ? "Mandatory FT + Recommended EN 14179 Heat-Soak Test (high thermal absorption)"
      : "Full Tempering (FT) fused at ~650-680 deg C; HST optional for high-rise";

  const colorShiftWarning =
    color === "white" && substrate === "clear"
      ? "Warning: White ceramic frit on standard clear float shifts visibly green. Switch to Low Iron (<0.01% Fe2O3) for true white."
      : null;

  const handleQuote = () => {
    const patternLabel =
      pattern === "dots"
        ? `Silk-Screen Dot Pattern (${effectiveCoverage}% coverage)`
        : pattern === "lines"
          ? `Silk-Screen Linear Pattern (${effectiveCoverage}% coverage)`
          : "Full-Coverage Opaque Ceramic Frit (100%)";
    const msg = [
      `Spec: ${patternLabel}`,
      `Color: ${profile.label}`,
      `Substrate: ${substrate === "low-iron" ? "Low Iron Ultra-Clear" : "Standard Clear Float"} (${thicknessMm}mm)`,
      `Assembly: ${assembly.toUpperCase()}`,
      `Est. VLT ~${estVlt}% | Est. SHGC ~${estShgc}`,
      `Target Surface: ${recommendedSurface}`
    ].join(" | ");
    openQuote("Ceramic Frit Glass", msg);
  };

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1C1F26] p-6 text-[#F2F0ED] shadow-lg md:p-8">
      <div className="border-b border-[#3A4250]/50 pb-5">
        <span className="inline-block rounded-full bg-[#DAA745]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
          Interactive Frit &amp; Solar Spec Builder
        </span>
        <h3 className="mt-2 text-2xl font-bold text-[#F2F0ED]">
          Ceramic Frit Coverage, VLT &amp; SHGC Estimator
        </h3>
        <p className="mt-1 text-sm text-[#8B95A5]">
          Model how dot/line coverage percentage, enamel color, and substrate choice change daylighting, solar heat gain, and indicative FOB Wuhan pricing.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
              1. Frit Pattern Type
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "dots", label: "Dot Matrix" },
                { id: "lines", label: "Linear / Louver" },
                { id: "full-coverage", label: "Full Flood (100%)" }
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPattern(p.id as PatternType)}
                  className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                    pattern === p.id
                      ? "border-[#DAA745] bg-[#DAA745] text-[#1C1F26]"
                      : "border-[#3A4250] bg-[#252A34] text-[#F2F0ED] hover:border-[#DAA745]/60"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {pattern !== "full-coverage" && (
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
                <label htmlFor="frit-coverage-slider">2. Frit Pattern Coverage (%)</label>
                <span className="text-sm font-bold text-[#DAA745]">{coverage}%</span>
              </div>
              <input
                id="frit-coverage-slider"
                aria-label="Frit pattern coverage percentage"
                type="range"
                min={20}
                max={80}
                step={10}
                value={coverage}
                onChange={(e) => setCoverage(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-[#DAA745]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-[#8B95A5]">
                <span>20% (High View)</span>
                <span>40-50% (Balanced Shading)</span>
                <span>80% (Privacy / Glare Control)</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="frit-color-select" className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
                3. Ceramic Enamel Color
              </label>
              <select
                id="frit-color-select"
                aria-label="Ceramic enamel color"
                value={color}
                onChange={(e) => setColor(e.target.value as FritColor)}
                className="mt-1.5 w-full rounded-lg border border-[#3A4250] bg-[#252A34] px-3 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none"
              >
                <option value="white">Pure White (RAL 9003 / 9010)</option>
                <option value="light-grey">Light Grey (RAL 7035)</option>
                <option value="charcoal">Charcoal / Black (RAL 9005)</option>
              </select>
            </div>

            <div>
              <label htmlFor="frit-substrate-select" className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
                4. Float Glass Substrate
              </label>
              <select
                id="frit-substrate-select"
                aria-label="Float glass substrate"
                value={substrate}
                onChange={(e) => setSubstrate(e.target.value as SubstrateType)}
                className="mt-1.5 w-full rounded-lg border border-[#3A4250] bg-[#252A34] px-3 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none"
              >
                <option value="low-iron">Low Iron Ultra-Clear (&lt;0.01% Fe2O3)</option>
                <option value="clear">Standard Clear Float (~0.11% Fe2O3)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="frit-thickness-select" className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
                5. Nominal Lite Thickness
              </label>
              <select
                id="frit-thickness-select"
                aria-label="Nominal glass thickness"
                value={thicknessMm}
                onChange={(e) => setThicknessMm(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-[#3A4250] bg-[#252A34] px-3 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none"
              >
                {[6, 8, 10, 12].map((mm) => (
                  <option key={mm} value={mm}>
                    {mm} mm
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="frit-assembly-select" className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
                6. Final Glazing Assembly
              </label>
              <select
                id="frit-assembly-select"
                aria-label="Final glazing assembly"
                value={assembly}
                onChange={(e) => setAssembly(e.target.value as AssemblyType)}
                className="mt-1.5 w-full rounded-lg border border-[#3A4250] bg-[#252A34] px-3 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none"
              >
                <option value="monolithic">Monolithic Tempered</option>
                <option value="laminated">Laminated Safety (PVB / SGP)</option>
                <option value="igu">Double Glazed IGU (+ Low-E)</option>
              </select>
            </div>
          </div>

          {colorShiftWarning && (
            <div className="rounded-lg border border-amber-400/50 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
              {colorShiftWarning}
            </div>
          )}
        </div>

        {/* Output Summary */}
        <div className="flex flex-col justify-between rounded-xl border border-[#3A4250]/70 bg-[#14171D] p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#3A4250]/50 pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
                Estimated Performance
              </span>
              <span className="rounded bg-[#DAA745]/20 px-2 py-0.5 text-xs font-bold text-[#DAA745]">
                {effectiveCoverage}% Frit
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-[#1C1F26] p-3">
                <div className="text-[11px] uppercase text-[#8B95A5]">Est. Visible Light (VLT)</div>
                <div className="mt-1 text-2xl font-bold text-[#F2F0ED]">{estVlt}%</div>
              </div>
              <div className="rounded-lg bg-[#1C1F26] p-3">
                <div className="text-[11px] uppercase text-[#8B95A5]">Est. Solar Factor (SHGC)</div>
                <div className="mt-1 text-2xl font-bold text-[#DAA745]">{estShgc}</div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-[#C5CCD6]">
              <div>
                <span className="font-semibold text-[#F2F0ED]">Recommended Surface: </span>
                {recommendedSurface}
              </div>
              <div>
                <span className="font-semibold text-[#F2F0ED]">Thermal / Tempering Rule: </span>
                {hstAdvice}
              </div>
              <div>
                <span className="font-semibold text-[#F2F0ED]">Indicative FOB Wuhan (2026): </span>
                <span className="font-bold text-[#DAA745]">${lowPrice} - ${highPrice} / m2</span>
                <span className="block text-[11px] text-[#8B95A5]">
                  Excludes one-time silk-screen frame fee ($120-$280 per unique pattern).
                </span>
              </div>
            </div>

            <p className="rounded-lg bg-[#1C1F26] p-3 text-xs leading-relaxed text-[#8B95A5]">
              {profile.colorNote}
            </p>
          </div>

          <button
            type="button"
            onClick={handleQuote}
            className="mt-5 w-full rounded-lg bg-[#DAA745] px-4 py-3 text-sm font-bold text-[#1C1F26] transition-colors hover:bg-[#e5b85c]"
          >
            Quote This Fritted Glass Spec &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
