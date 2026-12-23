"use client";

import React, { useState } from "react";
export default function ConvectionFurnaceHeatingSVG() {
  const [mode, setMode] = useState<"convection" | "radiation">("convection");
  return <div className="my-8 rounded-2xl border border-[#3A4250]/50 bg-[#1B212C] p-6 text-[#F2F0ED]">
      <div className="flex flex-col justify-between gap-4 border-b border-[#3A4250]/50 pb-4 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Sección transversal de transferencia de calor del horno
          </span>
          <h3 className="mt-1 text-lg font-bold text-[#F2F0ED]">
            Por qué el vidrio de baja emisividad (Low-E) con capa blanda requiere templado completo por convección forzada
          </h3>
        </div>
        <div className="flex gap-2" role="group" aria-label="Alternar el modo de calentamiento del horno de templado">
          <button type="button" onClick={() => setMode("convection")} aria-pressed={mode === "convection"} className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${mode === "convection" ? "bg-[#DAA745] text-[#12161F]" : "border border-[#3A4250] bg-[#12161F] text-[#8B95A5] hover:text-[#F2F0ED]"}`}>
            Horno de convección forzada (Aprobado)
          </button>
          <button type="button" onClick={() => setMode("radiation")} aria-pressed={mode === "radiation"} className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${mode === "radiation" ? "bg-rose-500 text-white" : "border border-[#3A4250] bg-[#12161F] text-[#8B95A5] hover:text-[#F2F0ED]"}`}>
            Horno de radiación convencional (Fallo)
          </button>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl bg-[#12161F] p-4">
        <svg viewBox="0 0 720 290" className="h-auto w-full" role="img" aria-label={mode === "convection" ? "Cross-section of a forced-convection glass tempering furnace evenly heating a Low-E coated glass sheet from top and bottom" : "Cross-section of a conventional radiation tempering furnace where infrared heat bounces off the top Low-E silver coating causing bowing and coating burn"}>
          {/* Chamber Frame */}
          <rect x="20" y="16" width="680" height="258" rx="10" fill="#161B26" stroke="#3A4250" strokeWidth="1.5" />

          {/* Top Heating Bank */}
          <rect x="60" y="34" width="600" height="26" rx="4" fill={mode === "convection" ? "#1E3A5F" : "#4C1D24"} />
          <text x="360" y="51" textAnchor="middle" fill="#F2F0ED" fontSize="12" fontWeight="700">
            {mode === "convection" ? "TOP FORCED-CONVECTION HOT-AIR NOZZLES (Pressurized 650 C Airflow)" : "TOP INFRARED RADIATION HEATERS (IR Waves Reflected by Low-E Silver)"}
          </text>

          {/* Heat Transfer Arrows Top */}
          {mode === "convection" ? <g stroke="#38BDF8" strokeWidth="2.5" fill="none">
              {[130, 225, 320, 415, 510, 600].map(x => <g key={x}>
                  <line x1={x} y1="66" x2={x} y2="122" />
                  <polyline points={`${x - 6},114 ${x},123 ${x + 6},114`} />
                </g>)}
              <text x="360" y="96" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="600">
                El calor por convección se transfiere directamente a la superficie con recubrimiento (se evita la emisividad de 0.03)
              </text>
            </g> : <g stroke="#FB7185" strokeWidth="2.5" fill="none">
              {[145, 255, 365, 475, 585].map(x => <g key={x}>
                  <line x1={x - 14} y1="68" x2={x} y2="122" strokeDasharray="4 3" />
                  <line x1={x} y1="122" x2={x + 18} y2="72" />
                  <polyline points={`${x + 11},75 ${x + 18},71 ${x + 21},79`} />
                </g>)}
              <text x="360" y="96" textAnchor="middle" fill="#FDA4AF" fontSize="11" fontWeight="700">{"Más del 95% de la radiación IR superior rebota en la capa de plata -> la cara superior permanece fría y los bordes se curvan hacia arriba."}</text>
            </g>}

          {/* Low-E Coated Glass Sheet */}
          {mode === "convection" ? <g>
              {/* Silver Coating Layer (Top) */}
              <rect x="80" y="132" width="560" height="5" fill="#38BDF8" />
              {/* Glass Substrate */}
              <rect x="80" y="137" width="560" height="22" fill="#94A3B8" fillOpacity="0.45" stroke="#CBD5E1" strokeWidth="1" />
              <text x="360" y="152" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">
                VIDRIO DE BAJA EMISIVIDAD (Low-E) TEMPLABLE PLANO (Superior: 635 C | Inferior: 635 C | Delta-T ~0 C)
              </text>
            </g> : <g>
              {/* Warped / Bowed Glass */}
              <path d="M 80 124 Q 360 158 640 124 L 640 144 Q 360 178 80 144 Z" fill="#94A3B8" fillOpacity="0.45" stroke="#FB7185" strokeWidth="1.5" />
              <path d="M 80 124 Q 360 158 640 124" fill="none" stroke="#38BDF8" strokeWidth="3.5" />
              <text x="360" y="154" textAnchor="middle" fill="#FECDD3" fontSize="11" fontWeight="700">{"HOJA ARQUEADA (Superior: 585 C | Inferior: 660 C -> Marcas de rodillos, velo y quemadura del recubrimiento)"}</text>
            </g>}

          {/* Ceramic Rollers */}
          {[110, 172, 234, 296, 358, 420, 482, 544, 606].map(cx => <circle key={cx} cx={cx} cy="176" r="10" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />)}

          {/* Bottom Heating Bank */}
          <g stroke="#F59E0B" strokeWidth="2" fill="none">
            {[140, 250, 360, 470, 580].map(x => <g key={x}>
                <line x1={x} y1="226" x2={x} y2="194" />
                <polyline points={`${x - 5},201 ${x},193 ${x + 5},201`} />
              </g>)}
          </g>
          <rect x="60" y="230" width="600" height="26" rx="4" fill="#451A03" stroke="#D97706" strokeWidth="1" />
          <text x="360" y="247" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">
            RESISTENCIAS INFERIORES + RODILLOS CERÁMICOS (La cara del vidrio sin recubrimiento absorbe rápidamente el IR, e = 0.84)
          </text>
        </svg>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#8B95A5]">
        {mode === "convection" ? <>
            <strong className="text-[#DAA745]">Resultado de la convección forzada:</strong> El aire caliente a alta velocidad supera la barrera reflectante de plata del vidrio de baja emisividad y mantiene las caras superior e inferior del vidrio dentro de ±3°C. La hoja permanece plana sobre los rodillos cerámicos, lo que preserva la planitud óptica (≤0.15 mm de onda de rodillo) y protege el conjunto de capas dieléctricas y de plata contra quemaduras.
          </> : <>
            <strong className="text-rose-400">Modo de fallo del horno de radiación:</strong>{"El vidrio sin recubrimiento de la cara inferior absorbe rápidamente el calor infrarrojo (emisividad 0.84), mientras que el recubrimiento superior de doble o triple plata refleja >95% de la radiación IR superior. La cara inferior, más caliente, se dilata más rápido y curva el panel hacia arriba en forma de bote. Esto concentra el peso en los rodillos centrales y provoca una distorsión severa por onda de rodillo, velo blanco o rotura espontánea durante el enfriamiento rápido."}</>}
      </p>
    </div>;
}