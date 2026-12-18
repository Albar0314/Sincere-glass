// SG-INSULATED-V4-CONVERSION-ENGINE
import { Metadata } from "next";
import QuoteButton from "@/_i18n/es/components/products/QuoteButton";
import Link from "@/_i18n/es/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import { makeAlternates } from "@/lib/i18n";
import IGUHeroV4 from "@/_i18n/es/components/products/insulated/IGUHeroV4";
import IGUPriceMatrixV4 from "@/_i18n/es/components/products/insulated/IGUPriceMatrixV4";
import ProductComparisonTable from "@/_i18n/es/components/products/ProductComparisonTable";
import IGUSpecTableV4 from "@/_i18n/es/components/products/insulated/IGUSpecTableV4";
import IGUMobileStickyCTA from "@/_i18n/es/components/products/insulated/IGUMobileStickyCTA";
import InsulatedApplications from "@/_i18n/es/components/products/insulated/InsulatedApplications";
import InsulatedFAQ from "@/_i18n/es/components/products/insulated/InsulatedFAQ";
import ProductEquipmentShowcase from "@/_i18n/es/components/ProductEquipmentShowcase";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";

// SG-GSC-OPT-202612-V1
export const metadata: Metadata = {
  title: "Fabricante de acristalamiento insulado y DVH en China | Doble y triple",
  description: "Vidrio insulado (DVH) directo de fábrica desde Wuhan, China. Low-E de control solar, relleno de argón superior al 90 %, sello doble, hasta 3.3x15m. Certificación 3C, cotización FOB en 24 h.",
  openGraph: {
    title: "Fabricante de acristalamiento insulado y DVH en China - Sincere Glass",
    description: "Unidades de vidrio insulado (DVH) de doble y triple acristalamiento con Low-E de control solar, relleno de argón superior al 90 % y sello doble. Plazo de entrega de 10-18 días, certificación 3C, directo de fábrica desde Wuhan.",
    url: "https://sincereglass.com/products/insulated-glass",
    images: [{
      url: "https://sincereglass.com/images/products/insulated.jpg"
    }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Fabricante de acristalamiento insulado y DVH en China - Sincere Glass",
    description: "Vidrio insulado (DVH) de doble y triple acristalamiento con control solar y relleno de argón superior al 90 %. Plazo de entrega de 10-18 días, cotización FOB Wuhan en 24 h.",
    images: ["https://sincereglass.com/images/products/insulated.jpg"]
  },
  alternates: makeAlternates("/products/insulated-glass", "es")
};
const faqItems = [{
  q: "What is the MOQ and lead time for custom insulated glass (IGU) orders?",
  a: "Standard MOQ is 100 m2 for common double-glazed builds (such as 6T+12Ar+6T) and 200-500 m2 for triple-pane, special Low-E coatings, or oversized units. Standard lead time is 10-18 working days; oversized or triple-glazed Low-E batches take 18-25 working days EXW/FOB Wuhan."
}, {
  q: "How do you guarantee argon gas fill rates and prevent fogging over time?",
  a: "Our Honghu & Wuhan facilities operate two insulating glass lines, including an automated online argon-filling press that maintains 90%+ fill consistency. Every unit uses a true dual-seal system (PIB primary moisture barrier + structural silicone secondary seal) designed for 20+ years of condensation-free service."
}, {
  q: "What spacer widths and warm-edge options do you manufacture?",
  a: "We produce IGUs with 6mm, 9mm, 12mm, 15mm, and 20mm cavity widths using continuous bent aluminum or warm-edge spacers filled with 3A molecular sieve desiccant. For most Low-E double units, 12mm or 16mm argon cavities deliver the optimal thermal U-value."
}, {
  q: "Can you combine Low-E coatings, low-iron glass, and laminated lites in one IGU?",
  a: "Yes. Because we run cutting, tempering, lamination, and IGU sealing in-house across our 20,000 m2 facilities, we regularly build hybrid assemblies such as low-iron outboard + Low-E #2, or acoustic laminated + argon cavity + tempered inner lite for high-STC curtain walls."
}, {
  q: "How are insulated glass units packed for ocean freight?",
  a: "Export IGUs are packed in fumigation-free plywood crates with interleaving paper, corner guards, and steel-strapped A-frame blocking engineered for 20ft GP, 40ft HQ, or Open-Top containers. Standard container-friendly dimensions stay within 2.4 m x 3.6 m to avoid open-top surcharges."
}, {
  q: "What details do you need for a 24-hour IGU factory quotation?",
  a: "Send your build-up (glass thicknesses, Low-E or clear, spacer width, air vs. argon), panel dimensions and quantities, structural silicone vs. standard seal requirement, and destination port. We reply within 24 hours with itemized EXW/FOB Wuhan pricing."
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
  name: "Unidad de vidrio insulado (DVH)",
  description: "Unidades de vidrio insulado de doble y triple acristalamiento, de alta eficiencia energética, con relleno automatizado de gas argón y tecnología de sello doble. Certificación 3C.",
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
const IGU_TECH_ROWS = [{
  factor: "Automated Online Argon Fill",
  sincere: "Press-filled online at 90%+ fill consistency - never manual hole-drilling that leaks within years.",
  trader: "Unknown fill rate; cannot verify whether argon was actually injected.",
  smallShop: "Manual hole-drilling & injection with high long-term gas loss."
}, {
  factor: "20+ Year Dual-Seal System",
  sincere: "Continuous bent aluminum or warm-edge spacer + PIB primary barrier + structural silicone secondary seal.",
  trader: "Depends on whichever sub-factory quotes cheapest sealant.",
  smallShop: "Single-seal or cheap polysulfide that fogs up in 3-5 years."
}];
const otherProducts = products.filter(p => p.slug !== "insulated-glass");
export default function InsulatedGlassPage() {
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(productSchema)
    }} />
      <main className="pb-20 md:pb-0">
        {/* 1. V4 Conversion Hero with 3-Step Instant IGU Configurator */}
        <IGUHeroV4 />

        {/* 2. Indicative FOB Pricing & Thermal Performance Matrix */}
        <IGUPriceMatrixV4 />

        {/* 3. Why Sincere Glass vs. Traders & Small Shops */}
        <ProductComparisonTable product="Insulated Glass" technicalRows={IGU_TECH_ROWS} />

        {/* 4. Parseable Technical Specification Table + Free Building Codes PDF */}
        <IGUSpecTableV4 />

        <section className="py-10 bg-brand-lighter border-b border-black/5">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="rounded-2xl bg-brand-dark text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                  Recurso gratuito para especificadores (PDF de 11 páginas)
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  ¿Comparando los códigos de acristalamiento IBC de EE. UU., EN 1279 de la UE y GB de China?
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Descargue nuestro PDF de 11 páginas con la comparación global de códigos de construcción para vidrio arquitectónico, que abarca estándares térmicos, de seguridad y de certificación — descarga inmediata, sin registro.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a href="/downloads/glass-building-codes-comparison.pdf" target="_blank" rel="noopener noreferrer" className="px-5 py-3 bg-white hover:bg-white/90 text-brand-dark font-semibold text-sm rounded-lg transition-colors">
                  Descargar PDF gratis ↓
                </a>
                <QuoteButton product="Insulated Glass" label="Consulte a un ingeniero" className="px-5 py-3 border border-white/25 hover:border-brand-accent text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer" />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Factory Proof — Automated IGU Production & Vacuum Lifter Footage */}
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Imágenes de la fábrica
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Línea de producción de DVH (Vidrio Insulado) de doble sello y relleno automatizado de argón
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Curvado automatizado del perfil separador, llenado de desecante e inyección de argón en línea — consistencia de relleno superior al 90 %.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed videoId="qcSV4WG8nL0" title="Línea de producción de DVH (Vidrio Insulado) de doble sello" aspectRatio="16/9" autoLoad />
              <VideoSchema videoId="qcSV4WG8nL0" name="Dual-seal insulated glass production line" description="Ensamblaje de unidades de vidrio insulado (DVH) en la línea de producción de doble sello de Sincere Glass Wuhan." uploadDate="2026-11-03" duration="PT20S" />
            </div>

            <div className="mt-10">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Manejo de DVH (Vidrio Insulado) terminados
              </p>
              <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2">
                Carga con elevador de vacío en caballetes de transporte en A
              </h3>
              <p className="mb-4 text-sm text-white/60">
                Elevador de vacío aéreo que transfiere unidades de vidrio insulado (DVH) terminadas a caballetes de transporte de acero en forma de A.
              </p>
              <div className="rounded-xl overflow-hidden">
                <YouTubeEmbed videoId="aKs0cPhugtk" title="Elevador de vacío que manipula vidrio insulado hacia caballete de transporte en forma de A" aspectRatio="16/9" />
                <VideoSchema videoId="aKs0cPhugtk" name="Vacuum lifter handling insulated glass onto transport A-frame" description="Elevador de vacío aéreo que transfiere unidades de vidrio insulado (DVH) terminadas de gran formato a caballetes de transporte de acero en forma de A en Sincere Glass Wuhan." uploadDate="2026-12-01" duration="PT22S" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 bg-brand-lighter">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase categoryKey="insulating" heading="Ensamblaje de DVH (Vidrio Insulado) de doble sello, relleno automatizado de argón" tagline="Two IG lines including one ultra-large automatic argon-fill unit." />
          </div>
        </section>

        {/* 6. Architectural Applications + Technical Reading Strip */}
        <InsulatedApplications />

        <div className="bg-white border-y border-black/5 py-6">
          <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-brand-muted">
            <span>¿Necesita un modelado térmico más detallado o comparativas de perfiles separadores?</span>
            <div className="flex flex-wrap gap-4 font-medium">
              <Link href="/blog/insulated-glass-complete-guide" className="text-brand-dark hover:text-brand-accent underline underline-offset-4">
                Guía completa de DVH (Vidrio Insulado) →
              </Link>
              <Link href="/blog/double-pane-vs-triple-pane-glass" className="text-brand-dark hover:text-brand-accent underline underline-offset-4">
                Doble vs. triple acristalamiento →
              </Link>
              <Link href="/blog/argon-vs-krypton-gas-fill-igu" className="text-brand-dark hover:text-brand-accent underline underline-offset-4">
                Relleno de argón vs. relleno de criptón →
              </Link>
            </div>
          </div>
        </div>

        {/* 7. Buyer-Intent FAQ + Final Conversion CTA */}
        <InsulatedFAQ faqItems={faqItems} />

        <section className="py-20 md:py-24 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">
              Respuesta de fábrica en 24 horas
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Envíe su programa de acristalamiento para una cotización directa de DVH (Vidrio Insulado) de Wuhan
            </h2>
            <p className="mt-4 text-white/65 text-base sm:text-lg">
              Comparta su valor U objetivo, FS (Factor Solar), dimensiones de panel y puerto de destino. Respondemos en 24 horas con precios desglosados EXW/FOB y especificaciones de carga en contenedor.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteButton product="Insulated Glass" label="Obtener cotización gratuita de fábrica" />
              <a href="https://wa.me/8615927343932?text=Hi%2C%20I%20would%20like%20a%20factory%20quote%20for%20insulated%20glass%20units%20(IGU)." target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 border border-white/25 hover:border-brand-accent text-white font-medium rounded-md transition-colors text-center">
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
              Herramientas de ingeniería y guías técnicas detalladas
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Modele la amortización energética, planifique contenedores de exportación de DVH (Vidrio Insulado) y explore los compromisos de rendimiento térmico.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link href="/tools/triple-pane-roi-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Calculadora de ROI de triple acristalamiento
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Compare la amortización del DVH (Vidrio Insulado) de doble acristalamiento frente al de triple acristalamiento por zona climática IECC.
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
                  Planifique el espesor del DVH (Vidrio Insulado), la separación entre cajas y el aprovechamiento del contenedor.
                </p>
              </Link>
              <Link href="/blog/insulated-glass-complete-guide" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Guía principal
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Guía completa del vidrio insulado
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Desglose completo de anchos de cámara, perfiles separadores, relleno de gas y sellos.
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
                  Factor U, peso, costo de carpintería y cuándo rentabiliza el triple acristalamiento.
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
                  Cómo equilibrar la retención de calor en invierno y el control solar en verano.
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
      <IGUMobileStickyCTA />
    </>;
}