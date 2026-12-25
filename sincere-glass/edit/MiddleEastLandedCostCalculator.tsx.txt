"use client";
// SG-ART46-MIDDLE-EAST-IMPORT-V1
import { useState, useMemo } from "react";
import { useQuote } from "@/lib/QuoteContext";

type PortKey = "jebel-ali" | "dammam" | "doha" | "muscat";
type GlassTypeKey = "low-e-igu" | "laminated-sgp" | "tempered-hst" | "jumbo-lami";

interface PortSpec {
  key: PortKey;
  label: string;
  country: string;
  transitDays: string;
  freight20GpMin: number;
  freight20GpMax: number;
  freight40OtMin: number;
  freight40OtMax: number;
  dutyPct: number;
  vatPct: number;
  customsNote: string;
}

interface GlassSpec {
  key: GlassTypeKey;
  label: string;
  quoteProduct: string;
  makeup: string;
  kgPerM2: number;
  fobMin: number;
  fobMax: number;
  requiresOpenTop: boolean;
}

const PORTS: PortSpec[] = [
  {
    key: "jebel-ali",
    label: "Jebel Ali, UAE (Dubai)",
    country: "UAE",
    transitDays: "18-24 days",
    freight20GpMin: 1650,
    freight20GpMax: 2450,
    freight40OtMin: 3600,
    freight40OtMax: 5200,
    dutyPct: 0.05,
    vatPct: 0.05,
    customsNote: "5% GCC duty + 5% VAT (deferrable in Free Zone). Requires attested CoO, Commercial Invoice & Packing List.",
  },
  {
    key: "dammam",
    label: "Dammam / Jeddah, Saudi Arabia",
    country: "Saudi Arabia",
    transitDays: "20-26 days",
    freight20GpMin: 1850,
    freight20GpMax: 2750,
    freight40OtMin: 3900,
    freight40OtMax: 5600,
    dutyPct: 0.05,
    vatPct: 0.15,
    customsNote: "5% GCC duty + 15% VAT. Mandatory SABER PCoC & SCoC (SASO) + Made in China indelible marking on crates & glass.",
  },
  {
    key: "doha",
    label: "Hamad Port, Qatar (Doha)",
    country: "Qatar",
    transitDays: "20-27 days",
    freight20GpMin: 1800,
    freight20GpMax: 2650,
    freight40OtMin: 3850,
    freight40OtMax: 5500,
    dutyPct: 0.05,
    vatPct: 0.0,
    customsNote: "5% GCC duty + 0% VAT. Chamber of Commerce attested Invoice & CoO required; strict port pallet/crate wood checks.",
  },
  {
    key: "muscat",
    label: "Sohar / Muscat, Oman",
    country: "Oman",
    transitDays: "18-25 days",
    freight20GpMin: 1750,
    freight20GpMax: 2550,
    freight40OtMin: 3750,
    freight40OtMax: 5350,
    dutyPct: 0.05,
    vatPct: 0.05,
    customsNote: "5% GCC duty + 5% VAT. Bayan customs portal clearance; requires original CoO, B/L, and mill/QC batch certificates.",
  },
];

const GLASS_TYPES: GlassSpec[] = [
  {
    key: "low-e-igu",
    label: "Solar-Control Double Silver Low-E IGU (6T+12Ar+6T)",
    quoteProduct: "Low-E Glass",
    makeup: "6 mm Tempered Double-Silver Low-E (#2) + 12 mm Argon + 6 mm Clear Tempered (HST)",
    kgPerM2: 31.5,
    fobMin: 42,
    fobMax: 58,
    requiresOpenTop: false,
  },
  {
    key: "laminated-sgp",
    label: "Structural SGP Laminated Glass (10T+1.52SGP+10T)",
    quoteProduct: "Laminated Glass",
    makeup: "10 mm Tempered + 1.52 mm SGP Ionoplast + 10 mm Tempered (HST, exposed-edge grade)",
    kgPerM2: 51.5,
    fobMin: 72,
    fobMax: 98,
    requiresOpenTop: false,
  },
  {
    key: "tempered-hst",
    label: "12 mm Heat-Soaked Tempered Safety Glass (EN 14179)",
    quoteProduct: "Tempered Glass",
    makeup: "12 mm Clear Tempered + Heat-Soak Tested (290 C hold) for Gulf high-sun balustrades",
    kgPerM2: 30.0,
    fobMin: 26,
    fobMax: 35,
    requiresOpenTop: false,
  },
  {
    key: "jumbo-lami",
    label: "Jumbo Facade / Lobby Laminated (Up to 3.3 m x 15 m)",
    quoteProduct: "Jumbo Glass",
    makeup: "12T + 1.52 SGP + 12T Oversized Panels (Wuhan Jumbo Autoclave, 40' Open-Top Steel Rack)",
    kgPerM2: 61.5,
    fobMin: 92,
    fobMax: 145,
    requiresOpenTop: true,
  },
];

