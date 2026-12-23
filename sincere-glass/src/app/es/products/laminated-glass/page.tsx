// SG-LAMINATED-V3-CONVERSION-ENGINE
import { Metadata } from "next";
import QuoteButton from "@/_i18n/es/components/products/QuoteButton";
import Link from "@/_i18n/es/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import LaminatedHeroV3 from "@/_i18n/es/components/products/laminated/LaminatedHeroV3";
import LaminatedPriceMatrix from "@/_i18n/es/components/products/laminated/LaminatedPriceMatrix";
import MobileStickyCTA from "@/_i18n/es/components/products/laminated/MobileStickyCTA";
import ProductComparisonTable from "@/_i18n/es/components/products/ProductComparisonTable";
import LaminatedSpecTable from "@/_i18n/es/components/products/laminated/LaminatedSpecTable";
import LaminatedApps from "@/_i18n/es/components/products/laminated/LaminatedApps";
import LaminatedFAQ from "@/_i18n/es/components/products/laminated/LaminatedFAQ";
import { makeAlternates } from "@/lib/i18n";
import ProductEquipmentShowcase from "@/_i18n/es/components/ProductEquipmentShowcase";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
export const metadata: Metadata = {
  title: "Fabricante de Vidrio Laminado en China — Lámina Intermedia PVB (polivinil butiral) y SGP (SentryGlas Plus)",
  description: "Vidrio laminado de seguridad a medida desde China. Opciones de lámina intermedia PVB (polivinil butiral) y SGP (SentryGlas Plus), bloqueo UV del 99 %, aislamiento acústico superior. Autoclave de hasta 3,3 m × 15 m. Certificación 3C.",
  openGraph: {
    title: "Fabricante de Vidrio Laminado — Sincere Glass",
    description: "Vidrio laminado de seguridad con lámina intermedia PVB (polivinil butiral)/SGP (SentryGlas Plus). Bloqueo UV del 99%, aislamiento acústico, resistencia a la intrusión. Certificación 3C.",
    url: "https://sincereglass.com/products/laminated-glass",
    images: [{
      url: "https://sincereglass.com/images/products/laminated.jpg"
    }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Fabricante de vidrio laminado en China - Sincere Glass",
    description: "Vidrio de seguridad laminado con PVB (polivinil butiral), PVB acústico y SGP (SentryGlas Plus) de hasta 3.3 m x 15 m. Cotización FOB Wuhan en 24 h.",
    images: ["https://sincereglass.com/images/products/laminated.jpg"]
  },
  alternates: makeAlternates("/products/laminated-glass", "es")
};
const faqItems = [{
  q: "What is your MOQ and production lead time for laminated glass?",
  a: "Standard MOQ is 100 m2 for common PVB laminated thicknesses (10.76mm to 21.52mm) and 200 m2 for SGP structural or jumbo panels. Standard lead time is 10-18 working days from deposit confirmation; jumbo or multi-ply SGP orders take 18-25 working days EXW/FOB Wuhan."
}, {
  q: "When should I specify SGP interlayer instead of standard PVB?",
  a: "Choose SGP (ionoplast interlayer) for exposed-edge exterior balustrades, glass floors, overhead structural canopies, and hurricane-rated facades. SGP is roughly 5x stronger and up to 100x stiffer than standard PVB, resists edge moisture delamination far better, and holds load even if both glass plies break."
}, {
  q: "Can you manufacture jumbo laminated panels and ship them safely?",
  a: "Yes. Our Wuhan plant operates two high-pressure autoclaves, including a jumbo autoclave capable of 3.3 m x 15 m panels. Standard sizes ship in 20ft GP or 40ft HQ containers; panels taller than 2.4 m or longer than 5.8 m are crated for Open-Top (OT) containers with reinforced A-frames."
}, {
  q: "How do you prevent edge delamination and bubbles during production?",
  a: "All PVB and SGP layup runs inside a temperature- and humidity-controlled cleanroom before vacuum de-airing and a 2.5-hour autoclave cycle at 140 C and 12 bar. Every batch undergoes visual inspection and periodic boil-test verification to GB 15763.3-2009."
}, {
  q: "What certifications and test reports come with export orders?",
  a: "All laminated glass carries China 3C (CCC) certification under GB 15763.3-2009. We supply float glass Mill Test Certificates (MTC), interlayer material documentation, and batch QC inspection reports, and can coordinate third-party testing to ASTM C1172 or EN 14449 when specified."
}, {
  q: "What details do I need to send for an accurate laminated glass quote?",
  a: "Send your glass build-up (e.g., 8T + 1.52 SGP + 8T), substrate (clear, low-iron, or tinted), panel sizes and quantities (or CAD files for holes/notches), and destination port. Our engineering sales team replies within 24 hours with an itemized EXW or FOB Wuhan quotation."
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
  name: "Vidrio laminado",
  description: "Vidrio laminado de seguridad con lámina intermedia PVB (polivinil butiral)/SGP (SentryGlas Plus). Bloqueo UV del 99%, aislamiento acústico superior.",
  image: "https://sincereglass.com/images/products/laminated.jpg",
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
const LAMI_TECH_ROWS = [{
  factor: "Cleanroom & 140 C Autoclave",
  sincere: "Humidity-controlled cleanroom layup + 140 C / 12 bar autoclave up to 3.3 m x 15 m (zero edge bubbles or delamination).",
  trader: "Cannot control workshop humidity or autoclave pressure at outsourced plants.",
  smallShop: "Vacuum-bag EVA ovens only - prone to edge yellowing and moisture delamination outdoors."
}, {
  factor: "True PVB, Acoustic PVB & SGP",
  sincere: "In-house tempering + genuine PVB, tri-layer acoustic PVB & rigid SGP with boil-test verification.",
  trader: "Occasionally swaps SGP or acoustic PVB for generic film without telling buyers.",
  smallShop: "Buys tempered plies externally - bow mismatch causes hazy interlayer bonding."
}];
const otherProducts = products.filter(p => p.slug !== "laminated-glass");
export default function LaminatedGlassPage() {
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(productSchema)
    }} />
      <main className="pb-20 md:pb-0">
        {/* 1. V3 Conversion Hero with 3-Step Instant Spec & Quote Builder */}
        <LaminatedHeroV3 />

        {/* 2. Transparent Indicative FOB Price & Spec Matrix with Row-Level Quote Buttons */}
        <LaminatedPriceMatrix />

        {/* 3. Single Unified Factory + Plain-Spoken Service Comparison */}
        <ProductComparisonTable product="Laminated Glass" technicalRows={LAMI_TECH_ROWS} />

        {/* 4. Parseable Spec Table + Free 11-Page Building Codes PDF */}
        <LaminatedSpecTable />

        <section className="py-10 bg-brand-lighter border-b border-black/5">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="rounded-2xl bg-brand-dark text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">Recurso gratuito para especificadores (PDF de 11 páginas)</div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">¿Sigue comparando códigos de construcción antes de realizar su pedido?</h3>
                <p className="mt-1.5 text-sm text-white/70">Descargue nuestra referencia comparativa de los requisitos de acristalamiento de seguridad de US IBC/ASTM, EU EN 14449, China GB 15763 y la norma australiana AS — descarga inmediata, sin registro.</p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a href="/downloads/glass-building-codes-comparison.pdf" target="_blank" rel="noopener noreferrer" className="px-5 py-3 bg-white hover:bg-white/90 text-brand-dark font-semibold text-sm rounded-lg transition-colors">Descargar PDF gratis ↓</a>
                <QuoteButton product="Laminated Glass" label="Consulte a un ingeniero" className="px-5 py-3 border border-white/25 hover:border-brand-accent text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer" />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Factory Proof — Autoclave Footage & Equipment */}
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Imágenes de la fábrica
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Dentro de nuestro autoclave de laminado de 3.3 m × 15 m
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Vidrio laminado con PVB (polivinil butiral) y SGP (SentryGlas Plus) en ciclo dentro de nuestro autoclave de alta presión a 140°C y 12 bar en Wuhan.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed videoId="inNYYEAnWOo" title="Interior del autoclave de laminado" aspectRatio="16/9" autoLoad />
              <VideoSchema videoId="inNYYEAnWOo" name="Laminating autoclave in operation" description="Producción de vidrio laminado — unión de lámina intermedia PVB (polivinil butiral) y SGP (SentryGlas Plus) en el autoclave en Sincere Glass Wuhan." uploadDate="2026-11-03" duration="PT20S" />
            </div>
          </div>
        </section>

        <section className="py-10 bg-brand-lighter">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase categoryKey="laminating" heading="140 °C, 12 bar, 2,5 horas en nuestro autoclave" tagline="Two high-pressure autoclaves — one at jumbo 3.3 m × 15 m capacity." />
          </div>
        </section>

        {/* 5. Technical Specs & Architectural Applications */}
        
        <LaminatedApps />

        <div className="bg-white border-y border-black/5 py-6">
          <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-brand-muted">
            <span>¿Necesita datos técnicos detallados sobre acústica, rigidez del SGP (SentryGlas Plus) o adhesión en autoclave?</span>
            <div className="flex flex-wrap gap-4 font-medium">
              <Link href="/blog/acoustic-laminated-glass-guide" className="text-brand-dark hover:text-brand-accent underline underline-offset-4">
                Guía acústica STC (Clase de Transmisión Sonora)/OITC →
              </Link>
              <Link href="/blog/sgp-vs-pvb-interlayer-cost" className="text-brand-dark hover:text-brand-accent underline underline-offset-4">
                Costo de SGP (SentryGlas Plus) vs. PVB (polivinil butiral) →
              </Link>
              <Link href="/blog/how-is-laminated-glass-made" className="text-brand-dark hover:text-brand-accent underline underline-offset-4">
                Proceso de autoclave →
              </Link>
            </div>
          </div>
        </div>

        {/* 6. Buyer-Intent FAQ */}
        <LaminatedFAQ faqItems={faqItems} />

        {/* 7. Final Conversion CTA */}
        <section className="py-20 md:py-24 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">
              Respuesta de fábrica en 24 horas
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Envíe su listado de vidrio laminado para una cotización directa desde Wuhan
            </h2>
            <p className="mt-4 text-white/65 text-base sm:text-lg">
              Comparta la composición de espesores, el tipo de lámina intermedia (PVB (polivinil butiral) / PVB acústico / SGP (SentryGlas Plus)), las dimensiones de los paneles y el puerto de destino. Respondemos con precios EXW / FOB y especificaciones de embalaje en cajones en un plazo de 24 horas.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteButton product="Laminated Glass" label="Obtener cotización gratuita de fábrica" />
              <a href="https://wa.me/8615927343932?text=Hi%2C%20I%20would%20like%20a%20factory%20quote%20for%20laminated%20glass." target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 border border-white/25 hover:border-brand-accent text-white font-medium rounded-md transition-colors text-center">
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
              Dimensione paneles de vidrio laminado jumbo, estime el embalaje de exportación en cajones y compare láminas intermedias de PVB (polivinil butiral) vs. SGP (SentryGlas Plus).
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link href="/tools/glass-max-panel-size-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Calculadora de tamaño máximo de panel
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Verifique el tamaño del panel de vidrio laminado frente a nuestro autoclave de 3.3m x 15m. ¿Necesita paneles sobredimensionados de más de 2.4m x 3.6m? Consulte nuestra página dedicada de <Link href="/products/jumbo-glass" className="text-brand-accent underline hover:opacity-80">Vidrio jumbo (3.3 m x 15 m)</Link> .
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
                  Calcule el tonelaje de vidrio laminado multicapa y el embalaje en cajones.
                </p>
              </Link>
              <Link href="/blog/acoustic-laminated-glass-guide" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Guía acústica
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Vidrio laminado acústico (STC (Clase de Transmisión Sonora) y OITC)
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Compare PVB acústico vs. SGP (SentryGlas Plus) y el aislamiento acústico del DVH (Vidrio Insulado) asimétrico.
                </p>
              </Link>
              <Link href="/blog/tempered-glass-vs-laminated-glass" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Comparativa
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Vidrio templado vs. vidrio laminado
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Retención tras la rotura, acústica y normativa de acristalamiento de seguridad.
                </p>
              </Link>
              <Link href="/blog/sgp-vs-pvb-interlayer-cost" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Interlayer
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Costo de la lámina intermedia: SGP (SentryGlas Plus) vs. PVB (polivinil butiral)
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Rigidez estructural, durabilidad del borde expuesto y precios.
                </p>
              </Link>
              <Link href="/blog/how-is-laminated-glass-made" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Process
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Cómo se fabrica el vidrio laminado
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Ensamblaje en sala limpia, desaireación al vacío y unión en autoclave.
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
      <MobileStickyCTA />
    </>;
}