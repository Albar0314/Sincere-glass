"use client";

import { useState } from "react";
type Construction = "single" | "laminated" | "igu";
interface MetricRow {
  label: string;
  unit: string;
  clear: number;
  lowIron: number;
  betterIs: "higher" | "lower";
  notes: string;
}
const DATA: Record<Construction, {
  title: string;
  description: string;
  rows: MetricRow[];
}> = {
  single: {
    title: "Hoja simple de 6 mm",
    description: "Comparación de referencia, sin lámina intermedia ni segunda hoja.",
    rows: [{
      label: "Transmitancia de luz visible",
      unit: "VLT %",
      clear: 89,
      lowIron: 91,
      betterIs: "higher",
      notes: "Low iron gives roughly 2 percentage points more light at 6 mm."
    }, {
      label: "Índice de reproducción cromática",
      unit: "CRI 0-100",
      clear: 97,
      lowIron: 99,
      betterIs: "higher",
      notes: "Low iron hits near-perfect color fidelity; critical for displays and art."
    }, {
      label: "Coeficiente de ganancia de calor solar",
      unit: "SHGC 0-1",
      clear: 0.82,
      lowIron: 0.87,
      betterIs: "lower",
      notes: "Low iron lets slightly more solar heat through; a trade-off for warm climates without Low-E."
    }]
  },
  laminated: {
    title: "6-1.52-6 laminado con PVB (polivinil butiral)",
    description: "Dos hojas unidas por una lámina intermedia de PVB de 1,52 mm. El espesor se duplica, por lo que el tinte verdoso del vidrio transparente estándar resulta más visible.",
    rows: [{
      label: "Transmitancia de luz visible",
      unit: "VLT %",
      clear: 85,
      lowIron: 90,
      betterIs: "higher",
      notes: "Low iron closes most of the lami penalty; clear loses more because the light path is longer."
    }, {
      label: "Índice de reproducción cromática",
      unit: "CRI 0-100",
      clear: 95,
      lowIron: 98,
      betterIs: "higher",
      notes: "PVB itself is near-neutral; the shift is driven by iron content."
    }, {
      label: "Coeficiente de ganancia de calor solar",
      unit: "SHGC 0-1",
      clear: 0.76,
      lowIron: 0.82,
      betterIs: "lower",
      notes: "Low iron advantage grows in lami because clear absorbs more solar heat as thickness increases."
    }]
  },
  igu: {
    title: "UVA (Unidad de Vidrio Aislante) 6 / 12A / 6 con vidrio de baja emisividad (Low-E) de capa blanda en la superficie 2",
    description: "Vidrio aislante con relleno de argón y vidrio de baja emisividad (Low-E) de capa blanda. El recubrimiento Low-E domina el comportamiento óptico, aunque el vidrio extraclaro sigue mejorando la VLT (Transmitancia de Luz Visible) y el IRC (Índice de Reproducción Cromática).",
    rows: [{
      label: "Transmitancia de luz visible",
      unit: "VLT %",
      clear: 70,
      lowIron: 74,
      betterIs: "higher",
      notes: "Low-E drops both numbers; low iron recovers roughly 4 points."
    }, {
      label: "Índice de reproducción cromática",
      unit: "CRI 0-100",
      clear: 93,
      lowIron: 97,
      betterIs: "higher",
      notes: "Noticeable in storefronts where interior lighting is color-critical."
    }, {
      label: "Coeficiente de ganancia de calor solar",
      unit: "SHGC 0-1",
      clear: 0.35,
      lowIron: 0.38,
      betterIs: "lower",
      notes: "Low-E is doing the heavy lifting on SHGC; iron content barely moves the needle in an IGU."
    }]
  }
};
export default function LightTransmittanceComparator() {
  const [construction, setConstruction] = useState<Construction>("single");
  const current = DATA[construction];
  return <div className="my-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">
          Comparador de transmisión luminosa
        </h3>
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
          Interactive
        </span>
      </div>

      <p className="mb-5 text-sm text-slate-600">
        Alterne entre una hoja simple, un conjunto laminado con PVB (polivinil butiral) y una UVA (Unidad de Vidrio Aislante) con vidrio de baja emisividad (Low-E). La ventaja del vidrio extraclaro se reduce cuando un recubrimiento Low-E forma parte del conjunto, ya que el recubrimiento domina el comportamiento óptico. La ventaja aumenta en el vidrio laminado, porque el mayor recorrido de la luz magnifica la absorción del hierro.
      </p>

      <div className="mb-6 flex flex-wrap gap-2">
        {(Object.keys(DATA) as Construction[]).map(c => {
        const active = construction === c;
        return <button key={c} onClick={() => setConstruction(c)} className={"rounded-lg border px-4 py-2 text-sm font-medium transition " + (active ? "border-amber-500 bg-amber-50 text-amber-800" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300")}>
              {DATA[c].title}
            </button>;
      })}
      </div>

      <p className="mb-4 text-sm italic text-slate-500">{current.description}</p>

      <div className="space-y-5">
        {current.rows.map(row => {
        const max = Math.max(row.clear, row.lowIron, row.betterIs === "higher" ? 100 : 1);
        const clearPct = row.clear / max * 100;
        const lowIronPct = row.lowIron / max * 100;
        const delta = row.lowIron - row.clear;
        const better = row.betterIs === "higher" ? delta > 0 : delta < 0;
        return <div key={row.label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <div className="text-sm font-semibold text-slate-800">{row.label}</div>
                  <div className="text-xs text-slate-500">{row.unit}</div>
                </div>
                <div className={"text-sm font-semibold " + (better ? "text-emerald-600" : "text-rose-600")}>
                  {delta > 0 ? "+" : ""}
                  {delta.toFixed(2)}
                </div>
              </div>
              <div className="space-y-2">
                <div>
                  <div className="mb-1 flex justify-between text-xs text-slate-600">
                    <span>Clear</span>
                    <span>{row.clear}</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-200">
                    <div className="h-3 rounded-full bg-slate-500" style={{
                  width: clearPct + "%"
                }} />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-xs text-slate-600">
                    <span>Vidrio Extraclaro</span>
                    <span>{row.lowIron}</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-200">
                    <div className="h-3 rounded-full bg-amber-500" style={{
                  width: lowIronPct + "%"
                }} />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-600">{row.notes}</p>
            </div>;
      })}
      </div>

      <p className="mt-5 text-xs text-slate-400">
        Valores de referencia obtenidos de las hojas de datos de control de calidad de fábrica. Los valores reales varían según el proveedor del recubrimiento, el lote y la norma de medición aplicada (EN 410 frente a NFRC 300). Datos verificados: 2026-11.
      </p>
    </div>;
}