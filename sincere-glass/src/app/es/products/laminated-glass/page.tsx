import { Metadata } from "next";
import Link from "@/_i18n/es/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import LaminatedHero from "@/_i18n/es/components/products/laminated/LaminatedHero";
import WhatIsLaminated from "@/_i18n/es/components/products/laminated/WhatIsLaminated";
import LayerBuilder from "@/_i18n/es/components/products/laminated/LayerBuilder";
import SoundReduction from "@/_i18n/es/components/products/laminated/SoundReduction";
import SecurityTiers from "@/_i18n/es/components/products/laminated/SecurityTiers";
import WhySincereLam from "@/_i18n/es/components/products/laminated/WhySincereLam";
import LaminatedSpecs from "@/_i18n/es/components/products/laminated/LaminatedSpecs";
import LaminatedApps from "@/_i18n/es/components/products/laminated/LaminatedApps";
import LaminatedFAQ from "@/_i18n/es/components/products/laminated/LaminatedFAQ";
import SocialProof from "@/_i18n/es/components/products/tempered/SocialProof";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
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
  alternates: makeAlternates("/products/laminated-glass", "es")
};
const faqItems = [{
  q: "What is laminated glass?",
  a: "Laminated glass consists of two or more glass panes bonded together with a tough plastic interlayer (typically PVB or SGP). When broken, the interlayer holds the fragments in place, preventing dangerous shards from falling and maintaining a barrier."
}, {
  q: "What is the difference between PVB and SGP interlayer?",
  a: "PVB (polyvinyl butyral) is the standard interlayer — flexible, good sound damping, excellent UV blocking. SGP (SentryGlas Plus) is 5× stiffer and 100× more tear-resistant, used for structural glazing where the glass must carry load even after breakage (glass floors, balustrades, hurricane glazing)."
}, {
  q: "How much UV does laminated glass block?",
  a: "Laminated glass with PVB interlayer blocks over 99% of ultraviolet radiation. This protects interior furnishings, artwork, and merchandise from fading. It also reduces infrared heat transmission."
}, {
  q: "Can laminated glass be used for soundproofing?",
  a: "Yes. Laminated glass is one of the most effective glazing options for sound reduction, particularly in the 1000–2000Hz range (speech, traffic, urban noise). A multilayer laminated unit can achieve 35–45dB reduction depending on configuration."
}, {
  q: "What sizes can you produce?",
  a: "Our high-pressure autoclaves can process laminated glass panels up to 3.3 m × 15 m. We produce both standard and jumbo laminated units for architectural applications including skylights, facades, and glass floors."
}, {
  q: "Is laminated glass bulletproof?",
  a: "Multi-layer laminated glass can be configured for ballistic resistance, but true bullet-resistant glass requires specific tested configurations (typically 3+ layers with SGP interlayer). We manufacture to order based on the required protection level."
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
const otherProducts = products.filter(p => p.slug !== "laminated-glass");
export default function LaminatedGlassPage() {
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(productSchema)
    }} />
      <main>
        <LaminatedHero />
        <WhatIsLaminated />
        <LayerBuilder />
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Imágenes de la fábrica</p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Interior del autoclave de laminado</h2>
              <p className="mt-2 text-sm text-white/60">Vidrio laminado con lámina intermedia PVB (polivinil butiral) y SGP (SentryGlas Plus) procesado en el autoclave de alta presión a 140 °C y 12 bar.</p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed videoId="inNYYEAnWOo" title="Interior del autoclave de laminado" aspectRatio="16/9" autoLoad />
              <VideoSchema videoId="inNYYEAnWOo" name="Laminating autoclave in operation" description="Producción de vidrio laminado — unión de lámina intermedia PVB (polivinil butiral) y SGP (SentryGlas Plus) en el autoclave en Sincere Glass Wuhan." uploadDate="2026-11-03" duration="PT20S" /> {/* SG-PRODUCT-VIDEO-SCHEMA-V1 */}
            </div>
          </div>
        </section>


        <div className="py-10 bg-brand-dark">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <InlineQuoteCTA text="¿Necesita una configuración específica de vidrio laminado? Indíquenos sus requisitos." product="laminated" variant="dark" />
          </div>
        </div>

        <SoundReduction />
        <SecurityTiers />
        <WhySincereLam />
        <section className="py-8 bg-brand-lighter">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <ProductEquipmentShowcase categoryKey="laminating" heading="140 °C, 12 bar, 2,5 horas en nuestro autoclave" tagline="Two high-pressure autoclaves — one at jumbo 3.3 m × 15 m capacity." />
        </div>
        </section>
        <LaminatedSpecs />

        <div className="bg-white pb-8">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <InlineQuoteCTA text="¿Listo para hacer su pedido? Respondemos con una cotización detallada en 24 horas." product="laminated" />
          </div>
        </div>

        <LaminatedApps />
        <LaminatedFAQ faqItems={faqItems} />
        <SocialProof />

        <section className="py-20 md:py-28 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">¿Necesita Vidrio Laminado para su Proyecto?</h2>
            <p className="mt-4 text-white/60 text-lg">Indíquenos sus requisitos de seguridad y le recomendaremos la configuración óptima de vidrio laminado.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-7 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-semibold rounded-md transition-colors">Obtener Cotización Gratuita</button>
              <a href="mailto:inquiry@sincereglass.com" className="px-7 py-3.5 border border-white/20 hover:border-white/40 text-white font-medium rounded-md transition-colors text-center">Escríbanos Directamente</a>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-brand-lighter">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight mb-8">Otros Productos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherProducts.map(p => <Link key={p.slug} href={"/products/" + p.slug} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="relative aspect-[16/9] overflow-hidden"><Image src={p.image} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="33vw" /></div>
                  <div className="p-4"><h3 className="font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">{p.name}</h3><p className="mt-1 text-xs text-brand-muted line-clamp-1">{p.tagline}</p></div>
                </Link>)}
            </div>
          </div>
        </section>
      </main>
    </>;
}