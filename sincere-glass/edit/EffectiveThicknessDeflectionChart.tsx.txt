"use client";

import { useState } from "react";

interface ThicknessRow {
  label: string;
  makeup: string;
  nominalMm: number;
  glassOnlyMm: number;
  pvbShortTermHeff: number;
  pvbSustainedHeff: number;
  sgpShortTermHeff: number;
  toleranceMm: string;
  channelTip: string;
}

const ROWS: ThicknessRow[] = [
  {
    label: "6.38 mm",
    makeup: "3 + 0.38 + 3",
    nominalMm: 6.38,
    glassOnlyMm: 6.0,
    pvbShortTermHeff: 5.0,
    pvbSustainedHeff: 4.0,
    sgpShortTermHeff: 6.0,
    toleranceMm: "+/- 0.4 mm",
    channelTip: "Fits standard 8-10mm residential sash pockets; annealed float only (3mm cannot be flat-tempered to ASTM C1048).",
  },
  {
    label: "8.76 mm",
    makeup: "4 + 0.76 + 4",
    nominalMm: 8.76,
    glassOnlyMm: 8.0,
    pvbShortTermHeff: 6.6,
    pvbSustainedHeff: 5.3,
    sgpShortTermHeff: 8.1,
    toleranceMm: "+/- 0.5 mm",
    channelTip: "Minimum gauge for tempered laminated partitions; specify 12mm glazing channel for gasket clearance.",
  },
  {
    label: "10.76 mm",
    makeup: "5 + 0.76 + 5",
    nominalMm: 10.76,
    glassOnlyMm: 10.0,
    pvbShortTermHeff: 8.2,
    pvbSustainedHeff: 6.6,
    sgpShortTermHeff: 10.1,
    toleranceMm: "+/- 0.5 mm",
    channelTip: "Commercial office acoustic standard; verify 11.3mm max tolerance stack-up inside tight 12mm U-channels.",
  },
  {
    label: "13.52 mm",
    makeup: "6 + 1.52 + 6",
    nominalMm: 13.52,
    glassOnlyMm: 12.0,
    pvbShortTermHeff: 9.8,
    pvbSustainedHeff: 7.9,
    sgpShortTermHeff: 12.5,
    toleranceMm: "+/- 0.6 mm",
    channelTip: "Skylight and curtain wall baseline; SGP achieves higher deflection stiffness than a 12mm monolithic plate.",
  },
  {
    label: "17.52 mm",
    makeup: "8 + 1.52 + 8",
    nominalMm: 17.52,
    glassOnlyMm: 16.0,
    pvbShortTermHeff: 13.0,
    pvbSustainedHeff: 10.5,
    sgpShortTermHeff: 16.4,
    toleranceMm: "+/- 0.8 mm",
    channelTip: "Frameless balustrade standard; 17.52mm SGP delivers near-monolithic 16.4mm stiffness vs only 10.5mm for hot-weather PVB.",
  },
  {
    label: "21.52 mm",
    makeup: "10 + 1.52 + 10",
    nominalMm: 21.52,
    glassOnlyMm: 20.0,
    pvbShortTermHeff: 16.2,
    pvbSustainedHeff: 13.1,
    sgpShortTermHeff: 20.4,
    toleranceMm: "+/- 0.8 mm",
    channelTip: "Heavy commercial guardrail and jumbo canopy gauge; verify base-shoe clamp range up to 22.3mm actual thickness.",
  },
];

