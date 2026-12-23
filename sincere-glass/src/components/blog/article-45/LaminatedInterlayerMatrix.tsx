"use client";
// SG-ART45-LAMINATED-PILLAR-V1
import { useState } from "react";

type FilterKey = "all" | "exterior" | "structural" | "budget";

const ROWS = [
  {
    type: "Standard Clear / Tinted PVB",
    categories: ["exterior", "budget"],
    thickness: "0.38 / 0.76 / 1.52 / 2.28 mm",
    edgeWeather: "Caution (seal edges outdoors)",
    maxWuhanSize: "3.3 m x 15 m",
    fobIndex: "1.0x ($28-$55/m2)",
    verdict: "Default for 4-side framed facades, windows, storefronts & dry interior partitions.",
  },
  {
    type: "Acoustic PVB (3-Layer Damping)",
    categories: ["exterior"],
    thickness: "0.76 / 1.14 / 1.52 mm",
    edgeWeather: "Caution (seal edges outdoors)",
    maxWuhanSize: "3.3 m x 12 m",
    fobIndex: "1.18x ($36-$68/m2)",
    verdict: "Best ROI for highway hotels, airport terminals & conference rooms (STC 39-45).",
  },
  {
    type: "SGP Structural Ionoplast",
    categories: ["exterior", "structural"],
    thickness: "0.89 / 1.52 / 2.28 mm",
    edgeWeather: "Pass (high moisture resistance)",
    maxWuhanSize: "3.3 m x 15 m",
    fobIndex: "1.65x ($64-$135/m2)",
    verdict: "Mandatory for frameless outdoor balustrades, overhead canopies, point-fixed & jumbo fins.",
  },
  {
    type: "EVA (Ethylene-Vinyl Acetate)",
    categories: ["budget"],
    thickness: "0.38 / 0.76 mm",
    edgeWeather: "Pass indoors / UV yellow risk outdoors",
    maxWuhanSize: "2.4 m x 3.6 m (vacuum oven)",
    fobIndex: "0.95x (specialty decorative)",
    verdict: "Use only for interior decorative fabrics, PDLC smart film, or small specialty art lots.",
  },
];

export default function LaminatedInterlayerMatrix() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const visible = filter === "all" ? ROWS : ROWS.filter((r) => r.categories.includes(filter));

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/50 bg-[#1B212C] p-5 text-[#F2F0ED]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            B2B Interlayer Decision Matrix
          </span>
          <h3 className="text-base font-bold text-white mt-0.5">
            PVB vs. Acoustic PVB vs. SGP vs. EVA (2026 FOB Wuhan)
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["all", "All Interlayers"],
              ["exterior", "Exterior Facades"],
              ["structural", "Structural / Exposed"],
              ["budget", "Cost-Sensitive"],
            ] as [FilterKey, string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={
                "px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer " +
                (filter === k
                  ? "bg-[#DAA745] text-[#14171D]"
                  : "bg-white/5 text-[#94A3B8] hover:bg-white/10")
              }
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table
          className="w-full min-w-[660px] text-left text-xs border-collapse"
          aria-label="Architectural laminated glass interlayer comparison matrix"
        >
          <caption className="caption-bottom text-left text-[11px] text-[#8B95A5] pt-3">
            {/* SG-ART45-GROK-POLISH-V1 */}
            Architectural laminated glass interlayer comparison (Standard PVB, Acoustic PVB, SGP Ionoplast, EVA). Source: Sincere Glass Wuhan factory data (2026). Data verified: 2026-12-22.
          </caption>
          <thead>
            <tr className="border-b border-white/15 text-[#DAA745] uppercase tracking-wider text-[11px]">
              <th scope="col" className="py-2.5 pr-3">Interlayer</th>
              <th scope="col" className="py-2.5 px-3">Gauges</th>
              <th scope="col" className="py-2.5 px-3">Outdoor Edge</th>
              <th scope="col" className="py-2.5 px-3">Wuhan Max</th>
              <th scope="col" className="py-2.5 px-3">FOB Cost Index</th>
              <th scope="col" className="py-2.5 pl-3">Engineering Verdict</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-[#CBD5E1]">
            {visible.map((row) => (
              <tr key={row.type}>
                <th scope="row" className="py-3 pr-3 font-bold text-white align-top">
                  {row.type}
                </th>
                <td className="py-3 px-3 align-top font-mono text-[11px]">{row.thickness}</td>
                <td className="py-3 px-3 align-top">{row.edgeWeather}</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">{row.maxWuhanSize}</td>
                <td className="py-3 px-3 align-top font-semibold text-white whitespace-nowrap">
                  {row.fobIndex}
                </td>
                <td className="py-3 pl-3 align-top">{row.verdict}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
