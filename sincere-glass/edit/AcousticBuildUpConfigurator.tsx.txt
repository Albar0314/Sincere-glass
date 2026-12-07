"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type NoiseScenario = "urban_road" | "airport_rail" | "hotel_facade" | "office_partition";
type AssemblyMode = "mono_laminated" | "acoustic_igu";
type InterlayerType = "acoustic_pvb_076" | "acoustic_pvb_152" | "standard_pvb_152" | "sgp_152";
type PaneSymmetry = "symmetric" | "asymmetric";

interface ScenarioMeta {
  label: string;
  targetStc: string;
  targetOitc: string;
  dominantBand: string;
  note: string;
}

const SCENARIOS: Record<NoiseScenario, ScenarioMeta> = {
  urban_road: {
    label: "Urban Arterial / Highway",
    targetStc: "STC 38-42",
    targetOitc: "OITC 32-36",
    dominantBand: "Low-mid (125-500 Hz engine & tire rumble)",
    note: "Low-frequency traffic noise demands mass plus an asymmetric IGU cavity, not just thin laminated glass.",
  },
  airport_rail: {
    label: "Airport Flight Path / High-Speed Rail",
    targetStc: "STC 43-47+",
    targetOitc: "OITC 36-40+",
    dominantBand: "Broadband + intense low frequency (80-2000 Hz)",
    note: "Requires heavy asymmetric acoustic laminated IGU (e.g., 6+1.52aPVB+6 / 16Ar / 10mm) and airtight thermally broken frames.",
  },
  hotel_facade: {
    label: "Commercial Hotel / Hospital Facade",
    targetStc: "STC 40-44",
    targetOitc: "OITC 34-37",
    dominantBand: "Mixed traffic + siren/voice (250-2500 Hz)",
    note: "Balances night-time sleep comfort with thermal Low-E compliance; acoustic PVB eliminates the 1,600 Hz coincidence dip.",
  },
  office_partition: {
    label: "Interior Conference Room / Office",
    targetStc: "STC 38-42",
    targetOitc: "N/A (speech band)",
    dominantBand: "Human speech (500-2500 Hz)",
    note: "Monolithic acoustic laminated glass (10.76mm or 12.76mm) excels in speech privacy where double-glazed IGU frames are too deep.",
  },
};

const INTERLAYERS: Record<
  InterlayerType,
  { label: string; thicknessMm: number; stcBonus: number; oitcBonus: number; dipDamping: string; costIndex: string }
> = {
  acoustic_pvb_076: {
    label: "0.76mm Acoustic PVB (Tri-layer)",
    thicknessMm: 0.76,
    stcBonus: 3,
    oitcBonus: 2,
    dipDamping: "High (damps 1,000-2,500 Hz dip by 6-8 dB)",
    costIndex: "+18-25% vs std PVB",
  },
  acoustic_pvb_152: {
    label: "1.52mm Acoustic PVB (Heavy Duty)",
    thicknessMm: 1.52,
    stcBonus: 4,
    oitcBonus: 3,
    dipDamping: "Very High (damps coincidence dip + hurricane/balustrade retention)",
    costIndex: "+30-40% vs std PVB",
  },
  standard_pvb_152: {
    label: "1.52mm Standard Architectural PVB",
    thicknessMm: 1.52,
    stcBonus: 1,
    oitcBonus: 1,
    dipDamping: "Moderate (minor damping around 1,600 Hz)",
    costIndex: "Baseline laminated",
  },
  sgp_152: {
    label: "1.52mm SGP Structural Ionoplast",
    thicknessMm: 1.52,
    stcBonus: -1,
    oitcBonus: -1,
    dipDamping: "Low (high shear modulus couples panes rigidly - worse than acoustic PVB)",
    costIndex: "+110-160% vs std PVB",
  },
};

