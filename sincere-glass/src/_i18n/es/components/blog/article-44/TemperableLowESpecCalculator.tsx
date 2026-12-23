"use client";

import React, { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";
type ClimateZone = "middle-east" | "southeast-asia" | "latam-coastal" | "temperate";
type CoatingType = "double-silver" | "triple-silver" | "single-silver" | "hard-coat";
type ExposureRisk = "vision-clear" | "partial-shade" | "spandrel-dark";
interface CoatingSpec {
  id: CoatingType;
  label: string;
  emissivity: string;
  furnaceReq: string;
  edgeDeletion: string;
  baseFob6mm: [number, number];
  deltaENote: string;
}
const COATINGS: Record<CoatingType, CoatingSpec> = {
  "double-silver": {
    id: "double-silver",
    label: "Capa blanda de doble plata templable (DVH)",
    emissivity: "0.03 - 0.04",
    furnaceReq: "Mandatory Full Forced-Convection Furnace",
    edgeDeletion: "Required (10-15 mm CNC wheel deletion before IGU sealing)",
    baseFob6mm: [36, 48],
    deltaENote: "Must lock single float coating campaign; target Delta-E <= 2.5 post-tempering"
  },
  "triple-silver": {
    id: "triple-silver",
    label: "Capa blanda de triple plata templable (DVH)",
    emissivity: "0.02 - 0.03",
    furnaceReq: "Mandatory High-Precision Forced-Convection Furnace",
    edgeDeletion: "Required (12-15 mm CNC wheel deletion + inert purge)",
    baseFob6mm: [46, 62],
    deltaENote: "Tightest thermal window; batch-match all adjacent elevations (Delta-E <= 2.0)"
  },
  "single-silver": {
    id: "single-silver",
    label: "Capa blanda de plata simple templable (DVH)",
    emissivity: "0.06 - 0.08",
    furnaceReq: "Forced-Convection Furnace Recommended",
    edgeDeletion: "Required (10-15 mm CNC wheel deletion before IGU sealing)",
    baseFob6mm: [30, 40],
    deltaENote: "Stable optical profile; standard Delta-E <= 2.5"
  },
  "hard-coat": {
    id: "hard-coat",
    label: "Vidrio de baja emisividad (Low-E) con capa dura pirolítica (monolítico o DVH)",
    emissivity: "0.15 - 0.20",
    furnaceReq: "Standard Convection or Top-Assist Furnace",
    edgeDeletion: "Not required (tin-oxide coating is chemically fused)",
    baseFob6mm: [22, 32],
    deltaENote: "Minimal color shift; suitable for monolithic tempered doors/retrofits"
  }
};
const CLIMATES: Record<ClimateZone, {
  label: string;
  solarLoad: string;
  portExample: string;
}> = {
  "middle-east": {
    label: "Oriente Medio CCG (Dubái / Riad / Doha)",
    solarLoad: "Extreme (>1,000 W/m2 peak irradiance; high thermal shock)",
    portExample: "Jebel Ali / Dammam / Hamad (SABER/SASO docs supported)"
  },
  "southeast-asia": {
    label: "Sudeste Asiático (Singapur / Manila / Yakarta)",
    solarLoad: "High year-round sun + >80% RH tropical humidity",
    portExample: "Singapore / Manila / Port Klang (ASEAN FORM E supported)"
  },
  "latam-coastal": {
    label: "Latinoamérica (México / Perú / Chile / Brasil)",
    solarLoad: "High UV / coastal wind pressure + thermal cycling",
    portExample: "Manzanillo / Callao / Santos (FOB Wuhan / Shanghai)"
  },
  temperate: {
    label: "Clima comercial templado / mixto",
    solarLoad: "Moderate solar load; balanced heating & cooling",
    portExample: "FOB Wuhan / Shanghai / Ningbo"
  }
};
export default function TemperableLowESpecCalculator() {
  const [climate, setClimate] = useState<ClimateZone>("middle-east");
  const [coating, setCoating] = useState<CoatingType>("double-silver");
  const [thicknessMm, setThicknessMm] = useState<number>(8);
  const [exposure, setExposure] = useState<ExposureRisk>("partial-shade");
  const [areaM2, setAreaM2] = useState<number>(350);
  const {
    openQuote
  } = useQuote();
  const cSpec = COATINGS[coating];
  const clInfo = CLIMATES[climate];
  const thicknessMult = thicknessMm === 5 ? 0.92 : thicknessMm === 6 ? 1.0 : thicknessMm === 8 ? 1.18 : thicknessMm === 10 ? 1.38 : 1.58;
  const isHighThermalRisk = exposure === "spandrel-dark" || exposure === "partial-shade" && (climate === "middle-east" || coating === "triple-silver" || coating === "double-silver");
  const hstRecommended = exposure === "spandrel-dark" || thicknessMm >= 8 || climate === "middle-east";
  const hstAdd = hstRecommended ? 8 : 0;
  const fobLow = Math.round(cSpec.baseFob6mm[0] * thicknessMult + hstAdd);
  const fobHigh = Math.round(cSpec.baseFob6mm[1] * thicknessMult + hstAdd);
  const moqWarning = coating === "triple-silver" && areaM2 < 200 ? "Triple-Silver typically requires 200-500 m2 MOQ to lock a single float coating batch." : areaM2 < 100 ? "Orders below 100 m2 carry a small-batch sheet-nesting and furnace-setup surcharge." : "Meets standard Wuhan factory MOQ (100 m2 floor-stock / 200 m2 campaign).";
  const handleQuote = () => {
    const summary = [`Product: Tempered Low-E Glass (${cSpec.label})`, `Region/Climate: ${clInfo.label}`, `Coated Lite Thickness: ${thicknessMm}mm`, `Facade Exposure: ${exposure}`, `HST (EN 14179): ${hstRecommended ? "Recommended / Include" : "Optional"}`, `Estimated Area: ${areaM2} m2`, `Indicative 2026 FOB Wuhan Range: $${fobLow}-$${fobHigh}/m2`].join(" | ");
    openQuote("Low-E Glass", summary);
  };
  return <div className="my-8 rounded-2xl border border-[#3A4250]/50 bg-[#1B212C] p-6 text-[#F2F0ED] shadow-lg md:p-8">
      <div className="mb-6 border-b border-[#3A4250]/50 pb-4">
        <span className="inline-block rounded-full bg-[#DAA745]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
          Herramienta de ingeniería interactiva
        </span>
        <h3 className="mt-2 text-xl font-bold text-[#F2F0ED] md:text-2xl">
          Procesamiento de vidrio templado Low-E, tensión térmica y estimador FOB Wuhan
        </h3>
        <p className="mt-1 text-sm text-[#8B95A5]">
          Evalúe los requisitos del horno de convección forzada, el riesgo de rotura térmica, el ensayo de choque térmico (HST) y los precios de referencia FOB Wuhan 2026.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div>
            <label htmlFor="tlowe-climate" className="block text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
              1. Región del proyecto y clima solar
            </label>
            <select id="tlowe-climate" aria-label="Región del Proyecto y Clima Solar" value={climate} onChange={e => setClimate(e.target.value as ClimateZone)} className="mt-1.5 w-full rounded-lg border border-[#3A4250] bg-[#12161F] px-3.5 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none">
              {Object.entries(CLIMATES).map(([k, v]) => <option key={k} value={k}>
                  {v.label}
                </option>)}
            </select>
            <p className="mt-1 text-xs text-[#8B95A5]">{clInfo.solarLoad}</p>
          </div>

          <div>
            <label htmlFor="tlowe-coating" className="block text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
              2. Arquitectura del Recubrimiento Low-E
            </label>
            <select id="tlowe-coating" aria-label="Arquitectura del Recubrimiento Low-E" value={coating} onChange={e => setCoating(e.target.value as CoatingType)} className="mt-1.5 w-full rounded-lg border border-[#3A4250] bg-[#12161F] px-3.5 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none">
              {Object.values(COATINGS).map(c => <option key={c.id} value={c.id}>
                  {c.label}
                </option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="tlowe-thick" className="block text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
                3. Espesor de la Hoja Recubierta (mm)
              </label>
              <select id="tlowe-thick" aria-label="Espesor de la Hoja Recubierta en milímetros" value={thicknessMm} onChange={e => setThicknessMm(Number(e.target.value))} className="mt-1.5 w-full rounded-lg border border-[#3A4250] bg-[#12161F] px-3.5 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none">
                {[5, 6, 8, 10, 12].map(mm => <option key={mm} value={mm}>
                    {mm} mm
                  </option>)}
              </select>
            </div>

            <div>
              <label htmlFor="tlowe-area" className="block text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
                4. Área del Proyecto (m2)
              </label>
              <input id="tlowe-area" aria-label="Área del Proyecto en metros cuadrados" type="number" min={20} max={50000} step={20} value={areaM2} onChange={e => setAreaM2(Math.max(20, Number(e.target.value) || 20))} className="mt-1.5 w-full rounded-lg border border-[#3A4250] bg-[#12161F] px-3.5 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none" />
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
              5. Sombreado y Exposición a Tensión Térmica
            </span>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[{
              id: "vision-clear",
              label: "Unshaded Vision"
            }, {
              id: "partial-shade",
              label: "Partial Mullion/Overhang Shade"
            }, {
              id: "spandrel-dark",
              label: "Spandrel / Dark Backing"
            }].map(opt => <button key={opt.id} type="button" onClick={() => setExposure(opt.id as ExposureRisk)} aria-pressed={exposure === opt.id} className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${exposure === opt.id ? "border-[#DAA745] bg-[#DAA745]/20 text-[#DAA745]" : "border-[#3A4250] bg-[#12161F] text-[#8B95A5] hover:border-[#8B95A5]"}`}>
                  {opt.label}
                </button>)}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#3A4250]/60 bg-[#12161F] p-5 lg:col-span-5">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between border-b border-[#3A4250]/50 pb-3">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#8B95A5]">Referencia FOB Wuhan 2026</div>
                <div className="mt-0.5 text-2xl font-bold text-[#DAA745]">
                  ${fobLow} - ${fobHigh} <span className="text-xs font-normal text-[#8B95A5]">/ m2</span>
                </div>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${isHighThermalRisk ? "bg-amber-500/20 text-amber-300" : "bg-emerald-500/20 text-emerald-300"}`}>
                {isHighThermalRisk ? "High Thermal Stress" : "Standard Stress"}
              </span>
            </div>

            <div className="space-y-2 text-xs leading-relaxed text-[#CBD5E1]">
              <div>
                <strong className="text-[#F2F0ED]">Especificación del Horno:</strong> {cSpec.furnaceReq}
              </div>
              <div>
                <strong className="text-[#F2F0ED]">Eliminación de Bordes:</strong> {cSpec.edgeDeletion}
              </div>
              <div>
                <strong className="text-[#F2F0ED]">HST (ensayo Heat Soak) (EN 14179-1):</strong>{" "}
                {hstRecommended ? "Strongly Recommended (adds ~$8/m2, +2-3 days) for high-rise & high-sun safety" : "Optional for low-rise vision glazing; mandatory if overhead"}
              </div>
              <div>
                <strong className="text-[#F2F0ED]">Control de Color y Lotes:</strong> {cSpec.deltaENote}
              </div>
              <div>
                <strong className="text-[#F2F0ED]">Envolvente y Puerto de Wuhan:</strong> Hasta 3.3m x 15m | {clInfo.portExample}
              </div>
            </div>

            <div className="rounded-lg bg-[#1B212C] p-3 text-xs text-[#8B95A5]">
              <strong className="text-[#DAA745]">Verificación de MOQ (Pedido Mínimo):</strong> {moqWarning}
            </div>
          </div>

          <button type="button" onClick={handleQuote} className="mt-5 w-full rounded-lg bg-[#DAA745] px-4 py-3 text-sm font-bold text-[#12161F] transition hover:bg-[#E5B85B]">
            Solicitar cotización de fábrica con estas especificaciones
          </button>
        </div>
      </div>
    </div>;
}