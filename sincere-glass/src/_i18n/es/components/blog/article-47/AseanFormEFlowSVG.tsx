"use client";

import { useState } from "react";
interface Stage {
  id: number;
  short: string;
  title: string;
  timing: string;
  owner: string;
  detail: string;
  pitfall: string;
}
const STAGES: Stage[] = [{
  id: 1,
  short: "1. HS & Spec Lock",
  title: "Confirmar Código HS de 8 Dígitos y Marcas Nacionales Locales",
  timing: "Day 1-3 (Pre-Deposit)",
  owner: "Importer + Sincere Glass Wuhan",
  detail: "Haga coincidir la composición del vidrio con la partida arancelaria ASEAN de destino (7007.19 templado, 7007.29 laminado, 7008.00 DVH) y verifique si el importador necesita la documentación local de BPS/ICC, TIS, QCVN o SNI.",
  pitfall: "Wrong HS code on the invoice invalidates FORM E preferential zero-duty claims at destination customs."
}, {
  id: 2,
  short: "2. Production & QC",
  title: "Fabricación en Wuhan, 3C / MTC y Embalaje Antimoho",
  timing: "Day 4-22",
  owner: "Sincere Glass (Wuhan, China)",
  detail: "Templado por convección forzada, laminado en sala blanca o ensamblaje de DVH Low-E con doble sello. Embalaje en cajas de madera contrachapada libres de fumigación con entrecapas de polvo/papel y desecantes de alta capacidad. Ensayo testigo opcional de SGS/Intertek.",
  pitfall: "Skipping moisture barrier film or desiccants on sea voyages through the South China Sea causes alkaline glass staining."
}, {
  id: 3,
  short: "3. Booking & Drafts",
  title: "Reserva de Buque, Borrador de B/L y Verificación de Factura",
  timing: "3-5 Days Pre-Sailing",
  owner: "Freight Forwarder + Export Team",
  detail: "Alinee el nombre legal del consignatario, el número exacto de cajas, el peso bruto/neto, los códigos HS y el nombre del buque en la Factura Comercial, la Lista de Empaque y el Conocimiento de Embarque antes del ingreso del contenedor a puerto.",
  pitfall: "A single typo in consignee name or weight mismatch between B/L and FORM E triggers a manual customs hold."
}, {
  id: 4,
  short: "4. FORM E Issuance",
  title: "La Aduana de China / CCPIT emite el FORM E original",
  timing: "On or Within 3 Days of Sailing",
  owner: "Sincere Glass Export Docs",
  detail: "Solicite el Certificado de Origen China-ASEAN (FORM E) bajo las reglas del ACFTA (≥40% de contenido de valor regional chino). Envíe por courier el FORM E original azul/blanco o transmítalo vía ASEAN Single Window e-FORM E donde esté habilitado.",
  pitfall: "Late FORM E application forces a retroactive stamp, which some destination ports scrutinize closely and delay release."
}, {
  id: 5,
  short: "5. ASEAN Clearance",
  title: "Declaración de Arancel Preferencial 0% y Descarga con Grúa",
  timing: "Arrival + 2-5 Working Days",
  owner: "Importer Customs Broker",
  detail: "Presente el B/L, la Factura, la Lista de Empaque y el FORM E para solicitar el arancel preferencial 0% del ACFTA, pague el GST/IVA/PPN local y programe la descarga con montacargas o grúa aérea para cajas de madera contrachapada de 1.5-2.5 MT.",
  pitfall: "Arriving without a heavy-duty forklift or spreader bar for 20'GP/40'OT crates causes container detention fees."
}];
export default function AseanFormEFlowSVG() {
  const [activeId, setActiveId] = useState<number>(1);
  const current = STAGES.find(s => s.id === activeId) || STAGES[0];
  return <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/60 bg-[#181B22] p-5 md:p-6 text-[#F2F0ED]">
      <div className="mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#DAA745]">
          Mapa Interactivo de Despacho Aduanero (Haga Clic en Cualquier Etapa)
        </span>
        <h3 className="text-lg font-bold text-[#F2F0ED] mt-1 m-0">
          Flujo de Trabajo de 5 Etapas: FORM E China-ASEAN y Liberación Portuaria
        </h3>
      </div>

      <div className="overflow-x-auto pb-2">
        <svg viewBox="0 0 860 120" className="w-full min-w-[680px] h-auto" role="img" aria-label="Diagrama del flujo de trabajo de despacho aduanero FORM E de China a ASEAN en 5 etapas">
          <line x1="85" y1="54" x2="775" y2="54" stroke="#3A4250" strokeWidth="3" strokeDasharray="6 4" />
          {STAGES.map((stage, idx) => {
          const cx = 85 + idx * 172;
          const isActive = stage.id === activeId;
          return <g key={stage.id} onClick={() => setActiveId(stage.id)} style={{
            cursor: "pointer"
          }}>
                <rect x={cx - 72} y={16} width={144} height={76} rx={12} fill={isActive ? "#DAA745" : "#1C1F26"} stroke={isActive ? "#F2F0ED" : "#3A4250"} strokeWidth={isActive ? 2 : 1.5} />
                <text x={cx} y={44} textAnchor="middle" fill={isActive ? "#1C1F26" : "#DAA745"} fontSize="12" fontWeight="700">
                  {stage.short}
                </text>
                <text x={cx} y={66} textAnchor="middle" fill={isActive ? "#1C1F26" : "#8B95A5"} fontSize="10">
                  {stage.timing}
                </text>
              </g>;
        })}
        </svg>
      </div>

      <div className="mt-4 rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h4 className="text-sm md:text-base font-bold text-[#DAA745] m-0">
            Stage {current.id}: {current.title}
          </h4>
          <span className="text-xs text-[#8B95A5]">Responsable: {current.owner}</span>
        </div>
        <p className="text-sm text-[#F2F0ED]/90 leading-relaxed m-0 mb-3">{current.detail}</p>
        <div className="rounded-lg border-l-2 border-amber-400 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
          <strong>Trampa Común de Retraso: </strong>
          {current.pitfall}
        </div>
      </div>
    </div>;
}