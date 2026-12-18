// ============================================================
// Sincere Glass — About page sections (paste-ready)
// Marker: SG-ABOUT-FACTORY-TRUST-V1
//
// Two independent sections for src/app/about/page.tsx:
//   1. RawMaterialSection         — 3-col grid of 原片 photos
//   2. GlobalShippingTrustStrip   — narrow horizontal trust band with 发货 photo
//
// Both self-contained. Import Image from "next/image" if not already imported.
// Place RawMaterialSection somewhere in the mid-page (after company intro,
// before equipment); place GlobalShippingTrustStrip near the bottom
// (above footer / CTA).
//
// Styling matches existing site tokens (#1C1F26 dark, #DAA745 amber accent,
// #F2F0ED off-white, #8B95A5 muted grey) used throughout other sections
// (see FactoryBrollLoop / CompanySnapshot examples).
// ============================================================

import Image from "next/image";
import Link from "next/link";

// ---------- SECTION 1 ----------
export function RawMaterialSection() {
  const photos = [{
    src: "/images/about/raw-stock-1.png",
    alt: "Sincere Glass raw float glass stock inventory in Wuhan facility — vertical storage racks",
    caption: "Estanterías de almacenamiento vertical — vidrio flotado de origen Qingdao, conservado en ambiente seco y libre de polvo"
  }, {
    src: "/images/about/raw-stock-2.png",
    alt: "Raw architectural glass stacked for cutting line feed at Sincere Glass factory",
    caption: "Stock listo para corte, preparado para las cuatro líneas de corte"
  }, {
    src: "/images/about/raw-stock-3.png",
    alt: "Full-size architectural float glass panels in Sincere Glass raw material warehouse",
    caption: "Paneles de vidrio jumbo para pedidos de templado y laminado de 3.3 m × 15 m"
  }];
  return <section className="py-20 bg-[#1C1F26]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-xs text-[#DAA745] font-semibold uppercase tracking-wider mb-3">
            Inventario de materia prima
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-4">
            Stock de vidrio flotado transparente, disponible para inicio de corte en la misma semana
          </h2>
          <p className="text-[#8B95A5] max-w-2xl mx-auto leading-relaxed">
            Mantenemos un inventario continuo de vidrio en bruto en los espesores más comunes, de modo que la mayoría de los pedidos pasan a corte en las 48 horas siguientes a la confirmación, sin esperar tres semanas por la asignación de fábrica. El stock de vidrio jumbo en tamaño completo permanece disponible para trabajos de templado y laminado de 3.3 m × 15 m.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {photos.map(p => <figure key={p.src} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#0F1115]">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <figcaption className="mt-3 text-sm text-[#8B95A5] leading-snug">
                {p.caption}
              </figcaption>
            </figure>)}
        </div>
      </div>
    </section>;
}

// ---------- SECTION 2 ----------
export function GlobalShippingTrustStrip() {
  return <section className="py-16 bg-[#0F1115]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center">
          {/* Image occupies 2 columns on md+ */}
          <div className="md:col-span-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#1C1F26]">
              <Image src="/images/about/shipping-1.png" alt="Cajas de vidrio arquitectónico de Sincere Glass cargadas para exportación en contenedor desde Wuhan" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>

          {/* Copy + stats occupy 3 columns on md+ */}
          <div className="md:col-span-3">
            <p className="text-xs text-[#DAA745] font-semibold uppercase tracking-wider mb-3">
              Envío global
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#F2F0ED] mb-4">
              Embalaje para exportación, enviado desde Shanghái y Ningbo
            </h2>
            <p className="text-[#8B95A5] leading-relaxed mb-6">
              Cada pedido se envía en cajas de madera reforzada diseñadas específicamente para el transporte de vidrio arquitectónico — protección de esquinas, papel intercalado, barrera antihumedad y tensión de flejes verificados conforme a las prácticas de embalaje CTM-2 y GB/T 17748. Gestionamos el transporte por carretera hasta Shanghái o Ningbo, la carga en contenedor y la documentación CIF/FOB según los Incoterms indicados en su orden de compra.
            </p>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#DAA745] mb-1">
                  2
                </div>
                <div className="text-xs text-[#8B95A5]">
                  Puertos de exportación (Shanghái + Ningbo)
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#DAA745] mb-1">
                  FOB / CIF
                </div>
                <div className="text-xs text-[#8B95A5]">
                  Incoterms disponibles
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#DAA745] mb-1">{"<0.3%"}</div>
                <div className="text-xs text-[#8B95A5]">
                  Roturas en tránsito
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
}

