"use client";

import React, { useState } from "react";

type ScenarioFilter = "all" | "gulf" | "tropical" | "jumbo" | "budget";

interface MatrixRow {
  id: string;
  tier: string;
  tags: ScenarioFilter[];
  vlt: string;
  shgc: string;
  ug: string;
  lsg: string;
  intlBenchmark: string;
  wuhanRoute: string;
  fobBand: string;
}

const ROWS: MatrixRow[] = [
  {
    id: "double-neutral",
    tier: "Double-Silver Neutral (60/28 class)",
    tags: ["gulf", "tropical", "jumbo"],
    vlt: "58% - 62%",
    shgc: "0.28 - 0.32",
    ug: "1.35 W/m2K",
    lsg: "1.95 - 2.10",
    intlBenchmark: "Matches Guardian SNX 60 / AGC Stopray Vision-60T optical envelope",
    wuhanRoute: "CSG / SYP / Xinyi temperable double-silver + 12mm CNC edge deletion + HST",
    fobBand: "$46 - $62/m2 (6T+12Ar+6T)",
  },
  {
    id: "double-bronze-grey",
    tier: "Double-Silver Tinted / Bronze (30/20 class)",
    tags: ["gulf", "tropical"],
    vlt: "28% - 38%",
    shgc: "0.20 - 0.25",
    ug: "1.35 W/m2K",
    lsg: "1.45 - 1.65",
    intlBenchmark: "Matches Gulf commercial tower bronze/grey solar-control baselines (VLT >= 25%, SHGC < 0.34)",
    wuhanRoute: "Tier-1 tinted or clear-base solar double-silver + mandatory 100% EN 14179 HST",
    fobBand: "$48 - $66/m2 (6T+12Ar+6T)",
  },
  {
    id: "triple-selective",
    tier: "Triple-Silver Ultra-Selective (70/32 or 50/23 class)",
    tags: ["gulf", "jumbo"],
    vlt: "48% - 66%",
    shgc: "0.22 - 0.28",
    ug: "1.30 W/m2K",
    lsg: "2.15 - 2.35",
    intlBenchmark: "Matches Guardian SNX 70/37 & Vitro Solarban 70 high-selectivity specs",
    wuhanRoute: "Forced-convection tempering up to 3.3m x 15m + Delta-E <= 2.5 batch lock",
    fobBand: "$56 - $76/m2 (6T+12Ar+6T)",
  },
  {
    id: "single-commercial",
    tier: "Single-Silver Commercial (70/42 class)",
    tags: ["budget", "tropical"],
    vlt: "65% - 72%",
    shgc: "0.38 - 0.45",
    ug: "1.50 W/m2K",
    lsg: "1.55 - 1.75",
    intlBenchmark: "Matches standard commercial single-silver (AGC Planibel Low-E / standard MSVD)",
    wuhanRoute: "High-yield stock sheets (100 m2 MOQ) + automated dual-seal argon assembly",
    fobBand: "$40 - $52/m2 (6T+12Ar+6T)",
  },
  {
    id: "pyrolytic-hard",
    tier: "Pyrolytic Hard-Coat (SnO2)",
    tags: ["budget"],
    vlt: "70% - 76%",
    shgc: "0.55 - 0.62",
    ug: "1.85 - 1.95 W/m2K",
    lsg: "1.20 - 1.30",
    intlBenchmark: "Matches Pilkington K Glass / online pyrolytic durable coatings",
    wuhanRoute: "No edge deletion needed; suitable for monolithic retrofits or cold passive-solar zones",
    fobBand: "$36 - $46/m2 (6T+12Ar+6T)",
  },
];

const FILTERS: Array<{ key: ScenarioFilter; label: string }> = [
  { key: "all", label: "All 5 Coating Tiers" },
  { key: "gulf", label: "Middle East 50 C Facades" },
  { key: "tropical", label: "Southeast Asia / Tropical" },
  { key: "jumbo", label: "3.3m x 15m Jumbo Lobbies" },
  { key: "budget", label: "Value-Engineered Commercial" },
];

export default function LowESilverEquivalencyMatrix() {
  const [filter, setFilter] = useState<ScenarioFilter>("all");
  const visible = filter === "all" ? ROWS : ROWS.filter((r) => r.tags.includes(filter));

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250] bg-[#161920] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Spec Equivalency &amp; Coating Filter
          </span>
          <h3 className="text-lg font-bold text-[#F2F0ED] mt-0.5">
            Single, Double &amp; Triple Silver Performance vs. International Baselines
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                filter === f.key
                  ? "border-[#DAA745] bg-[#DAA745]/20 text-[#F2F0ED]"
                  : "border-[#3A4250] bg-[#1C1F26] text-[#8B95A5] hover:text-[#F2F0ED]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {visible.map((row) => (
          <div
            key={row.id}
            className="rounded-xl border border-[#3A4250]/80 bg-[#1C1F26] p-4 grid gap-3 md:grid-cols-12 items-start"
          >
            <div className="md:col-span-4">
              <div className="font-bold text-[#F2F0ED] text-sm">{row.tier}</div>
              <div className="text-xs text-[#DAA745] font-semibold mt-1">{row.fobBand}</div>
            </div>
            <div className="md:col-span-3 grid grid-cols-2 gap-1.5 text-xs">
              <div className="rounded bg-[#161920] px-2 py-1">
                <span className="text-[#8B95A5]">VLT:</span>{" "}
                <strong className="text-[#F2F0ED]">{row.vlt}</strong>
              </div>
              <div className="rounded bg-[#161920] px-2 py-1">
                <span className="text-[#8B95A5]">SHGC:</span>{" "}
                <strong className="text-[#F2F0ED]">{row.shgc}</strong>
              </div>
              <div className="rounded bg-[#161920] px-2 py-1">
                <span className="text-[#8B95A5]">Ug:</span>{" "}
                <strong className="text-[#F2F0ED]">{row.ug}</strong>
              </div>
              <div className="rounded bg-[#161920] px-2 py-1">
                <span className="text-[#8B95A5]">LSG:</span>{" "}
                <strong className="text-emerald-400">{row.lsg}</strong>
              </div>
            </div>
            <div className="md:col-span-5 text-xs space-y-1.5 text-[#C5CCD6]">
              <div>
                <span className="text-[#8B95A5] font-semibold">Spec Target:</span> {row.intlBenchmark}
              </div>
              <div>
                <span className="text-[#8B95A5] font-semibold">Wuhan Execution:</span> {row.wuhanRoute}
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-[#8B95A5] mt-3">
        Source: Sincere Glass Wuhan factory data (2026). Data verified: 2026-12-29. Optical values based on 6T+12Ar(90%)+6T clear substrate unless noted.
      </p>
    </div>
  );
}
