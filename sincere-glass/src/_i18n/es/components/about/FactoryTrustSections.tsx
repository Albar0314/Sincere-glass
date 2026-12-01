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
    caption: "Paneles de vidrio jumbo para pedidos de templado y laminado de 3 m × 15 m"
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
            Mantenemos inventario continuo de vidrio en bruto en los espesores más comunes, por lo que la mayoría de los pedidos entran en corte en un plazo de 48 horas tras la confirmación — sin esperas de tres semanas por asignación de fábrica. Disponemos de existencias de vidrio jumbo en formato completo para trabajos de templado y laminado de 3 m × 15 m.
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