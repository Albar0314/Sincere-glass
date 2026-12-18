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
import { RawMaterialSection, GlobalShippingTrustStrip, FactoryEntityDossier } from "@/_i18n/es/components/about/FactoryTrustSections";
export const metadata: Metadata = {
  title: "Sobre Nosotros",
  description: "Fundada en 2005 en Wuhan, China, Sincere Glass (Wuhan Xincheng Glass Co., Ltd.) opera dos fábricas de vidrio arquitectónico con un total de 20,000 m², capacidad para vidrio jumbo de 3.3m x 15m, más de 120 empleados y certificación 3C de China.",
  openGraph: {
    title: "Sobre Sincere Glass — Dos Fábricas, Una Misión",
    description: "De un único taller en Wuhan a dos fábricas modernas en Hubei. Más de 15 años de excelencia en la fabricación de vidrio arquitectónico.",
    url: "https://sincereglass.com/about"
  },
  alternates: makeAlternates("/about", "es")
};

// SG-EEAT-ENTITY-V1: Connected AboutPage + Person entity graph (@id linked to #organization and blog authors)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [{
    "@type": "AboutPage",
    "@id": "https://sincereglass.com/about#webpage",
    url: "https://sincereglass.com/about",
    name: "Acerca de Sincere Glass (Wuhan Xincheng Glass Co., Ltd.)",
    description: "Perfil corporativo, líneas de producción en dos fábricas (20,000 m², hasta 3.3m x 15m), dirección y gobernanza de aseguramiento de calidad de Sincere Glass en Wuhan y Honghu, Hubei, China.",
    isPartOf: {
      "@id": "https://sincereglass.com/#website"
    },
    about: {
      "@id": "https://sincereglass.com/#organization"
    },
    mainEntity: {
      "@id": "https://sincereglass.com/#organization"
    }
  }, {
    "@type": "Person",
    "@id": "https://sincereglass.com/about#lichuanren",
    name: "Li Chuanren",
    alternateName: "\u674e\u4f20\u4ec1",
    jobTitle: "Presidente y Fundador",
    url: "https://sincereglass.com/about#lichuanren",
    worksFor: {
      "@id": "https://sincereglass.com/#organization"
    },
    knowsAbout: ["Architectural Glass Manufacturing", "Glass Tempering Operations", "Factory Quality Systems"]
  }, {
    "@type": "Person",
    "@id": "https://sincereglass.com/about#licheng",
    name: "Li Cheng",
    jobTitle: "Director Ejecutivo (CEO)",
    url: "https://sincereglass.com/about#licheng",
    sameAs: ["https://www.linkedin.com/in/%E5%9F%8E-%E6%9D%8E-3136a7441/"],
    worksFor: {
      "@id": "https://sincereglass.com/#organization"
    },
    knowsAbout: ["Architectural Glass Specification", "Tempered Glass", "Insulated Glass Units (IGU)", "Laminated Glass", "Low Iron Glass", "Ceramic Frit Glass", "Glass Export Logistics"]
  }, {
    "@type": "Person",
    "@id": "https://sincereglass.com/about#albar",
    name: "Albar",
    jobTitle: "Responsable Técnico",
    url: "https://sincereglass.com/about#albar",
    worksFor: {
      "@id": "https://sincereglass.com/#organization"
    },
    knowsAbout: ["ASTM C1048", "ASTM E1300", "EN 12150", "EN 1279", "EN 14449", "GB 15763", "Curtain Wall Glazing Engineering"]
  }]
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
                Corte, templado, laminado y ensamblaje de vidrio insulado bajo un mismo techo.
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
        {/* SG-QC-VIDEO-202612 */}
        <section className="py-16 md:py-20 bg-[#1B222C] border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-2">
                  Control de Calidad Interno
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#F2F0ED] mb-4">
                  Control de Calidad por Lote, Verificación con Calibre e Informes de Laboratorio CMA
                </h2>
                <p className="text-sm text-[#8B95A5] leading-relaxed mb-4">
                  Cada lote comercial producido en nuestra fábrica de Wuhan, China, se somete a un cribado de defectos superficiales y de bordes con linterna de alta intensidad y guantes, monitoreo de los parámetros del horno y verificaciones de espesor con calibre vernier antes del embalaje de exportación.
                </p>
                <ul className="space-y-2 text-xs text-[#F2F0ED]/85">
                  <li>- Rechazo de astillado de bordes y rayones bajo luz de inspección rasante</li>
                  <li>- Verificación de espesor y tolerancia dimensional con calibre vernier</li>
                  <li>- Certificación 3C (CCC) de China, informes de ensayo de laboratorio CMA e inspección opcional por SGS / Intertek / TUV</li>
                </ul>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg">
                  <YouTubeEmbed videoId="CyLI0Iascvo" title="Inspección y ensayo internos de calidad de vidrio arquitectónico en Sincere Glass Wuhan" aspectRatio="16/9" />
                  <VideoSchema videoId="CyLI0Iascvo" name="In-House Architectural Glass Quality Inspection and Testing - Sincere Glass Wuhan" description="Dentro de nuestra fábrica de 20,000 m2 en Wuhan, China: cribado de defectos superficiales y de bordes con linterna de alta intensidad, monitoreo del horno de templado, verificaciones de espesor con calibre vernier e informes de ensayo de laboratorio con acreditación CMA." uploadDate="2026-12-16" duration="PT27S" />
                </div>
                <p className="mt-2.5 text-xs text-[#8B95A5]">
                  Recorrido real de 27 segundos por la planta: cribado de defectos superficiales, control de calidad del horno, informes CMA y verificaciones con calibre en Wuhan, China.
                </p>
              </div>
            </div>
          </div>
        </section>
        <FactoryEntityDossier />
        <GlobalShippingTrustStrip />
        <AboutCTA />
      </main>
    </>;
}