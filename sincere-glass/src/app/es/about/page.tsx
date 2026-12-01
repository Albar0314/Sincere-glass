import { Metadata } from "next";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
import AboutHero from "@/_i18n/es/components/about/AboutHero";
import CompanyIntro from "@/_i18n/es/components/about/CompanyIntro";
import Timeline from "@/_i18n/es/components/about/Timeline";
import DualFactories from "@/_i18n/es/components/about/DualFactories";
import Leadership from "@/_i18n/es/components/about/Leadership";
import Certifications from "@/_i18n/es/components/about/Certifications";
import AboutCTA from "@/_i18n/es/components/about/AboutCTA";
import { makeAlternates } from "@/lib/i18n";
import FactoryBrollLoop from "@/_i18n/es/components/FactoryBrollLoop";
import { RawMaterialSection, GlobalShippingTrustStrip } from "@/_i18n/es/components/about/FactoryTrustSections";
export const metadata: Metadata = {
  title: "Sobre Nosotros",
  description: "Fundada en 2005, Sincere Glass opera dos fábricas modernas en Hubei, China. 20.000 m² de superficie total, más de 120 empleados, certificación 3C. Conozca nuestra historia, liderazgo y capacidades.",
  openGraph: {
    title: "Sobre Sincere Glass — Dos Fábricas, Una Misión",
    description: "De un único taller en Wuhan a dos fábricas modernas en Hubei. Más de 15 años de excelencia en la fabricación de vidrio arquitectónico.",
    url: "https://sincereglass.com/about"
  },
  alternates: makeAlternates("/about", "es")
};
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://sincereglass.com/about#webpage",
  url: "https://sincereglass.com/about",
  name: "Acerca de Sincere Glass",
  isPartOf: {
    "@id": "https://sincereglass.com/#website"
  },
  about: {
    "@id": "https://sincereglass.com/#organization"
  }
};
export default function AboutPage() {
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(jsonLd)
    }} />
      <main>
        <AboutHero />

        {/* Factory b-roll — inserted between Hero and CompanyIntro */}
        <section className="py-20 bg-[#1C1F26]">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-10">
              <p className="text-xs text-[#DAA745] font-semibold uppercase tracking-wider mb-3">
                Ver las instalaciones
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-4">
                Dentro de nuestra fábrica de Wuhan
              </h2>
              <p className="text-[#8B95A5] max-w-2xl mx-auto leading-relaxed">
                Un breve recorrido por nuestra planta de producción de vidrio arquitectónico.
                Corte, templado, laminado y ensamblaje de vidrio aislante bajo un mismo techo.
              </p>
            </div>

            <FactoryBrollLoop overlayOpacity={0} className="rounded-xl aspect-[21/9] max-w-5xl mx-auto" />
            {/* SG-FACTORY-VIDEOS-202612 */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed videoId="HIUzIrgjsyk" title="Entrada de la fábrica de Sincere Glass en Wuhan" aspectRatio="16/9" />
                  <VideoSchema videoId="HIUzIrgjsyk" name="Sincere Glass Wuhan factory entrance" description="Entrada exterior de las instalaciones de fabricación de vidrio arquitectónico de Sincere Glass (Wuhan Xincheng Glass Co., Ltd.) en Wuhan, Hubei, China." uploadDate="2026-12-01" duration="PT8S" />
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[#F2F0ED]">1. Puerta de entrada de la fábrica de Wuhan</p>
                <p className="mt-1 text-xs text-[#8B95A5]">Puerta exterior de nuestra instalación de fabricación de vidrio arquitectónico en Wuhan, Distrito de Hannan, Hubei.</p>
              </div>
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed videoId="ISj_xLTZYEc" title="Almacenamiento en bastidores tipo A de vidrio arquitectónico terminado" aspectRatio="16/9" />
                  <VideoSchema videoId="ISj_xLTZYEc" name="Finished architectural glass A-frame rack storage" description="Paneles de vidrio de seguridad arquitectónico terminados, organizados en bastidores tipo A de acero resistente dentro del almacén de Sincere Glass en Wuhan, antes del despacho." uploadDate="2026-12-01" duration="PT10S" />
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[#F2F0ED]">2. Almacenamiento en bastidores tipo A de producto terminado</p>
                <p className="mt-1 text-xs text-[#8B95A5]">Paneles de vidrio de seguridad terminados dispuestos en bastidores tipo A de acero en nuestro almacén de producto terminado en Wuhan.</p>
              </div>
              <div>
                <div className="rounded-xl overflow-hidden">
                  <YouTubeEmbed videoId="7jN6dhjsXls" title="Camión de transporte de vidrio cargado saliendo de la puerta de la fábrica de Wuhan" aspectRatio="16/9" />
                  <VideoSchema videoId="7jN6dhjsXls" name="Loaded glass transport truck departing Wuhan factory gate" description="Pedido de vidrio arquitectónico terminado cargado en un camión de transporte, saliendo de la puerta de la fábrica de Sincere Glass en Wuhan, China." uploadDate="2026-12-01" />
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[#F2F0ED]">3. Despacho directo desde fábrica</p>
                <p className="mt-1 text-xs text-[#8B95A5]">Envío de vidrio arquitectónico cargado saliendo directamente desde la puerta de nuestra fábrica en Wuhan.</p>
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
    </>;
}