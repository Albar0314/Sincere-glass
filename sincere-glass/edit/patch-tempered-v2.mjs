#!/usr/bin/env node
/**
 * Sincere Glass - Tempered Glass Product Page V2 (B2B Factory Money Page)
 * Marker: SG-TEMPERED-V2-MONEY-PAGE
 *
 * Usage:
 *   node edit\patch-tempered-v2.mjs --dry-run
 *   node edit\patch-tempered-v2.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-TEMPERED-V2-MONEY-PAGE";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(absPath, content) {
  if (DRY_RUN) {
    log("[WOULD WRITE] " + path.relative(ROOT, absPath));
    return;
  }
  if (fs.existsSync(absPath)) {
    const bak = absPath + ".v1.bak";
    if (!fs.existsSync(bak)) {
      fs.copyFileSync(absPath, bak);
    }
  }
  fs.writeFileSync(absPath, content, "utf8");
  log("[WRITTEN] " + path.relative(ROOT, absPath));
}

// ---------------------------------------------------------------------------
// 1. Create src/components/products/tempered/TemperedHeroV2.tsx
// ---------------------------------------------------------------------------
const HERO_V2 = `"use client";
// ${MARKER}
import Image from "next/image";
import { useQuote } from "@/lib/QuoteContext";

const KEY_METRICS = [
  { label: "Thickness Range", value: "3.8 - 19 mm" },
  { label: "Max Panel Size", value: "3.3 m x 15 m" },
  { label: "Standard MOQ", value: "100 m2" },
  { label: "Production Lead Time", value: "7 - 15 Days" },
];

export default function TemperedHeroV2() {
  const { openQuote } = useQuote();

  return (
    <section className="relative bg-brand-dark text-white pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Factory Positioning + Hard Specs + Dual CTA */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-5">
              Factory Direct &middot; 20,000 m&sup2; Wuhan Facility
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Custom Architectural Tempered Glass
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Flat and bent thermally toughened safety glass fabricated in-house &mdash; cutting, CNC edging, drilling, heat-soak testing (HST), and jumbo tempering up to 3.3 m &times; 15 m. Certified to China 3C (GB 15763.2) and aligned with ASTM C1048 &amp; EN 12150.
            </p>

            {/* 4-Metric Buyer Snapshot */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KEY_METRICS.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg bg-white/5 border border-white/10 px-3.5 py-3"
                >
                  <div className="text-[11px] uppercase tracking-wider text-white/55">
                    {m.label}
                  </div>
                  <div className="mt-1 font-display text-base sm:text-lg font-bold text-brand-accent">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Dual Conversion CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <button
                type="button"
                onClick={() => openQuote("Tempered Glass")}
                className="px-7 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-semibold rounded-md transition-colors cursor-pointer text-center"
              >
                Get Factory Quote in 24h
              </button>
              <a
                href="https://wa.me/8613487671210?text=Hi%2C%20I%20need%20a%20factory%20quote%20for%20custom%20tempered%20glass.%20Can%20we%20review%20my%20specs%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 border border-white/25 hover:border-brand-accent/60 hover:text-brand-accent text-white font-medium rounded-md transition-colors text-center"
              >
                WhatsApp Your Specs
              </a>
            </div>

            <p className="mt-3 text-xs text-white/50">
              Send your glazing schedule or CAD drawings (thickness &times; dimensions &times; quantity) for an itemized EXW / FOB Wuhan quotation.
            </p>
          </div>

          {/* Right: Real Product Visual */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src="/images/products/tempered.jpg"
                alt="Custom architectural tempered safety glass fabricated at Sincere Glass Wuhan"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                <div className="text-xs font-medium text-white/90">
                  90&ndash;110 MPa Surface Compressive Stress &middot; 3C Certified
                </div>
                <div className="text-[11px] text-white/65 mt-0.5">
                  Two convection tempering furnaces &middot; Clear, Low-Iron &amp; Tinted float
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`;

// ---------------------------------------------------------------------------
// 2. Rewrite src/app/products/tempered-glass/page.tsx (7-Section B2B Flow)
// ---------------------------------------------------------------------------
const PAGE_V2 = `// ${MARKER}
import { Metadata } from "next";
import TemperedHeroV2 from "@/components/products/tempered/TemperedHeroV2";
import TemperedSpecs from "@/components/products/tempered/TemperedSpecs";
import InlineQuoteCTA from "@/components/products/InlineQuoteCTA";
import GlassComparison from "@/components/products/tempered/GlassComparison";
import TemperedApplications from "@/components/products/tempered/TemperedApplications";
import TemperedFAQ from "@/components/products/tempered/TemperedFAQ";
import TemperedCTA from "@/components/products/tempered/TemperedCTA";
import Link from "@/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import { makeAlternates } from "@/lib/i18n";
import ProductEquipmentShowcase from "@/components/ProductEquipmentShowcase";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";

export const metadata: Metadata = {
  title: "Tempered Glass Manufacturer China — Custom Sizes up to 3.3 m × 15 m",
  description:
    "Custom tempered glass from China. 3.8-19mm, panels up to 3.3 m × 15 m, 3C certified. 4-5× stronger than annealed glass. Factory-direct pricing, 7-15 day lead time.",
  openGraph: {
    title: "Tempered Glass Manufacturer — Sincere Glass",
    description:
      "Custom architectural tempered glass. Flat & bent, 3.8-19mm, max 3.3 m × 15 m. 3C certified, factory direct.",
    url: "https://sincereglass.com/products/tempered-glass",
    images: [{ url: "https://sincereglass.com/images/products/tempered.jpg" }],
  },
  alternates: makeAlternates("/products/tempered-glass"),
};

const faqItems = [
  {
    q: "What is the MOQ and lead time for custom tempered glass orders?",
    a: "Standard MOQ is 100 m2 for common architectural thicknesses (6mm, 8mm, 10mm, 12mm) and 200-500 m2 for 15mm/19mm or jumbo plates. Production lead time is 7-15 working days for standard orders, and 15-25 working days for oversized panels, heavy CNC drilling, or heat-soaked batches.",
  },
  {
    q: "What is the maximum tempered glass panel size you can manufacture?",
    a: "Our two convection tempering furnaces in Wuhan process architectural panels up to 3.3 m x 15 m (thickness 3.8mm to 19mm). Because all cutting, edge grinding, and hole drilling must happen before tempering, we verify every panel against our furnace envelope before order confirmation.",
  },
  {
    q: "Do you offer Heat-Soak Testing (HST) to prevent spontaneous breakage?",
    a: "Yes. For high-rise curtain walls, balustrades, and overhead glazing where nickel sulfide (NiS) spontaneous breakage risk must be minimized, we offer EN 14179 heat-soak testing (290 C hold) on request. Add approximately 2-3 working days to standard lead time.",
  },
  {
    q: "How is tempered glass packed for ocean freight to prevent breakage?",
    a: "Export orders are packed in fumigation-free plywood crates with interleaving paper or anti-mold powder between every lite, corner protection, and heavy-duty steel strapping. Crates are engineered for 20ft GP, 40ft HQ, or Open-Top containers (for jumbo panels).",
  },
  {
    q: "What certifications and quality test reports come with export shipments?",
    a: "All tempered glass produced at our 20,000 m2 Wuhan facility carries mandatory China 3C (CCC) certification under GB 15763.2-2005. We supply raw float mill test certificates (MTC), batch fragmentation and surface stress inspection reports, and can arrange third-party lab testing to ASTM C1048 or EN 12150 when specified.",
  },
  {
    q: "What information do you need to provide an accurate factory quote?",
    a: "Send your glass thickness, substrate type (clear, low-iron, or tinted), panel dimensions and quantities (or CAD drawings for holes/cutouts), edge finish, heat-soak requirement, and destination port. We respond within 24 hours with an itemized EXW or FOB Wuhan quotation.",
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
  name: "Tempered Glass",
  description:
    "Custom architectural tempered glass, 3.8-19mm, panels up to 3.3 m × 15 m. 3C certified.",
  image: "https://sincereglass.com/images/products/tempered.jpg",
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

const FABRICATION_CAPABILITIES = [
  {
    title: "Float Substrates",
    items: "Clear float, Ultra-clear low-iron (Fe2O3 < 0.01%), Euro grey, Ford blue, bronze, and Low-E coatable glass.",
  },
  {
    title: "Edgework & Finishing",
    items: "Arrised / seamed edge, flat polished, pencil polished, mitered, and beveled edges across 4 dedicated grinding lines.",
  },
  {
    title: "CNC Holes & Cutouts",
    items: "Precision countersunk holes, patch-fitting cutouts, hinge notches, and spider-fitting drilling prior to tempering.",
  },
  {
    title: "Value-Added Treatments",
    items: "Heat-Soak Testing (EN 14179), silk-screen ceramic frit borders, curved tempering (Rmin 500mm), and further lamination/IGU.",
  },
];

const COMMERCIAL_GUARANTEES = [
  {
    step: "01",
    title: "MOQ & Pre-Production Samples",
    desc: "100 m2 MOQ for stock thicknesses (6-12mm); 200-500 m2 for 15-19mm or jumbo plates. Sample panes available for edgework and tint approval before mass production.",
  },
  {
    step: "02",
    title: "Predictable Lead Times",
    desc: "7-15 working days for standard tempered orders; 15-25 working days for jumbo panels, complex CNC cutouts, or heat-soaked batches. EXW or FOB Wuhan terms.",
  },
  {
    step: "03",
    title: "Export-Grade Crating",
    desc: "Fumigation-free plywood crates with moisture barrier, interleaving paper, and steel-strapped A-frame blocking sized for 20ft GP, 40ft HQ, or Open-Top containers.",
  },
  {
    step: "04",
    title: "Batch QC & Compliance Docs",
    desc: "100% dimensional and visual inspection, 90-110 MPa surface stress verification, China 3C marking, float MTC, and third-party ASTM/EN test reports on request.",
  },
];

const otherProducts = products.filter((p) => p.slug !== "tempered-glass");

export default function TemperedGlassPage() {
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
      <main>
        {/* 1. B2B Factory Hero — Hard specs + Dual CTA */}
        <TemperedHeroV2 />

        {/* 2. Technical Specifications + Fabrication Capabilities (Promoted to #2) */}
        <TemperedSpecs />

        <section className="py-12 md:py-16 bg-white border-t border-black/5">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="mb-8">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                In-House Deep Processing
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
                Substrates, Edgework &amp; CNC Fabrication
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FABRICATION_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-xl border border-black/10 bg-brand-lighter/50 p-5"
                >
                  <h3 className="font-display text-base font-semibold text-brand-dark">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                    {cap.items}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <InlineQuoteCTA
                text="Have your glass schedule or CAD drawings ready? Get an EXW/FOB Wuhan quote within 24 hours."
                product="Tempered Glass"
              />
            </div>
          </div>
        </section>

        {/* 3. Commercial Terms & Export Readiness */}
        <section className="py-16 md:py-20 bg-brand-lighter border-t border-black/5">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="max-w-2xl mb-10">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Ordering &amp; Logistics
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
                Commercial Terms, Export Crating &amp; Quality Assurance
              </h2>
              <p className="mt-2 text-sm text-brand-muted">
                Direct factory supply from our 20,000 m&sup2; Wuhan &amp; Honghu facilities &mdash; transparent MOQs, export packaging, and full batch documentation.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {COMMERCIAL_GUARANTEES.map((item) => (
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
          </div>
        </section>

        {/* 4. Factory Proof — Tempering Furnace Footage & Equipment */}
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Factory Footage
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Inside Our 3.3 m &times; 15 m Tempering Furnace
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Real production footage from our Wuhan plant &mdash; heating and air-quenching architectural glass panels up to jumbo dimensions.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed
                videoId="expE_icthfo"
                title="Inside the tempering furnace"
                aspectRatio="16/9"
                autoLoad
              />
              <VideoSchema
                videoId="expE_icthfo"
                name="Tempering furnace in operation"
                description="Sincere Glass tempering furnace heating and air-quenching architectural glass panels at the Wuhan facility."
                uploadDate="2026-11-03"
                duration="PT20S"
              />
            </div>
          </div>
        </section>

        <section className="py-10 bg-brand-lighter">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase
              categoryKey="tempering"
              heading="The furnaces that temper every panel"
              tagline="Two convection tempering furnaces, up to 3.3 m × 15 m, 90-110 MPa surface compressive stress."
            />
          </div>
        </section>

        {/* 5. Selection Comparison & Architectural Applications */}
        <GlassComparison />
        <TemperedApplications />

        <div className="bg-white border-y border-black/5 py-6">
          <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-brand-muted">
            <span>
              Looking for manufacturing process details or breakage science?
            </span>
            <div className="flex flex-wrap gap-4 font-medium">
              <Link
                href="/blog/how-is-tempered-glass-made"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                How Tempered Glass Is Made &rarr;
              </Link>
              <Link
                href="/blog/tempered-glass-vs-annealed-glass"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                Tempered vs. Annealed Glass &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* 6. Buyer-Intent FAQ */}
        <TemperedFAQ faqItems={faqItems} />

        {/* 7. Final Conversion CTA */}
        <TemperedCTA />

        {/* Engineering Tools & Technical Guides (Triangle Links Preserved) */}
        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:product-hub */}
        <section className="border-t border-black/5 bg-white py-14">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight">
              Engineering Tools &amp; Technical Guides
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Validate maximum panel dimensions, plan export container loads, or review tempered glass standards.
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
                  Check 4mm to 19mm tempered span feasibility up to 3.3m x 15m.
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
                  Estimate 20ft and 40ft crate layout and glass payload weight.
                </p>
              </Link>
              <Link
                href="/blog/12mm-tempered-glass-specifications"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Spec Guide
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  12mm Tempered Glass Specifications
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Weight, wind load, deflection, and hardware tolerances.
                </p>
              </Link>
              <Link
                href="/blog/tempered-glass-vs-annealed-glass"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Comparison
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Tempered vs. Annealed Glass
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Strength, breakage patterns, and building code requirements.
                </p>
              </Link>
              <Link
                href="/blog/how-is-tempered-glass-made"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Process
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  How Is Tempered Glass Made
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Heating, quenching, roller wave control, and heat-soak testing.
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
    </>
  );
}
`;

log("=== Running " + MARKER + " ===");
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "tempered", "TemperedHeroV2.tsx"),
  HERO_V2
);
writeWithBackup(
  path.join(ROOT, "src", "app", "products", "tempered-glass", "page.tsx"),
  PAGE_V2
);
log("=== Done ===");