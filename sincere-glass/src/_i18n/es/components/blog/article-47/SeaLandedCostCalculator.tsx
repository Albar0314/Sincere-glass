"use client";

import { useMemo, useState } from "react";
import { useQuote } from "@/lib/QuoteContext";
type PortKey = "singapore" | "manila" | "bangkok" | "hcmc" | "jakarta";
type GlassKey = "tempered-12" | "laminated-1352" | "low-e-igu" | "jumbo-laminated";
type ContainerKey = "20gp" | "40ot";
interface PortInfo {
  label: string;
  country: string;
  transitDays: string;
  freight20gp: number;
  freight40ot: number;
  mfnDutyPct: number;
  formEDutyPct: number;
  vatPct: number;
  vatName: string;
  localPortClearanceUsd: number;
  complianceNote: string;
}
const PORTS: Record<PortKey, PortInfo> = {
  singapore: {
    label: "Singapur (PSA / Tuas)",
    country: "Singapore",
    transitDays: "7-10 days",
    freight20gp: 650,
    freight40ot: 1950,
    mfnDutyPct: 0,
    formEDutyPct: 0,
    vatPct: 9,
    vatName: "GST",
    localPortClearanceUsd: 520,
    complianceNote: "0% import duty; 9% GST. Project facade glazing follows BCA / SS 341 structural & safety rules."
  },
  manila: {
    label: "Manila (MICP / South Harbor)",
    country: "Philippines",
    transitDays: "8-12 days",
    freight20gp: 780,
    freight40ot: 2250,
    mfnDutyPct: 10,
    formEDutyPct: 0,
    vatPct: 12,
    vatName: "VAT",
    localPortClearanceUsd: 680,
    complianceNote: "FORM E cuts MFN duty from ~10% to 0%; importer coordinates DTI BPS / ICC clearance where applicable."
  },
  bangkok: {
    label: "Laem Chabang (Bangkok)",
    country: "Thailand",
    transitDays: "9-13 days",
    freight20gp: 720,
    freight40ot: 2150,
    mfnDutyPct: 10,
    formEDutyPct: 0,
    vatPct: 7,
    vatName: "VAT",
    localPortClearanceUsd: 590,
    complianceNote: "FORM E cuts MFN duty from ~10% to 0%; importer verifies TIS standard applicability per HS code."
  },
  hcmc: {
    label: "Cat Lai (Ciudad Ho Chi Minh)",
    country: "Vietnam",
    transitDays: "6-10 days",
    freight20gp: 620,
    freight40ot: 1900,
    mfnDutyPct: 15,
    formEDutyPct: 0,
    vatPct: 8,
    vatName: "VAT",
    localPortClearanceUsd: 560,
    complianceNote: "FORM E cuts MFN duty from ~10-15% to 0%; importer handles QCVN 16:2023 conformity declaration."
  },
  jakarta: {
    label: "Tanjung Priok (Yakarta)",
    country: "Indonesia",
    transitDays: "10-14 days",
    freight20gp: 850,
    freight40ot: 2400,
    mfnDutyPct: 10,
    formEDutyPct: 0,
    vatPct: 11,
    vatName: "PPN",
    localPortClearanceUsd: 740,
    complianceNote: "FORM E cuts MFN duty from ~10-15% to 0%; importer manages API-U / SNI & LS pre-shipment rules."
  }
};
interface GlassSpec {
  label: string;
  quoteProduct: string;
  fobUsdM2: number;
  weightKgM2: number;
  typical20gpM2: number;
  typical40otM2: number;
}
const GLASS_SPECS: Record<GlassKey, GlassSpec> = {
  "tempered-12": {
    label: "Vidrio templado transparente de 12mm (monolítico)",
    quoteProduct: "Tempered Glass",
    fobUsdM2: 18,
    weightKgM2: 30,
    typical20gpM2: 700,
    typical40otM2: 750
  },
  "laminated-1352": {
    label: "6+1.52PVB (polivinil butiral)+6 Templado Laminado",
    quoteProduct: "Laminated Glass",
    fobUsdM2: 29,
    weightKgM2: 31.5,
    typical20gpM2: 650,
    typical40otM2: 720
  },
  "low-e-igu": {
    label: "6+12A+6 Doble Plata vidrio de baja emisividad (Low-E) DVH (Tropical)",
    quoteProduct: "Low-E Glass",
    fobUsdM2: 36,
    weightKgM2: 30,
    typical20gpM2: 520,
    typical40otM2: 680
  },
  "jumbo-laminated": {
    label: "10+1.52SGP (SentryGlas Plus)+10 Jumbo Laminado Antitifón",
    quoteProduct: "Jumbo Glass",
    fobUsdM2: 88,
    weightKgM2: 51.5,
    typical20gpM2: 380,
    typical40otM2: 430
  }
};
export default function SeaLandedCostCalculator() {
  const {
    openQuote
  } = useQuote();
  const [port, setPort] = useState<PortKey>("manila");
  const [glass, setGlass] = useState<GlassKey>("low-e-igu");
  const [container, setContainer] = useState<ContainerKey>("20gp");
  const [areaM2, setAreaM2] = useState<number>(500);
  const [useFormE, setUseFormE] = useState<boolean>(true);
  const [thirdPartyQc, setThirdPartyQc] = useState<boolean>(false);
  const calc = useMemo(() => {
    const p = PORTS[port];
    const g = GLASS_SPECS[glass];
    const safeArea = Math.max(100, Math.min(5000, areaM2 || 100));
    const maxPerBox = container === "20gp" ? g.typical20gpM2 : g.typical40otM2;
    const containersNeeded = Math.max(1, Math.ceil(safeArea / maxPerBox));
    const fobTotal = safeArea * g.fobUsdM2;
    const oceanFreight = containersNeeded * (container === "20gp" ? p.freight20gp : p.freight40ot);
    const marineInsurance = Math.round((fobTotal + oceanFreight) * 0.005);
    const cifValue = fobTotal + oceanFreight + marineInsurance;
    const formEFee = useFormE ? 65 : 0;
    const qcFee = thirdPartyQc ? 450 : 0;
    const dutyRate = useFormE ? p.formEDutyPct : p.mfnDutyPct;
    const mfnDutyUsd = Math.round(cifValue * (p.mfnDutyPct / 100));
    const appliedDutyUsd = Math.round(cifValue * (dutyRate / 100));
    const formESavingsUsd = Math.max(0, mfnDutyUsd - appliedDutyUsd - formEFee);
    const vatUsd = Math.round((cifValue + appliedDutyUsd) * (p.vatPct / 100));
    const localCharges = containersNeeded * p.localPortClearanceUsd;
    const totalLanded = cifValue + appliedDutyUsd + vatUsd + localCharges + formEFee + qcFee;
    const landedPerM2 = totalLanded / safeArea;
    const netWeightMt = safeArea * g.weightKgM2 / 1000;
    return {
      p,
      g,
      safeArea,
      containersNeeded,
      fobTotal,
      oceanFreight,
      marineInsurance,
      cifValue,
      dutyRate,
      mfnDutyUsd,
      appliedDutyUsd,
      formESavingsUsd,
      vatUsd,
      localCharges,
      formEFee,
      qcFee,
      totalLanded,
      landedPerM2,
      netWeightMt
    };
  }, [port, glass, container, areaM2, useFormE, thirdPartyQc]);
  const handleQuote = () => {
    const msg = "Southeast Asia Import Quote Request | Port: " + calc.p.label + " | Glass: " + calc.g.label + " | Area: " + calc.safeArea + " m2 | Container: " + (container === "20gp" ? "20ft GP" : "40ft Open-Top") + " x" + calc.containersNeeded + " | ASEAN FORM E: " + (useFormE ? "Yes (0% duty)" : "No (MFN)") + " | Est. Landed: $" + calc.landedPerM2.toFixed(1) + "/m2";
    openQuote(calc.g.quoteProduct, msg);
  };
  return <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/60 bg-[#181B22] p-5 md:p-6 text-[#F2F0ED] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#3A4250]/40">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#DAA745]">
            Herramienta Interactiva - Estimador de Exportación Directa desde Wuhan
          </span>
          <h3 className="text-lg md:text-xl font-bold text-[#F2F0ED] mt-1 m-0">
            Calculadora de Costo de Entrega en 5 Puertos de la ASEAN y Ahorro Arancelario con Formulario E
          </h3>
        </div>
        <span className="rounded-full border border-[#DAA745]/40 bg-[#DAA745]/10 px-3 py-1 text-xs font-medium text-[#DAA745]">
          USD Indicativo 2026
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
        <div>
          <label htmlFor="sea-port" className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5] mb-1.5">
            Puerto de Destino en la ASEAN
          </label>
          <select id="sea-port" value={port} onChange={e => setPort(e.target.value as PortKey)} className="w-full rounded-lg border border-[#3A4250] bg-[#1C1F26] px-3 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none">
            {(Object.keys(PORTS) as PortKey[]).map(k => <option key={k} value={k}>
                {PORTS[k].label} ({PORTS[k].transitDays})
              </option>)}
          </select>
        </div>

        <div>
          <label htmlFor="sea-glass" className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5] mb-1.5">
            Composición de Vidrio Arquitectónico
          </label>
          <select id="sea-glass" value={glass} onChange={e => setGlass(e.target.value as GlassKey)} className="w-full rounded-lg border border-[#3A4250] bg-[#1C1F26] px-3 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none">
            {(Object.keys(GLASS_SPECS) as GlassKey[]).map(k => <option key={k} value={k}>
                {GLASS_SPECS[k].label} (~${GLASS_SPECS[k].fobUsdM2}/m2 FOB)
              </option>)}
          </select>
        </div>

        <div>
          <label htmlFor="sea-area" className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5] mb-1.5">
            Cantidad de Pedido (m2, MOQ (Pedido Mínimo) 100 m2)
          </label>
          <input id="sea-area" type="number" min={100} max={5000} step={50} value={areaM2} onChange={e => setAreaM2(Number(e.target.value))} className="w-full rounded-lg border border-[#3A4250] bg-[#1C1F26] px-3 py-2.5 text-sm text-[#F2F0ED] focus:border-[#DAA745] focus:outline-none" />
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#8B95A5] mb-1.5">
            Opciones de Contenedor y Arancel
          </span>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setContainer("20gp")} className={`rounded-lg px-3 py-2 text-xs font-semibold border transition cursor-pointer ${container === "20gp" ? "border-[#DAA745] bg-[#DAA745]/20 text-[#DAA745]" : "border-[#3A4250] bg-[#1C1F26] text-[#8B95A5]"}`}>
              20' GP (Estándar)
            </button>
            <button type="button" onClick={() => setContainer("40ot")} className={`rounded-lg px-3 py-2 text-xs font-semibold border transition cursor-pointer ${container === "40ot" ? "border-[#DAA745] bg-[#DAA745]/20 text-[#DAA745]" : "border-[#3A4250] bg-[#1C1F26] text-[#8B95A5]"}`}>
              40&apos; Open-Top (Jumbo)
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#F2F0ED]">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={useFormE} onChange={e => setUseFormE(e.target.checked)} className="accent-[#DAA745]" />
          <span>Aplicar Certificado de Formulario E China-ASEAN (0% de Arancel)</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={thirdPartyQc} onChange={e => setThirdPartyQc(e.target.checked)} className="accent-[#DAA745]" />
          <span>Agregar Inspección Opcional Previa al Embarque SGS / Intertek / TUV (~$450)</span>
        </label>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
        <div className="rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-3.5">
          <div className="text-[11px] text-[#8B95A5]">Costo de Llegada Est. / m2</div>
          <div className="text-xl font-bold text-[#DAA745] mt-1">${calc.landedPerM2.toFixed(1)}</div>
          <div className="text-[11px] text-[#8B95A5] mt-0.5">Base FOB: ${calc.g.fobUsdM2}/m2</div>
        </div>
        <div className="rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-3.5">
          <div className="text-[11px] text-[#8B95A5]">Presupuesto Total Entregado</div>
          <div className="text-xl font-bold text-[#F2F0ED] mt-1">${calc.totalLanded.toLocaleString()}</div>
          <div className="text-[11px] text-[#8B95A5] mt-0.5">
            {calc.containersNeeded}x {container === "20gp" ? "20'GP" : "40'OT"} ({calc.netWeightMt.toFixed(1)} MT neta)
          </div>
        </div>
        <div className="rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-3.5">
          <div className="text-[11px] text-[#8B95A5]">Arancel de importación ({calc.dutyRate}%)</div>
          <div className="text-xl font-bold text-emerald-400 mt-1">${calc.appliedDutyUsd.toLocaleString()}</div>
          <div className="text-[11px] text-[#8B95A5] mt-0.5">
            {calc.p.mfnDutyPct === 0 ? "Singapore MFN already 0%" : useFormE ? `Saves ~$${calc.formESavingsUsd.toLocaleString()} vs MFN` : `MFN rate: ${calc.p.mfnDutyPct}%`}
          </div>
        </div>
        <div className="rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-3.5">
          <div className="text-[11px] text-[#8B95A5]">
            Local {calc.p.vatName} ({calc.p.vatPct}%) + Puerto
          </div>
          <div className="text-xl font-bold text-[#F2F0ED] mt-1">
            ${(calc.vatUsd + calc.localCharges).toLocaleString()}
          </div>
          <div className="text-[11px] text-[#8B95A5] mt-0.5">Tránsito: {calc.p.transitDays}</div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[#3A4250]/40 bg-[#13161C] p-3.5 text-xs text-[#C4CBD6] space-y-1">
        <div className="flex justify-between">
          <span>FOB Fábrica Wuhan ({calc.safeArea} m2)</span>
          <span>${calc.fobTotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span>Flete marítimo ({calc.containersNeeded} caja) + 0.5% Seguro Marítimo</span>
          <span>${(calc.oceanFreight + calc.marineInsurance).toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span>
            {useFormE ? "FORM E Issuance ($65)" : "No FORM E"} {thirdPartyQc ? "+ Third-Party QC ($450)" : ""}
          </span>
          <span>${(calc.formEFee + calc.qcFee).toLocaleString()}</span>
        </div>
        <div className="pt-1.5 border-t border-[#3A4250]/40 text-[#8B95A5]">
          <strong className="text-[#DAA745]">Nota del Puerto: </strong>
          {calc.p.complianceNote}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-[#3A4250]/40 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[#8B95A5]">
          Fuente: datos de la fábrica de Sincere Glass en Wuhan (2026). Estimaciones indicativas únicamente; confirme las tarifas marítimas vigentes en su RFQ.
        </span>
        <button type="button" onClick={handleQuote} className="rounded-lg bg-[#DAA745] px-4 py-2.5 text-xs font-bold text-[#1C1F26] transition hover:bg-[#e5b85c] cursor-pointer">
          Fijar FOB / CIF Vinculante {calc.p.country} Quote
        </button>
      </div>
    </div>;
}