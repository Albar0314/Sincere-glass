"use client";

import React, { useState } from "react";

type ModeKey = "cooling-double" | "heating-double" | "triple-dual";

const MODES: Record<
  ModeKey,
  {
    tab: string;
    title: string;
    climate: string;
    coatingDesc: string;
    shgc: string;
    ug: string;
    note: string;
  }
> = {
  "cooling-double": {
    tab: "Cooling (#2 Surface)",
    title: "Solar-Control Double IGU - Low-E on Surface #2",
    climate: "Middle East (UAE, Saudi, Qatar), Southeast Asia, Coastal LATAM",
    coatingDesc: "Double- or triple-silver soft-coat on outer lite cavity side (#2)",
    shgc: "0.22 - 0.34",
    ug: "1.30 - 1.40 W/m2K",
    note: "Blocks solar infrared before heat crosses the argon cavity, cutting HVAC cooling loads by 35-50%.",
  },
  "heating-double": {
    tab: "Heating (#3 Surface)",
    title: "Passive-Solar Double IGU - Low-E on Surface #3",
    climate: "Cold winter zones, high-altitude cities (Bogota, Santiago highlands)",
    coatingDesc: "Single-silver or high-SHGC soft-coat on inner lite cavity side (#3)",
    shgc: "0.45 - 0.58",
    ug: "1.40 - 1.55 W/m2K",
    note: "Admits shortwave winter sun while reflecting longwave interior room heat back indoors.",
  },
  "triple-dual": {
    tab: "Triple IGU (#2 + #5)",
    title: "High-Performance Triple IGU - Dual Soft-Coat (#2 + #5)",
    climate: "Ultra-low energy towers, severe cold-hot continental climates",
    coatingDesc: "Solar-control Low-E on #2 + thermal Low-E on #5 (two 90% argon cavities)",
    shgc: "0.20 - 0.30",
    ug: "0.60 - 0.75 W/m2K",
    note: "Only glass structure physically capable of achieving center-of-glass Ug below 0.8 W/m2K.",
  },
};

