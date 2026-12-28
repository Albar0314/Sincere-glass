import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogArticleLayout, {
  generateArticleMetadata,
  articleJsonLd,
  type TOCItem,
} from "@/components/blog/BlogArticleLayout";
import TLDRBox from "@/components/blog/TLDRBox";
import CostDisclaimer from "@/components/blog/CostDisclaimer";
import RelatedProductsCards from "@/components/blog/RelatedProductsCards";
import LeadMagnetCTA from "@/components/blog/LeadMagnetCTA";
import InlineQuoteCTA from "@/components/products/InlineQuoteCTA";
import FAQ from "@/components/blog/blocks/FAQ";
import TechNote from "@/components/blog/blocks/TechNote";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";
import MiddleEastLandedCostCalculator from "@/components/blog/article-46/MiddleEastLandedCostCalculator";
import GccCustomsFlowSVG from "@/components/blog/article-46/GccCustomsFlowSVG";
import GulfClimateSpecMatrix from "@/components/blog/article-46/GulfClimateSpecMatrix";
import { blogArticles } from "@/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";

const SLUG = "importing-architectural-glass-from-china-to-middle-east";
const article = blogArticles.find((a) => a.slug === SLUG)!;

export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`),
};

const toc: TOCItem[] = [
  { id: "gcc-import-reality", text: "Why Middle East Contractors Import Architectural Glass Direct from China", level: 2 },
  { id: "saber-saso-compliance", text: "GCC Customs & Compliance: SABER/SASO, UAE, Qatar & Oman Rules", level: 2 },
  { id: "gcc-customs-workflow", text: "5-Stage China-to-GCC Clearance Workflow (Preventing Port Demurrage)", level: 2 },
  { id: "landed-cost-calculator", text: "2026 Landed Cost Breakdown: Jebel Ali, Dammam, Doha & Muscat", level: 2 },
  { id: "gulf-climate-specs", text: "Specifying Glass for 50 C Gulf Heat: Low-SHGC Low-E, HST & SGP", level: 2 },
  { id: "wuhan-factory-qc-packing", text: "Export Packing, Third-Party Inspection & Wuhan Factory Verification", level: 2 },
  { id: "faq", text: "Middle East Glass Import, SABER & Freight FAQ", level: 2 },
];

const faqItems = [
  {
    q: "Do I need Saudi SABER (PCoC and SCoC) to import architectural glass into Saudi Arabia?",
    a: "Yes. Architectural safety glass (HS 7007) and insulated glass units (HS 7008) entering Saudi Arabia require registration on the official SABER platform under SASO technical regulations. The importer obtains a Product Certificate of Conformity (PCoC, valid for 1 year) and a Shipment Certificate of Conformity (SCoC) per consignment before customs clearance. Sincere Glass Wuhan supplies the factory test reports, China 3C certificates, float MTCs, and packing lists needed for your notified body (SGS, Intertek, or TUV) to issue SABER certificates smoothly.",
  },
  {
    q: "What are the customs duty and VAT rates for importing glass from China to UAE, Saudi Arabia, Qatar, and Oman?",
    a: "Under the GCC Unified Customs Tariff, standard import duty on architectural tempered, laminated, and insulated glass (HS 7007 / 7008) is 5% of CIF value across the UAE, Saudi Arabia, Qatar, and Oman. Local VAT is charged on top of (CIF + Duty): 5% in the UAE (deferrable for Jebel Ali Free Zone re-exports), 15% in Saudi Arabia, 5% in Oman, and 0% in Qatar.",
  },
  {
    q: "How long does sea freight take from China to Jebel Ali, Dammam, Doha, or Muscat?",
    a: "From Shanghai or Ningbo (our primary deep-water export ports serving Wuhan), direct ocean transit takes 18-24 days to Jebel Ali (UAE) and Sohar/Muscat (Oman), and 20-27 days to Dammam/Jeddah (Saudi Arabia) and Hamad Port (Qatar). Add 10-22 working days for Wuhan factory production and 3-5 days for destination customs clearance.",
  },
  {
    q: "What certifications does Sincere Glass provide for Middle East commercial projects?",
    a: "Our 20,000 m2 factory in Wuhan, China holds mandatory China 3C (CCC) certification under GB 15763 and GB/T 11944, and provides Tier-1 float Mill Test Certificates (CSG / Xinyi) plus batch QC inspection logs on every order. For GCC consultants or Saudi SABER filings requiring international benchmarks (ASTM C1048, ASTM C1172, EN 12150, EN 14179 HST), we arrange CNAS-accredited lab tests or pre-shipment witness inspections via SGS, Intertek, or TUV on request.",
  },
  {
    q: "How much architectural glass fits in a 20' GP container vs. a 40' Open-Top container for Gulf ports?",
    a: "Glass shipments are weight-limited, not volume-limited. A 20' GP container holds roughly 18-20 metric tons gross (about 16-18 MT net glass after plywood crates), equivalent to ~550-600 m2 of 12 mm tempered glass or ~330-360 m2 of 10+1.52+10 laminated glass. Standard 20' GP/40' HQ containers cap panel height at 2,250-2,400 mm; jumbo panels up to 3,300 x 15,000 mm require 40' Open-Top containers with welded steel A-frames.",
  },
  {
    q: "What is your minimum order quantity (MOQ) and payment structure for GCC buyers?",
    a: "Standard MOQ at Sincere Glass Wuhan is 100 m2 for flat tempered, laminated (PVB), and double-glazed Low-E IGUs, and 200 m2 for SGP structural laminated or oversized jumbo runs. Typical B2B payment terms are 30% T/T deposit to release float stock and fabrication, with the 70% balance settled after factory QC photo/video verification (or third-party SGS/Intertek inspection) prior to container loading or against B/L copy.",
  },
];

export default function ImportingGlassChinaToMiddleEastPage() {
  const schemas = articleJsonLd(article, faqItems);

  return (
    <>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <BlogArticleLayout article={article} toc={toc}>
        <p className="lead">
          Importing architectural glass directly from a Chinese factory to the{" "}
          <strong>Middle East (UAE, Saudi Arabia, Qatar, and Oman)</strong> typically reduces landed facade
          and fit-out glazing costs by <strong>25% to 45%</strong> compared to local GCC re-processors&mdash;even
          after accounting for ocean freight to Jebel Ali or Dammam, 5% GCC customs duty, and export crating.
          However, profitable direct sourcing depends on mastering three regional realities: Saudi{" "}
          <strong>SABER/SASO</strong> conformity paperwork, desert-grade glass specifications (low-SHGC{" "}
          <Link href="/products/low-e-glass">solar-control Low-E</Link> plus mandatory heat-soak testing),
          and anti-moisture crating engineered for equatorial sea transit.
        </p>

        <div className="not-prose my-6 rounded-xl border-l-4 border-[#DAA745] bg-[#1B212C] p-5 text-sm text-[#CBD5E1]">
          <p className="font-bold text-white m-0 mb-1.5">
            Direct Sourcing Rule for GCC Contractors &amp; Wholesalers (2026)
          </p>
          <p className="m-0 leading-relaxed">
            <strong>SABER</strong> is defined as Saudi Arabia&apos;s mandatory electronic conformity platform
            operated by{" "}
            <a
              href="https://www.saso.gov.sa/en/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DAA745] underline"
            >
              SASO
            </a>{" "}
            requiring a Product Certificate of Conformity (PCoC) and Shipment Certificate (SCoC) prior to customs
            release. For <strong>UAE (Jebel Ali), Qatar (Hamad), and Oman (Sohar/Muscat)</strong>, clearance centers
            on a 5% GCC duty, attested Certificate of Origin, and batch QC documentation&mdash;while{" "}
            <strong>Saudi Arabia (Dammam/Jeddah)</strong> adds 15% VAT, SABER SCoC, and indelible &ldquo;Made in
            China&rdquo; marking. Always verify <strong>CIF vs. FOB</strong> terms and lock 14 days free container
            detention before sailing.
          </p>
        </div>

        <TLDRBox
          takeaways={[
            "Landed savings: Direct Wuhan factory FOB pricing ($26-$58/m2 for standard tempered/Low-E IGU) delivers 25-45% landed savings at Jebel Ali, Dammam, Doha, and Muscat.",
            "GCC tariff baseline: 5% unified customs duty across UAE, KSA, Qatar, and Oman under HS 7007/7008; local VAT is 5% (UAE/Oman), 15% (Saudi Arabia), and 0% (Qatar).",
            "Saudi SABER rule: Start PCoC registration on saber.sa during glass production so SCoC issues within 48 hours of final packing, avoiding costly Dammam/Jeddah demurrage.",
            "Desert thermal survival: Gulf facades hit 65-75 C glass skin temperatures; specify double-silver solar-control Low-E (SHGC 0.22-0.28), EN 14179 HST, and SGP for exposed coastal edges.",
            "Transparent Wuhan compliance: Sincere Glass Wuhan (20,000 m2, max 3.3 m x 15 m jumbo) supplies China 3C, Tier-1 float MTC, batch QC logs, and SGS/Intertek/TUV witness support on request.",
          ]}
        />

        <h2 id="gcc-import-reality">
          Why Middle East Contractors Import Architectural Glass Direct from China
        </h2>
        <p>
          Across mega-projects in Dubai, Riyadh, NEOM, Doha, and Muscat, facade subcontractors and commercial
          glass distributors face a structural bottleneck: local GCC glass processors carry high overhead on
          oversized panels, tight-radius curved glass, and complex multi-ply laminates. Sourcing directly from
          an integrated processing base in <strong>Wuhan, China</strong>&mdash;where tempering, autoclaving,
          insulated glass assembly, and ceramic frit lines sit under one roof&mdash;gives Gulf buyers factory-direct
          unit rates without trading-company markups.
        </p>
        <p>
          If you are new to global container logistics or still comparing trading companies against real factories,
          pair this regional playbook with our general{" "}
          <Link href="/blog/how-to-import-glass-from-china">guide to importing glass from China</Link> and our{" "}
          <Link href="/blog/architectural-glass-supplier-china-vetting">China glass supplier vetting checklist</Link>.
          Below, we focus strictly on Middle East GCC customs, ports, tariffs, and desert engineering rules.
        </p>

        <h2 id="saber-saso-compliance">
          GCC Customs &amp; Compliance: SABER/SASO, UAE, Qatar &amp; Oman Rules
        </h2>
        <p>
          While the six Gulf Cooperation Council states share a unified 5% customs tariff on architectural safety
          glass (HS 7007) and insulated glass units (HS 7008), documentary enforcement varies sharply by port.
          A clean shipment to Jebel Ali can be held for 10 days in Dammam if Saudi{" "}
          <a
            href="https://saber.sa/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#DAA745] underline"
          >
            SABER platform
          </a>{" "}
          conformity or country-of-origin marking is overlooked.
        </p>

        <div className="not-prose my-6 overflow-x-auto rounded-xl border border-[#3A4250]/50 bg-[#1B212C] p-4">
          <table
            className="w-full min-w-[680px] text-left text-xs border-collapse text-[#CBD5E1]"
            aria-label="GCC architectural glass import duty, VAT, and compliance matrix by country"
          >
            <caption className="caption-bottom pt-3 text-left text-[11px] text-[#94A3B8]">
              Table 1: 2026 GCC import tariff, VAT, transit time, and mandatory compliance rules for architectural glass (HS 7007 / 7008) shipped from China. Source: Sincere Glass Wuhan factory data (2026). Data verified: 2026-12-24.
            </caption>
            <thead>
              <tr className="border-b border-white/15 text-[#DAA745] uppercase tracking-wider text-[11px]">
                <th scope="col" className="py-2.5 pr-3">GCC Destination</th>
                <th scope="col" className="py-2.5 px-3">Main Ports</th>
                <th scope="col" className="py-2.5 px-3">Duty / VAT</th>
                <th scope="col" className="py-2.5 px-3">Sea Transit</th>
                <th scope="col" className="py-2.5 pl-3">Mandatory Clearance &amp; Conformity Docs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <th scope="row" className="py-3 pr-3 font-bold text-white align-top">UAE</th>
                <td className="py-3 px-3 align-top">Jebel Ali / Khalifa</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">5% / 5% VAT*</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">18-24 days</td>
                <td className="py-3 pl-3 align-top">
                  Commercial Invoice, Packing List, CCPIT Certificate of Origin, B/L, Dubai Trade / Mirsal-2 filing. (*VAT deferrable in Free Zone.)
                </td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 font-bold text-white align-top">Saudi Arabia</th>
                <td className="py-3 px-3 align-top">Dammam / Jeddah</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">5% / 15% VAT</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">20-26 days</td>
                <td className="py-3 pl-3 align-top">
                  <strong>SABER PCoC + SCoC</strong> (SASO), indelible &ldquo;Made in China&rdquo; marking, FASAH filing, attested Invoice &amp; CoO.
                </td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 font-bold text-white align-top">Qatar</th>
                <td className="py-3 px-3 align-top">Hamad Port (Doha)</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">5% / 0% VAT</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">20-27 days</td>
                <td className="py-3 pl-3 align-top">
                  Chamber-attested Commercial Invoice &amp; CoO, Packing List, B/L, Al Nadeeb customs clearance, mill/QC certificates.
                </td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 font-bold text-white align-top">Oman</th>
                <td className="py-3 px-3 align-top">Sohar / Muscat</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">5% / 5% VAT</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">18-25 days</td>
                <td className="py-3 pl-3 align-top">
                  Original CoO, Commercial Invoice, Packing List, B/L, Bayan customs system filing, factory batch test reports.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <TechNote type="warning" title="Honest Certification Scope: China 3C vs. Third-Party GCC Reports">
          Before signing any GCC tender, confirm whether the project consultant accepts{" "}
          <strong>China 3C (GB 15763 / GB/T 11944) + Tier-1 float MTC + third-party lab testing</strong>.
          Sincere Glass Wuhan does not hold factory EU CE or US SGCC stamps; for Middle East commercial tenders
          referencing{" "}
          <a
            href="https://www.astm.org/c1048-18.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#DAA745] underline"
          >
            ASTM C1048
          </a>{" "}
          (tempered glass) or{" "}
          <a
            href="https://www.astm.org/c1172-19.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#DAA745] underline"
          >
            ASTM C1172
          </a>{" "}
          (laminated safety glass), we coordinate batch-level CNAS, SGS, Intertek, or TUV witness testing and
          inspection certificates directly from our Wuhan plant.
        </TechNote>

        <h2 id="gcc-customs-workflow">
          5-Stage China-to-GCC Clearance Workflow (Preventing Port Demurrage)
        </h2>
        <p>
          Port demurrage in Jebel Ali, Dammam, and Doha escalates fast once free days expire. Running compliance
          paperwork in parallel with Wuhan factory production eliminates 90% of clearance delays:
        </p>

        {/* SOP v3.0.2 Full-Scenario SSR Static Baseline for GccCustomsFlowSVG */}
        <div className="not-prose my-4 rounded-xl border border-white/10 bg-[#12161F] p-4 text-xs text-[#CBD5E1]">
          <p className="font-bold text-white m-0 mb-2">
            SSR Workflow Summary (All 5 GCC Clearance Stages &mdash; Verified 2026-12-24):
          </p>
          <ul className="m-0 pl-4 space-y-1">
            <li><strong>Stage 1 (Day 1-3, Spec &amp; HS Lock):</strong> Confirm CAD schedule, SHGC/HST specs, HS 7007/7008 codes, and &ldquo;Made in China&rdquo; crate/glass marking.</li>
            <li><strong>Stage 2 (Day 4-22, Production &amp; QC):</strong> Wuhan fabrication + China 3C, Tier-1 MTC, and optional SGS/Intertek/TUV witness inspection prior to crate sealing.</li>
            <li><strong>Stage 3 (Day 18-25, SABER &amp; CoO Docs):</strong> Register Saudi SABER PCoC/SCoC and CCPIT Chamber-attested Certificate of Origin in parallel before vessel cut-off.</li>
            <li><strong>Stage 4 (Day 23-45, Crating &amp; Sailing):</strong> Fumigation-free plywood crates with interleaving paper and desiccants loaded via Shanghai/Ningbo (18-27 days ocean transit).</li>
            <li><strong>Stage 5 (Day 45-50, GCC Clearance):</strong> File B/L, attested CoO, Invoice, and SABER SCoC on Dubai Trade / FASAH / Al Nadeeb / Bayan using pre-negotiated 14-day free detention.</li>
          </ul>
        </div>

        <GccCustomsFlowSVG />

        <h2 id="landed-cost-calculator">
          2026 Landed Cost Breakdown: Jebel Ali, Dammam, Doha &amp; Muscat
        </h2>
        <p>
          <strong>CIF vs. FOB</strong> is defined as the allocation of ocean freight and marine insurance
          responsibility: under <strong>FOB (Free On Board)</strong>, Sincere Glass delivers crated glass onto
          the vessel at Shanghai or Ningbo and your freight forwarder controls ocean freight and destination
          detention; under <strong>CIF (Cost, Insurance, and Freight)</strong>, we book the sea leg and ICC-A
          marine insurance to your GCC port while your broker handles local customs clearance.
        </p>

        {/* SG-ART46-GROK-POLISH-V1 - Copy-friendly SSR Landed Cost Comparison Table (4 GCC Ports) */}
        <div className="not-prose my-6 overflow-x-auto rounded-xl border border-[#3A4250]/50 bg-[#1B212C] p-4">
          <table
            className="w-full min-w-[680px] text-left text-xs border-collapse text-[#CBD5E1]"
            aria-label="2026 China to Middle East GCC port freight, customs duty, VAT, and indicative landed glass cost comparison"
          >
            <caption className="caption-bottom pt-3 text-left text-[11px] text-[#94A3B8]">
              Table 2: 2026 China-to-GCC ocean freight (20&apos;GP vs. 40&apos; Open-Top), tariff/VAT rates, and indicative landed cost for Double-Silver Solar Low-E IGU (6T+12Ar+6T, FOB Wuhan base $42-$58/m&sup2;). Source: Sincere Glass Wuhan factory data (2026). Data verified: 2026-12-24.
            </caption>
            <thead>
              <tr className="border-b border-white/15 text-[#DAA745] uppercase tracking-wider text-[11px]">
                <th scope="col" className="py-2.5 pr-3">GCC Port</th>
                <th scope="col" className="py-2.5 px-3">Transit</th>
                <th scope="col" className="py-2.5 px-3">20&apos;GP Freight</th>
                <th scope="col" className="py-2.5 px-3">40&apos;OT (Jumbo)</th>
                <th scope="col" className="py-2.5 px-3">Duty + VAT</th>
                <th scope="col" className="py-2.5 pl-3">Est. Landed Low-E IGU</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Jebel Ali, UAE</th>
                <td className="py-2.5 px-3 whitespace-nowrap">18-24 days</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$1,650 - $2,450</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$3,600 - $5,200</td>
                <td className="py-2.5 px-3 whitespace-nowrap">5% + 5% VAT*</td>
                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$52 - $72 / m&sup2;</td>
              </tr>
              <tr>
                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Dammam / Jeddah, KSA</th>
                <td className="py-2.5 px-3 whitespace-nowrap">20-26 days</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$1,850 - $2,750</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$3,900 - $5,600</td>
                <td className="py-2.5 px-3 whitespace-nowrap">5% + 15% VAT + SABER</td>
                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$58 - $82 / m&sup2;</td>
              </tr>
              <tr>
                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Hamad Port, Qatar</th>
                <td className="py-2.5 px-3 whitespace-nowrap">20-27 days</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$1,800 - $2,650</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$3,850 - $5,500</td>
                <td className="py-2.5 px-3 whitespace-nowrap">5% + 0% VAT</td>
                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$51 - $70 / m&sup2;</td>
              </tr>
              <tr>
                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Sohar / Muscat, Oman</th>
                <td className="py-2.5 px-3 whitespace-nowrap">18-25 days</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$1,750 - $2,550</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$3,750 - $5,350</td>
                <td className="py-2.5 px-3 whitespace-nowrap">5% + 5% VAT</td>
                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$53 - $73 / m&sup2;</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 mb-0 pt-2.5 border-t border-white/10 text-[11px] text-[#94A3B8]">
            <strong className="text-white">Core 2026 FOB Wuhan Baselines:</strong> 12 mm HST Tempered ($26-$35/m&sup2;) | Double-Silver Low-E IGU ($42-$58/m&sup2;) | 10+1.52SGP+10 Laminated ($72-$98/m&sup2;) | Jumbo 3.3 m x 15 m Laminated ($92-$145/m&sup2;). *UAE VAT deferrable in Jebel Ali Free Zone.
          </p>
        </div>

        <MiddleEastLandedCostCalculator />

        <CostDisclaimer />

        <p>
          Need exact container counts, crane rigging weights, or 20&apos;GP vs. 40&apos; Open-Top checks for a
          multi-thickness BOQ? Run your schedule through our{" "}
          <Link href="/tools/glass-weight-calculator">Glass Weight &amp; Rigging Calculator</Link> and{" "}
          <Link href="/tools/glass-container-load-calculator">Glass Container Load Calculator</Link>, or review
          packing specs in our{" "}
          <Link href="/blog/glass-shipping-container-loading-guide">container loading guide</Link>, or compare interlayer and crate pricing in our{" "}
          <Link href="/blog/laminated-glass-cost">2026 laminated glass cost breakdown</Link>.
        </p>

        <LeadMagnetCTA articleSlug={SLUG} variant="inline" />

        <h2 id="gulf-climate-specs">
          Specifying Glass for 50 C Gulf Heat: Low-SHGC Low-E, HST &amp; SGP
        </h2>
        <p>
          Middle East facades operate under extreme solar radiation (over 1,000 W/m&sup2; peak irradiance) and
          summer ambient temperatures exceeding 50&deg;C, pushing dark-tinted or coated exterior glass skin
          temperatures to 65&ndash;75&deg;C. Copying a European winter-insulation spec straight onto a Dubai or
          Riyadh tower leads to sky-high cooling loads and thermal stress cracking.
        </p>
        <p>
          <strong>Heat-Soak Testing (HST)</strong> is defined as a destructive secondary furnace test (per EN 14179,
          holding tempered glass at 290&deg;C &plusmn; 10&deg;C for 2&ndash;4 hours) that forces unstable nickel
          sulfide (NiS) inclusions to shatter inside the factory rather than spontaneously exploding on a sun-baked
          Gulf curtain wall. Always pair HST with double-silver or triple-silver{" "}
          <Link href="/blog/tempered-low-e-glass">tempered Low-E glass</Link> on Surface #2 (targeting SHGC
          0.22&ndash;0.28) and switch to SGP ionoplast on exposed coastal edges.
        </p>

        {/* SOP v3.0.2 Full-Scenario SSR Static Baseline for GulfClimateSpecMatrix */}
        <div className="not-prose my-4 rounded-xl border border-white/10 bg-[#12161F] p-4 text-xs text-[#CBD5E1]">
          <p className="font-bold text-white m-0 mb-2">
            SSR Summary of All 4 Gulf Building Zones (2026 FOB Wuhan):
          </p>
          <ul className="m-0 pl-4 space-y-1">
            <li><strong>High-Rise Curtain Wall:</strong> 6T/8T Double-Silver Low-E (#2) + 12-16Ar + 6T/8T Clear (HST mandatory, SHGC 0.22-0.28, $42-$68/m&sup2;).</li>
            <li><strong>Hotel &amp; Mall Jumbo Lobby (&gt;3.6 m):</strong> 12T + 1.52 SGP + 12T Low-Iron up to 3.3 m x 15 m (HST + 40&apos; Open-Top, $92-$145/m&sup2;).</li>
            <li><strong>Overhead Skylight / Canopy:</strong> 8T Solar Low-E + 12Ar + 6HS.1.52SGP.6HS (SHGC &le; 0.25, SGP edge protection, $72-$108/m&sup2;).</li>
            <li><strong>Coastal Villa &amp; Balustrade:</strong> 8T+1.52SGP+8T Low-Iron or 12-15 mm HST Tempered ($26-$88/m&sup2;).</li>
          </ul>
        </div>

        <GulfClimateSpecMatrix />

        <div className="not-prose my-6">
          <InlineQuoteCTA
            variant="dark"
            product="Low-E Glass"
            text="Preparing a UAE, Saudi, Qatar, or Oman commercial glazing tender? Send your panel schedule to our Wuhan factory for a 24-hour FOB / CIF breakdown."
            prefillMessage="Middle East commercial glazing inquiry (UAE/KSA/Qatar/Oman). Requesting 24h FOB Wuhan & CIF quote."
          />
        </div>

        <h2 id="wuhan-factory-qc-packing">
          Export Packing, Third-Party Inspection &amp; Wuhan Factory Verification
        </h2>
        <p>
          Long-haul sea freight from East China through the South China Sea and Strait of Malacca to the Persian
          Gulf exposes glass crates to severe diurnal condensation swings. Without proper interleaving and moisture
          control, alkaline moisture trapped between flat glass sheets causes permanent iridescent surface corrosion
          (&ldquo;white haze&rdquo;) before the container even reaches Jebel Ali.
        </p>
        <p>
          At our 20,000 m&sup2; production base in <strong>Wuhan, China</strong>, every export batch undergoes
          three physical safeguards before container loading:
        </p>
        <ol>
          <li>
            <strong>Strong-Light Surface, Edge &amp; Low-E Deletion Inspection:</strong> White-glove QC teams screen
            every tempered, laminated, and{" "}
            <Link href="/products/insulated-glass">insulated glass unit</Link> for edge chips, 10&ndash;15 mm soft-coat
            edge deletion, and dual silicone seal continuity.
          </li>
          <li>
            <strong>Anti-Moisture Export Crating:</strong> Interleaving paper (or cork pads for Low-E/IGU) between
            every pane, vapor-barrier plastic wrap with silica desiccant packs inside fumigation-free plywood crates,
            reinforced with steel strapping and corner guards (or welded steel A-frames for{" "}
            <Link href="/products/jumbo-glass">3.3 m x 15 m jumbo glass</Link>).
          </li>
          <li>
            <strong>Pre-Shipment Photo/Video &amp; Third-Party Witnessing:</strong> We share crate-by-crate tally
            photos, loading videos, and batch QC logs before balance payment&mdash;and welcome SGS, Intertek, or
            TUV inspectors on site in Wuhan.
          </li>
        </ol>

        <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start rounded-2xl border border-[#3A4250]/50 bg-[#1B212C] p-5">
          <div>
            <div className="overflow-hidden rounded-xl border border-white/10">
              <YouTubeEmbed
                videoId="qV2tcI5b4EY"
                title="Architectural Glass Surface, Edge & Low-E Deletion Inspection - Sincere Glass Wuhan"
                aspectRatio="16/9"
              />
              <VideoSchema
                videoId="qV2tcI5b4EY"
                name="Architectural Glass Surface, Edge & Low-E Deletion Inspection - Sincere Glass Wuhan"
                description="White-glove high-intensity flashlight QC inspection of dual-seal insulated glass edges and 10-15 mm Low-E edge deletion at Sincere Glass factory in Wuhan, China."
                uploadDate="2026-12-22"
                duration="PT14S"
              />
            </div>
            <p className="mt-2.5 text-xs font-semibold text-white">
              Flashlight Edge &amp; Low-E Seal QC (Wuhan, China)
            </p>
            <p className="mt-1 text-xs text-[#8B95A5]">
              Verifying 10-15 mm edge deletion and dual silicone seal integrity before export crating for Gulf heat.
            </p>
          </div>
          <div>
            <div className="overflow-hidden rounded-xl border border-white/10">
              <YouTubeEmbed
                videoId="W48ZuA9k2C8"
                title="Pre-Shipment Batch Order & A-Frame Verification - Sincere Glass Wuhan"
                aspectRatio="16/9"
              />
              <VideoSchema
                videoId="W48ZuA9k2C8"
                name="Pre-Shipment Batch Order & A-Frame Verification - Sincere Glass Wuhan"
                description="Sheet-by-sheet batch work-order verification on steel A-frames before export plywood crating at Sincere Glass factory in Wuhan, China."
                uploadDate="2026-12-22"
                duration="PT14S"
              />
            </div>
            <p className="mt-2.5 text-xs font-semibold text-white">
              A-Frame Batch Work-Order Verification (Wuhan, China)
            </p>
            <p className="mt-1 text-xs text-[#8B95A5]">
              Sheet-by-sheet dimensional tally matched against your packing list and SABER / CoO export manifest.
            </p>
          </div>
        </div>

        <div className="not-prose my-6 rounded-xl border border-white/10 bg-[#1B212C] p-4 flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative w-full sm:w-48 aspect-[16/9] shrink-0 overflow-hidden rounded-lg border border-white/10">
            <Image
              src="/images/equipment/tempering/1.webp"
              alt="Forced-convection architectural glass tempering furnace at Sincere Glass factory in Wuhan, China"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 192px"
            />
          </div>
          <div className="text-xs text-[#CBD5E1] space-y-1">
            <p className="font-bold text-white m-0">
              Direct Wuhan Dual-Factory Production Base (20,000 m&sup2;)
            </p>
            <p className="m-0">
              Forced-convection tempering furnaces for soft-coat Low-E, 3.3 m x 15 m jumbo autoclave, single-axis
              curved tempering (Rmin 500 mm), and automated argon IGU lines&mdash;all under one roof with 24-hour
              itemized FOB/CIF quotes.
            </p>
          </div>
        </div>

        <h2 id="faq">Middle East Glass Import, SABER &amp; Freight FAQ</h2>
        {/* SG-ART47-SEA-IMPORT-V1 */}
        <div className="not-prose my-6 rounded-xl border border-[#3A4250]/60 bg-[#181B22] p-4 text-sm text-[#C4CBD6]">
          <strong className="text-[#F2F0ED]">ASEAN Import Guide: </strong>
          Managing projects across both the Gulf and ASEAN? Compare our GCC SABER playbook with our <Link href="/blog/importing-architectural-glass-from-china-to-southeast-asia" className="font-semibold text-[#DAA745] underline underline-offset-2">China-to-Southeast Asia architectural glass import &amp; FORM E guide</Link>.
        </div>
        <FAQ items={faqItems} title="Importing Architectural Glass to UAE, Saudi Arabia, Qatar & Oman" />

        <RelatedProductsCards
          slugs={["low-e-glass", "insulated-glass", "laminated-glass", "jumbo-glass"]}
        />

        <LeadMagnetCTA articleSlug={SLUG} variant="footer" />
      </BlogArticleLayout>
    </>
  );
}