export default function MiddleEastLandedCostCalculator() {
  const { openQuote } = useQuote();
  const [portKey, setPortKey] = useState<PortKey>("jebel-ali");
  const [glassKey, setGlassKey] = useState<GlassTypeKey>("low-e-igu");
  const [areaM2, setAreaM2] = useState<number>(600);
  const [includeSaberOrThirdParty, setIncludeSaberOrThirdParty] = useState<boolean>(true);

  const port = useMemo(() => PORTS.find((p) => p.key === portKey) || PORTS[0], [portKey]);
  const glass = useMemo(() => GLASS_TYPES.find((g) => g.key === glassKey) || GLASS_TYPES[0], [glassKey]);

  const calc = useMemo(() => {
    const area = Math.max(100, Math.min(20000, areaM2 || 600));
    const netGlassKg = area * glass.kgPerM2;
    const grossKg = Math.round(netGlassKg * 1.12); // ~12% fumigation-free plywood crates & steel strapping
    const payloadCapKg = glass.requiresOpenTop ? 22000 : 19500;
    const containers = Math.max(1, Math.ceil(grossKg / payloadCapKg));

    const fobLow = Math.round(area * glass.fobMin);
    const fobHigh = Math.round(area * glass.fobMax);

    const freightPerUnitLow = glass.requiresOpenTop ? port.freight40OtMin : port.freight20GpMin;
    const freightPerUnitHigh = glass.requiresOpenTop ? port.freight40OtMax : port.freight20GpMax;
    const oceanLow = containers * freightPerUnitLow;
    const oceanHigh = containers * freightPerUnitHigh;

    const insuranceLow = Math.round((fobLow + oceanLow) * 0.004);
    const insuranceHigh = Math.round((fobHigh + oceanHigh) * 0.005);

    const cifLow = fobLow + oceanLow + insuranceLow;
    const cifHigh = fobHigh + oceanHigh + insuranceHigh;

    const dutyLow = Math.round(cifLow * port.dutyPct);
    const dutyHigh = Math.round(cifHigh * port.dutyPct);

    const vatLow = Math.round((cifLow + dutyLow) * port.vatPct);
    const vatHigh = Math.round((cifHigh + dutyHigh) * port.vatPct);

    // Port THC + clearance + optional SABER / SGS third-party inspection allowance
    const localBase = containers * 650;
    const certAllowance = includeSaberOrThirdParty ? (port.key === "dammam" ? 1450 : 850) : 0;

    const landedLow = cifLow + dutyLow + vatLow + localBase + certAllowance;
    const landedHigh = cifHigh + dutyHigh + vatHigh + localBase + certAllowance;

    return {
      area,
      grossTons: (grossKg / 1000).toFixed(1),
      containers,
      containerLabel: glass.requiresOpenTop ? "40' Open-Top (Steel A-Frame)" : "20' GP (Plywood Crates)",
      fobLow,
      fobHigh,
      oceanLow,
      oceanHigh,
      dutyLow,
      dutyHigh,
      vatLow,
      vatHigh,
      certAllowance,
      landedLow,
      landedHigh,
      landedPerM2Low: Math.round(landedLow / area),
      landedPerM2High: Math.round(landedHigh / area),
    };
  }, [port, glass, areaM2, includeSaberOrThirdParty]);

  const handleQuote = () => {
    const msg =
      "Middle East GCC Import Quote Request | Port: " +
      port.label +
      " | Product: " +
      glass.label +
      " | Area: " +
      calc.area +
      " m2 (~" +
      calc.grossTons +
      " MT gross, est. " +
      calc.containers +
      "x " +
      calc.containerLabel +
      ") | Compliance: " +
      (includeSaberOrThirdParty ? "3C + MTC + SABER/SGS support" : "Standard 3C + MTC") +
      ". Please send 24h FOB Wuhan & CIF " +
      port.country +
      " quote.";
    openQuote(glass.quoteProduct, msg);
  };

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1B212C] p-5 sm:p-6 text-[#F2F0ED] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Interactive GCC Landed Cost Estimator
          </span>
          <h3 className="text-lg font-bold text-white mt-0.5">
            China (Wuhan) to Middle East FOB, Freight, Duty &amp; VAT Calculator
          </h3>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-white/10 text-[#CBD5E1]">
          2026 GCC Reference Rates
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-5">
          <label htmlFor="me-port" className="block text-xs font-semibold text-[#CBD5E1] mb-1.5">
            1. Destination GCC Port
          </label>
          <select
            id="me-port"
            value={portKey}
            onChange={(e) => setPortKey(e.target.value as PortKey)}
            className="w-full rounded-lg bg-[#12161F] border border-white/20 px-3 py-2 text-xs text-white focus:border-[#DAA745] focus:outline-none"
          >
            {PORTS.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label} ({p.transitDays})
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-5">
          <label htmlFor="me-glass" className="block text-xs font-semibold text-[#CBD5E1] mb-1.5">
            2. Architectural Glass Spec
          </label>
          <select
            id="me-glass"
            value={glassKey}
            onChange={(e) => setGlassKey(e.target.value as GlassTypeKey)}
            className="w-full rounded-lg bg-[#12161F] border border-white/20 px-3 py-2 text-xs text-white focus:border-[#DAA745] focus:outline-none"
          >
            {GLASS_TYPES.map((g) => (
              <option key={g.key} value={g.key}>
                {g.label}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="me-area" className="block text-xs font-semibold text-[#CBD5E1] mb-1.5">
            3. Area (m2)
          </label>
          <input
            id="me-area"
            type="number"
            min={100}
            max={20000}
            step={50}
            value={areaM2}
            onChange={(e) => setAreaM2(Number(e.target.value))}
            className="w-full rounded-lg bg-[#12161F] border border-white/20 px-2.5 py-2 text-xs text-white focus:border-[#DAA745] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-3">
        <label className="inline-flex items-center gap-2 text-xs text-[#CBD5E1] cursor-pointer">
          <input
            type="checkbox"
            checked={includeSaberOrThirdParty}
            onChange={(e) => setIncludeSaberOrThirdParty(e.target.checked)}
            className="accent-[#DAA745]"
          />
          <span>
            Include SABER (PCoC/SCoC) or SGS/Intertek third-party pre-shipment inspection allowance
          </span>
        </label>
      </div>

      <div className="mt-5 rounded-xl bg-[#12161F] border border-white/10 p-4 space-y-3">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="rounded-lg bg-white/5 p-3">
            <div className="text-[11px] text-[#8B95A5]">FOB China Port Est.</div>
            <div className="text-sm font-bold text-white mt-0.5">
              ${calc.fobLow.toLocaleString()} - ${calc.fobHigh.toLocaleString()}
            </div>
            <div className="text-[11px] text-[#94A3B8] mt-0.5">
              ${glass.fobMin}-${glass.fobMax}/m2 base
            </div>
          </div>

          <div className="rounded-lg bg-white/5 p-3">
            <div className="text-[11px] text-[#8B95A5]">Ocean Freight &amp; Load</div>
            <div className="text-sm font-bold text-white mt-0.5">
              ${calc.oceanLow.toLocaleString()} - ${calc.oceanHigh.toLocaleString()}
            </div>
            <div className="text-[11px] text-[#94A3B8] mt-0.5">
              {calc.containers}x {calc.containerLabel} ({calc.grossTons} MT)
            </div>
          </div>

          <div className="rounded-lg bg-white/5 p-3">
            <div className="text-[11px] text-[#8B95A5]">GCC Duty ({Math.round(port.dutyPct * 100)}%) + VAT ({Math.round(port.vatPct * 100)}%)</div>
            <div className="text-sm font-bold text-white mt-0.5">
              ${(calc.dutyLow + calc.vatLow).toLocaleString()} - ${(calc.dutyHigh + calc.vatHigh).toLocaleString()}
            </div>
            <div className="text-[11px] text-[#94A3B8] mt-0.5">
              Transit: {port.transitDays} ex-Shanghai/Ningbo
            </div>
          </div>

          <div className="rounded-lg bg-[#DAA745]/15 border border-[#DAA745]/40 p-3">
            <div className="text-[11px] text-[#DAA745]">Est. Landed Total (Delivered Port)</div>
            <div className="text-sm font-bold text-white mt-0.5">
              ${calc.landedPerM2Low} - ${calc.landedPerM2High} / m2
            </div>
            <div className="text-[11px] text-[#CBD5E1] mt-0.5">
              ${calc.landedLow.toLocaleString()} - ${calc.landedHigh.toLocaleString()} total
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-white/10 text-xs text-[#CBD5E1] space-y-1">
          <p className="m-0">
            <strong className="text-white">Spec Make-Up:</strong> {glass.makeup}
          </p>
          <p className="m-0">
            <strong className="text-white">{port.country} Customs Note:</strong> {port.customsNote}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[11px] text-[#8B95A5]">
          Source: Sincere Glass Wuhan factory &amp; 2026 freight modeling. Standard MOQ: 100 m2.
        </span>
        <button
          type="button"
          onClick={handleQuote}
          className="px-5 py-2.5 rounded-lg bg-[#DAA745] hover:bg-[#e5b85c] text-[#14171D] text-xs font-bold transition-colors cursor-pointer"
        >
          Get 24h FOB / CIF {port.country} Quote
        </button>
      </div>
    </div>
  );
}
