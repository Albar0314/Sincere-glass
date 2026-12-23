// src/app/tools/glass-weight-calculator/page.tsx
// SG-TOOL-GLASS-WEIGHT-V1

import type { Metadata } from "next";
import Link from "next/link";
import GlassWeightTool from "@/components/tools/GlassWeightTool";
import { getToolBySlug } from "@/lib/tools-registry";
import { makeAlternates } from "@/lib/i18n";
import {
  getSoftwareApplicationSchema,
  getFaqSchema,
  getBreadcrumbSchema,
} from "@/lib/schema";

const SLUG = "glass-weight-calculator";
const tool = getToolBySlug(SLUG)!;

export const metadata: Metadata = {
  title: tool.title,
  description: tool.metaDescription,
  alternates: makeAlternates("/tools/" + SLUG),
  openGraph: {
    title: tool.title,
    description: tool.metaDescription,
    type: "website",
  },
};

const SSR_WEIGHT_ROWS = [
  { spec: "6 mm Monolithic Tempered / Float", glassMm: "6 mm", kgM2: "15.00", lbFt2: "3.07", typicalUse: "Standard commercial windows, white back-painted spandrels" },
  { spec: "10 mm Monolithic Tempered", glassMm: "10 mm", kgM2: "25.00", lbFt2: "5.12", typicalUse: "Frameless shower doors, interior office partitions" },
  { spec: "12 mm Monolithic Tempered", glassMm: "12 mm", kgM2: "30.00", lbFt2: "6.14", typicalUse: "Retail storefronts, tall frameless partitions, heavy doors" },
  { spec: "19 mm Jumbo Monolithic Tempered", glassMm: "19 mm", kgM2: "47.50", lbFt2: "9.73", typicalUse: "Oversized lobby walls, structural glass fins (3.3 m x 15 m)" },
  { spec: "4T + 1.52 PVB + 4T (9.52 mm Laminated)", glassMm: "8 mm + PVB", kgM2: "21.63", lbFt2: "4.43", typicalUse: "Commercial safety glazing, acoustic partitions" },
  { spec: "6T + 1.52 PVB + 6T (13.52 mm Laminated)", glassMm: "12 mm + PVB", kgM2: "31.63", lbFt2: "6.48", typicalUse: "Skylights, retail security facades, acoustic windows" },
  { spec: "10T + 1.52 SGP + 10T (21.52 mm Structural)", glassMm: "20 mm + SGP", kgM2: "51.44", lbFt2: "10.54", typicalUse: "Frameless balustrades, canopies, jumbo spider walls" },
  { spec: "6T + 12Ar + 6T Double Low-E IGU", glassMm: "12 mm + seal", kgM2: "30.90", lbFt2: "6.33", typicalUse: "Standard commercial curtain walls (Middle East / SEA)" },
  { spec: "6T + 12Ar + 6T + 12Ar + 6T Triple IGU", glassMm: "18 mm + seal", kgM2: "46.60", lbFt2: "9.54", typicalUse: "Cold-climate or high-acoustic triple-glazed facades" },
  { spec: "6T Low-E + 12Ar + (6T+1.52PVB+6T) Lami IGU", glassMm: "18 mm + PVB + seal", kgM2: "47.63", lbFt2: "9.76", typicalUse: "High-rise safety & solar-control tower facades" },
];

