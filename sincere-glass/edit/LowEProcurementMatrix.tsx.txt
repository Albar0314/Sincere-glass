"use client";

import { useState } from "react";

interface ScenarioRow {
  id: string;
  title: string;
  regionHint: string;
  hardCoat: { verdict: "PASS" | "CAUTION" | "AVOID"; note: string };
  singleSilver: { verdict: "PASS" | "CAUTION" | "AVOID"; note: string };
  doubleTriple: { verdict: "PASS" | "CAUTION" | "AVOID"; note: string };
  thirdOption: string;
}

const SCENARIOS: ScenarioRow[] = [
  {
    id: "gcc-curtain-wall",
    title: "High-Rise Commercial Facade & Hotel Curtain Wall",
    regionHint: "UAE, Saudi Arabia, Qatar, Oman, Singapore, Manila",
    hardCoat: {
      verdict: "AVOID",
      note: "SHGC 0.56-0.64 fails cooling-load budgets and drives oversized HVAC chillers.",
    },
    singleSilver: {
      verdict: "CAUTION",
      note: "Usable on shaded north facades (SHGC 0.38-0.45), weak on direct west sun.",
    },
    doubleTriple: {
      verdict: "PASS",
      note: "Optimal spec: SHGC 0.20-0.32 on Surface #2 with LSG 2.0-2.35 and neutral aesthetics.",
    },
    thirdOption:
      "Add 30-50% ceramic frit on Surface #2 or a body-tinted outer lite when west-facing solar glare exceeds glazing-only targets.",
  },
  {
    id: "coastal-export",
    title: "High-Humidity Coastal & Tropical Ocean-Freight Orders",
    regionHint: "Southeast Asia, Gulf Coast, Coastal LATAM (80%+ RH)",
    hardCoat: {
      verdict: "PASS",
      note: "Zero silver oxidation risk in unsealed crates; however, thermal performance remains modest.",
    },
    singleSilver: {
      verdict: "PASS",
      note: "Reliable only when factory performs 10-15 mm CNC edge deletion and dual-seal IGU assembly before shipping.",
    },
    doubleTriple: {
      verdict: "PASS",
      note: "Never import raw unsealed soft-coat jumbo sheets into humid ports; always import finished dual-seal argon IGUs.",
    },
    thirdOption:
      "If local jobsite glazing requires cutting sheets on arrival, specify pyrolytic solar-reflective coated glass or body-tinted tempered glass.",
  },
  {
    id: "monolithic-retrofit",
    title: "Monolithic Single-Pane Partitions, Doors & Secondary Glazing",
    regionHint: "Interior commercial fit-outs, transit shelters, non-IGU frames",
    hardCoat: {
      verdict: "PASS",
      note: "Only Low-E type that resists scratching, cleaning detergents, and open-air humidity.",
    },
    singleSilver: {
      verdict: "AVOID",
      note: "Exposed silver oxidizes, hazes, and corrodes within weeks outside a sealed IGU.",
    },
    doubleTriple: {
      verdict: "AVOID",
      note: "Strictly prohibited in monolithic exposed applications; requires hermetic IGU cavity.",
    },
    thirdOption:
      "For single-pane solar shading without an IGU frame, use body-tinted tempered glass (Ford blue, euro grey, bronze) or pyrolytic reflective glass.",
  },
  {
    id: "curved-wholesale",
    title: "Curved Facades & Price-Sensitive Regional Wholesale",
    regionHint: "Commercial mall atriums, distributor container stock",
    hardCoat: {
      verdict: "PASS",
      note: "Bends and tempers cleanly without delicate silver-layer burn-off; long warehouse shelf life.",
    },
    singleSilver: {
      verdict: "CAUTION",
      note: "Requires temperable soft-coat grade + forced-convection bending furnace + immediate IGU sealing.",
    },
    doubleTriple: {
      verdict: "CAUTION",
      note: "Curved double-silver IGUs carry 200-500 m2 MOQs and higher optical distortion checks.",
    },
    thirdOption:
      "Use flat segmented faceted double-silver IGUs to cut curved Low-E capex by 35-50% while preserving solar performance.",
  },
];

function badgeClass(v: "PASS" | "CAUTION" | "AVOID") {
  if (v === "PASS") return "bg-emerald-500/15 text-emerald-300 border-emerald-500/40";
  if (v === "CAUTION") return "bg-amber-500/15 text-amber-300 border-amber-500/40";
  return "bg-rose-500/15 text-rose-300 border-rose-500/40";
}

export default function LowEProcurementMatrix() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const active = SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];

  return (
    <div className="my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1C1F26] p-5 sm:p-6 text-[#F2F0ED]">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] m-0">
        B2B Specifier Decision Matrix
      </p>
      <h3 className="text-lg font-bold text-[#F2F0ED] mt-1 mb-4">
        Match Your Procurement Scenario to the Right Coating (or Third Option)
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
        {SCENARIOS.map((s) => {
          const isSelected = s.id === active.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              className={
                "text-left rounded-xl p-3.5 border transition-all cursor-pointer " +
                (isSelected
                  ? "bg-[#242934] border-[#DAA745] text-[#F2F0ED]"
                  : "bg-[#13161C] border-[#3A4250]/60 text-[#94A3B8] hover:border-[#DAA745]/50")
              }
            >
              <div className="text-sm font-bold text-[#F2F0ED]">{s.title}</div>
              <div className="text-xs text-[#8B95A5] mt-1">{s.regionHint}</div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { label: "Hard-Coat (Pyrolytic)", data: active.hardCoat },
          { label: "Single-Silver Soft-Coat", data: active.singleSilver },
          { label: "Double / Triple-Silver Soft-Coat", data: active.doubleTriple },
        ].map((col) => (
          <div key={col.label} className="rounded-xl bg-[#13161C] border border-[#3A4250]/50 p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-[#F2F0ED]">{col.label}</span>
              <span
                className={
                  "px-2 py-0.5 rounded-full text-[11px] font-bold border " + badgeClass(col.data.verdict)
                }
              >
                {col.data.verdict}
              </span>
            </div>
            <p className="text-xs text-[#CBD5E1] leading-relaxed m-0">{col.data.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-[#DAA745]/35 bg-[#DAA745]/10 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#DAA745] m-0">
          Third-Option Alternative
        </p>
        <p className="text-sm text-[#F2F0ED] mt-1 mb-0 leading-relaxed">{active.thirdOption}</p>
      </div>
    </div>
  );
}
