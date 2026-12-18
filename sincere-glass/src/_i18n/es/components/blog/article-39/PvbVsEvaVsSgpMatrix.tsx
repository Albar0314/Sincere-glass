"use client";

import { useState } from "react";
type LensKey = "moisture" | "structural" | "optical" | "production";
interface InterlayerScore {
  name: string;
  tag: string;
  score: number;
  summary: string;
  bestFor: string;
}
const LENS_DATA: Record<LensKey, {
  title: string;
  subtitle: string;
  verdict: string;
  items: InterlayerScore[];
}> = {
  moisture: {
    title: "Resistencia a la Humedad y Delaminación de Bordes",
    subtitle: "Crítico para barandillas de vidrio exteriores con borde expuesto, baños húmedos y climas costeros tropicales.",
    verdict: "PVB is hygroscopic and clouds at exposed outdoor edges; EVA resists interior humidity well; SGP ionoplast delivers the highest long-term outdoor edge durability.",
    items: [{
      name: "PVB (polivinil butiral)",
      tag: "Higroscópico - Bordes del Marco",
      score: 52,
      summary: "Absorbe la humedad ambiental si los bordes del vidrio quedan expuestos a la lluvia o a selladores de silicona incompatibles, provocando un avance blanco lechoso en el borde a lo largo de 2 a 5 años.",
      bestFor: "Captured curtain walls, IGUs, and dry interior partitions."
    }, {
      name: "EVA (etileno vinil acetato)",
      tag: "Reticulado Hidrofóbico",
      score: 84,
      summary: "La resina termoestable reticulada resiste la entrada de humedad mucho mejor que el PVB (polivinil butiral) estándar, lo que la hace popular para particiones de baño y vidrio inteligente conmutable.",
      bestFor: "Shower enclosures, wet interiors, PDLC smart film, silk/mesh inserts."
    }, {
      name: "SGP (SentryGlas Ionoplast)",
      tag: "Máxima Estabilidad de Borde en Exteriores",
      score: 96,
      summary: "Altamente resistente a la humedad, la intemperie y los selladores neutros compatibles, manteniendo bordes limpios en balcones exteriores sin marco y marquesinas costeras.",
      bestFor: "Exposed-edge balustrades, coastal canopies, tropical facades."
    }]
  },
  structural: {
    title: "Rigidez Estructural y Resistencia Post-Rotura",
    subtitle: "Capacidad de la lámina intermedia para transferir cizalla entre hojas antes y después de la fractura del vidrio.",
    verdict: "For load-bearing structural balustrades, stairs, and hurricane facades, SGP outperforms both PVB and EVA by a wide margin; EVA is generally not approved as a primary structural exterior interlayer.",
    items: [{
      name: "PVB (polivinil butiral)",
      tag: "Retención de Seguridad Estándar",
      score: 72,
      summary: "Retiene los fragmentos de forma segura en aberturas enmarcadas conforme a ANSI Z97.1 / EN 12600, pero se ablanda notablemente por encima de 40 C y se combra en barandillas sin marco en voladizo si se rompen ambas hojas.",
      bestFor: "Framed windows, overhead skylights on 4-side supports, acoustic walls."
    }, {
      name: "EVA (etileno vinil acetato)",
      tag: "Decorativo / No Estructural",
      score: 55,
      summary: "Ofrece retención básica de fragmentos para paneles de seguridad interiores, pero presenta menor rigidez a la cizalla y menos certificaciones estructurales ASTM/IBC (Código Internacional de Construcción) para fachadas que el PVB (polivinil butiral) o el SGP (SentryGlas Plus) arquitectónicos.",
      bestFor: "Interior decorative doors, partition inserts, non-structural wet zones."
    }, {
      name: "SGP (SentryGlas Ionoplast)",
      tag: "100 Veces Más Rígido que el PVB",
      score: 98,
      summary: "5 veces más resistencia al desgarro y ~100 veces más módulo de cizalla que el PVB (polivinil butiral) estándar. Permite composiciones de vidrio más delgadas (por ejemplo, 8+8 SGP en lugar de 10+10 PVB) mientras se mantiene en pie tras la rotura.",
      bestFor: "Frameless balustrades, walkable floors, spider canopies, hurricane zones."
    }]
  },
  optical: {
    title: "Estabilidad UV, Amarilleamiento y Claridad Óptica",
    subtitle: "Neutralidad cromática a largo plazo bajo luz solar directa y compatibilidad con vidrio extraclaro.",
    verdict: "Exterior UV-stabilized PVB and SGP maintain crystal neutrality for decades; standard interior-grade EVA can yellow over time under intense outdoor UV unless UV-stabilized architectural grade is specified.",
    items: [{
      name: "PVB (polivinil butiral)",
      tag: "Bloqueo UV del 99%+ y Estabilidad",
      score: 88,
      summary: "Bloquea más del 99% de la radiación UV (hasta 380nm) para proteger pisos interiores y artefactos de museo; ligero tinte cálido en laminados de 2.28mm+ de espesor, salvo que se solicite PVB (polivinil butiral) extraclaro.",
      bestFor: "Storefronts, museums, curtain walls, residential UV protection."
    }, {
      name: "EVA (etileno vinil acetato)",
      tag: "Consultar Grado UV para Exteriores",
      score: 68,
      summary: "Alta claridad inicial para decoración interior y adhesión de película PDLC, aunque las formulaciones económicas de EVA (etileno vinil acetato) presentan riesgo de amarilleo o neblina tras exposición prolongada a UV exterior intenso.",
      bestFor: "Interior architectural features, shaded partitions, smart privacy glass."
    }, {
      name: "SGP (SentryGlas Ionoplast)",
      tag: "Índice de Amarilleo Ultra Bajo",
      score: 95,
      summary: "El índice de amarilleo más bajo (YI menor a 1.5), incluso en laminados multicapa, combinando perfectamente con vidrio extraclaro para bordes pulidos de blancura cristalina.",
      bestFor: "Low-iron luxury facades, transparent fins, skylight atriums."
    }]
  },
  production: {
    title: "Proceso de Fábrica, Rango de Espesores y Costo FOB",
    subtitle: "Cómo se compara el laminado en autoclave de Wuhan con los hornos de EVA (etileno vinil acetato) de bolsa de vacío.",
    verdict: "Autoclave PVB delivers the lowest cost per m2 for architectural volume; EVA runs in vacuum ovens for specialty/low-MOQ decorative jobs; SGP commands a 110-160% interlayer uplift but can save glass weight.",
    items: [{
      name: "PVB (polivinil butiral)",
      tag: "Autoclave de Alta Presión",
      score: 94,
      summary: "Procesado en salas limpias con control climático + autoclaves a 130-140 C / 12-13 bar (hasta 3.3m x 15m en Wuhan). Disponible en 0.38, 0.76, 1.14, 1.52 y 2.28mm.",
      bestFor: "Best overall cost-performance baseline (1.0x reference index)."
    }, {
      name: "EVA (etileno vinil acetato)",
      tag: "Horno de Vacío (Sin Autoclave)",
      score: 76,
      summary: "Cura a ~120-135 C en hornos de bolsa de vacío sin presión de autoclave alta, reduciendo el costo de instalación para talleres pequeños que trabajan insertos curvados o malla metálica, aunque el rendimiento por ciclo es más lento para fachadas de vidrio jumbo.",
      bestFor: "Specialty decorative laminates, PDLC switchable glass, small custom lots."
    }, {
      name: "SGP (SentryGlas Ionoplast)",
      tag: "Autoclave de Precisión + Enfriamiento",
      score: 70,
      summary: "Requiere perfiles estrictos de rampa de temperatura-presión-enfriamiento en autoclave para evitar neblina en los bordes. Espesores de lámina intermedia estándar: 0.89mm, 1.52mm, 2.28mm.",
      bestFor: "High-spec structural projects where reduced glass thickness offsets film cost."
    }]
  }
};
export default function PvbVsEvaVsSgpMatrix() {
  const [lens, setLens] = useState<LensKey>("moisture");
  const current = LENS_DATA[lens];
  return <div className="my-10 rounded-2xl border border-[#3A4250]/60 bg-[#1C1F26] p-6 sm:p-8">
      <div className="mb-5">
        <span className="inline-block rounded-full bg-[#DAA745]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
          Explorador de Decisión de Lámina Intermedia
        </span>
        <h3 className="mt-2 text-xl font-bold text-[#F2F0ED] m-0">
          Vidrio Laminado con PVB (polivinil butiral) vs. EVA (etileno vinil acetato) vs. SGP (SentryGlas Plus): Comparación en 4 Criterios de Ingeniería
        </h3>
      </div>

      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Dimensiones de comparación de la lámina intermedia">
        {([["moisture", "1. Moisture & Edge"], ["structural", "2. Structural Strength"], ["optical", "3. UV & Clarity"], ["production", "4. Process & Cost"]] as [LensKey, string][]).map(([key, label]) => {
        const active = lens === key;
        return <button key={key} type="button" role="tab" aria-selected={active} onClick={() => setLens(key)} className={"rounded-lg px-3.5 py-2 text-xs font-semibold transition " + (active ? "bg-[#DAA745] text-[#1C1F26]" : "border border-[#3A4250]/60 bg-[#111419] text-[#8B95A5] hover:text-[#F2F0ED]")}>
              {label}
            </button>;
      })}
      </div>

      <div className="mb-4">
        <div className="text-base font-bold text-[#F2F0ED]">{current.title}</div>
        <div className="text-xs text-[#8B95A5] mt-0.5">{current.subtitle}</div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {current.items.map(item => <div key={item.name} className="flex flex-col justify-between rounded-xl border border-[#3A4250]/50 bg-[#111419] p-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm font-bold text-[#F2F0ED]">{item.name}</div>
                <span className="font-mono text-xs font-bold text-[#DAA745]">{item.score}/100</span>
              </div>
              <div className="mt-1 text-[11px] font-medium text-[#DAA745]">{item.tag}</div>

              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#1C1F26]">
                <div className="h-full rounded-full bg-[#DAA745] transition-all duration-300" style={{
              width: `${item.score}%`
            }} />
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#8B95A5] m-0">{item.summary}</p>
            </div>

            <div className="mt-4 border-t border-[#3A4250]/40 pt-2.5 text-[11px] text-[#F2F0ED]">
              <strong className="text-[#DAA745]">Mejor Aplicación:</strong> {item.bestFor}
            </div>
          </div>)}
      </div>

      <div className="mt-4 rounded-xl border border-[#DAA745]/35 bg-[#DAA745]/10 px-4 py-3 text-xs text-[#F2F0ED]">
        <strong className="text-[#DAA745]">Veredicto de Especificación de Fábrica:</strong> {current.verdict}
      </div>
    </div>;
}