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

const CURVES: CurveDef[] = [
  {
    id: "mono10",
    name: "10mm Monolithic Tempered",
    stc: "STC 33",
    color: "#94a3b8",
    values: [26, 28, 32, 34, 27, 30, 38, 41],
    summary: "Sharp coincidence dip around 1,250-1,600 Hz where flexural waves in rigid glass match airborne sound waves.",
  },
  {
    id: "stdPvb",
    name: "10.76mm Std PVB (5+0.76+5)",
    stc: "STC 36",
    color: "#38bdf8",
    values: [27, 29, 34, 37, 33, 35, 42, 45],
    summary: "Standard PVB softens the dip modestly by ~4-6 dB, but still leaves a visible notch in the speech and traffic-siren band.",
  },
  {
    id: "acousticPvb",
    name: "10.76mm Acoustic PVB (5+0.76a+5)",
    stc: "STC 39",
    color: "#f59e0b",
    values: [28, 31, 36, 40, 40, 42, 46, 49],
    summary: "Tri-layer viscoelastic acoustic PVB converts bending shear energy into negligible heat, flattening the 1,600 Hz dip almost completely.",
  },
  {
    id: "acousticIgu",
    name: "6+0.76aPVB+6 / 16Ar / 8mm IGU",
    stc: "STC 45",
    color: "#10b981",
    values: [31, 36, 41, 46, 48, 50, 54, 57],
    summary: "Combining asymmetric glass thicknesses with a 16mm cavity and acoustic PVB boosts both low-frequency OITC and mid-high frequency STC.",
  },
];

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

  const xFor = (idx: number) => padL + (idx / (FREQS.length - 1)) * plotW;
  const yFor = (db: number) => padT + ((maxDb - db) / (maxDb - minDb)) * plotH;

  const activeCurve = CURVES.find((c) => c.id === selected) || CURVES[2];

  return (
    <div className="my-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-base font-bold text-slate-900">
            Sound Transmission Loss Curve (125 Hz - 4,000 Hz): How Acoustic PVB Flattens the Coincidence Dip
          </h4>
          <p className="text-xs text-slate-600">
            Click any glazing build-up to isolate its frequency response across traffic (125-500 Hz) and speech/coincidence (1,000-2,500 Hz) bands.
          </p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {CURVES.map((c) => {
          const isAct = c.id === selected;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelected(c.id)}
              className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                isAct
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
              <span>{c.name}</span>
              <span className="opacity-75">({c.stc})</span>
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[500px]"
          role="img"
          aria-label="Sound transmission loss curve comparing monolithic tempered, standard PVB, acoustic PVB, and asymmetric acoustic IGU from 125 Hz to 4000 Hz"
        >
          {/* Coincidence dip band highlight (1000-2000 Hz) */}
          <rect
            x={xFor(3)}
            y={padT}
            width={xFor(5) - xFor(3)}
            height={plotH}
            fill="#fef3c7"
            opacity="0.65"
          />
          <text
            x={(xFor(3) + xFor(5)) / 2}
            y={padT + 14}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#92400e"
          >
            Coincidence Dip Zone (1k-2k Hz)
          </text>

          {/* Horizontal grid lines */}
          {[20, 30, 40, 50, 60].map((db) => (
            <g key={db}>
              <line
                x1={padL}
                y1={yFor(db)}
                x2={width - padR}
                y2={yFor(db)}
                stroke="#e2e8f0"
                strokeDasharray="3 3"
              />
              <text x={padL - 8} y={yFor(db) + 4} textAnchor="end" fontSize="10" fill="#64748b">
                {db} dB
              </text>
            </g>
          ))}

          {/* X-axis frequency labels */}
          {FREQS.map((f, i) => (
            <text
              key={f}
              x={xFor(i)}
              y={height - 12}
              textAnchor="middle"
              fontSize="10"
              fill="#475569"
            >
              {f}
            </text>
          ))}

          {/* Curves */}
          {CURVES.map((c) => {
            const isAct = c.id === selected;
            const pts = c.values.map((v, i) => `${xFor(i)},${yFor(v)}`).join(" ");
            return (
              <g key={c.id} opacity={isAct ? 1 : 0.3}>
                <polyline
                  fill="none"
                  stroke={c.color}
                  strokeWidth={isAct ? 3.5 : 2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={pts}
                />
                {isAct &&
                  c.values.map((v, i) => (
                    <g key={i}>
                      <circle cx={xFor(i)} cy={yFor(v)} r="4" fill={c.color} stroke="#ffffff" strokeWidth="1.5" />
                      <text
                        x={xFor(i)}
                        y={yFor(v) - 8}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill="#0f172a"
                      >
                        {v}
                      </text>
                    </g>
                  ))}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
        <strong className="text-slate-900">
          {activeCurve.name} ({activeCurve.stc}):
        </strong>{" "}
        {activeCurve.summary}
      </div>
    </div>
  );
}
