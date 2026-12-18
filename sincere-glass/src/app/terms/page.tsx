// SG-TERMS-PAGE-V1
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Sale & Warranty Policy | Sincere Glass",
  description:
    "B2B export terms of sale, Incoterms 2020, payment verification, quality inspection, transit damage claims, and limited product warranty for Sincere Glass (Wuhan, China).",
  alternates: {
    canonical: "https://sincereglass.com/terms",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsOfSalePage() {
  return (
    <main className="bg-white text-brand-dark">
      {/* Header Banner */}
      <section className="bg-brand-dark text-white pt-28 pb-14 md:pt-32 md:pb-16">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">
            Commercial Terms &amp; Warranty
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Terms of Sale &amp; Export Conditions
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed">
            Standard B2B commercial terms, quality inspection procedures, transit claim rules, and
            limited warranty coverage for architectural glass supplied by Sincere Glass (Wuhan
            Xincheng Glass Co., Ltd. / Hubei Xinzhicheng Glass Co., Ltd.).
          </p>
          <p className="mt-4 text-xs text-white/50">
            Effective Date: December 17, 2026 &middot; Last Updated: December 17, 2026
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-10 text-sm sm:text-base leading-relaxed text-brand-muted">
          {/* Quick Commercial Summary Box */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-black/10 bg-brand-lighter p-4">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold">
                Trade Scope
              </p>
              <p className="mt-1 font-display text-base font-bold text-brand-dark">
                B2B Factory Direct
              </p>
              <p className="mt-1 text-xs text-brand-muted">
                Standard MOQ 100 m&sup2; (project-based for custom curved lots)
              </p>
            </div>
            <div className="rounded-xl border border-black/10 bg-brand-lighter p-4">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold">
                Delivery Terms
              </p>
              <p className="mt-1 font-display text-base font-bold text-brand-dark">
                EXW / FOB / CIF
              </p>
              <p className="mt-1 text-xs text-brand-muted">
                Incoterms 2020 via Wuhan, Shanghai, or Ningbo ports
              </p>
            </div>
            <div className="rounded-xl border border-black/10 bg-brand-lighter p-4">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold">
                Claims Window
              </p>
              <p className="mt-1 font-display text-base font-bold text-brand-dark">
                72-Hour Arrival Notice
              </p>
              <p className="mt-1 text-xs text-brand-muted">
                Photo &amp; video evidence upon container unsealing
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              1. Scope &amp; Contracting Entities
            </h2>
            <p>
              These Terms of Sale govern commercial quotations, purchase orders, and export supply
              agreements between business buyers (contractors, facade engineers, developers, and
              wholesale distributors) and{" "}
              <strong className="text-brand-dark">Wuhan Xincheng Glass Co., Ltd.</strong> or its
              affiliated manufacturing entity{" "}
              <strong className="text-brand-dark">Hubei Xinzhicheng Glass Co., Ltd.</strong>{" "}
              (collectively <strong className="text-brand-dark">&quot;Sincere Glass&quot;</strong>
              ), operating in Wuhan and Honghu, Hubei, China. Where a signed Proforma Invoice (PI)
              or formal Sales Contract specifies project-specific terms, the signed document takes
              precedence over this general summary.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              2. Quotations, MOQ &amp; Drawing Approval
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Quote Validity:</strong> Unless otherwise stated
                on the Proforma Invoice, FOB and CIF quotations remain valid for 15 calendar days
                due to raw float glass and ocean freight rate fluctuations.
              </li>
              <li>
                <strong className="text-brand-dark">Minimum Order Quantity (MOQ):</strong> Standard
                commercial MOQ is 100 m&sup2; per specification for flat tempered, laminated, IGU,
                Low-E, low-iron, and ceramic-frit glass. Custom curved glass or trial lots under
                100 m&sup2; are evaluated per project based on tooling and crate utilization.
              </li>
              <li>
                <strong className="text-brand-dark">Production Sign-Off:</strong> Because tempered
                and laminated glass cannot be re-cut or drilled after processing, production starts
                only after buyer confirmation of the final glazing schedule, CAD shop drawings
                (hole diameters, notches, bend radii, and coating surface), and deposit receipt.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              3. Payment Terms &amp; Anti-Fraud Verification
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Standard T/T:</strong> 30% deposit upon order
                confirmation to lock raw float glass allocation and production scheduling; 70%
                balance prior to shipment (or against copy of Bill of Lading where agreed in the
                Sales Contract).
              </li>
              <li>
                <strong className="text-brand-dark">Letter of Credit (L/C):</strong> Irrevocable
                L/C at sight issued by a first-class international bank may be accepted for
                qualified multi-container contracts.
              </li>
              <li>
                <strong className="text-brand-dark">Wire Security Notice:</strong> Sincere Glass
                never changes beneficiary bank details via unverified third-party email addresses.
                Always confirm remittance instructions directly via{" "}
                <strong className="text-brand-dark">inquiry@sincereglass.com</strong> and voice or
                video verification on our official WhatsApp line before wiring funds.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              4. Lead Times &amp; Manufacturing Tolerances
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Typical Lead Times:</strong> 7&ndash;15 working
                days for standard flat tempered or laminated glass; 15&ndash;25 working days for
                insulated glass units (IGU), jumbo panels (up to 3.3 m &times; 15 m), curved
                tempered/laminated glass, or custom ceramic-frit orders, measured from deposit
                receipt and final CAD sign-off.
              </li>
              <li>
                <strong className="text-brand-dark">Dimensional &amp; Visual Standards:</strong>{" "}
                Unless a stricter project tolerance is specified in the Sales Contract, fabrication
                tolerances (dimensions, thickness, edge work, overall bow, and roller-wave
                distortion) follow China GB 15763 / GB 11614 and aligned ASTM C1048 / C1172 or EN
                12150 / EN 14449 reference thresholds.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              5. Quality Inspection, Compliance &amp; Export Documentation
            </h2>
            <p className="mb-3">
              Every export batch undergoes in-house factory screening (high-intensity edge and
              surface inspection, vernier caliper thickness verification, and furnace fragmentation
              sampling) prior to crating.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Standard Documentation:</strong> China 3C (CCC)
                safety glass certification, Tier-1 raw float mill test certificates (MTC), in-house
                batch QC report, Commercial Invoice, Packing List, and Bill of Lading.
              </li>
              <li>
                <strong className="text-brand-dark">Third-Party &amp; Regional Clearance:</strong>{" "}
                Pre-shipment inspection or project-specific batch testing via CNAS, SGS, Intertek,
                or TUV, as well as ASEAN FORM E certificates of origin and SABER / SASO compliance
                support, can be arranged upon buyer request at order confirmation.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              6. Export Packaging, Delivery &amp; Transit Damage Claims
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Export Crating:</strong> Glass is packed in
                fumigation-free export plywood crates or steel A-frames with anti-mildew interleaving
                paper or cork pads, waterproof wrapping, and container-bracing timber suited for
                high-humidity ocean routes.
              </li>
              <li>
                <strong className="text-brand-dark">Risk Transfer:</strong> Delivery and risk
                transfer follow the Incoterms 2020 rule stated on the Proforma Invoice (EXW Wuhan,
                FOB Wuhan/Shanghai/Ningbo, or CIF destination port).
              </li>
              <li>
                <strong className="text-brand-dark">72-Hour Arrival Claim Procedure:</strong> Buyers
                must inspect crate condition upon container unsealing and notify Sincere Glass in
                writing within 72 hours of delivery with crate serial labels, container seal photos,
                and clear video/photo evidence of any shortage, breakage, or manufacturing defect.
                Verified factory-fault units are replaced at our cost or credited against the order;
                under CIF shipments, we provide full documentation support for marine cargo
                insurance claims.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              7. Limited Product Warranty
            </h2>
            <p className="mb-3">
              Subject to proper storage, handling, framing drainage, and glazing installation in
              accordance with recognized architectural glazing guidelines, Sincere Glass warrants
              that products conform to the agreed Proforma Invoice specifications at delivery and
              provides:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Insulated Glass Units (IGU):</strong> 5-year
                limited warranty from shipment date against material obstruction of vision caused by
                internal dust or moisture condensation resulting from primary/secondary edge-seal
                failure.
              </li>
              <li>
                <strong className="text-brand-dark">Laminated Safety Glass:</strong> 5-year limited
                warranty from shipment date against visible interlayer delamination or edge bubbling
                exceeding applicable architectural glazing allowances (PVB/SGP).
              </li>
              <li>
                <strong className="text-brand-dark">Exclusions:</strong> This warranty does not
                cover breakage after delivery, spontaneous breakage of non-Heat-Soak-Tested (non-HST)
                tempered glass due to nickel sulfide inclusions, glass exposed to standing water or
                incompatible acidic/solvent sealants, post-delivery surface scratches, or damage
                from structural movement or improper installation. Liability is strictly limited to
                replacement glass supply (FOB Wuhan) or pro-rata invoice credit for defective units
                and excludes site labor, craneage, or consequential project damages.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              8. Custom Order Changes, Cancellation &amp; Force Majeure
            </h2>
            <p>
              Because architectural glass is fabricated to project-specific dimensions, hole
              patterns, and coating specs, confirmed orders cannot be cancelled or altered free of
              charge once raw float glass cutting has commenced. Any approved revision after cutting
              is billed for completed material and processing costs. Neither party is liable for
              delays caused by force majeure events (including severe weather, port congestion,
              customs holds, or regulatory disruptions beyond reasonable control).
            </p>
          </div>

          {/* Contact & Legal Cross-Links */}
          <div className="rounded-xl border border-black/10 bg-brand-lighter p-6">
            <h2 className="font-display text-lg font-bold text-brand-dark mb-3">
              9. Contract &amp; Quality Inquiries
            </h2>
            <p className="mb-3">
              Need a customized Sales Contract, sample Proforma Invoice, or pre-shipment inspection
              schedule for your project? Contact our Wuhan export team directly:
            </p>
            <ul className="space-y-1.5 text-sm text-brand-dark">
              <li>
                <strong>Company:</strong> Sincere Glass (Wuhan Xincheng Glass Co., Ltd. / Hubei
                Xinzhicheng Glass Co., Ltd.)
              </li>
              <li>
                <strong>Address:</strong> Wujin Industrial Park, Hannan District, Wuhan, Hubei, China
              </li>
              <li>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:inquiry@sincereglass.com"
                  className="underline decoration-brand-accent underline-offset-2 hover:text-brand-accent"
                >
                  inquiry@sincereglass.com
                </a>
              </li>
              <li>
                <strong>WhatsApp:</strong>{" "}
                <a
                  href="https://wa.me/8615927343932"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-brand-accent underline-offset-2 hover:text-brand-accent"
                >
                  +86 159 2734 3932
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/certifications"
                className="px-4 py-2 rounded-md bg-brand-dark text-white text-xs font-semibold hover:bg-brand-dark/90 transition-colors"
              >
                View Certifications &amp; QC
              </Link>
              <Link
                href="/privacy"
                className="px-4 py-2 rounded-md border border-black/15 text-brand-dark text-xs font-semibold hover:border-brand-dark transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 rounded-md border border-black/15 text-brand-dark text-xs font-semibold hover:border-brand-dark transition-colors"
              >
                Contact Export Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
