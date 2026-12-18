"use client";

import { useState } from "react";
interface Tactic {
  id: string;
  title: string;
  savingPct: number;
  whereItWorks: string;
  factoryRule: string;
}
const TACTICS: Tactic[] = [{
  id: "radius-harmonize",
  title: "Unificar radios casi idénticos en 1-2 curvas estándar",
  savingPct: 11,
  whereItWorks: "Mall atriums, curved hotel corridors, and multi-floor balustrades",
  factoryRule: "When two CAD radii differ by under 80 mm across a 1.2 m panel width, mullion gaskets absorb the sub-2 mm chord offset while eliminating extra furnace changeovers or steel slump molds."
}, {
  id: "faceted-substitution",
  title: "Facetar las curvas de radio grande (R >= 8,000 mm) con vidrio templado plano",
  savingPct: 16,
  whereItWorks: "High-rise curtain walls and sweeping podium facades viewed from over 5 m",
  factoryRule: "At R = 10,000 mm on a 1,200 mm module, the arc sagitta is only 18 mm. Faceted flat glass cuts unit glass cost by 55%+ and doubles 20' GP container loading density."
}, {
  id: "mixed-container",
  title: "Cargar los cajones curvos junto con vidrio plano en el mismo contenedor de 20' GP",
  savingPct: 7,
  whereItWorks: "Projects needing both curved feature lobbies and flat tower vision panels",
  factoryRule: "Curved crates leave dead cubic space at the container walls. Nesting flat A-frame racks alongside curved crates from our Wuhan plant lifts container utilization from ~10 MT to 17-19 MT."
}, {
  id: "form-e-saber",
  title: "Solicitar el ASEAN FORM E (0% de arancel) y ajustar los ensayos por lote a la especificación del proyecto",
  savingPct: 6,
  whereItWorks: "Southeast Asia (Singapore, Manila, Port Klang) and GCC commercial jobs",
  factoryRule: "Use China 3C + Tier-1 mill MTC as baseline and commission SGS/Intertek/TUV batch reports only where tender documents require them, avoiding permanent SGCC/CE factory surcharges."
}, {
  id: "order-spares",
  title: "Incluir entre un 2% y un 3% de paneles curvos de repuesto en la producción principal",
  savingPct: 5,
  whereItWorks: "Any single-radius or tight-radius order shipping overseas",
  factoryRule: "Re-making one broken curved lite after site installation triggers a fresh setup/mold fee plus air freight or LCL minimum charges - often 4x-6x the original panel price."
}];
export default function CurvedBudgetOptimizer() {
  const [selected, setSelected] = useState<string[]>(["radius-harmonize", "mixed-container"]);
  const toggle = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };
  const rawSaving = TACTICS.filter(t => selected.includes(t.id)).reduce((sum, t) => sum + t.savingPct, 0);
  const netSaving = Math.min(rawSaving, 35);
  return <div className="my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1B222C] p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3A4250]/50 pb-4 mb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1">
            Lista de verificación de ingeniería de valor
          </p>
          <h3 className="text-lg font-bold text-[#F2F0ED] m-0">
            Simule reducciones realistas del presupuesto de acristalamiento curvo
          </h3>
        </div>
        <div className="rounded-xl border border-[#DAA745]/40 bg-[#DAA745]/10 px-4 py-2 text-right">
          <div className="text-[11px] uppercase tracking-wider text-[#8B95A5]">
            Ahorro estimado puesto en destino
          </div>
          <div className="text-2xl font-bold text-[#DAA745]">
            {netSaving}%
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {TACTICS.map(t => {
        const checked = selected.includes(t.id);
        return <label key={t.id} className={`block rounded-xl border p-4 cursor-pointer transition-colors ${checked ? "border-[#DAA745]/70 bg-[#DAA745]/10" : "border-[#3A4250]/50 bg-[#131820]/70 hover:border-[#8B95A5]/60"}`}>
              <div className="flex items-start gap-3">
                <input type="checkbox" checked={checked} onChange={() => toggle(t.id)} className="mt-1 accent-[#DAA745]" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F2F0ED]">
                      {t.title}
                    </span>
                    <span className="text-xs font-bold text-[#DAA745]">
                      -{t.savingPct}% típico
                    </span>
                  </div>
                  <p className="text-xs text-[#8B95A5] mt-1 mb-1">
                    <strong className="text-[#F2F0ED]/90">Mejor adecuación:</strong>{" "}
                    {t.whereItWorks}
                  </p>
                  <p className="text-xs text-[#8B95A5] leading-relaxed m-0">
                    {t.factoryRule}
                  </p>
                </div>
              </div>
            </label>;
      })}
      </div>
    </div>;
}