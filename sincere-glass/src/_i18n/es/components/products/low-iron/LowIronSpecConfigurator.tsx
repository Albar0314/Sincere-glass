"use client";

import React, { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";
type AssemblyType = "monolithic-tempered" | "laminated-pvb" | "laminated-sgp" | "igu-outboard-only" | "igu-full-low-iron" | "ceramic-frit-white";
interface AssemblyConfig {
  id: AssemblyType;
  label: string;
  desc: string;
  leadDays: string;
  premiumRange: string;
  weightMultiplier: number;
  standardRef: string;
}
const ASSEMBLIES: AssemblyConfig[] = [{
  id: "monolithic-tempered",
  label: "Vidrio Templado Monolítico Extraclaro",
  desc: "Hoja templada monolítica para mamparas de ducha sin marco, escaparates y particiones.",
  leadDays: "15-20 working days",
  premiumRange: "+50% to +60% vs clear tempered",
  weightMultiplier: 1.0,
  standardRef: "ASTM C1048 / EN 12150 / GB 15763.2"
}, {
  id: "laminated-pvb",
  label: "Laminado PVB (polivinil butiral) Extraclaro (2 Hojas)",
  desc: "Dos hojas extraclaras unidas con PVB (polivinil butiral) cristalino para barandillas de vidrio y acristalamiento cenital.",
  leadDays: "20-25 working days",
  premiumRange: "+50% to +55% vs clear laminated",
  weightMultiplier: 2.05,
  standardRef: "ASTM C1172 / EN 14449 / GB 15763.3"
}, {
  id: "laminated-sgp",
  label: "Laminado Estructural SGP de Vidrio Extraclaro",
  desc: "Lámina intermedia SentryGlas de alta rigidez para barandillas de vidrio sin marco, aletas de vidrio y zonas de huracanes.",
  leadDays: "22-28 working days",
  premiumRange: "+55% to +65% vs clear SGP",
  weightMultiplier: 2.08,
  standardRef: "ASTM C1172 / EN 14449"
}, {
  id: "igu-outboard-only",
  label: "UVA (Unidad de Vidrio Aislante) Híbrida (Solo Hoja Exterior de Vidrio Extraclaro)",
  desc: "Doble acristalamiento de valor optimizado: hoja exterior de vidrio extraclaro + hoja interior de vidrio transparente reduce el sobrecosto ~45%.",
  leadDays: "18-22 working days",
  premiumRange: "+22% to +25% vs clear IGU",
  weightMultiplier: 2.0,
  standardRef: "ASTM E2190 / EN 1279 / GB/T 11944"
}, {
  id: "igu-full-low-iron",
  label: "UVA (Unidad de Vidrio Aislante) Vidrio Extraclaro Completo + Baja Emisividad (Low-E)",
  desc: "Ambas hojas de vidrio extraclaro con recubrimiento de capa blanda de baja emisividad (Low-E) y relleno de argón para máxima neutralidad de fachada.",
  leadDays: "20-25 working days",
  premiumRange: "+40% to +45% vs clear Low-E IGU",
  weightMultiplier: 2.0,
  standardRef: "ASTM E2190 / EN 1279"
}, {
  id: "ceramic-frit-white",
  label: "Vidrio Lacado en Blanco / Vidrio con Frita Cerámica",
  desc: "Elimina el matiz verdoso en blanco puro, RAL 9003/9010 y paneles spandrel en colores pastel.",
  leadDays: "18-24 working days",
  premiumRange: "+35% to +45% vs clear frit",
  weightMultiplier: 1.02,
  standardRef: "ASTM C1048 / EN 12150"
}];
export default function LowIronSpecConfigurator() {
  const [assembly, setAssembly] = useState<AssemblyType>("monolithic-tempered");
  const [thicknessMm, setThicknessMm] = useState<number>(10);
  const [areaM2, setAreaM2] = useState<number>(250);
  const [hstRequired, setHstRequired] = useState<boolean>(false);
  const {
    openQuote
  } = useQuote();
  const cfg = ASSEMBLIES.find(a => a.id === assembly) || ASSEMBLIES[0];
  const unitWeight = +(thicknessMm * 2.5 * cfg.weightMultiplier).toFixed(1);
  const totalTons = +(unitWeight * areaM2 / 1000).toFixed(2);
  const containers20gp = Math.max(1, Math.ceil(totalTons / 19.5));
  const moqStatus = areaM2 < 100 ? "Below 100 m2 stock MOQ (small-batch nesting surcharge may apply)" : "Meets standard Wuhan factory MOQ";
  const handlePrefillQuote = () => {
    const msg = [`Product: Low Iron Glass (${cfg.label})`, `Nominal Lite Thickness: ${thicknessMm}mm`, `Estimated Project Area: ${areaM2} m2 (~${totalTons} metric tons, ~${containers20gp} x 20'GP)`, `Heat-Soak Testing (EN 14179): ${hstRequired ? "Yes" : "No"}`, `Target Standards: ${cfg.standardRef}`].join(" | ");
    openQuote("Low Iron Glass", msg);
  };
  return <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
      <div className="mb-6">
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-800">
          Constructor de Especificaciones de Fábrica Wuhan
        </span>
        <h3 className="mt-2 text-2xl font-bold text-slate-900">
          Configure su Composición de Vidrio Extraclaro y Estime el Peso
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Nuestra planta de Wuhan de 20,000 m² procesa paneles de vidrio jumbo extraclaro de hasta 3.3m x 15m en líneas de templado, laminado y UVA (Unidad de Vidrio Aislante).
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <label htmlFor="li-assembly" className="block text-sm font-semibold text-slate-800">
              1. Ensamblaje de Fabricación
            </label>
            <select id="li-assembly" aria-label="Ensamblaje de Fabricación" value={assembly} onChange={e => setAssembly(e.target.value as AssemblyType)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20">
              {ASSEMBLIES.map(a => <option key={a.id} value={a.id}>
                  {a.label}
                </option>)}
            </select>
            <p className="mt-1.5 text-xs text-slate-600">{cfg.desc}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="li-thickness" className="block text-sm font-semibold text-slate-800">
                2. Espesor Nominal de Hoja (mm)
              </label>
              <select id="li-thickness" aria-label="Espesor Nominal de Hoja en milímetros" value={thicknessMm} onChange={e => setThicknessMm(Number(e.target.value))} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none">
                {[5, 6, 8, 10, 12, 15, 19].map(mm => <option key={mm} value={mm}>
                    {mm} mm
                  </option>)}
              </select>
            </div>

            <div>
              <label htmlFor="li-area" className="block text-sm font-semibold text-slate-800">
                3. Área de Pedido Estimada (m²)
              </label>
              <input id="li-area" aria-label="Área de pedido estimada en metros cuadrados" type="number" min={10} max={50000} step={10} value={areaM2} onChange={e => setAreaM2(Math.max(10, Number(e.target.value) || 10))} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none" />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3.5">
            <input id="li-hst" type="checkbox" checked={hstRequired} onChange={e => setHstRequired(e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
            <label htmlFor="li-hst" className="text-sm text-slate-700">
              Add <strong>Ensayo Heat Soak (EN 14179-1)</strong> para fachadas de gran altura o barandillas de vidrio en voladizo (+2-3 días hábiles)
            </label>
          </div>
        </div>

        {/* Live Output Card */}
        <div className="flex flex-col justify-between rounded-xl bg-slate-900 p-6 text-white lg:col-span-5">
          <div className="space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <div className="text-xs uppercase tracking-wider text-slate-400">Resumen de Configuración</div>
              <div className="mt-1 text-lg font-bold text-white">{cfg.label}</div>
              <div className="text-xs text-sky-400">{cfg.standardRef}</div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-slate-800/80 p-3">
                <div className="text-xs text-slate-400">Peso por Unidad</div>
                <div className="mt-0.5 font-bold">{unitWeight} kg/m2</div>
              </div>
              <div className="rounded-lg bg-slate-800/80 p-3">
                <div className="text-xs text-slate-400">Peso Total del Vidrio</div>
                <div className="mt-0.5 font-bold">{totalTons} MT</div>
              </div>
              <div className="rounded-lg bg-slate-800/80 p-3">
                <div className="text-xs text-slate-400">Contenedores 20'GP Estimados</div>
                <div className="mt-0.5 font-bold">{containers20gp} contenedor(es)</div>
              </div>
              <div className="rounded-lg bg-slate-800/80 p-3">
                <div className="text-xs text-slate-400">Plazo de Entrega de Fábrica</div>
                <div className="mt-0.5 font-bold">
                  {hstRequired ? `${cfg.leadDays} (+HST)` : cfg.leadDays}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-3 text-xs text-slate-300">
              <div><strong>Diferencial de Costo Típico:</strong> {cfg.premiumRange}</div>
              <div className="mt-1"><strong>Verificación de MOQ (Pedido Mínimo):</strong> {moqStatus}</div>
            </div>
          </div>

          <button type="button" onClick={handlePrefillQuote} className="mt-6 w-full rounded-lg bg-sky-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-sky-400">
            Obtener Cotización de Fábrica para Esta Especificación
          </button>
        </div>
      </div>
    </div>;
}