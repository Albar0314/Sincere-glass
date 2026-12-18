// SG-ENAMELED-V41-CONVERSION-ENGINE
import { Metadata } from "next";
import QuoteButton from "@/_i18n/es/components/products/QuoteButton";
import ProductComparisonTable from "@/_i18n/es/components/products/ProductComparisonTable";
import Link from "@/_i18n/es/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import EnamelHeroV4 from "@/_i18n/es/components/products/enameled/EnamelHeroV4";
import EnamelPriceMatrixV4 from "@/_i18n/es/components/products/enameled/EnamelPriceMatrixV4";
import EnamelSpecTableV4 from "@/_i18n/es/components/products/enameled/EnamelSpecTableV4";
import EnamelMobileStickyCTA from "@/_i18n/es/components/products/enameled/EnamelMobileStickyCTA";
import EnamelApps from "@/_i18n/es/components/products/enameled/EnamelApps";
import EnamelFAQ from "@/_i18n/es/components/products/enameled/EnamelFAQ";
import ProductEquipmentShowcase from "@/_i18n/es/components/ProductEquipmentShowcase";
import { makeAlternates } from "@/lib/i18n";
export const metadata: Metadata = {
  title: "Fabricante de vidrio esmaltado y con frita cerámica en China — RAL y diseños personalizados",
  description: "Vidrio spandrel con frita cerámica y esmaltado directo de fábrica, desde Wuhan, China. Cocción permanente a 620 C, igualación RAL/Pantone, blanco puro en vidrio extraclaro, frita por serigrafía y digital, MOQ (Pedido Mínimo) 100 m2, certificación 3C.",
  openGraph: {
    title: "Fabricante de vidrio esmaltado y con frita cerámica en China | Sincere Glass",
    description: "Vidrio spandrel con frita cerámica permanente a 620 C. Igualación RAL/Pantone personalizada, sustrato de vidrio extraclaro, impresión por serigrafía y digital. Cotización FOB Wuhan en 24 h.",
    url: "https://sincereglass.com/products/enameled-glass",
    type: "website",
    images: [{
      url: "https://sincereglass.com/images/products/enameled.jpg",
      width: 1200,
      height: 630,
      alt: "Sincere Glass custom ceramic frit and enameled architectural glass"
    }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Fabricante de vidrio esmaltado y con frita cerámica en China — Sincere Glass",
    description: "Vidrio spandrel con frita cerámica fusionada a 620 C, patrones de puntos de control solar y fachadas seguras para aves. Muestras físicas de color antes de la producción en serie. Cotización FOB Wuhan en 24 h.",
    images: ["https://sincereglass.com/images/products/enameled.jpg"]
  },
  alternates: makeAlternates("/products/enameled-glass", "es")
};
const faqItems = [{
  q: "What is the MOQ and lead time for custom ceramic frit / enameled glass?",
  a: "Standard MOQ is 100 m2 for common solid spandrel colors or standard dot/line patterns, and 200 m2 for custom silk-screen patterns. Standard lead time is 12-20 working days EXW/FOB Wuhan. Custom RAL/Pantone color formulation and physical sample firing add 5-7 working days prior to mass production."
}, {
  q: "How do I choose between silk-screen and digital ceramic frit printing?",
  a: "Silk-screen printing is more economical for orders above 250-300 m2 with repeating single-color dots, lines, or solid spandrels, despite a one-time screen setup fee. Digital ceramic frit requires zero screen fees and is ideal for multi-color designs, fading gradients, or small-batch custom artwork."
}, {
  q: "Why does white ceramic frit look green on standard clear glass?",
  a: "Standard clear float glass contains ~0.11% iron oxide, which casts a noticeable green tint over white or light pastel enamels. Specifying ultra-clear low-iron float (Fe2O3 < 0.01%) eliminates this green shift and delivers crisp, true-white architectural spandrels."
}, {
  q: "Which surface should the ceramic frit face in a facade or IGU?",
  a: "Ceramic frit should never be exposed on exterior Surface #1 where weathering and dirt accumulate. Best practice is placing frit on Surface #2 or #3 inside a sealed insulated glass unit (IGU), or bonded inside a PVB/SGP laminated interlayer."
}, {
  q: "Can enameled glass be cut or drilled after firing?",
  a: "No. Because inorganic ceramic frit is permanently fused into the glass at ~620 C during the tempering or heat-strengthening cycle, all cutting, edge polishing, CNC hole drilling, and cutouts must be finalized before printing and firing."
}, {
  q: "What details do you need for a 24-hour ceramic frit factory quote?",
  a: "Send your glass thickness and substrate (clear vs. low-iron), RAL or Pantone color code, pattern coverage percentage or CAD file, assembly type (monolithic, laminated, or IGU), panel sizes and quantities, and destination port. We respond within 24 hours with itemized EXW/FOB Wuhan pricing."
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
  name: "Vidrio esmaltado / con frita cerámica",
  description: "Vidrio spandrel con frita cerámica cocida a 620 C de forma permanente y vidrio esmaltado. Igualación RAL/Pantone personalizada, impresión de frita por serigrafía y digital, certificación 3C.",
  image: "https://sincereglass.com/images/products/enameled.jpg",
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
const ENAMEL_TECH_ROWS = [{
  factor: "620 C True Frit vs. Cold Paint",
  sincere: "Inorganic ceramic frit permanently fused into glass at 620 C during tempering - zero peeling, bubbling, or UV fading.",
  trader: "Sometimes substitutes cheaper low-temp organic paint on spandrels without telling buyers.",
  smallShop: "Cold-painted or film-backed glass that yellows and delaminates in 2-5 years."
}, {
  factor: "True Whites & Physical Swatch",
  sincere: "Floor-stocked low-iron float (no green tint on white) + real fired glass color mockup before mass production.",
  trader: "Quotes clear float by default (white turns mint-green) and sends digital renders only.",
  smallShop: "Skips sample firing and outsources tempering/IGU sealing to separate plants."
}];
const otherProducts = products.filter(p => p.slug !== "enameled-glass");
export default function EnamelGlassPage() {
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(productSchema)
    }} />
      <main className="pb-20 md:pb-0">
        {/* 1. V4.1 Conversion Hero with 4-Step Ceramic Frit Configurator */}
        <EnamelHeroV4 />

        {/* 2. Indicative FOB Pricing & Process Matrix */}
        <EnamelPriceMatrixV4 />

        {/* 5. Plain-Spoken Service & Headache-Prevention Matrix */}
        <ProductComparisonTable product="Ceramic Frit Glass" technicalRows={ENAMEL_TECH_ROWS} />

        {/* 6. Parseable Technical Specification Table + Free Building Codes PDF */}
        <EnamelSpecTableV4 />

        <section className="py-10 bg-brand-lighter border-b border-black/5">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="rounded-2xl bg-brand-dark text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                  Recurso gratuito para especificadores (PDF de 11 páginas)
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  ¿Especifica vidrio spandrel o acristalamiento seguro para aves según normativas de distintos países?
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Descargue nuestro PDF de 11 páginas «Comparativa global de códigos de construcción para vidrio arquitectónico», que abarca IBC (Código Internacional de Construcción)/ASTM de EE. UU., EN de la UE, GB de China y AS de Australia — descarga inmediata, sin registro.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a href="/downloads/glass-building-codes-comparison.pdf" target="_blank" rel="noopener noreferrer" className="px-5 py-3 bg-white hover:bg-white/90 text-brand-dark font-semibold text-sm rounded-lg transition-colors">
                  Descargar PDF gratis ↓
                </a>
                <QuoteButton product="Ceramic Frit Glass" label="Solicitar muestra de color" className="px-5 py-3 border border-white/25 hover:border-brand-accent text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer" />
              </div>
            </div>
          </div>
        </section>

        {/* 7. Factory Proof — Real In-House Enameling Line Equipment Photos */}
        <section className="py-10 bg-brand-lighter">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase categoryKey="enameling" heading="Serigrafía e impresión digital de frita cerámica en planta propia" tagline="Ceramic enamel printed and fused permanently into tempered glass inside our 20,000 m2 Wuhan facility." />
          </div>
        </section>

        {/* Applications + Buyer-Intent FAQ */}
        <EnamelApps />
        <EnamelFAQ faqItems={faqItems} />

        {/* Final Conversion CTA */}
        <section className="py-20 md:py-24 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">
              Respuesta de fábrica en 24 horas · Maqueta física de color
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Envíe su código RAL o patrón CAD para una cotización directa desde Wuhan
            </h2>
            <p className="mt-4 text-white/65 text-base sm:text-lg">
              Comparta su código de color, cobertura del patrón, sustrato de vidrio y listado de paneles. Verificamos la viabilidad de fabricación y respondemos en 24 horas con precios desglosados EXW/FOB y el plazo de entrega de la muestra.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteButton product="Ceramic Frit Glass" label="Obtener cotización gratuita de fábrica" />
              <a href="https://wa.me/8615927343932?text=Hi%2C%20I%20would%20like%20a%20factory%20quote%20for%20ceramic%20frit%20%2F%20enameled%20glass." target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 border border-white/25 hover:border-brand-accent text-white font-medium rounded-md transition-colors text-center">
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
              Consulte los límites de tamaño de paneles de vidrio con frita cerámica, planifique el embalaje en cajones de exportación y compare las especificaciones de frita serigráfica frente a frita digital.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link href="/blog/fritted-glass-complete-guide" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Guía principal
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Guía completa de vidrio con frita y vidrio con frita cerámica
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Costo de serigrafía frente a digital, cobertura de FS (Factor Solar) y reglas 2x4 de fachada segura para aves.
                </p>
              </Link>
              <Link href="/blog/spandrel-glass-guide" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Especificación de fachada
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Guía de especificación de vidrio spandrel
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Prevención de choque térmico, opacificadores e igualación de color en muro cortina.
                </p>
              </Link>
              <Link href="/tools/glass-max-panel-size-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Calculadora de tamaño máximo de panel
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Consulte los límites dimensionales de vidrio templado jumbo y vidrio con frita cerámica de hasta 3.3m x 15m.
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
                  Estime la disposición de cajones de 20 y 40 pies y el peso de carga útil de vidrio.
                </p>
              </Link>
              <Link href="/blog/architectural-glass-types-guide" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Descripción general
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Guía de tipos de vidrio arquitectónico
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Cómo se combina el vidrio esmaltado con configuraciones de vidrio templado, vidrio laminado y DVH (Vidrio Insulado).
                </p>
              </Link>
              <Link href="/blog/architectural-glass-applications-guide" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Aplicaciones
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Guía de aplicaciones del vidrio arquitectónico
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Selección de frita decorativa y vidrio de seguridad según la zona del edificio.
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
                    <p className="mt-1 text-xs text-brand-muted line-clamp-1">
                      {p.tagline}
                    </p>
                  </div>
                </Link>)}
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Sticky Dual-Channel Conversion Bar */}
      <EnamelMobileStickyCTA />
    </>;
}