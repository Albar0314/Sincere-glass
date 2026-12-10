"use client";

import { useMemo, useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

type AppType =
  | "interior-partition"
  | "skylight-canopy"
  | "balustrade-guard"
  | "facade-hurricane"
  | "glass-floor";

type InterlayerKey = "pvb" | "eva" | "sgp";

interface BuildUpRecommendation {
  code: string;
  glassPlies: number[];
  interlayerMm: number;
  totalMm: number;
  effectiveStiffnessRatio: number;
  codeStandard: string;
  moqNote: string;
  leadDays: string;
  fobBand: string;
  rationale: string;
}

const APP_META: Record<AppType, { label: string; shortTag: string; exposedEdgeRisk: boolean }> = {
  "interior-partition": {
    label: "Interior Partition / Acoustic Office Wall",
    shortTag: "6.38 - 12.76 mm",
    exposedEdgeRisk: false,
  },
  "skylight-canopy": {
    label: "Overhead Skylight / Entrance Canopy",
    shortTag: "10.76 - 17.52 mm",
    exposedEdgeRisk: true,
  },
  "balustrade-guard": {
    label: "Frameless Glass Balustrade / Guardrail",
    shortTag: "13.52 - 21.52 mm",
    exposedEdgeRisk: true,
  },
  "facade-hurricane": {
    label: "Curtain Wall / Wind & Impact Facade",
    shortTag: "11.52 - 17.52 mm",
    exposedEdgeRisk: false,
  },
  "glass-floor": {
    label: "Walkable Glass Floor / Stair Tread (3-Ply)",
    shortTag: "25.52 - 33.04 mm",
    exposedEdgeRisk: true,
  },
};

const INTERLAYER_META: Record<
  InterlayerKey,
  { label: string; shortName: string; shearFactor: number; moistureGrade: string }
> = {
  pvb: {
    label: "PVB (Polyvinyl Butyral)",
    shortName: "PVB",
    shearFactor: 0.78,
    moistureGrade: "Framed / sealed edges recommended (hygroscopic edge risk if exposed outdoors)",
  },
  eva: {
    label: "EVA (Ethylene-Vinyl Acetate)",
    shortName: "EVA",
    shearFactor: 0.65,
    moistureGrade: "High moisture resistance (ideal for wet rooms, switchable PDLC, decorative inserts)",
  },
  sgp: {
    label: "SGP (Structural Ionoplast)",
    shortName: "SGP",
    shearFactor: 0.96,
    moistureGrade: "Superior edge stability & 100x shear rigidity vs PVB (best for exposed outdoor edges)",
  },
};

export default function LaminatedThicknessCalculator() {
  const [appType, setAppType] = useState<AppType>("balustrade-guard");
  const [interlayer, setInterlayer] = useState<InterlayerKey>("sgp");
  const [widthMm, setWidthMm] = useState<number>(1200);
  const [heightMm, setHeightMm] = useState<number>(1100);
  const [highLoad, setHighLoad] = useState<boolean>(false);
  const { openQuote } = useQuote();

  const calc = useMemo(() => {
    const areaM2 = (widthMm / 1000) * (heightMm / 1000);
    const maxDim = Math.max(widthMm, heightMm);
    const isLarge = areaM2 > 2.8 || maxDim > 2600 || highLoad;
    const shearRatio = INTERLAYER_META[interlayer].shearFactor;

    let rec: BuildUpRecommendation;

    if (appType === "interior-partition") {
      if (heightMm <= 2100 && !highLoad) {
        rec = {
          code: `4 + 0.76 ${INTERLAYER_META[interlayer].shortName} + 4`,
          glassPlies: [4, 4],
          interlayerMm: 0.76,
          totalMm: 8.76,
          effectiveStiffnessRatio: shearRatio,
          codeStandard: "ASTM C1172 / EN 14449 / GB 15763.3",
          moqNote: "100 m2 Wuhan floor-stock MOQ",
          leadDays: "10 - 15 working days",
          fobBand: "$22 - $38 / m2",
          rationale:
            "For standard interior partitions under 2.1m, 8.76mm (or 6.38mm for small framed transoms) meets safety glazing impact codes while boosting speech attenuation over monolithic glass.",
        };
      } else if (!isLarge) {
        rec = {
          code: `5 + 0.76 ${INTERLAYER_META[interlayer].shortName} + 5`,
          glassPlies: [5, 5],
          interlayerMm: 0.76,
          totalMm: 10.76,
          effectiveStiffnessRatio: shearRatio,
          codeStandard: "IBC 2024 Sec 2406 / EN 12600 Class 1B1",
          moqNote: "100 m2 Wuhan floor-stock MOQ",
          leadDays: "10 - 16 working days",
          fobBand: "$28 - $46 / m2",
          rationale:
            "10.76mm laminated is the global commercial baseline for 2.4m-2.8m office partitions, fitting standard 12mm aluminum glazing channels with EPDM gaskets.",
        };
      } else {
        rec = {
          code: `6 + 1.52 ${INTERLAYER_META[interlayer].shortName} + 6`,
          glassPlies: [6, 6],
          interlayerMm: 1.52,
          totalMm: 13.52,
          effectiveStiffnessRatio: shearRatio,
          codeStandard: "IBC 2024 Sec 2406 / ASTM C1172",
          moqNote: "100 m2 Wuhan floor-stock MOQ",
          leadDays: "12 - 18 working days",
          fobBand: "$36 - $58 / m2",
          rationale:
            "Full-height partitions above 2.8m or wide frameless lobby walls require 13.52mm tempered laminated glass to limit center-span lateral flex.",
        };
      }
    } else if (appType === "skylight-canopy") {
      if (!isLarge) {
        rec = {
          code: `6T + 1.52 ${INTERLAYER_META[interlayer].shortName} + 6T`,
          glassPlies: [6, 6],
          interlayerMm: 1.52,
          totalMm: 13.52,
          effectiveStiffnessRatio: interlayer === "sgp" ? 0.96 : 0.74,
          codeStandard: "IBC 2024 Sec 2405.3 / EN 14449 / GB 15763.3",
          moqNote: "100 m2 MOQ (Heat-Strengthened or Tempered)",
          leadDays: "12 - 18 working days",
          fobBand: "$38 - $68 / m2",
          rationale:
            "Overhead glazing requires minimum 1.52mm interlayer thickness so the broken pane stays bridged across rafters without tearing free under snow or maintenance loads.",
        };
      } else {
        rec = {
          code: `8T + 1.52 ${INTERLAYER_META[interlayer].shortName} + 8T`,
          glassPlies: [8, 8],
          interlayerMm: 1.52,
          totalMm: 17.52,
          effectiveStiffnessRatio: interlayer === "sgp" ? 0.96 : 0.75,
          codeStandard: "IBC 2024 Sec 2405.3 / ASTM E1300-16",
          moqNote: "100 - 150 m2 MOQ (SGP strongly advised for point-fixed canopies)",
          leadDays: "15 - 22 working days",
          fobBand: "$52 - $92 / m2",
          rationale:
            "Point-fixed spider canopies and long-span skylights (>2.6m) need 17.52mm with SGP ionoplast to prevent sagging at elevated roof temperatures (50 C+).",
        };
      }
    } else if (appType === "balustrade-guard") {
      if (!isLarge && interlayer === "sgp") {
        rec = {
          code: "8T + 1.52 SGP + 8T",
          glassPlies: [8, 8],
          interlayerMm: 1.52,
          totalMm: 17.52,
          effectiveStiffnessRatio: 0.96,
          codeStandard: "IBC 2024 Sec 2407 / EN 1991-1-1 / AS 1288",
          moqNote: "100 m2 MOQ (Tempered + HST recommended)",
          leadDays: "15 - 22 working days",
          fobBand: "$68 - $105 / m2",
          rationale:
            "17.52mm SGP tempered laminated glass is the commercial workhorse for base-shoe cantilevered balustrades (0.74 kN/m residential to 1.5 kN/m light commercial).",
        };
      } else {
        rec = {
          code: `10T + 1.52 ${INTERLAYER_META[interlayer].shortName} + 10T`,
          glassPlies: [10, 10],
          interlayerMm: 1.52,
          totalMm: 21.52,
          effectiveStiffnessRatio: interlayer === "sgp" ? 0.97 : 0.76,
          codeStandard: "IBC 2024 Sec 2407.1.2 / EN 12600 Class 1B1",
          moqNote: "100 - 200 m2 MOQ (Tempered + EN 14179 HST)",
          leadDays: "15 - 25 working days",
          fobBand: "$72 - $125 / m2",
          rationale:
            "High-crowd commercial balconies, stadiums, or tall cantilevered guards (>1.1m) step up to 21.52mm so the panel remains standing even if both tempered lites fracture.",
        };
      }
    } else if (appType === "facade-hurricane") {
      if (!isLarge) {
        rec = {
          code: `6T + 1.52 ${INTERLAYER_META[interlayer].shortName} + 6T`,
          glassPlies: [6, 6],
          interlayerMm: 1.52,
          totalMm: 13.52,
          effectiveStiffnessRatio: shearRatio,
          codeStandard: "ASTM E1300-16 / ASTM E1886 (Wind-Borne Debris)",
          moqNote: "100 m2 MOQ (Available inside Low-E IGU)",
          leadDays: "14 - 20 working days",
          fobBand: "$38 - $70 / m2",
          rationale:
            "13.52mm tempered or heat-strengthened laminated glass forms the standard outboard lite for high-rise curtain walls and acoustic commercial facades.",
        };
      } else {
        rec = {
          code: `8T + 2.28 ${INTERLAYER_META[interlayer].shortName} + 8T`,
          glassPlies: [8, 8],
          interlayerMm: 2.28,
          totalMm: 18.28,
          effectiveStiffnessRatio: interlayer === "sgp" ? 0.97 : 0.77,
          codeStandard: "ASTM E1886 / E1996 Large Missile Impact / EN 14449",
          moqNote: "150 - 300 m2 MOQ (Up to 3.3m x 15m jumbo autoclave)",
          leadDays: "18 - 25 working days",
          fobBand: "$65 - $115 / m2",
          rationale:
            "Coastal hurricane zones and oversized >2.8m curtain wall spans require 2.28mm PVB or SGP interlayers to resist cyclic wind pressure after impact.",
        };
      }
    } else {
      rec = isLarge
        ? {
            code: `10T + 1.52 ${INTERLAYER_META[interlayer].shortName} + 10T + 1.52 ${INTERLAYER_META[interlayer].shortName} + 10T`,
            glassPlies: [10, 10, 10],
            interlayerMm: 3.04,
            totalMm: 33.04,
            effectiveStiffnessRatio: interlayer === "sgp" ? 0.95 : 0.72,
            codeStandard: "ASTM E2751 / EN 16612 (Walkable Structural Glazing)",
            moqNote: "100 - 200 m2 MOQ (Includes sacrificial anti-slip top ply)",
            leadDays: "18 - 25 working days",
            fobBand: "$115 - $195 / m2",
            rationale:
              "Commercial glass walkways and stair treads require triple-ply lamination (top sacrificial anti-slip ply + two structural load-bearing plies).",
          }
        : {
            code: `8T + 1.52 ${INTERLAYER_META[interlayer].shortName} + 8T + 1.52 ${INTERLAYER_META[interlayer].shortName} + 8T`,
            glassPlies: [8, 8, 8],
            interlayerMm: 3.04,
            totalMm: 27.04,
            effectiveStiffnessRatio: interlayer === "sgp" ? 0.95 : 0.72,
            codeStandard: "ASTM E2751 / EN 16612",
            moqNote: "100 - 200 m2 MOQ (Custom CNC + ceramic frit anti-slip)",
            leadDays: "18 - 25 working days",
            fobBand: "$95 - $165 / m2",
            rationale:
              "27.04mm triple-ply tempered laminated glass supports residential and boutique commercial stair treads up to ~1.2m clear span with full redundancy.",
          };
    }

    const totalGlassMm = rec.glassPlies.reduce((acc, g) => acc + g, 0);
    const weightPerM2 = Number((totalGlassMm * 2.5 + rec.interlayerMm * 1.1).toFixed(1));
    const panelWeightKg = Number((weightPerM2 * areaM2).toFixed(1));
    const equivMonoMm = Number((totalGlassMm * rec.effectiveStiffnessRatio).toFixed(1));

    const warnings: string[] = [];
    if (APP_META[appType].exposedEdgeRisk && interlayer === "pvb") {
      warnings.push(
        "Moisture Warning: Standard PVB absorbs moisture at unsealed exterior edges and can delaminate within 2-5 years. Specify SGP ionoplast or sealed cap glazing for exposed outdoor edges."
      );
    }
    if (
      (appType === "balustrade-guard" || appType === "glass-floor" || appType === "facade-hurricane") &&
      interlayer === "eva"
    ) {
      warnings.push(
        "Structural Warning: EVA has lower shear modulus and long-term creep resistance than SGP and lacks broad ASTM/IBC structural balustrade approvals. Upgrade to SGP (or heavy architectural PVB inside full frames)."
      );
    }
    if (widthMm > 3300 || heightMm > 15000) {
      warnings.push(
        "Size Envelope Warning: Standard jumbo autoclave limit is 3,300 mm x 15,000 mm. Rotate panel orientation or split into modular bays."
      );
    }

    return {
      rec,
      areaM2: Number(areaM2.toFixed(2)),
      totalGlassMm,
      weightPerM2,
      panelWeightKg,
      equivMonoMm,
      warnings,
    };
  }, [appType, interlayer, widthMm, heightMm, highLoad]);

  const handleRequestQuote = () => {
    const details = [
      `Recommended Laminated Spec: ${calc.rec.totalMm}mm (${calc.rec.code})`,
      `Application: ${APP_META[appType].label}`,
      `Interlayer: ${INTERLAYER_META[interlayer].label}`,
      `Panel Size: ${widthMm}mm x ${heightMm}mm (${calc.areaM2} m2, ~${calc.panelWeightKg} kg/panel)`,
      `Code Target: ${calc.rec.codeStandard}`,
    ].join(" | ");
    openQuote("Laminated Glass", details);
  };

  return (
    <div className="my-10 rounded-2xl border border-[#3A4250]/60 bg-[#1C1F26] p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#3A4250]/40 pb-4">
        <div>
          <span className="inline-block rounded-full bg-[#DAA745]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Interactive Specifier Tool (6.38mm - 33.04mm)
          </span>
          <h3 className="mt-2 text-xl font-bold text-[#F2F0ED] m-0">
            Laminated Glass Thickness, Weight &amp; Interlayer Calculator
          </h3>
        </div>
        <div className="text-xs text-[#8B95A5]">
          Ref: ASTM C1172 / ASTM E1300 / EN 14449 / GB 15763.3
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <label
              htmlFor="lami-app-select"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8B95A5]"
            >
              1. Glazing Application
            </label>
            <select
              id="lami-app-select"
              value={appType}
              onChange={(e) => setAppType(e.target.value as AppType)}
              className="w-full rounded-lg border border-[#3A4250]/70 bg-[#111419] px-3.5 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none"
            >
              {(Object.keys(APP_META) as AppType[]).map((key) => (
                <option key={key} value={key}>
                  {APP_META[key].label} ({APP_META[key].shortTag})
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
              2. Interlayer Chemistry (PVB vs. EVA vs. SGP)
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {(Object.keys(INTERLAYER_META) as InterlayerKey[]).map((key) => {
                const active = interlayer === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setInterlayer(key)}
                    aria-pressed={active}
                    className={
                      "rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition " +
                      (active
                        ? "border-[#DAA745] bg-[#DAA745] text-[#1C1F26]"
                        : "border-[#3A4250]/60 bg-[#111419] text-[#F2F0ED] hover:border-[#DAA745]/60")
                    }
                  >
                    {INTERLAYER_META[key].label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-[#8B95A5] m-0">
              {INTERLAYER_META[interlayer].moistureGrade}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-1.5 flex justify-between text-xs">
                <label htmlFor="lami-width" className="uppercase tracking-wider text-[#8B95A5]">
                  3. Panel Width (mm)
                </label>
                <span className="font-mono font-semibold text-[#F2F0ED]">{widthMm} mm</span>
              </div>
              <input
                id="lami-width"
                type="range"
                min={600}
                max={3300}
                step={100}
                value={widthMm}
                onChange={(e) => setWidthMm(Number(e.target.value))}
                className="w-full accent-[#DAA745]"
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-xs">
                <label htmlFor="lami-height" className="uppercase tracking-wider text-[#8B95A5]">
                  4. Panel Height / Span (mm)
                </label>
                <span className="font-mono font-semibold text-[#F2F0ED]">{heightMm} mm</span>
              </div>
              <input
                id="lami-height"
                type="range"
                min={800}
                max={4500}
                step={100}
                value={heightMm}
                onChange={(e) => setHeightMm(Number(e.target.value))}
                className="w-full accent-[#DAA745]"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#3A4250]/50 bg-[#111419] p-3.5">
            <input
              type="checkbox"
              checked={highLoad}
              onChange={(e) => setHighLoad(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#DAA745]"
            />
            <div className="text-xs">
              <div className="font-semibold text-[#F2F0ED]">
                Heavy Wind (&gt;2.0 kPa), Commercial Crowd Load (1.5 kN/m), or Point-Fixed Hardware
              </div>
              <div className="mt-0.5 text-[#8B95A5]">
                Steps up one laminated gauge and boosts interlayer thickness for post-breakage safety.
              </div>
            </div>
          </label>

          <p className="rounded-xl bg-[#111419] p-3.5 text-xs leading-relaxed text-[#8B95A5] m-0">
            <strong className="text-[#F2F0ED]">Engineering Rationale:</strong> {calc.rec.rationale}
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#DAA745]/45 bg-[#111419] p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="border-b border-[#3A4250]/40 pb-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#DAA745]">
                Recommended Laminated Build-Up
              </div>
              <div className="mt-1 text-3xl font-extrabold text-[#F2F0ED]">
                {calc.rec.totalMm} mm
              </div>
              <div className="mt-1 inline-block rounded bg-[#1C1F26] px-2.5 py-1 font-mono text-xs text-[#DAA745]">
                {calc.rec.code}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg bg-[#1C1F26] p-3">
                <div className="text-[#8B95A5]">Glass + Film Weight</div>
                <div className="mt-0.5 font-mono text-sm font-bold text-[#F2F0ED]">
                  {calc.weightPerM2} kg/m2
                </div>
              </div>
              <div className="rounded-lg bg-[#1C1F26] p-3">
                <div className="text-[#8B95A5]">Est. Panel Weight</div>
                <div className="mt-0.5 font-mono text-sm font-bold text-[#F2F0ED]">
                  {calc.panelWeightKg} kg ({calc.areaM2} m2)
                </div>
              </div>
              <div className="rounded-lg bg-[#1C1F26] p-3">
                <div className="text-[#8B95A5]">Eff. Monolithic Equiv.</div>
                <div className="mt-0.5 font-mono text-sm font-bold text-[#DAA745]">
                  ~{calc.equivMonoMm} mm
                </div>
              </div>
              <div className="rounded-lg bg-[#1C1F26] p-3">
                <div className="text-[#8B95A5]">Indicative FOB Wuhan</div>
                <div className="mt-0.5 font-mono text-sm font-bold text-[#F2F0ED]">
                  {calc.rec.fobBand}
                </div>
              </div>
            </div>

            <div className="space-y-1 text-xs text-[#8B95A5]">
              <div>
                <strong className="text-[#F2F0ED]">Standards:</strong> {calc.rec.codeStandard}
              </div>
              <div>
                <strong className="text-[#F2F0ED]">Wuhan MOQ:</strong> {calc.rec.moqNote}
              </div>
              <div>
                <strong className="text-[#F2F0ED]">Cycle Time:</strong> {calc.rec.leadDays}
              </div>
            </div>

            {calc.warnings.length > 0 && (
              <div className="space-y-2">
                {calc.warnings.map((w, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-rose-500/40 bg-rose-950/40 p-2.5 text-xs text-rose-200"
                  >
                    {w}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-[#3A4250]/40">
            <button
              type="button"
              onClick={handleRequestQuote}
              className="w-full rounded-lg bg-[#DAA745] px-4 py-3 text-sm font-bold text-[#1C1F26] transition hover:bg-[#e5b85c]"
            >
              Get Wuhan Factory Quote for {calc.rec.totalMm}mm ({calc.rec.code})
            </button>
            <p className="mt-2 text-[11px] text-[#8B95A5] m-0">
              Preliminary engineering guidance only; final structural glass thickness must be verified by a licensed facade engineer under ASTM E1300 / EN 16612.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