export default function EffectiveThicknessDeflectionChart() {
  const [selectedIdx, setSelectedIdx] = useState<number>(4);
  const row = ROWS[selectedIdx];
  const maxScale = 24;

  const bars = [
    {
      label: "Nominal Total Stack",
      val: row.nominalMm,
      color: "#64748b",
      note: "Caliper gauge (glass + film)",
    },
    {
      label: "SGP Effective Thickness (h_ef)",
      val: row.sgpShortTermHeff,
      color: "#DAA745",
      note: "Near-monolithic composite shear transfer",
    },
    {
      label: "PVB Short-Term Wind (20 C)",
      val: row.pvbShortTermHeff,
      color: "#38bdf8",
      note: "3-second wind gust stiffness",
    },
    {
      label: "PVB Sustained / Warm (50 C)",
      val: row.pvbSustainedHeff,
      color: "#f43f5e",
      note: "Overhead dead load or hot facade creep",
    },
  ];

  const barWidth = (mm: number) => Math.max(12, Math.round((mm / maxScale) * 340));

  return (
    <div className="my-10 rounded-2xl border border-[#3A4250]/60 bg-[#1C1F26] p-6 sm:p-8">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#DAA745]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            ASTM E1300 Composite Shear Visual
          </span>
          <h3 className="mt-2 text-xl font-bold text-[#F2F0ED] m-0">
            Nominal Gauge vs. Effective Structural Thickness (h_ef)
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select laminated glass thickness">
          {ROWS.map((r, idx) => (
            <button
              key={r.label}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-pressed={selectedIdx === idx}
              className={
                "rounded-lg px-2.5 py-1.5 text-xs font-semibold transition " +
                (selectedIdx === idx
                  ? "bg-[#DAA745] text-[#1C1F26]"
                  : "border border-[#3A4250]/60 bg-[#111419] text-[#8B95A5] hover:text-[#F2F0ED]")
              }
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#3A4250]/50 bg-[#111419] p-4">
        <svg
          viewBox="0 0 600 205"
          className="h-auto w-full min-w-[480px]"
          role="img"
          aria-label={`Effective structural thickness comparison for ${row.label} laminated glass comparing nominal thickness, SGP, and PVB`}
        >
          {[0, 6, 12, 18, 24].map((tick) => {
            const x = 205 + (tick / maxScale) * 340;
            return (
              <g key={tick}>
                <line
                  x1={x}
                  y1={16}
                  x2={x}
                  y2={176}
                  stroke="#3A4250"
                  strokeOpacity="0.4"
                  strokeDasharray="3 3"
                />
                <text x={x} y={194} textAnchor="middle" fontSize="10" fill="#8B95A5">
                  {tick} mm
                </text>
              </g>
            );
          })}

          {bars.map((b, i) => {
            const y = 24 + i * 38;
            const w = barWidth(b.val);
            return (
              <g key={b.label}>
                <text x="195" y={y + 12} textAnchor="end" fontSize="11" fontWeight="600" fill="#F2F0ED">
                  {b.label}
                </text>
                <text x="195" y={y + 24} textAnchor="end" fontSize="9.5" fill="#8B95A5">
                  {b.note}
                </text>
                <rect x="205" y={y + 2} width={w} height="22" rx="4" fill={b.color} />
                <text
                  x={212 + w}
                  y={y + 17}
                  fontSize="11"
                  fontWeight="700"
                  fill="#F2F0ED"
                >
                  {b.val.toFixed(1)} mm
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3 text-xs">
        <div className="rounded-xl border border-[#3A4250]/40 bg-[#111419] p-3.5">
          <div className="uppercase tracking-wider text-[10px] text-[#8B95A5]">Build-Up Code</div>
          <div className="mt-1 font-mono text-sm font-bold text-[#DAA745]">
            {row.label} ({row.makeup})
          </div>
        </div>
        <div className="rounded-xl border border-[#3A4250]/40 bg-[#111419] p-3.5">
          <div className="uppercase tracking-wider text-[10px] text-[#8B95A5]">
            ASTM C1172 / EN 14449 Tolerance
          </div>
          <div className="mt-1 font-mono text-sm font-bold text-[#F2F0ED]">{row.toleranceMm}</div>
        </div>
        <div className="rounded-xl border border-[#3A4250]/40 bg-[#111419] p-3.5 text-[#F2F0ED]">
          <strong className="text-[#DAA745]">Hardware Note:</strong> {row.channelTip}
        </div>
      </div>
    </div>
  );
}