// ---------- SECTION 3 (SG-EEAT-ENTITY-V1) ----------
export function FactoryEntityDossier() {
  const equipmentLedger = [{
    line: "Intelligent CNC Cutting Lines",
    count: "4 lines",
    detail: "Optimización automatizada para planchas de vidrio flotado transparente, vidrio de baja emisividad (Low-E) y vidrio extraclaro"
  }, {
    line: "Automated Edge-Grinding Lines",
    count: "4 lines",
    detail: "Perfiles de borde con pulido plano, tipo lápiz y arista matada, previos al templado o laminado"
  }, {
    line: "Convection Tempering Furnaces",
    count: "2 furnaces",
    detail: "Templado plano y curvado de paneles jumbo de hasta 3.3 m x 15 m (radio mínimo R500 mm)"
  }, {
    line: "High-Pressure Laminating Autoclaves",
    count: "2 autoclaves",
    detail: "Laminado en seco con PVB (polivinil butiral) y SGP (SentryGlas Plus), con un autoclave jumbo de 3.3 m x 15 m"
  }, {
    line: "Insulated Glass (IGU) Assembly Lines",
    count: "2 lines",
    detail: "Doble sello (PIB + silicona estructural), con relleno de argón automatizado en línea para formatos ultragrandes"
  }, {
    line: "Ceramic Frit / Enameled Glass Line",
    count: "In-house",
    detail: "Frita cerámica por serigrafía y recubrimiento por rodillo, vitrificada de forma permanente a 650-680 °C"
  }, {
    line: "Centralized Warehousing System",
    count: "1 system",
    detail: "Racks de almacenamiento en seco para vidrio flotado en bruto y caballetes en A de acero de alta resistencia para producto terminado"
  }];
  const complianceItems = [{
    title: "Certificación obligatoria 3C (CCC) de China",
    detail: "Vidrio de seguridad: vidrio templado y vidrio laminado producidos bajo los sistemas de calidad de fábrica GB 15763.2 y GB 15763.3."
  }, {
    title: "Certificado de ensayo de fábrica (MTC) del vidrio flotado y trazabilidad por lote",
    detail: "Certificados de ensayo de fábrica (MTC) originales del vidrio flotado en bruto, junto con registros de control de calidad por lote de tensión, fragmentación y dimensiones."
  }, {
    title: "Ensayos e inspección con testigo de terceros",
    detail: "Admitimos auditorías previas al embarque designadas por el comprador y ensayos en laboratorios acreditados a través de CNAS, SGS, Intertek y TUV."
  }, {
    title: "Documentación de exportación y despacho regional",
    detail: "Factura comercial completa, lista de empaque, reserva de embarque FOB / CIF Shanghai y Ningbo, ASEAN FORM E y coordinación de SABER / SASO para Medio Oriente."
  }];
  return <section id="entity-dossier" className="py-20 bg-[#1C1F26] border-t border-[#3A4250]/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <p className="text-xs text-[#DAA745] font-semibold uppercase tracking-wider mb-3">
            Dossier de Fábrica Verificada y Auditoría
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-4">
            Entidad Manufacturera China Real, Auditable Antes de Su Primer Pedido
          </h2>
          <p className="text-[#8B95A5] leading-relaxed">
            Sincere Glass es la marca internacional de <strong className="text-[#F2F0ED]">Wuhan Xincheng Glass Co., Ltd.</strong> and{" "}
            <strong className="text-[#F2F0ED]">Hubei Xinzhicheng Glass Co., Ltd.</strong>, con sede en Wuhan, provincia de Hubei, China
            (distinta de empresas homónimas no relacionadas del sector del vidrio en el Sudeste Asiático). Los compradores pueden auditar nuestro registro legal,
            líneas de producción y registros de control de calidad por lote, directamente o mediante un recorrido en vídeo en vivo por la fábrica.
          </p>
        </div>

        {/* Corporate Identity Strip */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <div className="rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-5">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold">Entidad Legal Principal</div>
            <div className="mt-2 text-sm font-bold text-[#F2F0ED]">Wuhan Xincheng Glass Co., Ltd.</div>
            <div className="mt-1 text-xs text-[#8B95A5]">Distrito de Hannan, Wuhan, Hubei, China</div>
          </div>
          <div className="rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-5">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold">Entidad de Procesamiento de Vidrio Jumbo</div>
            <div className="mt-2 text-sm font-bold text-[#F2F0ED]">Hubei Xinzhicheng Glass Co., Ltd.</div>
            <div className="mt-1 text-xs text-[#8B95A5]">Parque Industrial de Xintan Town, Honghu, Hubei</div>
          </div>
          <div className="rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-5">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold">Trayectoria y Capacidad Operativa</div>
            <div className="mt-2 text-sm font-bold text-[#F2F0ED]">Fundada en 2005 · 20,000 m²</div>
            <div className="mt-1 text-xs text-[#8B95A5]">120+ empleados, 10 ingenieros técnicos, 3.3 m × 15 m máx.</div>
          </div>
          <div className="rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-5">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold">Verificación Directa en Fábrica</div>
            <div className="mt-2 text-sm font-bold text-[#F2F0ED]">inquiry@sincereglass.com</div>
            <div className="mt-1 text-xs text-[#8B95A5]">Auditoría in situ, vídeo en vivo de planta y envío de muestras</div>
          </div>
        </div>

        {/* Two-column Equipment Audit Ledger + Compliance Wall */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-lg font-bold text-[#F2F0ED]">Registro de Líneas de Producción Propias</h3>
              <Link href="/equipment" className="text-xs font-semibold text-[#DAA745] hover:underline">
                Recorrido Completo por los Equipos →
              </Link>
            </div>
            <div className="divide-y divide-[#3A4250]/40">
              {equipmentLedger.map(item => <div key={item.line} className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <div>
                    <div className="text-sm font-semibold text-[#F2F0ED]">{item.line}</div>
                    <div className="text-xs text-[#8B95A5] mt-0.5">{item.detail}</div>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-[#DAA745] bg-[#DAA745]/10 px-2.5 py-1 rounded-md self-start">
                    {item.count}
                  </span>
                </div>)}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-6">
            <div>
              <h3 className="text-lg font-bold text-[#F2F0ED] mb-4">
                Control de Calidad, Certificaciones y Documentación de Exportación
              </h3>
              <div className="space-y-4">
                {complianceItems.map(c => <div key={c.title} className="rounded-lg border border-[#3A4250]/40 bg-[#1C1F26]/70 p-4">
                    <div className="text-sm font-semibold text-[#F2F0ED]">{c.title}</div>
                    <p className="mt-1 text-xs text-[#8B95A5] leading-relaxed">{c.detail}</p>
                  </div>)}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#3A4250]/40 flex flex-wrap gap-3">
              <Link href="/tools" className="inline-flex items-center rounded-lg bg-[#DAA745] px-4 py-2 text-xs font-semibold text-[#1C1F26] hover:bg-[#e5b85c] transition-colors">
                Especificaciones de ensayo en calculadoras gratuitas →
              </Link>
              <Link href="/contact" className="inline-flex items-center rounded-lg border border-[#3A4250] px-4 py-2 text-xs font-semibold text-[#F2F0ED] hover:border-[#DAA745] transition-colors">
                Programar auditoría de fábrica / muestras
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>;
}