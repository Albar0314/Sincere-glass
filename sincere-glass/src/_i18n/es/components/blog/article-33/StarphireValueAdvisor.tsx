"use client";

import { useState } from "react";
type ProjectKey = "shower" | "storefront" | "display" | "railing" | "furniture" | "backpainted";
type BudgetKey = "tight" | "balanced" | "premium";
type Verdict = "starphire" | "generic" | "standard";
const PROJECTS: {
  key: ProjectKey;
  label: string;
  note: string;
}[] = [{
  key: "shower",
  label: "Mampara de ducha / bañera sin marco",
  note: "Cantos gruesos a la vista constante"
}, {
  key: "display",
  label: "Vitrina de museo / tienda",
  note: "El vidrio extraclaro es la opción predeterminada de la categoría"
}, {
  key: "storefront",
  label: "Escaparate / muro cortina",
  note: "Gran superficie, el coste escala rápidamente"
}, {
  key: "railing",
  label: "Barandilla de vidrio",
  note: "Cantos visibles, riesgo medio"
}, {
  key: "furniture",
  label: "Mesa de vidrio / estantería",
  note: "Vidrio grueso, canto a la vista"
}, {
  key: "backpainted",
  label: "Trasera lacada para salpicadero",
  note: "La precisión del color es determinante"
}];
const BUDGETS: {
  key: BudgetKey;
  label: string;
}[] = [{
  key: "tight",
  label: "Cost-first"
}, {
  key: "balanced",
  label: "Balanced"
}, {
  key: "premium",
  label: "Spec-first"
}];

// Verdict logic: brand Starphire only earns its premium where the edge/clarity
// is on permanent close-up view AND the budget allows a brand line item.
// Generic low-iron (Optiwhite / Diamant / UltraClear) matches Starphire optically
// in nearly every case; standard clear is fine only where tint is hidden.
function decide(project: ProjectKey, budget: BudgetKey): Verdict {
  const edgeOnShow = project === "shower" || project === "display" || project === "furniture";
  const tintMatters = project === "backpainted" || project === "display";
  if (budget === "premium" && (edgeOnShow || tintMatters)) return "starphire";
  if (edgeOnShow || tintMatters) return "generic";
  if (project === "railing") return budget === "tight" ? "standard" : "generic";
  // storefront: area dominates cost, brand rarely pays back
  return budget === "tight" ? "standard" : "generic";
}
const RESULT: Record<Verdict, {
  title: string;
  tone: string;
  body: string;
}> = {
  starphire: {
    title: "Optar por Starphire (o una línea de marca equivalente)",
    tone: "border-sky-400/40 bg-sky-400/10 text-sky-100",
    body: "Aquí el canto o el color están permanentemente en primer plano y el presupuesto admite una línea de marca. Un vidrio extraclaro de marca reconocida (Starphire / Optiwhite / Diamant) garantiza consistencia lote a lote y especificaciones documentadas de Fe2O3 — vale la pena cuando cualquier discrepancia visible sería inaceptable."
  },
  generic: {
    title: "El vidrio extraclaro genérico es la opción inteligente",
    tone: "border-emerald-400/40 bg-emerald-400/10 text-emerald-100",
    body: "Cualquier vidrio extraclaro de calidad contrastada (Fe2O3 en torno al 0,01%) está ópticamente a la altura de Starphire: el mismo canto prácticamente incoloro y una transmisión luminosa de ~91%. Salvo que el pliego o el cliente nombre expresamente Starphire, el vidrio extraclaro genérico ofrece el mismo resultado visual sin la prima de marca."
  },
  standard: {
    title: "El vidrio flotado transparente estándar es suficiente",
    tone: "border-amber-400/40 bg-amber-400/10 text-amber-100",
    body: "El tinte verdoso queda oculto o alejado de la vista, por lo que pagar por vidrio extraclaro — de marca o no — aporta poco. Destine ese ahorro a mayor espesor, herrajes o recubrimientos donde realmente se aprecie."
  }
};
export default function StarphireValueAdvisor() {
  const [project, setProject] = useState<ProjectKey>("shower");
  const [budget, setBudget] = useState<BudgetKey>("balanced");
  const verdict = decide(project, budget);
  const r = RESULT[verdict];
  return <div className="my-8 rounded-2xl border border-slate-700 bg-slate-900/60 p-5 sm:p-6">
      <div className="mb-4">
        <h4 className="text-base font-semibold text-slate-100">
          Asesor de valor Starphire
        </h4>
        <p className="mt-1 text-sm text-slate-400">
          Indique el tipo de proyecto y su posición presupuestaria para evaluar si la prima de la marca Starphire se justifica — o si el vidrio extraclaro genérico (o el vidrio flotado transparente estándar) es la mejor opción.
        </p>
      </div>

      <div className="mb-4">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
          Project
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PROJECTS.map(p => <button key={p.key} type="button" onClick={() => setProject(p.key)} className={"rounded-lg border px-3 py-2 text-left text-sm transition " + (project === p.key ? "border-sky-400 bg-sky-400/10 text-slate-100" : "border-slate-700 bg-slate-800/40 text-slate-300 hover:border-slate-600")}>
              <span className="block font-medium">{p.label}</span>
              <span className="block text-xs text-slate-500">{p.note}</span>
            </button>)}
        </div>
      </div>

      <div className="mb-5">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
          Posición presupuestaria
        </p>
        <div className="flex flex-wrap gap-2">
          {BUDGETS.map(b => <button key={b.key} type="button" onClick={() => setBudget(b.key)} className={"rounded-lg border px-4 py-2 text-sm transition " + (budget === b.key ? "border-sky-400 bg-sky-400/10 text-slate-100" : "border-slate-700 bg-slate-800/40 text-slate-300 hover:border-slate-600")}>
              {b.label}
            </button>)}
        </div>
      </div>

      <div className={"rounded-xl border p-4 " + r.tone}>
        <p className="text-sm font-semibold">{r.title}</p>
        <p className="mt-1.5 text-sm leading-relaxed opacity-90">{r.body}</p>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Orientación exclusivamente indicativa, basada en la práctica habitual del vidrio arquitectónico. Verifique siempre contra el pliego del proyecto y cualquier requisito de marca especificada.
      </p>
    </div>;
}