export default function Page() {
  const softwareSchema = getSoftwareApplicationSchema({
    name: tool.shortTitle,
    description: tool.metaDescription,
    url: "https://sincereglass.com/tools/" + SLUG,
    category: "BusinessApplication",
  });
  const faqSchema = getFaqSchema(tool.faq);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "https://sincereglass.com/" },
    { name: "Tools", url: "https://sincereglass.com/tools" },
    { name: tool.shortTitle, url: "https://sincereglass.com/tools/" + SLUG },
  ]);

  return (
    <main className="bg-[#1C1F26] text-[#F2F0ED] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Header */}
      <section className="border-b border-[#3A4250]/40 py-10 md:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <nav className="text-xs text-[#8B95A5] mb-4">
            <Link href="/" className="hover:text-[#DAA745]">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/tools" className="hover:text-[#DAA745]">Tools</Link>
            <span className="mx-2">/</span>
            <span className="text-[#F2F0ED]">{tool.shortTitle}</span>
          </nav>
          <h1 className="text-2xl md:text-4xl font-bold text-[#F2F0ED] mb-3 leading-tight">
            Architectural Glass Weight &amp; Load Calculator
          </h1>
          <p className="text-sm md:text-base text-[#8B95A5] max-w-3xl leading-relaxed">
            <strong>Architectural glass weight</strong> is defined by the nominal density of soda-lime silicate
            float glass&mdash;<strong>2,500 kg/m&sup3;</strong> (<strong>2.50 kg/m&sup2; per mm</strong> of thickness,
            or ~0.512 lb/ft&sup2; per mm) per{" "}
            <a
              href="https://www.astm.org/c1036-21.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DAA745] underline hover:opacity-80"
            >
              ASTM C1036-21
            </a>{" "}
            and{" "}
            <a
              href="https://www.astm.org/e1300-16.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DAA745] underline hover:opacity-80"
            >
              ASTM E1300-16
            </a>
            . Calculate exact single-panel weight, PVB/SGP interlayer mass, crane rigging tier, and export container
            tonnage below.
          </p>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <GlassWeightTool />
        </div>
      </section>

      {/* Static SSR Weight Reference Chart (SOP v3.0.2 GEO 2.1 full-scenario SSR fallback) */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-3">
            Standard Architectural Glass Weight Chart (kg/m&sup2; &amp; lb/ft&sup2;)
          </h2>
          <p className="text-sm text-[#8B95A5] mb-5 leading-relaxed">
            <strong>Formula &amp; interlayer mass breakdown:</strong> Monolithic glass weighs{" "}
            <code>Thickness (mm) &times; 2.50 kg/m&sup2;</code>. For laminated units, add{" "}
            <strong>1.07 kg/m&sup2;/mm</strong> for PVB (e.g., 1.52 mm PVB adds 1.63 kg/m&sup2;) or{" "}
            <strong>0.95 kg/m&sup2;/mm</strong> for SGP structural ionoplast (1.52 mm SGP adds 1.44 kg/m&sup2;).
            For insulated glass units (IGUs), add ~0.90 kg/m&sup2; (double) to ~1.60 kg/m&sup2; (triple) for
            aluminum/warm-edge spacers, desiccant, and dual-seal silicone.
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#3A4250]/50 bg-[#151921]">
            <table
              className="w-full min-w-[640px] text-left text-xs sm:text-sm border-collapse"
              aria-label="Architectural glass weight per square meter and square foot across monolithic, laminated, and IGU configurations"
            >
              <caption className="caption-bottom text-left text-[11px] text-[#8B95A5] px-4 py-3 border-t border-[#3A4250]/40">
                Architectural glass unit weight reference across monolithic, PVB/SGP laminated, and double/triple IGU
                configurations (2,500 kg/m3 float density). Source: Sincere Glass Wuhan factory data (2026). Data verified: 2026-12-22.
              </caption>
              <thead>
                <tr className="border-b border-[#3A4250]/60 text-[11px] uppercase tracking-wider text-[#DAA745]">
                  <th scope="col" className="py-3 px-4">Glass Build-Up</th>
                  <th scope="col" className="py-3 px-3">Nominal Stack</th>
                  <th scope="col" className="py-3 px-3">Weight (kg/m&sup2;)</th>
                  <th scope="col" className="py-3 px-3">Weight (lb/ft&sup2;)</th>
                  <th scope="col" className="py-3 px-4">Common Commercial Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3A4250]/30 text-[#CBD5E1]">
                {SSR_WEIGHT_ROWS.map((r) => (
                  <tr key={r.spec} className="hover:bg-white/5">
                    <th scope="row" className="py-3 px-4 font-semibold text-white">{r.spec}</th>
                    <td className="py-3 px-3 font-mono text-xs whitespace-nowrap">{r.glassMm}</td>
                    <td className="py-3 px-3 font-mono font-bold text-[#DAA745] whitespace-nowrap">{r.kgM2}</td>
                    <td className="py-3 px-3 font-mono whitespace-nowrap">{r.lbFt2}</td>
                    <td className="py-3 px-4 text-xs text-[#8B95A5]">{r.typicalUse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Export Packing & Road Limit Pitfalls */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-3xl mx-auto space-y-4 text-sm md:text-base text-[#8B95A5] leading-relaxed">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED]">
            Why Export Gross Weight Often Triggers Extra Containers
          </h2>
          <p>
            A common procurement error is sizing sea containers using glass-only net weight (e.g., 8 mm glass = 20.0
            kg/m&sup2;) while forgetting three real-world additions: <strong>PVB/SGP interlayer mass</strong> (+1.4 to
            +3.2 kg/m&sup2;), <strong>export fumigated plywood crates</strong> (+8% to +10% tare), and{" "}
            <strong>destination road-haulage payload caps</strong> (typically ~21 metric tons gross per container in
            the UK and parts of Europe/North America, vs. 24-26 tons at major Middle East and Southeast Asia ports).
          </p>
          <p>
            When individual panels exceed <strong>2,400 mm width or 3,660 mm height</strong>, they cannot pass through
            a standard 40&apos;HQ container door and must ship in welded steel A-frames (+14% tare) inside a 40&apos;
            Open-Top or Flat-Rack container. Review our dedicated{" "}
            <Link href="/products/jumbo-glass" className="text-[#DAA745] underline hover:opacity-80">
              Jumbo Architectural Glass (up to 3.3 m x 15 m)
            </Link>{" "}
            page for exact Open-Top crating rules and 2026 FOB Wuhan reference pricing.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {tool.faq.map((item, i) => (
              <div key={i} className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-5">
                <h3 className="text-base font-semibold text-[#F2F0ED] mb-2">{item.q}</h3>
                <p className="text-sm text-[#8B95A5] m-0 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Internal Links */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-6">Related Engineering Tools &amp; Products</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link href="/products/jumbo-glass" className="rounded-lg border border-[#DAA745]/40 bg-[#DAA745]/10 p-4 hover:border-[#DAA745] transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Product (Up to 3.3m x 15m)</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Jumbo Oversized Architectural Glass</div>
            </Link>
            <Link href="/tools/glass-container-load-calculator" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Calculator</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Glass Container Load Calculator</div>
            </Link>
            <Link href="/tools/glass-max-panel-size-calculator" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Calculator</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Max Panel Size Calculator</div>
            </Link>
            <Link href="/blog/laminated-glass-complete-guide" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Pillar Guide</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Laminated Glass Complete Guide</div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
