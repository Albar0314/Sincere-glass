// SG-LAMINATED-V3-CONVERSION-ENGINE
import { Metadata } from "next";
import QuoteButton from "@/components/products/QuoteButton";
import Link from "@/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import LaminatedHeroV3 from "@/components/products/laminated/LaminatedHeroV3";
import LaminatedPriceMatrix from "@/components/products/laminated/LaminatedPriceMatrix";
import MobileStickyCTA from "@/components/products/laminated/MobileStickyCTA";
import LaminatedSpecs from "@/components/products/laminated/LaminatedSpecs";
import LaminatedApps from "@/components/products/laminated/LaminatedApps";
import LaminatedFAQ from "@/components/products/laminated/LaminatedFAQ";
import { makeAlternates } from "@/lib/i18n";
import ProductEquipmentShowcase from "@/components/ProductEquipmentShowcase";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";

export const metadata: Metadata = {
  title: "Laminated Glass Manufacturer China — PVB & SGP Interlayer",
  description:
    "Custom laminated safety glass from China. PVB and SGP interlayer options, 99% UV blocking, superior sound insulation. Autoclave up to 3.3 m × 15 m. 3C certified.",
  openGraph: {
    title: "Laminated Glass Manufacturer — Sincere Glass",
    description:
      "Safety laminated glass with PVB/SGP interlayer. 99% UV block, sound insulation, anti-intrusion. 3C certified.",
    url: "https://sincereglass.com/products/laminated-glass",
    images: [{ url: "https://sincereglass.com/images/products/laminated.jpg" }],
  },
  alternates: makeAlternates("/products/laminated-glass"),
};

