"use client";
// SG-EEAT-ENTITY-V1: Real leadership & technical governance profiles linked to /about#person JSON-LD nodes

import Link from "next/link";
import { useInView } from "@/lib/useInView";

const teamMembers = [
  {
    id: "lichuanren",
    initials: "\u674e",
    name: "Li Chuanren \u00b7 \u674e\u4f20\u4ec1",
    role: "Chairman & Founder (Est. 2005)",
    location: "Wuhan & Honghu, Hubei, China",
    credentials: [
      "Founded Sincere Glass in 2005; 15+ years building architectural glass deep-processing operations",
      "Honored as one of Wuhan's Top 10 Outstanding Entrepreneurs (2010)",
      "Oversees dual-factory capital investment, 3.3m x 15m jumbo line expansion, and China 3C quality governance",
    ],
    bio: "Under Chairman Li's leadership, Sincere Glass grew from a single tempered-glass workshop in Wuhan into two coordinated manufacturing bases spanning 20,000 m\u00b2 across Wuhan and Honghu, partnering directly with leading Chinese float mills to supply flat, curved, laminated, insulated, Low-E, and ceramic-frit architectural glass.",
    profileUrl: null as string | null,
    profileLabel: null as string | null,
  },
  {
    id: "licheng",
    initials: "LC",
    name: "Li Cheng",
    role: "Chief Executive Officer & Lead Technical Author",
    location: "Wuhan, Hubei, China",
    credentials: [
      "Directs factory operations, raw float procurement, and international B2B export logistics (FOB / CIF Shanghai & Ningbo)",
      "Lead author of Sincere Glass's 40+ architectural glass specification, costing, and sourcing guides",
      "Direct point of contact for facade contractors, fabricators, and project buyers across the Middle East, Southeast Asia, South Asia, and Latin America",
    ],
    bio: "Li Cheng bridges shop-floor production reality in Wuhan with international project procurement. Every buyer guide and cost breakdown published under his name reflects actual furnace cycles, crating weights, and raw-glass tolerances tracked on our own production lines.",
    profileUrl: "https://www.linkedin.com/in/%E5%9F%8E-%E6%9D%8E-3136a7441/",
    profileLabel: "Verify on LinkedIn",
  },
  {
    id: "albar",
    initials: "AL",
    name: "Albar",
    role: "Technical Lead & Specification Reviewer",
    location: "Engineering & Quality Documentation",
    credentials: [
      "Technical reviewer for all specification guides, building-code tables, and interactive glazing calculators on sincereglass.com",
      "Audits ASTM C1048 / C1036 / E1300 / E2190, EN 12150 / 1279 / 14449 / 14179, and GB 15763 compliance citations",
      "Validates max-panel-size, bend-radius, thermal-ROI, and container-load calculator models against factory equipment envelopes",
    ],
    bio: "Albar leads technical verification across our engineering documentation and interactive specification tools, ensuring published deflection limits, spacer/gas-fill assumptions, and surface-position rules align strictly with executable factory standards.",
    profileUrl: "/tools",
    profileLabel: "Inspect Engineering Calculators",
  },
];

export default function Leadership() {
  const { ref, isInView } = useInView();

  return (
    <section id="leadership" className="py-20 md:py-28 bg-white" ref={ref}>
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div
          className="transition-all duration-700"
          style={{ opacity: isInView ? 1 : 0, transform: isInView ? "translateY(0)" : "translateY(24px)" }}
        >
          <p className="text-xs text-brand-accent font-semibold uppercase tracking-wider mb-2">
            People Behind the Production Floor
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark tracking-tight">
            Leadership &amp; Technical Governance
          </h2>
          <p className="mt-3 text-brand-muted max-w-3xl leading-relaxed">
            Every technical specification, calculator, and factory quote on sincereglass.com is backed by real
            management and engineering personnel operating out of our Wuhan and Honghu plants in Hubei, China.
          </p>

          <div className="mt-10 space-y-6">
            {teamMembers.map((person) => (
              <article
                key={person.id}
                id={person.id}
                className="scroll-mt-24 p-7 md:p-8 bg-brand-lighter rounded-xl border border-brand-light"
              >
                <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-dark text-[#DAA745] border-2 border-[#DAA745]/50 flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-xl md:text-2xl font-bold">{person.initials}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display text-xl font-bold text-brand-dark">{person.name}</h3>
                        <p className="text-brand-accent text-sm font-semibold mt-0.5">{person.role}</p>
                      </div>
                      <span className="text-xs font-medium text-brand-muted bg-white px-3 py-1 rounded-full border border-brand-light">
                        {person.location}
                      </span>
                    </div>

                    <p className="mt-4 text-sm md:text-base text-brand-muted leading-relaxed">
                      {person.bio}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {person.credentials.map((cred) => (
                        <li key={cred} className="flex items-start gap-2 text-xs md:text-sm text-brand-dark/80">
                          <span className="text-brand-accent font-bold mt-0.5" aria-hidden="true">&bull;</span>
                          <span>{cred}</span>
                        </li>
                      ))}
                    </ul>

                    {person.profileUrl && person.profileLabel && (
                      <div className="mt-4">
                        {person.profileUrl.startsWith("http") ? (
                          <a
                            href={person.profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark hover:text-brand-accent underline underline-offset-4 transition-colors"
                          >
                            {person.profileLabel} &rarr;
                          </a>
                        ) : (
                          <Link
                            href={person.profileUrl}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark hover:text-brand-accent underline underline-offset-4 transition-colors"
                          >
                            {person.profileLabel} &rarr;
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Editorial & Technical Verification Policy Strip */}
          <div className="mt-8 rounded-xl border border-[#DAA745]/40 bg-[#1C1F26] p-6 md:p-7 text-[#F2F0ED]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-2">
              Editorial &amp; Engineering Verification Policy
            </p>
            <h3 className="font-display text-lg font-bold text-[#F2F0ED]">
              How We Verify Specifications, Building Codes &amp; Factory Pricing
            </h3>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-[#C5CCD6] leading-relaxed">
              <div>
                <p className="font-semibold text-[#F2F0ED] mb-1">1. Direct Shop-Floor Grounding</p>
                <p>
                  Dimension envelopes (up to 3.3 m &times; 15 m), bend radii (R500 mm min), and processing tolerances are
                  sourced directly from our Wuhan and Honghu furnace, autoclave, and IGU line logs.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#F2F0ED] mb-1">2. Primary Standards Audit</p>
                <p>
                  Safety glass classifications and thermal values are cross-checked against ASTM (C1036, C1048, E1300,
                  E2190), EN (12150, 1279, 14449, 14179), and China GB 15763 standards before publication.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#F2F0ED] mb-1">3. Transparent Export Positioning</p>
                <p>
                  We do not fabricate overseas project resumes. We publish verifiable factory capabilities, 3C / MTC
                  traceability, and third-party inspection workflows (CNAS, SGS, Intertek, TUV) so buyers can audit us
                  before placing a PO.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
