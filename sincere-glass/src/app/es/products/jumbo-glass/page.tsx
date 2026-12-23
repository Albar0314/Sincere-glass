// SG-JUMBO-GLASS-V1
import { Metadata } from "next";
import Image from "next/image";
import Link from "@/_i18n/es/components/LocalizedLink";
import { products } from "@/lib/products";
import { makeAlternates } from "@/lib/i18n";
import QuoteButton from "@/_i18n/es/components/products/QuoteButton";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
import ProductEquipmentShowcase from "@/_i18n/es/components/ProductEquipmentShowcase";
import JumboHeroV4 from "@/_i18n/es/components/products/jumbo/JumboHeroV4";
import JumboPriceMatrixV4 from "@/_i18n/es/components/products/jumbo/JumboPriceMatrixV4";
import JumboComparisonV4 from "@/_i18n/es/components/products/jumbo/JumboComparisonV4";
import JumboSpecTableV4 from "@/_i18n/es/components/products/jumbo/JumboSpecTableV4";
import JumboMobileStickyCTA from "@/_i18n/es/components/products/jumbo/JumboMobileStickyCTA";
export const metadata: Metadata = {
  title: "Fabricante de vidrio jumbo en China - Paneles de gran formato de hasta 3.3 m x 15 m",
  description: "Vidrio arquitectónico jumbo directo de fábrica, desde Wuhan, China. Vidrio templado de gran formato, vidrio laminado con PVB (polivinil butiral)/SGP (SentryGlas Plus), aletas de vidrio estructural y DVH (Vidrio Insulado) Low-E de hasta 3.3 m x 15 m. Exportación en caballetes de acero de carga superior abierta, EN 14179 HST (ensayo Heat Soak), cotización FOB en 24 h.",
  openGraph: {
    title: "Fabricante de vidrio arquitectónico jumbo (hasta 3.3 m x 15 m) | Sincere Glass",
    description: "Paneles de vidrio templado de gran formato, vidrio laminado con SGP (SentryGlas Plus) y DVH (Vidrio Insulado) Low-E de hasta 3.3 m x 15 m, fabricados en Wuhan, China. Embalaje de exportación con caballetes en A de acero reforzado y cotización FOB en 24 h.",
    url: "https://sincereglass.com/products/jumbo-glass",
    images: [{
      url: "https://sincereglass.com/images/products/jumbo.jpg"
    }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Fabricante de vidrio jumbo en China (3.3 m x 15 m) - Sincere Glass",
    description: "Paneles de vidrio templado de gran formato, vidrio laminado con SGP (SentryGlas Plus) y DVH (Vidrio Insulado) Low-E de hasta 3.3 m x 15 m. Directo de la fábrica de Wuhan.",
    images: ["https://sincereglass.com/images/products/jumbo.jpg"]
  },
  alternates: makeAlternates("/products/jumbo-glass", "es")
};
const faqItems = [{
  q: "What is the maximum jumbo glass panel size Sincere Glass can manufacture?",
  a: "Our Wuhan and Honghu plants operate forced-convection tempering furnaces and a jumbo high-pressure laminating autoclave rated up to 3,300 mm x 15,000 mm. For dual-seal argon-filled Low-E IGUs, our practical maximum is 3,200 mm x 12,000 mm depending on glass weight and spacer geometry."
}, {
  q: "When do jumbo glass panels require an Open-Top or Flat-Rack container instead of a 40'HQ?",
  a: "A standard 40'HQ container has an internal door opening of roughly 2.58 m high, which limits safe crate height to about 2.40 m (and practical loading length to 3.66 m for standard plywood crates). Once your panel exceeds 2,400 mm in width or 3,660 mm in length, we load heavy welded steel A-frames into 40' Open-Top or 40' Flat-Rack containers for overhead crane discharge."
}, {
  q: "Is Heat Soak Testing (HST) required for jumbo tempered and laminated glass?",
  a: "We strongly recommend EN 14179 Heat Soak Testing for any tempered jumbo panel over 4 m2, especially in overhead canopies, high-sun Middle East facades, and double-height lobbies. Because crane replacement of a single 8-12 m panel costs far more than the glass itself, HST is the cheapest insurance against spontaneous nickel sulfide breakage."
}, {
  q: "Can you temper soft-coat Double or Triple Silver Low-E glass in jumbo sizes?",
  a: "Yes. We source temperable soft-coat Low-E float directly from Tier-1 Chinese mills (such as CSG and Xinyi, supplied with Mill Test Certificates) and process them inside our 3.3 m x 15 m full forced-convection tempering furnaces, followed by CNC 10-15 mm edge deletion and automated dual-seal argon IGU assembly."
}, {
  q: "What certifications and export documents do you provide for Middle East, Southeast Asia, and Latin America?",
  a: "All safety glass is manufactured under China 3C (CCC) certification with Tier-1 float Mill Test Certificates (MTC) and batch QC inspection reports. On request, we coordinate third-party witness inspection or batch testing through CNAS, SGS, Intertek, or TUV, and prepare ASEAN FORM E, Saudi SABER / SASO, and commercial export documentation."
}, {
  q: "What is the MOQ and production lead time for jumbo glass orders?",
  a: "Standard monolithic jumbo orders start at 100 m2 (or project-based MOQ for specialized multi-ply SGP structural fins). Production lead time is typically 14-20 working days for monolithic tempered jumbo glass and 20-28 working days for multi-ply SGP laminated or Low-E jumbo IGUs EXW/FOB Wuhan."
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
  serviceType: "Jumbo Architectural Glass Manufacturing",
  name: "Vidrio arquitectónico jumbo de gran formato (hasta 3.3 m x 15 m)",
  description: "Vidrio templado jumbo directo de fábrica, vidrio laminado con PVB (polivinil butiral)/SGP (SentryGlas Plus), aletas de vidrio estructural y paneles de vidrio insulado de baja emisividad de hasta 3,300 x 15,000 mm, fabricados en Wuhan, China.",
  image: "https://sincereglass.com/images/products/jumbo.jpg",
  category: "Vidrio arquitectónico",
  provider: {
    "@type": "Organization",
    "@id": "https://sincereglass.com/#organization",
    name: "Sincere Glass",
    url: "https://sincereglass.com"
  },
  areaServed: {
    "@type": "Place",
    name: "Worldwide"
  },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Facade Engineers, Commercial Contractors, Architects, Glass Importers"
  }
};
const otherProducts = products.filter(p => p.slug !== "jumbo-glass").slice(0, 6);
export default function JumboGlassPage() {
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(productSchema)
    }} />
      <main className="pb-16 md:pb-0">
        {/* 1. Hero + Interactive 3-Step Jumbo Feasibility & Container Estimator */}
        <JumboHeroV4 />

        {/* 2. Transparent 2026 FOB Wuhan Price & Container Matrix */}
        <JumboPriceMatrixV4 />

        {/* 3. Three Buyer Fears Solved + 3-Column Factory Comparison */}
        <JumboComparisonV4 />

        {/* 4. Wuhan Factory QC & Production Footage */}
        <section className="py-16 md:py-20 bg-[#12161F] border-y border-white/10">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="max-w-3xl mb-8">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Verificación de la planta de Wuhan
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                Control de calidad previo al envío y zona de inspección de vidrio de gran formato
              </h2>
              <p className="mt-2 text-sm text-white/65 leading-relaxed">
                Cada panel de gran formato se somete a inspección con luz de alta intensidad, verificación dimensional y control de trazabilidad por lote en Wuhan, China, antes de cargarse en caballetes de acero en A.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="rounded-xl overflow-hidden border border-white/15">
                  <YouTubeEmbed videoId="qV2tcI5b4EY" title="Inspección de sellos dobles y superficies previa al envío - Sincere Glass Wuhan" aspectRatio="16/9" />
                  <VideoSchema videoId="qV2tcI5b4EY" name="Pre-Shipment Tempered & Insulated Glass QC Check - Sincere Glass Wuhan" description="Inspección con linterna y guantes blancos de los bordes de silicona de doble sello y de las superficies de vidrio con recubrimiento en Sincere Glass Wuhan, antes del embalaje en cajas para exportación." uploadDate="2026-12-22" duration="PT14S" />
                </div>
                <p className="mt-3 text-sm font-semibold text-white">
                  1. Inspección con linterna y guantes blancos de bordes y recubrimiento
                </p>
                <p className="mt-1 text-xs text-white/60">
                  Verificación de la eliminación de recubrimiento en el borde de 10-15 mm, la continuidad del sello de silicona y la ausencia total de imperfecciones superficiales.
                </p>
              </div>
              <div>
                <div className="rounded-xl overflow-hidden border border-white/15">
                  <YouTubeEmbed videoId="W48ZuA9k2C8" title="Auditoría de la hoja de control de calidad por lote en caballetes en A - Sincere Glass Wuhan" aspectRatio="16/9" />
                  <VideoSchema videoId="W48ZuA9k2C8" name="Architectural Glass Surface & Edge Quality Inspection - Sincere Glass Wuhan" description="Auditoría panel por panel de dimensiones, bordes y trazabilidad por lote en caballetes en A de gran capacidad en Sincere Glass Wuhan." uploadDate="2026-12-22" duration="PT14S" />
                </div>
                <p className="mt-3 text-sm font-semibold text-white">
                  2. Auditoría de trazabilidad de caballetes en A y hojas de lote
                </p>
                <p className="mt-1 text-xs text-white/60">
                  Verificación pieza por pieza frente al MTC de vidrio flotado de proveedor Tier-1, los registros de certificación 3C de China y las etiquetas de elevación.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Technical Specifications & Export Compliance */}
        <JumboSpecTableV4 />

        {/* 6. Real Wuhan Jumbo Equipment Showcase */}
        <section className="py-12 bg-brand-lighter border-t border-black/5">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase categoryKey="tempering" heading="Dentro de nuestras líneas de templado y autoclave de 3.3 m x 15 m" tagline="Forced-convection jumbo tempering furnaces and high-pressure laminating autoclaves running in Hubei, China." />
            <div className="mt-8">
              <InlineQuoteCTA product="Jumbo Glass" text="¿Dispone de elevaciones en CAD o de un listado de acristalamiento de gran formato? Envíenoslo para una revisión gratuita de fabricabilidad y de carga en contenedor Open-Top en 24 horas." prefillMessage="Requesting 24h manufacturability and FOB Wuhan quote for jumbo architectural glass." />
            </div>
          </div>
        </section>

        {/* 7. Related Engineering Tools & Guides (Cluster Authority Bridge) */}
        <section className="py-16 bg-white border-t border-black/5">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight mb-6">
              Herramientas de ingeniería y guías de especificación de vidrio jumbo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <Link href="/tools/glass-max-panel-size-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter p-5 hover:border-brand-accent transition-colors">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-accent">
                  Herramienta gratuita
                </span>
                <h3 className="font-display font-bold text-brand-dark mt-1 group-hover:text-brand-accent transition-colors">
                  Calculadora de tamaño máximo de panel y carga de viento
                </h3>
                <p className="text-xs text-brand-muted mt-1.5">
                  Verifique los límites de deflexión y valide dimensiones sobredimensionadas frente a nuestro límite de 3.3 m x 15 m.
                </p>
              </Link>
                            {/* SG-TOOL-GLASS-WEIGHT-V1 */}
              <Link href="/tools/glass-weight-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter p-5 hover:border-brand-accent transition-colors">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-accent">
                  Herramienta gratuita
                </span>
                <h3 className="font-display font-bold text-brand-dark mt-1 group-hover:text-brand-accent transition-colors">
                  Calculadora de Peso de Vidrio y Aparejo
                </h3>
                <p className="text-xs text-brand-muted mt-1.5">
                  Calcule el kg/lbs exacto por hoja individual, el nivel de aparejo de grúa y el tonelaje para contenedor Open-Top.
                </p>
              </Link>
              <Link href="/tools/glass-container-load-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter p-5 hover:border-brand-accent transition-colors">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-accent">
                  Herramienta gratuita
                </span>
                <h3 className="font-display font-bold text-brand-dark mt-1 group-hover:text-brand-accent transition-colors">
                  Calculadora de carga de contenedor para exportación
                </h3>
                <p className="text-xs text-brand-muted mt-1.5">
                  Estime el peso neto, la cantidad de cajones y los límites de carga útil para envíos en 20'GP, 40'HQ y Open-Top.
                </p>
              </Link>
              <Link href="/blog/tempered-low-e-glass" className="group rounded-xl border border-black/10 bg-brand-lighter p-5 hover:border-brand-accent transition-colors">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-accent">
                  Guía Técnica
                </span>
                <h3 className="font-display font-bold text-brand-dark mt-1 group-hover:text-brand-accent transition-colors">
                  Guía de vidrio templado de baja emisividad (Low-E) y convección forzada
                </h3>
                <p className="text-xs text-brand-muted mt-1.5">
                  Cómo los hornos de convección forzada evitan la ondulación por rodillos y la quemadura del recubrimiento en vidrio solar sobredimensionado.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section className="py-16 md:py-20 bg-brand-lighter border-t border-black/5">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight mb-8">
              Preguntas frecuentes sobre fabricación y exportación de vidrio jumbo
            </h2>
            <div className="space-y-4">
              {faqItems.map(item => <div key={item.q} className="rounded-xl bg-white border border-black/10 p-5 shadow-sm">
                  <h3 className="font-display text-base font-bold text-brand-dark">{item.q}</h3>
                  <p className="mt-2 text-sm text-brand-muted leading-relaxed">{item.a}</p>
                </div>)}
            </div>
          </div>
        </section>

        {/* 9. Final CTA */}
        <section className="py-20 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              ¿Necesita vidrio sobredimensionado de hasta 3.3 m x 15 m?
            </h2>
            <p className="mt-4 text-white/65 text-base md:text-lg">
              Envíe su cuadro de acristalamiento o alzados en CAD. Nuestros ingenieros de Wuhan le devolverán, en un plazo de 24 horas, una cotización línea por línea FOB Wuhan / CIF y un plan de embalaje en contenedor.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteButton product="Jumbo Glass" label="Solicitar cotización de vidrio jumbo en 24 h" />
              <a href="mailto:inquiry@sincereglass.com" className="px-7 py-3.5 border border-white/20 hover:border-white/40 text-white font-medium rounded-md transition-colors text-center">
                Envíe planos por correo: inquiry@sincereglass.com
              </a>
            </div>
          </div>
        </section>

        {/* 10. Other Products */}
        <section className="py-16 md:py-20 bg-brand-lighter">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight mb-8">
              Otros productos de vidrio arquitectónico
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProducts.map(p => <Link key={p.slug} href={"/products/" + p.slug} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={p.image} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width:640px) 100vw, 33vw" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-xs text-brand-muted line-clamp-1">{p.tagline}</p>
                  </div>
                </Link>)}
            </div>
          </div>
        </section>
      </main>
      <JumboMobileStickyCTA />
    </>;
}