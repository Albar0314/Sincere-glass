"use client";

import React, { useState } from "react";
type CurveKey = "mono10" | "stdPvb" | "acousticPvb" | "acousticIgu";
interface CurveDef {
  id: CurveKey;
  name: string;
  stc: string;
  color: string;
  // Transmission Loss (dB) at [125, 250, 500, 1000, 1600, 2000, 3150, 4000] Hz
  values: number[];
  summary: string;
}
const FREQS = ["125 Hz", "250 Hz", "500 Hz", "1000 Hz", "1600 Hz", "2000 Hz", "3150 Hz", "4000 Hz"];
const CURVES: CurveDef[] = [{
  id: "mono10",
  name: "Vidrio templado monolítico de 10mm",
  stc: "STC 33",
  color: "#94a3b8",
  values: [26, 28, 32, 34, 27, 30, 38, 41],
  summary: "Marcada caída por coincidencia en torno a 1,250-1,600 Hz, donde las ondas de flexión en el vidrio rígido coinciden con las ondas sonoras aéreas."
}, {
  id: "stdPvb",
  name: "PVB (polivinil butiral) estándar de 10.76mm (5+0.76+5)",
  stc: "STC 36",
  color: "#38bdf8",
  values: [27, 29, 34, 37, 33, 35, 42, 45],
  summary: "El PVB (polivinil butiral) estándar atenúa la caída de forma moderada, en aproximadamente 4-6 dB, pero aún deja una muesca visible en la banda de la voz y las sirenas de tráfico."
}, {
  id: "acousticPvb",
  name: "PVB (polivinil butiral) acústico de 10.76mm (5+0.76a+5)",
  stc: "STC 39",
  color: "#f59e0b",
  values: [28, 31, 36, 40, 40, 42, 46, 49],
  summary: "El PVB (polivinil butiral) acústico viscoelástico de tres capas convierte la energía de cizallamiento por flexión en calor despreciable, aplanando casi por completo la caída de 1,600 Hz."
}, {
  id: "acousticIgu",
  name: "6+0.76aPVB+6 / 16Ar / DVH (Vidrio Insulado) de 8mm",
  stc: "STC 45",
  color: "#10b981",
  values: [31, 36, 41, 46, 48, 50, 54, 57],
  summary: "La combinación de espesores de vidrio asimétricos con una cámara de 16mm y PVB (polivinil butiral) acústico mejora tanto el OITC de baja frecuencia como el STC (Clase de Transmisión Sonora) de media y alta frecuencia."
}];
export default function CoincidenceDipVisualizer() {
  const [selected, setSelected] = useState<CurveKey>("acousticPvb");
  const width = 640;
  const height = 270;
  const padL = 46;
  const padR = 20;
  const padT = 20;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const minDb = 20;
  const maxDb = 60;
  const xFor = (idx: number) => padL + idx / (FREQS.length - 1) * plotW;
  const yFor = (db: number) => padT + (maxDb - db) / (maxDb - minDb) * plotH;
  const activeCurve = CURVES.find(c => c.id === selected) || CURVES[2];
  return <div className="my-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-base font-bold text-slate-900">
            Curva de pérdida de transmisión sonora (125 Hz - 4,000 Hz): cómo el PVB (polivinil butiral) acústico aplana la caída por coincidencia
          </h4>
          <p className="text-xs text-slate-600">
            Haga clic en cualquier composición de acristalamiento para aislar su respuesta en frecuencia en las bandas de tráfico (125-500 Hz) y de voz/coincidencia (1,000-2,500 Hz).
          </p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {CURVES.map(c => {
        const isAct = c.id === selected;
        return <button key={c.id} type="button" onClick={() => setSelected(c.id)} className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${isAct ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"}`}>
              <span className="h-2.5 w-2.5 rounded-full" style={{
            backgroundColor: c.color
          }} />
              <span>{c.name}</span>
              <span className="opacity-75">({c.stc})</span>
            </button>;
      })}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-3">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full min-w-[500px]" role="img" aria-label="Curva de pérdida de transmisión sonora que compara vidrio templado monolítico, PVB (polivinil butiral) estándar, PVB (polivinil butiral) acústico y DVH (Vidrio Insulado) acústico asimétrico de 125 Hz a 4000 Hz">
          {/* Coincidence dip band highlight (1000-2000 Hz) */}
          <rect x={xFor(3)} y={padT} width={xFor(5) - xFor(3)} height={plotH} fill="#fef3c7" opacity="0.65" />
          <text x={(xFor(3) + xFor(5)) / 2} y={padT + 14} textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">
            Zona de caída por coincidencia (1k-2k Hz)
          </text>

          {/* Horizontal grid lines */}
          {[20, 30, 40, 50, 60].map(db => <g key={db}>
              <line x1={padL} y1={yFor(db)} x2={width - padR} y2={yFor(db)} stroke="#e2e8f0" strokeDasharray="3 3" />
              <text x={padL - 8} y={yFor(db) + 4} textAnchor="end" fontSize="10" fill="#64748b">
                {db} dB
              </text>
            </g>)}

          {/* X-axis frequency labels */}
          {FREQS.map((f, i) => <text key={f} x={xFor(i)} y={height - 12} textAnchor="middle" fontSize="10" fill="#475569">
              {f}
            </text>)}

          {/* Curves */}
          {CURVES.map(c => {
          const isAct = c.id === selected;
          const pts = c.values.map((v, i) => `${xFor(i)},${yFor(v)}`).join(" ");
          return <g key={c.id} opacity={isAct ? 1 : 0.3}>
                <polyline fill="none" stroke={c.color} strokeWidth={isAct ? 3.5 : 2} strokeLinecap="round" strokeLinejoin="round" points={pts} />
                {isAct && c.values.map((v, i) => <g key={i}>
                      <circle cx={xFor(i)} cy={yFor(v)} r="4" fill={c.color} stroke="#ffffff" strokeWidth="1.5" />
                      <text x={xFor(i)} y={yFor(v) - 8} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">
                        {v}
                      </text>
                    </g>)}
              </g>;
        })}
        </svg>
      </div>

      <div className="mt-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
        <strong className="text-slate-900">
          {activeCurve.name} ({activeCurve.stc}):
        </strong>{" "}
        {activeCurve.summary}
      </div>
    </div>;
}