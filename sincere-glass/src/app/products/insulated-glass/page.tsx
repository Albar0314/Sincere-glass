// SG-INSULATED-V4-CONVERSION-ENGINE
import { Metadata } from "next";
import QuoteButton from "@/components/products/QuoteButton";
import Link from "@/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import { makeAlternates } from "@/lib/i18n";
import IGUHeroV4 from "@/components/products/insulated/IGUHeroV4";
import IGUPriceMatrixV4 from "@/components/products/insulated/IGUPriceMatrixV4";
import ProductComparisonTable from "@/components/products/ProductComparisonTable";
import IGUSpecTableV4 from "@/components/products/insulated/IGUSpecTableV4";
import IGUMobileStickyCTA from "@/components/products/insulated/IGUMobileStickyCTA";
import InsulatedApplications from "@/components/products/insulated/InsulatedApplications";
import InsulatedFAQ from "@/components/products/insulated/InsulatedFAQ";
import ProductEquipmentShowcase from "@/components/ProductEquipmentShowcase";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";

// SG-GSC-OPT-202612-V1
export const metadata: Metadata = {
  title: "Insulated Glazing & IGU Manufacturer China | Double & Triple",
  description:
    "Factory-direct insulated glazing (IGU) from Wuhan, China. Solar-control Low-E, 90%+ argon fill, dual seal, up to 3.3x15m. 3C certified, 24h FOB quote.",
  openGraph: {
    title: "Insulated Glazing & IGU Manufacturer China - Sincere Glass",
    description:
      "Double & triple insulated glazing units (IGU) with solar-control Low-E, 90%+ argon fill, and dual seal. 10-18 day lead time, 3C certified, factory direct from Wuhan.",
    url: "https://sincereglass.com/products/insulated-glass",
    images: [{ url: "https://sincereglass.com/images/products/insulated.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Insulated Glazing & IGU Manufacturer China - Sincere Glass",
    description: "Solar-control double & triple insulated glazing (IGU) with 90%+ argon fill. 10-18 day lead time, 24h FOB Wuhan quote.",
    images: ["https://sincereglass.com/images/products/insulated.jpg"],
  },
  alternates: makeAlternates("/products/insulated-glass"),
};

const faqItems = [
  {
    q: "What is the MOQ and lead time for custom insulated glass (IGU) orders?",
    a: "Standard MOQ is 100 m2 for common double-glazed builds (such as 6T+12Ar+6T) and 200-500 m2 for triple-pane, special Low-E coatings, or oversized units. Standard lead time is 10-18 working days; oversized or triple-glazed Low-E batches take 18-25 working days EXW/FOB Wuhan.",
  },
  {
    q: "How do you guarantee argon gas fill rates and prevent fogging over time?",
    a: "Our Honghu & Wuhan facilities operate two insulating glass lines, including an automated online argon-filling press that maintains 90%+ fill consistency. Every unit uses a true dual-seal system (PIB primary moisture barrier + structural silicone secondary seal) designed for 20+ years of condensation-free service.",
  },
  {
    q: "What spacer widths and warm-edge options do you manufacture?",
    a: "We produce IGUs with 6mm, 9mm, 12mm, 15mm, and 20mm cavity widths using continuous bent aluminum or warm-edge spacers filled with 3A molecular sieve desiccant. For most Low-E double units, 12mm or 16mm argon cavities deliver the optimal thermal U-value.",
  },
  {
    q: "Can you combine Low-E coatings, low-iron glass, and laminated lites in one IGU?",
    a: "Yes. Because we run cutting, tempering, lamination, and IGU sealing in-house across our 20,000 m2 facilities, we regularly build hybrid assemblies such as low-iron outboard + Low-E #2, or acoustic laminated + argon cavity + tempered inner lite for high-STC curtain walls.",
  },
  {
    q: "How are insulated glass units packed for ocean freight?",
    a: "Export IGUs are packed in fumigation-free plywood crates with interleaving paper, corner guards, and steel-strapped A-frame blocking engineered for 20ft GP, 40ft HQ, or Open-Top containers. Standard container-friendly dimensions stay within 2.4 m x 3.6 m to avoid open-top surcharges.",
  },
  {
    q: "What details do you need for a 24-hour IGU factory quotation?",
    a: "Send your build-up (glass thicknesses, Low-E or clear, spacer width, air vs. argon), panel dimensions and quantities, structural silicone vs. standard seal requirement, and destination port. We reply within 24 hours with itemized EXW/FOB Wuhan pricing.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Architectural Glass Manufacturing",
  name: "Insulated Glass Unit (IGU)",
  description:
    "Energy-efficient double and triple insulated glass units with automated argon gas fill and dual-seal technology. 3C certified.",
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

const IGU_TECH_ROWS = [
  {
    factor: "Automated Online Argon Fill",
    sincere: "Press-filled online at 90%+ fill consistency - never manual hole-drilling that leaks within years.",
    trader: "Unknown fill rate; cannot verify whether argon was actually injected.",
    smallShop: "Manual hole-drilling & injection with high long-term gas loss.",
  },
  {
    factor: "20+ Year Dual-Seal System",
    sincere: "Continuous bent aluminum or warm-edge spacer + PIB primary barrier + structural silicone secondary seal.",
    trader: "Depends on whichever sub-factory quotes cheapest sealant.",
    smallShop: "Single-seal or cheap polysulfide that fogs up in 3-5 years.",
  },
];
const otherProducts = products.filter((p) => p.slug !== "insulated-glass");

export default function InsulatedGlassPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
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
                  Free Specifier Resource (11-Page PDF)
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Comparing US IBC, EU EN 1279 &amp; China GB Glazing Codes?
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Download our 11-page Global Architectural Glass Building Codes Comparison PDF covering thermal, safety, and certification standards &mdash; instant download, no signup.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a
                  href="/downloads/glass-building-codes-comparison.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-white hover:bg-white/90 text-brand-dark font-semibold text-sm rounded-lg transition-colors"
                >
                  Download Free PDF &darr;
                </a>
                <QuoteButton
                  product="Insulated Glass"
                  label="Ask an Engineer"
                  className="px-5 py-3 border border-white/25 hover:border-brand-accent text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Factory Proof — Automated IGU Production & Vacuum Lifter Footage */}
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Factory Footage
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Dual-Seal IGU Production Line &amp; Automated Argon Fill
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Automated spacer bending, desiccant filling, and online argon injection &mdash; 90%+ fill rate consistency.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed
                videoId="qcSV4WG8nL0"
                title="Dual-seal IGU production line"
                aspectRatio="16/9"
                autoLoad
              />
              <VideoSchema
                videoId="qcSV4WG8nL0"
                name="Dual-seal insulated glass production line"
                description="Insulated glass unit assembly on the dual-seal production line at Sincere Glass Wuhan."
                uploadDate="2026-11-03"
                duration="PT20S"
              />
            </div>

            <div className="mt-10">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Finished IGU Handling
              </p>
              <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2">
                Vacuum Lifter Loading onto A-Frame Transport Racks
              </h3>
              <p className="mb-4 text-sm text-white/60">
                Overhead vacuum lifter transferring finished insulated glass units onto steel A-frame transport racks.
              </p>
              <div className="rounded-xl overflow-hidden">
                <YouTubeEmbed
                  videoId="aKs0cPhugtk"
                  title="Vacuum lifter handling insulated glass onto transport A-frame"
                  aspectRatio="16/9"
                />
                <VideoSchema
                  videoId="aKs0cPhugtk"
                  name="Vacuum lifter handling insulated glass onto transport A-frame"
                  description="Overhead vacuum lifter transferring finished large-format insulated glass units onto steel A-frame transport racks at Sincere Glass Wuhan."
                  uploadDate="2026-12-01"
                  duration="PT22S"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 bg-brand-lighter">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase
              categoryKey="insulating"
              heading="Dual-seal IGU assembly, automated argon fill"
              tagline="Two IG lines including one ultra-large automatic argon-fill unit."
            />
          </div>
        </section>

        {/* 6. Architectural Applications + Technical Reading Strip */}
        <InsulatedApplications />

        <div className="bg-white border-y border-black/5 py-6">
          <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-brand-muted">
            <span>Need deeper thermal modeling or spacer comparisons?</span>
            <div className="flex flex-wrap gap-4 font-medium">
              <Link
                href="/blog/insulated-glass-complete-guide"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                IGU Complete Guide &rarr;
              </Link>
              <Link
                href="/blog/double-pane-vs-triple-pane-glass"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                Double vs. Triple Pane &rarr;
              </Link>
              <Link
                href="/blog/argon-vs-krypton-gas-fill-igu"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                Argon vs. Krypton Fill &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* 7. Buyer-Intent FAQ + Final Conversion CTA */}
        <InsulatedFAQ faqItems={faqItems} />

        <section className="py-20 md:py-24 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">
              24-Hour Factory Response
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Send Your Glazing Schedule for a Direct Wuhan IGU Quote
            </h2>
            <p className="mt-4 text-white/65 text-base sm:text-lg">
              Share your target U-value, SHGC, panel dimensions, and destination port. We respond within 24 hours with itemized EXW/FOB pricing and container loading specs.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteButton product="Insulated Glass" label="Get a Free Factory Quote" />
              <a
                href="https://wa.me/8613487671210?text=Hi%2C%20I%20would%20like%20a%20factory%20quote%20for%20insulated%20glass%20units%20(IGU)."
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 border border-white/25 hover:border-brand-accent text-white font-medium rounded-md transition-colors text-center"
              >
                WhatsApp Engineering Sales
              </a>
              <a
                href="mailto:inquiry@sincereglass.com"
                className="px-7 py-3.5 border border-white/15 hover:border-white/40 text-white/80 font-medium rounded-md transition-colors text-center"
              >
                inquiry@sincereglass.com
              </a>
            </div>
          </div>
        </section>

        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:product-hub */}
        <section className="border-t border-black/5 bg-white py-14">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight">
              Engineering Tools &amp; Deep-Dive Guides
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Model energy payback, plan IGU export containers, and explore thermal performance trade-offs.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link
                href="/tools/triple-pane-roi-calculator"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Triple-Pane ROI Calculator
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Compare double vs. triple IGU payback by IECC climate zone.
                </p>
              </Link>
              <Link
                href="/tools/glass-container-load-calculator"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Container Load Calculator
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Plan IGU thickness, crate spacing, and container utilization.
                </p>
              </Link>
              <Link
                href="/blog/insulated-glass-complete-guide"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Pillar Guide
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Insulated Glass Complete Guide
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Full breakdown of cavity widths, spacers, gas fill, and seals.
                </p>
              </Link>
              <Link
                href="/blog/double-pane-vs-triple-pane-glass"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Comparison
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Double Pane vs. Triple Pane Glass
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  U-factor, weight, framing cost, and when triple glazing pays off.
                </p>
              </Link>
              <Link
                href="/blog/u-factor-and-shgc-explained"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Thermal
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  U-Factor and SHGC Explained
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  How to balance winter heat retention and summer solar control.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="py-16 md:py-24 bg-brand-lighter">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight mb-8">
              Other Architectural Glass Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherProducts.map((p) => (
                <Link
                  key={p.slug}
                  href={"/products/" + p.slug}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-xs text-brand-muted line-clamp-1">
                      {p.tagline}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Sticky Dual-Channel Conversion Bar */}
      <IGUMobileStickyCTA />
    </>
  );
}
