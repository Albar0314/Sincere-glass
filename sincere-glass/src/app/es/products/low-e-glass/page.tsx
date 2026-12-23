// SG-LOWE-V4-CONVERSION-ENGINE
import { Metadata } from "next";
import QuoteButton from "@/_i18n/es/components/products/QuoteButton";
import ProductComparisonTable from "@/_i18n/es/components/products/ProductComparisonTable";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
import Link from "@/_i18n/es/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import LowEHeroV4 from "@/_i18n/es/components/products/low-e/LowEHeroV4";
import LowEPriceMatrixV4 from "@/_i18n/es/components/products/low-e/LowEPriceMatrixV4";
import LowESpecTableV4 from "@/_i18n/es/components/products/low-e/LowESpecTableV4";
import LowEMobileStickyCTA from "@/_i18n/es/components/products/low-e/LowEMobileStickyCTA";
import LowEApps from "@/_i18n/es/components/products/low-e/LowEApps";
import LowEFAQ from "@/_i18n/es/components/products/low-e/LowEFAQ";
import ProductEquipmentShowcase from "@/_i18n/es/components/ProductEquipmentShowcase";
import { makeAlternates } from "@/lib/i18n";
export const metadata: Metadata = {
  title: "Fabricante de Vidrio de Baja Emisividad (Low-E) en China — Vidrio con Recubrimiento de Alta Eficiencia Energética",
  description: "Vidrio de baja emisividad (Low-E) personalizado desde China. Opciones de capa blanda (plata simple/doble/triple) y capa dura, ahorro energético del 30-50%, valor U de hasta 1.3 W/m2K, MOQ (Pedido Mínimo) de 100 m2, certificación 3C.",
  // SG-LOWE-V4-GROK-UPGRADE
  openGraph: {
    title: "Fabricante de vidrio de baja emisividad (Low-E) en China — plata simple, doble y triple | Sincere Glass",
    description: "Vidrio de baja emisividad (Low-E) de capa blanda y capa dura directo de fábrica, con templado por convección propio, eliminación automatizada de bordes y sellado de DVH (Vidrio Insulado) con más de 90 % de argón. Certificación 3C.",
    url: "https://sincereglass.com/products/low-e-glass",
    type: "website",
    images: [{
      url: "https://sincereglass.com/images/products/low-e.jpg",
      width: 1200,
      height: 630,
      alt: "Sincere Glass custom Low-E coated architectural glass panels"
    }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Fabricante de vidrio de baja emisividad (Low-E) en China — Sincere Glass",
    description: "Vidrio de baja emisividad (Low-E) de plata simple, doble y triple procesado en planta propia (templado por convección + eliminación automatizada de bordes + DVH (Vidrio Insulado) con 90 % de argón). Cotización FOB Wuhan en 24 h.",
    images: ["https://sincereglass.com/images/products/low-e.jpg"]
  },
  alternates: makeAlternates("/products/low-e-glass", "es")
};
const faqItems = [{
  q: "What is the MOQ and lead time for custom Low-E glass orders?",
  a: "Standard MOQ is 100 m2 for common single-silver or double-silver Low-E IGUs and 200-500 m2 for triple-silver, custom tints, or oversized panels. Standard production lead time is 10-18 working days; oversized or triple-pane Low-E orders take 18-25 working days EXW/FOB Wuhan."
}, {
  q: "Should I specify soft-coat or hard-coat Low-E for my project?",
  a: "For 90% of commercial facades and residential windows, soft-coat (sputtered) Low-E sealed inside an argon IGU delivers far better U-values (1.3-1.6 W/m2K) and solar control (SHGC 0.20-0.45). Hard-coat (pyrolytic) Low-E is only needed when the glass must be used as a single monolithic pane or bent after coating."
}, {
  q: "Should the Low-E coating go on Surface #2 or Surface #3?",
  a: "Put Low-E on Surface #2 (inner face of the outer pane) in hot or mixed climates to block summer solar heat gain before it enters the building. Put it on Surface #3 (outer face of the inner pane) in cold, heating-dominated climates to maximize passive winter solar gain while keeping indoor heat inside."
}, {
  q: "How do you prevent Low-E coating oxidation or edge failure?",
  a: "Soft-coat Low-E contains microscopic silver layers that oxidize if exposed to moisture. In our Wuhan plant, we run automated perimeter edge deletion before dual-seal PIB + structural silicone IGU assembly so the coating is permanently sealed inside a dry argon cavity."
}, {
  q: "Can you temper Low-E glass and match color across batches?",
  a: "Yes. We source temperable Low-E jumbo sheets from Tier-1 Chinese float mills (CSG, Xinyi, Taiwan Glass) from the same coating run, then cut, edge, temper, and seal in-house on our convection furnaces to maintain uniform exterior reflectance and color consistency."
}, {
  q: "What details do you need for a 24-hour Low-E factory quote?",
  a: "Send your target U-value and SHGC (or coating preference: Single/Double/Triple Silver), glass build-up (e.g., 6T+12Ar+6T), panel dimensions and quantities, and destination port. We check manufacturability and reply within 24 hours with itemized EXW/FOB Wuhan pricing."
}];
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map(f => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a
    }
  }))
};
const productSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Architectural Glass Manufacturing",
  name: "Vidrio de baja emisividad (Low-E)",
  description: "Vidrio de baja emisividad con recubrimiento de alta eficiencia energética (capa blanda y capa dura de plata simple, doble y triple). Refleja el calor y transmite la luz.",
  image: "https://sincereglass.com/images/products/insulated.jpg",
  category: "Vidrio arquitectónico",
  provider: {
    "@type": "Organization",
    name: "Sincere Glass",
    url: "https://sincereglass.com"
  },
  areaServed: {
    "@type": "Place",
    name: "Worldwide"
  },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Architects, Contractors, Facade Engineers, Glass Importers"
  }
};
const LOWE_TECH_ROWS = [{
  factor: "In-House Tempering & Edge Deletion",
  sincere: "Convection tempering + automated perimeter edge deletion + 90% argon IGU sealing within hours (zero blackened edges).",
  trader: "Ships coated sheets across 2-3 plants - humidity oxidizes silver layers before sealing.",
  smallShop: "Radiation furnaces overheat silver coatings; manual grinding misses edges and corrodes in 1-2 years."
}, {
  factor: "Same-Batch Facade Color Match",
  sincere: "Locks Tier-1 float (CSG / Xinyi / Taiwan Glass) from one coating campaign so elevations show zero patchwork tint.",
  trader: "Mixes leftover distributor stock from different runs - visible color mismatch on facades.",
  smallShop: "Small-lot remnants with no coating batch traceability."
}];
const otherProducts = products.filter(p => p.slug !== "low-e-glass").slice(0, 3);
export default function LowEGlassPage() {
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(productSchema)
    }} />
      <main className="pb-20 md:pb-0">
        {/* 1. V4 Conversion Hero with 3-Step Instant Low-E Configurator */}
        <LowEHeroV4 />

        {/* 2. Indicative FOB Pricing & Optical/Thermal Matrix */}
        <LowEPriceMatrixV4 />

        {/* 3. Plain-Spoken Service & Headache-Prevention Matrix */}
        <ProductComparisonTable product="Low-E Glass" technicalRows={LOWE_TECH_ROWS} />

        {/* 4. Parseable Technical Specification Table + Free Building Codes PDF */}
        <LowESpecTableV4 />

        <section className="py-10 bg-brand-lighter border-b border-black/5">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="rounded-2xl bg-brand-dark text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                  Recurso gratuito para especificadores (PDF de 11 páginas)
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  ¿Aún consulta IECC, EN 1279 o las normativas energéticas GB?
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Descargue nuestro PDF de 11 páginas con la comparación global de códigos de construcción para vidrio arquitectónico: descarga inmediata, sin necesidad de registro.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a href="/downloads/glass-building-codes-comparison.pdf" target="_blank" rel="noopener noreferrer" className="px-5 py-3 bg-white hover:bg-white/90 text-brand-dark font-semibold text-sm rounded-lg transition-colors">
                  Descargar PDF gratis ↓
                </a>
                <QuoteButton product="Low-E Glass" label="Consulte a un ingeniero" className="px-5 py-3 border border-white/25 hover:border-brand-accent text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer" />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Factory Proof — Equipment + Warehouse & Dispatch Footage */}
        <section className="py-10 bg-brand-lighter">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase categoryKey="tempering" heading="Hojas de baja emisividad (Low-E) templadas en planta, sin intermediarios externos" tagline="Coated glass arrives at our Wuhan plant and is cut, edged, and tempered on-site before shipping." />
          </div>
        </section>

        {/* SG-FACTORY-VIDEOS-202612 */}
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-8">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Almacén y Despacho
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Almacenamiento de Vidrio Terminado y Despacho desde Fábrica
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Cada pedido de vidrio de baja emisividad (Low-E) se prepara en caballetes de acero en forma de A en nuestra planta de 20,000 m² en Wuhan y se despacha directamente desde la puerta de la fábrica.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed videoId="ISj_xLTZYEc" title="Almacenamiento en bastidores tipo A de vidrio arquitectónico terminado" aspectRatio="16/9" />
                  <VideoSchema videoId="ISj_xLTZYEc" name="Finished architectural glass A-frame rack storage" description="Paneles de vidrio de seguridad arquitectónico terminados, organizados en bastidores tipo A de acero resistente dentro del almacén de Sincere Glass en Wuhan, antes del despacho." uploadDate="2026-12-01" duration="PT10S" />
                </div>
                <p className="mt-3 text-xs text-white/60">
                  Paneles de vidrio de seguridad terminados dispuestos en bastidores tipo A de acero en nuestro almacén de producto terminado en Wuhan.
                </p>
              </div>
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed videoId="7jN6dhjsXls" title="Camión de transporte de vidrio cargado saliendo de la puerta de la fábrica de Wuhan" aspectRatio="16/9" />
                  <VideoSchema videoId="7jN6dhjsXls" name="Loaded glass transport truck departing Wuhan factory gate" description="Pedido de vidrio arquitectónico terminado cargado en un camión de transporte, saliendo de la puerta de la fábrica de Sincere Glass en Wuhan, China." uploadDate="2026-12-01" />
                </div>
                <p className="mt-3 text-xs text-white/60">
                  Envío de vidrio arquitectónico cargado saliendo directamente desde la puerta de nuestra fábrica en Wuhan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Applications + Buyer-Intent FAQ */}
        {/* SG-QC-VIDEOS-20261221-V1 */}
        <section className="py-16 md:py-20 bg-[#12161F] border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-2">Prueba de control de calidad de la fábrica de Wuhan</p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#F2F0ED] tracking-tight">
                  Inspección previa al envío de bordes y sellos de DVH (Vidrio Insulado) de baja emisividad (Low-E)
                </h2>
                <p className="mt-3 text-sm text-[#8B95A5] leading-relaxed">
                  Antes del embalaje para exportación en Wuhan, China, nuestros inspectores de control de calidad examinan cada unidad de vidrio insulado (DVH) de baja emisividad (Low-E) con capa blanda bajo luz de alta intensidad, para verificar que el borde sin recubrimiento sea limpio y de 10-15 mm, que la continuidad de la silicona del doble sello sea uniforme y que no haya imperfecciones superficiales.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-[#CBD5E1]">
                  <li><strong className="text-[#DAA745]">1.</strong> Inspección con linterna y guantes blancos a lo largo de todo el perímetro del doble sello</li>
                  <li><strong className="text-[#DAA745]">2.</strong> Trazabilidad por lote vinculada al certificado de ensayo de fábrica (MTC) del vidrio flotado Tier-1 y a los registros de la certificación 3C de China</li>
                  <li><strong className="text-[#DAA745]">3.</strong> Inspección presencial opcional por CNAS / SGS / Intertek / TUV a solicitud</li>
                </ul>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-xl overflow-hidden border border-[#3A4250]/60 shadow-lg">
                  <YouTubeEmbed videoId="qV2tcI5b4EY" title="Control de Calidad Previo al Envío de Vidrio Templado e Insulado - Sincere Glass Wuhan" aspectRatio="16/9" />
                  <VideoSchema videoId="qV2tcI5b4EY" name="Pre-Shipment Tempered & Insulated Glass QC Check - Sincere Glass Wuhan" description="Inspección de control de calidad en primer plano en la fábrica de Sincere Glass en Wuhan, China: inspección con linterna y guantes blancos a lo largo del borde del doble sello de vidrio insulado templado de baja emisividad (Low-E) antes del embalaje para exportación." uploadDate="2026-12-22" duration="PT14S" />
                </div>
              </div>
            </div>
          </div>
        </section>
        <LowEApps />
        <LowEFAQ faqItems={faqItems} />

        {/* 7. Final Conversion CTA */}
        <section className="py-20 md:py-24 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">
              Respuesta de fábrica en 24 horas
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Envíe sus Objetivos Térmicos para Obtener una Cotización Directa de Vidrio de Baja Emisividad (Low-E) desde Wuhan
            </h2>
            <p className="mt-4 text-white/65 text-base sm:text-lg">
              Comparta su valor U objetivo, FS (Factor Solar), dimensiones de panel y puerto de destino. Le recomendaremos la composición de vidrio de baja emisividad (Low-E) más rentable y le enviaremos una cotización detallada EXW/FOB en un plazo de 24 horas.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteButton product="Low-E Glass" label="Obtener cotización gratuita de fábrica" />
              <a href="https://wa.me/8615927343932?text=Hi%2C%20I%20would%20like%20a%20factory%20quote%20for%20Low-E%20glass." target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 border border-white/25 hover:border-brand-accent text-white font-medium rounded-md transition-colors text-center">
                WhatsApp con Ventas de Ingeniería
              </a>
              <a href="mailto:inquiry@sincereglass.com" className="px-7 py-3.5 border border-white/15 hover:border-white/40 text-white/80 font-medium rounded-md transition-colors text-center">
                inquiry@sincereglass.com
              </a>
            </div>
          </div>
        </section>

        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:product-hub */}
        <section className="border-t border-black/5 bg-white py-14">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight">
              Herramientas de ingeniería y guías técnicas
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Cuantifique el ahorro energético del vidrio de baja emisividad (Low-E), calcule los envíos por contenedor y optimice las especificaciones de acristalamiento de fachada.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link href="/tools/triple-pane-roi-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Calculadora de ROI de triple acristalamiento y Low-E
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Estime el ahorro anual en climatización (HVAC) y el período de recuperación de la inversión en acristalamiento.
                </p>
              </Link>
              <Link href="/tools/glass-container-load-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Calculadora de carga de contenedor
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Estime la capacidad de envío en contenedores de 20 y 40 pies para unidades de DVH (Vidrio Insulado) con recubrimiento.
                </p>
              </Link>
              <Link href="/blog/u-factor-and-shgc-explained" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Thermal
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Factor U y FS (Factor Solar) explicados
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Selección de recubrimientos de baja emisividad (Low-E) en cara #2 o #3 según el clima.
                </p>
              </Link>
              <Link href="/blog/double-pane-vs-triple-pane-glass" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Comparativa
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Vidrio de doble hoja vs. triple hoja
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Combinación de vidrio de baja emisividad (Low-E) con capa blanda y cámaras dobles o triples.
                </p>
              </Link>
              <Link href="/blog/curtain-wall-glass-specification" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Facade
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Especificación de Vidrio para Muro Cortina
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Tensión térmica, recubrimientos ópticos y cumplimiento normativo en fachadas.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="py-16 md:py-24 bg-brand-lighter">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight mb-8">
              Otros productos de vidrio arquitectónico
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherProducts.map(p => <Link key={p.slug} href={"/products/" + p.slug} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={p.image} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="33vw" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                      {p.name}
                    </h3>
                  </div>
                </Link>)}
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Sticky Dual-Channel Conversion Bar */}
      <LowEMobileStickyCTA />
    </>;
}