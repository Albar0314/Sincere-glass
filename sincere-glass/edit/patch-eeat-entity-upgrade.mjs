// edit/patch-eeat-entity-upgrade.mjs
// Site-wide E-E-A-T & Entity Enrichment Upgrade for sincereglass.com
// Marker: SG-EEAT-ENTITY-V1
// Idempotent, CRLF-tolerant, auto .bak backups, supports --dry-run.
//
// Scope (7 verified files):
//   1. src/lib/schema.ts                         - Rich Organization entity graph, legalName, disambiguation, Wikidata knowsAbout, 3C/MTC credentials, Person @id links
//   2. src/components/about/Leadership.tsx       - 3 real leadership/governance profiles (#lichuanren, #licheng, #albar) + Editorial & Technical Verification Policy
//   3. src/components/about/DualFactories.tsx    - Align 20,000 m2 combined footprint, legal entity names, Wuhan HQ + Honghu Jumbo Base, global export readiness
//   4. src/components/about/FactoryTrustSections.tsx - Fix 3m -> 3.3m jumbo consistency + add FactoryEntityDossier (legal entities, equipment audit ledger, 3C/MTC/SGS QC & export docs)
//   5. src/app/about/page.tsx                    - Connected @graph (AboutPage + 3 Person @id nodes), mount FactoryEntityDossier, refine Wuhan meta description
//   6. src/components/home/CompanySnapshot.tsx   - Fix 3x15 -> 3.3x15 stat + add verified Wuhan legal-entity trust strip
//   7. src/components/blog/BlogArticleLayout.tsx - Connect Article JSON-LD author & technical reviewer (editor) to /about#licheng & /about#albar @id nodes
//
// Usage:
//   node edit\patch-eeat-entity-upgrade.mjs --dry-run
//   node edit\patch-eeat-entity-upgrade.mjs

import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-EEAT-ENTITY-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function detectEol(text) {
  return text.includes("\r\n") ? "\r\n" : "\n";
}

function writeSafe(relPath, original, next) {
  if (DRY_RUN) {
    log("[WOULD UPDATE] " + relPath);
    return;
  }
  const full = path.join(ROOT, relPath);
  const bak = full + ".bak";
  if (!fs.existsSync(bak)) {
    fs.writeFileSync(bak, original, "utf8");
  }
  fs.writeFileSync(full, next, "utf8");
  log("[UPDATED] " + relPath);
}

function normalizeEol(str, eol) {
  return str.replace(/\r?\n/g, eol);
}

let updated = 0;
let skipped = 0;
let errors = 0;

