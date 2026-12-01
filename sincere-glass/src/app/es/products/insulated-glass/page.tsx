'use client';

import { Metadata } from "next";
import Link from "@/_i18n/es/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import InsulatedHero from "@/_i18n/es/components/products/insulated/InsulatedHero";
import WhatIsIGU from "@/_i18n/es/components/products/insulated/WhatIsIGU";
import IGUDiagram from "@/_i18n/es/components/products/insulated/IGUDiagram";
import EnergyPerformance from "@/_i18n/es/components/products/insulated/EnergyPerformance";
import GasFillComparison from "@/_i18n/es/components/products/insulated/GasFillComparison";
import InsulatedSpecs from "@/_i18n/es/components/products/insulated/InsulatedSpecs";
import WhySincereIGU from "@/_i18n/es/components/products/insulated/WhySincereIGU";
import InsulatedApplications from "@/_i18n/es/components/products/insulated/InsulatedApplications";
import InsulatedFAQ from "@/_i18n/es/components/products/insulated/InsulatedFAQ";
import SocialProof from "@/_i18n/es/components/products/tempered/SocialProof";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import ProductEquipmentShowcase from "@/_i18n/es/components/ProductEquipmentShowcase";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
import IGUConfigurationTable from "@/_i18n/es/components/products/insulated/IGUConfigurationTable";
import IGUSpecBuilder from "@/_i18n/es/components/products/insulated/IGUSpecBuilder";
import InsulatedGuides from "@/_i18n/es/components/products/insulated/InsulatedGuides";
const faqItems = [{
  q: "What is insulated glass (IGU)?",
  a: "An insulated glass unit consists of two or more glass panes separated by a sealed air or gas-filled space. The sealed gap acts as thermal and acoustic insulation, significantly reducing heat transfer and noise compared to single-pane glass."
}, {
  q: "What gas fills do you offer?",
  a: "We offer both air-filled and argon gas-filled IGUs. Our Honghu factory has an automated argon gas-filling production line that ensures consistent fill rates. Argon reduces heat transfer by about 30% compared to air-filled units."
}, {
  q: "What spacer widths are available?",
  a: "We manufacture IGUs with spacer widths of 6mm, 9mm, 12mm, 15mm, and 20mm. The optimal spacer width depends on your thermal and acoustic requirements — wider spacers generally provide better insulation up to a point."
}, {
  q: "Can insulated glass be combined with Low-E coating?",
  a: "Yes, and we recommend it for maximum energy efficiency. Low-E coated insulated glass can reduce solar heat gain by up to 70% while maintaining high visible light transmission. We offer both soft-coat and hard-coat Low-E options."
}, {
  q: "How long do insulated glass units last?",
  a: "With our dual-seal technology (PIB primary seal + structural silicone secondary seal), our IGUs are designed for 20+ years of service. The dual seal prevents moisture ingress and maintains the gas fill over the unit’s lifetime."
}, {
  q: "What is the lead time for IGU orders?",
  a: "Standard IGU orders ship within 10-18 business days. Oversized units or those requiring special coatings may take 18-25 business days. Our automated production line handles high volumes efficiently."
}];
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map(f => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a
    }
  }))
};
const productSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Architectural Glass Manufacturing",
  name: "Unidad de Vidrio Aislante (UVA)",
  description: "Unidades de vidrio aislante de alta eficiencia energética con relleno de argón y tecnología de doble sello. Certificación 3C.",
  image: "https://sincereglass.com/images/products/insulated.jpg",
  category: "Vidrio arquitectónico",
  provider: {
    "@type": "Organization",
    name: "Sincere Glass",
    url: "https://sincereglass.com"
  },
  areaServed: {
    "@type": "Place",
    name: "Worldwide"
  },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Architects, Contractors, Facade Engineers, Glass Importers"
  }
};
const otherProducts = products.filter(p => p.slug !== "insulated-glass");
export default function InsulatedGlassPage() {
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(productSchema)
    }} />
      <main>
        <InsulatedHero />
        <WhatIsIGU />
        <IGUDiagram />

        <div className="py-10 bg-brand-dark">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <InlineQuoteCTA text="¿Planifica un edificio energéticamente eficiente? Obtenga cotización para UVA (Unidad de Vidrio Aislante) a medida." product="insulated" variant="dark" />
          </div>
        </div>

        <EnergyPerformance />
        <GasFillComparison />
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Imágenes de la fábrica</p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Línea de producción de UVA (Unidad de Vidrio Aislante) de doble sello</h2>
              <p className="mt-2 text-sm text-white/60">Doblado automático de perfil separador, relleno de desecante e inyección de argón — consistencia de tasa de relleno superior al 90 %.</p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed videoId="qcSV4WG8nL0" title="Línea de producción de UVA (Unidad de Vidrio Aislante) de doble sello" aspectRatio="16/9" autoLoad />
              <VideoSchema videoId="qcSV4WG8nL0" name="Dual-seal insulated glass production line" description="Ensamblaje de unidad de vidrio aislante en la línea de producción de doble sello en Sincere Glass Wuhan." uploadDate="2026-11-03" duration="PT20S" /> {/* SG-PRODUCT-VIDEO-SCHEMA-V1 */}
            </div>
            {/* SG-FACTORY-VIDEOS-202612 */}
            <div className="mt-10">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Manipulación de UVA (Unidad de Vidrio Aislante) terminada</p>
              <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2">Carga con ventosa de vacío en bastidores en A</h3>
              <p className="mb-4 text-sm text-white/60">Ventosa elevadora cenital transfiriendo unidades de vidrio aislante terminadas a bastidores de transporte de acero tipo A.</p>
              <div className="rounded-xl overflow-hidden">
                <YouTubeEmbed videoId="aKs0cPhugtk" title="Ventosa elevadora manipulando vidrio aislante sobre bastidor de transporte tipo A" aspectRatio="16/9" />
                <VideoSchema videoId="aKs0cPhugtk" name="Vacuum lifter handling insulated glass onto transport A-frame" description="Ventosa elevadora cenital transfiriendo unidades de vidrio aislante de gran formato terminadas a bastidores de transporte de acero tipo A en Sincere Glass Wuhan." uploadDate="2026-12-01" duration="PT22S" />
              </div>
            </div>
          </div>
        </section>

        <WhySincereIGU />
        <section className="py-8 bg-brand-lighter">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <ProductEquipmentShowcase categoryKey="insulating" heading="Ensamblaje de UVA (Unidad de Vidrio Aislante) con doble sello, relleno de argón automatizado" tagline="Two IG lines including one ultra-large automatic argon-fill unit." />
        </div>
      </section>
        <InsulatedSpecs />
        {/* SG-IGU-PRODUCT-UPGRADE-V1 */}
        <IGUConfigurationTable />
        <IGUSpecBuilder />

        <div className="bg-brand-lighter pb-8">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <InlineQuoteCTA text="¿Listo para especificar? Envíenos su planilla de acristalamiento para una cotización precisa." product="insulated" />
          </div>
        </div>

        <InsulatedApplications />
        <InsulatedGuides />
        <InsulatedFAQ faqItems={faqItems} />
        <SocialProof />

        {/* Final CTA */}
        <section className="py-20 md:py-28 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">¿Necesita Vidrio Aislante para Su Proyecto?</h2>
            <p className="mt-4 text-white/60 text-lg">Indíquenos sus objetivos de rendimiento térmico y le recomendaremos la configuración óptima de UVA (Unidad de Vidrio Aislante).</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-7 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-semibold rounded-md transition-colors" onClick={() => (document.querySelector('[data-quote-trigger]') as HTMLElement)?.click()}>
                Obtener Cotización Gratuita
              </button>
              <a href="mailto:inquiry@sincereglass.com" className="px-7 py-3.5 border border-white/20 hover:border-white/40 text-white font-medium rounded-md transition-colors text-center">Escríbanos Directamente</a>
            </div>
          </div>
        </section>

        {/* Related */}
        <section className="py-16 md:py-24 bg-brand-lighter">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight mb-8">Otros Productos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherProducts.map(p => <Link key={p.slug} href={"/products/" + p.slug} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={p.image} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="33vw" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">{p.name}</h3>
                    <p className="mt-1 text-xs text-brand-muted line-clamp-1">{p.tagline}</p>
                  </div>
                </Link>)}
            </div>
          </div>
        </section>
      </main>
    </>;
}