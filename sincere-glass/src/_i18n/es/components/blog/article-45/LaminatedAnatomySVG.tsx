"use client";

// SG-ART45-LAMINATED-PILLAR-V1
import { useState } from "react";
type Mode = "pvb" | "acoustic" | "sgp" | "multi-ply";
const MODES: Record<Mode, {
  label: string;
  subtitle: string;
  interlayerColor: string;
  interlayerLabel: string;
  stiffness: string;
  acoustic: string;
  edgeMoisture: string;
  summary: string;
}> = {
  pvb: {
    label: "PVB (polivinil butiral) estándar",
    subtitle: "ej., 6T + 1.52 PVB (polivinil butiral) + 6T (13.52 mm)",
    interlayerColor: "#38BDF8",
    interlayerLabel: "0.76 - 2.28 mm PVB",
    stiffness: "Baseline (1x)",
    acoustic: "Good (STC 35-38)",
    edgeMoisture: "Must be framed / sealed outdoors",
    summary: "Mejor relación costo-seguridad para muros cortina con marco perimetral, escaparates y tabiques interiores secos. Bloquea el 99% de los rayos UV."
  },
  acoustic: {
    label: "PVB (polivinil butiral) Acústico (3 Capas)",
    subtitle: "ej., 6T + 0.76 PVB Acústico (polivinil butiral) + 8T (Asimétrico)",
    interlayerColor: "#A78BFA",
    interlayerLabel: "Soft Core Viscoelastic PVB",
    stiffness: "Baseline (1x)",
    acoustic: "High (STC 39-44)",
    edgeMoisture: "Must be framed / sealed outdoors",
    summary: "Un núcleo polimérico interior más blando, intercalado entre dos capas estructurales de PVB (polivinil butiral), amortigua el ruido de tráfico y de aeronaves de alta frecuencia."
  },
  sgp: {
    label: "SGP (SentryGlas Plus) Ionoplast Estructural",
    subtitle: "ej., 10T + 1.52 SGP (SentryGlas Plus) + 10T (21.52 mm)",
    interlayerColor: "#DAA745",
    interlayerLabel: "1.52 - 2.28 mm SGP Ionoplast",
    stiffness: "5x stiffer / ~100x harder",
    acoustic: "Moderate (STC 34-37)",
    edgeMoisture: "High resistance (safe for exposed edges)",
    summary: "Mantiene el vidrio roto rígido y en posición vertical incluso cuando ambas hojas se fracturan. Esencial para barandillas de vidrio sin marco, marquesinas elevadas y muros araña de vidrio jumbo."
  },
  "multi-ply": {
    label: "Multicapa Estructural / Seguridad",
    subtitle: "p. ej., 12T + 1.52 SGP (SentryGlas Plus) + 12T + 1.52 SGP (SentryGlas Plus) + 12T",
    interlayerColor: "#F59E0B",
    interlayerLabel: "Dual SGP / Thick PVB Stack",
    stiffness: "Structural Beam / Fin Grade",
    acoustic: "High (STC 42+)",
    edgeMoisture: "High with SGP & sealed holes",
    summary: "Utilizado para aletas estructurales de vidrio de 10-15 m, pasarelas de vidrio y acristalamiento antiexplosión/antiintrusión, procesados en nuestro autoclave de 3.3 m x 15 m en Wuhan."
  }
};
export default function LaminatedAnatomySVG() {
  const [mode, setMode] = useState<Mode>("sgp");
  const cur = MODES[mode];
  return <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/50 bg-[#1B212C] p-5 text-[#F2F0ED]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Sección Transversal Interactiva
          </span>
          <h3 className="text-base font-bold text-white mt-0.5">
            Anatomía del Vidrio Laminado: {cur.label}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Tipos de sección transversal de vidrio laminado">
          {(Object.keys(MODES) as Mode[]).map(k => <button key={k} type="button" role="tab" aria-selected={mode === k} onClick={() => setMode(k)} className={"px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer " + (mode === k ? "bg-[#DAA745] text-[#14171D]" : "bg-white/5 text-[#94A3B8] hover:bg-white/10")}>
              {MODES[k].label}
            </button>)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 bg-[#12161F] rounded-xl p-4 border border-white/10">
          <svg viewBox="0 0 520 220" className="w-full h-auto" role="img" aria-label={"Cross section diagram of " + cur.label + " architectural laminated glass"}>
            <rect x="0" y="0" width="520" height="220" fill="#12161F" rx="8" />
            <text x="20" y="24" fill="#8B95A5" fontSize="11" fontFamily="monospace">
              {cur.subtitle}
            </text>

            {mode !== "multi-ply" ? <>
                <rect x="60" y="45" width="90" height="135" fill="#1E3A5F" stroke="#60A5FA" strokeWidth="1.5" rx="3" />
                <text x="105" y="108" fill="#E2E8F0" fontSize="12" textAnchor="middle" fontWeight="bold">
                  Hoja Exterior
                </text>
                <text x="105" y="125" fill="#93C5FD" fontSize="10" textAnchor="middle">
                  Vidrio Flotado Templado / Termoendurecido
                </text>

                <rect x="150" y="45" width="38" height="135" fill={cur.interlayerColor} fillOpacity="0.85" />
                {mode === "acoustic" && <rect x="163" y="45" width="12" height="135" fill="#FDE047" fillOpacity="0.9" />}

                <rect x="188" y="45" width="90" height="135" fill="#1E3A5F" stroke="#60A5FA" strokeWidth="1.5" rx="3" />
                <text x="233" y="108" fill="#E2E8F0" fontSize="12" textAnchor="middle" fontWeight="bold">
                  Hoja Interior
                </text>
                <text x="233" y="125" fill="#93C5FD" fontSize="10" textAnchor="middle">
                  Vidrio Flotado Templado / Termoendurecido
                </text>

                <line x1="169" y1="68" x2="310" y2="68" stroke={cur.interlayerColor} strokeWidth="1.5" strokeDasharray="4 3" />
                <circle cx="169" cy="68" r="3.5" fill={cur.interlayerColor} />
                <text x="318" y="65" fill="#F2F0ED" fontSize="12" fontWeight="bold">
                  {cur.interlayerLabel}
                </text>
                <text x="318" y="82" fill="#94A3B8" fontSize="10">
                  Tratado en autoclave a 140 C / 12 bar
                </text>

                <line x1="278" y1="145" x2="310" y2="145" stroke="#60A5FA" strokeWidth="1.2" />
                <text x="318" y="142" fill="#F2F0ED" fontSize="11" fontWeight="bold">
                  Bloqueo del 99% de rayos UV
                </text>
                <text x="318" y="158" fill="#94A3B8" fontSize="10">
                  Los fragmentos se adhieren al impacto
                </text>
              </> : <>
                <rect x="45" y="45" width="58" height="135" fill="#1E3A5F" stroke="#60A5FA" strokeWidth="1.5" rx="2" />
                <rect x="103" y="45" width="24" height="135" fill="#DAA745" fillOpacity="0.9" />
                <rect x="127" y="45" width="58" height="135" fill="#1E3A5F" stroke="#60A5FA" strokeWidth="1.5" rx="2" />
                <rect x="185" y="45" width="24" height="135" fill="#DAA745" fillOpacity="0.9" />
                <rect x="209" y="45" width="58" height="135" fill="#1E3A5F" stroke="#60A5FA" strokeWidth="1.5" rx="2" />
                <text x="74" y="116" fill="#E2E8F0" fontSize="10" textAnchor="middle" fontWeight="bold">Capa 1</text>
                <text x="156" y="116" fill="#E2E8F0" fontSize="10" textAnchor="middle" fontWeight="bold">Capa 2</text>
                <text x="238" y="116" fill="#E2E8F0" fontSize="10" textAnchor="middle" fontWeight="bold">Capa 3</text>

                <line x1="197" y1="70" x2="295" y2="70" stroke="#DAA745" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="303" y="67" fill="#F2F0ED" fontSize="12" fontWeight="bold">Doble Ionoplasto SGP (SentryGlas Plus)</text>
                <text x="303" y="84" fill="#94A3B8" fontSize="10">Transferencia de corte completa a través de 3 capas</text>

                <line x1="267" y1="142" x2="295" y2="142" stroke="#60A5FA" strokeWidth="1.2" />
                <text x="303" y="139" fill="#F2F0ED" fontSize="11" fontWeight="bold">Orificios Avellanados CNC</text>
                <text x="303" y="156" fill="#94A3B8" fontSize="10">Aletas estructurales de hasta 3.3 m x 15 m</text>
              </>}

            <text x="20" y="205" fill="#64748B" fontSize="10">
              Referencia de Laminado en Sala Limpia y Autoclave de Alta Presión de Sincere Glass Wuhan
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <p className="text-sm text-[#CBD5E1] leading-relaxed m-0">{cur.summary}</p>
          <div className="space-y-2 pt-2 border-t border-white/10">
            <div className="flex justify-between gap-2">
              <span className="text-[#8B95A5]">Rigidez Post-Rotura:</span>
              <span className="font-semibold text-white text-right">{cur.stiffness}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#8B95A5]">Amortiguación Acústica:</span>
              <span className="font-semibold text-white text-right">{cur.acoustic}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#8B95A5]">Humedad en Borde Expuesto:</span>
              <span className="font-semibold text-[#DAA745] text-right">{cur.edgeMoisture}</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}