// ---------------------------------------------------------------------------
// 1. src/lib/schema.ts - Upgrade getOrganizationSchema()
// ---------------------------------------------------------------------------
function patchSchema() {
  const rel = "src/lib/schema.ts";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    console.error("[ERROR] Missing file: " + rel);
    errors++;
    return;
  }
  const original = fs.readFileSync(full, "utf8");
  if (original.includes(MARKER)) {
    log("[SKIP] Already patched: " + rel);
    skipped++;
    return;
  }
  const eol = detectEol(original);
  const fnRe = /export function getOrganizationSchema\(\)\s*\{[\s\S]*?\r?\n\}\r?\n(?=\r?\n\/\*\*[\s\S]*?WebSite schema|[\s\S]*?export function getWebsiteSchema)/;
  if (!fnRe.test(original)) {
    console.error("[ERROR] Could not locate getOrganizationSchema() block in " + rel);
    errors++;
    return;
  }

  const newOrgFn = `// ${MARKER}: Organization entity graph with legal-entity disambiguation & Wikidata grounding
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "Corporation"],
    "@id": \`\${SITE}/#organization\`,
    name: "Sincere Glass",
    legalName: "Wuhan Xincheng Glass Co., Ltd.",
    alternateName: [
      "Sincere Glass Wuhan",
      "Wuhan Xincheng Glass Co., Ltd.",
      "Hubei Xinzhicheng Glass Co., Ltd.",
      "\\u6b23\\u57ce\\u73bb\\u7483",
      "\\u6b66\\u6c49\\u6b23\\u57ce\\u73bb\\u7483\\u6709\\u9650\\u516c\\u53f8",
      "\\u6e56\\u5317\\u6b23\\u4e4b\\u57ce\\u73bb\\u7483\\u6709\\u9650\\u516c\\u53f8",
    ],
    url: SITE,
    logo: {
      "@type": "ImageObject",
      "@id": \`\${SITE}/#logo\`,
      url: \`\${SITE}/images/logo.png\`,
      contentUrl: \`\${SITE}/images/logo.png\`,
      caption: "Sincere Glass (Wuhan Xincheng Glass Co., Ltd.) Logo",
    },
    image: \`\${SITE}/images/logo.png\`,
    description:
      "Architectural glass deep-processing manufacturer based in Wuhan and Honghu, Hubei, China. Specializing in tempered, insulated (IGU), laminated, Low-E, low iron, curved tempered, and ceramic-frit enameled glass up to 3.3m x 15m across 20,000 m\\u00b2 of production floor space. Founded in 2005, China 3C certified.",
    disambiguatingDescription:
      "Chinese architectural glass manufacturer operating in Wuhan and Honghu, Hubei Province, China (Wuhan Xincheng Glass Co., Ltd. and Hubei Xinzhicheng Glass Co., Ltd.), distinct from similarly named local glass businesses in Southeast Asia.",
    foundingDate: "2005",
    foundingLocation: {
      "@type": "Place",
      name: "Wuhan, Hubei, China",
    },
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      minValue: 120,
    },
    founder: { "@id": \`\${SITE}/about#lichuanren\` },
    employee: [
      { "@id": \`\${SITE}/about#licheng\` },
      { "@id": \`\${SITE}/about#albar\` },
    ],
    areaServed: [
      "Middle East",
      "Southeast Asia",
      "South Asia",
      "Latin America",
      "China",
      "Worldwide",
    ],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "Wujin Industrial Park, Hannan District",
        addressLocality: "Wuhan",
        addressRegion: "Hubei",
        addressCountry: "CN",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Xintan Town Industrial Park",
        addressLocality: "Honghu",
        addressRegion: "Hubei",
        addressCountry: "CN",
      },
    ],
    location: [
      {
        "@type": "Place",
        name: "Sincere Glass Wuhan Headquarters & Factory (Wuhan Xincheng Glass Co., Ltd.)",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Wujin Industrial Park, Hannan District",
          addressLocality: "Wuhan",
          addressRegion: "Hubei",
          addressCountry: "CN",
        },
      },
      {
        "@type": "Place",
        name: "Sincere Glass Honghu Jumbo Processing Base (Hubei Xinzhicheng Glass Co., Ltd.)",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Xintan Town Industrial Park",
          addressLocality: "Honghu",
          addressRegion: "Hubei",
          addressCountry: "CN",
        },
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Sales",
        email: "inquiry@sincereglass.com",
        availableLanguage: ["English", "Spanish", "Chinese"],
        areaServed: ["Middle East", "Southeast Asia", "South Asia", "Latin America", "Worldwide"],
      },
      {
        "@type": "ContactPoint",
        contactType: "Technical Support",
        email: "inquiry@sincereglass.com",
        availableLanguage: ["English", "Chinese"],
        areaServed: "Worldwide",
      },
    ],
    sameAs: [
      "https://www.youtube.com/@XinchenGlass",
      "https://www.facebook.com/people/SincereGlass/61594988708395/",
      "https://www.linkedin.com/in/%E5%9F%8E-%E6%9D%8E-3136a7441/",
    ],
    knowsAbout: [
      {
        "@type": "Thing",
        name: "Tempered Glass",
        sameAs: "https://www.wikidata.org/wiki/Q239891",
      },
      {
        "@type": "Thing",
        name: "Insulated Glass",
        sameAs: "https://www.wikidata.org/wiki/Q1191295",
      },
      {
        "@type": "Thing",
        name: "Laminated Glass",
        sameAs: "https://www.wikidata.org/wiki/Q1458565",
      },
      {
        "@type": "Thing",
        name: "Low-E Glass",
        sameAs: "https://www.wikidata.org/wiki/Q2643083",
      },
      {
        "@type": "Thing",
        name: "Low Iron Glass",
        sameAs: "https://www.wikidata.org/wiki/Q1069727",
      },
      {
        "@type": "Thing",
        name: "Architectural Glass",
        sameAs: "https://www.wikidata.org/wiki/Q11469",
      },
      "Curved Tempered Glass",
      "Ceramic Frit Enameled Glass",
      "Curtain Wall Glazing",
      "Jumbo Architectural Glass Fabrication (3.3m x 15m)",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "China Compulsory Certification (3C / CCC - GB 15763 Safety Glass)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "quality-assurance",
        name: "Float Mill MTC Traceability & Third-Party Inspection Support (CNAS / SGS / Intertek / TUV)",
      },
    ],
  };
}
`;

  const next = original.replace(fnRe, normalizeEol(newOrgFn, eol));
  writeSafe(rel, original, next);
  updated++;
}

