import type { Metadata } from "next";
import Link from "next/link";
import BlogArticleLayout, {
  generateArticleMetadata,
  articleJsonLd,
  type TOCItem,
} from "@/components/blog/BlogArticleLayout";
import TLDRBox from "@/components/blog/TLDRBox";
import RelatedProductsCards from "@/components/blog/RelatedProductsCards";
import LeadMagnetCTA from "@/components/blog/LeadMagnetCTA";
import CostDisclaimer from "@/components/blog/CostDisclaimer";
import FAQ from "@/components/blog/blocks/FAQ";
import TechNote from "@/components/blog/blocks/TechNote";
import InlineQuoteCTA from "@/components/products/InlineQuoteCTA";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";
import SeaLandedCostCalculator from "@/components/blog/article-47/SeaLandedCostCalculator";
import AseanFormEFlowSVG from "@/components/blog/article-47/AseanFormEFlowSVG";
import TropicalGlassSpecMatrix from "@/components/blog/article-47/TropicalGlassSpecMatrix";
import { blogArticles } from "@/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";

const SLUG = "importing-architectural-glass-from-china-to-southeast-asia";
const article = blogArticles.find((a) => a.slug === SLUG)!;

export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`),
};

const toc: TOCItem[] = [
  { id: "asean-form-e-tariff-advantage", text: "The ASEAN FORM E Advantage: Cutting Import Duties to 0% from China", level: 2 },
  { id: "sea-landed-cost-calculator", text: "Interactive ASEAN Landed Cost & FORM E Savings Calculator (5 Ports)", level: 2 },
  { id: "form-e-clearance-workflow", text: "China-to-ASEAN Customs & FORM E Issuance Workflow (Avoiding Port Holds)", level: 2 },
  { id: "country-compliance-matrix", text: "Country-by-Country Rules: Singapore, Philippines, Thailand, Vietnam & Indonesia", level: 2 },
  { id: "tropical-monsoon-glass-spec", text: "Specifying Glass for Tropical Humidity, Typhoon Loads & High Solar Gain", level: 2 },
  { id: "anti-mold-export-crating", text: "Preventing Glass Stains at Sea: Anti-Mold Crating & Wuhan Factory QC", level: 2 },
  { id: "faq", text: "Southeast Asia Glass Import, FORM E & Tropical Spec FAQ", level: 2 },
];

const faqItems = [
  {
    q: "Does ASEAN FORM E really reduce architectural glass import duty from China to 0%?",
    a: "Yes. Under the ASEAN-China Free Trade Area (ACFTA), processed architectural glass under HS 7007 (tempered and laminated safety glass) and HS 7008 (insulated glass units) manufactured in China generally qualifies for 0% preferential import duty across ASEAN member states when accompanied by a valid original FORM E Certificate of Origin. Local VAT/GST/PPN (7% to 12%) still applies at customs.",
  },
  {
    q: "Is Sincere Glass (Wuhan, China) affiliated with Sincere Glass Sdn Bhd in Malaysia?",
    a: "No. Sincere Glass (sincereglass.com) is an independent architectural glass manufacturer operating a 20,000 m2 processing facility in Wuhan, Hubei, China (founded 2005). We export directly from China to Southeast Asia, the Middle East, and global markets, and are not affiliated with any similarly named local Malaysian company.",
  },
  {
    q: "What is the minimum order quantity (MOQ) and sea transit time to Southeast Asia?",
    a: "Our commercial MOQ for direct factory export from Wuhan, China is 100 m2 per configuration (typically consolidated or shipped in a 20ft GP container holding 380-700 m2 depending on glass thickness). Ocean transit takes 6-10 days to Ho Chi Minh City or Singapore, 8-12 days to Manila, 9-13 days to Laem Chabang (Bangkok), and 10-14 days to Jakarta.",
  },
  {
    q: "How do you prevent white haze or mold staining on glass shipped in tropical humidity?",
    a: "Tropical glass staining (alkaline corrosion) happens when condensation gets trapped between stacked sheets at sea. At our Wuhan factory, we apply anti-mold interleaving powder or neutral kraft paper (or cork pads for polished balustrades), wrap stacks in PE moisture barrier film, pack 500g silica/calcium chloride desiccants inside fumigation-free plywood crates, and line containers with desiccant poles.",
  },
  {
    q: "What certifications does your Wuhan factory provide for Singapore, Philippines, Thailand, or Indonesia?",
    a: "Our Wuhan factory holds China 3C (CCC) certification, Tier-1 float glass Mill Test Certificates (MTC), Heat-Soak Test (HST) logs, and batch QC reports, and we arrange China-ASEAN FORM E plus optional SGS, Intertek, or TUV third-party pre-shipment inspection. Destination-country national product marks (such as Philippines DTI BPS/ICC, Thailand TIS, Vietnam QCVN, or Indonesia SNI) are coordinated by the local importer of record with our technical test support.",
  },
  {
    q: "Why is 10-15 mm Low-E edge deletion mandatory for Southeast Asian IGU facades?",
    a: "Soft-coat double-silver Low-E coatings contain microscopic silver layers that oxidize rapidly in 80-90% tropical relative humidity if left exposed at the IGU perimeter. Removing 10-15 mm of coating around all four edges ensures the primary PIB butyl seal and secondary structural silicone bond directly to bare glass, preventing edge blackening and fogging.",
  },
  {
    q: "Can you supply jumbo glass panels over 6 meters to Southeast Asia?",
    a: "Yes. Our Wuhan tempering furnace and autoclave process jumbo flat and laminated glass up to 3.3 m x 15 m. Panels exceeding 2.4 m in height or 5.8 m in length are loaded onto welded steel A-frame racks inside 40ft Open-Top (40'OT) containers for overhead crane discharge at destination ports.",
  },
  {
    q: "Should I buy FOB China Port or CIF to Manila, Singapore, or Bangkok?",
    a: "Experienced importers with a trusted local customs broker often prefer FOB Shanghai/Wuhan to control destination terminal handling charges (THC). Contractors who want one bundled landed estimate up to the destination port prefer CIF. In either case, always confirm destination THC and demurrage free-time (aim for 14 days free detention) before vessel departure.",
  },
];

export default function ImportingGlassToSoutheastAsiaPage() {
  const jsonLd = articleJsonLd(article, faqItems);

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <BlogArticleLayout article={article} toc={toc}>
      <TLDRBox
        takeaways={[
          "ASEAN-China FORM E eliminates 5%-15% MFN import tariffs down to 0% on HS 7007 (tempered/laminated) and HS 7008 (IGU) shipments from Wuhan, China to the Philippines, Thailand, Vietnam, and Indonesia (Singapore is already 0% duty).",
          "2026 landed cost benchmark: a 20'GP container of tropical Double-Silver Low-E IGU ($36/m2 FOB Wuhan) lands at ~$43.5-$49.8/m2 across Singapore, Manila, Bangkok, Ho Chi Minh City, and Jakarta including ocean freight, FORM E, port clearance, and local VAT/GST.",
          "Tropical humidity (80-90% RH) is the #1 hidden killer: specify 10-15 mm Low-E edge deletion, SGP interlayers for coastal/typhoon zones, and anti-mold interleaving + desiccant crating to prevent alkaline white-haze staining at sea.",
          "Entity & compliance clarity: Sincere Glass (Wuhan, China) is a direct 20,000 m2 Chinese fabricator (up to 3.3m x 15m jumbo, MOQ 100 m2) providing China 3C, Tier-1 MTCs, FORM E, and optional SGS/Intertek/TUV witness testing (not affiliated with Malaysia's similarly named local company).",
        ]}
      />

      <div className="not-prose my-6">
        <InlineQuoteCTA
          variant="dark"
          product="Low-E Glass"
          text="Sourcing facade, typhoon laminated, or Low-E glass for an ASEAN project? Get a 24h FOB Wuhan or CIF quote with FORM E support."
          prefillMessage="Requesting 2026 FOB Wuhan / CIF Southeast Asia quote with ASEAN FORM E Certificate of Origin."
        />
      </div>

      {/* SECTION 1 */}
      <h2 id="asean-form-e-tariff-advantage">
        The ASEAN FORM E Advantage: Cutting Import Duties to 0% from China
      </h2>
      <p>
        <strong>ASEAN-China FORM E</strong> is defined as the official preferential Certificate of Origin issued under
        the ASEAN-China Free Trade Area (ACFTA) that reduces or eliminates import customs duties (typically down to{" "}
        <strong>0%</strong>) on qualifying Chinese-manufactured goods entering ASEAN member states. For commercial
        contractors, curtain-wall fabricators, and glass wholesalers in Southeast Asia, FORM E is the single largest
        margin lever when importing processed architectural glass directly from China.
      </p>
      <p>
        Without FORM E, customs authorities in the Philippines, Thailand, Vietnam, and Indonesia assess standard Most
        Favored Nation (MFN) tariffs of <strong>10% to 15%</strong> on CIF value for processed{" "}
        <Link href="/products/tempered-glass">tempered safety glass</Link> (HS 7007.19),{" "}
        <Link href="/products/laminated-glass">laminated safety glass</Link> (HS 7007.29), and{" "}
        <Link href="/products/insulated-glass">insulated glazing units</Link> (HS 7008.00). On a single USD 30,000
        container of solar-control <Link href="/products/low-e-glass">Low-E glass</Link>, presenting a clean FORM E
        certificate immediately saves <strong>USD 3,000 to USD 4,500 in customs duty</strong> - more than paying for the
        entire ocean freight leg from China. Official ACFTA tariff schedules and rules of origin are maintained on the{" "}
        <a
          href="https://atr.asean.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#DAA745] underline underline-offset-2"
        >
          ASEAN Trade Repository (ATR)
        </a>
        .
      </p>
      <p>
        <strong>Important entity distinction for ASEAN buyers:</strong>{" "}
        <strong>Sincere Glass (Wuhan, China)</strong> is an independent 20,000 m2 architectural glass processor located
        in Wuhan, Hubei, China (founded 2005, processing up to 3.3 m x 15 m{" "}
        <Link href="/products/jumbo-glass">jumbo glass panels</Link> and curved tempered glass down to Rmin 500 mm). We
        export directly from China to Southeast Asia and are not affiliated with any similarly named local Malaysian
        fabricator. If you are looking for our global step-by-step import fundamentals, see our{" "}
        <Link href="/blog/how-to-import-glass-from-china">global guide to importing glass from China</Link>, or if your
        firm also executes Gulf projects, review our{" "}
        <Link href="/blog/importing-architectural-glass-from-china-to-middle-east">
          Middle East GCC &amp; SABER glass import playbook
        </Link>
        .
      </p>

      {/* SECTION 2 */}
      <h2 id="sea-landed-cost-calculator">
        Interactive ASEAN Landed Cost &amp; FORM E Savings Calculator (5 Ports)
      </h2>
      <p>
        Because Southeast Asia sits only 6 to 14 sailing days from major Chinese export hubs (Shanghai, Ningbo, and
        Wuhan river-sea feeder routes), ocean freight represents a far smaller share of delivered cost than on Middle
        East or European lanes. The table below provides the full 2026 static SSR baseline across five major ASEAN
        ports for a standard 500 m2 shipment of 6+12A+6 tropical Double-Silver Low-E IGU ($36/m2 FOB Wuhan) in one 20ft
        GP container with FORM E applied.
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse border border-[#3A4250]/60">
          <caption className="text-left text-xs text-[#8B95A5] mb-2 font-medium">
            Table 1: 2026 Indicative ASEAN 5-Port Landed Cost Baseline (500 m2 Double-Silver Low-E IGU, 1x 20&apos;GP,
            FORM E 0% Duty). Source: Sincere Glass Wuhan factory data (2026). Data verified: 2026-12-28.
          </caption>
          <thead>
            <tr className="bg-[#1C1F26] text-[#DAA745] text-left">
              <th className="p-3 border border-[#3A4250]/60">Destination Port</th>
              <th className="p-3 border border-[#3A4250]/60">Est. 20&apos;GP / 40&apos;OT</th>
              <th className="p-3 border border-[#3A4250]/60">MFN vs. FORM E</th>
              <th className="p-3 border border-[#3A4250]/60">Local Tax</th>
              <th className="p-3 border border-[#3A4250]/60">Est. Landed Low-E IGU</th>
            </tr>
          </thead>
          <tbody className="text-[#F2F0ED]/90">
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Singapore (PSA / Tuas)</td>
              <td className="p-3 border border-[#3A4250]/50">$650 / $1,950</td>
              <td className="p-3 border border-[#3A4250]/50">0% / 0%</td>
              <td className="p-3 border border-[#3A4250]/50">9% GST</td>
              <td className="p-3 border border-[#3A4250]/50 font-semibold text-[#DAA745]">~$43.5 / m2</td>
            </tr>
            <tr className="bg-[#181B22]/60">
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Cat Lai (Ho Chi Minh City)</td>
              <td className="p-3 border border-[#3A4250]/50">$620 / $1,900</td>
              <td className="p-3 border border-[#3A4250]/50">15% -&gt; 0%</td>
              <td className="p-3 border border-[#3A4250]/50">8% VAT</td>
              <td className="p-3 border border-[#3A4250]/50 font-semibold text-[#DAA745]">~$43.3 / m2</td>
            </tr>
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Laem Chabang (Bangkok)</td>
              <td className="p-3 border border-[#3A4250]/50">$720 / $2,150</td>
              <td className="p-3 border border-[#3A4250]/50">10% -&gt; 0%</td>
              <td className="p-3 border border-[#3A4250]/50">7% VAT</td>
              <td className="p-3 border border-[#3A4250]/50 font-semibold text-[#DAA745]">~$43.2 / m2</td>
            </tr>
            <tr className="bg-[#181B22]/60">
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Manila (MICP / South)</td>
              <td className="p-3 border border-[#3A4250]/50">$780 / $2,250</td>
              <td className="p-3 border border-[#3A4250]/50">10% -&gt; 0%</td>
              <td className="p-3 border border-[#3A4250]/50">12% VAT</td>
              <td className="p-3 border border-[#3A4250]/50 font-semibold text-[#DAA745]">~$45.7 / m2</td>
            </tr>
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Tanjung Priok (Jakarta)</td>
              <td className="p-3 border border-[#3A4250]/50">$850 / $2,400</td>
              <td className="p-3 border border-[#3A4250]/50">10% -&gt; 0%</td>
              <td className="p-3 border border-[#3A4250]/50">11% PPN</td>
              <td className="p-3 border border-[#3A4250]/50 font-semibold text-[#DAA745]">~$45.6 / m2</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SeaLandedCostCalculator />

      <CostDisclaimer />

      <p>
        Need to verify exact crate count, payload tonnage, or laminated unit pricing before booking a container? Cross-check
        your glazing schedule with our{" "}
        <Link href="/tools/glass-container-load-calculator">glass container load calculator</Link>, our{" "}
        <Link href="/tools/glass-weight-calculator">glass weight &amp; rigging calculator</Link>, and our{" "}
        <Link href="/blog/laminated-glass-cost">2026 laminated glass cost breakdown</Link>.
      </p>

      {/* SECTION 3 */}
      <h2 id="form-e-clearance-workflow">
        China-to-ASEAN Customs &amp; FORM E Issuance Workflow (Avoiding Port Holds)
      </h2>
      <p>
        Most Southeast Asian port demurrage charges happen not because of the glass itself, but because of preventable
        document mismatches on the FORM E certificate. Below is the complete 5-stage static summary of how Sincere Glass
        (Wuhan, China) coordinates China-to-ASEAN clearance with your local customs broker:
      </p>
      <ul>
        <li>
          <strong>Stage 1 - HS Code &amp; Local Mark Lock (Day 1-3):</strong> Confirm the exact 8-digit destination HS
          code (7007.19 tempered, 7007.29 laminated, 7008.00 IGU) and verify local importer requirements (Singapore BCA,
          Philippines BPS/ICC, Thailand TIS, Vietnam QCVN, Indonesia SNI) before cutting begins.
        </li>
        <li>
          <strong>Stage 2 - Wuhan Fabrication &amp; Anti-Mold Packing (Day 4-22):</strong> Complete forced-convection
          tempering, lamination, or dual-seal IGU assembly with China 3C, Tier-1 float MTCs, optional SGS/Intertek/TUV
          inspection, and desiccant-protected plywood crating.
        </li>
        <li>
          <strong>Stage 3 - Vessel Booking &amp; Draft Document Audit (3-5 Days Pre-Sailing):</strong> Match consignee
          legal name, crate count, gross/net weight, and HS codes word-for-word across Commercial Invoice, Packing List,
          and draft Bill of Lading.
        </li>
        <li>
          <strong>Stage 4 - FORM E Issuance (On or Within 3 Days of Sailing):</strong> Apply for original China-ASEAN
          FORM E through China Customs / CCPIT (meeting the &gt;=40% Chinese regional value content rule) and dispatch via
          express courier or ASEAN Single Window e-FORM E.
        </li>
        <li>
          <strong>Stage 5 - Destination 0% Duty Filing &amp; Crane Discharge (Arrival + 2-5 Days):</strong> Broker files
          FORM E for 0% ACFTA duty, settles local VAT/GST/PPN, and discharges 1.5-2.5 MT crates with a heavy forklift or
          overhead crane.
        </li>
      </ul>

      <AseanFormEFlowSVG />

      <TechNote type="warning" title="Three FORM E Errors That Trigger Immediate ASEAN Customs Rejection">
        (1) HS code discrepancy between the FORM E Box 7 and the destination import declaration; (2) Third-party
        invoicing (e.g., trading company in Hong Kong or Singapore) without ticking Box 13 &quot;Third Party
        Invoicing&quot; and naming the Wuhan manufacturer; (3) Gross weight mismatch between the Bill of Lading and
        Packing List. Always review our draft FORM E PDF before we submit it to China Customs.
      </TechNote>

      {/* SECTION 4 */}
      <h2 id="country-compliance-matrix">
        Country-by-Country Rules: Singapore, Philippines, Thailand, Vietnam &amp; Indonesia
      </h2>
      <p>
        While FORM E harmonizes tariffs across ASEAN, <strong>product safety compliance and building-code approvals remain strictly national</strong>.
        At Sincere Glass (Wuhan, China), we keep compliance boundaries 100% transparent before deposit: our factory
        provides <strong>China 3C (CCC), Tier-1 float Mill Test Certificates (MTC), Heat-Soak Test (HST) logs, batch QC
        reports, and on-site SGS / Intertek / TUV third-party witness testing</strong>, while destination-country
        statutory marks or importer licenses are managed by the local importer of record.
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse border border-[#3A4250]/60">
          <caption className="text-left text-xs text-[#8B95A5] mb-2 font-medium">
            Table 2: ASEAN Destination Compliance &amp; Importer Coordination Matrix (2026). Source: Sincere Glass Wuhan
            factory data (2026). Data verified: 2026-12-28.
          </caption>
          <thead>
            <tr className="bg-[#1C1F26] text-[#DAA745] text-left">
              <th className="p-3 border border-[#3A4250]/60">Country</th>
              <th className="p-3 border border-[#3A4250]/60">Key Local Body / Code</th>
              <th className="p-3 border border-[#3A4250]/60">What Wuhan Factory Supplies</th>
              <th className="p-3 border border-[#3A4250]/60">What Local Importer Coordinates</th>
            </tr>
          </thead>
          <tbody className="text-[#F2F0ED]/90">
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Singapore</td>
              <td className="p-3 border border-[#3A4250]/50">BCA / SS 341 / Green Mark</td>
              <td className="p-3 border border-[#3A4250]/50">MTC, HST reports, optical/thermal datasheets, optional TUV/SGS witness test</td>
              <td className="p-3 border border-[#3A4250]/50">PE structural submission, facade mockup / Green Mark thermal approval, 9% GST</td>
            </tr>
            <tr className="bg-[#181B22]/60">
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Philippines</td>
              <td className="p-3 border border-[#3A4250]/50">DTI BPS / ICC / NSCP Wind</td>
              <td className="p-3 border border-[#3A4250]/50">Original FORM E, 3C, MTC, batch QC &amp; test samples for local verification</td>
              <td className="p-3 border border-[#3A4250]/50">Import Commodity Clearance (ICC) or exemption where applicable, 12% VAT</td>
            </tr>
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Thailand</td>
              <td className="p-3 border border-[#3A4250]/50">TISI (TIS) / TREES</td>
              <td className="p-3 border border-[#3A4250]/50">Original FORM E, 3C, MTC, Low-E spectral data, SGS/Intertek inspection</td>
              <td className="p-3 border border-[#3A4250]/50">Verify TIS scope per HS code with broker prior to shipment, 7% VAT</td>
            </tr>
            <tr className="bg-[#181B22]/60">
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Vietnam</td>
              <td className="p-3 border border-[#3A4250]/50">MOC / QCVN 16:2023/BXD</td>
              <td className="p-3 border border-[#3A4250]/50">Original FORM E, 3C, MTC, test specimens &amp; batch QC dossiers</td>
              <td className="p-3 border border-[#3A4250]/50">QCVN conformity declaration &amp; local lab sample check at Cat Lai / Hai Phong, 8% VAT</td>
            </tr>
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Indonesia</td>
              <td className="p-3 border border-[#3A4250]/50">BSN (SNI) / Kemendag LS</td>
              <td className="p-3 border border-[#3A4250]/50">Original FORM E, 3C, MTC, pre-shipment survey access in Wuhan</td>
              <td className="p-3 border border-[#3A4250]/50">API-U/API-P import license, SNI applicability &amp; Surveyor Indonesia (LS) booking, 11% PPN</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 5 */}
      <h2 id="tropical-monsoon-glass-spec">
        Specifying Glass for Tropical Humidity, Typhoon Loads &amp; High Solar Gain
      </h2>
      <p>
        Unlike European heating-dominated climates, Southeast Asian commercial glazing must fight three simultaneous
        stressors: year-round <strong>80-90% relative humidity</strong>, relentless <strong>equatorial solar heat gain</strong>,
        and <strong>cyclonic typhoon wind loads</strong> in coastal Philippines and Vietnam.
      </p>
      <p>
        <strong>Low-E edge deletion</strong> is defined as the mechanical grinding removal of 10 to 15 mm of soft-coat
        sputtered silver coating along all four perimeter edges of a glass lite prior to IGU sealing. In tropical
        climates, skipping edge deletion allows moisture vapor to wick into the silver layer, causing black perimeter
        oxidation and structural seal failure within 2 to 4 years. Every temperable soft-coat Low-E IGU leaving our
        Wuhan lines undergoes automated edge deletion and{" "}
        <a
          href="https://www.astm.org/c1048-18.html"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#DAA745] underline underline-offset-2"
        >
          ASTM C1048
        </a>{" "}
        forced-convection tempering - detailed further in our{" "}
        <Link href="/blog/tempered-low-e-glass">tempered Low-E glass engineering guide</Link>. For typhoon facades and
        exposed coastal balustrades, specify{" "}
        <a
          href="https://www.astm.org/c1172-19.html"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#DAA745] underline underline-offset-2"
        >
          ASTM C1172
        </a>{" "}
        laminated safety glass with SGP ionoplast interlayers for superior edge moisture resistance and stiffness.
      </p>

      <p>
        <strong>Full 4-Scenario Static Baseline (2026 FOB Wuhan):</strong>
      </p>
      <ul>
        <li>
          <strong>Tropical High-Rise Facade (Singapore / Bangkok / Jakarta):</strong> 8mm FT Double-Silver Low-E (#2) +
          12mm Argon Warm-Edge + 8mm FT Clear (SHGC 0.24-0.30, VLT 45-55%, 12mm edge deletion)  -  indicative{" "}
          <strong>$34-$48/m2 FOB Wuhan</strong>.
        </li>
        <li>
          <strong>Coastal Typhoon Zone (Manila / Cebu / Da Nang):</strong> 8mm FT + 1.52mm SGP + 8mm FT Laminated or
          laminated Low-E IGU (5x stiffer than PVB at 40 C, exposed-edge resistant)  -  indicative{" "}
          <strong>$48-$92/m2 FOB Wuhan</strong>.
        </li>
        <li>
          <strong>Coastal Resort &amp; Balustrade (Phuket / Bali / Sentosa):</strong> 8mm + 1.52mm SGP + 8mm{" "}
          <Link href="/products/low-iron-glass">Low-Iron</Link> Tempered Laminated with polished edges and cork-pad
          packing  -  indicative <strong>$55-$85/m2 FOB Wuhan</strong>.
        </li>
        <li>
          <strong>3.3 m x 15 m Jumbo Podium Lobby:</strong> 10+1.52SGP+10+1.52SGP+10 Low-Iron Triple Laminated shipped
          on welded steel A-frames in 40&apos; Open-Top containers  -  indicative <strong>$95-$165/m2 FOB Wuhan</strong>.
        </li>
      </ul>

      <TropicalGlassSpecMatrix />

      {/* SECTION 6 */}
      <h2 id="anti-mold-export-crating">
        Preventing Glass Stains at Sea: Anti-Mold Crating &amp; Wuhan Factory QC
      </h2>
      <p>
        <strong>Tropical glass staining (alkaline white haze)</strong> is defined as irreversible chemical corrosion on
        stacked glass surfaces caused when trapped sea-freight condensation leaches sodium ions out of the glass
        surface, forming an alkaline film that etches permanent cloudy marks. Once a container sits in a 40 C port yard
        in Manila or Jakarta for a week, poorly packed glass can be ruined before it ever reaches the jobsite.
      </p>
      <p>
        To eliminate sea-freight moisture claims and loading damage (covered in depth in our{" "}
        <Link href="/blog/glass-shipping-container-loading-guide">glass shipping container loading guide</Link>), our
        Wuhan factory enforces a four-layer tropical packing protocol: (1) automated interleaving powder or neutral
        anti-mold kraft paper between every sheet (cork pads for polished railings); (2) sealed PE vapor-barrier wrap
        around each glass block; (3) six to eight 500g silica/calcium chloride desiccant packs inside every
        fumigation-free plywood crate; and (4) steel-strapped A-frame blocking with crate-by-crate photo logs sent prior
        to balance payment.
      </p>

      <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#3A4250]/50 bg-[#181B22] p-4">
          <YouTubeEmbed
            videoId="qV2tcI5b4EY"
            title="Wuhan Factory QC: Gloved Raking-Light Inspection of Low-E Edge Deletion and Dual-Seal Continuity"
            aspectRatio="16/9"
          />
          <VideoSchema
            videoId="qV2tcI5b4EY"
            name="Wuhan Factory QC: Low-E Edge Deletion and Dual-Seal Inspection"
            description="14-second Wuhan factory quality control inspection verifying 10-15mm Low-E perimeter edge deletion and dual-seal integrity before export crating to Southeast Asia."
            uploadDate="2026-12-21"
            duration="PT14S"
          />
          <p className="text-xs text-[#8B95A5] mt-3 m-0">
            <strong className="text-[#F2F0ED]">Wuhan QC Clip 1:</strong> High-intensity raking-light check verifying
            10-15 mm Low-E edge deletion and dual-seal continuity for tropical humidity resistance.
          </p>
        </div>

        <div className="rounded-xl border border-[#3A4250]/50 bg-[#181B22] p-4">
          <YouTubeEmbed
            videoId="W48ZuA9k2C8"
            title="Wuhan Factory QC: Sheet-by-Sheet A-Frame Batch Tally Before Export Crating"
            aspectRatio="16/9"
          />
          <VideoSchema
            videoId="W48ZuA9k2C8"
            name="Wuhan Factory QC: Sheet-by-Sheet A-Frame Batch Tally"
            description="14-second Wuhan factory batch verification matching finished architectural glass panels against the CAD glazing schedule and export packing list prior to plywood crating."
            uploadDate="2026-12-21"
            duration="PT14S"
          />
          <p className="text-xs text-[#8B95A5] mt-3 m-0">
            <strong className="text-[#F2F0ED]">Wuhan QC Clip 2:</strong> Sheet-by-sheet A-frame work-order tally before
            nailing export plywood crates shut - zero missing pieces at destination port.
          </p>
        </div>
      </div>

      <LeadMagnetCTA
        articleSlug={SLUG}
        title="Download the 2026 ASEAN Glass Import & FORM E Checklist (PDF)"
        description="Get our Wuhan factory's 1-page HS code sheet, FORM E Box-by-Box audit guide, and tropical anti-mold crating spec."
      />

      <h2 id="faq">Southeast Asia Glass Import, FORM E &amp; Tropical Spec FAQ</h2>
      <FAQ items={faqItems} />

      <div className="not-prose my-8">
        <InlineQuoteCTA
          variant="dark"
          product="Insulated Glass"
          text="Send your glazing schedule or CAD dimensions for a 24-hour FOB Wuhan or CIF ASEAN quotation."
          prefillMessage="Requesting 24h FOB Wuhan / CIF Southeast Asia quote (with ASEAN FORM E support)."
        />
      </div>

      <RelatedProductsCards
        slugs={["low-e-glass", "laminated-glass", "jumbo-glass"]}
        heading="Architectural Glass Lines Built for ASEAN Projects (Wuhan, China)"
      />
    </BlogArticleLayout>
    </>
  );
}
