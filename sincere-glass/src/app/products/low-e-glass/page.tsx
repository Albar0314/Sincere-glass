import { Metadata } from "next";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";
import Link from "@/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import LowEHero from "@/components/products/low-e/LowEHero";
import WhatIsLowE from "@/components/products/low-e/WhatIsLowE";
import HeatFlowDiagram from "@/components/products/low-e/HeatFlowDiagram";
import CoatingComparison from "@/components/products/low-e/CoatingComparison";
import SeasonalPerformance from "@/components/products/low-e/SeasonalPerformance";
import WhySincereLowE from "@/components/products/low-e/WhySincereLowE";
import LowESpecs from "@/components/products/low-e/LowESpecs";
import LowEApps from "@/components/products/low-e/LowEApps";
import LowEFAQ from "@/components/products/low-e/LowEFAQ";
import SocialProof from "@/components/products/tempered/SocialProof";
import InlineQuoteCTA from "@/components/products/InlineQuoteCTA";
import ProductEquipmentShowcase from "@/components/ProductEquipmentShowcase";
import { makeAlternates } from "@/lib/i18n";
export const metadata: Metadata = {
  title: "Low-E Glass Manufacturer China — Energy-Efficient Coated Glass",
  description: "Custom Low-E glass from China. Soft-coat and hard-coat options, 30-50% energy savings, high visible light transmission. Combined with IGUs for maximum thermal performance.",
  openGraph: {
    title: "Low-E Glass Manufacturer — Sincere Glass",
    description: "Energy-efficient Low-E coated glass. Reflects heat, transmits light. 3C certified, factory direct.",
    url: "https://sincereglass.com/products/low-e-glass"
  },
  alternates: makeAlternates("/products/low-e-glass")
};
const faqItems = [{
  q: "What does Low-E mean?",
  a: "Low-E stands for low emissivity. Emissivity measures how much infrared heat radiation a surface emits. Uncoated glass has an emissivity of about 0.84 (it radiates 84% of heat it absorbs). Low-E coating reduces this to 0.05–0.15, meaning the glass reflects most heat radiation back instead of transmitting it."
}, {
  q: "What is the difference between soft-coat and hard-coat Low-E?",
  a: "Soft-coat (sputtered) Low-E is applied in a vacuum chamber after the glass is made. It offers better thermal performance but is more delicate — it must be placed inside a sealed IGU cavity. Hard-coat (pyrolytic) Low-E is applied during float glass manufacturing and is more durable — it can be used in single-pane applications but has slightly lower performance."
}, {
  q: "Can I see the Low-E coating?",
  a: "Low-E coating is virtually invisible. You may notice a very slight color tint (usually a faint blue or grey) depending on the coating type and viewing angle, but it does not significantly affect the glass appearance or visible light transmission."
}, {
  q: "Does Low-E glass block UV?",
  a: "Yes. Low-E glass blocks a significant portion of UV radiation (typically 75–95%), helping protect interior furnishings from fading. For maximum UV protection (99%+), combine Low-E glass with a laminated interlayer."
}, {
  q: "Can Low-E glass be tempered?",
  a: "Hard-coat Low-E can be tempered after coating. Soft-coat Low-E is typically applied to already-tempered or annealed glass and then assembled into an IGU. We handle the full process — coating, tempering, and IGU assembly — in our integrated production line."
}, {
  q: "How much energy does Low-E glass save?",
  a: "Low-E glass in an IGU typically reduces heating and cooling energy costs by 30–50% compared to single-pane uncoated glass. The exact savings depend on climate, building orientation, and the specific Low-E coating and IGU configuration used."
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
  name: "Low-E Glass",
  description: "Energy-efficient low-emissivity coated glass. Reflects heat, transmits light.",
  image: "https://sincereglass.com/images/products/insulated.jpg",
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
const otherProducts = products.filter(p => p.slug !== "low-e-glass").slice(0, 3);
export default function LowEGlassPage() {
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(productSchema)
    }} />
      <main>
        <LowEHero />
        <WhatIsLowE />
        <HeatFlowDiagram />
        <div className="py-10 bg-brand-dark"><div className="max-w-5xl mx-auto px-6 md:px-12"><InlineQuoteCTA text="Building an energy-efficient project? Get a quote for Low-E glass." product="low-e" variant="dark" /></div></div>
        <CoatingComparison />
        <SeasonalPerformance />
        <WhySincereLowE />
        <section className="py-8 bg-brand-lighter">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <ProductEquipmentShowcase
            categoryKey="tempering"
            heading="Low-E panels tempered in-house, no third-party handoff"
            tagline="Coated glass arrives at our Wuhan plant and is cut, edged, and tempered on-site before shipping."
          />
        </div>
      </section>
        <LowESpecs />
        <div className="bg-white pb-8"><div className="max-w-5xl mx-auto px-6 md:px-12"><InlineQuoteCTA text="Tell us your thermal targets and we will recommend the right Low-E configuration." product="low-e" /></div></div>
        <LowEApps />
        <LowEFAQ faqItems={faqItems} />
        {/* SG-FACTORY-VIDEOS-202612 */}
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-8">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Warehouse &amp; dispatch</p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Finished glass storage and factory dispatch</h2>
              <p className="mt-2 text-sm text-white/60">Every Low-E order is staged on steel A-frame racks in our 20,000 m2 Wuhan facility and dispatched directly from the factory gate.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed videoId="ISj_xLTZYEc" title="Finished architectural glass A-frame rack storage" aspectRatio="16/9" />
                  <VideoSchema videoId="ISj_xLTZYEc" name="Finished architectural glass A-frame rack storage" description="Finished architectural safety glass panels organized on heavy-duty steel A-frame racks inside the Sincere Glass Wuhan warehouse before dispatch." uploadDate="2026-12-01" duration="PT10S" />
                </div>
                <p className="mt-3 text-xs text-white/60">Finished safety glass panels staged on steel A-frame racks in our Wuhan finished-goods warehouse.</p>
              </div>
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed videoId="7jN6dhjsXls" title="Loaded glass transport truck departing Wuhan factory gate" aspectRatio="16/9" />
                  <VideoSchema videoId="7jN6dhjsXls" name="Loaded glass transport truck departing Wuhan factory gate" description="Finished architectural glass order loaded onto a transport truck and departing the Sincere Glass factory gate in Wuhan, China." uploadDate="2026-12-01" />
                </div>
                <p className="mt-3 text-xs text-white/60">Loaded architectural glass shipment departing directly from our Wuhan factory gate.</p>
              </div>
            </div>
          </div>
        </section>
        <SocialProof />
        <section className="py-20 md:py-28 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">Need Low-E Glass for Your Project?</h2>
            <p className="mt-4 text-white/60 text-lg">Send us your energy performance requirements and we will specify the optimal Low-E configuration.</p>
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
                  <div className="p-4"><h3 className="font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">{p.name}</h3></div>
                </Link>)}
            </div>
          </div>
        </section>
        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:product-hub */}
        <section className="border-t border-black/5 bg-white py-14">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight">Engineering Tools & Technical Guides</h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">Quantify Low-E energy savings, calculate container shipments, and optimize facade glazing specs.</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/tools/triple-pane-roi-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Calculator</div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">Triple-Pane & Low-E ROI Calculator</h3>
              <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Estimate annual HVAC savings and glazing payback period.</p>
            </Link>
            <Link href="/tools/glass-container-load-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Calculator</div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">Container Load Calculator</h3>
              <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Estimate 20ft and 40ft shipment capacity for coated IGU units.</p>
            </Link>
            <Link href="/blog/u-factor-and-shgc-explained" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Thermal</div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">U-Factor and SHGC Explained</h3>
              <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Selecting surface #2 vs. #3 Low-E coatings by climate.</p>
            </Link>
            <Link href="/blog/double-pane-vs-triple-pane-glass" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Comparison</div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">Double Pane vs. Triple Pane Glass</h3>
              <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Combining soft-coat Low-E with double or triple cavities.</p>
            </Link>
            <Link href="/blog/curtain-wall-glass-specification" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Facade</div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">Curtain Wall Glass Specification</h3>
              <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Thermal stress, optical coatings, and facade code compliance.</p>
            </Link>
            </div>
          </div>
        </section>
      </main>
    </>;
}