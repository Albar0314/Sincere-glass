// SG-PRODUCTS-GOLDEN-V5
import { Metadata } from "next";
import QuoteButton from "@/components/products/QuoteButton";
import ProductComparisonTable from "@/components/products/ProductComparisonTable";
import TemperedHeroGolden from "@/components/products/tempered/TemperedHeroGolden";
import TemperedPriceMatrix from "@/components/products/tempered/TemperedPriceMatrix";
import TemperedSpecTable from "@/components/products/tempered/TemperedSpecTable";
import TemperedMobileStickyCTA from "@/components/products/tempered/TemperedMobileStickyCTA";
import TemperedApplications from "@/components/products/tempered/TemperedApplications";
import TemperedFAQ from "@/components/products/tempered/TemperedFAQ";
import Link from "@/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import { makeAlternates } from "@/lib/i18n";
import ProductEquipmentShowcase from "@/components/ProductEquipmentShowcase";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";

export const metadata: Metadata = {
  title: "Tempered Glass Manufacturer China - Custom Sizes up to 3.3 m x 15 m",
  description: "Factory-direct custom tempered glass from Wuhan, China. 3.8-19mm, jumbo up to 3.3 m x 15 m, CNC holes, Heat-Soak Testing (HST), MOQ 100 m2, 7-15 day lead time, 3C certified.",
  openGraph: {
    title: "Tempered Glass Manufacturer China | Sincere Glass",
    description: "Custom architectural tempered glass (3.8-19mm, up to 3.3 m x 15 m). 24h FOB Wuhan quote, 7-15 day lead time, 3C certified.",
    url: "https://sincereglass.com/products/tempered-glass",
    type: "website",
    images: [{ url: "https://sincereglass.com/images/products/tempered.jpg", width: 1200, height: 630, alt: "Sincere Glass custom architectural tempered safety glass" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tempered Glass Manufacturer China - Sincere Glass",
    description: "3.8-19mm custom tempered glass up to 3.3 m x 15 m. Free CAD check + 24h FOB Wuhan quote.",
    images: ["https://sincereglass.com/images/products/tempered.jpg"],
  },
  alternates: makeAlternates("/products/tempered-glass"),
};

const TECH_ROWS = [
  {
    factor: "Convection Furnace & Flatness",
    sincere: "Two forced-convection furnaces up to 3.3 m x 15 m deliver 90-110 MPa stress with minimal roller wave distortion.",
    trader: "Outsources to whichever local furnace is cheapest - inconsistent flatness and bow across batches.",
    smallShop: "Older radiation furnaces capped at small sizes with visible optical distortion.",
  },
  {
    factor: "In-House CNC Holes, Edging & HST",
    sincere: "4 cutting lines, 4 grinding lines, CNC drilling & EN 14179 heat-soak testing all under one roof.",
    trader: "Splits cutting, drilling, and heat-soaking across multiple vendors, delaying delivery.",
    smallShop: "Manual hole drilling with loose tolerances and no in-house heat-soak oven.",
  },
];

const faqItems = [
  { q: "What is the MOQ and lead time for custom tempered glass orders?", a: "Standard MOQ is 100 m2 for common thicknesses (6mm, 8mm, 10mm, 12mm) and 200-500 m2 for 15mm/19mm or jumbo plates. Production lead time is 7-15 working days for standard orders, and 15-25 working days for oversized panels, heavy CNC drilling, or heat-soaked batches." },
  { q: "What is the maximum tempered glass panel size you can manufacture?", a: "Our two convection tempering furnaces in Wuhan process architectural panels up to 3.3 m x 15 m (thickness 3.8mm to 19mm). Keeping panels under 2.4 m x 3.6 m avoids Open-Top container surcharges." },
  { q: "Do you offer Heat-Soak Testing (HST) to prevent spontaneous breakage?", a: "Yes. For high-rise curtain walls, balustrades, and overhead glazing, we offer EN 14179 heat-soak testing (290 C hold) on request - adding 2-3 working days to standard lead time." },
  { q: "How is tempered glass packed for ocean freight to prevent breakage?", a: "Export orders are packed in fumigation-free plywood crates mapped by floor/zone, with interleaving paper, corner guards, and steel strapping engineered for 20ft GP, 40ft HQ, or Open-Top containers." },
  { q: "What certifications and quality test reports come with export shipments?", a: "All tempered glass carries China 3C (CCC) certification under GB 15763.2-2005. We include float Mill Test Certificates (MTC) and batch stress inspection reports, and arrange ASTM C1048 or EN 12150 third-party lab testing on request." },
  { q: "What information do you need for a 24-hour factory quote?", a: "Send your glass thickness, substrate (clear, low-iron, or tinted), panel dimensions and quantities (or CAD drawings for holes/cutouts), edge finish, heat-soak requirement, and destination port. We check manufacturability for free and quote EXW/FOB Wuhan within 24 hours." },
];

const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
const productSchema = { "@context": "https://schema.org", "@type": "Service", serviceType: "Architectural Glass Manufacturing", name: "Tempered Glass", description: "Custom architectural tempered glass, 3.8-19mm, panels up to 3.3 m x 15 m. 3C certified.", image: "https://sincereglass.com/images/products/tempered.jpg", category: "Architectural Glass", provider: { "@type": "Organization", name: "Sincere Glass", url: "https://sincereglass.com" }, areaServed: { "@type": "Place", name: "Worldwide" }, audience: { "@type": "BusinessAudience", audienceType: "Architects, Contractors, Facade Engineers, Glass Importers" } };
const otherProducts = products.filter((p) => p.slug !== "tempered-glass");

export default function TemperedGlassPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <main className="pb-20 md:pb-0">
        {/* 1. Golden 3-Step Configurator Hero */}
        <TemperedHeroGolden />
        {/* 2. Row-Level Indicative FOB Price Matrix */}
        <TemperedPriceMatrix />
        {/* 3. Single Unified Factory + Plain-Spoken Service Comparison */}
        <ProductComparisonTable product="Tempered Glass" technicalRows={TECH_ROWS} />
        {/* 4. Parseable Spec Table + Free 11-Page Building Codes PDF */}
        <TemperedSpecTable />
        <section className="py-10 bg-brand-lighter border-b border-black/5">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="rounded-2xl bg-brand-dark text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">Free Specifier Resource (11-Page PDF)</div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">Still Comparing US ASTM, EU EN 12150 &amp; China GB Safety Codes?</h3>
                <p className="mt-1.5 text-sm text-white/70">Download our 11-page Global Architectural Glass Building Codes Comparison PDF &mdash; instant download, no signup required.</p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a href="/downloads/glass-building-codes-comparison.pdf" target="_blank" rel="noopener noreferrer" className="px-5 py-3 bg-white hover:bg-white/90 text-brand-dark font-semibold text-sm rounded-lg transition-colors">Download Free PDF &darr;</a>
                <QuoteButton product="Tempered Glass" label="Ask an Engineer" className="px-5 py-3 border border-white/25 hover:border-brand-accent text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer" />
              </div>
            </div>
          </div>
        </section>
        {/* 5. Factory Proof - Tempering Furnace Video & Equipment */}
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Factory Footage</p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Inside Our 3.3 m &times; 15 m Tempering Furnace</h2>
              <p className="mt-2 text-sm text-white/60">Real production footage from our Wuhan plant &mdash; heating and air-quenching architectural glass panels up to jumbo dimensions.</p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed videoId="expE_icthfo" title="Inside the tempering furnace" aspectRatio="16/9" autoLoad />
              <VideoSchema videoId="expE_icthfo" name="Tempering furnace in operation" description="Sincere Glass tempering furnace heating and air-quenching architectural glass panels at the Wuhan facility." uploadDate="2026-11-03" duration="PT20S" />
            </div>
          </div>
        </section>
        <section className="py-10 bg-brand-lighter">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase categoryKey="tempering" heading="The furnaces that temper every panel" tagline="Two convection tempering furnaces, up to 3.3 m x 15 m, 90-110 MPa surface compressive stress." />
          </div>
        </section>
        {/* 6. Applications, Buyer FAQ & 3-Channel Final CTA */}
        <TemperedApplications />
        <TemperedFAQ faqItems={faqItems} />
        <section className="py-20 md:py-24 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">24-Hour Factory Response &middot; Free CAD Check</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">Send Your Glass Schedule for a Direct Wuhan Quote</h2>
            <p className="mt-4 text-white/65 text-base sm:text-lg">Share your thickness, panel sizes, CNC holes, and destination port. We double-check manufacturability and send an itemized EXW/FOB quote within 24 hours.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteButton product="Tempered Glass" label="Get a Free Factory Quote" />
              <a href="https://wa.me/8615927343932?text=Hi%2C%20I%20would%20like%20a%20factory%20quote%20for%20tempered%20glass." target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 border border-white/25 hover:border-brand-accent text-white font-medium rounded-md transition-colors text-center">WhatsApp Engineering Sales</a>
              <a href="mailto:inquiry@sincereglass.com" className="px-7 py-3.5 border border-white/15 hover:border-white/40 text-white/80 font-medium rounded-md transition-colors text-center">inquiry@sincereglass.com</a>
            </div>
          </div>
        </section>
        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:product-hub */}
        <section className="border-t border-black/5 bg-white py-14">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight">Engineering Tools &amp; Technical Guides</h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">Validate maximum panel dimensions, plan export container loads, or review tempered glass standards.</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {/* SG-JUMBO-GLASS-V1 */}
              <Link href="/products/jumbo-glass" className="group rounded-xl border border-brand-accent/30 bg-brand-accent/5 p-5 hover:border-brand-accent transition-colors">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent mb-1">Oversized Capability</p>
                <h3 className="font-display font-bold text-brand-dark group-hover:text-brand-accent transition-colors">Jumbo Glass up to 3.3 m x 15 m</h3>
                <p className="mt-1 text-xs text-brand-muted">Explore oversized tempered, SGP laminated &amp; Open-Top steel rack export specs.</p>
              </Link>
              <Link href="/tools/glass-max-panel-size-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"><div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Calculator</div><h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">Max Panel Size Calculator</h3><p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Check 4mm to 19mm tempered span feasibility up to 3.3m x 15m.</p></Link>
              <Link href="/tools/glass-container-load-calculator" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"><div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Calculator</div><h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">Container Load Calculator</h3><p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Estimate 20ft and 40ft crate layout and glass payload weight.</p></Link>
              <Link href="/blog/12mm-tempered-glass-specifications" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"><div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Spec Guide</div><h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">12mm Tempered Glass Specifications</h3><p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Weight, wind load, deflection, and hardware tolerances.</p></Link>
              <Link href="/blog/tempered-glass-vs-annealed-glass" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"><div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Comparison</div><h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">Tempered vs. Annealed Glass</h3><p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Strength, breakage patterns, and building code requirements.</p></Link>
              <Link href="/blog/how-is-tempered-glass-made" className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"><div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Process</div><h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">How Is Tempered Glass Made</h3><p className="mt-1.5 text-xs text-brand-muted leading-relaxed">Heating, quenching, roller wave control, and heat-soak testing.</p></Link>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24 bg-brand-lighter">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight mb-8">Other Architectural Glass Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherProducts.map((p) => (
                <Link key={p.slug} href={"/products/" + p.slug} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="relative aspect-[16/9] overflow-hidden"><Image src={p.image} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="33vw" /></div>
                  <div className="p-4"><h3 className="font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">{p.name}</h3><p className="mt-1 text-xs text-brand-muted line-clamp-1">{p.tagline}</p></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <TemperedMobileStickyCTA />
    </>
  );
}
