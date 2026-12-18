"use client";

import { useState } from "react";
interface ScenarioRow {
  id: string;
  title: string;
  regionHint: string;
  hardCoat: {
    verdict: "PASS" | "CAUTION" | "AVOID";
    note: string;
  };
  singleSilver: {
    verdict: "PASS" | "CAUTION" | "AVOID";
    note: string;
  };
  doubleTriple: {
    verdict: "PASS" | "CAUTION" | "AVOID";
    note: string;
  };
  thirdOption: string;
}
const SCENARIOS: ScenarioRow[] = [{
  id: "gcc-curtain-wall",
  title: "Fachada Comercial de Gran Altura y Muro Cortina de Hoteles",
  regionHint: "UAE, Saudi Arabia, Qatar, Oman, Singapore, Manila",
  hardCoat: {
    verdict: "AVOID",
    note: "Un FS de 0.56-0.64 no cumple con los presupuestos de carga de enfriamiento y obliga a sobredimensionar los enfriadores HVAC."
  },
  singleSilver: {
    verdict: "CAUTION",
    note: "Utilizable en fachadas norte sombreadas (FS 0.38-0.45), débil ante el sol directo del oeste."
  },
  doubleTriple: {
    verdict: "PASS",
    note: "Especificación óptima: FS 0.20-0.32 en Superficie #2 con LSG 2.0-2.35 y estética neutra."
  },
  thirdOption: "Add 30-50% ceramic frit on Surface #2 or a body-tinted outer lite when west-facing solar glare exceeds glazing-only targets."
}, {
  id: "coastal-export",
  title: "Pedidos para Zonas Costeras de Alta Humedad y Transporte Marítimo Tropical",
  regionHint: "Southeast Asia, Gulf Coast, Coastal LATAM (80%+ RH)",
  hardCoat: {
    verdict: "PASS",
    note: "Riesgo cero de oxidación de plata en cajones sin sellar; sin embargo, el rendimiento térmico sigue siendo modesto."
  },
  singleSilver: {
    verdict: "PASS",
    note: "Fiable solo cuando la fábrica realiza eliminación de borde CNC de 10-15 mm y ensamblaje de DVH con doble sello antes del envío."
  },
  doubleTriple: {
    verdict: "PASS",
    note: "Nunca importe hojas jumbo de capa blanda sin sellar a puertos húmedos; importe siempre DVH terminados con doble sello y relleno de argón."
  },
  thirdOption: "If local jobsite glazing requires cutting sheets on arrival, specify pyrolytic solar-reflective coated glass or body-tinted tempered glass."
}, {
  id: "monolithic-retrofit",
  title: "Particiones, Puertas y Acristalamiento Secundario de Hoja Única Monolítica",
  regionHint: "Interior commercial fit-outs, transit shelters, non-IGU frames",
  hardCoat: {
    verdict: "PASS",
    note: "El único tipo de Low-E que resiste rayones, detergentes de limpieza y la humedad al aire libre."
  },
  singleSilver: {
    verdict: "AVOID",
    note: "La plata expuesta se oxida, se opaca y se corroe en cuestión de semanas fuera de un DVH sellado."
  },
  doubleTriple: {
    verdict: "AVOID",
    note: "Estrictamente prohibido en aplicaciones monolíticas expuestas; requiere cámara de DVH hermética."
  },
  thirdOption: "For single-pane solar shading without an IGU frame, use body-tinted tempered glass (Ford blue, euro grey, bronze) or pyrolytic reflective glass."
}, {
  id: "curved-wholesale",
  title: "Fachadas Curvadas y Mayoreo Regional Sensible al Precio",
  regionHint: "Commercial mall atriums, distributor container stock",
  hardCoat: {
    verdict: "PASS",
    note: "Se curva y templa sin problemas, sin quemar la delicada capa de plata; larga vida útil en almacén."
  },
  singleSilver: {
    verdict: "CAUTION",
    note: "Requiere grado de capa blanda templable + horno de curvado por convección forzada + sellado inmediato del DVH."
  },
  doubleTriple: {
    verdict: "CAUTION",
    note: "Los DVH curvados de doble plata tienen MOQ (Pedido Mínimo) de 200-500 m2 y controles de distorsión óptica más estrictos."
  },
  thirdOption: "Use flat segmented faceted double-silver IGUs to cut curved Low-E capex by 35-50% while preserving solar performance."
}];
function badgeClass(v: "PASS" | "CAUTION" | "AVOID") {
  if (v === "PASS") return "bg-emerald-500/15 text-emerald-300 border-emerald-500/40";
  if (v === "CAUTION") return "bg-amber-500/15 text-amber-300 border-amber-500/40";
  return "bg-rose-500/15 text-rose-300 border-rose-500/40";
}
export default function LowEProcurementMatrix() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const active = SCENARIOS.find(s => s.id === selectedId) || SCENARIOS[0];
  return <div className="my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1C1F26] p-5 sm:p-6 text-[#F2F0ED]">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] m-0">
        Matriz de Decisión para Especificadores B2B
      </p>
      <h3 className="text-lg font-bold text-[#F2F0ED] mt-1 mb-4">
        Haga Coincidir su Escenario de Compra con el Recubrimiento Adecuado (o la Tercera Opción)
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
        {SCENARIOS.map(s => {
        const isSelected = s.id === active.id;
        return <button key={s.id} type="button" onClick={() => setSelectedId(s.id)} className={"text-left rounded-xl p-3.5 border transition-all cursor-pointer " + (isSelected ? "bg-[#242934] border-[#DAA745] text-[#F2F0ED]" : "bg-[#13161C] border-[#3A4250]/60 text-[#94A3B8] hover:border-[#DAA745]/50")}>
              <div className="text-sm font-bold text-[#F2F0ED]">{s.title}</div>
              <div className="text-xs text-[#8B95A5] mt-1">{s.regionHint}</div>
            </button>;
      })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[{
        label: "Hard-Coat (Pyrolytic)",
        data: active.hardCoat
      }, {
        label: "Single-Silver Soft-Coat",
        data: active.singleSilver
      }, {
        label: "Double / Triple-Silver Soft-Coat",
        data: active.doubleTriple
      }].map(col => <div key={col.label} className="rounded-xl bg-[#13161C] border border-[#3A4250]/50 p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-[#F2F0ED]">{col.label}</span>
              <span className={"px-2 py-0.5 rounded-full text-[11px] font-bold border " + badgeClass(col.data.verdict)}>
                {col.data.verdict}
              </span>
            </div>
            <p className="text-xs text-[#CBD5E1] leading-relaxed m-0">{col.data.note}</p>
          </div>)}
      </div>

      <div className="mt-4 rounded-xl border border-[#DAA745]/35 bg-[#DAA745]/10 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#DAA745] m-0">
          Tercera Opción Alternativa
        </p>
        <p className="text-sm text-[#F2F0ED] mt-1 mb-0 leading-relaxed">{active.thirdOption}</p>
      </div>
    </div>;
}