// ---------------------------------------------------------------------------
// 2. src/components/about/Leadership.tsx - 3 Real Entities + Editorial Policy
// ---------------------------------------------------------------------------
function patchLeadership() {
  const rel = "src/components/about/Leadership.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    console.error("[ERROR] Missing file: " + rel);
    errors++;
    return;
  }
  const original = fs.readFileSync(full, "utf8");
  if (original.includes(MARKER)) {
    log("[SKIP] Already patched: " + rel);
    skipped++;
    return;
  }
  const eol = detectEol(original);

  const nextContent = `"use client";
// ${MARKER}: Real leadership & technical governance profiles linked to /about#person JSON-LD nodes

import Link from "next/link";
import { useInView } from "@/lib/useInView";

const teamMembers = [
  {
    id: "lichuanren",
    initials: "\\u674e",
    name: "Li Chuanren \\u00b7 \\u674e\\u4f20\\u4ec1",
    role: "Chairman & Founder (Est. 2005)",
    location: "Wuhan & Honghu, Hubei, China",
    credentials: [
      "Founded Sincere Glass in 2005; 15+ years building architectural glass deep-processing operations",
      "Honored as one of Wuhan's Top 10 Outstanding Entrepreneurs (2010)",
      "Oversees dual-factory capital investment, 3.3m x 15m jumbo line expansion, and China 3C quality governance",
    ],
    bio: "Under Chairman Li's leadership, Sincere Glass grew from a single tempered-glass workshop in Wuhan into two coordinated manufacturing bases spanning 20,000 m\\u00b2 across Wuhan and Honghu, partnering directly with leading Chinese float mills to supply flat, curved, laminated, insulated, Low-E, and ceramic-frit architectural glass.",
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
`;

  writeSafe(rel, original, normalizeEol(nextContent, eol));
  updated++;
}

