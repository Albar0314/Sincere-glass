"use client";

import React, { useState } from "react";
interface RiskFactor {
  id: string;
  label: string;
  dbPenalty: number;
  fix: string;
}
const FACTORS: RiskFactor[] = [{
  id: "frame_seal",
  label: "Marco de aluminio estándar de una sola junta o holgura sin sellar en el perímetro de la cuña de calzado",
  dbPenalty: 4,
  fix: "Specify dual EPDM compression gaskets and continuous acoustic silicone perimeter sealant (ASTM C920)."
}, {
  id: "sym_igu",
  label: "Hojas de DVH (Vidrio Insulado) simétrico (p. ej., 6mm + 12mm de aire + 6mm) con idéntica frecuencia de resonancia",
  dbPenalty: 2,
  fix: "Shift to an asymmetric ratio (minimum 30% thickness difference, e.g., 6+0.76aPVB+6 / 16Ar / 8mm or 10mm)."
}, {
  id: "narrow_cavity",
  label: "Cámara de aire estrecha del DVH (Vidrio Insulado) (perfil separador de 6mm o 9mm) en una fachada orientada al tráfico",
  dbPenalty: 2,
  fix: "Increase cavity to 16mm-20mm to push mass-air-mass resonance below 125 Hz and lift OITC by 2-3 points."
}, {
  id: "sgp_swap",
  label: "Sustitución de la lámina intermedia acústica de PVB (polivinil butiral) por ionoplasto rígido SGP (SentryGlas Plus) sin volver a verificar el STC (Clase de Transmisión Sonora)",
  dbPenalty: 3,
  fix: "Use acoustic PVB for noise control, or pair a thicker outboard SGP laminate with an inner acoustic-laminated lite."
}, {
  id: "flanking",
  label: "Cavidad spandrel de muro cortina sin aislamiento o vía de transmisión lateral por montante hueco",
  dbPenalty: 3,
  fix: "Pack mullion cavities with mineral wool and isolate floor-slab edge safing per ASTM E336 field verification."
}];
export default function SiteAcousticLossChecklist() {
  const [checked, setChecked] = useState<string[]>(["frame_seal", "sym_igu"]);
  const [showVideo, setShowVideo] = useState<boolean>(false);
  const toggle = (id: string) => {
    setChecked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };
  const totalPenalty = FACTORS.filter(f => checked.includes(f.id)).reduce((s, f) => s + f.dbPenalty, 0);
  const labStc = 44;
  const estFieldAstc = Math.max(28, labStc - totalPenalty);
  return <div className="my-8 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-base font-bold text-slate-900">
              Diagnóstico: STC (Clase de Transmisión Sonora) de laboratorio vs. ASTC (Clase de Transmisión Sonora Aparente) en obra
            </h4>
            <p className="text-xs text-slate-600">
              Active los riesgos de obra presentes en su paquete de fachada o de tabiquería para ver cómo se degrada en obra una unidad de vidrio con STC (Clase de Transmisión Sonora) 44 certificado en laboratorio.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-2 text-white">
            <div className="text-center">
              <div className="text-[10px] uppercase text-slate-400">Vidrio de laboratorio</div>
              <div className="text-lg font-bold">STC {labStc}</div>
            </div>
            <div className="text-slate-500">{"->"}</div>
            <div className="text-center">
              <div className="text-[10px] uppercase text-amber-300">ASTC (Clase de Transmisión Sonora Aparente) estimado en obra</div>
              <div className="text-lg font-bold text-amber-400">{estFieldAstc}</div>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          {FACTORS.map(f => {
          const isOn = checked.includes(f.id);
          return <div key={f.id} onClick={() => toggle(f.id)} role="checkbox" aria-checked={isOn} tabIndex={0} onKeyDown={e => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggle(f.id);
            }
          }} className={`cursor-pointer rounded-xl border p-3.5 transition ${isOn ? "border-amber-400 bg-amber-50/70" : "border-slate-200 bg-slate-50/50 hover:bg-slate-50"}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[11px] font-bold ${isOn ? "border-amber-600 bg-amber-600 text-white" : "border-slate-400 bg-white"}`}>
                      {isOn ? "x" : ""}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{f.label}</div>
                      {isOn && <div className="mt-1 text-xs text-slate-700">
                          <strong>Corrección de especificación:</strong> {f.fix}
                        </div>}
                    </div>
                  </div>
                  <span className="shrink-0 rounded bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-800">
                    -{f.dbPenalty} dB
                  </span>
                </div>
              </div>;
        })}
        </div>
      </div>

      {/* Factory Autoclave Proof Video Card (click-to-load, zero upfront YouTube JS) */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-white">
        <div className="p-4 sm:p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Dentro de nuestra planta de 20,000 m2 en Wuhan - Línea de laminado con autoclave
          </div>
          <p className="mt-1 text-sm text-slate-300">
            El PVB (polivinil butiral) acústico requiere un control más estricto del punto de rocío en la sala blanca y una rampa de calentamiento controlada en el autoclave (130-140 C, 12-13 bar), de modo que las películas blandas del núcleo tricapa no se extruyan ni atrapen microburbujas en los bordes del panel.
          </p>
        </div>
        {!showVideo ? <button type="button" onClick={() => setShowVideo(true)} className="group relative block aspect-video w-full overflow-hidden bg-slate-950 text-left" aria-label="Reproducir el video del autoclave de laminado de alta presión de Sincere Glass Wuhan">
            <img src="https://i.ytimg.com/vi/inNYYEAnWOo/hqdefault.jpg" alt="Autoclave de laminado de alta presión de Sincere Glass Wuhan procesando vidrio laminado jumbo (vidrio arquitectónico)" className="h-full w-full object-cover opacity-80 transition group-hover:scale-105 group-hover:opacity-95" loading="lazy" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/35">
              <span className="rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg transition group-hover:bg-amber-400">
                Reproducir material de la línea de autoclaves de Wuhan (YouTube)
              </span>
            </div>
          </button> : <div className="aspect-video w-full bg-black">
            <iframe className="h-full w-full" src="https://www.youtube.com/embed/inNYYEAnWOo?autoplay=1" title="Autoclave de laminado de alta presión de Sincere Glass Wuhan" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>}
      </div>
    </div>;
}