import { Metadata } from "next";
import TemperedHero from "@/_i18n/es/components/products/tempered/TemperedHero";
import WhatIs from "@/_i18n/es/components/products/tempered/WhatIs";
import StressDiagram from "@/_i18n/es/components/products/tempered/StressDiagram";
import RequestSample from "@/_i18n/es/components/products/tempered/RequestSample";
import ManufacturingProcess from "@/_i18n/es/components/products/tempered/ManufacturingProcess";
import BreakageComparison from "@/_i18n/es/components/products/tempered/BreakageComparison";
import TemperedAdvantages from "@/_i18n/es/components/products/tempered/TemperedAdvantages";
import WhySincere from "@/_i18n/es/components/products/tempered/WhySincere";
import TemperedSpecs from "@/_i18n/es/components/products/tempered/TemperedSpecs";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import GlassComparison from "@/_i18n/es/components/products/tempered/GlassComparison";
import TemperedApplications from "@/_i18n/es/components/products/tempered/TemperedApplications";
import TemperedFAQ from "@/_i18n/es/components/products/tempered/TemperedFAQ";
import SocialProof from "@/_i18n/es/components/products/tempered/SocialProof";
import TemperedCTA from "@/_i18n/es/components/products/tempered/TemperedCTA";
import Link from "@/_i18n/es/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import { makeAlternates } from "@/lib/i18n";
import ProductEquipmentShowcase from "@/_i18n/es/components/ProductEquipmentShowcase";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
export const metadata: Metadata = {
  title: "Fabricante de Vidrio Templado en China — Medidas Personalizadas hasta 3,3 m × 15 m",
  description: "Vidrio templado a medida fabricado en China. De 3,8 a 19 mm, paneles de hasta 3,3 m × 15 m, con certificación 3C. Entre 4 y 5 veces más resistente que el vidrio recocido. Precio directo de fábrica, plazo de entrega de 7 a 15 días.",
  openGraph: {
    title: "Fabricante de Vidrio Templado — Sincere Glass",
    description: "Vidrio templado arquitectónico a medida. Plano y curvado, de 3,8 a 19 mm, máximo 3,3 m × 15 m. Certificación 3C, directo de fábrica.",
    url: "https://sincereglass.com/products/tempered-glass",
    images: [{
      url: "https://sincereglass.com/images/products/tempered.jpg"
    }]
  },
  alternates: makeAlternates("/products/tempered-glass", "es")
};
const faqItems = [{
  q: "What is the difference between tempered glass and normal glass?",
  a: "Tempered glass is 4-5 times stronger than standard annealed glass. It is made by heating float glass to near its softening point (around 620°C) and then rapidly cooling it. When broken, it shatters into small, blunt granules instead of dangerous sharp shards."
}, {
  q: "Can tempered glass be cut after tempering?",
  a: "No. Once glass is tempered, it cannot be cut, drilled, or edge-worked. All fabrication must be completed before the tempering process. This is why precise measurements are critical when ordering."
}, {
  q: "What thickness of tempered glass do you manufacture?",
  a: "We manufacture tempered glass from 3.8mm to 19mm. Common architectural thicknesses are 6mm, 8mm, 10mm, and 12mm. Our furnaces handle panels up to 3m wide and 15m long."
}, {
  q: "Is your tempered glass certified?",
  a: "Yes, all our tempered glass carries China’s 3C (CCC) certification and complies with GB 15763.2-2005. We provide full test reports and compliance documentation."
}, {
  q: "What is the lead time for tempered glass orders?",
  a: "Standard orders: 7-15 business days. Oversized or special processing: 15-25 business days. Contact us with your specs for an accurate timeline."
}, {
  q: "Can tempered glass be used for structural applications?",
  a: "Yes — curtain walls, glass doors, skylights, balustrades, and canopies. For post-breakage integrity, we recommend laminated tempered glass."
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
  name: "Vidrio templado",
  description: "Vidrio templado arquitectónico a medida, de 3,8 a 19 mm, paneles de hasta 3,3 m × 15 m. Con certificación 3C.",
  image: "https://sincereglass.com/images/products/tempered.jpg",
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
const otherProducts = products.filter(p => p.slug !== "tempered-glass");
export default function TemperedGlassPage() {
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(productSchema)
    }} />
      <main>
        {/* 1. Hero — first impression + CTA */}
        <TemperedHero />

        {/* 2. What is — educational hook */}
        <WhatIs />

        {/* 3. Stress diagram — visual science (NEW) */}
        <StressDiagram />

        {/* 4. Request sample — low-friction CTA (NEW, breaks up education) */}
        <RequestSample />

        {/* 5. Manufacturing — interactive process (auto-rotate) */}
        <ManufacturingProcess />
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Imágenes de la fábrica</p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Interior del horno de templado</h2>
              <p className="mt-2 text-sm text-white/60">Nuestro horno de templado de gran formato en operación — paneles jumbo de hasta 3,3 m x 15 m.</p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed videoId="expE_icthfo" title="Interior del horno de templado" aspectRatio="16/9" autoLoad />
              <VideoSchema videoId="expE_icthfo" name="Tempering furnace in operation" description="Horno de templado de Sincere Glass en la fase de calentamiento y enfriamiento rápido de paneles de vidrio arquitectónico en la planta de Wuhan." uploadDate="2026-11-03" duration="PT20S" /> {/* SG-PRODUCT-VIDEO-SCHEMA-V1 */}
            </div>
          </div>
        </section>


        {/* 6. Breakage — visual wow (auto-switch) */}
        <BreakageComparison />

        {/* 7. Advantages — numbers that matter */}
        <TemperedAdvantages />

        {/* 8. Why Sincere — competitive differentiators */}
        <WhySincere />
        <section className="py-8 bg-brand-lighter">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
         <ProductEquipmentShowcase categoryKey="tempering" heading="El horno que templa cada panel" tagline="Two tempering furnaces, up to 3.3 m × 15 m, 90-110 MPa surface compressive stress." />
        </div>
        </section>
        {/* 9. Specs */}
        <TemperedSpecs />
        <div className="bg-brand-lighter pb-8">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <InlineQuoteCTA text="¿Tiene las dimensiones a mano? Obtenga una cotización precisa en 24 horas." product="tempered" />
          </div>
        </div>

        {/* 10. Glass comparison table */}
        <GlassComparison />

        {/* 11. Applications */}
        <TemperedApplications />

        {/* 12. FAQ */}
        <TemperedFAQ faqItems={faqItems} />

        {/* 13. Social proof bar (NEW) */}
        <SocialProof />

        {/* 14. Final CTA */}
        <TemperedCTA />

        {/* 15. Related products */}
        <section className="py-16 md:py-24 bg-brand-lighter">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight mb-8">Otros Productos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherProducts.map(p => <Link key={p.slug} href={"/products/" + p.slug} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={p.image} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="33vw" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">{p.name}</h3>
                    <p className="mt-1 text-xs text-brand-muted line-clamp-1">{p.tagline}</p>
                  </div>
                </Link>)}
            </div>
          </div>
        </section>
      </main>
    </>;
}