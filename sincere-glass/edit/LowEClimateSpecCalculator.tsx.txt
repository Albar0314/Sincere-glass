"use client";

import React, { useState, useMemo } from "react";
import { useQuote } from "@/lib/QuoteContext";

type ClimateKey = "middle-east" | "southeast-asia" | "latin-america" | "temperate-cold";
type StructureKey = "double-igu" | "laminated-igu" | "triple-igu";
type CoatingKey = "single-silver" | "double-silver" | "triple-silver" | "hard-coat";
type SubstrateKey = "clear" | "low-iron";

interface ClimatePreset {
  label: string;
  regionNote: string;
  defaultCoating: CoatingKey;
  defaultSurface: string;
  tripleSurface: string;
  targetShgc: string;
  priority: string;
}

const CLIMATES: Record<ClimateKey, ClimatePreset> = {
  "middle-east": {
    label: "Middle East / GCC (50 C Desert)",
    regionNote: "Dubai, Riyadh, Doha, Muscat - extreme solar load & thermal stress",
    defaultCoating: "double-silver",
    defaultSurface: "Surface #2 (outer lite, cavity side)",
    tripleSurface: "Surface #2 + #5 (dual solar + thermal)",
    targetShgc: "0.20 - 0.34",
    priority: "Solar heat rejection + HST against NiS",
  },
  "southeast-asia": {
    label: "Southeast Asia (Tropical High-Humidity)",
    regionNote: "Singapore, Manila, Bangkok, Ho Chi Minh, Jakarta - intense sun & moisture",
    defaultCoating: "double-silver",
    defaultSurface: "Surface #2 (outer lite, cavity side)",
    tripleSurface: "Surface #2 + #5 (tropical acoustic/thermal)",
    targetShgc: "0.24 - 0.38",
    priority: "Low SHGC + 10-15 mm edge deletion + dual-seal moisture barrier",
  },
  "latin-america": {
    label: "Latin America (Coastal & Highland)",
    regionNote: "Mexico City, Lima, Santiago, Bogota, Panama - mixed UV & diurnal swing",
    defaultCoating: "double-silver",
    defaultSurface: "Surface #2 (solar-control commercial)",
    tripleSurface: "Surface #2 + #5 (high-altitude thermal)",
    targetShgc: "0.28 - 0.42",
    priority: "Balanced daylight (VLT 50-65%) + solar control",
  },
  "temperate-cold": {
    label: "Cold / Heating-Dominated",
    regionNote: "Northern Europe, Canada, high-altitude winter zones - heat retention",
    defaultCoating: "single-silver",
    defaultSurface: "Surface #3 (inner lite, cavity side)",
    tripleSurface: "Surface #2 + #5 (ultra-low Ug <= 0.7 W/m2K)",
    targetShgc: "0.42 - 0.58",
    priority: "Passive solar gain + minimum Ug U-value",
  },
};

const COATINGS: Record<
  CoatingKey,
  {
    label: string;
    emissivity: string;
    vlt: string;
    shgcDouble: number;
    ugDouble: number;
    ugTriple: number;
    lsg: string;
    upliftUsd: number;
    edgeDeletion: boolean;
  }
> = {
  "hard-coat": {
    label: "Pyrolytic Hard-Coat (SnO2)",
    emissivity: "0.15 - 0.20",
    vlt: "70% - 76%",
    shgcDouble: 0.58,
    ugDouble: 1.9,
    ugTriple: 1.2,
    lsg: "1.25",
    upliftUsd: 6,
    edgeDeletion: false,
  },
  "single-silver": {
    label: "Single-Silver Soft-Coat (MSVD)",
    emissivity: "0.06 - 0.08",
    vlt: "60% - 72%",
    shgcDouble: 0.42,
    ugDouble: 1.5,
    ugTriple: 0.9,
    lsg: "1.55",
    upliftUsd: 9,
    edgeDeletion: true,
  },
  "double-silver": {
    label: "Double-Silver Soft-Coat (MSVD)",
    emissivity: "0.03 - 0.04",
    vlt: "45% - 66%",
    shgcDouble: 0.29,
    ugDouble: 1.35,
    ugTriple: 0.72,
    lsg: "1.95",
    upliftUsd: 14,
    edgeDeletion: true,
  },
  "triple-silver": {
    label: "Triple-Silver Soft-Coat (MSVD)",
    emissivity: "0.02 - 0.03",
    vlt: "38% - 62%",
    shgcDouble: 0.22,
    ugDouble: 1.3,
    ugTriple: 0.65,
    lsg: "2.25",
    upliftUsd: 22,
    edgeDeletion: true,
  },
};

