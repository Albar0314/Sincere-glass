// ============================================================
// Sincere Glass — About page sections (paste-ready)
// Marker: SG-ABOUT-FACTORY-TRUST-V1
//
// Two independent sections for src/app/about/page.tsx:
//   1. RawMaterialSection         — 3-col grid of 原片 photos
//   2. GlobalShippingTrustStrip   — narrow horizontal trust band with 发货 photo
//
// Both self-contained. Import Image from "next/image" if not already imported.
// Place RawMaterialSection somewhere in the mid-page (after company intro,
// before equipment); place GlobalShippingTrustStrip near the bottom
// (above footer / CTA).
//
// Styling matches existing site tokens (#1C1F26 dark, #DAA745 amber accent,
// #F2F0ED off-white, #8B95A5 muted grey) used throughout other sections
// (see FactoryBrollLoop / CompanySnapshot examples).
// ============================================================

import Image from "next/image";
import Link from "next/link";

// ---------- SECTION 1 ----------
export function RawMaterialSection() {
  const photos = [
    {
      src: "/images/about/raw-stock-1.png",
      alt: "Sincere Glass raw float glass stock inventory in Wuhan facility — vertical storage racks",
      caption: "Vertical storage racks — Qingdao-source float glass, kept dry and dust-controlled",
    },
    {
      src: "/images/about/raw-stock-2.png",
      alt: "Raw architectural glass stacked for cutting line feed at Sincere Glass factory",
      caption: "Ready-to-cut stock staged for the four cutting lines",
    },
    {
      src: "/images/about/raw-stock-3.png",
      alt: "Full-size architectural float glass panels in Sincere Glass raw material warehouse",
      caption: "Jumbo panels for 3.3 m × 15 m tempering and lamination orders",
    },
  ];

  return (
    <section className="py-20 bg-[#1C1F26]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-xs text-[#DAA745] font-semibold uppercase tracking-wider mb-3">
            Raw material inventory
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-4">
            Clear float stock, kept ready for same-week cut starts
          </h2>
          <p className="text-[#8B95A5] max-w-2xl mx-auto leading-relaxed">
            We carry continuous raw-glass inventory across common thicknesses so most orders
            enter cutting within 48 hours of confirmation — no three-week wait on mill allocation.
            Full-size jumbo stock stays on-hand for 3.3 m × 15 m tempering and lamination work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {photos.map((p) => (
            <figure key={p.src} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#0F1115]">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-3 text-sm text-[#8B95A5] leading-snug">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- SECTION 2 ----------
export function GlobalShippingTrustStrip() {
  return (
    <section className="py-16 bg-[#0F1115]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center">
          {/* Image occupies 2 columns on md+ */}
          <div className="md:col-span-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#1C1F26]">
              <Image
                src="/images/about/shipping-1.png"
                alt="Sincere Glass architectural glass crates loaded for container export from Wuhan"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Copy + stats occupy 3 columns on md+ */}
          <div className="md:col-span-3">
            <p className="text-xs text-[#DAA745] font-semibold uppercase tracking-wider mb-3">
              Global shipping
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#F2F0ED] mb-4">
              Export-grade crating, shipped from Shanghai &amp; Ningbo
            </h2>
            <p className="text-[#8B95A5] leading-relaxed mb-6">
              Every order ships in reinforced wooden crates purpose-built for architectural
              glass transit — corner protection, interleaving tissue, moisture barrier, and
              strap tension verified against CTM-2 and GB/T 17748 crating practice. We handle
              trucking to Shanghai or Ningbo, container stuffing, and CIF/FOB documentation
              per the Incoterms on your PO.
            </p>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#DAA745] mb-1">
                  2
                </div>
                <div className="text-xs text-[#8B95A5]">
                  Export ports (Shanghai + Ningbo)
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#DAA745] mb-1">
                  FOB / CIF
                </div>
                <div className="text-xs text-[#8B95A5]">
                  Incoterms supported
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#DAA745] mb-1">
                  &lt;0.3%
                </div>
                <div className="text-xs text-[#8B95A5]">
                  In-transit breakage
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- SECTION 3 (SG-EEAT-ENTITY-V1) ----------
export function FactoryEntityDossier() {
  const equipmentLedger = [
    { line: "Intelligent CNC Cutting Lines", count: "4 lines", detail: "Automated optimization for clear, Low-E, and ultra-clear low-iron float sheets" },
    { line: "Automated Edge-Grinding Lines", count: "4 lines", detail: "Flat-polished, pencil, and seamed edge profiles prior to tempering or lamination" },
    { line: "Convection Tempering Furnaces", count: "2 furnaces", detail: "Flat and curved tempering up to 3.3 m x 15 m jumbo panels (min radius R500 mm)" },
    { line: "High-Pressure Laminating Autoclaves", count: "2 autoclaves", detail: "PVB and SGP dry-lamination including one 3.3 m x 15 m jumbo autoclave" },
    { line: "Insulated Glass (IGU) Assembly Lines", count: "2 lines", detail: "Dual-seal (PIB + structural silicone) including ultra-large automated online argon fill" },
    { line: "Ceramic Frit / Enameled Glass Line", count: "In-house", detail: "Silk-screen and roller-coat ceramic frit vitrified permanently at 650-680 deg C" },
    { line: "Centralized Warehousing System", count: "1 system", detail: "Dry raw-float racking plus heavy-duty steel A-frame finished-goods staging" },
  ];

  const complianceItems = [
    {
      title: "China 3C (CCC) Mandatory Certification",
      detail: "Tempered and laminated safety glass produced under GB 15763.2 and GB 15763.3 factory quality systems.",
    },
    {
      title: "Float Mill MTC & Batch Traceability",
      detail: "Original raw float Material Test Certificates (MTC) plus batch stress, fragmentation, and dimensional QC logs.",
    },
    {
      title: "Third-Party Witness Testing & Inspection",
      detail: "We support buyer-appointed pre-shipment audits and accredited lab testing via CNAS, SGS, Intertek, and TUV.",
    },
    {
      title: "Export & Regional Clearance Docs",
      detail: "Full commercial invoice, packing list, FOB / CIF Shanghai & Ningbo booking, ASEAN FORM E, and Middle East SABER / SASO coordination.",
    },
  ];

  return (
    <section id="entity-dossier" className="py-20 bg-[#1C1F26] border-t border-[#3A4250]/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <p className="text-xs text-[#DAA745] font-semibold uppercase tracking-wider mb-3">
            Verified Factory Entity &amp; Audit Dossier
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-4">
            Real Chinese Manufacturing Entity, Auditable Before Your First PO
          </h2>
          <p className="text-[#8B95A5] leading-relaxed">
            Sincere Glass is the international brand of <strong className="text-[#F2F0ED]">Wuhan Xincheng Glass Co., Ltd.</strong> and{" "}
            <strong className="text-[#F2F0ED]">Hubei Xinzhicheng Glass Co., Ltd.</strong>, headquartered in Wuhan, Hubei Province, China
            (distinct from unrelated namesake glass businesses in Southeast Asia). Buyers can audit our legal registration,
            production lines, and batch QC records directly or via live factory video walk-through.
          </p>
        </div>

        {/* Corporate Identity Strip */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <div className="rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-5">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold">Primary Legal Entity</div>
            <div className="mt-2 text-sm font-bold text-[#F2F0ED]">Wuhan Xincheng Glass Co., Ltd.</div>
            <div className="mt-1 text-xs text-[#8B95A5]">Hannan District, Wuhan, Hubei, China</div>
          </div>
          <div className="rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-5">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold">Jumbo Processing Entity</div>
            <div className="mt-2 text-sm font-bold text-[#F2F0ED]">Hubei Xinzhicheng Glass Co., Ltd.</div>
            <div className="mt-1 text-xs text-[#8B95A5]">Xintan Town Industrial Park, Honghu, Hubei</div>
          </div>
          <div className="rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-5">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold">Operating History &amp; Scale</div>
            <div className="mt-2 text-sm font-bold text-[#F2F0ED]">Est. 2005 &middot; 20,000 m&sup2;</div>
            <div className="mt-1 text-xs text-[#8B95A5]">120+ staff, 10 technical engineers, 3.3 m &times; 15 m max</div>
          </div>
          <div className="rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-5">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold">Direct Factory Verification</div>
            <div className="mt-2 text-sm font-bold text-[#F2F0ED]">inquiry@sincereglass.com</div>
            <div className="mt-1 text-xs text-[#8B95A5]">On-site audit, live floor video &amp; sample dispatch</div>
          </div>
        </div>

        {/* Two-column Equipment Audit Ledger + Compliance Wall */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-lg font-bold text-[#F2F0ED]">In-House Production Line Ledger</h3>
              <Link href="/equipment" className="text-xs font-semibold text-[#DAA745] hover:underline">
                Full Equipment Tour &rarr;
              </Link>
            </div>
            <div className="divide-y divide-[#3A4250]/40">
              {equipmentLedger.map((item) => (
                <div key={item.line} className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <div>
                    <div className="text-sm font-semibold text-[#F2F0ED]">{item.line}</div>
                    <div className="text-xs text-[#8B95A5] mt-0.5">{item.detail}</div>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-[#DAA745] bg-[#DAA745]/10 px-2.5 py-1 rounded-md self-start">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#3A4250]/50 bg-[#0F1115] p-6">
            <div>
              <h3 className="text-lg font-bold text-[#F2F0ED] mb-4">
                Quality Control, Certifications &amp; Export Docs
              </h3>
              <div className="space-y-4">
                {complianceItems.map((c) => (
                  <div key={c.title} className="rounded-lg border border-[#3A4250]/40 bg-[#1C1F26]/70 p-4">
                    <div className="text-sm font-semibold text-[#F2F0ED]">{c.title}</div>
                    <p className="mt-1 text-xs text-[#8B95A5] leading-relaxed">{c.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#3A4250]/40 flex flex-wrap gap-3">
              <Link
                href="/tools"
                className="inline-flex items-center rounded-lg bg-[#DAA745] px-4 py-2 text-xs font-semibold text-[#1C1F26] hover:bg-[#e5b85c] transition-colors"
              >
                Test Specs in Free Calculators &rarr;
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-lg border border-[#3A4250] px-4 py-2 text-xs font-semibold text-[#F2F0ED] hover:border-[#DAA745] transition-colors"
              >
                Schedule Factory Audit / Samples
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
