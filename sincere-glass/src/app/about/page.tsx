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
import { RawMaterialSection, GlobalShippingTrustStrip } from "@/components/about/FactoryTrustSections";
export const metadata: Metadata = {
  title: "About Us",
  description: "Founded in 2005, Sincere Glass operates two modern factories in Hubei, China. 20,000㎡ total area, 120+ employees, 3C certified. Learn about our story, leadership, and capabilities.",
  openGraph: {
    title: "About Sincere Glass — Two Factories, One Mission",
    description: "From a single workshop in Wuhan to two modern factories across Hubei. 15+ years of architectural glass manufacturing excellence.",
    url: "https://sincereglass.com/about"
  },
  alternates: makeAlternates("/about")
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://sincereglass.com/about#webpage",
  url: "https://sincereglass.com/about",
  name: "About Sincere Glass",
  isPartOf: { "@id": "https://sincereglass.com/#website" },
  about: { "@id": "https://sincereglass.com/#organization" }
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
        <GlobalShippingTrustStrip />
        <AboutCTA />
      </main>
    </>
  );
}