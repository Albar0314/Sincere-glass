"use client";
// SG-ART46-MIDDLE-EAST-IMPORT-V1
import { useState } from "react";

type StageId = 1 | 2 | 3 | 4 | 5;

interface Stage {
  id: StageId;
  short: string;
  title: string;
  timing: string;
  owner: string;
  docs: string;
  riskFix: string;
}

const STAGES: Stage[] = [
  {
    id: 1,
    short: "1. Spec & HS Lock",
    title: "Stage 1: Glazing Schedule, HS Code (7007/7008) & Marking Lock",
    timing: "Day 1 - 3",
    owner: "Buyer + Sincere Glass Wuhan",
    docs: "CAD panel schedule, glass build-up (SHGC/HST), exact HS codes (7007.19 tempered, 7007.29 laminated, 7008.00 IGU), and mandatory 'Made in China' marking rule.",
    riskFix: "Saudi Arabia rejects unlabelled crates or glass lacking country-of-origin marking. Lock ceramic silk-screen or crate stencil format before cutting starts.",
  },
  {
    id: 2,
    short: "2. Production & QC",
    title: "Stage 2: Wuhan Fabrication, HST & Third-Party Witness Inspection",
    timing: "Day 4 - 22",
    owner: "Sincere Glass Factory (Wuhan)",
    docs: "China 3C (GB 15763 / GB/T 11944), Tier-1 float Mill Test Certificates (CSG/Xinyi), factory batch QC log, and optional SGS / Intertek / TUV witness report.",
    riskFix: "Book third-party inspection 48 hours before final crating so inspectors verify edge deletion, thickness, and fragmentation tests before lids are nailed shut.",
  },
  {
    id: 3,
    short: "3. SABER / CoO Docs",
    title: "Stage 3: SABER (PCoC & SCoC) & Chamber-Attested Export Papers",
    timing: "Day 18 - 25 (Parallel)",
    owner: "Importer (KSA) + Exporter (China)",
    docs: "Saudi SABER Product CoC (valid 1 yr) + Shipment CoC (per shipment), CCPIT Certificate of Origin, Commercial Invoice, Packing List, and non-wood declaration.",
    riskFix: "Never wait until the vessel sails to open SABER PCoC. Register the HS code on saber.sa during production so SCoC issues within 48 hours of final packing list.",
  },
  {
    id: 4,
    short: "4. Crating & Sailing",
    title: "Stage 4: Anti-Moisture Plywood Crating & Shanghai/Ningbo Sailing",
    timing: "Day 23 - 45",
    owner: "Factory + Forwarder",
    docs: "Ocean Bill of Lading (B/L), fumigation-free plywood crate photos, container loading tally, desiccant & interleaving powder/paper confirmation, ICC-A insurance.",
    riskFix: "Gulf sea transit crosses high-humidity equatorial zones. Require interleaving paper + desiccant bags + strapped A-frames to stop glass corrosion (white haze).",
  },
  {
    id: 5,
    short: "5. GCC Clearance",
    title: "Stage 5: Destination Port Clearance (Jebel Ali / Dammam / Doha / Muscat)",
    timing: "Day 45 - 50",
    owner: "Buyer's Customs Broker",
    docs: "Telex Release or Original B/L, attested CoO & Invoice, SABER SCoC (for KSA), FASAH/Dubai Trade/Bayan portal filing, duty (5%) + local VAT payment.",
    riskFix: "Request 14 days free detention/demurrage from the shipping line at booking. Standard 7 days free time is easily burned if a single invoice value mismatches SABER.",
  },
];

export default function GccCustomsFlowSVG() {
  const [activeId, setActiveId] = useState<StageId>(3);
  const current = STAGES.find((s) => s.id === activeId) || STAGES[2];

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/50 bg-[#1B212C] p-5 text-[#F2F0ED]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Interactive GCC Customs &amp; SABER Flowchart
          </span>
          <h3 className="text-base font-bold text-white mt-0.5">
            5-Stage China to Middle East Glass Clearance Workflow
          </h3>
        </div>
        <span className="text-[11px] text-[#94A3B8]">Click any stage below to inspect required documents</span>
      </div>

      <div className="bg-[#12161F] rounded-xl p-3 sm:p-4 border border-white/10 overflow-x-auto">
        <svg
          viewBox="0 0 760 118"
          className="w-full min-w-[640px] h-auto"
          role="img"
          aria-label="5-stage customs clearance and SABER certification workflow for importing architectural glass from China to the Middle East"
        >
          <rect x="0" y="0" width="760" height="118" fill="#12161F" rx="8" />
          {STAGES.map((st, idx) => {
            const x = 14 + idx * 149;
            const isActive = st.id === activeId;
            return (
              <g
                key={st.id}
                onClick={() => setActiveId(st.id)}
                style={{ cursor: "pointer" }}
                role="button"
                tabIndex={0}
                aria-label={st.title}
              >
                {idx < STAGES.length - 1 && (
                  <line
                    x1={x + 134}
                    y1={56}
                    x2={x + 149}
                    y2={56}
                    stroke={isActive ? "#DAA745" : "#475569"}
                    strokeWidth="2"
                  />
                )}
                <rect
                  x={x}
                  y={20}
                  width={134}
                  height={72}
                  rx="8"
                  fill={isActive ? "#DAA745" : "#1E293B"}
                  stroke={isActive ? "#FDE68A" : "#334155"}
                  strokeWidth="1.5"
                />
                <text
                  x={x + 67}
                  y={48}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="bold"
                  fill={isActive ? "#14171D" : "#F8FAFC"}
                >
                  {st.short}
                </text>
                <text
                  x={x + 67}
                  y={69}
                  textAnchor="middle"
                  fontSize="10"
                  fill={isActive ? "#1E293B" : "#94A3B8"}
                >
                  {st.timing}
                </text>
              </g>
            );
          })}
          <text x="16" y="109" fill="#64748B" fontSize="10">
            Source: Sincere Glass Wuhan Export Desk (2026) - Parallel SABER/CoO prep avoids GCC port demurrage
          </text>
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {STAGES.map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={() => setActiveId(st.id)}
            className={
              "px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer " +
              (activeId === st.id
                ? "bg-[#DAA745] text-[#14171D]"
                : "bg-white/5 text-[#94A3B8] hover:bg-white/10")
            }
          >
            {st.short}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-[#12161F] border border-white/10 p-4 text-xs space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-white m-0">{current.title}</h4>
          <span className="px-2 py-0.5 rounded bg-white/10 text-[#DAA745] font-mono text-[11px]">
            {current.timing} | {current.owner}
          </span>
        </div>
        <p className="text-[#CBD5E1] m-0">
          <strong className="text-white">Mandatory Documents:</strong> {current.docs}
        </p>
        <p className="text-[#CBD5E1] m-0">
          <strong className="text-amber-300">Customs Delay Prevention:</strong> {current.riskFix}
        </p>
      </div>
    </div>
  );
}
