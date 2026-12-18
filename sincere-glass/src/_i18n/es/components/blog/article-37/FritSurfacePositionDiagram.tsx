"use client";

import React, { useState } from "react";
type SurfaceId = "s1" | "s2" | "s3" | "s4";
interface SurfaceRule {
  id: SurfaceId;
  label: string;
  status: "Avoid" | "Preferred" | "Conditional";
  statusColor: string;
  summary: string;
  engineeringDetail: string;
}
const SURFACES: SurfaceRule[] = [{
  id: "s1",
  label: "Superficie n.º 1 (cara exterior expuesta a la intemperie)",
  status: "Avoid",
  statusColor: "#ef4444",
  summary: "Rara vez se utiliza, salvo en aplicaciones especializadas antideslizantes resistentes a ácidos o en fritas protectoras para aves en la primera superficie.",
  engineeringDetail: "Standard ceramic frit on Surface #1 traps urban dirt in its micro-textured matte surface and faces direct acid rain, alkaline facade cleaners, and window-washing scraper wear."
}, {
  id: "s2",
  label: "Superficie n.º 2 (dentro de la cámara del DVH, hoja exterior)",
  status: "Preferred",
  statusColor: "#22c55e",
  summary: "Estándar de la industria para control solar en fachadas, diseños protectores para aves y acristalamiento spandrel.",
  engineeringDetail: "Intercepts solar radiation before it crosses the air/argon cavity, remains completely sealed from weathering, and keeps bird-safe dots highly visible behind minimal exterior reflection."
}, {
  id: "s3",
  label: "Superficie n.º 3 (dentro de la cámara del DVH, hoja interior)",
  status: "Conditional",
  statusColor: "#eab308",
  summary: "Se utiliza cuando la superficie n.º 2 lleva una capa blanda de vidrio de baja emisividad (Low-E) que no admite sobreimpresión.",
  engineeringDetail: "Placing frit on Surface #3 protects the enamel inside the cavity while leaving Surface #2 free for sputtered Low-E coatings. Note: check thermal stress on the inner pane if dark frit is specified."
}, {
  id: "s4",
  label: "Superficie n.º 4 (cara interior del lado de la habitación)",
  status: "Conditional",
  statusColor: "#eab308",
  summary: "Habitual en divisiones interiores, paneles escribibles y muros decorativos monolíticos.",
  engineeringDetail: "Suitable for dry interior zones or opaque back-painted spandrel walls. Not recommended in high-touch public corridors where metal objects can leave grey transfer marks on matte white frit."
}];
export default function FritSurfacePositionDiagram() {
  const [active, setActive] = useState<SurfaceId>("s2");
  const current = SURFACES.find(s => s.id === active) || SURFACES[1];
  return <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1C1F26] p-6 text-[#F2F0ED]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Guía de sección transversal del DVH (Vidrio Insulado)
          </div>
          <h3 className="mt-1 text-xl font-bold text-[#F2F0ED]">
            Posicionamiento de la superficie de frita cerámica (n.º 1 a n.º 4)
          </h3>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Selector de posición de la superficie del vidrio">
          {SURFACES.map(s => <button key={s.id} type="button" role="tab" aria-selected={active === s.id} onClick={() => setActive(s.id)} className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${active === s.id ? "bg-[#DAA745] text-[#1C1F26]" : "bg-[#252A34] text-[#C5CCD6] hover:bg-[#3A4250]"}`}>
              {s.id.toUpperCase()} ({s.status})
            </button>)}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <svg viewBox="0 0 520 210" className="h-auto w-full rounded-xl bg-[#14171D] p-2" role="img" aria-label="Diagrama de sección transversal de una unidad de vidrio insulado (DVH) que muestra las superficies 1, 2, 3 y 4 para la colocación de la frita cerámica">
            {/* Labels Exterior / Interior */}
            <text x="40" y="24" fill="#94a3b8" fontSize="11" fontWeight="700">EXTERIOR (SOL / INTEMPERIE)</text>
            <text x="385" y="24" fill="#94a3b8" fontSize="11" fontWeight="700">INTERIOR (HABITACIÓN)</text>

            {/* Sun arrows */}
            <line x1="25" y1="80" x2="95" y2="80" stroke="#DAA745" strokeWidth="2" />
            <polygon points="95,75 105,80 95,85" fill="#DAA745" />
            <line x1="25" y1="125" x2="95" y2="125" stroke="#DAA745" strokeWidth="2" />
            <polygon points="95,120 105,125 95,130" fill="#DAA745" />

            {/* Outer Glass Lite */}
            <rect x="120" y="42" width="60" height="130" rx="3" fill="#38bdf8" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="150" y="110" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Hoja Exterior</text>

            {/* Argon Cavity */}
            <rect x="180" y="42" width="130" height="130" fill="#1e293b" fillOpacity="0.6" stroke="#475569" strokeDasharray="4 4" />
            <text x="245" y="102" textAnchor="middle" fill="#94a3b8" fontSize="11">Aire sellado / Argón</text>
            <text x="245" y="118" textAnchor="middle" fill="#94a3b8" fontSize="10">Cámara (12-16mm)</text>

            {/* Inner Glass Lite */}
            <rect x="310" y="42" width="60" height="130" rx="3" fill="#38bdf8" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="340" y="110" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Hoja Interior</text>

            {/* Highlighted Frit Surface Line */}
            {active === "s1" && <line x1="120" y1="45" x2="120" y2="169" stroke="#ef4444" strokeWidth="6" strokeDasharray="8 5" />}
            {active === "s2" && <line x1="180" y1="45" x2="180" y2="169" stroke="#22c55e" strokeWidth="6" strokeDasharray="8 5" />}
            {active === "s3" && <line x1="310" y1="45" x2="310" y2="169" stroke="#eab308" strokeWidth="6" strokeDasharray="8 5" />}
            {active === "s4" && <line x1="370" y1="45" x2="370" y2="169" stroke="#eab308" strokeWidth="6" strokeDasharray="8 5" />}

            {/* Surface Callout Badges */}
            <g transform="translate(110, 182)">
              <text x="10" y="12" textAnchor="middle" fill={active === "s1" ? "#ef4444" : "#94a3b8"} fontSize="12" fontWeight="700">#1</text>
              <text x="70" y="12" textAnchor="middle" fill={active === "s2" ? "#22c55e" : "#94a3b8"} fontSize="12" fontWeight="700">#2</text>
              <text x="200" y="12" textAnchor="middle" fill={active === "s3" ? "#eab308" : "#94a3b8"} fontSize="12" fontWeight="700">#3</text>
              <text x="260" y="12" textAnchor="middle" fill={active === "s4" ? "#eab308" : "#94a3b8"} fontSize="12" fontWeight="700">#4</text>
            </g>
          </svg>
        </div>

        <div className="space-y-3 rounded-xl border border-[#3A4250]/50 bg-[#14171D] p-5 md:col-span-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{
            backgroundColor: current.statusColor
          }} />
            <span className="text-xs font-bold uppercase tracking-wider text-[#DAA745]">
              {current.status}
            </span>
          </div>
          <h4 className="text-base font-bold text-[#F2F0ED]">{current.label}</h4>
          <p className="text-sm font-medium text-[#E2E8F0]">{current.summary}</p>
          <p className="text-xs leading-relaxed text-[#8B95A5]">{current.engineeringDetail}</p>
        </div>
      </div>
    </div>;
}