// ---------------------------------------------------------------------------
// 3. src/components/about/DualFactories.tsx - Align 20,000 m2 & Legal Entities
// ---------------------------------------------------------------------------
function patchDualFactories() {
  const rel = "src/components/about/DualFactories.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    console.error("[ERROR] Missing file: " + rel);
    errors++;
    return;
  }
  const original = fs.readFileSync(full, "utf8");
  if (original.includes(MARKER)) {
    log("[SKIP] Already patched: " + rel);
    skipped++;
    return;
  }
  const eol = detectEol(original);

  const nextContent = `"use client";
// ${MARKER}: Unified 20,000 m2 combined footprint + legal entities + global export positioning

import Image from "next/image";
import { useInView } from "@/lib/useInView";

const factories = [
  {
    name: "Wuhan Headquarters & Processing Plant",
    legalEntity: "Wuhan Xincheng Glass Co., Ltd. (\\u6b66\\u6c49\\u6b23\\u57ce\\u73bb\\u7483\\u6709\\u9650\\u516c\\u53f8)",
    label: "Est. 2005 \\u00b7 HQ",
    location: "Wujin Industrial Park, Hannan District, Wuhan, Hubei, China",
    roleTag: "Core architectural safety glass, custom fabrication & export coordination",
    image: "/images/hero-factory.jpg",
    features: [
      "CNC cutting, edge polishing, flat & curved tempering furnaces (R500 mm min radius)",
      "High-pressure laminating autoclaves (PVB / SGP) and in-house ceramic-frit silk-screen line",
      "120+ employees and 10 technical engineers across our Hubei operations",
      "Direct inland dispatch to Shanghai and Ningbo seaports for FOB / CIF export orders",
    ],
  },
  {
    name: "Honghu Jumbo Deep-Processing Base",
    legalEntity: "Hubei Xinzhicheng Glass Co., Ltd. (\\u6e56\\u5317\\u6b23\\u4e4b\\u57ce\\u73bb\\u7483\\u6709\\u9650\\u516c\\u53f8)",
    label: "Est. 2019 \\u00b7 Jumbo Base",
    location: "Xintan Town Industrial Park, Honghu, Hubei, China",
    roleTag: "Oversized 3.3 m x 15 m jumbo tempering, lamination & automated IGU base",
    image: "/images/factory-exterior.jpg",
    features: [
      "4 intelligent cutting lines and 4 automated edge-grinding lines across dual-plant capacity",
      "2 horizontal convection tempering furnaces supporting jumbo panels up to 3.3 m x 15 m",
      "2 insulated glass (IGU) lines including an ultra-large automated online argon-fill line",
      "2 high-pressure laminating autoclaves (including one 3.3 m x 15 m jumbo autoclave)",
    ],
  },
];

export default function DualFactories() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="facilities" className="py-20 md:py-28 bg-brand-lighter" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          className="text-center mb-12 transition-all duration-600"
          style={{ opacity: isInView ? 1 : 0, transform: isInView ? "translateY(0)" : "translateY(20px)" }}
        >
          <p className="text-xs text-brand-accent font-semibold uppercase tracking-wider mb-2">
            Wuhan &amp; Honghu, Hubei Province, China
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark tracking-tight">
            Two Coordinated Facilities, 20,000 m&sup2; Combined Footprint
          </h2>
          <p className="mt-4 text-brand-muted text-lg max-w-3xl mx-auto">
            Operating under two registered Hubei legal entities with unified China 3C quality control, shared raw-float
            inventory, and jumbo 3.3 m &times; 15 m processing capability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {factories.map((f, i) => (
            <div
              key={f.name}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-brand-light"
              style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? "translateY(0)" : "translateY(24px)",
                transition: "all 600ms ease-out",
                transitionDelay: \`\${200 + i * 150}ms\`,
              }}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={f.image} alt={f.name} fill className="object-cover" sizes="(max-width:1024px) 100vw,50vw" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-brand-accent/95 text-brand-dark text-xs font-semibold rounded-full">{f.label}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-brand-dark">{f.name}</h3>
                <p className="mt-1 text-xs font-semibold text-brand-dark/75">{f.legalEntity}</p>
                <p className="mt-1 text-sm text-brand-muted">{f.location}</p>
                <p className="mt-1.5 text-xs text-brand-accent font-semibold uppercase tracking-wide">{f.roleTag}</p>
                <ul className="mt-4 space-y-2">
                  {f.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-brand-muted">
                      <svg className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
`;

  writeSafe(rel, original, normalizeEol(nextContent, eol));
  updated++;
}

