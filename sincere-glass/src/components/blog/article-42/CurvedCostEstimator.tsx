"use client";

import { useMemo, useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

type GlassBuild =
  | "mono-6"
  | "mono-8"
  | "mono-10"
  | "mono-12"
  | "mono-15"
  | "lam-66-pvb"
  | "lam-88-pvb"
  | "lam-1010-pvb"
  | "lam-1010-sgp"
  | "igu-6126-lowe"
  | "hot-bent-10";

type MarketLane = "me" | "sea" | "latam";

interface BuildSpec {
  id: GlassBuild;
  label: string;
  short: string;
  category: "tempered" | "laminated" | "igu" | "hot-bent";
  glassThicknessMm: number;
  rMinMm: number;
  baseFobMid: number;
  moldFeePerRadius: number;
  leadDays: string;
  weightKgPerM2: number;
}

const BUILD_SPECS: Record<GlassBuild, BuildSpec> = {
  "mono-6": {
    id: "mono-6",
    label: "6 mm Monolithic Curved Tempered",
    short: "6mm Curved Tempered",
    category: "tempered",
    glassThicknessMm: 6,
    rMinMm: 500,
    baseFobMid: 39,
    moldFeePerRadius: 350,
    leadDays: "18-25 working days",
    weightKgPerM2: 15.0,
  },
  "mono-8": {
    id: "mono-8",
    label: "8 mm Monolithic Curved Tempered",
    short: "8mm Curved Tempered",
    category: "tempered",
    glassThicknessMm: 8,
    rMinMm: 650,
    baseFobMid: 48,
    moldFeePerRadius: 400,
    leadDays: "18-25 working days",
    weightKgPerM2: 20.0,
  },
  "mono-10": {
    id: "mono-10",
    label: "10 mm Monolithic Curved Tempered",
    short: "10mm Curved Tempered",
    category: "tempered",
    glassThicknessMm: 10,
    rMinMm: 850,
    baseFobMid: 59,
    moldFeePerRadius: 450,
    leadDays: "18-25 working days",
    weightKgPerM2: 25.0,
  },
  "mono-12": {
    id: "mono-12",
    label: "12 mm Monolithic Curved Tempered",
    short: "12mm Curved Tempered",
    category: "tempered",
    glassThicknessMm: 12,
    rMinMm: 1100,
    baseFobMid: 73,
    moldFeePerRadius: 500,
    leadDays: "20-26 working days",
    weightKgPerM2: 30.0,
  },
  "mono-15": {
    id: "mono-15",
    label: "15 mm Monolithic Curved Tempered",
    short: "15mm Curved Tempered",
    category: "tempered",
    glassThicknessMm: 15,
    rMinMm: 1600,
    baseFobMid: 100,
    moldFeePerRadius: 650,
    leadDays: "22-28 working days",
    weightKgPerM2: 37.5,
  },
  "lam-66-pvb": {
    id: "lam-66-pvb",
    label: "6+1.52 PVB+6 Curved Laminated (13.52 mm)",
    short: "6+6mm Curved PVB",
    category: "laminated",
    glassThicknessMm: 12,
    rMinMm: 500,
    baseFobMid: 81,
    moldFeePerRadius: 550,
    leadDays: "25-32 working days",
    weightKgPerM2: 31.6,
  },
  "lam-88-pvb": {
    id: "lam-88-pvb",
    label: "8+1.52 PVB+8 Curved Laminated (17.52 mm)",
    short: "8+8mm Curved PVB",
    category: "laminated",
    glassThicknessMm: 16,
    rMinMm: 650,
    baseFobMid: 99,
    moldFeePerRadius: 650,
    leadDays: "25-32 working days",
    weightKgPerM2: 41.6,
  },
  "lam-1010-pvb": {
    id: "lam-1010-pvb",
    label: "10+1.52 PVB+10 Curved Laminated (21.52 mm)",
    short: "10+10mm Curved PVB",
    category: "laminated",
    glassThicknessMm: 20,
    rMinMm: 850,
    baseFobMid: 122,
    moldFeePerRadius: 750,
    leadDays: "25-32 working days",
    weightKgPerM2: 51.6,
  },
  "lam-1010-sgp": {
    id: "lam-1010-sgp",
    label: "10+1.52 SGP+10 Curved Structural Laminated",
    short: "10+10mm Curved SGP",
    category: "laminated",
    glassThicknessMm: 20,
    rMinMm: 850,
    baseFobMid: 168,
    moldFeePerRadius: 850,
    leadDays: "28-35 working days",
    weightKgPerM2: 51.6,
  },
  "igu-6126-lowe": {
    id: "igu-6126-lowe",
    label: "6T+12Ar+6T Curved Solar-Control Low-E IGU",
    short: "6T+12Ar+6T Curved Low-E IGU",
    category: "igu",
    glassThicknessMm: 12,
    rMinMm: 1000,
    baseFobMid: 126,
    moldFeePerRadius: 800,
    leadDays: "26-34 working days",
    weightKgPerM2: 32.0,
  },
  "hot-bent-10": {
    id: "hot-bent-10",
    label: "10 mm Hot-Bent Annealed (Gravity Slump, Tight R)",
    short: "10mm Hot-Bent Annealed",
    category: "hot-bent",
    glassThicknessMm: 10,
    rMinMm: 250,
    baseFobMid: 58,
    moldFeePerRadius: 1450,
    leadDays: "28-38 working days",
    weightKgPerM2: 25.0,
  },
};

interface LaneConfig {
  id: MarketLane;
  label: string;
  port: string;
  fcl20FreightUsd: number;
  dutyRatePct: number;
  dutyNote: string;
  portLocalUsd: number;
  docsNote: string;
}

const MARKET_LANES: Record<MarketLane, LaneConfig> = {
  me: {
    id: "me",
    label: "Middle East (GCC)",
    port: "Jebel Ali / Dammam",
    fcl20FreightUsd: 2150,
    dutyRatePct: 5,
    dutyNote: "Standard 5% GCC customs duty on CIF value",
    portLocalUsd: 680,
    docsNote: "China 3C + MTC + optional SGS/Intertek & SABER batch clearance",
  },
  sea: {
    id: "sea",
    label: "Southeast Asia (ASEAN)",
    port: "Singapore / Manila",
    fcl20FreightUsd: 1150,
    dutyRatePct: 0,
    dutyNote: "0% preferential tariff with ASEAN FORM E (China-ASEAN FTA)",
    portLocalUsd: 520,
    docsNote: "China 3C + MTC + FORM E origin cert + desiccant export crates",
  },
  latam: {
    id: "latam",
    label: "Latin America",
    port: "Manzanillo / Callao",
    fcl20FreightUsd: 3100,
    dutyRatePct: 10,
    dutyNote: "Typical 6%-15% import duty modeled at 10% planning midpoint",
    portLocalUsd: 820,
    docsNote: "China 3C + MTC + optional CNAS/SGS ASTM C1048/C1172 report",
  },
};

function fmtUsd(val: number): string {
  return "$" + Math.round(val).toLocaleString("en-US");
}

export default function CurvedCostEstimator() {
  const { openQuote } = useQuote();

  const [buildId, setBuildId] = useState<GlassBuild>("mono-10");
  const [radiusMm, setRadiusMm] = useState<number>(1500);
  const [areaM2, setAreaM2] = useState<number>(120);
  const [uniqueRadii, setUniqueRadii] = useState<number>(2);
  const [lowIron, setLowIron] = useState<boolean>(false);
  const [hst, setHst] = useState<boolean>(false);
  const [laneId, setLaneId] = useState<MarketLane>("me");

  const result = useMemo(() => {
    const spec = BUILD_SPECS[buildId];
    const lane = MARKET_LANES[laneId];

    const belowRMin = radiusMm < spec.rMinMm;
    const tightMult =
      radiusMm < 900 ? 1.2 : radiusMm < 1500 ? 1.08 : 1.0;

    const volMult =
      areaM2 < 40 ? 1.18 : areaM2 < 100 ? 1.08 : areaM2 >= 300 ? 0.94 : 1.0;

    const lowIronAdder = lowIron
      ? spec.category === "laminated" || spec.category === "igu"
        ? 24
        : 13
      : 0;

    const hstAdder = hst && spec.category !== "hot-bent" ? 10 : 0;

    const unitGlassMid =
      spec.baseFobMid * tightMult * volMult + lowIronAdder + hstAdder;

    const totalMoldFee = spec.moldFeePerRadius * uniqueRadii;
    const moldPerM2 = totalMoldFee / Math.max(areaM2, 1);

    const cratePerM2 = radiusMm < 1000 ? 25 : radiusMm < 1800 ? 21 : 17;

    const fobUnitMid = unitGlassMid + moldPerM2 + cratePerM2;
    const fobUnitLow = Math.round(fobUnitMid * 0.92);
    const fobUnitHigh = Math.round(fobUnitMid * 1.12);
    const fobTotal = fobUnitMid * areaM2;

    const effectiveTonPer20Ft =
      radiusMm < 1000 ? 9.0 : radiusMm < 1800 ? 11.0 : 12.8;
    const totalWeightTons = (areaM2 * spec.weightKgPerM2) / 1000;
    const maxAreaPer20Ft =
      spec.category === "igu"
        ? 165
        : radiusMm < 1000
          ? 210
          : radiusMm < 1800
            ? 275
            : 330;
    const containersByWeight = totalWeightTons / effectiveTonPer20Ft;
    const containersByVol = areaM2 / maxAreaPer20Ft;
    const rawContainers = Math.max(containersByWeight, containersByVol);
    const isLcl = rawContainers < 0.42;
    const billedContainers = isLcl ? 0 : Math.max(1, Math.ceil(rawContainers));

    const freightUsd = isLcl
      ? Math.max(780, Math.round(rawContainers * lane.fcl20FreightUsd * 1.65))
      : billedContainers * lane.fcl20FreightUsd;
    const insuranceUsd = Math.round((fobTotal + freightUsd) * 0.0045);
    const cifTotal = fobTotal + freightUsd + insuranceUsd;
    const dutyUsd = Math.round(cifTotal * (lane.dutyRatePct / 100));
    const localPortUsd = isLcl
      ? Math.round(lane.portLocalUsd * 0.85)
      : billedContainers * lane.portLocalUsd;

    const landedTotal = cifTotal + dutyUsd + localPortUsd;
    const landedPerM2 = landedTotal / Math.max(areaM2, 1);

    const extraRadiiDays = Math.max(0, uniqueRadii - 1) * 3;
    const freightModeLabel = isLcl
      ? "LCL Crated Cargo (high per-CBM freight)"
      : `${billedContainers} x 20' GP Container${billedContainers > 1 ? "s" : ""}`;

    return {
      spec,
      lane,
      belowRMin,
      tightMult,
      volMult,
      unitGlassMid,
      totalMoldFee,
      moldPerM2,
      cratePerM2,
      fobUnitMid,
      fobUnitLow,
      fobUnitHigh,
      fobTotal,
      totalWeightTons,
      effectiveTonPer20Ft,
      freightModeLabel,
      freightUsd,
      dutyUsd,
      localPortUsd,
      landedTotal,
      landedPerM2,
      extraRadiiDays,
    };
  }, [buildId, radiusMm, areaM2, uniqueRadii, lowIron, hst, laneId]);

  const handleQuote = () => {
    const lines = [
      `Curved Glass Cost Inquiry (${result.lane.label} / ${result.lane.port})`,
      `Build-Up: ${result.spec.label}`,
      `Inner Radius: R${radiusMm} mm | Unique Radii: ${uniqueRadii} | Total Area: ${areaM2} m2`,
      `Options: ${lowIron ? "Low-Iron Ultra-Clear" : "Standard Clear"}${hst && result.spec.category !== "hot-bent" ? " + Heat-Soak Test (HST)" : ""}`,
      `Estimated FOB Wuhan: ${fmtUsd(result.fobUnitLow)}-${fmtUsd(result.fobUnitHigh)}/m2 (incl. est. mold ${fmtUsd(result.totalMoldFee)} & curved crating)`,
      `Logistics Mode: ${result.freightModeLabel} | Est. Weight: ${result.totalWeightTons.toFixed(1)} MT`,
      `Request: Please review CAD drawings and confirm exact mold fee, FOB Wuhan quote, and CIF ${result.lane.port} shipping.`,
    ];
    openQuote("Curved Tempered Glass", lines.join("\n"));
  };

  return (
    <div className="my-10 rounded-2xl border border-[#3A4250]/60 bg-[#1B222C] p-6 md:p-8 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3A4250]/50 pb-4 mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1">
            Interactive Factory Budget Engine (2026 Benchmarks)
          </p>
          <h3 className="text-xl md:text-2xl font-bold text-[#F2F0ED] m-0">
            Curved Glass FOB Wuhan &amp; Landed Cost Calculator
          </h3>
        </div>
        <span className="rounded-full border border-[#DAA745]/40 bg-[#DAA745]/10 px-3 py-1 text-xs font-medium text-[#DAA745]">
          Middle East &middot; ASEAN FORM E &middot; LATAM
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <label
              htmlFor="cg-build-select"
              className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5] mb-2"
            >
              1. Curved Glass Configuration
            </label>
            <select
              id="cg-build-select"
              aria-label="Curved glass configuration"
              value={buildId}
              onChange={(e) => setBuildId(e.target.value as GlassBuild)}
              className="w-full rounded-lg border border-[#3A4250] bg-[#131820] px-3.5 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none"
            >
              <optgroup label="Single-Axis Curved Tempered (Monolithic)">
                <option value="mono-6">6 mm Curved Tempered (Rmin 500 mm)</option>
                <option value="mono-8">8 mm Curved Tempered (Rmin 650 mm)</option>
                <option value="mono-10">10 mm Curved Tempered (Rmin 850 mm)</option>
                <option value="mono-12">12 mm Curved Tempered (Rmin 1,100 mm)</option>
                <option value="mono-15">15 mm Curved Tempered (Rmin 1,600 mm)</option>
              </optgroup>
              <optgroup label="Curved Laminated Safety Glass">
                <option value="lam-66-pvb">6+1.52 PVB+6 Curved Laminated (13.52 mm)</option>
                <option value="lam-88-pvb">8+1.52 PVB+8 Curved Laminated (17.52 mm)</option>
                <option value="lam-1010-pvb">10+1.52 PVB+10 Curved Laminated (21.52 mm)</option>
                <option value="lam-1010-sgp">10+1.52 SGP+10 Curved Structural Laminated</option>
              </optgroup>
              <optgroup label="Curved Facade IGU &amp; Tight-Radius Hot-Bent">
                <option value="igu-6126-lowe">6T+12Ar+6T Curved Solar-Control Low-E IGU</option>
                <option value="hot-bent-10">10 mm Hot-Bent Annealed (Gravity Slump, Tight R)</option>
              </optgroup>
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#3A4250]/50 bg-[#131820]/70 p-4">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#8B95A5]">Inner Bend Radius</span>
                <span className="font-semibold text-[#F2F0ED]">
                  R{radiusMm.toLocaleString("en-US")} mm
                </span>
              </div>
              <input
                type="range"
                min={350}
                max={4000}
                step={50}
                value={radiusMm}
                aria-label="Inner bend radius in millimeters"
                onChange={(e) => setRadiusMm(Number(e.target.value))}
                className="w-full accent-[#DAA745]"
              />
              <div className="flex justify-between text-[11px] text-[#8B95A5] mt-1">
                <span>350 mm</span>
                <span>Line Rmin: {result.spec.rMinMm} mm</span>
                <span>4,000 mm</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#3A4250]/50 bg-[#131820]/70 p-4">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#8B95A5]">Total Order Area</span>
                <span className="font-semibold text-[#F2F0ED]">
                  {areaM2} m&sup2;
                </span>
              </div>
              <input
                type="range"
                min={15}
                max={600}
                step={5}
                value={areaM2}
                aria-label="Total curved glass order area in square meters"
                onChange={(e) => setAreaM2(Number(e.target.value))}
                className="w-full accent-[#DAA745]"
              />
              <div className="flex justify-between text-[11px] text-[#8B95A5] mt-1">
                <span>15 m&sup2; (Small lot)</span>
                <span>120 m&sup2;</span>
                <span>600 m&sup2;</span>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#3A4250]/50 bg-[#131820]/70 p-4">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#8B95A5]">Unique Radii in Schedule</span>
                <span className="font-semibold text-[#DAA745]">
                  {uniqueRadii} {uniqueRadii === 1 ? "radius" : "distinct radii"}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                step={1}
                value={uniqueRadii}
                aria-label="Number of unique radii in project schedule"
                onChange={(e) => setUniqueRadii(Number(e.target.value))}
                className="w-full accent-[#DAA745]"
              />
              <p className="text-[11px] text-[#8B95A5] mt-1.5 m-0">
                Each extra radius adds setup/mold tooling &amp; +3-4 working days.
              </p>
            </div>

            <div className="rounded-xl border border-[#3A4250]/50 bg-[#131820]/70 p-4 flex flex-col justify-between">
              <span className="text-xs text-[#8B95A5] mb-2">
                Substrate &amp; QC Add-Ons
              </span>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs text-[#F2F0ED] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={lowIron}
                    onChange={(e) => setLowIron(e.target.checked)}
                    className="accent-[#DAA745]"
                  />
                  <span>
                    Ultra-Clear Low-Iron Substrate (+$
                    {result.spec.category === "laminated" || result.spec.category === "igu"
                      ? 24
                      : 13}
                    /m&sup2;)
                  </span>
                </label>
                <label className="flex items-center gap-2 text-xs text-[#F2F0ED] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hst}
                    disabled={result.spec.category === "hot-bent"}
                    onChange={(e) => setHst(e.target.checked)}
                    className="accent-[#DAA745]"
                  />
                  <span className={result.spec.category === "hot-bent" ? "text-[#8B95A5]" : ""}>
                    Heat-Soak Test / HST (+$10/m&sup2;, high-rise facade)
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5] mb-2">
              2. Target Export Lane (Ocean Freight &amp; Tariff Model)
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(MARKET_LANES) as MarketLane[]).map((k) => {
                const l = MARKET_LANES[k];
                const active = laneId === k;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setLaneId(k)}
                    className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                      active
                        ? "border-[#DAA745] bg-[#DAA745]/15 text-[#F2F0ED]"
                        : "border-[#3A4250]/60 bg-[#131820]/60 text-[#8B95A5] hover:border-[#8B95A5]"
                    }`}
                  >
                    <div className="text-xs font-semibold">{l.label}</div>
                    <div className="text-[11px] opacity-80">{l.port}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {result.belowRMin && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200 leading-relaxed">
              <strong>Radius Alert:</strong> R{radiusMm} mm is below our Wuhan
              bending-tempering floor ({result.spec.rMinMm} mm) for{" "}
              {result.spec.short}. Switch to a thinner ply, increase radius, or
              select <strong>Hot-Bent Annealed</strong> (custom steel slump mold).
            </div>
          )}
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#DAA745]/35 bg-[#131820] p-5">
          <div>
            <div className="flex items-baseline justify-between border-b border-[#3A4250]/50 pb-3 mb-4">
              <span className="text-xs uppercase tracking-wider text-[#8B95A5]">
                Indicative FOB Wuhan
              </span>
              <span className="text-2xl md:text-3xl font-bold text-[#DAA745]">
                {fmtUsd(result.fobUnitLow)}-{fmtUsd(result.fobUnitHigh)}/m&sup2;
              </span>
            </div>

            <dl className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <dt className="text-[#8B95A5]">Curved Glass Processing</dt>
                <dd className="text-[#F2F0ED] font-medium">
                  {fmtUsd(result.unitGlassMid)}/m&sup2; ({result.tightMult.toFixed(2)}x radius)
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#8B95A5]">
                  Mold / Setup ({uniqueRadii} {uniqueRadii === 1 ? "radius" : "radii"})
                </dt>
                <dd className="text-[#F2F0ED] font-medium">
                  {fmtUsd(result.totalMoldFee)} ({fmtUsd(result.moldPerM2)}/m&sup2;)
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#8B95A5]">Curved Export Plywood Crating</dt>
                <dd className="text-[#F2F0ED] font-medium">
                  {fmtUsd(result.cratePerM2)}/m&sup2;
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#3A4250]/40 pt-2">
                <dt className="text-[#F2F0ED] font-semibold">Est. FOB Wuhan Total</dt>
                <dd className="text-[#F2F0ED] font-semibold">
                  {fmtUsd(result.fobTotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#8B95A5]">Ocean Freight ({result.freightModeLabel})</dt>
                <dd className="text-[#F2F0ED] font-medium">
                  {fmtUsd(result.freightUsd)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#8B95A5]">
                  Import Duty ({result.lane.dutyRatePct}%) + Port Handling
                </dt>
                <dd className="text-[#F2F0ED] font-medium">
                  {fmtUsd(result.dutyUsd + result.localPortUsd)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#DAA745]/30 pt-2.5">
                <dt className="text-[#DAA745] font-semibold">
                  Est. Landed at {result.lane.port}
                </dt>
                <dd className="text-right">
                  <div className="text-base font-bold text-[#F2F0ED]">
                    {fmtUsd(result.landedPerM2)}/m&sup2;
                  </div>
                  <div className="text-[11px] text-[#8B95A5]">
                    Total {fmtUsd(result.landedTotal)} ({result.totalWeightTons.toFixed(1)} MT)
                  </div>
                </dd>
              </div>
            </dl>

            <div className="mt-4 rounded-lg bg-[#1B222C] p-3 text-[11px] text-[#8B95A5] space-y-1">
              <div>
                <strong className="text-[#F2F0ED]">Production Lead Time:</strong>{" "}
                {result.spec.leadDays}
                {result.extraRadiiDays > 0
                  ? ` (+${result.extraRadiiDays}d for ${uniqueRadii} radii)`
                  : ""}
              </div>
              <div>
                <strong className="text-[#F2F0ED]">Tariff &amp; Docs:</strong>{" "}
                {result.lane.dutyNote}. {result.lane.docsNote}.
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleQuote}
            className="mt-5 w-full rounded-xl bg-[#DAA745] px-4 py-3 text-sm font-bold text-[#131820] hover:bg-[#e8b95b] transition-colors cursor-pointer"
          >
            Get 24h Itemized FOB &amp; CIF Quote for This Spec
          </button>
        </div>
      </div>

      <p className="mt-4 text-[11px] text-[#8B95A5]/80 leading-relaxed m-0">
        2026 Q4 indicative planning estimate from Sincere Glass Wuhan factory cost models.
        Curved 20&apos; GP payload is modeled at {result.effectiveTonPer20Ft.toFixed(1)} MT
        effective load due to arc nesting volume loss. Formal pricing requires CAD radius
        drawings, edge cutouts, and confirmed destination port.
      </p>
    </div>
  );
}
