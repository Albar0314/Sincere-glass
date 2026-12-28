"use client";

import { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

type ScenarioKey = "facade" | "typhoon" | "resort" | "jumbo-lobby";

interface ScenarioSpec {
  tab: string;
  title: string;
  climateChallenge: string;
  recommendedBuildUp: string;
  keyMetrics: string[];
  antiMoldPacking: string;
  fobRange: string;
  quoteProduct: string;
}

const SCENARIOS: Record<ScenarioKey, ScenarioSpec> = {
  facade: {
    tab: "Tropical High-Rise Facade",
    title: "Singapore / Bangkok / Jakarta Commercial Curtain Wall",
    climateChallenge: "Year-round 80-90% RH, intense vertical solar load, strict cooling energy budgets (Green Mark / TREES).",
    recommendedBuildUp: "8mm FT Double-Silver Low-E (#2) + 12mm Argon Warm-Edge + 8mm FT Clear (with 12mm perimeter edge deletion)",
    keyMetrics: ["SHGC: 0.24-0.30", "VLT: 45-55%", "U-Value: ~1.5 W/m2K", "Mandatory 10-15mm Low-E edge deletion"],
    antiMoldPacking: "Fumigation-free plywood crate + kraft/interleaving powder + 6-8x 500g silica/calcium chloride desiccants + PE vapor wrap.",
    fobRange: "$34-$48 / m2 FOB Wuhan",
    quoteProduct: "Low-E Glass",
  },
  typhoon: {
    tab: "Coastal Typhoon Zone",
    title: "Manila / Cebu / Da Nang High-Wind Curtain Wall & Skylight",
    climateChallenge: "Cyclonic wind pressures (>2.5 kPa), flying debris impact, and post-breakage overhead retention.",
    recommendedBuildUp: "8mm FT + 1.52mm SGP (SentryGlas) + 8mm FT Laminated, or Laminated IGU (6+1.52PVB+6 + 12A + 8mm Low-E)",
    keyMetrics: ["5x stiffer than PVB at 40 C", "Exposed-edge moisture resistance", "ASTM C1172 / EN 14449 compliant"],
    antiMoldPacking: "Heavy-duty steel-strapped export crate + corner edge guards + desiccants + moisture-barrier container liner.",
    fobRange: "$48-$92 / m2 FOB Wuhan",
    quoteProduct: "Laminated Glass",
  },
  resort: {
    tab: "Coastal Resort & Balustrade",
    title: "Phuket / Bali / Sentosa Salt-Mist Railings & Pool Enclosures",
    climateChallenge: "Salt-spray corrosion, constant rain splashing on exposed glass edges, and thermal shock.",
    recommendedBuildUp: "8mm + 1.52mm SGP + 8mm Low-Iron Tempered Laminated (polished exposed edges, EN 14179 HST optional)",
    keyMetrics: ["Zero edge delamination in salt air", "Ultra-clear Fe2O3 <= 0.010%", "CNC holes & cutouts before tempering"],
    antiMoldPacking: "Cork-pad separation (zero powder residue on polished edges) + sealed PE wrap + desiccant poles.",
    fobRange: "$55-$85 / m2 FOB Wuhan",
    quoteProduct: "Laminated Glass",
  },
  "jumbo-lobby": {
    tab: "3.3m x 15m Jumbo Lobby",
    title: "Airport, Mall & Luxury Hotel Oversized Podium Glazing",
    climateChallenge: "6m-12m tall mullion-free spans requiring minimal optical distortion and heavy rigging coordination.",
    recommendedBuildUp: "10mm + 1.52mm SGP + 10mm + 1.52mm SGP + 10mm Low-Iron Triple Laminated (up to 3.3m x 15m)",
    keyMetrics: ["Max Wuhan autoclave: 3.3m x 15m", "40' Open-Top steel A-frame loading", "Full HST & batch QC logs"],
    antiMoldPacking: "Custom welded steel A-frame racks inside 40' Open-Top container + waterproof tarpaulin + container desiccants.",
    fobRange: "$95-$165 / m2 FOB Wuhan",
    quoteProduct: "Jumbo Glass",
  },
};

export default function TropicalGlassSpecMatrix() {
  const { openQuote } = useQuote();
  const [active, setActive] = useState<ScenarioKey>("facade");
  const cur = SCENARIOS[active];

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/60 bg-[#181B22] p-5 md:p-6 text-[#F2F0ED]">
      <div className="mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#DAA745]">
          Interactive Tropical Specification Selector
        </span>
        <h3 className="text-lg font-bold text-[#F2F0ED] mt-1 m-0">
          Recommended Build-Up &amp; Anti-Mold Packing by ASEAN Project Type
        </h3>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setActive(key)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold border transition cursor-pointer ${
              active === key
                ? "border-[#DAA745] bg-[#DAA745] text-[#1C1F26]"
                : "border-[#3A4250] bg-[#1C1F26] text-[#C4CBD6] hover:border-[#DAA745]/50"
            }`}
          >
            {SCENARIOS[key].tab}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-4 md:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base font-bold text-[#F2F0ED] m-0">{cur.title}</h4>
          <span className="rounded-md bg-[#DAA745]/15 border border-[#DAA745]/40 px-2.5 py-1 text-xs font-semibold text-[#DAA745]">
            {cur.fobRange}
          </span>
        </div>

        <p className="text-xs md:text-sm text-[#8B95A5] m-0">
          <strong className="text-[#F2F0ED]">Climate Risk: </strong>
          {cur.climateChallenge}
        </p>

        <div className="rounded-lg bg-[#13161C] border border-[#3A4250]/40 p-3">
          <div className="text-[11px] uppercase tracking-wider text-[#DAA745] font-semibold">
            Recommended Wuhan Factory Build-Up
          </div>
          <div className="text-sm font-medium text-[#F2F0ED] mt-1">{cur.recommendedBuildUp}</div>
        </div>

        <div className="flex flex-wrap gap-2">
          {cur.keyMetrics.map((m) => (
            <span
              key={m}
              className="rounded-md border border-[#3A4250] bg-[#181B22] px-2.5 py-1 text-xs text-[#C4CBD6]"
            >
              {m}
            </span>
          ))}
        </div>

        <p className="text-xs text-[#C4CBD6] m-0 pt-1">
          <strong className="text-[#DAA745]">Sea-Freight Anti-Mold Packing: </strong>
          {cur.antiMoldPacking}
        </p>
      </div>

      <div className="mt-4 pt-4 border-t border-[#3A4250]/40 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[#8B95A5]">
          Source: Sincere Glass Wuhan factory data (2026). Data verified: 2026-12-28.
        </span>
        <button
          type="button"
          onClick={() =>
            openQuote(
              cur.quoteProduct,
              "Southeast Asia Tropical Spec Quote | Scenario: " + cur.title + " | Build-up: " + cur.recommendedBuildUp
            )
          }
          className="rounded-lg bg-[#DAA745] px-4 py-2 text-xs font-bold text-[#1C1F26] transition hover:bg-[#e5b85c] cursor-pointer"
        >
          Request Quote for This Tropical Spec
        </button>
      </div>
    </div>
  );
}
