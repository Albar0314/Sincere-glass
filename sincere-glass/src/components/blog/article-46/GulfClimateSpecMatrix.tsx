"use client";
// SG-ART46-MIDDLE-EAST-IMPORT-V1
import { useState } from "react";

type ZoneFilter = "all" | "facade" | "jumbo" | "outdoor";

const SPEC_ROWS = [
  {
    zone: "High-Rise Curtain Wall (Dubai / Riyadh / Doha)",
    tags: ["facade"],
    recommended: "6T/8T Double-Silver Low-E (#2) + 12-16Ar + 6T/8T Clear (or Laminated Inboard)",
    shgcTarget: "SHGC 0.22 - 0.28 | U-value <= 1.6 W/m2K",
    hstRule: "Mandatory EN 14179 HST on all tempered lites",
    fobWuhan: "$42 - $68 / m2",
    gulfNote: "Edge-delete soft-coat Low-E 10-15 mm; dual silicone secondary seal for 50 C+ ambient heat.",
  },
  {
    zone: "Hotel Lobby & Flagship Mall Jumbo Glass (>3.6 m)",
    tags: ["jumbo", "facade"],
    recommended: "12T + 1.52 SGP + 12T (or 3-Ply Structural Glass Fins up to 3.3 m x 15 m)",
    shgcTarget: "Low-Iron Substrate (VLT 88%+) + Optional Low-E IGU",
    hstRule: "Mandatory EN 14179 HST + 40' Open-Top Steel A-Frame",
    fobWuhan: "$92 - $145 / m2",
    gulfNote: "Wuhan jumbo autoclave handles up to 3.3 m x 15 m; confirm site crane rigging & port OT chassis.",
  },
  {
    zone: "Overhead Skylight, Mall Atrium & Entrance Canopy",
    tags: ["outdoor", "facade"],
    recommended: "8T Solar Low-E + 12Ar + 6HS.1.52SGP.6HS (or 10T+1.52SGP+10T)",
    shgcTarget: "SHGC <= 0.25 + Ceramic Frit Shading Band",
    hstRule: "Mandatory HST on tempered plies; SGP prevents wet-edge haze",
    fobWuhan: "$72 - $108 / m2",
    gulfNote: "Avoid standard PVB on exposed outdoor skylight edges; coastal humidity + 70 C glass skin causes edge delamination.",
  },
  {
    zone: "Coastal Villa, Balcony & Pool Balustrade",
    tags: ["outdoor"],
    recommended: "8T + 1.52 SGP + 8T (Low-Iron) or 12 mm / 15 mm Monolithic Tempered HST",
    shgcTarget: "High Clarity (Fe2O3 < 0.01%) + Polished Edges",
    hstRule: "Strongly recommended HST to prevent spontaneous NiS failure",
    fobWuhan: "$26 - $88 / m2",
    gulfNote: "Salt-mist coastal zones in Dubai Marina, Jeddah & Muscat require SGP for frameless exposed edges.",
  },
];

export default function GulfClimateSpecMatrix() {
  const [filter, setFilter] = useState<ZoneFilter>("all");
  const visible = filter === "all" ? SPEC_ROWS : SPEC_ROWS.filter((r) => r.tags.includes(filter));

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/50 bg-[#1B212C] p-5 text-[#F2F0ED]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            GCC Desert-Climate Spec Matrix
          </span>
          <h3 className="text-base font-bold text-white mt-0.5">
            Recommended Architectural Glass Specs for Middle East Projects (2026)
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["all", "All Zones"],
              ["facade", "Curtain Wall & Skylight"],
              ["jumbo", "Jumbo (>3.6 m)"],
              ["outdoor", "Exposed Coastal / Outdoor"],
            ] as [ZoneFilter, string][]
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
          className="w-full min-w-[700px] text-left text-xs border-collapse"
          aria-label="Middle East desert climate architectural glass specification matrix"
        >
          <caption className="caption-bottom pt-3 text-left text-[11px] text-[#94A3B8]">
            Table 3: Middle East GCC architectural glass configurations, SHGC/HST rules, and 2026 FOB Wuhan reference ranges. Source: Sincere Glass Wuhan factory data (2026). Data verified: 2026-12-24.
          </caption>
          <thead>
            <tr className="border-b border-white/15 text-[#DAA745] uppercase tracking-wider text-[11px]">
              <th scope="col" className="py-2.5 pr-3">Building Zone</th>
              <th scope="col" className="py-2.5 px-3">Recommended Build-Up</th>
              <th scope="col" className="py-2.5 px-3">Thermal / Optical Target</th>
              <th scope="col" className="py-2.5 px-3">HST &amp; Logistics</th>
              <th scope="col" className="py-2.5 px-3">2026 FOB Wuhan</th>
              <th scope="col" className="py-2.5 pl-3">Gulf Engineering Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-[#CBD5E1]">
            {visible.map((row) => (
              <tr key={row.zone}>
                <th scope="row" className="py-3 pr-3 font-bold text-white align-top">
                  {row.zone}
                </th>
                <td className="py-3 px-3 align-top">{row.recommended}</td>
                <td className="py-3 px-3 align-top">{row.shgcTarget}</td>
                <td className="py-3 px-3 align-top">{row.hstRule}</td>
                <td className="py-3 px-3 align-top font-semibold text-white whitespace-nowrap">
                  {row.fobWuhan}
                </td>
                <td className="py-3 pl-3 align-top">{row.gulfNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
