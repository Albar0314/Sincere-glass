// src/components/tools/MaxPanelSizeTool.tsx
// Standalone version of MaxPanelSizeCalculator for /tools/ pages.
// Adds hash state and QuoteModal pre-fill compared to the blog-embedded version.

"use client";

import { useHashState } from "@/lib/useHashState";
import { useQuote } from "@/lib/QuoteContext";
type Support = "fourEdge" | "twoEdge" | "point";
type Wind = "low" | "medium" | "high";
type State = {
  support: Support;
  wind: Wind;
};
const DEFAULT_STATE: State = {
  support: "fourEdge",
  wind: "low"
};
const LIMITS: Record<Support, Record<Wind, {
  w: number;
  h: number;
  note: string;
}>> = {
  fourEdge: {
    low: {
      w: 3000,
      h: 15000,
      note: "Nuestra envolvente jumbo de 3.000 x 15.000 mm (tanto el horno de templado como el autoclave de laminado admiten este tamaño)."
    },
    medium: {
      w: 2800,
      h: 6000,
      note: "Envolvente habitual de muro cortina en altura media con monolítico de 12 mm."
    },
    high: {
      w: 2200,
      h: 4500,
      note: "Límite de hoja única en zona costera o de vientos fuertes. Considere vidrio laminado 12+12 o aumente a 15 mm para paneles de mayor tamaño."
    }
  },
  twoEdge: {
    low: {
      w: 1800,
      h: 4500,
      note: "El apoyo en 2 bordes horizontal (sujeción superior e inferior) es el habitual en sistemas de escaparate con montantes y aletas."
    },
    medium: {
      w: 1600,
      h: 3500,
      note: "La deformación pasa a ser el criterio determinante. Verifique el límite luz/180 según EN 13830 para vidrio de muro cortina."
    },
    high: {
      w: 1400,
      h: 3000,
      note: "Envolvente reducida. La mayoría de los proyectos en zonas de alto viento aumentan a 15 mm o pasan a vidrio laminado en vanos de 2 bordes."
    }
  },
  point: {
    low: {
      w: 2400,
      h: 3600,
      note: "Fijación araña de 4 puntos. Se requieren taladros avellanados; distancia de borde a taladro >= 2× espesor (mínimo 24 mm para 12 mm)."
    },
    medium: {
      w: 2000,
      h: 3000,
      note: "Distancia de borde a orificio >= 2× espesor según GB 15763.2 sección 5.5. La separación entre orificios también debe ser >= 2× espesor."
    },
    high: {
      w: 1800,
      h: 2400,
      note: "La rotación en las fijaciones puntuales es el criterio determinante. Considere un laminado 12+12 con SGP (SentryGlas Plus) para mayor robustez estructural."
    }
  }
};
const SUPPORT_LABELS: [Support, string][] = [["fourEdge", "4-edge supported (framed)"], ["twoEdge", "2-edge supported (clamped top and bottom)"], ["point", "Point-fixed (spider or countersunk)"]];
const WIND_LABELS: [Wind, string][] = [["low", "Low (interior or sheltered, below 1.0 kPa)"], ["medium", "Medium (standard mid-rise, 1.0 to 2.5 kPa)"], ["high", "High (coastal or high-rise, above 2.5 kPa)"]];
const SUPPORT_VALUES = new Set<Support>(["fourEdge", "twoEdge", "point"]);
const WIND_VALUES = new Set<Wind>(["low", "medium", "high"]);
function parseState(raw: Record<string, string>, fallback: State): State {
  const support = SUPPORT_VALUES.has(raw.support as Support) ? raw.support as Support : fallback.support;
  const wind = WIND_VALUES.has(raw.wind as Wind) ? raw.wind as Wind : fallback.wind;
  return {
    support,
    wind
  };
}
export default function MaxPanelSizeTool() {
  const [state, setState] = useHashState<State>(DEFAULT_STATE, parseState);
  const {
    openQuote
  } = useQuote();
  const result = LIMITS[state.support][state.wind];
  const area = result.w * result.h / 1_000_000;
  const withinJumbo = result.w <= 3000 && result.h <= 15000;
  function handleQuote() {
    const supportLabel = SUPPORT_LABELS.find(s => s[0] === state.support)?.[1] ?? state.support;
    const windLabel = WIND_LABELS.find(w => w[0] === state.wind)?.[1] ?? state.wind;
    const msg = "Quote request for 12mm tempered glass, generated from the Max Panel Size Calculator.\n\n" + "Support condition: " + supportLabel + "\n" + "Wind-load class: " + windLabel + "\n" + "Target max width: " + result.w.toLocaleString() + " mm\n" + "Target max height: " + result.h.toLocaleString() + " mm\n" + "Panel area: " + area.toFixed(1) + " m2\n" + (withinJumbo ? "Within our standard 3,000 x 15,000 mm production envelope." : "Exceeds standard envelope - requesting custom feasibility review.") + "\n\nPlease advise on price and lead time.";
    openQuote("Tempered Glass", msg);
  }
  return <div className="rounded-xl border border-[#3A4250]/40 bg-[#3A4250]/15 p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#F2F0ED] m-0 mb-1">
          Calculadora de tamaño máximo de panel (vidrio templado de 12 mm)
        </h2>
        <p className="text-sm text-[#8B95A5] m-0">
          Seleccione una condición de apoyo y una clase de carga de viento para ver el límite dimensional indicativo de una hoja de vidrio templado de 12 mm.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-xs font-semibold text-[#DAA745] mb-2 uppercase tracking-wider">
            Condición de apoyo
          </label>
          <div className="space-y-2">
            {SUPPORT_LABELS.map(([val, label]) => <button key={val} type="button" onClick={() => setState({
            support: val
          })} className={"w-full text-left px-3 py-2 rounded-lg text-sm transition-colors " + (state.support === val ? "bg-[#DAA745] text-[#1C1F26] font-semibold" : "bg-[#1C1F26] text-[#8B95A5] border border-[#3A4250]/50 hover:border-[#DAA745]/50")}>
                {label}
              </button>)}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#DAA745] mb-2 uppercase tracking-wider">
            Clase de carga de viento
          </label>
          <div className="space-y-2">
            {WIND_LABELS.map(([val, label]) => <button key={val} type="button" onClick={() => setState({
            wind: val
          })} className={"w-full text-left px-3 py-2 rounded-lg text-sm transition-colors " + (state.wind === val ? "bg-[#DAA745] text-[#1C1F26] font-semibold" : "bg-[#1C1F26] text-[#8B95A5] border border-[#3A4250]/50 hover:border-[#DAA745]/50")}>
                {label}
              </button>)}
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-[#1C1F26] border border-[#DAA745]/40 p-5">
        <div className="flex flex-wrap items-baseline gap-5 mb-3">
          <div>
            <div className="text-[10px] text-[#8B95A5] uppercase tracking-wider mb-0.5">
              Anchura máxima
            </div>
            <div className="text-2xl font-bold text-[#DAA745] tabular-nums">
              {result.w.toLocaleString()} <span className="text-sm text-[#8B95A5] font-normal">mm</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] text-[#8B95A5] uppercase tracking-wider mb-0.5">
              Altura máxima
            </div>
            <div className="text-2xl font-bold text-[#DAA745] tabular-nums">
              {result.h.toLocaleString()} <span className="text-sm text-[#8B95A5] font-normal">mm</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] text-[#8B95A5] uppercase tracking-wider mb-0.5">
              Area
            </div>
            <div className="text-2xl font-bold text-[#F2F0ED] tabular-nums">
              {area.toFixed(1)} <span className="text-sm text-[#8B95A5] font-normal">m2</span>
            </div>
          </div>
        </div>

        <p className="text-sm text-[#8B95A5] m-0 mb-4 leading-relaxed">{result.note}</p>

        <div className="flex flex-wrap items-center gap-3">
          <div className={"inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium " + (withinJumbo ? "bg-[#DAA745]/20 text-[#DAA745]" : "bg-red-500/15 text-red-300")}>
            {withinJumbo ? "Within our 3,000 x 15,000 mm production envelope" : "Exceeds standard envelope - custom review required"}
          </div>

          <button type="button" onClick={handleQuote} className="ml-auto inline-flex items-center gap-2 px-4 py-2 bg-[#DAA745] text-[#1C1F26] text-sm font-bold rounded-lg hover:bg-[#c4963e] transition-colors">
            Obtener cotización para esta especificación
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>

      <p className="text-[11px] text-[#8B95A5]/70 mt-4 m-0 leading-relaxed">
        Solo orientativo, basado en la sección 5 de GB 15763.2-2005 y los principios de ASTM E1300. Un ingeniero estructural habilitado debe verificar los límites específicos de viento, apoyo y deflexión para su proyecto antes de la adquisición.
      </p>
    </div>;
}