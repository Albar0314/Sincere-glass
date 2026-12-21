"use client";

import React, { useState } from "react";

interface QCCheck {
  id: string;
  stage: string;
  parameter: string;
  passRule: string;
  cautionRule: string;
  rejectRule: string;
  factoryTool: string;
}

const QC_CHECKS: QCCheck[] = [
  {
    id: "substrate",
    stage: "1. Incoming Float Audit",
    parameter: "Temperable Coating Verification & MTC",
    passRule: "Float Mill Test Certificate (MTC) explicitly lists Temperable / Post-Temperable Low-E grade; intact desiccant-sealed crate within shelf-life window.",
    cautionRule: "Opened crate stored >7 days in >65% RH workshop without nitrogen/climate protection; inspect edges for micro-oxidation spots.",
    rejectRule: "Annealed-only (non-temperable) soft-coat stock loaded into furnace, or missing float batch code (risk of severe facade color mismatch).",
    factoryTool: "Float MTC + UV / tin-side detector + surface ohmmeter"
  },
  {
    id: "edge-deletion",
    stage: "2. Pre-IGU Edge Deletion",
    parameter: "10-15 mm CNC Perimeter Coating Removal",
    passRule: "Clean, continuous 10-15 mm silver removal along all four edges matching IGU sightline; zero conductive residue under ohmmeter check.",
    cautionRule: "Inconsistent 8-10 mm deletion width risking silicone contact with remaining dielectric edge.",
    rejectRule: "No edge deletion on soft-coat Low-E, or manual grinding wheel scratches extending into visible daylight area.",
    factoryTool: "Automated CNC abrasive deletion head + continuity meter"
  },
  {
    id: "color-delta",
    stage: "3. Post-Tempering Color",
    parameter: "Batch Color Consistency (CIE Lab Delta-E)",
    passRule: "Delta-E <= 2.5 (<= 2.0 for flagship triple-silver towers) measured across tempered lites from the same coating campaign.",
    cautionRule: "Delta-E 2.6 - 3.5 between tempered vision panes and annealed/heat-strengthened spandrels; requires visual mockup sign-off.",
    rejectRule: "Mixing annealed-grade and temperable-grade Low-E on the same facade elevation, or visible rainbow haze from overheating.",
    factoryTool: "Portable spectrophotometer (CIE D65 / 10 deg observer)"
  },
  {
    id: "flatness",
    stage: "4. Optical Flatness",
    parameter: "Roller Wave, Bow & Edge Lift (ASTM C1048 / EN 12150)",
    passRule: "Roller wave <= 0.15 mm peak-to-valley (<= 0.10 mm for reflective facade specs); overall bow <= 0.2% of length.",
    cautionRule: "Roller wave 0.16 - 0.25 mm; acceptable for residential/interior partitions but noticeable on large reflective curtain walls.",
    rejectRule: "Roller wave > 0.30 mm, severe center-roller pick-up marks, or visible quench-air anisotropy blotches under normal daylight.",
    factoryTool: "Flatness gauge / 300 mm straightedge + zebra-board scanner"
  },
  {
    id: "hst",
    stage: "5. Safety & NiS Screening",
    parameter: "Fragmentation (3C / EN 12150) & Optional HST (EN 14179)",
    passRule: "Minimum 40 particles per 50x50 mm square (GB 15763.2 / EN 12150); calibrated 290 C +/- 10 C 2-hour HST soak chart signed per batch.",
    cautionRule: "No HST specified on high-rise (>10m) monolithic or exterior Low-E curtain wall panels; confirm client accepts NiS risk waiver.",
    rejectRule: "Large elongated splinters (>75 mm) on break test, or uncalibrated HST oven lacking thermocouple glass-surface logs.",
    factoryTool: "Destructive break box + 12-channel HST thermocouple logger"
  }
];

export default function LowETemperingQCMatrix() {
  const [activeId, setActiveId] = useState<string>(QC_CHECKS[0].id);
  const active = QC_CHECKS.find((c) => c.id === activeId) || QC_CHECKS[0];

  return (
    <div className="my-8 rounded-2xl border border-[#3A4250]/50 bg-[#1B212C] p-6 text-[#F2F0ED]">
      <div className="mb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
          B2B Pre-Shipment Audit Matrix
        </span>
        <h3 className="mt-1 text-lg font-bold text-[#F2F0ED]">
          5-Stage Factory QC Checklist for Tempered Low-E Glass
        </h3>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[#3A4250]/50 pb-4" role="tablist" aria-label="Tempered Low-E QC Stages">
        {QC_CHECKS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={activeId === item.id}
            onClick={() => setActiveId(item.id)}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
              activeId === item.id
                ? "bg-[#DAA745] text-[#12161F]"
                : "border border-[#3A4250] bg-[#12161F] text-[#8B95A5] hover:text-[#F2F0ED]"
            }`}
          >
            {item.stage}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div className="text-base font-bold text-[#F2F0ED]">{active.parameter}</div>
          <div className="rounded-md bg-[#12161F] px-3 py-1 text-xs text-[#DAA745]">
            Inspection Tool: {active.factoryTool}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">Pass (Release to Pack)</div>
            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">{active.passRule}</p>
          </div>
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-400">Caution (Engineer Review)</div>
            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">{active.cautionRule}</p>
          </div>
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-400">Reject (Remake Required)</div>
            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">{active.rejectRule}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
