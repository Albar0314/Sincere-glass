"use client";

import { useState } from "react";

interface Stage {
  id: number;
  short: string;
  title: string;
  timing: string;
  owner: string;
  detail: string;
  pitfall: string;
}

const STAGES: Stage[] = [
  {
    id: 1,
    short: "1. HS & Spec Lock",
    title: "Confirm 8-Digit HS Code & Local National Marks",
    timing: "Day 1-3 (Pre-Deposit)",
    owner: "Importer + Sincere Glass Wuhan",
    detail:
      "Match glass build-up to the destination ASEAN tariff line (7007.19 tempered, 7007.29 laminated, 7008.00 IGU) and verify whether importer needs local BPS/ICC, TIS, QCVN, or SNI paperwork.",
    pitfall: "Wrong HS code on the invoice invalidates FORM E preferential zero-duty claims at destination customs.",
  },
  {
    id: 2,
    short: "2. Production & QC",
    title: "Wuhan Fabrication, 3C / MTC & Anti-Mold Packing",
    timing: "Day 4-22",
    owner: "Sincere Glass (Wuhan, China)",
    detail:
      "Forced-convection tempering, cleanroom lamination, or dual-seal Low-E IGU assembly. Pack in fumigation-free plywood crates with interleaving powder/paper and heavy desiccants. Optional SGS/Intertek witness test.",
    pitfall: "Skipping moisture barrier film or desiccants on sea voyages through the South China Sea causes alkaline glass staining.",
  },
  {
    id: 3,
    short: "3. Booking & Drafts",
    title: "Vessel Booking & Draft B/L + Invoice Check",
    timing: "3-5 Days Pre-Sailing",
    owner: "Freight Forwarder + Export Team",
    detail:
      "Align consignee legal name, exact crate count, gross/net weight, HS codes, and vessel name across Commercial Invoice, Packing List, and Bill of Lading before container gate-in.",
    pitfall: "A single typo in consignee name or weight mismatch between B/L and FORM E triggers a manual customs hold.",
  },
  {
    id: 4,
    short: "4. FORM E Issuance",
    title: "China Customs / CCPIT Issues Original FORM E",
    timing: "On or Within 3 Days of Sailing",
    owner: "Sincere Glass Export Docs",
    detail:
      "Apply for China-ASEAN Certificate of Origin (FORM E) under ACFTA rules (>=40% Chinese regional value content). Courier original blue/white FORM E or transmit via ASEAN Single Window e-FORM E where enabled.",
    pitfall: "Late FORM E application forces a retroactive stamp, which some destination ports scrutinize closely and delay release.",
  },
  {
    id: 5,
    short: "5. ASEAN Clearance",
    title: "0% Preferential Duty Filing & Crane Unloading",
    timing: "Arrival + 2-5 Working Days",
    owner: "Importer Customs Broker",
    detail:
      "Submit B/L, Invoice, Packing List, and FORM E to claim 0% ACFTA duty, pay local GST/VAT/PPN, and schedule forklift or overhead-crane unloading for 1.5-2.5 MT plywood crates.",
    pitfall: "Arriving without a heavy-duty forklift or spreader bar for 20'GP/40'OT crates causes container detention fees.",
  },
];

export default function AseanFormEFlowSVG() {
  const [activeId, setActiveId] = useState<number>(1);
  const current = STAGES.find((s) => s.id === activeId) || STAGES[0];

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/60 bg-[#181B22] p-5 md:p-6 text-[#F2F0ED]">
      <div className="mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#DAA745]">
          Interactive Clearance Map (Click Any Stage)
        </span>
        <h3 className="text-lg font-bold text-[#F2F0ED] mt-1 m-0">
          5-Stage China-to-ASEAN FORM E &amp; Port Release Workflow
        </h3>
      </div>

      <div className="overflow-x-auto pb-2">
        <svg
          viewBox="0 0 860 120"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-label="5-stage China to ASEAN FORM E customs clearance workflow diagram"
        >
          <line x1="85" y1="54" x2="775" y2="54" stroke="#3A4250" strokeWidth="3" strokeDasharray="6 4" />
          {STAGES.map((stage, idx) => {
            const cx = 85 + idx * 172;
            const isActive = stage.id === activeId;
            return (
              <g
                key={stage.id}
                onClick={() => setActiveId(stage.id)}
                style={{ cursor: "pointer" }}
              >
                <rect
                  x={cx - 72}
                  y={16}
                  width={144}
                  height={76}
                  rx={12}
                  fill={isActive ? "#DAA745" : "#1C1F26"}
                  stroke={isActive ? "#F2F0ED" : "#3A4250"}
                  strokeWidth={isActive ? 2 : 1.5}
                />
                <text
                  x={cx}
                  y={44}
                  textAnchor="middle"
                  fill={isActive ? "#1C1F26" : "#DAA745"}
                  fontSize="12"
                  fontWeight="700"
                >
                  {stage.short}
                </text>
                <text
                  x={cx}
                  y={66}
                  textAnchor="middle"
                  fill={isActive ? "#1C1F26" : "#8B95A5"}
                  fontSize="10"
                >
                  {stage.timing}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h4 className="text-sm md:text-base font-bold text-[#DAA745] m-0">
            Stage {current.id}: {current.title}
          </h4>
          <span className="text-xs text-[#8B95A5]">Owner: {current.owner}</span>
        </div>
        <p className="text-sm text-[#F2F0ED]/90 leading-relaxed m-0 mb-3">{current.detail}</p>
        <div className="rounded-lg border-l-2 border-amber-400 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
          <strong>Common Delay Trap: </strong>
          {current.pitfall}
        </div>
      </div>
    </div>
  );
}
