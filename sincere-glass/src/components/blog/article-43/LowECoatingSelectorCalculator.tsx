"use client";

import { useMemo, useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

type ClimateId = "gcc-desert" | "sea-tropical" | "latam-coastal" | "mixed-temperate";
type OrientationId = "west-south" | "east-north" | "overhead-skylight";
type PriorityId = "solar-control" | "balanced-daylight" | "budget-monolithic";
type AssemblyId = "igu-6-12-6" | "igu-8-16-8" | "lami-igu" | "triple-igu" | "mono-6";

interface ClimateProfile {
  id: ClimateId;
  label: string;
  ports: string;
  targetShgc: string;
  recommendedSurface: string;
  humidityRisk: string;
}

const CLIMATES: ClimateProfile[] = [
  {
    id: "gcc-desert",
    label: "Middle East / GCC (Hot Arid)",
    ports: "Jebel Ali, Dammam, Doha, Muscat",
    targetShgc: "0.22 - 0.30",
    recommendedSurface: "Surface #2 (outer lite inner face)",
    humidityRisk: "High coastal salt + extreme 50C thermal swing",
  },
  {
    id: "sea-tropical",
    label: "Southeast Asia (Hot Humid)",
    ports: "Singapore, Manila, Port Klang, Ho Chi Minh",
    targetShgc: "0.25 - 0.35",
    recommendedSurface: "Surface #2 (outer lite inner face)",
    humidityRisk: "Very high RH (80%+) - strict edge deletion mandatory",
  },
  {
    id: "latam-coastal",
    label: "LATAM Coastal / Subtropical",
    ports: "Manzanillo, Callao, Cartagena, Santos",
    targetShgc: "0.26 - 0.38",
    recommendedSurface: "Surface #2 (outer lite inner face)",
    humidityRisk: "High coastal marine corrosion + UV load",
  },
  {
    id: "mixed-temperate",
    label: "Mixed / High-Altitude Temperate",
    ports: "Bogota, Mexico City, Santiago, Central Asia",
    targetShgc: "0.38 - 0.55",
    recommendedSurface: "Surface #2 (cooling) or Surface #3 (heating)",
    humidityRisk: "Moderate RH - standard dual-seal argon IGU",
  },
];

const ORIENTATIONS: Array<{ id: OrientationId; label: string; shgcAdjust: number }> = [
  { id: "west-south", label: "High Sun (West / South Facade)", shgcAdjust: -0.04 },
  { id: "east-north", label: "Moderate Sun (East / North)", shgcAdjust: 0.03 },
  { id: "overhead-skylight", label: "Skylight / Canopy (Overhead)", shgcAdjust: -0.06 },
];

const PRIORITIES: Array<{ id: PriorityId; label: string }> = [
  { id: "solar-control", label: "Max AC Load Reduction (Lowest SHGC)" },
  { id: "balanced-daylight", label: "High Daylight + Solar Control (High LSG)" },
  { id: "budget-monolithic", label: "Lowest Capex / Exposed Single-Pane Retrofit" },
];

const ASSEMBLIES: Array<{
  id: AssemblyId;
  label: string;
  fobAdder: number;
  isMono: boolean;
}> = [
  { id: "igu-6-12-6", label: "6T + 12Ar + 6T Double IGU", fobAdder: 0, isMono: false },
  { id: "igu-8-16-8", label: "8T + 16Ar + 8T Double IGU", fobAdder: 10, isMono: false },
  { id: "lami-igu", label: "Laminated + Argon IGU (Overhead/Acoustic)", fobAdder: 22, isMono: false },
  { id: "triple-igu", label: "Triple-Pane Argon IGU", fobAdder: 26, isMono: false },
  { id: "mono-6", label: "6mm Monolithic Tempered (No Cavity)", fobAdder: 0, isMono: true },
];

interface SpecOutput {
  coatingName: string;
  coatingFamily: "Hard-Coat (Pyrolytic SnO2)" | "Soft-Coat (Sputtered Silver)";
  emissivity: string;
  vlt: string;
  shgc: string;
  uValue: string;
  lsg: string;
  edgeDeletion: string;
  surfacePos: string;
  fobLow: number;
  fobHigh: number;
  moqNote: string;
  leadTime: string;
  warning: string | null;
  rationale: string;
}

export default function LowECoatingSelectorCalculator() {
  const { openQuote } = useQuote();
  const [climateId, setClimateId] = useState<ClimateId>("gcc-desert");
  const [orientationId, setOrientationId] = useState<OrientationId>("west-south");
  const [priorityId, setPriorityId] = useState<PriorityId>("solar-control");
  const [assemblyId, setAssemblyId] = useState<AssemblyId>("igu-6-12-6");
  const [area, setArea] = useState<number>(600);

  const climate = CLIMATES.find((c) => c.id === climateId) || CLIMATES[0];
  const assembly = ASSEMBLIES.find((a) => a.id === assemblyId) || ASSEMBLIES[0];

  const result: SpecOutput = useMemo(() => {
    const safeArea = Math.max(20, Math.min(20000, Number.isFinite(area) ? area : 100));
    const smallLotMultiplier = safeArea < 100 ? 1.15 : safeArea >= 1000 ? 0.94 : 1.0;

    if (assembly.isMono || priorityId === "budget-monolithic") {
      const isMonoWarn =
        climateId === "gcc-desert" || climateId === "sea-tropical"
          ? "Hard-coat monolithic Low-E has SHGC 0.65-0.72 and transmits heavy solar heat in GCC and ASEAN climates. Use it only for interior partitions, secondary retrofits, or shaded zones; switch to a Double-Silver IGU for primary facades."
          : null;
      const baseLow = assembly.isMono ? 28 : 42;
      const baseHigh = assembly.isMono ? 36 : 50;
      const fobLow = Math.round((baseLow + (assembly.isMono ? 0 : assembly.fobAdder)) * smallLotMultiplier);
      const fobHigh = Math.round((baseHigh + (assembly.isMono ? 0 : assembly.fobAdder)) * smallLotMultiplier);

      return {
        coatingName: assembly.isMono
          ? "Pyrolytic Hard-Coat Low-E (Monolithic)"
          : "Pyrolytic Hard-Coat Low-E in IGU",
        coatingFamily: "Hard-Coat (Pyrolytic SnO2)",
        emissivity: "0.15 - 0.20",
        vlt: assembly.isMono ? "78% - 82%" : "70% - 75%",
        shgc: assembly.isMono ? "0.65 - 0.72" : "0.56 - 0.64",
        uValue: assembly.isMono ? "3.6 W/m2K" : "1.8 - 1.9 W/m2K",
        lsg: assembly.isMono ? "1.14 - 1.20" : "1.17 - 1.25",
        edgeDeletion: "Not required (chemically fused tin oxide)",
        surfacePos: assembly.isMono
          ? "Surface #2 (interior-facing side)"
          : climateId === "mixed-temperate"
          ? "Surface #3 (passive solar gain)"
          : "Surface #2 (outer lite inner face)",
        fobLow,
        fobHigh,
        moqNote: "100 m2 standard MOQ (stock pyrolytic jumbo float)",
        leadTime: assembly.isMono ? "7 - 15 working days" : "10 - 18 working days",
        warning:
          orientationId === "overhead-skylight" && assembly.isMono
            ? "Safety code warning: never use monolithic tempered glass overhead. Specify laminated hard-coat or laminated soft-coat IGU."
            : isMonoWarn,
        rationale:
          "Pyrolytic hard-coat bonds directly into the hot float ribbon, making it the only Low-E option that can remain exposed without oxidizing in monolithic frames or humid warehouses.",
      };
    }

    const needTriple =
      (climateId === "gcc-desert" &&
        (orientationId === "west-south" || orientationId === "overhead-skylight") &&
        priorityId === "solar-control") ||
      (climateId === "sea-tropical" && orientationId === "overhead-skylight" && priorityId === "solar-control");

    const needDouble =
      !needTriple &&
      (climateId === "gcc-desert" ||
        climateId === "sea-tropical" ||
        climateId === "latam-coastal" ||
        priorityId === "balanced-daylight");

    if (needTriple) {
      const fobLow = Math.round((64 + assembly.fobAdder) * smallLotMultiplier);
      const fobHigh = Math.round((78 + assembly.fobAdder) * smallLotMultiplier);
      return {
        coatingName: "Triple-Silver Soft-Coat Solar Control Low-E",
        coatingFamily: "Soft-Coat (Sputtered Silver)",
        emissivity: "0.015 - 0.025",
        vlt: "45% - 60%",
        shgc: "0.20 - 0.27",
        uValue: assembly.id === "triple-igu" ? "0.9 - 1.1 W/m2K" : "1.3 W/m2K",
        lsg: "2.10 - 2.35",
        edgeDeletion: "Mandatory 12-15 mm CNC wheel deletion on all 4 edges",
        surfacePos: "Surface #2 (inner face of outer lite)",
        fobLow,
        fobHigh,
        moqNote: "200 - 500 m2 MOQ (single-campaign Tier-1 silver batch)",
        leadTime:
          assembly.id === "lami-igu" || assembly.id === "triple-igu"
            ? "18 - 25 working days"
            : "12 - 20 working days",
        warning:
          safeArea < 200
            ? "MOQ note: Triple-Silver float campaigns usually require 200-500 m2 minimum to lock single-batch color uniformity. For 100-200 m2 jobs, Double-Silver delivers faster turnaround."
            : null,
        rationale:
          "Three microscopic silver layers block maximum near-infrared solar radiation while preserving daylight (LSG above 2.1), cutting peak chiller tonnage on west-facing GCC towers and tropical skylights.",
      };
    }

    if (needDouble) {
      const fobLow = Math.round((54 + assembly.fobAdder) * smallLotMultiplier);
      const fobHigh = Math.round((66 + assembly.fobAdder) * smallLotMultiplier);
      return {
        coatingName: "Double-Silver Soft-Coat Solar Control Low-E",
        coatingFamily: "Soft-Coat (Sputtered Silver)",
        emissivity: "0.02 - 0.04",
        vlt: "55% - 68%",
        shgc: "0.24 - 0.32",
        uValue: assembly.id === "triple-igu" ? "1.0 - 1.2 W/m2K" : "1.4 W/m2K",
        lsg: "1.95 - 2.20",
        edgeDeletion: "Mandatory 10-15 mm CNC wheel deletion + immediate PIB seal",
        surfacePos: "Surface #2 (inner face of outer lite)",
        fobLow,
        fobHigh,
        moqNote: "100 m2 standard MOQ (Tier-1 CSG / Xinyi / Taiwan Glass)",
        leadTime:
          assembly.id === "lami-igu" || assembly.id === "triple-igu"
            ? "18 - 25 working days"
            : "10 - 18 working days",
        warning:
          orientationId === "overhead-skylight" && assembly.id !== "lami-igu"
            ? "Code alert: overhead skylights require a laminated inner lite (switch assembly to Laminated + Argon IGU)."
            : null,
        rationale:
          "Double-Silver is the commercial workhorse for Dubai, Riyadh, Singapore, Manila, and coastal LATAM facades: it hits SHGC 0.24-0.32 at a 100 m2 MOQ without Triple-Silver batch minimums.",
      };
    }

    const fobLow = Math.round((48 + assembly.fobAdder) * smallLotMultiplier);
    const fobHigh = Math.round((58 + assembly.fobAdder) * smallLotMultiplier);
    return {
      coatingName: "Single-Silver Soft-Coat Low-E",
      coatingFamily: "Soft-Coat (Sputtered Silver)",
      emissivity: "0.04 - 0.08",
      vlt: "68% - 76%",
      shgc: "0.38 - 0.45",
      uValue: assembly.id === "triple-igu" ? "1.1 - 1.3 W/m2K" : "1.6 W/m2K",
      lsg: "1.60 - 1.80",
      edgeDeletion: "Mandatory 10-12 mm automated perimeter edge deletion",
      surfacePos:
        climateId === "mixed-temperate"
          ? "Surface #2 (cooling bias) or Surface #3 (heating bias)"
          : "Surface #2 (inner face of outer lite)",
      fobLow,
      fobHigh,
      moqNote: "100 m2 standard MOQ (floor-stocked temperable float)",
      leadTime:
        assembly.id === "lami-igu" || assembly.id === "triple-igu"
          ? "18 - 25 working days"
          : "10 - 18 working days",
      warning: null,
      rationale:
        "Single-Silver soft-coat delivers U-value 1.6 W/m2K and high natural daylight for mixed-climate commercial offices, schools, and moderate-sun elevations at the most competitive soft-coat price.",
    };
  }, [climateId, orientationId, priorityId, assemblyId, assembly.fobAdder, assembly.isMono, assembly.id, area]);

  const safeArea = Math.max(20, Math.min(20000, Number.isFinite(area) ? area : 100));
  const totalLow = Math.round(result.fobLow * safeArea);
  const totalHigh = Math.round(result.fobHigh * safeArea);

  const handleOpenQuote = () => {
    const prefill =
      "Low-E Coating Selection Inquiry (from Hard vs Soft Coat Guide): " +
      result.coatingName +
      " | Climate: " +
      climate.label +
      " | Assembly: " +
      assembly.label +
      " | Coating Surface: " +
      result.surfacePos +
      " | Target Area: " +
      safeArea +
      " m2 | Est. FOB Wuhan: $" +
      result.fobLow +
      "-$" +
      result.fobHigh +
      "/m2. Please send a 24h itemized FOB/CIF quote with optical data sheet and China 3C / MTC documentation.";
    openQuote("Low-E Glass", prefill);
  };

  return (
    <div className="my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1C1F26] p-5 sm:p-7 text-[#F2F0ED] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3A4250]/50 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] m-0">
            Interactive Engineering Selector
          </p>
          <h3 className="text-lg sm:text-xl font-bold text-[#F2F0ED] mt-1 mb-0">
            Low-E Coating &amp; FOB Wuhan Spec Estimator
          </h3>
        </div>
        <span className="rounded-full border border-[#DAA745]/40 bg-[#DAA745]/10 px-3 py-1 text-xs font-semibold text-[#DAA745]">
          {result.coatingFamily}
        </span>
      </div>

      {/* Controls */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="lowe-climate" className="block text-xs font-semibold text-[#CBD5E1] mb-1.5">
            1. Project Climate &amp; Destination Region
          </label>
          <select
            id="lowe-climate"
            aria-label="Project climate and destination region"
            value={climateId}
            onChange={(e) => setClimateId(e.target.value as ClimateId)}
            className="w-full rounded-lg border border-[#3A4250] bg-[#13161C] px-3 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none"
          >
            {CLIMATES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-[#8B95A5] m-0">Key ports: {climate.ports}</p>
        </div>

        <div>
          <label htmlFor="lowe-orientation" className="block text-xs font-semibold text-[#CBD5E1] mb-1.5">
            2. Facade Orientation / Exposure
          </label>
          <select
            id="lowe-orientation"
            aria-label="Facade orientation or exposure"
            value={orientationId}
            onChange={(e) => setOrientationId(e.target.value as OrientationId)}
            className="w-full rounded-lg border border-[#3A4250] bg-[#13161C] px-3 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none"
          >
            {ORIENTATIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="lowe-priority" className="block text-xs font-semibold text-[#CBD5E1] mb-1.5">
            3. Primary Performance Priority
          </label>
          <select
            id="lowe-priority"
            aria-label="Primary performance priority"
            value={priorityId}
            onChange={(e) => setPriorityId(e.target.value as PriorityId)}
            className="w-full rounded-lg border border-[#3A4250] bg-[#13161C] px-3 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none"
          >
            {PRIORITIES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="lowe-assembly" className="block text-xs font-semibold text-[#CBD5E1] mb-1.5">
            4. Glazing Build-Up
          </label>
          <select
            id="lowe-assembly"
            aria-label="Glazing assembly build-up"
            value={assemblyId}
            onChange={(e) => setAssemblyId(e.target.value as AssemblyId)}
            className="w-full rounded-lg border border-[#3A4250] bg-[#13161C] px-3 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none"
          >
            {ASSEMBLIES.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Area Slider */}
      <div className="mt-4 rounded-xl border border-[#3A4250]/40 bg-[#13161C] p-4">
        <div className="flex items-center justify-between text-xs font-semibold text-[#CBD5E1] mb-2">
          <label htmlFor="lowe-area-range">5. Project Glazing Area (m2)</label>
          <span className="text-[#DAA745] font-bold">{safeArea.toLocaleString()} m2</span>
        </div>
        <input
          id="lowe-area-range"
          aria-label="Estimated project glazing area in square meters"
          type="range"
          min={50}
          max={5000}
          step={50}
          value={safeArea}
          onChange={(e) => setArea(Number(e.target.value))}
          className="w-full accent-[#DAA745] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#8B95A5] mt-1">
          <span>50 m2 (Small lot)</span>
          <span>100 m2 (Std MOQ)</span>
          <span>1,000+ m2 (Volume tier)</span>
          <span>5,000 m2</span>
        </div>
      </div>

      {/* Output Summary */}
      <div className="mt-5 rounded-xl border border-[#DAA745]/35 bg-[#242934] p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#DAA745] font-semibold m-0">
              Recommended Specification
            </p>
            <p className="text-lg sm:text-xl font-bold text-[#F2F0ED] mt-1 mb-0">
              {result.coatingName}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-[11px] uppercase tracking-wider text-[#8B95A5] m-0">
              Indicative FOB Wuhan (Q4 2026)
            </p>
            <p className="text-xl font-bold text-[#DAA745] mt-0.5 mb-0">
              ${result.fobLow} - ${result.fobHigh} / m2
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed mb-0">{result.rationale}</p>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {[
            { k: "Emissivity (e)", v: result.emissivity },
            { k: "Center U-Value", v: result.uValue },
            { k: "SHGC (g-value)", v: result.shgc },
            { k: "Visible Light (VLT)", v: result.vlt },
            { k: "LSG Ratio", v: result.lsg },
          ].map((m) => (
            <div key={m.k} className="rounded-lg bg-[#13161C] border border-[#3A4250]/50 p-2.5">
              <div className="text-[11px] text-[#8B95A5]">{m.k}</div>
              <div className="text-sm font-bold text-[#F2F0ED] mt-0.5">{m.v}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg bg-[#13161C]/80 border border-[#3A4250]/40 p-3">
            <span className="text-[#8B95A5] block">Coating Position &amp; Edge Deletion</span>
            <strong className="text-[#F2F0ED] block mt-0.5">{result.surfacePos}</strong>
            <span className="text-[#DAA745] block mt-1">{result.edgeDeletion}</span>
          </div>
          <div className="rounded-lg bg-[#13161C]/80 border border-[#3A4250]/40 p-3">
            <span className="text-[#8B95A5] block">Batch MOQ, Lead Time &amp; Est. Order FOB</span>
            <strong className="text-[#F2F0ED] block mt-0.5">
              ${totalLow.toLocaleString()} - ${totalHigh.toLocaleString()} USD ({safeArea.toLocaleString()} m2)
            </strong>
            <span className="text-[#CBD5E1] block mt-1">
              {result.moqNote} | {result.leadTime}
            </span>
          </div>
        </div>

        {result.warning && (
          <div className="mt-3 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
            <strong>Engineering Caution:</strong> {result.warning}
          </div>
        )}

        <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-[#3A4250]/50">
          <p className="text-xs text-[#8B95A5] m-0">
            Humidity profile: {climate.humidityRisk}
          </p>
          <button
            type="button"
            onClick={handleOpenQuote}
            className="px-5 py-3 rounded-lg bg-[#DAA745] hover:bg-[#c89635] text-[#1C1F26] font-bold text-sm transition-colors cursor-pointer shrink-0"
          >
            Get 24h Wuhan Factory Quote for This Spec
          </button>
        </div>
      </div>
    </div>
  );
}
