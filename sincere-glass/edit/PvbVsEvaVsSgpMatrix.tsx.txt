"use client";

import { useState } from "react";

type LensKey = "moisture" | "structural" | "optical" | "production";

interface InterlayerScore {
  name: string;
  tag: string;
  score: number;
  summary: string;
  bestFor: string;
}

const LENS_DATA: Record<
  LensKey,
  {
    title: string;
    subtitle: string;
    verdict: string;
    items: InterlayerScore[];
  }
> = {
  moisture: {
    title: "Moisture Resistance & Edge Delamination",
    subtitle: "Critical for exposed-edge outdoor railings, wet bathrooms, and tropical coastal climates.",
    verdict:
      "PVB is hygroscopic and clouds at exposed outdoor edges; EVA resists interior humidity well; SGP ionoplast delivers the highest long-term outdoor edge durability.",
    items: [
      {
        name: "PVB (Polyvinyl Butyral)",
        tag: "Hygroscopic - Frame Edges",
        score: 52,
        summary: "Absorbs ambient moisture if glass edges remain open to rain or incompatible silicone sealants, causing white milky edge creep over 2-5 years.",
        bestFor: "Captured curtain walls, IGUs, and dry interior partitions.",
      },
      {
        name: "EVA (Ethylene-Vinyl Acetate)",
        tag: "Cross-Linked Hydrophobic",
        score: 84,
        summary: "Thermoset cross-linked polymer resists moisture ingress far better than standard PVB, making it popular for bathroom partitions and switchable smart glass.",
        bestFor: "Shower enclosures, wet interiors, PDLC smart film, silk/mesh inserts.",
      },
      {
        name: "SGP (SentryGlas Ionoplast)",
        tag: "Top Outdoor Edge Stability",
        score: 96,
        summary: "Highly resistant to moisture, weathering, and compatible neutral sealants, maintaining clean edges on frameless outdoor balconies and coastal canopies.",
        bestFor: "Exposed-edge balustrades, coastal canopies, tropical facades.",
      },
    ],
  },
  structural: {
    title: "Structural Rigidity & Post-Breakage Strength",
    subtitle: "How well the interlayer transfers shear between panes before and after glass fracture.",
    verdict:
      "For load-bearing structural balustrades, stairs, and hurricane facades, SGP outperforms both PVB and EVA by a wide margin; EVA is generally not approved as a primary structural exterior interlayer.",
    items: [
      {
        name: "PVB (Polyvinyl Butyral)",
        tag: "Standard Safety Retention",
        score: 72,
        summary: "Holds shards safely in framed openings under ANSI Z97.1 / EN 12600, but softens noticeably above 40 C and sags in cantilevered frameless guards if both lites break.",
        bestFor: "Framed windows, overhead skylights on 4-side supports, acoustic walls.",
      },
      {
        name: "EVA (Ethylene-Vinyl Acetate)",
        tag: "Decorative / Non-Structural",
        score: 55,
        summary: "Provides basic fragment retention for interior safety panels, but exhibits lower shear stiffness and fewer ASTM/IBC structural facade certifications than architectural PVB or SGP.",
        bestFor: "Interior decorative doors, partition inserts, non-structural wet zones.",
      },
      {
        name: "SGP (SentryGlas Ionoplast)",
        tag: "100x Stiffer Than PVB",
        score: 98,
        summary: "5x stronger tear resistance and ~100x shear modulus vs standard PVB. Allows thinner glass build-ups (e.g., 8+8 SGP replacing 10+10 PVB) while staying upright after breakage.",
        bestFor: "Frameless balustrades, walkable floors, spider canopies, hurricane zones.",
      },
    ],
  },
  optical: {
    title: "UV Stability, Yellowing & Optical Clarity",
    subtitle: "Long-term color neutrality under direct sunlight and compatibility with low iron glass.",
    verdict:
      "Exterior UV-stabilized PVB and SGP maintain crystal neutrality for decades; standard interior-grade EVA can yellow over time under intense outdoor UV unless UV-stabilized architectural grade is specified.",
    items: [
      {
        name: "PVB (Polyvinyl Butyral)",
        tag: "99%+ UV Block & Stable",
        score: 88,
        summary: "Blocks over 99% of UV radiation (up to 380nm) to protect interior flooring and museum artifacts; slight warm tint at thick 2.28mm+ stacks unless ultra-clear PVB is ordered.",
        bestFor: "Storefronts, museums, curtain walls, residential UV protection.",
      },
      {
        name: "EVA (Ethylene-Vinyl Acetate)",
        tag: "Check Outdoor UV Grade",
        score: 68,
        summary: "High initial clarity for interior decor and PDLC film bonding, but budget EVA formulations risk yellowing or haze after prolonged high-UV exterior exposure.",
        bestFor: "Interior architectural features, shaded partitions, smart privacy glass.",
      },
      {
        name: "SGP (SentryGlas Ionoplast)",
        tag: "Ultra-Low Yellowing Index",
        score: 95,
        summary: "Lowest yellowing index (YI under 1.5) even in multi-ply stacks, pairing seamlessly with low iron glass for water-white polished edges.",
        bestFor: "Low-iron luxury facades, transparent fins, skylight atriums.",
      },
    ],
  },
  production: {
    title: "Factory Process, Thickness Range & FOB Cost",
    subtitle: "How Wuhan autoclave lamination compares with vacuum-bag EVA ovens.",
    verdict:
      "Autoclave PVB delivers the lowest cost per m2 for architectural volume; EVA runs in vacuum ovens for specialty/low-MOQ decorative jobs; SGP commands a 110-160% interlayer uplift but can save glass weight.",
    items: [
      {
        name: "PVB (Polyvinyl Butyral)",
        tag: "High-Pressure Autoclave",
        score: 94,
        summary: "Processed in climate-controlled cleanrooms + 130-140 C / 12-13 bar autoclaves (up to 3.3m x 15m in Wuhan). Available in 0.38, 0.76, 1.14, 1.52, and 2.28mm.",
        bestFor: "Best overall cost-performance baseline (1.0x reference index).",
      },
      {
        name: "EVA (Ethylene-Vinyl Acetate)",
        tag: "Vacuum Oven (No Autoclave)",
        score: 76,
        summary: "Cures at ~120-135 C in vacuum bag ovens without high autoclave pressure, lowering small-shop setup cost for curved inserts or wire mesh, though cycle throughput is slower for jumbo facades.",
        bestFor: "Specialty decorative laminates, PDLC switchable glass, small custom lots.",
      },
      {
        name: "SGP (SentryGlas Ionoplast)",
        tag: "Precision Autoclave + Cooling",
        score: 70,
        summary: "Requires strict autoclave temperature-pressure-cooling ramp profiles to avoid edge haze. Standard film gauges: 0.89mm, 1.52mm, 2.28mm.",
        bestFor: "High-spec structural projects where reduced glass thickness offsets film cost.",
      },
    ],
  },
};

