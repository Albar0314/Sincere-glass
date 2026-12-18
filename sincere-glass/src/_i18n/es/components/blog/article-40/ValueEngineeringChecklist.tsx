"use client";

import React, { useState } from "react";
interface LeverItem {
  id: string;
  label: string;
  impactPct: number; // negative = savings, positive = hidden surcharge
  detail: string;
}
const LEVERS: LeverItem[] = [{
  id: "sheet_yield",
  label: "Alinear los anchos de módulo de fachada con el stock de vidrio flotado en bruto de 2,140mm / 2,440mm (evitar el desperdicio de recorte de 2,600mm)",
  impactPct: -8,
  detail: "Cortar paneles de 2,600mm de ancho a partir de hojas jumbo de 3,300mm deja recortes inutilizables de 700mm que se facturan dentro de su precio por m2."
}, {
  id: "pvb_vs_sgp",
  label: "Reservar el SGP (SentryGlas Plus) ionoplast para barandillas/marquesinas con bordes expuestos; mantener el muro cortina enmarcado en PVB (polivinil butiral) de 1.52mm",
  impactPct: -14,
  detail: "Cambiar las hojas de visión enmarcadas de SGP (SentryGlas Plus) a PVB (polivinil butiral) arquitectónico de 1.52mm reduce el costo de la lámina intermedia a más de la mitad sin comprometer la seguridad del conjunto enmarcado."
}, {
  id: "fcl_consolidation",
  label: "Consolidar espesores mixtos en un solo FCL (Contenedor Completo) de 20 pies en lugar de dos embarques LCL (Carga Consolidada) separados",
  impactPct: -7,
  detail: "Sincere Glass combina cajones de 10.76mm, 13.52mm y DVH (Vidrio Insulado) dentro de un solo contenedor GP de 20 pies, eliminando los cargos dobles de CFS de destino por LCL (Carga Consolidada)."
}, {
  id: "form_e",
  label: "Solicitar el Certificado de Origen FORM E ASEAN-China (Singapur, Malasia, Filipinas, Tailandia, Vietnam)",
  impactPct: -6,
  detail: "Reduce los aranceles de importación estándar NMF del 5-10% para vidrio laminado hasta el 0% en los puertos ASEAN participantes."
}, {
  id: "cnc_cutouts",
  label: "Procesamiento CNC intensivo: orificios para araña, recortes de muesca y bordes pulidos planos en cada hoja",
  impactPct: 12,
  detail: "Cada orificio avellanado o muesca para herraje tipo patch añade tiempo de preparación de máquina y eleva ligeramente la tolerancia de rotura por templado."
}, {
  id: "jumbo_over_4m",
  label: "Paneles jumbo sobredimensionados que superan los 3.66m de longitud (requieren contenedor de techo abierto y bastidores especiales tipo A)",
  impactPct: 18,
  detail: "Nuestro autoclave en Wuhan maneja hasta 3.3m x 15m, pero los paneles de más de 3.66m requieren contenedores Open-Top de 40 pies y bastidores de acero reforzado."
}];
export default function ValueEngineeringChecklist() {
  const [selected, setSelected] = useState<string[]>(["sheet_yield", "fcl_consolidation"]);
  const toggle = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };
  const netImpact = LEVERS.filter(l => selected.includes(l.id)).reduce((sum, l) => sum + l.impactPct, 0);
  return <div className="my-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-slate-900">
            Simulador de Ingeniería de Valor Comercial y Cargos Ocultos
          </h4>
          <p className="text-xs text-slate-600">
            Active las opciones de especificación y logística que apliquen a su licitación para previsualizar el impacto neto en el costo frente a una cotización de referencia.
          </p>
        </div>
        <div className="rounded-xl bg-slate-900 px-4 py-2 text-center text-white">
          <div className="text-[10px] uppercase tracking-wider text-slate-400">Variación Neta de Cotización</div>
          <div className={`text-lg font-bold ${netImpact <= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {netImpact > 0 ? `+${netImpact}%` : `${netImpact}%`}
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {LEVERS.map(item => {
        const isOn = selected.includes(item.id);
        const isSaving = item.impactPct < 0;
        return <div key={item.id} onClick={() => toggle(item.id)} role="checkbox" aria-checked={isOn} tabIndex={0} onKeyDown={e => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle(item.id);
          }
        }} className={`cursor-pointer rounded-xl border p-3.5 transition ${isOn ? isSaving ? "border-emerald-400 bg-emerald-50/60" : "border-rose-300 bg-rose-50/60" : "border-slate-200 bg-slate-50/50 hover:bg-slate-50"}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[11px] font-bold ${isOn ? isSaving ? "border-emerald-600 bg-emerald-600 text-white" : "border-rose-600 bg-rose-600 text-white" : "border-slate-400 bg-white"}`}>
                    {isOn ? "x" : ""}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{item.label}</div>
                    {isOn && <div className="mt-1 text-xs text-slate-700">{item.detail}</div>}
                  </div>
                </div>
                <span className={`shrink-0 rounded px-2 py-0.5 text-xs font-bold ${isSaving ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>
                  {isSaving ? `${item.impactPct}%` : `+${item.impactPct}%`}
                </span>
              </div>
            </div>;
      })}
      </div>
    </div>;
}