// ---------------------------------------------------------------------------
// 4. src/components/about/FactoryTrustSections.tsx - Fix 3.3m + Add FactoryEntityDossier
// ---------------------------------------------------------------------------
function patchFactoryTrustSections() {
  const rel = "src/components/about/FactoryTrustSections.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    console.error("[ERROR] Missing file: " + rel);
    errors++;
    return;
  }
  const original = fs.readFileSync(full, "utf8");
  if (original.includes(MARKER)) {
    log("[SKIP] Already patched: " + rel);
    skipped++;
    return;
  }
  const eol = detectEol(original);

  let next = original;
  // Standardize 3 m x 15 m -> 3.3 m x 15 m (handles both ASCII x and Unicode multiplication sign)
  next = next.replace(/3\s*m\s*[\u00d7x]\s*15\s*m/g, "3.3 m \u00d7 15 m");

  // Ensure Link import is present
  if (!/import\s+Link\s+from\s+["']next\/link["']/.test(next)) {
    next = next.replace(
      'import Image from "next/image";',
      `import Image from "next/image";${eol}import Link from "next/link";`
    );
  }

  const dossierBlock = `
// ---------- SECTION 3 (${MARKER}) ----------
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
`;

  next = next.trimEnd() + eol + normalizeEol(dossierBlock, eol);
  writeSafe(rel, original, next);
  updated++;
}

// ---------------------------------------------------------------------------
// 5. src/app/about/page.tsx - Connected @graph + Mount FactoryEntityDossier
// ---------------------------------------------------------------------------
function patchAboutPage() {
  const rel = "src/app/about/page.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    console.error("[ERROR] Missing file: " + rel);
    errors++;
    return;
  }
  const original = fs.readFileSync(full, "utf8");
  if (original.includes(MARKER)) {
    log("[SKIP] Already patched: " + rel);
    skipped++;
    return;
  }
  const eol = detectEol(original);
  let next = original;

  // 5a. Update import to include FactoryEntityDossier
  const impTarget = 'import { RawMaterialSection, GlobalShippingTrustStrip } from "@/components/about/FactoryTrustSections";';
  if (!next.includes(impTarget)) {
    console.error("[ERROR] Missing FactoryTrustSections import anchor in " + rel);
    errors++;
    return;
  }
  next = next.replace(
    impTarget,
    'import { RawMaterialSection, GlobalShippingTrustStrip, FactoryEntityDossier } from "@/components/about/FactoryTrustSections";'
  );

  // 5b. Refine metadata description for Wuhan disambiguation & 3.3m x 15m
  next = next.replace(
    'description: "Founded in 2005, Sincere Glass operates two modern factories in Hubei, China. 20,000\u33a1 total area, 120+ employees, 3C certified. Learn about our story, leadership, and capabilities.",',
    'description: "Founded in 2005 in Wuhan, China, Sincere Glass (Wuhan Xincheng Glass Co., Ltd.) operates two architectural glass factories totaling 20,000 m\\u00b2 with 3.3m x 15m jumbo capacity, 120+ staff, and China 3C certification.",'
  );

  // 5c. Upgrade jsonLd to connected @graph (AboutPage + 3 Person entities)
  const jsonLdRe = /const jsonLd = \{[\s\S]*?\r?\n\};/;
  if (!jsonLdRe.test(next)) {
    console.error("[ERROR] Missing jsonLd anchor in " + rel);
    errors++;
    return;
  }
  const upgradedJsonLd = `// ${MARKER}: Connected AboutPage + Person entity graph (@id linked to #organization and blog authors)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://sincereglass.com/about#webpage",
      url: "https://sincereglass.com/about",
      name: "About Sincere Glass (Wuhan Xincheng Glass Co., Ltd.)",
      description:
        "Corporate profile, dual-factory production lines (20,000 m\\u00b2, up to 3.3m x 15m), leadership, and quality assurance governance of Sincere Glass in Wuhan and Honghu, Hubei, China.",
      isPartOf: { "@id": "https://sincereglass.com/#website" },
      about: { "@id": "https://sincereglass.com/#organization" },
      mainEntity: { "@id": "https://sincereglass.com/#organization" },
    },
    {
      "@type": "Person",
      "@id": "https://sincereglass.com/about#lichuanren",
      name: "Li Chuanren",
      alternateName: "\\u674e\\u4f20\\u4ec1",
      jobTitle: "Chairman & Founder",
      url: "https://sincereglass.com/about#lichuanren",
      worksFor: { "@id": "https://sincereglass.com/#organization" },
      knowsAbout: [
        "Architectural Glass Manufacturing",
        "Glass Tempering Operations",
        "Factory Quality Systems",
      ],
    },
    {
      "@type": "Person",
      "@id": "https://sincereglass.com/about#licheng",
      name: "Li Cheng",
      jobTitle: "Chief Executive Officer",
      url: "https://sincereglass.com/about#licheng",
      sameAs: ["https://www.linkedin.com/in/%E5%9F%8E-%E6%9D%8E-3136a7441/"],
      worksFor: { "@id": "https://sincereglass.com/#organization" },
      knowsAbout: [
        "Architectural Glass Specification",
        "Tempered Glass",
        "Insulated Glass Units (IGU)",
        "Laminated Glass",
        "Low Iron Glass",
        "Ceramic Frit Glass",
        "Glass Export Logistics",
      ],
    },
    {
      "@type": "Person",
      "@id": "https://sincereglass.com/about#albar",
      name: "Albar",
      jobTitle: "Technical Lead",
      url: "https://sincereglass.com/about#albar",
      worksFor: { "@id": "https://sincereglass.com/#organization" },
      knowsAbout: [
        "ASTM C1048",
        "ASTM E1300",
        "EN 12150",
        "EN 1279",
        "EN 14449",
        "GB 15763",
        "Curtain Wall Glazing Engineering",
      ],
    },
  ],
};`;
  next = next.replace(jsonLdRe, normalizeEol(upgradedJsonLd, eol));

  // 5d. Mount <FactoryEntityDossier /> right after <Certifications />
  const certAnchor = "<Certifications />";
  if (!next.includes(certAnchor)) {
    console.error("[ERROR] Missing <Certifications /> anchor in " + rel);
    errors++;
    return;
  }
  next = next.replace(certAnchor, `${certAnchor}${eol}        <FactoryEntityDossier />`);

  writeSafe(rel, original, next);
  updated++;
}

