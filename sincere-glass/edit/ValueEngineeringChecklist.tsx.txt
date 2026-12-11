"use client";

import React, { useState } from "react";

interface LeverItem {
  id: string;
  label: string;
  impactPct: number; // negative = savings, positive = hidden surcharge
  detail: string;
}

const LEVERS: LeverItem[] = [
  {
    id: "sheet_yield",
    label: "Align facade module widths to 2,140mm / 2,440mm raw float stock (avoid 2,600mm offcut waste)",
    impactPct: -8,
    detail: "Cutting 2,600mm wide panels from 3,300mm jumbo sheets leaves 700mm unusable offcuts that are billed into your m2 price.",
  },
  {
    id: "pvb_vs_sgp",
    label: "Reserve SGP ionoplast for exposed-edge railings/canopies; keep framed curtain wall on 1.52mm PVB",
    impactPct: -14,
    detail: "Swapping framed vision lites from SGP back to 1.52mm architectural PVB cuts interlayer cost by more than half without compromising framed safety.",
  },
  {
    id: "fcl_consolidation",
    label: "Consolidate mixed thicknesses into one 20ft FCL instead of two separate LCL shipments",
    impactPct: -7,
    detail: "Sincere Glass mixes 10.76mm, 13.52mm, and IGU crates inside one 20ft GP container, eliminating double LCL CFS destination charges.",
  },
  {
    id: "form_e",
    label: "Claim ASEAN-China FORM E Certificate of Origin (Singapore, Malaysia, Philippines, Thailand, Vietnam)",
    impactPct: -6,
    detail: "Reduces standard 5-10% MFN laminated glass import tariffs down to 0% across participating ASEAN ports.",
  },
  {
    id: "cnc_cutouts",
    label: "Heavy CNC processing: spider holes, notch cutouts, and flat-polished edges on every lite",
    impactPct: 12,
    detail: "Each countersunk hole or patch-fitting notch adds machine setup time and slightly raises tempering breakage allowance.",
  },
  {
    id: "jumbo_over_4m",
    label: "Oversized jumbo panels exceeding 3.66m length (requiring open-top container & special A-frames)",
    impactPct: 18,
    detail: "Our Wuhan autoclave handles up to 3.3m x 15m, but panels over 3.66m require 40ft Open-Top containers and heavy steel racks.",
  },
];

export default function ValueEngineeringChecklist() {
  const [selected, setSelected] = useState<string[]>(["sheet_yield", "fcl_consolidation"]);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const netImpact = LEVERS.filter((l) => selected.includes(l.id)).reduce(
    (sum, l) => sum + l.impactPct,
    0
  );

  return (
    <div className="my-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-slate-900">
            Commercial Value-Engineering &amp; Hidden Surcharge Simulator
          </h4>
          <p className="text-xs text-slate-600">
            Toggle the specification and logistics choices that apply to your tender to preview net
            cost impact against a baseline quote.
          </p>
        </div>
        <div className="rounded-xl bg-slate-900 px-4 py-2 text-center text-white">
          <div className="text-[10px] uppercase tracking-wider text-slate-400">Net Quote Shift</div>
          <div
            className={`text-lg font-bold ${
              netImpact <= 0 ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {netImpact > 0 ? `+${netImpact}%` : `${netImpact}%`}
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {LEVERS.map((item) => {
          const isOn = selected.includes(item.id);
          const isSaving = item.impactPct < 0;
          return (
            <div
              key={item.id}
              onClick={() => toggle(item.id)}
              role="checkbox"
              aria-checked={isOn}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggle(item.id);
                }
              }}
              className={`cursor-pointer rounded-xl border p-3.5 transition ${
                isOn
                  ? isSaving
                    ? "border-emerald-400 bg-emerald-50/60"
                    : "border-rose-300 bg-rose-50/60"
                  : "border-slate-200 bg-slate-50/50 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[11px] font-bold ${
                      isOn
                        ? isSaving
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-rose-600 bg-rose-600 text-white"
                        : "border-slate-400 bg-white"
                    }`}
                  >
                    {isOn ? "x" : ""}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{item.label}</div>
                    {isOn && <div className="mt-1 text-xs text-slate-700">{item.detail}</div>}
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded px-2 py-0.5 text-xs font-bold ${
                    isSaving ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                  }`}
                >
                  {isSaving ? `${item.impactPct}%` : `+${item.impactPct}%`}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