const STRUCTURES: Record<
  StructureKey,
  { label: string; makeup: string; baseFob: number; weightKgM2: number }
> = {
  "double-igu": {
    label: "Double-Pane Tempered IGU",
    makeup: "6T Low-E + 12A (90% Ar) + 6T",
    baseFob: 34,
    weightKgM2: 30,
  },
  "laminated-igu": {
    label: "Laminated Safety + Low-E IGU",
    makeup: "8T Low-E + 16A (90% Ar) + 6T+1.52PVB+6T",
    baseFob: 64,
    weightKgM2: 51.6,
  },
  "triple-igu": {
    label: "Triple-Pane Dual Low-E IGU",
    makeup: "6T Low-E(#2) + 12Ar + 6T + 12Ar + 6T Low-E(#5)",
    baseFob: 62,
    weightKgM2: 45,
  },
};

export default function LowEClimateSpecCalculator() {
  const { openQuote } = useQuote();
  const [climate, setClimate] = useState<ClimateKey>("middle-east");
  const [structure, setStructure] = useState<StructureKey>("double-igu");
  const [coating, setCoating] = useState<CoatingKey>("double-silver");
  const [substrate, setSubstrate] = useState<SubstrateKey>("clear");
  const [area, setArea] = useState<number>(500);
  const [includeHst, setIncludeHst] = useState<boolean>(true);

  const handleClimateChange = (next: ClimateKey) => {
    setClimate(next);
    setCoating(CLIMATES[next].defaultCoating);
    setIncludeHst(next === "middle-east" || next === "southeast-asia");
  };

  const result = useMemo(() => {
    const c = CLIMATES[climate];
    const s = STRUCTURES[structure];
    const k = COATINGS[coating];

    const lowIronAdd = substrate === "low-iron" ? (structure === "double-igu" ? 16 : 24) : 0;
    const hstAdd = includeHst ? (structure === "double-igu" ? 8 : 11) : 0;
    const volumeMult = area >= 2000 ? 0.92 : area >= 800 ? 0.96 : area < 150 ? 1.1 : 1.0;

    const unitLow = Math.round((s.baseFob + k.upliftUsd + lowIronAdd + hstAdd) * volumeMult * 0.94);
    const unitHigh = Math.round((s.baseFob + k.upliftUsd + lowIronAdd + hstAdd) * volumeMult * 1.12);
    const totalLow = unitLow * area;
    const totalHigh = unitHigh * area;

    const estUg = structure === "triple-igu" ? k.ugTriple : k.ugDouble;
    const estShgc =
      structure === "triple-igu" ? Number((k.shgcDouble * 0.85).toFixed(2)) : k.shgcDouble;
    const surfaceRec = structure === "triple-igu" ? c.tripleSurface : c.defaultSurface;
    const totalTons = Number(((area * s.weightKgM2) / 1000).toFixed(1));
    const containers20gp = Math.max(1, Math.ceil(totalTons / 21));

    const warning =
      (climate === "middle-east" || climate === "southeast-asia") && coating === "hard-coat"
        ? "Caution: Hard-coat Low-E (SHGC ~0.58) admits excessive solar heat in Gulf and tropical facades. Upgrade to double- or triple-silver soft-coat on Surface #2."
        : null;

    return {
      c,
      s,
      k,
      unitLow,
      unitHigh,
      totalLow,
      totalHigh,
      estUg,
      estShgc,
      surfaceRec,
      totalTons,
      containers20gp,
      warning,
    };
  }, [climate, structure, coating, substrate, area, includeHst]);

  const handleQuote = () => {
    const msg = [
      "Low-E Pillar Spec Request (FOB Wuhan 2026):",
      `Climate Zone: ${result.c.label}`,
      `Structure: ${result.s.label} (${result.s.makeup})`,
      `Coating: ${result.k.label} on ${result.surfaceRec}`,
      `Substrate: ${substrate === "low-iron" ? "Ultra-Clear Low Iron" : "Standard Clear Float"}`,
      `HST (EN 14179): ${includeHst ? "Yes, included" : "No"}`,
      `Estimated Area: ${area} m2 (~${result.totalTons} MT / ~${result.containers20gp} x 20'GP)`,
      `Indicative FOB Wuhan Band: $${result.unitLow}-$${result.unitHigh}/m2`,
    ].join("\n");
    openQuote("Low-E Glass", msg);
  };

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250] bg-[#161920] p-6 md:p-8 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3A4250]/70 pb-4 mb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Interactive Engineering Estimator
          </span>
          <h3 className="text-xl font-bold text-[#F2F0ED] mt-1">
            Commercial Low-E Spec &amp; 2026 FOB Wuhan Calculator
          </h3>
        </div>
        <span className="rounded-full bg-[#DAA745]/15 border border-[#DAA745]/40 px-3 py-1 text-xs font-medium text-[#DAA745]">
          MOQ: 100 m&sup2; | Max: 3.3 m &times; 15 m
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5] mb-2">
              1. Project Climate Zone
            </label>
            <div className="grid sm:grid-cols-2 gap-2">
              {(Object.keys(CLIMATES) as ClimateKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleClimateChange(key)}
                  aria-pressed={climate === key}
                  className={`text-left rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                    climate === key
                      ? "border-[#DAA745] bg-[#DAA745]/15 text-[#F2F0ED] font-semibold"
                      : "border-[#3A4250] bg-[#1C1F26] text-[#8B95A5] hover:border-[#8B95A5]"
                  }`}
                >
                  {CLIMATES[key].label}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#8B95A5] mt-1.5">{result.c.regionNote}</p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5] mb-2">
              2. Low-E Coating Architecture
            </label>
            <div className="grid sm:grid-cols-2 gap-2">
              {(Object.keys(COATINGS) as CoatingKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCoating(key)}
                  aria-pressed={coating === key}
                  className={`text-left rounded-lg border px-3 py-2 text-sm transition-colors ${
                    coating === key
                      ? "border-[#DAA745] bg-[#DAA745]/15 text-[#F2F0ED] font-semibold"
                      : "border-[#3A4250] bg-[#1C1F26] text-[#8B95A5] hover:border-[#8B95A5]"
                  }`}
                >
                  {COATINGS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5] mb-2">
              3. IGU / Facade Structure
            </label>
            <div className="grid sm:grid-cols-3 gap-2">
              {(Object.keys(STRUCTURES) as StructureKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStructure(key)}
                  aria-pressed={structure === key}
                  className={`text-left rounded-lg border px-3 py-2 text-xs transition-colors ${
                    structure === key
                      ? "border-[#DAA745] bg-[#DAA745]/15 text-[#F2F0ED] font-semibold"
                      : "border-[#3A4250] bg-[#1C1F26] text-[#8B95A5] hover:border-[#8B95A5]"
                  }`}
                >
                  <div>{STRUCTURES[key].label}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5] mb-2">
                4. Float Substrate
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["clear", "low-iron"] as SubstrateKey[]).map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSubstrate(sub)}
                    aria-pressed={substrate === sub}
                    className={`rounded-lg border px-3 py-2 text-xs transition-colors ${
                      substrate === sub
                        ? "border-[#DAA745] bg-[#DAA745]/15 text-[#F2F0ED] font-semibold"
                        : "border-[#3A4250] bg-[#1C1F26] text-[#8B95A5]"
                    }`}
                  >
                    {sub === "clear" ? "Standard Clear" : "Ultra-Clear Low Iron"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5] mb-2">
                5. Heat-Soak Test (EN 14179)
              </label>
              <button
                type="button"
                onClick={() => setIncludeHst(!includeHst)}
                aria-pressed={includeHst}
                className={`w-full rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  includeHst
                    ? "border-emerald-500/70 bg-emerald-500/15 text-emerald-300"
                    : "border-[#3A4250] bg-[#1C1F26] text-[#8B95A5]"
                }`}
              >
                {includeHst ? "HST Included (Recommended for Facades)" : "No HST (Standard Tempered)"}
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-semibold uppercase tracking-wider text-[#8B95A5]">
                6. Project Glazing Area
              </span>
              <span className="font-bold text-[#DAA745]">{area.toLocaleString()} m&sup2;</span>
            </div>
            <input
              type="range"
              min={100}
              max={5000}
              step={50}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              aria-label="Project glazing area in square meters"
              className="w-full accent-[#DAA745]"
            />
            <div className="flex justify-between text-[11px] text-[#8B95A5] mt-1">
              <span>100 m&sup2; (MOQ)</span>
              <span>1,000 m&sup2;</span>
              <span>2,500 m&sup2;</span>
              <span>5,000 m&sup2;</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-[#3A4250] bg-[#1C1F26] p-5 flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
              Indicative 2026 FOB Wuhan Range
            </div>
            <div className="text-3xl font-bold text-[#DAA745] mt-1">
              ${result.unitLow} - ${result.unitHigh}{" "}
              <span className="text-sm font-normal text-[#8B95A5]">USD / m&sup2;</span>
            </div>
            <div className="text-xs text-[#8B95A5] mt-1">
              Est. Order Subtotal ({area.toLocaleString()} m&sup2;):{" "}
              <strong className="text-[#F2F0ED]">
                ${result.totalLow.toLocaleString()} - ${result.totalHigh.toLocaleString()}
              </strong>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-4">
              <div className="rounded-lg bg-[#161920] border border-[#3A4250]/60 p-3">
                <div className="text-[11px] text-[#8B95A5]">Center Ug (U-Value)</div>
                <div className="text-base font-bold text-[#F2F0ED]">{result.estUg} W/m&sup2;K</div>
              </div>
              <div className="rounded-lg bg-[#161920] border border-[#3A4250]/60 p-3">
                <div className="text-[11px] text-[#8B95A5]">Typical SHGC</div>
                <div className="text-base font-bold text-[#F2F0ED]">{result.estShgc}</div>
              </div>
              <div className="rounded-lg bg-[#161920] border border-[#3A4250]/60 p-3">
                <div className="text-[11px] text-[#8B95A5]">Visible Light (VLT)</div>
                <div className="text-base font-bold text-[#F2F0ED]">{result.k.vlt}</div>
              </div>
              <div className="rounded-lg bg-[#161920] border border-[#3A4250]/60 p-3">
                <div className="text-[11px] text-[#8B95A5]">LSG Ratio (VLT/SHGC)</div>
                <div className="text-base font-bold text-emerald-400">{result.k.lsg}</div>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-xs text-[#C5CCD6] border-t border-[#3A4250]/70 pt-3">
              <div>
                <span className="text-[#8B95A5]">Recommended Surface:</span>{" "}
                <strong className="text-[#F2F0ED]">{result.surfaceRec}</strong>
              </div>
              <div>
                <span className="text-[#8B95A5]">Edge Deletion:</span>{" "}
                <strong className="text-[#F2F0ED]">
                  {result.k.edgeDeletion
                    ? "Mandatory 10-15 mm CNC perimeter deletion"
                    : "Not required (pyrolytic tin-oxide bond)"}
                </strong>
              </div>
              <div>
                <span className="text-[#8B95A5]">Est. Net Weight / Load:</span>{" "}
                <strong className="text-[#F2F0ED]">
                  {result.totalTons} MT (~{result.containers20gp} &times; 20&apos;GP @ 21 MT cap)
                </strong>
              </div>
            </div>

            {result.warning && (
              <div className="mt-3 rounded-lg border border-amber-500/50 bg-amber-500/10 p-3 text-xs text-amber-200">
                {result.warning}
              </div>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-[#3A4250]/70">
            <button
              type="button"
              onClick={handleQuote}
              className="w-full rounded-lg bg-[#DAA745] hover:bg-[#e5b659] text-[#14171D] font-bold py-3 px-4 text-sm transition-colors cursor-pointer"
            >
              Request 24h FOB Wuhan Quote With This Spec
            </button>
            <p className="text-[11px] text-[#8B95A5] mt-2 text-center">
              Source: Sincere Glass Wuhan factory data (2026). Includes China 3C, Tier-1 float MTC &amp; batch QC.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