export default function LowESurfaceAnatomySVG() {
  const [mode, setMode] = useState<ModeKey>("cooling-double");
  const cur = MODES[mode];

  return (
    <div className="not-prose my-8 rounded-2xl border border-[#3A4250] bg-[#161920] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Interactive Cross-Section Diagram
          </span>
          <h3 className="text-lg font-bold text-[#F2F0ED] mt-0.5">{cur.title}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(MODES) as ModeKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              aria-pressed={mode === key}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                mode === key
                  ? "border-[#DAA745] bg-[#DAA745]/20 text-[#F2F0ED]"
                  : "border-[#3A4250] bg-[#1C1F26] text-[#8B95A5] hover:text-[#F2F0ED]"
              }`}
            >
              {MODES[key].tab}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-[#0F1218] border border-[#3A4250]/60 p-4 overflow-x-auto">
        <svg
          viewBox="0 0 760 270"
          className="w-full min-w-[540px] h-auto"
          role="img"
          aria-label={cur.title}
        >
          <rect x="0" y="0" width="760" height="270" fill="#0F1218" />

          {/* Exterior & Interior Labels */}
          <text x="58" y="28" fill="#DAA745" fontSize="12" fontWeight="700">
            EXTERIOR (SUN)
          </text>
          <text x="612" y="28" fill="#93C5FD" fontSize="12" fontWeight="700">
            INTERIOR (ROOM)
          </text>

          {/* Outer Lite */}
          <rect x="230" y="45" width="38" height="175" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
          <text x="249" y="242" fill="#CBD5E1" fontSize="11" textAnchor="middle">
            #1 | #2
          </text>

          {/* Surface #2 Coating Highlight */}
          {(mode === "cooling-double" || mode === "triple-dual") && (
            <rect x="266" y="45" width="5" height="145" fill="#38BDF8" />
          )}

          {/* Edge Deletion Zone on #2 */}
          {(mode === "cooling-double" || mode === "triple-dual") && (
            <rect x="266" y="190" width="5" height="30" fill="#F59E0B" />
          )}

          {mode !== "triple-dual" ? (
            <>
              {/* Single Argon Cavity */}
              <rect x="268" y="45" width="164" height="145" fill="#0B192C" fillOpacity="0.65" />
              <text x="350" y="118" fill="#93C5FD" fontSize="13" fontWeight="700" textAnchor="middle">
                90% Argon Cavity
              </text>
              <text x="350" y="136" fill="#64748B" fontSize="11" textAnchor="middle">
                12 mm - 20 mm Airspace
              </text>

              {/* Warm-edge spacer + dual seal */}
              <rect x="268" y="190" width="164" height="16" fill="#475569" />
              <rect x="268" y="206" width="164" height="14" fill="#111827" stroke="#DAA745" strokeWidth="1" />
              <text x="350" y="202" fill="#F2F0ED" fontSize="10" textAnchor="middle">
                Desiccant Spacer + PIB
              </text>
              <text x="350" y="217" fill="#DAA745" fontSize="9" textAnchor="middle">
                Silicone Secondary Seal (10-15mm Edge Deletion)
              </text>

              {/* Inner Lite */}
              <rect x="432" y="45" width="38" height="175" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
              <text x="451" y="242" fill="#CBD5E1" fontSize="11" textAnchor="middle">
                #3 | #4
              </text>

              {/* Surface #3 Coating Highlight */}
              {mode === "heating-double" && (
                <>
                  <rect x="429" y="45" width="5" height="145" fill="#38BDF8" />
                  <rect x="429" y="190" width="5" height="30" fill="#F59E0B" />
                </>
              )}
            </>
          ) : (
            <>
              {/* Cavity 1 */}
              <rect x="268" y="45" width="94" height="145" fill="#0B192C" fillOpacity="0.65" />
              <text x="315" y="122" fill="#93C5FD" fontSize="11" fontWeight="700" textAnchor="middle">
                Ar 90%
              </text>
              <rect x="268" y="190" width="94" height="16" fill="#475569" />
              <rect x="268" y="206" width="94" height="14" fill="#111827" stroke="#DAA745" strokeWidth="1" />

              {/* Center Lite */}
              <rect x="362" y="45" width="30" height="175" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
              <text x="377" y="242" fill="#CBD5E1" fontSize="11" textAnchor="middle">
                #3 | #4
              </text>

              {/* Cavity 2 */}
              <rect x="392" y="45" width="94" height="145" fill="#0B192C" fillOpacity="0.65" />
              <text x="439" y="122" fill="#93C5FD" fontSize="11" fontWeight="700" textAnchor="middle">
                Ar 90%
              </text>
              <rect x="392" y="190" width="94" height="16" fill="#475569" />
              <rect x="392" y="206" width="94" height="14" fill="#111827" stroke="#DAA745" strokeWidth="1" />

              {/* Inner Lite */}
              <rect x="486" y="45" width="34" height="175" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
              <text x="503" y="242" fill="#CBD5E1" fontSize="11" textAnchor="middle">
                #5 | #6
              </text>
              {/* Surface #5 Coating */}
              <rect x="483" y="45" width="5" height="145" fill="#38BDF8" />
              <rect x="483" y="190" width="5" height="30" fill="#F59E0B" />
            </>
          )}

          {/* Solar Rays (Exterior -> Glass) */}
          <line x1="60" y1="80" x2="225" y2="80" stroke="#FBBF24" strokeWidth="3" />
          <polygon points="225,75 235,80 225,85" fill="#FBBF24" />
          <text x="60" y="70" fill="#FBBF24" fontSize="11">
            Visible Light + Solar IR
          </text>

          {/* Reflected Solar IR */}
          <line x1="225" y1="108" x2="90" y2="128" stroke="#F87171" strokeWidth="2.5" strokeDasharray="5,4" />
          <polygon points="94,122 82,129 96,133" fill="#F87171" />
          <text x="60" y="148" fill="#F87171" fontSize="11">
            {mode === "heating-double" ? "Moderate IR Reflection" : "High Solar IR Rejected"}
          </text>

          {/* Transmitted Daylight */}
          <line x1="530" y1="85" x2="680" y2="85" stroke="#34D399" strokeWidth="2.5" />
          <polygon points="680,80 692,85 680,90" fill="#34D399" />
          <text x="555" y="73" fill="#34D399" fontSize="11">
            Natural Daylight (VLT)
          </text>

          {/* Interior Longwave Heat Retained */}
          <line x1="680" y1="145" x2="545" y2="145" stroke="#60A5FA" strokeWidth="2" strokeDasharray="4,3" />
          <line x1="545" y1="158" x2="670" y2="168" stroke="#60A5FA" strokeWidth="2" />
          <polygon points="668,163 680,169 667,173" fill="#60A5FA" />
          <text x="555" y="186" fill="#93C5FD" fontSize="10">
            Room Longwave IR Reflected
          </text>
        </svg>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 mt-4 text-xs">
        <div className="rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 p-3">
          <div className="text-[#8B95A5]">Best Climate Fit</div>
          <div className="text-[#F2F0ED] font-semibold mt-1">{cur.climate}</div>
        </div>
        <div className="rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 p-3">
          <div className="text-[#8B95A5]">Typical Thermal Targets</div>
          <div className="text-[#DAA745] font-bold mt-1">
            SHGC {cur.shgc} | Ug {cur.ug}
          </div>
        </div>
        <div className="rounded-lg bg-[#1C1F26] border border-[#3A4250]/60 p-3">
          <div className="text-[#8B95A5]">Engineering Verdict</div>
          <div className="text-[#C5CCD6] mt-1">{cur.note}</div>
        </div>
      </div>
    </div>
  );
}
