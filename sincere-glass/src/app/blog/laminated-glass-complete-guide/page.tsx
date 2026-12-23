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
import ClusterHub from "@/components/blog/ClusterHub";
import FAQ from "@/components/blog/blocks/FAQ";
import TechNote from "@/components/blog/blocks/TechNote";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";
import LaminatedGlassSelector from "@/components/blog/article-45/LaminatedGlassSelector";
import LaminatedAnatomySVG from "@/components/blog/article-45/LaminatedAnatomySVG";
import LaminatedInterlayerMatrix from "@/components/blog/article-45/LaminatedInterlayerMatrix";
import { blogArticles } from "@/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";

const SLUG = "laminated-glass-complete-guide";
const article = blogArticles.find((a) => a.slug === SLUG)!;

export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`),
};

const toc: TOCItem[] = [
  { id: "what-laminated-glass-does", text: "What Architectural Laminated Glass Actually Does (and Why Codes Mandate It)", level: 2 },
  { id: "interlayer-anatomy", text: "Inside the Sandwich: Glass Plies & Interlayer Anatomy (PVB, Acoustic PVB, SGP, EVA)", level: 2 },
  { id: "interactive-configurator", text: "Interactive Laminated Glass Spec & Interlayer Configurator", level: 2 },
  { id: "climate-and-edge-selection", text: "Selecting the Right Interlayer by Climate, Load & Edge Exposure", level: 2 },
  { id: "standards-and-hybrids", text: "Safety Standards, Post-Breakage Retention & When to Combine with IGU or Jumbo", level: 2 },
  { id: "wuhan-autoclave-qc", text: "Wuhan Cleanroom & 3.3 m x 15 m Autoclave Production: QC, Packing & Compliance", level: 2 },
  { id: "faq", text: "Laminated Glass Specification, Testing & Export FAQ", level: 2 },
];

const faqItems = [
  {
    q: "When do building codes strictly require laminated glass instead of monolithic tempered glass?",
    a: "Under IBC 2024 Sec 2405/2407, EN 14449, and China GB 15763.3, laminated safety glass is mandatory wherever broken glass could fall onto occupants or leave an unprotected opening: overhead skylights, canopies, sloped glazing, frameless balustrades without a top rail, glass floors, and high-wind hurricane or blast facades.",
  },
  {
    q: "Should I specify tempered laminated (FT+FT) or heat-strengthened laminated (HS+HS)?",
    a: "For 4-side framed skylights and high-rise curtain walls, heat-strengthened laminated (HS+HS) is often preferred because HS glass breaks into larger interlocking shards that stay stiff inside the frame after breakage, whereas fully tempered (FT+FT) dices into small granules that can sag like a wet blanket unless bonded with SGP ionoplast. Use FT+FT + SGP for frameless balustrades, spider walls, and high impact zones.",
  },
  {
    q: "How do I prevent edge delamination in humid Southeast Asia or Middle East coastal projects?",
    a: "Edge delamination happens when moisture or incompatible silicone sealants contact exposed PVB. Always verify silicone compatibility (neutral-cure oxime or alkoxy verified by the sealant maker), keep weep holes open inside glazing pockets, or upgrade to SGP structural ionoplast whenever edges are exposed outdoors.",
  },
  {
    q: "What is the maximum laminated glass size Sincere Glass can manufacture in Wuhan?",
    a: "In our 20,000 m2 Wuhan facility, our temperature- and humidity-controlled cleanroom and jumbo high-pressure autoclave (140 deg C / 12 bar) process flat laminated glass up to 3,300 mm x 15,000 mm across PVB, acoustic PVB, and SGP multi-ply structural fins.",
  },
  {
    q: "What is the typical MOQ, lead time, and 2026 FOB Wuhan price range for laminated glass?",
    a: "Standard MOQ is 100 m2 for common PVB configurations (6.38 mm to 21.52 mm) and 200 m2 for SGP structural or oversized jumbo runs. Typical 2026 FOB Wuhan reference pricing runs $28-$55/m2 for standard PVB (10+1.52PVB+10 at ~$46-$55/m2) and $64-$135/m2 for SGP structural builds, with lead times of 10-18 working days (standard) and 18-25 working days (SGP / jumbo).",
  },
  {
    q: "What certifications and export inspection documents do you supply for international orders?",
    a: "All architectural laminated glass produced in our Wuhan plant carries China 3C (CCC) mandatory certification under GB 15763.3-2009, backed by Tier-1 float Mill Test Certificates (CSG / Xinyi) and batch QC inspection reports. On request, we arrange third-party witness inspection or laboratory testing via CNAS, SGS, Intertek, or TUV, plus ASEAN FORM E and Saudi SABER export documentation.",
  },
];

export default function LaminatedGlassCompleteGuidePage() {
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
          <strong>Laminated glass</strong> is a permanent architectural safety composite made by bonding
          two or more glass plies around a tough polymer interlayer&mdash;typically PVB, acoustic PVB, or
          SGP ionoplast&mdash;under heat and pressure inside an autoclave. Unlike monolithic tempered glass,
          which shatters out of its frame on impact, <Link href="/products/laminated-glass">laminated safety glass</Link>{" "}
          locks broken fragments to the interlayer so the panel remains a physical barrier against fall-through,
          forced entry, wind pressure, and UV damage.
        </p>

        <div className="not-prose my-6 rounded-xl border-l-4 border-[#DAA745] bg-[#1B212C] p-5 text-sm text-[#CBD5E1]">
          <p className="font-bold text-white m-0 mb-1.5">
            Direct Specification Rule (2026 Architectural Baseline)
          </p>
          <p className="m-0 leading-relaxed">
            If glazing is <strong>overhead, above ground level without a solid backing, or exposed to high wind/security risk</strong>,
            then specify <strong>laminated glass</strong>. Use <strong>standard PVB (0.76-1.52 mm)</strong> for 4-side framed commercial facades
            and interiors; upgrade to <strong>Acoustic PVB</strong> when targeting STC 39-45 traffic/airport noise reduction; and lock{" "}
            <strong>SGP structural ionoplast (1.52-2.28 mm)</strong> whenever edges are exposed outdoors, panels exceed 3.6 m on our{" "}
            <Link href="/products/jumbo-glass" className="text-[#DAA745] underline">3.3 m x 15 m jumbo line</Link>, or post-breakage rigidity is required.
          </p>
        </div>

        <TLDRBox
          takeaways={[
            "Post-breakage safety: Laminated glass holds fragments in place after impact, blocks 99% of UV radiation, and cuts airborne noise by 3-7 dB over monolithic glass.",
            "Interlayer drives performance: PVB wins on framed cost ($28-$55/m2 FOB Wuhan); Acoustic PVB targets STC 39-45; SGP delivers 5x stiffness and moisture resistance for exposed outdoor edges.",
            "Tempering rule for laminated: Tempered laminated (FT+FT) needs at least 1.52 mm interlayer to absorb roller-wave flatness tolerances; heat-strengthened (HS+HS) retains better post-breakage rigidity in 4-side frames.",
            "Wuhan factory capability: Our 20,000 m2 plant runs a humidity-controlled cleanroom and a 3.3 m x 15 m high-pressure autoclave (140 deg C / 12 bar), with 100 m2 standard MOQ and 10-25 day lead times.",
            "Regional export readiness: China 3C (GB 15763.3) + Tier-1 float MTC + batch QC reports come standard, with optional CNAS/SGS/Intertek/TUV witness inspection, ASEAN FORM E, and Saudi SABER docs.",
          ]}
        />

        <h2 id="what-laminated-glass-does">
          What Architectural Laminated Glass Actually Does (and Why Codes Mandate It)
        </h2>
        {/* SG-ART45-GROK-POLISH-V1 */}
<p>
  Building codes worldwide&mdash;including the{" "}
  <a href="https://codes.iccsafe.org/content/IBC2024P1/chapter-24-glass-and-glazing" target="_blank" rel="noopener noreferrer">ICC International Building Code (IBC) Chapter 24</a>{" "}
  and{" "}
  <a href="https://www.astm.org/c1172-19.html" target="_blank" rel="noopener noreferrer">ASTM C1172 Standard Specification for Laminated Architectural Flat Glass</a>{" "}
  (alongside EN 14449 and China GB 15763.3)&mdash;define laminated architectural flat glass as two or more lites permanently bonded by a plastic interlayer that passes boil, impact, and edge-stability testing.
</p>
        <p>
          Most commercial glazing failures do not happen because glass lacked static strength&mdash;they happen
          because a single point impact, nickel sulfide inclusion, or thermal edge crack turned a monolithic pane
          into falling debris. Understanding the structural split between{" "}
          <Link href="/blog/tempered-glass-vs-laminated-glass">tempered glass vs. laminated glass</Link> is the
          first step in every code-compliant facade schedule.
        </p>
        <p>
          Laminated glass solves four simultaneous building-envelope problems that monolithic glass cannot address alone:
        </p>
        <ul>
          <li>
            <strong>Overhead &amp; Fall-Through Retention:</strong> When bonded to PVB or SGP, cracked glass remains
            anchored in the glazing pocket or spider fittings long enough for controlled replacement rather than
            raining onto a lobby or sidewalk.
          </li>
          <li>
            <strong>Acoustic Coincidence-Dip Damping:</strong> Monolithic glass rings at 1,600-3,150 Hz (human speech
            and highway tire roar). A viscoelastic interlayer converts sound energy into negligible shear heat&mdash;explored
            in full inside our <Link href="/blog/acoustic-laminated-glass-guide">acoustic laminated glass STC/OITC guide</Link>.
          </li>
          <li>
            <strong>99% UV Filtration:</strong> Standard 0.76 mm PVB and SGP interlayers block over 99% of UV rays
            between 280 and 380 nm, protecting hotel interiors, retail merchandise, and hardwood floors from fading.
          </li>
          <li>
            <strong>Forced-Entry &amp; Blast Delay:</strong> Multi-ply laminated stacks absorb repeated blunt or windborne
            debris strikes without creating a pass-through opening.
          </li>
        </ul>

        <h2 id="interlayer-anatomy">
          Inside the Sandwich: Glass Plies &amp; Interlayer Anatomy (PVB, Acoustic PVB, SGP, EVA)
        </h2>
        <p>
          An architectural laminated unit is defined by two independent choices: the <strong>glass plies</strong>{" "}
          (annealed, heat-strengthened, or fully tempered; clear, tinted, low-iron, or Low-E coated) and the{" "}
          <strong>polymer interlayer</strong> that bonds them. Use the cross-section explorer below to inspect
          how each interlayer alters post-breakage stiffness, sound damping, and exposed-edge weatherability.
        </p>

        <p className="text-sm text-[#CBD5E1]">
          <strong>Static interlayer definitions (SSR baseline, Sincere Glass Wuhan factory data, 2026):</strong>{' '}
          <strong>PVB (Polyvinyl Butyral)</strong> is defined as a flexible thermoplastic interlayer (0.38-2.28 mm) that blocks 99% UV and delivers baseline 1x stiffness for 4-side framed glazing.{' '}
          <strong>Acoustic PVB</strong> is a 3-layer viscoelastic polymer film engineered to damp 1,600-3,150 Hz noise to STC 39-44.{' '}
          <strong>SGP (SentryGlas-grade structural ionoplast)</strong> is defined as a rigid ionomer interlayer roughly 5x stiffer and 100x harder than PVB, providing moisture resistance for exposed outdoor edges and upright post-breakage retention in canopies, balustrades, and 3.3 m x 15 m structural fins.
        </p>

        <LaminatedAnatomySVG />

        <p>
          A critical engineering rule often missed by first-time buyers: <strong>two 5 mm glass plies bonded with PVB
          (10.76 mm nominal) are NOT as stiff as a single 10 mm monolithic lite</strong> under sustained wind or floor
          loads, because PVB creeps at warm temperatures (30-50&deg;C in Middle East and Southeast Asia facades). For
          exact effective-thickness math and standard code designations from 6.38 mm to 21.52 mm+, consult our{" "}
          <Link href="/blog/laminated-glass-thickness">laminated glass thickness and PVB vs. EVA engineering guide</Link>.
        </p>
        <p>
          If you are evaluating how autoclave bonding creates optical clarity without bubbles or haze, our plant
          walkthrough in <Link href="/blog/how-is-laminated-glass-made">how laminated glass is made</Link> details
          the cleanroom layup, nip-roller de-airing, and 140&deg;C / 12 bar autoclave cycle step by step.
        </p>

        <h2 id="interactive-configurator">
          Interactive Laminated Glass Spec &amp; Interlayer Configurator
        </h2>
        <p>
          <strong>Methodology:</strong> Choose your building application zone, destination climate, panel dimensions
          (up to our 3,300 x 15,000 mm Wuhan autoclave envelope), and whether the laminate edge will sit exposed
          outdoors. The configurator calculates single-panel weight (2.5 kg/m&sup2;/mm for glass plus interlayer mass),
          checks 40&apos;HQ vs. 40&apos; Open-Top container thresholds, flags exposed-edge SGP upgrades, and estimates
          2026 FOB Wuhan reference pricing before pre-filling your factory quote.
        </p>

        <div className="not-prose my-5 rounded-xl border border-[#3A4250]/50 bg-[#151A23] p-4 text-xs text-[#CBD5E1]">
          <p className="font-semibold text-white m-0 mb-2">
            Default 2026 Spec &amp; FOB Wuhan Baseline Across All 5 Zones (Static SSR Summary &mdash; Source: Sincere Glass Wuhan Factory Data, Verified 2026-12-22):
          </p>
          <ul className="m-0 pl-4 space-y-1 list-disc">
            <li><strong>High-Rise Curtain Wall:</strong> Standard PVB (8T + 1.52 PVB + 8T or HS+HS), ~41.6 kg/m2, ref. $40-$54/m2 FOB Wuhan.</li>
            <li><strong>Overhead Skylight / Canopy:</strong> SGP Structural (10T + 1.52 SGP + 10T), ~51.5 kg/m2, ref. $72-$98/m2 FOB Wuhan (mandatory post-breakage retention).</li>
            <li><strong>Frameless Outdoor Balustrade (Exposed Edge):</strong> SGP Structural (8T + 1.52 SGP + 8T), ~41.5 kg/m2, ref. $64-$88/m2 FOB Wuhan (prevents humid-climate edge blistering).</li>
            <li><strong>Airport / Highway Acoustic Facade:</strong> Acoustic PVB (6T + 0.76 Acoustic PVB + 8T asymmetric), ~35.8 kg/m2, STC 39-42, ref. $38-$52/m2 FOB Wuhan.</li>
            <li><strong>Jumbo Commercial Lobby (&gt;3.6 m):</strong> SGP Structural (12T + 1.52 SGP + 12T / 3-ply fins), ~61.5 kg/m2, ref. $88-$145/m2 FOB Wuhan (3.3 m x 15 m autoclave + 40&apos; Open-Top steel A-frame).</li>
          </ul>
        </div>

        <LaminatedGlassSelector />

        <CostDisclaimer />

        <LeadMagnetCTA articleSlug={SLUG} variant="inline" />

        <h2 id="climate-and-edge-selection">
          Selecting the Right Interlayer by Climate, Load &amp; Edge Exposure
        </h2>
        <p>
          Across projects in the <strong>Middle East (Dubai, Riyadh, Doha)</strong>,{" "}
          <strong>Southeast Asia (Singapore, Manila, Jakarta)</strong>, and <strong>Latin America</strong>, the most
          expensive specification mistake is putting standard PVB in an exposed exterior balustrade or humid tropical
          canopy where rainwater wicks into the edge. Filter the B2B matrix below by project priority to lock the
          right interlayer before issuing an RFQ.
        </p>

        <LaminatedInterlayerMatrix />

        <p>
          Need a line-by-line cost breakdown comparing SGP&apos;s 50-80% interlayer premium against thinner glass
          savings, or calculating landed freight to Jebel Ali, Singapore, or Manzanillo? Go deeper in our{" "}
          <Link href="/blog/sgp-vs-pvb-interlayer-cost">SGP vs. PVB interlayer cost analysis</Link> and{" "}
          <Link href="/blog/laminated-glass-cost">2026 laminated glass FOB &amp; landed cost guide</Link>.
        </p>

        <TechNote type="warning" title="Minimum Interlayer Gauge Rule for Tempered Laminated Glass">
          Never specify 0.38 mm or 0.76 mm PVB between two fully tempered (FT) glass plies&mdash;especially on panels
          longer than 1,500 mm. Tempering introduces subtle roller wave and edge lift (0.10-0.20 mm). In our Wuhan
          autoclave, we mandate at least <strong>1.52 mm PVB or SGP</strong> between tempered plies (and 2.28 mm+ for
          curved tempered laminated or jumbo panels) so the polymer flows completely into micro-gaps with zero
          post-autoclave air bubbles.
        </TechNote>

        <h2 id="standards-and-hybrids">
          Safety Standards, Post-Breakage Retention &amp; When to Combine with IGU or Jumbo
        </h2>
        <p>
          Laminated glass rarely works alone on modern commercial envelopes. Specifiers routinely combine it with
          three adjacent architectures:
        </p>
        <ul>
          <li>
            <strong>Laminated Insulated Glass (Laminated IGU):</strong> Laminated glass alone has almost the same
            thermal U-value as monolithic glass (~5.5 W/m&sup2;K). For air-conditioned towers in GCC or tropical Asia,
            pair an outboard <Link href="/products/low-e-glass">soft-coat Low-E lite</Link> with a 12-16 mm argon
            cavity and an inboard laminated safety lite. See{" "}
            <Link href="/blog/insulated-glass-vs-laminated-glass">insulated glass vs. laminated glass</Link> for full
            hybrid build-ups.
          </li>
          <li>
            <strong>Jumbo Laminated Panels (Up to 3.3 m x 15 m):</strong> Double-height hotel lobbies, airports, and
            flagship malls eliminate horizontal transoms using 6-12 m tall SGP laminated units and 3-ply structural
            glass fins. Explore freight container rules and Open-Top welded steel A-frame crating on our{" "}
            <Link href="/products/jumbo-glass">Jumbo Architectural Glass (3.3 m x 15 m)</Link> product page.
          </li>
          <li>
            <strong>Curved Laminated Safety Glass:</strong> Cylindrical observation elevators, spiral stair balustrades,
            and rounded podium corners combine matched-radius bending-tempering with thick PVB/SGP autoclaving&mdash;covered
            in our <Link href="/blog/curved-laminated-glass-guide">curved laminated glass specification guide</Link>.
          </li>
        </ul>

        <div className="not-prose my-6">
          <InlineQuoteCTA
            variant="dark"
            product="Laminated Glass"
            text="Comparing PVB vs. SGP or sizing a laminated IGU / jumbo lobby schedule? Send your drawings to our Wuhan plant for a 24-hour FOB quote."
            prefillMessage="Requesting 24h FOB Wuhan quote and interlayer review for architectural laminated glass."
          />
        </div>

        <h2 id="wuhan-autoclave-qc">
          Wuhan Cleanroom &amp; 3.3 m x 15 m Autoclave Production: QC, Packing &amp; Compliance
        </h2>
        <p>
          Interlayer defects&mdash;moisture bubbles, milky edges, and trapped lint&mdash;start long before glass
          reaches the autoclave. In our 20,000 m&sup2; facility in <strong>Wuhan, China</strong>, every laminated
          order runs through a temperature- and humidity-controlled cleanroom (strictly maintaining 18-22&deg;C and
          20-28% RH so PVB moisture stays at 0.35-0.45%), followed by vacuum pre-pressing and a computer-logged
          140&deg;C / 12 bar autoclave cycle.
        </p>

        <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start rounded-2xl border border-[#3A4250]/50 bg-[#1B212C] p-5">
          <div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-white/10">
              <Image
                src="/images/equipment/laminating/1.webp"
                alt="High-pressure architectural glass laminating autoclave line at Sincere Glass factory in Wuhan, China"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <p className="mt-2.5 text-xs font-semibold text-white">
              Wuhan Cleanroom &amp; 3.3 m x 15 m Autoclave Line
            </p>
            <p className="mt-1 text-xs text-[#8B95A5]">
              In-house dry lamination for standard PVB, acoustic PVB, and multi-ply SGP structural glass up to 3,300 x 15,000 mm.
            </p>
          </div>
          <div>
            <div className="overflow-hidden rounded-xl border border-white/10">
              <YouTubeEmbed
                videoId="inNYYEAnWOo"
                title="Laminated Glass Autoclave Production Line - Sincere Glass Wuhan"
                aspectRatio="16/9"
              />
              <VideoSchema
                videoId="inNYYEAnWOo"
                name="Laminated Glass Autoclave Production Line - Sincere Glass Wuhan"
                description="Inside Sincere Glass Wuhan 20,000 m2 factory: high-pressure laminating autoclave processing architectural PVB and SGP safety glass panels."
                uploadDate="2026-11-03"
                duration="PT20S"
              />
            </div>
            <p className="mt-2.5 text-xs font-semibold text-white">
              Live Autoclave &amp; Bonding Footage (Wuhan, China)
            </p>
            <p className="mt-1 text-xs text-[#8B95A5]">
              Every batch ships with China 3C (GB 15763.3), Tier-1 float MTC, boil-test QC logs, and optional SGS/Intertek/TUV witness inspection.
            </p>
          </div>
        </div>

        <p>
          Before finalizing your purchase order, verify maximum safe panel spans with our{" "}
          <Link href="/tools/glass-max-panel-size-calculator">Max Panel Size Calculator</Link> and check export
          crate weight against destination road-haulage limits (typically 18-22 net tons per 20&apos;GP) in our{" "}
          <Link href="/tools/glass-container-load-calculator">Glass Container Load Calculator</Link>.
        </p>

        <ClusterHub
          pillarSlug={SLUG}
          heading="Explore the Complete Laminated Glass Technical Series"
        />

        <h2 id="faq">Laminated Glass Specification, Testing &amp; Export FAQ</h2>
        <FAQ items={faqItems} title="Laminated Glass Engineering & Procurement FAQ" />

        <RelatedProductsCards
          slugs={["laminated-glass", "jumbo-glass", "insulated-glass"]}
        />

        <LeadMagnetCTA articleSlug={SLUG} variant="footer" />
      </BlogArticleLayout>
    </>
  );
}