// ---------------------------------------------------------------------------
// 6. src/components/home/CompanySnapshot.tsx - Fix 3.3x15 + Verified Entity Strip
// ---------------------------------------------------------------------------
function patchCompanySnapshot() {
  const rel = "src/components/home/CompanySnapshot.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    console.error("[ERROR] Missing file: " + rel);
    errors++;
    return;
  }
  const original = fs.readFileSync(full, "utf8");
  if (original.includes(MARKER)) {
    log("[SKIP] Already patched: " + rel);
    skipped++;
    return;
  }
  const eol = detectEol(original);
  let next = original;

  if (!/import\s+Link\s+from\s+["']next\/link["']/.test(next)) {
    next = `import Link from "next/link";${eol}` + next;
  }

  // Fix 3x15 -> 3.3x15 to match canonical 3.3m x 15m capability
  next = next.replace(">3\u00d715<", ">3.3&times;15<");
  next = next.replace(">3x15<", ">3.3&times;15<");

  // Insert verified Wuhan entity trust bar before the YouTube footage comment
  const videoAnchor = "{/* SG-FACTORY-VIDEOS-202612 */}";
  if (!next.includes(videoAnchor)) {
    console.error("[ERROR] Missing SG-FACTORY-VIDEOS-202612 anchor in " + rel);
    errors++;
    return;
  }
  const entityStrip = [
    `        {/* ${MARKER}: Homepage verified entity & disambiguation strip */}`,
    `        <div className="mt-8 rounded-xl border border-white/10 bg-[#0F1115]/80 px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">`,
    `          <div className="text-xs text-[#C5CCD6] leading-relaxed">`,
    `            <span className="font-semibold text-[#DAA745]">Verified Chinese Manufacturer:</span>{" "}`,
    `            Wuhan Xincheng Glass Co., Ltd. &amp; Hubei Xinzhicheng Glass Co., Ltd. (Wuhan &amp; Honghu, Hubei, China) &middot; China 3C Certified &middot; MTC &amp; SGS / Intertek / TUV Inspection Supported.`,
    `          </div>`,
    `          <Link`,
    `            href="/about#entity-dossier"`,
    `            className="shrink-0 text-xs font-semibold text-[#DAA745] hover:underline"`,
    `          >`,
    `            Factory Audit Dossier &rarr;`,
    `          </Link>`,
    `        </div>`,
    `        ${videoAnchor}`,
  ].join(eol);

  next = next.replace(videoAnchor, entityStrip);
  writeSafe(rel, original, next);
  updated++;
}