const faqItems = [
  {
    q: "What is your MOQ and production lead time for laminated glass?",
    a: "Standard MOQ is 100 m2 for common PVB laminated thicknesses (10.76mm to 21.52mm) and 200 m2 for SGP structural or jumbo panels. Standard lead time is 10-18 working days from deposit confirmation; jumbo or multi-ply SGP orders take 18-25 working days EXW/FOB Wuhan.",
  },
  {
    q: "When should I specify SGP interlayer instead of standard PVB?",
    a: "Choose SGP (ionoplast interlayer) for exposed-edge exterior balustrades, glass floors, overhead structural canopies, and hurricane-rated facades. SGP is roughly 5x stronger and up to 100x stiffer than standard PVB, resists edge moisture delamination far better, and holds load even if both glass plies break.",
  },
  {
    q: "Can you manufacture jumbo laminated panels and ship them safely?",
    a: "Yes. Our Wuhan plant operates two high-pressure autoclaves, including a jumbo autoclave capable of 3.3 m x 15 m panels. Standard sizes ship in 20ft GP or 40ft HQ containers; panels taller than 2.4 m or longer than 5.8 m are crated for Open-Top (OT) containers with reinforced A-frames.",
  },
  {
    q: "How do you prevent edge delamination and bubbles during production?",
    a: "All PVB and SGP layup runs inside a temperature- and humidity-controlled cleanroom before vacuum de-airing and a 2.5-hour autoclave cycle at 140 C and 12 bar. Every batch undergoes visual inspection and periodic boil-test verification to GB 15763.3-2009.",
  },
  {
    q: "What certifications and test reports come with export orders?",
    a: "All laminated glass carries China 3C (CCC) certification under GB 15763.3-2009. We supply float glass Mill Test Certificates (MTC), interlayer material documentation, and batch QC inspection reports, and can coordinate third-party testing to ASTM C1172 or EN 14449 when specified.",
  },
  {
    q: "What details do I need to send for an accurate laminated glass quote?",
    a: "Send your glass build-up (e.g., 8T + 1.52 SGP + 8T), substrate (clear, low-iron, or tinted), panel sizes and quantities (or CAD files for holes/notches), and destination port. Our engineering sales team replies within 24 hours with an itemized EXW or FOB Wuhan quotation.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Architectural Glass Manufacturing",
  name: "Laminated Glass",
  description:
    "Safety laminated glass with PVB/SGP interlayer. 99% UV blocking, superior sound insulation.",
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

const COMMERCIAL_PILLARS = [
  {
    step: "01",
    title: "MOQ & Pre-Order Samples",
    desc: "100 m2 MOQ for standard PVB builds; 200 m2 for SGP or jumbo formats. Cut samples available to verify edge polish, milky PVB opacity, or low-iron clarity.",
  },
  {
    step: "02",
    title: "Cleanroom + Autoclave QC",
    desc: "Controlled-humidity layup room, vacuum pre-press, and 140 C / 12 bar autoclave bonding. Batch visual inspection and boil-test verification under GB 15763.3.",
  },
  {
    step: "03",
    title: "Ocean-Freight Plywood Crates",
    desc: "Fumigation-free plywood crates with interleaving paper, corner guards, and steel strapping engineered for 20ft GP, 40ft HQ, or Open-Top jumbo loads.",
  },
  {
    step: "04",
    title: "Full Export Documentation",
    desc: "China 3C marking, raw float Mill Test Certificates (MTC), packing list with crate-by-crate panel mapping, and ASTM/EN lab testing on project request.",
  },
];

const otherProducts = products.filter((p) => p.slug !== "laminated-glass");

export default function LaminatedGlassPage() {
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
        {/* 1. V3 Conversion Hero with 3-Step Instant Spec & Quote Builder */}
        <LaminatedHeroV3 />

        {/* 2. Transparent Indicative FOB Price & Spec Matrix with Row-Level Quote Buttons */}
        <LaminatedPriceMatrix />

        {/* 3. Ordering Guarantees + Low-Friction Building Codes PDF Download */}
        <section className="py-16 md:py-20 bg-brand-lighter border-b border-black/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="max-w-2xl mb-10">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Ordering &amp; Export Readiness
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
                How We Manufacture, Inspect &amp; Crate Laminated Orders
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {COMMERCIAL_PILLARS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl bg-white border border-black/10 p-6 shadow-sm"
                >
                  <div className="text-xs font-bold text-brand-accent tracking-wider">
                    {item.step}
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold text-brand-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Low-Friction Specifier Resource Banner (Not ready to RFQ yet) */}
            <div className="mt-10 rounded-2xl bg-brand-dark text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                  Free Specifier Resource (11-Page PDF)
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Still Comparing Building Codes Before Ordering?
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Download our side-by-side reference comparing US IBC/ASTM, EU EN 14449, China GB 15763, and Australian AS safety glazing requirements &mdash; no signup required.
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
                  product="Laminated Glass"
                  label="Ask an Engineer"
                  className="px-5 py-3 border border-white/25 hover:border-brand-accent text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Factory Proof — Autoclave Footage & Equipment */}
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Factory Footage
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Inside Our 3.3 m &times; 15 m Laminating Autoclave
              </h2>
              <p className="mt-2 text-sm text-white/60">
                PVB and SGP laminated glass cycling through our high-pressure autoclave at 140&deg;C and 12 bar in Wuhan.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed
                videoId="inNYYEAnWOo"
                title="Inside the laminating autoclave"
                aspectRatio="16/9"
                autoLoad
              />
              <VideoSchema
                videoId="inNYYEAnWOo"
                name="Laminating autoclave in operation"
                description="Laminated glass production - PVB and SGP interlayer bonding in the autoclave at Sincere Glass Wuhan."
                uploadDate="2026-11-03"
                duration="PT20S"
              />
            </div>
          </div>
        </section>

        <section className="py-10 bg-brand-lighter">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase
              categoryKey="laminating"
              heading="140 °C, 12 bar, 2.5 hours in our autoclave"
              tagline="Two high-pressure autoclaves — one at jumbo 3.3 m × 15 m capacity."
            />
          </div>
        </section>

        {/* 5. Technical Specs & Architectural Applications */}
        <LaminatedSpecs />
        <LaminatedApps />

        <div className="bg-white border-y border-black/5 py-6">
          <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-brand-muted">
            <span>Need deep technical data on acoustics, SGP stiffness, or autoclave bonding?</span>
            <div className="flex flex-wrap gap-4 font-medium">
              <Link
                href="/blog/acoustic-laminated-glass-guide"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                Acoustic STC/OITC Guide &rarr;
              </Link>
              <Link
                href="/blog/sgp-vs-pvb-interlayer-cost"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                SGP vs. PVB Cost &rarr;
              </Link>
              <Link
                href="/blog/how-is-laminated-glass-made"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                Autoclave Process &rarr;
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
              24-Hour Factory Response
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Send Your Laminated Glass Schedule for a Direct Wuhan Quote
            </h2>
            <p className="mt-4 text-white/65 text-base sm:text-lg">
              Share your thickness build-up, interlayer type (PVB / acoustic PVB / SGP), panel dimensions, and destination port. We reply with EXW / FOB pricing and crating specs within 24 hours.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteButton product="Laminated Glass" label="Get a Free Factory Quote" />
              <a
                href="https://wa.me/8613487671210?text=Hi%2C%20I%20would%20like%20a%20factory%20quote%20for%20laminated%20glass."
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
              Engineering Tools &amp; Technical Guides
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Size jumbo laminated panels, estimate export crating, and compare PVB vs. SGP interlayers.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link
                href="/tools/glass-max-panel-size-calculator"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Max Panel Size Calculator
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Verify laminated panel size against our 3.3m x 15m autoclave.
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
                  Calculate multi-ply laminated tonnage and crate packing.
                </p>
              </Link>
              <Link
                href="/blog/acoustic-laminated-glass-guide"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Acoustic Guide
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Acoustic Laminated Glass (STC &amp; OITC)
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Compare acoustic PVB vs. SGP and asymmetric IGU soundproofing.
                </p>
              </Link>
              <Link
                href="/blog/tempered-glass-vs-laminated-glass"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Comparison
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Tempered vs. Laminated Glass
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Post-breakage retention, acoustics, and safety glazing rules.
                </p>
              </Link>
              <Link
                href="/blog/sgp-vs-pvb-interlayer-cost"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Interlayer
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  SGP vs. PVB Interlayer Cost
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Structural stiffness, exposed-edge durability, and pricing.
                </p>
              </Link>
              <Link
                href="/blog/how-is-laminated-glass-made"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Process
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  How Is Laminated Glass Made
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Cleanroom assembly, vacuum de-airing, and autoclave bonding.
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
      <MobileStickyCTA />
    </>
  );
}
