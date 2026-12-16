import { Metadata } from "next";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";
import AboutHero from "@/components/about/AboutHero";
import CompanyIntro from "@/components/about/CompanyIntro";
import Timeline from "@/components/about/Timeline";
import DualFactories from "@/components/about/DualFactories";
import Leadership from "@/components/about/Leadership";
import Certifications from "@/components/about/Certifications";
import AboutCTA from "@/components/about/AboutCTA";
import { makeAlternates } from "@/lib/i18n";
import FactoryBrollLoop from "@/components/FactoryBrollLoop";
import { RawMaterialSection, GlobalShippingTrustStrip, FactoryEntityDossier } from "@/components/about/FactoryTrustSections";
export const metadata: Metadata = {
  title: "About Us",
  description: "Founded in 2005 in Wuhan, China, Sincere Glass (Wuhan Xincheng Glass Co., Ltd.) operates two architectural glass factories totaling 20,000 m\u00b2 with 3.3m x 15m jumbo capacity, 120+ staff, and China 3C certification.",
  openGraph: {
    title: "About Sincere Glass — Two Factories, One Mission",
    description: "From a single workshop in Wuhan to two modern factories across Hubei. 15+ years of architectural glass manufacturing excellence.",
    url: "https://sincereglass.com/about"
  },
  alternates: makeAlternates("/about")
};

// SG-EEAT-ENTITY-V1: Connected AboutPage + Person entity graph (@id linked to #organization and blog authors)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://sincereglass.com/about#webpage",
      url: "https://sincereglass.com/about",
      name: "About Sincere Glass (Wuhan Xincheng Glass Co., Ltd.)",
      description:
        "Corporate profile, dual-factory production lines (20,000 m\u00b2, up to 3.3m x 15m), leadership, and quality assurance governance of Sincere Glass in Wuhan and Honghu, Hubei, China.",
      isPartOf: { "@id": "https://sincereglass.com/#website" },
      about: { "@id": "https://sincereglass.com/#organization" },
      mainEntity: { "@id": "https://sincereglass.com/#organization" },
    },
    {
      "@type": "Person",
      "@id": "https://sincereglass.com/about#lichuanren",
      name: "Li Chuanren",
      alternateName: "\u674e\u4f20\u4ec1",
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
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <AboutHero />

        {/* Factory b-roll — inserted between Hero and CompanyIntro */}
        <section className="py-20 bg-[#1C1F26]">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-10">
              <p className="text-xs text-[#DAA745] font-semibold uppercase tracking-wider mb-3">
                See the facility
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-4">
                Inside our Wuhan factory
              </h2>
              <p className="text-[#8B95A5] max-w-2xl mx-auto leading-relaxed">
                A short walk through our architectural glass production floor.
                Cutting, tempering, lamination, and insulated glass assembly under one roof.
              </p>
            </div>

            <FactoryBrollLoop
              overlayOpacity={0}
              className="rounded-xl aspect-[21/9] max-w-5xl mx-auto"
            />
            {/* SG-FACTORY-VIDEOS-202612 */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed videoId="HIUzIrgjsyk" title="Sincere Glass Wuhan factory entrance" aspectRatio="16/9" />
                  <VideoSchema videoId="HIUzIrgjsyk" name="Sincere Glass Wuhan factory entrance" description="Exterior entrance of the Sincere Glass (Wuhan Xincheng Glass Co., Ltd.) architectural glass manufacturing facility in Wuhan, Hubei, China." uploadDate="2026-12-01" duration="PT8S" />
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[#F2F0ED]">1. Wuhan Factory Gate</p>
                <p className="mt-1 text-xs text-[#8B95A5]">Exterior gate of our Wuhan architectural glass manufacturing facility in Hannan District, Hubei.</p>
              </div>
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed videoId="ISj_xLTZYEc" title="Finished architectural glass A-frame rack storage" aspectRatio="16/9" />
                  <VideoSchema videoId="ISj_xLTZYEc" name="Finished architectural glass A-frame rack storage" description="Finished architectural safety glass panels organized on heavy-duty steel A-frame racks inside the Sincere Glass Wuhan warehouse before dispatch." uploadDate="2026-12-01" duration="PT10S" />
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[#F2F0ED]">2. Finished-Goods A-Frame Storage</p>
                <p className="mt-1 text-xs text-[#8B95A5]">Finished safety glass panels staged on steel A-frame racks in our Wuhan finished-goods warehouse.</p>
              </div>
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed videoId="7jN6dhjsXls" title="Loaded glass transport truck departing Wuhan factory gate" aspectRatio="16/9" />
                  <VideoSchema videoId="7jN6dhjsXls" name="Loaded glass transport truck departing Wuhan factory gate" description="Finished architectural glass order loaded onto a transport truck and departing the Sincere Glass factory gate in Wuhan, China." uploadDate="2026-12-01" />
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[#F2F0ED]">3. Direct Factory Dispatch</p>
                <p className="mt-1 text-xs text-[#8B95A5]">Loaded architectural glass shipment departing directly from our Wuhan factory gate.</p>
              </div>
            </div>
          </div>
        </section>

        <CompanyIntro />
        <RawMaterialSection />
        <Timeline />
        <DualFactories />
        <Leadership />
        <Certifications />
        {/* SG-QC-VIDEO-202612 */}
        <section className="py-16 md:py-20 bg-[#1B222C] border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-2">
                  In-House Quality Control
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#F2F0ED] mb-4">
                  Batch QC, Caliper Verification &amp; CMA Lab Reports
                </h2>
                <p className="text-sm text-[#8B95A5] leading-relaxed mb-4">
                  Every commercial batch produced at our Wuhan, China facility undergoes gloved
                  high-intensity flashlight surface and edge-defect screening, furnace parameter
                  monitoring, and vernier caliper thickness checks before export crating.
                </p>
                <ul className="space-y-2 text-xs text-[#F2F0ED]/85">
                  <li>- Edge-chip &amp; scratch rejection under raking inspection light</li>
                  <li>- Vernier caliper thickness &amp; dimensional tolerance verification</li>
                  <li>- China 3C (CCC), CMA lab test reports &amp; optional SGS / Intertek / TUV inspection</li>
                </ul>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg">
                  <YouTubeEmbed
                    videoId="CyLI0Iascvo"
                    title="In-house architectural glass quality inspection and testing at Sincere Glass Wuhan"
                    aspectRatio="16/9"
                  />
                  <VideoSchema
                    videoId="CyLI0Iascvo"
                    name="In-House Architectural Glass Quality Inspection and Testing - Sincere Glass Wuhan"
                    description="Inside our 20,000 m2 Wuhan, China factory: high-intensity flashlight surface and edge-defect screening, tempering furnace monitoring, vernier caliper thickness checks, and CMA-accredited lab test reports."
                    uploadDate="2026-12-16"
                    duration="PT27S"
                  />
                </div>
                <p className="mt-2.5 text-xs text-[#8B95A5]">
                  Real 27-second floor walk-through of surface defect screening, furnace QC, CMA reports, and caliper checks in Wuhan, China.
                </p>
              </div>
            </div>
          </div>
        </section>
        <FactoryEntityDossier />
        <GlobalShippingTrustStrip />
        <AboutCTA />
      </main>
    </>
  );
}