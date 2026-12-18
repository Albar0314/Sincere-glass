"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
type BuildupKey = "6.38" | "8.76" | "10.76" | "12.76" | "13.52" | "17.52" | "21.52";
type InterlayerKey = "std_pvb" | "tinted_pvb" | "acoustic_pvb" | "sgp";
type SubstrateKey = "annealed_clear" | "tempered_clear" | "tempered_low_iron" | "tempered_lowe";
type VolumeKey = "lcl" | "half_fcl" | "fcl_20" | "project_multi";
type PortKey = "fob_wuhan" | "jebel_ali" | "dammam" | "singapore" | "manila" | "port_klang" | "manzanillo";
interface BuildupMeta {
  label: string;
  glassMm: number;
  interlayerMm: number;
  baseFobMin: number;
  baseFobMax: number;
  typicalUse: string;
}
const BUILDUPS: Record<BuildupKey, BuildupMeta> = {
  "6.38": {
    label: "6.38mm (3+0.38+3)",
    glassMm: 6,
    interlayerMm: 0.38,
    baseFobMin: 11,
    baseFobMax: 15,
    typicalUse: "Interior partitions, light commercial glazing"
  },
  "8.76": {
    label: "8.76mm (4+0.76+4)",
    glassMm: 8,
    interlayerMm: 0.76,
    baseFobMin: 14,
    baseFobMax: 19,
    typicalUse: "Shopfronts, residential windows, light skylights"
  },
  "10.76": {
    label: "10.76mm (5+0.76+5)",
    glassMm: 10,
    interlayerMm: 0.76,
    baseFobMin: 17,
    baseFobMax: 23,
    typicalUse: "Commercial offices, hotel balconies, acoustic partitions"
  },
  "12.76": {
    label: "12.76mm (6+0.76+6)",
    glassMm: 12,
    interlayerMm: 0.76,
    baseFobMin: 21,
    baseFobMax: 28,
    typicalUse: "High-rise curtain walls, large retail storefronts"
  },
  "13.52": {
    label: "13.52mm (6+1.52+6)",
    glassMm: 12,
    interlayerMm: 1.52,
    baseFobMin: 25,
    baseFobMax: 33,
    typicalUse: "Wind-loaded facades, overhead canopies, balustrades"
  },
  "17.52": {
    label: "17.52mm (8+1.52+8)",
    glassMm: 16,
    interlayerMm: 1.52,
    baseFobMin: 33,
    baseFobMax: 44,
    typicalUse: "Frameless railings, airport concourses, jumbo lobbies"
  },
  "21.52": {
    label: "21.52mm (10+1.52+10)",
    glassMm: 20,
    interlayerMm: 1.52,
    baseFobMin: 43,
    baseFobMax: 57,
    typicalUse: "Structural fins, heavy canopies, high-security facades"
  }
};
const INTERLAYERS: Record<InterlayerKey, {
  label: string;
  multiplier: number;
  minInterlayerMm: number;
  note: string;
}> = {
  std_pvb: {
    label: "PVB (polivinil butiral) Transparente Estándar",
    multiplier: 1.0,
    minInterlayerMm: 0.38,
    note: "Lámina intermedia de seguridad arquitectónica estándar (bloqueo del 99% de UV)."
  },
  tinted_pvb: {
    label: "PVB (polivinil butiral) de Control Solar / Tintado (Gris, Bronce, Blanco Lechoso)",
    multiplier: 1.15,
    minInterlayerMm: 0.76,
    note: "Popular en fachadas de Medio Oriente y ASEAN para reducir el deslumbramiento solar sin frita cerámica."
  },
  acoustic_pvb: {
    label: "PVB Acústico Tricapa",
    multiplier: 1.24,
    minInterlayerMm: 0.76,
    note: "Añade entre +3 y +5 dB de amortiguación STC (Clase de Transmisión Sonora) en la banda de 1,000-2,500 Hz de tráfico/voz."
  },
  sgp: {
    label: "SGP (SentryGlas Plus) Ionoplast Estructural (1.52mm típico)",
    multiplier: 2.15,
    minInterlayerMm: 1.52,
    note: "100 veces más rígido que el PVB (polivinil butiral); bordes expuestos resistentes a la humedad para proyectos costeros y de alto viento."
  }
};
const SUBSTRATES: Record<SubstrateKey, {
  label: string;
  addMin: number;
  addMax: number;
  note: string;
}> = {
  annealed_clear: {
    label: "Vidrio Flotado Transparente Recocido",
    addMin: 0,
    addMax: 0,
    note: "Menor costo FOB; solo para interiores de bajo viento o zonas no térmicas totalmente enmarcadas."
  },
  tempered_clear: {
    label: "Vidrio de Seguridad Templado Transparente (Ambas Hojas)",
    addMin: 4.5,
    addMax: 6.5,
    note: "4-5 veces más resistencia térmica y al viento; requerido para barandillas de vidrio sin marco y fachadas expuestas al sol."
  },
  tempered_low_iron: {
    label: "Vidrio Templado Extraclaro",
    addMin: 11,
    addMax: 16,
    note: "Elimina el tono verde del hierro en barandillas de vidrio de lujo de 13.52-21.52mm para retail y hoteles."
  },
  tempered_lowe: {
    label: "Vidrio Templado de Baja Emisividad (Low-E) con Control Solar (Para DVH de Fachada)",
    addMin: 12,
    addMax: 18,
    note: "Control de alto rendimiento del FS (Factor Solar) para torres comerciales del Golfo y zonas tropicales (usado dentro del DVH)."
  }
};
const VOLUMES: Record<VolumeKey, {
  label: string;
  multiplier: number;
  note: string;
}> = {
  lcl: {
    label: "100-300 m2 (Prueba LCL / Lote Pequeño)",
    multiplier: 1.14,
    note: "Mayor costo de preparación por m2, embalaje en madera contrachapada y manejo de consolidación LCL (Carga Consolidada)."
  },
  half_fcl: {
    label: "300-800 m2 (FCL parcial de 20 pies)",
    multiplier: 1.05,
    note: "Precios equilibrados por lote; suele enviarse como GP dedicado de 20 pies para mayor seguridad de la carga."
  },
  fcl_20: {
    label: "800-1,800 m2 (FCL completo de 20 pies)",
    multiplier: 1.0,
    note: "Eficiencia óptima de producción en fábrica y de flete en contenedor (carga útil de 20-24t)."
  },
  project_multi: {
    label: "1,800+ m2 (Proyecto multicontenedor)",
    multiplier: 0.94,
    note: "La asignación de planta de vidrio flotado y el corte anidado reducen el costo unitario entre 5-8%."
  }
};
const PORTS: Record<PortKey, {
  label: string;
  region: string;
  freightPer20ft: number;
  dutyRate: number;
  dutyNote: string;
  transitDays: string;
}> = {
  fob_wuhan: {
    label: "FOB Fábrica Wuhan (Embalaje de exportación incluido)",
    region: "Origen China",
    freightPer20ft: 0,
    dutyRate: 0,
    dutyNote: "Excludes ocean freight, marine insurance, and destination import duties.",
    transitDays: "15-20 working days production"
  },
  jebel_ali: {
    label: "Jebel Ali, EAU (Centro de Medio Oriente)",
    region: "Medio Oriente",
    freightPer20ft: 2150,
    dutyRate: 0.05,
    dutyNote: "Indicative 5% GCC customs duty; 3C + MTC + optional SGS/Intertek batch report.",
    transitDays: "22-28 days ocean"
  },
  dammam: {
    label: "Dammam, Arabia Saudita (Centro del Golfo)",
    region: "Medio Oriente",
    freightPer20ft: 2450,
    dutyRate: 0.05,
    dutyNote: "Indicative 5% GCC duty; SABER/SASO commercial invoice & conformity support.",
    transitDays: "24-30 days ocean"
  },
  singapore: {
    label: "Singapur (Centro ASEAN - FORM E)",
    region: "Sudeste Asiático",
    freightPer20ft: 950,
    dutyRate: 0.0,
    dutyNote: "0% preferential import duty with ASEAN-China FORM E Certificate of Origin.",
    transitDays: "10-14 days ocean"
  },
  manila: {
    label: "Manila, Filipinas (ASEAN - FORM E)",
    region: "Sudeste Asiático",
    freightPer20ft: 1150,
    dutyRate: 0.0,
    dutyNote: "0% preferential tariff under ACFTA FORM E (vs. standard MFN 7-10% duty).",
    transitDays: "12-16 days ocean"
  },
  port_klang: {
    label: "Port Klang, Malasia (ASEAN - FORM E)",
    region: "Sudeste Asiático",
    freightPer20ft: 1050,
    dutyRate: 0.0,
    dutyNote: "0% preferential duty under FORM E; shipped direct from Wuhan, China factory.",
    transitDays: "11-15 days ocean"
  },
  manzanillo: {
    label: "Manzanillo, México (LATAM Pacífico)",
    region: "América Latina",
    freightPer20ft: 3200,
    dutyRate: 0.15,
    dutyNote: "Indicative 15% MFN import duty reference; confirm exact HS 7007.29 tariff with broker.",
    transitDays: "28-35 days ocean"
  }
};
export default function LaminatedCostCalculator() {
  const [buildup, setBuildup] = useState<BuildupKey>("10.76");
  const [interlayer, setInterlayer] = useState<InterlayerKey>("std_pvb");
  const [substrate, setSubstrate] = useState<SubstrateKey>("tempered_clear");
  const [volume, setVolume] = useState<VolumeKey>("fcl_20");
  const [port, setPort] = useState<PortKey>("jebel_ali");
  const calc = useMemo(() => {
    const b = BUILDUPS[buildup];
    const il = INTERLAYERS[interlayer];
    const sub = SUBSTRATES[substrate];
    const vol = VOLUMES[volume];
    const p = PORTS[port];

    // Weight: 2.5 kg/m2 per mm of glass + 1.1 kg/m2 per mm of interlayer
    const effInterlayerMm = Math.max(b.interlayerMm, il.minInterlayerMm);
    const weightKgM2 = Number((b.glassMm * 2.5 + effInterlayerMm * 1.1).toFixed(1));

    // Max usable m2 per 20ft GP container (21,500 kg net glass payload after ~2,000 kg timber crates)
    const m2Per20ft = Math.floor(21500 / weightKgM2);

    // FOB Wuhan calculation ($/m2)
    let fobMin = (b.baseFobMin * il.multiplier + sub.addMin) * vol.multiplier;
    let fobMax = (b.baseFobMax * il.multiplier + sub.addMax) * vol.multiplier;

    // Export moisture-proof plywood crating ($2.2-$3.2/m2 depending on thickness)
    const cratePerM2 = Number((2.2 + b.glassMm * 0.08).toFixed(2));
    fobMin += cratePerM2;
    fobMax += cratePerM2;

    // Inland Wuhan -> Shanghai/Ningbo port + customs docs (~$650 per 20ft FCL)
    const inlandPerM2 = 650 / m2Per20ft;
    fobMin += inlandPerM2;
    fobMax += inlandPerM2;

    // Ocean freight + marine insurance + destination duty
    const oceanPerM2 = p.freightPer20ft > 0 ? p.freightPer20ft / m2Per20ft : 0;
    const insurancePerM2 = p.freightPer20ft > 0 ? ((fobMin + fobMax) / 2 + oceanPerM2) * 0.006 : 0;
    const cifMin = fobMin + oceanPerM2 + insurancePerM2;
    const cifMax = fobMax + oceanPerM2 + insurancePerM2;
    const landedMin = cifMin * (1 + p.dutyRate);
    const landedMax = cifMax * (1 + p.dutyRate);
    const estFclTotalMin = Math.round(landedMin * m2Per20ft);
    const estFclTotalMax = Math.round(landedMax * m2Per20ft);
    return {
      b,
      il,
      sub,
      vol,
      p,
      weightKgM2,
      m2Per20ft,
      fobMin: fobMin.toFixed(1),
      fobMax: fobMax.toFixed(1),
      oceanPerM2: oceanPerM2.toFixed(2),
      landedMin: landedMin.toFixed(1),
      landedMax: landedMax.toFixed(1),
      estFclTotalMin,
      estFclTotalMax,
      cratePerM2: cratePerM2.toFixed(2)
    };
  }, [buildup, interlayer, substrate, volume, port]);
  const quoteHref = `/contact?subject=${encodeURIComponent(`Laminated Glass Quote: ${calc.b.label}, ${calc.il.label}, ${calc.sub.label} -> ${calc.p.label}`)}`;
  return <div className="my-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900">
            Herramienta Interactiva de Adquisición
          </span>
          <h3 className="mt-2 text-xl font-bold text-slate-900">
            Estimador de Costo FOB Wuhan y Costo Final de Vidrio Laminado 2026
          </h3>
        </div>
        <div className="text-right text-xs text-slate-500">
          Origen: Wuhan, China | Código HS: 7007.29
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-4 lg:col-span-7">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
              1. Composición del Espesor Laminado
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(Object.keys(BUILDUPS) as BuildupKey[]).map(k => {
              const active = buildup === k;
              return <button key={k} type="button" onClick={() => setBuildup(k)} className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${active ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"}`}>
                    {k}mm
                  </button>;
            })}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {calc.b.label} - {calc.b.typicalUse}
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
              2. Química de la Lámina Intermedia
            </label>
            <select value={interlayer} onChange={e => setInterlayer(e.target.value as InterlayerKey)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none">
              {(Object.keys(INTERLAYERS) as InterlayerKey[]).map(k => <option key={k} value={k}>
                  {INTERLAYERS[k].label}
                </option>)}
            </select>
            <p className="mt-1 text-xs text-slate-500">{calc.il.note}</p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
              3. Sustrato de Vidrio y Tratamiento Térmico
            </label>
            <select value={substrate} onChange={e => setSubstrate(e.target.value as SubstrateKey)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none">
              {(Object.keys(SUBSTRATES) as SubstrateKey[]).map(k => <option key={k} value={k}>
                  {SUBSTRATES[k].label}
                </option>)}
            </select>
            <p className="mt-1 text-xs text-slate-500">{calc.sub.note}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                4. Nivel de Volumen de Pedido
              </label>
              <select value={volume} onChange={e => setVolume(e.target.value as VolumeKey)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none">
                {(Object.keys(VOLUMES) as VolumeKey[]).map(k => <option key={k} value={k}>
                    {VOLUMES[k].label}
                  </option>)}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                5. Puerto de Destino / Ruta
              </label>
              <select value={port} onChange={e => setPort(e.target.value as PortKey)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none">
                {(Object.keys(PORTS) as PortKey[]).map(k => <option key={k} value={k}>
                    {PORTS[k].label}
                  </option>)}
              </select>
            </div>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-slate-700">
            <strong>Nota sobre Ruta y Arancel ({calc.p.region}):</strong> {calc.p.dutyNote} ({calc.p.transitDays}).
          </div>
        </div>

        {/* Output Panel */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900 p-5 text-white lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-slate-400">
                Estimación Indicativa 2026
              </span>
              <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-semibold text-amber-300">
                {calc.p.region}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-xl bg-slate-800/90 p-3.5">
                <div className="text-xs text-slate-400">Est. FOB Wuhan (incl. Embalaje de Exportación)</div>
                <div className="mt-1 text-2xl font-bold text-white">
                  ${calc.fobMin} - ${calc.fobMax}{" "}
                  <span className="text-sm font-normal text-slate-400">/ m2</span>
                </div>
              </div>

              <div className="rounded-xl border border-amber-500/40 bg-slate-800 p-3.5">
                <div className="text-xs text-amber-300">
                  {port === "fob_wuhan" ? "FOB Total (Select Port for Landed)" : `Est. Landed at ${calc.p.label.split("(")[0].trim()}`}
                </div>
                <div className="mt-1 text-2xl font-bold text-amber-400">
                  ${calc.landedMin} - ${calc.landedMax}{" "}
                  <span className="text-sm font-normal text-amber-200/80">/ m2</span>
                </div>
                {port !== "fob_wuhan" && <div className="mt-1 text-[11px] text-slate-300">
                    Flete marítimo ~${calc.oceanPerM2}/m2 + Embalaje ~${calc.cratePerM2}/m2
                  </div>}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-300">
              <div className="rounded-lg bg-slate-800/60 px-3 py-2">
                <span className="block text-[11px] text-slate-400">Peso del Vidrio</span>
                <strong className="text-white">{calc.weightKgM2} kg/m2</strong>
              </div>
              <div className="rounded-lg bg-slate-800/60 px-3 py-2">
                <span className="block text-[11px] text-slate-400">Capacidad de 20 pies GP</span>
                <strong className="text-white">~{calc.m2Per20ft.toLocaleString()} m2</strong>
              </div>
            </div>

            <div className="mt-3 rounded-lg bg-slate-800/50 px-3 py-2 text-xs text-slate-300">
              <span className="text-slate-400">Presupuesto Estimado para FCL Completo de 20 pies: </span>
              <strong className="text-white">
                ${calc.estFclTotalMin.toLocaleString()} - ${calc.estFclTotalMax.toLocaleString()}
              </strong>
            </div>
          </div>

          <div className="mt-5 space-y-2 border-t border-slate-800 pt-4">
            <Link href={quoteHref} className="block w-full rounded-lg bg-amber-500 px-4 py-2.5 text-center text-sm font-bold text-slate-950 transition hover:bg-amber-400">
              Solicitar Cotización Formal de Fábrica Wuhan
            </Link>
            <Link href="/tools/glass-container-load-calculator" className="block w-full rounded-lg border border-slate-700 px-4 py-2 text-center text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white">{"Verifique el Peso Exacto del Cajón en la Calculadora de Carga de Contenedor ->"}</Link>
            <p className="text-[11px] leading-relaxed text-slate-400">
              Precios de referencia 2026, FOB fábrica Wuhan, sujetos a cotización formal. Los precios varían
              según el espesor, los recubrimientos, el tamaño, el volumen de pedido y el tipo de cambio USD/CNY.
            </p>
          </div>
        </div>
      </div>
    </div>;
}