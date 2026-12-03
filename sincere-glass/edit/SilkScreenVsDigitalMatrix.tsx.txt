"use client";

import React, { useState } from "react";

type ProcessId = "silk-screen" | "digital-ceramic" | "roller-coat";

interface ProcessRow {
  id: ProcessId;
  name: string;
  tagline: string;
  setupFee: string;
  unitCost: string;
  colorLimit: string;
  bestFor: string;
  factoryNote: string;
}

const PROCESSES: ProcessRow[] = [
  {
    id: "silk-screen",
    name: "Silk-Screen Ceramic Frit",
    tagline: "Repeating geometric dots, lines, holes, and borders",
    setupFee: "$120 - $280 per unique screen mesh",
    unitCost: "Lowest ($8 - $14/m2 frit adder at >=150 m2)",
    colorLimit: "1 solid RAL / Pantone color per pass (2-pass possible)",
    bestFor: "High-volume curtain walls, bird-safe 2x4 dot facades, and repeating shading louvers",
    factoryNote: "Best cost efficiency once order area exceeds 100-150 m2 of a single repeating pattern."
  },
  {
    id: "digital-ceramic",
    name: "Digital Ceramic Inkjet Printing",
    tagline: "Multi-color gradients, photorealistic textures, custom art",
    setupFee: "$0 screen fee (digital RIP file only)",
    unitCost: "Higher ($28 - $65/m2 printing adder)",
    colorLimit: "Full CMYK + white/metallic ceramic inks in one pass",
    bestFor: "Variable-density gradient facades, lobby feature walls, small batches under 80 m2, and multi-color branding",
    factoryNote: "Fuses into the glass in the same 650 deg C tempering furnace; ideal when every panel has a unique pattern."
  },
  {
    id: "roller-coat",
    name: "Full-Coverage Roller Coating (Spandrel)",
    tagline: "100% opaque single-color flood coating",
    setupFee: "$0 screen fee (color flush charge for small lots)",
    unitCost: "Very Low ($6 - $10/m2 flood coat adder)",
    colorLimit: "1 uniform opaque color per production run",
    bestFor: "Curtain wall spandrel zones hiding slab edges, insulation, and mechanical ducts",
    factoryNote: "Delivers thicker, pinhole-free opacity than silk-screen flood coats; pair with low-iron substrate for white RAL codes."
  }
];

export default function SilkScreenVsDigitalMatrix() {
  const [selected, setSelected] = useState<ProcessId>("silk-screen");
  const active = PROCESSES.find((p) => p.id === selected) || PROCESSES[0];

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1C1F26] p-6 text-[#F2F0ED]">
      <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
        Process Decision Card
      </div>
      <h3 className="mt-1 text-xl font-bold text-[#F2F0ED]">
        Choose the Right Ceramic Frit Application Method
      </h3>

      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {PROCESSES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelected(p.id)}
            className={`rounded-xl border p-3.5 text-left transition-colors ${
              selected === p.id
                ? "border-[#DAA745] bg-[#DAA745]/15 text-[#F2F0ED]"
                : "border-[#3A4250]/50 bg-[#14171D] text-[#8B95A5] hover:border-[#DAA745]/50"
            }`}
          >
            <div className="text-sm font-bold text-[#F2F0ED]">{p.name}</div>
            <div className="mt-1 text-xs leading-snug">{p.tagline}</div>
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-[#3A4250]/50 bg-[#14171D] p-5 sm:grid-cols-2">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B95A5]">Tooling / Setup Fee</div>
          <div className="mt-1 text-sm font-semibold text-[#F2F0ED]">{active.setupFee}</div>
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B95A5]">Processing Cost Range</div>
          <div className="mt-1 text-sm font-semibold text-[#DAA745]">{active.unitCost}</div>
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B95A5]">Color &amp; Pattern Capability</div>
          <div className="mt-1 text-sm text-[#C5CCD6]">{active.colorLimit}</div>
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B95A5]">Best Architectural Fit</div>
          <div className="mt-1 text-sm text-[#C5CCD6]">{active.bestFor}</div>
        </div>
        <div className="sm:col-span-2 border-t border-[#3A4250]/40 pt-3 text-xs text-[#8B95A5]">
          <strong className="text-[#F2F0ED]">Wuhan Factory Rule: </strong>
          {active.factoryNote}
        </div>
      </div>
    </div>
  );
}
