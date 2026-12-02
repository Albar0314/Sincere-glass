import { Metadata } from "next";
import Link from "@/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import LaminatedHero from "@/components/products/laminated/LaminatedHero";
import WhatIsLaminated from "@/components/products/laminated/WhatIsLaminated";
import LayerBuilder from "@/components/products/laminated/LayerBuilder";
import SoundReduction from "@/components/products/laminated/SoundReduction";
import SecurityTiers from "@/components/products/laminated/SecurityTiers";
import WhySincereLam from "@/components/products/laminated/WhySincereLam";
import LaminatedSpecs from "@/components/products/laminated/LaminatedSpecs";
import LaminatedApps from "@/components/products/laminated/LaminatedApps";
import LaminatedFAQ from "@/components/products/laminated/LaminatedFAQ";
import SocialProof from "@/components/products/tempered/SocialProof";
import InlineQuoteCTA from "@/components/products/InlineQuoteCTA";
import { makeAlternates } from "@/lib/i18n";
import ProductEquipmentShowcase from "@/components/ProductEquipmentShowcase";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";
export const metadata: Metadata = {
  title: "Laminated Glass Manufacturer China — PVB & SGP Interlayer",
  description: "Custom laminated safety glass from China. PVB and SGP interlayer options, 99% UV blocking, superior sound insulation. Autoclave up to 3.3 m × 15 m. 3C certified.",
  openGraph: {
    title: "Laminated Glass Manufacturer — Sincere Glass",
    description: "Safety laminated glass with PVB/SGP interlayer. 99% UV block, sound insulation, anti-intrusion. 3C certified.",
    url: "https://sincereglass.com/products/laminated-glass",
    images: [{
      url: "https://sincereglass.com/images/products/laminated.jpg"
    }]
  },
  alternates: makeAlternates("/products/laminated-glass")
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
  name: "Laminated Glass",
  description: "Safety laminated glass with PVB/SGP interlayer. 99% UV blocking, superior sound insulation.",
  image: "https://sincereglass.com/images/products/laminated.jpg",
  category: "Architectural Glass",
  provider: {
    "@type": "Organization",
    name: "Sincere Glass",
    url: "https://sincereglass.com",
  },
  areaServed: {
    "@type": "Place",
    name: "Worldwide",
  },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Architects, Contractors, Facade Engineers, Glass Importers",
  },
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
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Factory footage</p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Inside the laminating autoclave</h2>
              <p className="mt-2 text-sm text-white/60">PVB and SGP laminated glass cycling through the high-pressure autoclave at 140 C and 12 bar.</p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed videoId="inNYYEAnWOo" title="Inside the laminating autoclave" aspectRatio="16/9" autoLoad />
              <VideoSchema videoId="inNYYEAnWOo" name="Laminating autoclave in operation" description="Laminated glass production - PVB and SGP interlayer bonding in the autoclave at Sincere Glass Wuhan." uploadDate="2026-11-03" duration="PT20S" /> {/* SG-PRODUCT-VIDEO-SCHEMA-V1 */}
            </div>
          </div>
        </section>


        <div className="py-10 bg-brand-dark">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <InlineQuoteCTA text="Need a specific laminated glass configuration? Tell us your requirements." product="laminated" variant="dark" />
          </div>
        </div>

        <SoundReduction />
        <SecurityTiers />
        <WhySincereLam />
        <section className="py-8 bg-brand-lighter">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <ProductEquipmentShowcase
            categoryKey="laminating"
            heading="140 °C, 12 bar, 2.5 hours in our autoclave"
            tagline="Two high-pressure autoclaves — one at jumbo 3.3 m × 15 m capacity."
          />
        </div>
        </section>
        <LaminatedSpecs />

        <div className="bg-white pb-8">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <InlineQuoteCTA text="Ready to order? We respond with a detailed quote within 24 hours." product="laminated" />
          </div>
        </div>

        <LaminatedApps />
        <LaminatedFAQ faqItems={faqItems} />
        <SocialProof />

        <section className="py-20 md:py-28 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">Need Laminated Glass for Your Project?</h2>
            <p className="mt-4 text-white/60 text-lg">Tell us your safety requirements and we will recommend the optimal laminated glass configuration.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-7 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-semibold rounded-md transition-colors">Get a Free Quote</button>
              <a href="mailto:inquiry@sincereglass.com" className="px-7 py-3.5 border border-white/20 hover:border-white/40 text-white font-medium rounded-md transition-colors text-center">Email Us Directly</a>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-brand-lighter">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight mb-8">Other Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherProducts.map(p => <Link key={p.slug} href={"/products/" + p.slug} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="relative aspect-[16/9] overflow-hidden"><Image src={p.image} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="33vw" /></div>
                  <div className="p-4"><h3 className="font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">{p.name}</h3><p className="mt-1 text-xs text-brand-muted line-clamp-1">{p.tagline}</p></div>
                </Link>)}
            </div>
          </div>
        </section>
        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:product-hub */}
        <section className="border-t border-black/5 bg-white py-14">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight">Engineering Tools & Technical Guides</h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">Size jumbo laminated panels, estimate export crating, and compare PVB vs. SGP interlayers.</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/tools/glass-max-panel-size-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Calculator</div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">Max Panel Size Calculator</h3>
              <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Verify laminated panel size against our 3.3m x 15m autoclave.</p>
            </Link>
            <Link href="/tools/glass-container-load-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Calculator</div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">Container Load Calculator</h3>
              <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Calculate multi-ply laminated tonnage and crate packing.</p>
            </Link>
            <Link href="/blog/tempered-glass-vs-laminated-glass" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Comparison</div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">Tempered vs. Laminated Glass</h3>
              <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Post-breakage retention, acoustics, and safety glazing rules.</p>
            </Link>
            <Link href="/blog/sgp-vs-pvb-interlayer-cost" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Interlayer</div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">SGP vs. PVB Interlayer Cost</h3>
              <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Structural stiffness, exposed-edge durability, and pricing.</p>
            </Link>
            <Link href="/blog/how-is-laminated-glass-made" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Process</div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">How Is Laminated Glass Made</h3>
              <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Cleanroom assembly, vacuum de-airing, and autoclave bonding.</p>
            </Link>
            </div>
          </div>
        </section>
      </main>
    </>;
}