export default function PvbVsEvaVsSgpMatrix() {
  const [lens, setLens] = useState<LensKey>("moisture");
  const current = LENS_DATA[lens];

  return (
    <div className="my-10 rounded-2xl border border-[#3A4250]/60 bg-[#1C1F26] p-6 sm:p-8">
      <div className="mb-5">
        <span className="inline-block rounded-full bg-[#DAA745]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
          Interlayer Decision Explorer
        </span>
        <h3 className="mt-2 text-xl font-bold text-[#F2F0ED] m-0">
          PVB vs. EVA vs. SGP Laminated Glass: Compare Across 4 Engineering Criteria
        </h3>
      </div>

      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Interlayer comparison dimensions">
        {(
          [
            ["moisture", "1. Moisture & Edge"],
            ["structural", "2. Structural Strength"],
            ["optical", "3. UV & Clarity"],
            ["production", "4. Process & Cost"],
          ] as [LensKey, string][]
        ).map(([key, label]) => {
          const active = lens === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setLens(key)}
              className={
                "rounded-lg px-3.5 py-2 text-xs font-semibold transition " +
                (active
                  ? "bg-[#DAA745] text-[#1C1F26]"
                  : "border border-[#3A4250]/60 bg-[#111419] text-[#8B95A5] hover:text-[#F2F0ED]")
              }
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mb-4">
        <div className="text-base font-bold text-[#F2F0ED]">{current.title}</div>
        <div className="text-xs text-[#8B95A5] mt-0.5">{current.subtitle}</div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {current.items.map((item) => (
          <div
            key={item.name}
            className="flex flex-col justify-between rounded-xl border border-[#3A4250]/50 bg-[#111419] p-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm font-bold text-[#F2F0ED]">{item.name}</div>
                <span className="font-mono text-xs font-bold text-[#DAA745]">{item.score}/100</span>
              </div>
              <div className="mt-1 text-[11px] font-medium text-[#DAA745]">{item.tag}</div>

              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#1C1F26]">
                <div
                  className="h-full rounded-full bg-[#DAA745] transition-all duration-300"
                  style={{ width: `${item.score}%` }}
                />
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#8B95A5] m-0">{item.summary}</p>
            </div>

            <div className="mt-4 border-t border-[#3A4250]/40 pt-2.5 text-[11px] text-[#F2F0ED]">
              <strong className="text-[#DAA745]">Best Fit:</strong> {item.bestFor}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-[#DAA745]/35 bg-[#DAA745]/10 px-4 py-3 text-xs text-[#F2F0ED]">
        <strong className="text-[#DAA745]">Factory Spec Verdict:</strong> {current.verdict}
      </div>
    </div>
  );
}
