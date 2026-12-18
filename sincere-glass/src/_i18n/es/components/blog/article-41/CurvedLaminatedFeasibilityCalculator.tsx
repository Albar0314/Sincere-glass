"use client";

import React, { useMemo, useState } from "react";
import { useQuote } from "@/lib/QuoteContext";
type PlyThickness = 6 | 8 | 10 | 12 | 15;
type InterlayerKey = "pvb_152" | "pvb_228" | "sgp_152" | "eva_152";
type RegionScenario = "middle_east" | "southeast_asia" | "latam";
interface PlySpec {
  mm: PlyThickness;
  rMin: number;
  maxArc: number;
  maxHeight: number;
  baseFobPerM2: number;
}
const PLY_SPECS: Record<PlyThickness, PlySpec> = {
  6: {
    mm: 6,
    rMin: 500,
    maxArc: 2400,
    maxHeight: 2600,
    baseFobPerM2: 78
  },
  8: {
    mm: 8,
    rMin: 650,
    maxArc: 2700,
    maxHeight: 2600,
    baseFobPerM2: 96
  },
  10: {
    mm: 10,
    rMin: 850,
    maxArc: 3000,
    maxHeight: 2600,
    baseFobPerM2: 118
  },
  12: {
    mm: 12,
    rMin: 1100,
    maxArc: 3000,
    maxHeight: 2600,
    baseFobPerM2: 146
  },
  15: {
    mm: 15,
    rMin: 1600,
    maxArc: 3000,
    maxHeight: 2600,
    baseFobPerM2: 198
  }
};
const INTERLAYERS: Record<InterlayerKey, {
  label: string;
  mm: number;
  upliftPct: number;
  note: string;
}> = {
  pvb_152: {
    label: "PVB (polivinil butiral) estándar de 1.52 mm",
    mm: 1.52,
    upliftPct: 0,
    note: "Referencia para radios moderados (R >= 1,200 mm) y acristalamiento enmarcado."
  },
  pvb_228: {
    label: "PVB (polivinil butiral) reforzado de 2.28 mm",
    mm: 2.28,
    upliftPct: 10,
    note: "Recomendado cerca de Rmin para absorber la holgura de +/-1.5 mm en el ajuste entre hojas curvadas."
  },
  sgp_152: {
    label: "SGP (SentryGlas Plus) (ionómero) de 1.52 mm",
    mm: 1.52,
    upliftPct: 38,
    note: "Alta rigidez posterior a la rotura y estabilidad de bordes para barandillas de vidrio expuestas y humedad tropical."
  },
  eva_152: {
    label: "EVA (etileno vinil acetato) arquitectónico de 1.52 mm",
    mm: 1.52,
    upliftPct: 16,
    note: "Opción de bolsa de vacío de baja humedad para paneles de radio cerrado conformados por gravedad o con malla integrada."
  }
};
const REGIONS: Record<RegionScenario, {
  label: string;
  portExample: string;
  docHint: string;
}> = {
  middle_east: {
    label: "Oriente Medio (CCG)",
    portExample: "Jebel Ali / Dammam",
    docHint: "3C + MTC + optional SGS/Intertek & SABER batch docs; pair with HST & Low-E IGU for solar load."
  },
  southeast_asia: {
    label: "Sudeste y Sur de Asia",
    portExample: "Singapore / Manila / Port Klang",
    docHint: "3C + MTC + ASEAN FORM E origin cert; moisture-proof interleaving paper + desiccant crates."
  },
  latam: {
    label: "América Latina",
    portExample: "Manzanillo / Callao / Santos",
    docHint: "3C + MTC + CNAS/SGS ASTM C1048/C1172 test report on request; reinforced A-frame plywood crates."
  }
};
export default function CurvedLaminatedFeasibilityCalculator() {
  const {
    openQuote
  } = useQuote();
  const [plyMm, setPlyMm] = useState<PlyThickness>(8);
  const [interlayer, setInterlayer] = useState<InterlayerKey>("pvb_228");
  const [innerRadius, setInnerRadius] = useState<number>(1200);
  const [arcLength, setArcLength] = useState<number>(1800);
  const [heightMm, setHeightMm] = useState<number>(2200);
  const [region, setRegion] = useState<RegionScenario>("middle_east");
  const result = useMemo(() => {
    const spec = PLY_SPECS[plyMm];
    const il = INTERLAYERS[interlayer];
    const totalThickness = Number((plyMm * 2 + il.mm).toFixed(2));
    // Outer ply inner radius = innerRadius + inner ply thickness + interlayer thickness
    const outerPlyRadius = Number((innerRadius + plyMm + il.mm).toFixed(1));
    const arcAngleRad = arcLength / Math.max(innerRadius, 1);
    const arcAngleDeg = Number((arcAngleRad * 180 / Math.PI).toFixed(1));
    const outerArcLength = Number((arcAngleRad * outerPlyRadius).toFixed(1));
    const arcDifferential = Number((outerArcLength - arcLength).toFixed(1));
    const areaM2 = arcLength / 1000 * (heightMm / 1000);
    // Glass 2.5 kg/m2/mm + interlayer ~1.07 kg/m2/mm
    const unitWeightKgM2 = Number((plyMm * 2 * 2.5 + il.mm * 1.07).toFixed(1));
    const panelWeightKg = Number((areaM2 * unitWeightKgM2).toFixed(1));
    const radiusTooTight = innerRadius < spec.rMin;
    const nearRmin = !radiusTooTight && innerRadius < spec.rMin * 1.25;
    const arcExceeds = arcLength > spec.maxArc;
    const heightExceeds = heightMm > spec.maxHeight;
    const angleTooDeep = arcAngleDeg > 90;
    let status: "pass" | "caution" | "out" = "pass";
    let statusTitle = "PASS: Within Wuhan Bending-Tempering + Autoclave Envelope";
    let statusAdvice = "Both inner and outer plies can be bent-tempered on our Wuhan line and autoclave-laminated with matching-radius tolerances.";
    if (radiusTooTight || arcExceeds || heightExceeds) {
      status = "out";
      const reasons: string[] = [];
      if (radiusTooTight) {
        reasons.push(`inner radius ${innerRadius} mm is below the ${spec.rMin} mm Rmin for ${plyMm} mm tempered plies`);
      }
      if (arcExceeds) {
        reasons.push(`developed arc ${arcLength} mm exceeds the ${spec.maxArc} mm single-panel max for ${plyMm} mm`);
      }
      if (heightExceeds) {
        reasons.push(`panel height ${heightMm} mm exceeds the ${spec.maxHeight} mm max`);
      }
      statusTitle = "OUT OF TEMPERING ENVELOPE: Split Panel or Switch to Hot-Bent Annealed";
      statusAdvice = `Cannot be bent-tempered as drawn because ${reasons.join("; ")}. Reduce ply thickness (e.g., 6+6 mm), split the arc into butt-glazed segments, or switch to gravity-slumped hot-bent annealed laminated glass.`;
    } else if (nearRmin || angleTooDeep || interlayer === "pvb_152" && innerRadius < 1200) {
      status = "caution";
      statusTitle = "PASS WITH ENGINEERING NOTE: Tight Curvature / Interlayer Margin";
      statusAdvice = nearRmin ? `Radius is within 25% of Rmin (${spec.rMin} mm). Radius tolerance widens to +/-1.5 mm; specify at least 2.28 mm PVB or 1.52 mm SGP and +/-3 mm mullion joint clearance.` : angleTooDeep ? `Arc sweep (${arcAngleDeg} deg) exceeds 90 deg. Confirm mold clearance and consider splitting into two symmetrical curved lites for safer autoclave bagging and crating.` : "For radii under 1,200 mm, stepping up from 1.52 mm to 2.28 mm PVB dramatically lowers edge-bubble and delamination risk in the autoclave.";
    }
    const tightRadiusMultiplier = innerRadius < 900 ? 1.2 : innerRadius < 1500 ? 1.08 : 1.0;
    const estFobLow = Math.round(spec.baseFobPerM2 * (1 + il.upliftPct / 100) * tightRadiusMultiplier * 0.92);
    const estFobHigh = Math.round(spec.baseFobPerM2 * (1 + il.upliftPct / 100) * tightRadiusMultiplier * 1.15);
    const leadTimeDays = status === "out" ? "28-38 working days (hot-bent/custom)" : "25-32 working days (FOB Wuhan)";
    return {
      spec,
      il,
      totalThickness,
      outerPlyRadius,
      arcAngleDeg,
      outerArcLength,
      arcDifferential,
      areaM2: Number(areaM2.toFixed(2)),
      unitWeightKgM2,
      panelWeightKg,
      status,
      statusTitle,
      statusAdvice,
      estFobLow,
      estFobHigh,
      leadTimeDays
    };
  }, [plyMm, interlayer, innerRadius, arcLength, heightMm]);
  const handleRequestQuote = () => {
    const reg = REGIONS[region];
    const prefill = [`Curved Laminated Glass RFQ (${reg.label} / ${reg.portExample})`, `Build-up: ${plyMm}mm + ${result.il.label} + ${plyMm}mm (${result.totalThickness}mm total)`, `Inner Radius: ${innerRadius}mm | Outer Ply Radius: ${result.outerPlyRadius}mm`, `Developed Arc: ${arcLength}mm (${result.arcAngleDeg} deg) | Height: ${heightMm}mm`, `Est. Panel Weight: ${result.panelWeightKg} kg (${result.areaM2} m2/panel)`, `Envelope Check: ${result.status.toUpperCase()}`].join(" | ");
    openQuote("Curved Tempered Glass", prefill);
  };
  const badgeClass = result.status === "pass" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : result.status === "caution" ? "border-amber-400/50 bg-amber-500/10 text-amber-200" : "border-rose-500/50 bg-rose-500/10 text-rose-200";
  return <div className="my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1B222C] p-6 md:p-8 shadow-xl">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#3A4250]/40 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">
            Verificación técnica interactiva
          </p>
          <h3 className="mt-1 text-xl font-bold text-[#F2F0ED]">
            Calculadora de viabilidad de vidrio laminado curvado y de radio anidado
          </h3>
          <p className="mt-1 text-sm text-[#8B95A5]">
            Verifique los límites de curvado y templado de Wuhan (Rmin, arco, altura) y calcule automáticamente el radio anidado de la hoja exterior antes de enviar una solicitud de cotización con CAD.
          </p>
        </div>
        <span className="rounded-full border border-[#DAA745]/40 bg-[#DAA745]/10 px-3 py-1 text-xs font-medium text-[#DAA745]">
          Envolvente de la fábrica de Wuhan (2026)
        </span>
      </div>

      {/* Controls Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Left: Ply & Interlayer */}
        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
              1. Espesor de la hoja individual (composición simétrica)
            </label>
            <div className="grid grid-cols-5 gap-2">
              {([6, 8, 10, 12, 15] as PlyThickness[]).map(mm => <button key={mm} type="button" onClick={() => setPlyMm(mm)} className={`rounded-lg border px-2 py-2.5 text-center text-sm font-semibold transition-all ${plyMm === mm ? "border-[#DAA745] bg-[#DAA745]/15 text-[#F2F0ED]" : "border-[#3A4250]/60 bg-[#131820] text-[#8B95A5] hover:border-[#DAA745]/40"}`}>
                  {mm}+{mm}
                </button>)}
            </div>
            <p className="mt-1.5 text-xs text-[#8B95A5]">
              Línea de curvado y templado de Wuhan para {plyMm} hoja de mm:{" "}
              <strong className="text-[#F2F0ED]">Rmin = {PLY_SPECS[plyMm].rMin} mm</strong>, arco máx.{" "}
              <strong className="text-[#F2F0ED]">{PLY_SPECS[plyMm].maxArc.toLocaleString()} mm</strong>.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
              2. Tipo y espesor de la lámina intermedia
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(INTERLAYERS) as InterlayerKey[]).map(key => <button key={key} type="button" onClick={() => setInterlayer(key)} className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-all ${interlayer === key ? "border-[#DAA745] bg-[#DAA745]/15 text-[#F2F0ED]" : "border-[#3A4250]/60 bg-[#131820] text-[#8B95A5] hover:border-[#DAA745]/40"}`}>
                  {INTERLAYERS[key].label}
                </button>)}
            </div>
            <p className="mt-1.5 text-xs text-[#8B95A5]">{result.il.note}</p>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#8B95A5]">
              3. Contexto del mercado de destino
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(REGIONS) as RegionScenario[]).map(r => <button key={r} type="button" onClick={() => setRegion(r)} className={`rounded-lg border px-2.5 py-2 text-center text-xs font-medium transition-all ${region === r ? "border-[#DAA745] bg-[#DAA745]/15 text-[#F2F0ED]" : "border-[#3A4250]/60 bg-[#131820] text-[#8B95A5] hover:border-[#DAA745]/40"}`}>
                  {REGIONS[r].label}
                </button>)}
            </div>
            <p className="mt-1.5 text-xs text-[#8B95A5]">{REGIONS[region].docHint}</p>
          </div>
        </div>

        {/* Right: Geometry Sliders */}
        <div className="space-y-5 rounded-xl border border-[#3A4250]/50 bg-[#131820]/80 p-5">
          <div>
            <div className="mb-1 flex items-center justify-between text-sm">
              <label htmlFor="clg-radius" className="font-medium text-[#F2F0ED]">
                Radio interior objetivo (R1)
              </label>
              <span className="font-mono font-bold text-[#DAA745]">
                {innerRadius.toLocaleString()} mm
              </span>
            </div>
            <input id="clg-radius" type="range" min={400} max={4500} step={50} value={innerRadius} onChange={e => setInnerRadius(Number(e.target.value))} className="w-full accent-[#DAA745]" />
            <div className="mt-1 flex justify-between text-[11px] text-[#8B95A5]">
              <span>400 mm (cerrado)</span>
              <span>Rmin: {result.spec.rMin} mm</span>
              <span>4,500 mm (amplio)</span>
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-sm">
              <label htmlFor="clg-arc" className="font-medium text-[#F2F0ED]">
                Longitud de arco desarrollada (hoja interior)
              </label>
              <span className="font-mono font-bold text-[#DAA745]">
                {arcLength.toLocaleString()} mm
              </span>
            </div>
            <input id="clg-arc" type="range" min={600} max={3200} step={50} value={arcLength} onChange={e => setArcLength(Number(e.target.value))} className="w-full accent-[#DAA745]" />
            <div className="mt-1 flex justify-between text-[11px] text-[#8B95A5]">
              <span>600 mm</span>
              <span>Máx.: {result.spec.maxArc.toLocaleString()} mm</span>
              <span>3,200 mm</span>
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-sm">
              <label htmlFor="clg-height" className="font-medium text-[#F2F0ED]">
                Altura del panel (eje recto)
              </label>
              <span className="font-mono font-bold text-[#DAA745]">
                {heightMm.toLocaleString()} mm
              </span>
            </div>
            <input id="clg-height" type="range" min={800} max={2800} step={50} value={heightMm} onChange={e => setHeightMm(Number(e.target.value))} className="w-full accent-[#DAA745]" />
            <div className="mt-1 flex justify-between text-[11px] text-[#8B95A5]">
              <span>800 mm</span>
              <span>Máx.: 2,600 mm</span>
              <span>2,800 mm</span>
            </div>
          </div>
        </div>
      </div>

      {/* Verdict Banner */}
      <div className={`mt-6 rounded-xl border p-4 ${badgeClass}`}>
        <div className="text-sm font-bold">{result.statusTitle}</div>
        <p className="mt-1 text-xs leading-relaxed opacity-90">{result.statusAdvice}</p>
      </div>

      {/* Computed Output Grid */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-[#3A4250]/50 bg-[#131820] p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-[#8B95A5]">
            Composición total
          </div>
          <div className="mt-1 text-lg font-bold text-[#F2F0ED]">
            {result.totalThickness} mm
          </div>
          <div className="text-[11px] text-[#8B95A5]">
            {result.unitWeightKgM2} kg/m&sup2;
          </div>
        </div>

        <div className="rounded-xl border border-[#3A4250]/50 bg-[#131820] p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-[#8B95A5]">
            Radio exterior anidado
          </div>
          <div className="mt-1 text-lg font-bold text-[#DAA745]">
            {result.outerPlyRadius.toLocaleString()} mm
          </div>
          <div className="text-[11px] text-[#8B95A5]">
            +{result.arcDifferential} mm de arco exterior ({result.arcAngleDeg}&deg;)
          </div>
        </div>

        <div className="rounded-xl border border-[#3A4250]/50 bg-[#131820] p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-[#8B95A5]">
            Peso por panel
          </div>
          <div className="mt-1 text-lg font-bold text-[#F2F0ED]">
            {result.panelWeightKg} kg
          </div>
          <div className="text-[11px] text-[#8B95A5]">{result.areaM2} m² / hoja</div>
        </div>

        <div className="rounded-xl border border-[#3A4250]/50 bg-[#131820] p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-[#8B95A5]">
            FOB Wuhan indicativo
          </div>
          <div className="mt-1 text-lg font-bold text-[#F2F0ED]">
            ${result.estFobLow}-${result.estFobHigh}/m&sup2;
          </div>
          <div className="text-[11px] text-[#8B95A5]">No incluye el costo del molde de acero</div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-[#3A4250]/40 pt-4 sm:flex-row sm:items-center">
        <p className="text-xs text-[#8B95A5]">
          Plazo estimado: <strong className="text-[#F2F0ED]">{result.leadTimeDays}</strong> (radio único, 20-100 paneles). Solo estimación de planificación; la cotización formal requiere el radio en CAD y la cantidad de moldes.
        </p>
        <button type="button" onClick={handleRequestQuote} className="shrink-0 rounded-lg bg-[#DAA745] px-5 py-2.5 text-sm font-semibold text-[#131820] transition-colors hover:bg-[#e8b95b]">
          Envíe esta especificación de vidrio curvado para una revisión CAD gratuita
        </button>
      </div>
    </div>;
}