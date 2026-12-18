"use client";

import React, { useState } from "react";
type ScenarioId = "gulf_facade" | "asean_hotel" | "saudi_canopy" | "latam_acoustic";
interface CostSegment {
  label: string;
  usd: number;
  color: string;
}
interface ScenarioDef {
  id: ScenarioId;
  title: string;
  route: string;
  spec: string;
  totalUsd: number;
  note: string;
  segments: CostSegment[];
}
const SCENARIOS: ScenarioDef[] = [{
  id: "gulf_facade",
  title: "Fachada de Torre en Medio Oriente",
  route: "Wuhan -> Jebel Ali (UAE)",
  spec: "Vidrio templado de 13.52mm con control solar PVB (polivinil butiral) (6+1.52+6)",
  totalUsd: 43.2,
  note: "El flete marítimo y el arancel GCC del 5% suman solo ~14% adicional sobre el FOB Wuhan al enviar un FCL (Contenedor Completo) de 20 pies (~670 m2).",
  segments: [{
    label: "Vidrio Flotado + Templado",
    usd: 21.5,
    color: "#0f172a"
  }, {
    label: "PVB (polivinil butiral) Solar de 1.52mm",
    usd: 11.2,
    color: "#f59e0b"
  }, {
    label: "Embalaje de Exportación y Transporte Interno",
    usd: 4.3,
    color: "#64748b"
  }, {
    label: "Flete Marítimo y Seguro",
    usd: 4.1,
    color: "#0284c7"
  }, {
    label: "Arancel GCC (~5%)",
    usd: 2.1,
    color: "#10b981"
  }]
}, {
  id: "asean_hotel",
  title: "Balcones de Hotel en ASEAN",
  route: "Wuhan -> Singapore (FORM E)",
  spec: "Vidrio templado de 10.76mm transparente con PVB (polivinil butiral) (5+0.76+5)",
  totalUsd: 30.8,
  note: "Con el Certificado de Origen ACFTA FORMULARIO E, el arancel de importación preferencial baja al 0% y el flete de corta distancia se mantiene por debajo de $1.50/m2.",
  segments: [{
    label: "Vidrio Flotado + Templado",
    usd: 17.6,
    color: "#0f172a"
  }, {
    label: "PVB (polivinil butiral) Transparente de 0.76mm",
    usd: 8.1,
    color: "#f59e0b"
  }, {
    label: "Embalaje de Exportación y Transporte Interno",
    usd: 3.7,
    color: "#64748b"
  }, {
    label: "Flete Marítimo y Seguro",
    usd: 1.4,
    color: "#0284c7"
  }, {
    label: "Arancel FORMULARIO E ASEAN (0%)",
    usd: 0.0,
    color: "#10b981"
  }]
}, {
  id: "saudi_canopy",
  title: "Marquesina Estructural de SGP (SentryGlas Plus)",
  route: "Wuhan -> Dammam (Saudi)",
  spec: "Vidrio Templado SGP (SentryGlas Plus) Ionoplast de 17.52mm (8+1.52+8)",
  totalUsd: 96.5,
  note: "La resina SGP (SentryGlas Plus) domina la lista de materiales (~51% del costo total puesto en destino), lo que hace que el flete sea una fracción mínima del gasto unitario.",
  segments: [{
    label: "Vidrio Flotado + Templado",
    usd: 31.8,
    color: "#0f172a"
  }, {
    label: "SGP (SentryGlas Plus) de 1.52mm, ionoplasto",
    usd: 49.4,
    color: "#f59e0b"
  }, {
    label: "Embalaje de Exportación y Transporte Interno",
    usd: 5.0,
    color: "#64748b"
  }, {
    label: "Flete Marítimo y Seguro",
    usd: 5.7,
    color: "#0284c7"
  }, {
    label: "Arancel GCC (~5%)",
    usd: 4.6,
    color: "#10b981"
  }]
}, {
  id: "latam_acoustic",
  title: "Escaparate Comercial para LATAM",
  route: "Wuhan -> Manzanillo (Mexico)",
  spec: "PVB (polivinil butiral) Acústico Templado de 10.76mm (5+0.76a+5)",
  totalUsd: 46.8,
  note: "El flete transpacífico (~$4.0/m2) y los aranceles de importación NMF indicativos (~15%) hacen que la utilización del contenedor sea fundamental para los compradores de LATAM.",
  segments: [{
    label: "Vidrio Flotado + Templado",
    usd: 17.6,
    color: "#0f172a"
  }, {
    label: "PVB (polivinil butiral) Acústico de 0.76mm",
    usd: 15.2,
    color: "#f59e0b"
  }, {
    label: "Embalaje de Exportación y Transporte Interno",
    usd: 3.8,
    color: "#64748b"
  }, {
    label: "Flete Marítimo y Seguro",
    usd: 4.1,
    color: "#0284c7"
  }, {
    label: "Arancel de Importación (~15%)",
    usd: 6.1,
    color: "#10b981"
  }]
}];
export default function CostWaterfallSVG() {
  const [activeId, setActiveId] = useState<ScenarioId>("gulf_facade");
  const active = SCENARIOS.find(s => s.id === activeId) || SCENARIOS[0];
  const svgW = 660;
  const svgH = 110;
  const barX = 16;
  const barY = 26;
  const barW = svgW - 32;
  const barH = 44;
  let cursorX = barX;
  const blocks = active.segments.map(seg => {
    const pct = seg.usd / active.totalUsd;
    const w = pct * barW;
    const x = cursorX;
    cursorX += w;
    return {
      ...seg,
      x,
      w,
      pct: Math.round(pct * 100)
    };
  });
  return <div className="my-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="mb-4">
        <h4 className="text-base font-bold text-slate-900">
          Composición del Costo Puesto en Destino ($/m2): Estructura de Fábrica vs. Logística de Exportación
        </h4>
        <p className="text-xs text-slate-600">
          Alterne entre cuatro escenarios reales de exportación en FCL (Contenedor Completo) de 20 pies desde Wuhan, China, para ver adónde va cada dólar.
        </p>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {SCENARIOS.map(s => {
        const isAct = s.id === activeId;
        return <button key={s.id} type="button" onClick={() => setActiveId(s.id)} className={`rounded-xl border p-3 text-left transition ${isAct ? "border-slate-900 bg-slate-900 text-white shadow-sm" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"}`}>
              <div className="text-xs font-bold">{s.title}</div>
              <div className={`mt-0.5 text-[11px] ${isAct ? "text-amber-300" : "text-slate-500"}`}>
                {s.route}
              </div>
              <div className={`mt-1 text-sm font-bold ${isAct ? "text-white" : "text-slate-900"}`}>
                ~${s.totalUsd.toFixed(1)}/m2
              </div>
            </button>;
      })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-slate-900">{active.spec}</span>
          <span className="font-mono font-bold text-amber-700">
            Costo Total Est. Puesto en Destino: ${active.totalUsd.toFixed(1)} / m2
          </span>
        </div>

        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-auto w-full" role="img" aria-label={`Stacked landed cost breakdown for ${active.title}: ${active.spec}`}>
          <rect x={barX} y={barY} width={barW} height={barH} rx="8" fill="#e2e8f0" />
          {blocks.map((b, i) => b.w > 0 ? <g key={i}>
                <rect x={b.x} y={barY} width={Math.max(2, b.w)} height={barH} fill={b.color} stroke="#ffffff" strokeWidth="1.5" />
                {b.w > 46 && <text x={b.x + b.w / 2} y={barY + 26} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                    {b.pct}%
                  </text>}
              </g> : null)}
          <text x={barX} y={barY - 8} fontSize="10" fontWeight="600" fill="#475569">
            0% (Material de Fábrica)
          </text>
          <text x={barX + barW} y={barY - 8} textAnchor="end" fontSize="10" fontWeight="600" fill="#475569">
            100% (${active.totalUsd.toFixed(1)}/m2 Entregado)
          </text>
        </svg>

        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {blocks.map((b, i) => <div key={i} className="rounded-lg bg-slate-50 p-2 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{
              backgroundColor: b.color
            }} />
                <span className="truncate font-medium text-slate-700">{b.label}</span>
              </div>
              <div className="mt-1 font-bold text-slate-900">
                ${b.usd.toFixed(1)} <span className="font-normal text-slate-500">({b.pct}%)</span>
              </div>
            </div>)}
        </div>

        <p className="mt-3 rounded-lg bg-amber-50/70 px-3 py-2 text-xs text-slate-700">
          <strong>Conclusión para Compras:</strong> {active.note}
        </p>
      </div>
    </div>;
}