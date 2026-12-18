"use client";

import { useState } from "react";

type Mode = "soft-hot" | "soft-cold" | "hard-mono";

export default function HardVsSoftStackSVG() {
  const [mode, setMode] = useState<Mode>("soft-hot");

  return (
    <div className="my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1C1F26] p-5 sm:p-6 text-[#F2F0ED]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] m-0">
            Cross-Section &amp; Edge-Deletion Anatomy
          </p>
          <h3 className="text-base sm:text-lg font-bold text-[#F2F0ED] mt-1 mb-0">
            Interactive Coating Layer, Surface Position &amp; Seal Diagram
          </h3>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Low-E coating stack modes">
          {[
            { id: "soft-hot" as Mode, label: "Soft-Coat IGU (#2 Hot Climate)" },
            { id: "soft-cold" as Mode, label: "Soft-Coat IGU (#3 Cold Climate)" },
            { id: "hard-mono" as Mode, label: "Hard-Coat Pyrolytic (Mono)" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => setMode(tab.id)}
              className={
                "px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer " +
                (mode === tab.id
                  ? "bg-[#DAA745] text-[#1C1F26] border-[#DAA745]"
                  : "bg-[#13161C] text-[#CBD5E1] border-[#3A4250] hover:border-[#DAA745]/60")
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl bg-[#13161C] border border-[#3A4250]/50 p-3">
        <svg
          viewBox="0 0 760 320"
          className="w-full h-auto min-w-[540px]"
          role="img"
          aria-label="Cross section comparing hard-coat pyrolytic Low-E glass and soft-coat sputtered Low-E insulated glass unit with edge deletion"
        >
          {/* Exterior / Interior Labels */}
          <text x="55" y="26" fill="#DAA745" fontSize="12" fontWeight="700">
            EXTERIOR (SUN / HEAT)
          </text>
          <text x="565" y="26" fill="#94A3B8" fontSize="12" fontWeight="700">
            INTERIOR (OCCUPIED ROOM)
          </text>

          {/* Sun rays on left */}
          <line x1="45" y1="95" x2="175" y2="95" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 4" />
          <polygon points="175,89 187,95 175,101" fill="#F59E0B" />
          <text x="45" y="84" fill="#FBBF24" fontSize="11" fontWeight="600">
            Solar IR + Daylight
          </text>

          {mode === "hard-mono" ? (
            <>
              {/* Monolithic Hard-Coat Pane */}
              <rect x="260" y="55" width="38" height="200" rx="3" fill="#2A3B4C" stroke="#64748B" strokeWidth="2" />
              {/* Fused SnO2 Pyrolytic Layer on Surface #2 */}
              <rect x="296" y="55" width="6" height="200" fill="#F59E0B" />

              {/* Surface labels */}
              <text x="242" y="274" fill="#94A3B8" fontSize="11">#1</text>
              <text x="294" y="274" fill="#FBBF24" fontSize="11" fontWeight="700">#2 SnO2</text>

              {/* Reflected IR arrow (moderate) */}
              <line x1="255" y1="130" x2="145" y2="130" stroke="#F97316" strokeWidth="2" />
              <polygon points="145,125 135,130 145,135" fill="#F97316" />
              <text x="65" y="148" fill="#FB923C" fontSize="11">Moderate IR reflection (e = 0.15-0.20)</text>

              {/* Transmitted heat arrow (high SHGC) */}
              <line x1="312" y1="110" x2="540" y2="110" stroke="#F87171" strokeWidth="3" />
              <polygon points="540,104 552,110 540,116" fill="#F87171" />
              <text x="335" y="98" fill="#FCA5A5" fontSize="11" fontWeight="600">
                High solar gain transmitted (SHGC 0.65-0.72)
              </text>

              {/* Exposed durability callout */}
              <rect x="360" y="155" width="355" height="92" rx="8" fill="#1C2330" stroke="#F59E0B" strokeWidth="1.2" />
              <text x="376" y="178" fill="#FBBF24" fontSize="12" fontWeight="700">
                Pyrolytic Tin Oxide (SnO2) Fused at 600C+
              </text>
              <text x="376" y="198" fill="#CBD5E1" fontSize="11">
                - Chemically bonded into float glass surface on the tin bath
              </text>
              <text x="376" y="216" fill="#CBD5E1" fontSize="11">
                - Zero edge deletion required; survives open-air humidity
              </text>
              <text x="376" y="234" fill="#CBD5E1" fontSize="11">
                - Ideal for single-pane retrofits, NOT hot-climate facades
              </text>
            </>
          ) : (
            <>
              {/* Outer Pane */}
              <rect x="200" y="50" width="32" height="215" rx="2" fill="#2A3B4C" stroke="#64748B" strokeWidth="1.8" />
              {/* Inner Pane */}
              <rect x="330" y="50" width="32" height="215" rx="2" fill="#2A3B4C" stroke="#64748B" strokeWidth="1.8" />

              {/* Argon Cavity */}
              <rect x="232" y="50" width="98" height="162" fill="#0F1D2E" opacity="0.8" />
              <text x="247" y="125" fill="#38BDF8" fontSize="11" fontWeight="700">
                90%+ Argon
              </text>
              <text x="249" y="141" fill="#7DD3FC" fontSize="10">
                12-16mm Gap
              </text>

              {/* Warm-Edge Spacer + Desiccant */}
              <rect x="234" y="212" width="94" height="26" fill="#475569" stroke="#94A3B8" strokeWidth="1.2" />
              <text x="248" y="229" fill="#F8FAFC" fontSize="10" fontWeight="600">
                Spacer + Beads
              </text>

              {/* Primary PIB Seal */}
              <rect x="232" y="215" width="4" height="20" fill="#111827" />
              <rect x="326" y="215" width="4" height="20" fill="#111827" />

              {/* Secondary Silicone Seal */}
              <rect x="232" y="238" width="98" height="27" fill="#090D12" stroke="#334155" strokeWidth="1" />
              <text x="243" y="255" fill="#94A3B8" fontSize="10">
                Silicone Seal #2
              </text>

              {/* Soft-coat silver layer (STOPPED 12-15mm ABOVE EDGE = EDGE DELETION) */}
              {mode === "soft-hot" ? (
                <>
                  <rect x="230" y="50" width="4" height="160" fill="#38BDF8" />
                  {/* Highlight Edge Deletion Zone */}
                  <rect x="228" y="210" width="8" height="55" fill="#EF4444" opacity="0.35" stroke="#EF4444" strokeDasharray="3 2" />
                  <text x="224" y="284" fill="#38BDF8" fontSize="11" fontWeight="700">#2 Ag</text>
                  <text x="326" y="284" fill="#94A3B8" fontSize="11">#3</text>
                  {/* Strong outward solar reflection */}
                  <line x1="196" y1="128" x2="88" y2="128" stroke="#38BDF8" strokeWidth="3" />
                  <polygon points="88,122 76,128 88,134" fill="#38BDF8" />
                  <text x="45" y="148" fill="#7DD3FC" fontSize="11" fontWeight="600">
                    Blocks 68-80% solar heat
                  </text>
                  {/* Small transmitted arrow */}
                  <line x1="368" y1="100" x2="460" y2="100" stroke="#34D399" strokeWidth="2.2" />
                  <polygon points="460,95 470,100 460,105" fill="#34D399" />
                  <text x="372" y="88" fill="#6EE7B7" fontSize="11" fontWeight="600">
                    Cool daylight (SHGC 0.20-0.32)
                  </text>
                </>
              ) : (
                <>
                  <rect x="328" y="50" width="4" height="160" fill="#A855F7" />
                  {/* Highlight Edge Deletion Zone */}
                  <rect x="326" y="210" width="8" height="55" fill="#EF4444" opacity="0.35" stroke="#EF4444" strokeDasharray="3 2" />
                  <text x="224" y="284" fill="#94A3B8" fontSize="11">#2</text>
                  <text x="322" y="284" fill="#C084FC" fontSize="11" fontWeight="700">#3 Ag</text>
                  {/* Indoor heat reflected back inside */}
                  <line x1="510" y1="125" x2="375" y2="125" stroke="#FB7185" strokeWidth="2.5" strokeDasharray="5 3" />
                  <line x1="375" y1="145" x2="505" y2="145" stroke="#C084FC" strokeWidth="2.5" />
                  <polygon points="505,140 515,145 505,150" fill="#C084FC" />
                  <text x="376" y="116" fill="#FDA4AF" fontSize="11" fontWeight="600">
                    Retains winter indoor heat (Surface #3)
                  </text>
                </>
              )}

              {/* Surface numbers #1 and #4 */}
              <text x="195" y="284" fill="#94A3B8" fontSize="11">#1</text>
              <text x="357" y="284" fill="#94A3B8" fontSize="11">#4</text>

              {/* Edge Deletion Callout Box */}
              <line x1="336" y1="236" x2="408" y2="236" stroke="#EF4444" strokeWidth="1.5" />
              <rect x="408" y="175" width="322" height="98" rx="8" fill="#1C2330" stroke="#EF4444" strokeWidth="1.3" />
              <text x="422" y="196" fill="#FCA5A5" fontSize="12" fontWeight="700">
                10-15 mm CNC Edge Deletion Zone
              </text>
              <text x="422" y="215" fill="#CBD5E1" fontSize="11">
                - Silver layers stripped cleanly before PIB &amp; silicone bonding
              </text>
              <text x="422" y="233" fill="#CBD5E1" fontSize="11">
                - Prevents capillary moisture wicking &amp; perimeter blackening
              </text>
              <text x="422" y="251" fill="#CBD5E1" fontSize="11">
                - Sealed glass-to-sealant bond per EN 1279 / GB/T 11944
              </text>
            </>
          )}
        </svg>
      </div>

      <p className="mt-3 text-xs text-[#8B95A5] m-0">
        {mode === "soft-hot"
          ? "Hot-climate standard (Dubai, Riyadh, Singapore, Manila, coastal LATAM): Place double-silver or triple-silver soft-coat Low-E on Surface #2 with 10-15 mm perimeter edge deletion."
          : mode === "soft-cold"
          ? "Heating-dominated / high-altitude climates: Placing single-silver soft-coat on Surface #3 reflects indoor long-wave heat back inside while admitting slightly more passive winter sun."
          : "Pyrolytic hard-coat Low-E is the only coating structurally able to survive open-air exposure without an IGU cavity, making it suitable for storm doors and interior partitions."}
      </p>
    </div>
  );
}
