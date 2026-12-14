"use client";

import React, { useState } from "react";

interface ScenarioItem {
  id: string;
  label: string;
  regionFit: string;
  process: string;
  buildUp: string;
  typicalRadius: string;
  toleranceNote: string;
  whyItWins: string;
}

const SCENARIOS: ScenarioItem[] = [
  {
    id: "revolving_door",
    label: "Hotel Lobby Revolving Door Drum",
    regionFit: "Dubai, Riyadh, Doha, Singapore",
    process: "Curved Tempered Laminated",
    buildUp: "6T + 1.52 PVB + 6T (13.52 mm) or 8T + 1.52 PVB + 8T",
    typicalRadius: "1,100 - 2,200 mm",
    toleranceNote:
      "Hold +/-1.0 mm radius tolerance; specify 2.28 mm PVB if radius drops below 1,200 mm to avoid edge bubbles.",
    whyItWins:
      "Absorbs luggage impacts and heavy foot traffic without catastrophic drop-out while maintaining crystal-clear sightlines in low-iron float.",
  },
  {
    id: "mall_balustrade",
    label: "Mall Atrium Curved Balustrade",
    regionFit: "Bangkok, Manila, Kuala Lumpur, Mexico City",
    process: "Curved Tempered Laminated (Exposed Edge)",
    buildUp: "8T + 1.52 SGP + 8T or 10T + 1.52 SGP + 10T",
    typicalRadius: "900 - 3,500 mm",
    toleranceNote:
      "Allow +/-3 mm fit clearance inside continuous base shoes; SGP resists tropical humidity edge-clouding far better than standard PVB.",
    whyItWins:
      "SGP delivers 5x tear stiffness over PVB so the balustrade remains standing as a fall barrier even if both curved tempered lites break.",
  },
  {
    id: "panoramic_lift",
    label: "Panoramic Elevator Shaft & Cab",
    regionFit: "GCC Commercial Towers & ASEAN Airports",
    process: "Curved Tempered Laminated",
    buildUp: "6T + 1.52 PVB + 6T or 8T + 2.28 PVB + 8T",
    typicalRadius: "750 - 1,800 mm",
    toleranceNote:
      "Confirm exact arc height (<= 2,600 mm) and CNC-drilled spider/clamp hole coordinates before bending; zero post-temper drilling allowed.",
    whyItWins:
      "Prevents glass fragments from dropping down the shaft and dampens mechanical elevator noise by 3-5 dB compared to monolithic curved tempered.",
  },
  {
    id: "curved_facade_igu",
    label: "High-Sun Curved Curtain Wall IGU",
    regionFit: "Middle East, Southeast Asia & LATAM Coastal",
    process: "Curved Tempered Laminated + Curved IGU",
    buildUp: "(6T Low-E + 1.52 PVB + 6T) + 12A/16Ar + 8T",
    typicalRadius: "1,500 - 6,000 mm",
    toleranceNote:
      "Requires CNC-bent aluminum spacer matching panel radius plus dual-seal PIB + structural silicone; allow 35-45 working days FOB Wuhan.",
    whyItWins:
      "Combines solar-control SHGC reduction, wind-load resistance, and overhead safety retention in a single factory-sealed curved unit.",
  },
  {
    id: "boutique_showcase",
    label: "Tight-Radius Luxury Showcase / Counter",
    regionFit: "Flagship Retail & Museum Interiors",
    process: "Hot-Bent Annealed Laminated (Low Iron)",
    buildUp: "6A + 1.52 EVA/PVB + 6A (Low Iron)",
    typicalRadius: "300 - 500 mm",
    toleranceNote:
      "Tight radii below 500 mm cannot pass through a bending-tempering air quench; gravity slumping with ultra-clear low-iron avoids distortion.",
    whyItWins:
      "Achieves dramatic tight-radius corners with laminated anti-smash security where solar thermal shock is not a factor.",
  },
];

export default function BentVsCurvedDecisionMatrix() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const current = SCENARIOS.find((s) => s.id === selectedId)!;

  return (
    <div className="my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1B222C] p-6 shadow-lg">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
          Commercial Application Matcher
        </p>
        <h3 className="mt-1 text-lg font-bold text-[#F2F0ED]">
          Pick Your Building Zone to See the Right Curved Laminated Spec
        </h3>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-all ${
              s.id === selectedId
                ? "border-[#DAA745] bg-[#DAA745]/15 text-[#F2F0ED]"
                : "border-[#3A4250]/60 bg-[#131820] text-[#8B95A5] hover:border-[#DAA745]/40"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 rounded-xl border border-[#3A4250]/50 bg-[#131820] p-5 md:grid-cols-2">
        <div className="space-y-3 text-sm">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-[#8B95A5]">
              Recommended Process
            </span>
            <span className="font-bold text-[#DAA745]">{current.process}</span>
          </div>
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-[#8B95A5]">
              Typical Build-Up
            </span>
            <span className="font-semibold text-[#F2F0ED]">{current.buildUp}</span>
          </div>
          <div className="flex flex-wrap gap-6">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#8B95A5]">
                Typical Radius
              </span>
              <span className="font-medium text-[#F2F0ED]">{current.typicalRadius}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#8B95A5]">
                Active Project Hubs
              </span>
              <span className="font-medium text-[#F2F0ED]">{current.regionFit}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 text-xs leading-relaxed text-[#8B95A5]">
          <div className="rounded-lg border border-[#3A4250]/50 bg-[#1B222C] p-3">
            <strong className="text-[#F2F0ED]">Why this spec wins: </strong>
            {current.whyItWins}
          </div>
          <div className="rounded-lg border border-amber-400/30 bg-amber-500/5 p-3">
            <strong className="text-amber-200">Factory tolerance &amp; CAD note: </strong>
            {current.toleranceNote}
          </div>
        </div>
      </div>
    </div>
  );
}