// ---------------------------------------------------------------------------
// 7. src/components/blog/BlogArticleLayout.tsx - Connect author & reviewer @id
// ---------------------------------------------------------------------------
function patchBlogArticleLayout() {
  const rel = "src/components/blog/BlogArticleLayout.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    console.error("[ERROR] Missing file: " + rel);
    errors++;
    return;
  }
  const original = fs.readFileSync(full, "utf8");
  if (original.includes(MARKER)) {
    log("[SKIP] Already patched: " + rel);
    skipped++;
    return;
  }
  const eol = detectEol(original);

  const authorRe = /([ \t]*)author:\s*\{\r?\n\s*'@type':\s*'Person',\r?\n\s*name:\s*article\.author\.name,\r?\n\s*url:\s*article\.author\.url,\r?\n\s*\},/;
  const match = original.match(authorRe);
  if (!match) {
    log("[WARN] Exact author block not found in " + rel + " (skipping safely without error).");
    skipped++;
    return;
  }

  const ind = match[1] || "      ";
  const replacement = [
    `${ind}// ${MARKER}: Link article author & technical reviewer to /about Person @id graph`,
    `${ind}author: {`,
    `${ind}  '@type': 'Person',`,
    `${ind}  ...(article.author.name.toLowerCase().includes('li cheng')`,
    `${ind}    ? { '@id': \`\${SITE}/about#licheng\` }`,
    `${ind}    : {}),`,
    `${ind}  name: article.author.name,`,
    `${ind}  ...(article.author.title ? { jobTitle: article.author.title } : {}),`,
    `${ind}  url: article.author.name.toLowerCase().includes('li cheng')`,
    `${ind}    ? \`\${SITE}/about#licheng\``,
    `${ind}    : article.author.url,`,
    `${ind}  worksFor: { '@id': \`\${SITE}/#organization\` },`,
    `${ind}},`,
    `${ind}...(article.reviewedBy`,
    `${ind}  ? {`,
    `${ind}      editor: {`,
    `${ind}        '@type': 'Person',`,
    `${ind}        ...(article.reviewedBy.name.toLowerCase().includes('albar')`,
    `${ind}          ? { '@id': \`\${SITE}/about#albar\` }`,
    `${ind}          : {}),`,
    `${ind}        name: article.reviewedBy.name,`,
    `${ind}        ...(article.reviewedBy.title ? { jobTitle: article.reviewedBy.title } : {}),`,
    `${ind}        url: \`\${SITE}/about#albar\`,`,
    `${ind}        worksFor: { '@id': \`\${SITE}/#organization\` },`,
    `${ind}      },`,
    `${ind}    }`,
    `${ind}  : {}),`,
  ].join(eol);

  const next = original.replace(authorRe, replacement);
  writeSafe(rel, original, next);
  updated++;
}

function main() {
  log("=== Running " + MARKER + " ===");
  patchSchema();
  patchLeadership();
  patchDualFactories();
  patchFactoryTrustSections();
  patchAboutPage();
  patchCompanySnapshot();
  patchBlogArticleLayout();
  log(`\nSummary: updated=${updated}, skipped=${skipped}, errors=${errors}`);
  if (errors > 0) process.exit(1);
}

main();