export default function AcousticBuildUpConfigurator() {
  const [scenario, setScenario] = useState<NoiseScenario>("hotel_facade");
  const [mode, setMode] = useState<AssemblyMode>("acoustic_igu");
  const [interlayer, setInterlayer] = useState<InterlayerType>("acoustic_pvb_076");
  const [symmetry, setSymmetry] = useState<PaneSymmetry>("asymmetric");
  const [baseThickness, setBaseThickness] = useState<number>(6);
  const [cavityMm, setCavityMm] = useState<number>(16);

  const result = useMemo(() => {
    const il = INTERLAYERS[interlayer];
    const outerPaneA = baseThickness;
    const outerPaneB = symmetry === "asymmetric" ? baseThickness : baseThickness;
    const innerIguPane = symmetry === "asymmetric" ? (baseThickness === 5 ? 8 : baseThickness === 6 ? 8 : 10) : baseThickness;

    // Total glass thickness in mm
    const totalGlassMm = mode === "mono_laminated" ? outerPaneA + outerPaneB : outerPaneA + outerPaneB + innerIguPane;
    const totalAssemblyMm =
      mode === "mono_laminated"
        ? Number((outerPaneA + il.thicknessMm + outerPaneB).toFixed(2))
        : Number((outerPaneA + il.thicknessMm + outerPaneB + cavityMm + innerIguPane).toFixed(2));

    // Weight: 2.5 kg/m2 per mm of glass + ~1.1 kg/m2 per mm of interlayer
    const weightKgM2 = Number((totalGlassMm * 2.5 + il.thicknessMm * 1.1).toFixed(1));

    // Engineering estimation model aligned with ASTM E90 / EN ISO 10140 glass lab ranges
    let stc = 32;
    let oitc = 28;

    if (mode === "mono_laminated") {
      // Base monolithic laminated glass
      if (baseThickness === 5) {
        stc = 35;
        oitc = 30;
      } else if (baseThickness === 6) {
        stc = 36;
        oitc = 31;
      } else {
        stc = 38;
        oitc = 33;
      }
      if (symmetry === "asymmetric") {
        stc += 1;
      }
      stc += il.stcBonus;
      oitc += il.oitcBonus;
    } else {
      // Acoustic Laminated IGU
      if (baseThickness === 5) {
        stc = 38;
        oitc = 31;
      } else if (baseThickness === 6) {
        stc = 40;
        oitc = 33;
      } else {
        stc = 42;
        oitc = 35;
      }
      if (symmetry === "asymmetric") {
        stc += 2;
        oitc += 2;
      }
      if (cavityMm >= 16) {
        stc += 2;
        oitc += 2;
      } else if (cavityMm >= 12) {
        stc += 1;
        oitc += 1;
      }
      stc += il.stcBonus;
      oitc += il.oitcBonus;
    }

    // Clamp to realistic architectural glazing bounds
    stc = Math.min(48, Math.max(33, stc));
    oitc = Math.min(41, Math.max(27, oitc));

    // Approximate European Rw (C; Ctr)
    const rw = stc;
    const cTerm = mode === "acoustic_igu" ? -2 : -1;
    const ctrTerm = mode === "acoustic_igu" ? (cavityMm >= 16 ? -5 : -6) : -4;

    const specCode =
      mode === "mono_laminated"
        ? `${outerPaneA}mm + ${il.thicknessMm}mm ${
            interlayer.startsWith("acoustic") ? "Acoustic PVB" : interlayer === "sgp_152" ? "SGP" : "Std PVB"
          } + ${symmetry === "asymmetric" ? outerPaneB + 2 : outerPaneB}mm`
        : `${outerPaneA}mm + ${il.thicknessMm}mm ${
            interlayer.startsWith("acoustic") ? "Acoustic PVB" : interlayer === "sgp_152" ? "SGP" : "Std PVB"
          } + ${outerPaneB}mm / ${cavityMm}mm Argon / ${innerIguPane}mm`;

    // Fit verdict against scenario
    let verdict: "optimal" | "acceptable" | "under_spec" = "acceptable";
    if (scenario === "airport_rail") {
      verdict = stc >= 44 && oitc >= 36 ? "optimal" : stc >= 41 ? "acceptable" : "under_spec";
    } else if (scenario === "hotel_facade") {
      verdict = stc >= 41 && oitc >= 34 ? "optimal" : stc >= 38 ? "acceptable" : "under_spec";
    } else if (scenario === "urban_road") {
      verdict = stc >= 39 && oitc >= 32 ? "optimal" : stc >= 36 ? "acceptable" : "under_spec";
    } else {
      verdict = stc >= 38 ? "optimal" : stc >= 35 ? "acceptable" : "under_spec";
    }

    return {
      stc,
      oitc,
      rw,
      cTerm,
      ctrTerm,
      weightKgM2,
      totalAssemblyMm,
      specCode,
      verdict,
      il,
    };
  }, [scenario, mode, interlayer, symmetry, baseThickness, cavityMm]);

  const quoteHref = `/contact?subject=${encodeURIComponent(
    `Acoustic Glass RFQ: ${result.specCode} (Est. STC ${result.stc} / OITC ${result.oitc})`
  )}`;

  return (
    <div className="my-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900">
            Interactive Engineering Tool
          </span>
          <h3 className="mt-2 text-xl font-bold text-slate-900">
            Acoustic Laminated Glass Build-Up &amp; STC/OITC Estimator
          </h3>
        </div>
        <div className="text-right text-xs text-slate-500">
          Reference: ASTM E90 / ASTM E1332 / ISO 717-1
        </div>
      </div>

      {/* Scenario selector */}
      <div className="mb-6">
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600">
          1. Select Project Noise Environment
        </label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(SCENARIOS) as NoiseScenario[]).map((key) => {
            const active = scenario === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setScenario(key);
                  if (key === "office_partition") {
                    setMode("mono_laminated");
                  } else {
                    setMode("acoustic_igu");
                  }
                }}
                className={`rounded-xl border p-3 text-left transition-all ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                }`}
              >
                <div className="text-sm font-semibold">{SCENARIOS[key].label}</div>
                <div className={`mt-1 text-xs ${active ? "text-amber-300" : "text-slate-500"}`}>
                  Target: {SCENARIOS[key].targetStc}
                </div>
              </button>
            );
          })}
        </div>
        <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
          <strong>Dominant Noise Band:</strong> {SCENARIOS[scenario].dominantBand} - {SCENARIOS[scenario].note}
        </p>
      </div>

      {/* Controls grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
              2. Glazing Architecture
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode("mono_laminated")}
                className={`rounded-lg border px-3 py-2 text-sm font-medium ${
                  mode === "mono_laminated"
                    ? "border-amber-600 bg-amber-50 text-amber-950"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                Monolithic Laminated
              </button>
              <button
                type="button"
                onClick={() => setMode("acoustic_igu")}
                className={`rounded-lg border px-3 py-2 text-sm font-medium ${
                  mode === "acoustic_igu"
                    ? "border-amber-600 bg-amber-50 text-amber-950"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                Acoustic Laminated IGU
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
              3. Interlayer Film Chemistry
            </label>
            <select
              value={interlayer}
              onChange={(e) => setInterlayer(e.target.value as InterlayerType)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            >
              {(Object.keys(INTERLAYERS) as InterlayerType[]).map((k) => (
                <option key={k} value={k}>
                  {INTERLAYERS[k].label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-slate-500">{result.il.dipDamping}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                4. Laminated Lite Gauge
              </label>
              <div className="flex gap-1.5">
                {[5, 6, 8].map((mm) => (
                  <button
                    key={mm}
                    type="button"
                    onClick={() => setBaseThickness(mm)}
                    className={`flex-1 rounded-lg border py-2 text-sm font-semibold ${
                      baseThickness === mm
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {mm}+{mm}mm
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                5. Pane Symmetry
              </label>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setSymmetry("symmetric")}
                  className={`flex-1 rounded-lg border py-2 text-xs font-semibold ${
                    symmetry === "symmetric"
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  Symmetric
                </button>
                <button
                  type="button"
                  onClick={() => setSymmetry("asymmetric")}
                  className={`flex-1 rounded-lg border py-2 text-xs font-semibold ${
                    symmetry === "asymmetric"
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  Asymmetric
                </button>
              </div>
            </div>
          </div>

          {mode === "acoustic_igu" && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                6. Insulated Cavity Width (Argon 90%)
              </label>
              <div className="flex gap-2">
                {[9, 12, 16, 20].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCavityMm(c)}
                    className={`flex-1 rounded-lg border py-1.5 text-sm font-semibold ${
                      cavityMm === c
                        ? "border-amber-600 bg-amber-50 text-amber-950"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {c}mm
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Output Panel */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 p-5 text-white">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Estimated Glazing Performance
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  result.verdict === "optimal"
                    ? "bg-emerald-500/20 text-emerald-300"
                    : result.verdict === "acceptable"
                    ? "bg-amber-500/20 text-amber-300"
                    : "bg-rose-500/20 text-rose-300"
                }`}
              >
                {result.verdict === "optimal"
                  ? "Optimal Match"
                  : result.verdict === "acceptable"
                  ? "Borderline / Verify"
                  : "Under-Spec for Target"}
              </span>
            </div>

            <div className="mt-3 rounded-lg bg-slate-800/90 px-3 py-2 font-mono text-sm text-amber-300">
              {result.specCode}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-slate-800/70 p-3">
                <div className="text-xs text-slate-400">Est. STC</div>
                <div className="mt-1 text-2xl font-bold text-white">{result.stc}</div>
                <div className="text-[11px] text-slate-400">ASTM E413</div>
              </div>
              <div className="rounded-lg bg-slate-800/70 p-3">
                <div className="text-xs text-slate-400">Est. OITC</div>
                <div className="mt-1 text-2xl font-bold text-amber-400">{result.oitc}</div>
                <div className="text-[11px] text-slate-400">ASTM E1332</div>
              </div>
              <div className="rounded-lg bg-slate-800/70 p-3">
                <div className="text-xs text-slate-400">Est. Rw (C;Ctr)</div>
                <div className="mt-1 text-lg font-bold text-white">
                  {result.rw} ({result.cTerm};{result.ctrTerm})
                </div>
                <div className="text-[11px] text-slate-400">ISO 717-1</div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-300">
              <div className="rounded bg-slate-800/50 px-3 py-2">
                <span className="text-slate-400">Assembly Depth:</span>{" "}
                <strong className="text-white">{result.totalAssemblyMm} mm</strong>
              </div>
              <div className="rounded bg-slate-800/50 px-3 py-2">
                <span className="text-slate-400">Glass Weight:</span>{" "}
                <strong className="text-white">{result.weightKgM2} kg/m2</strong>
              </div>
            </div>

            {interlayer === "sgp_152" && (
              <div className="mt-3 rounded-lg border border-rose-500/40 bg-rose-950/50 p-2.5 text-xs text-rose-200">
                <strong>Engineering Warning:</strong> SGP ionoplast is ~100x stiffer than PVB, which acoustically couples both glass panes and reduces damping in the 1,000-2,500 Hz band compared with acoustic PVB.
              </div>
            )}
          </div>

          <div className="mt-5 border-t border-slate-800 pt-4">
            <Link
              href={quoteHref}
              className="block w-full rounded-lg bg-amber-500 px-4 py-2.5 text-center text-sm font-bold text-slate-950 transition hover:bg-amber-400"
            >
              Request Wuhan Factory Quote for {result.specCode}
            </Link>
            <p className="mt-2 text-[11px] text-slate-400">
              Center-of-glass estimates only. Installed wall STC typically measures 3-5 dB lower depending on frame air infiltration and perimeter caulking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
