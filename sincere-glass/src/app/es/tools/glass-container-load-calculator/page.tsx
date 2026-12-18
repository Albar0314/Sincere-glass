// src/app/tools/glass-container-load-calculator/page.tsx

import type { Metadata } from "next";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
import Link from "next/link";
import ContainerLoadTool from "@/_i18n/es/components/tools/ContainerLoadTool";
import { getToolBySlug } from "@/lib/tools-registry";
import { makeAlternates } from "@/lib/i18n";
import { getSoftwareApplicationSchema, getHowToSchema, getFaqSchema, getBreadcrumbSchema } from "@/lib/schema";
const SLUG = "glass-container-load-calculator";
const tool = getToolBySlug(SLUG)!;
export const metadata: Metadata = {
  title: tool.title,
  description: tool.metaDescription,
  alternates: makeAlternates("/tools/" + SLUG, "es"),
  openGraph: {
    title: tool.title,
    description: tool.metaDescription,
    type: "website"
  }
};
export default function Page() {
  const softwareSchema = getSoftwareApplicationSchema({
    name: tool.shortTitle,
    description: tool.metaDescription,
    url: "https://sincereglass.com/tools/" + SLUG,
    category: "BusinessApplication"
  });
  const howToSchema = getHowToSchema({
    name: tool.howToName,
    steps: tool.howToSteps
  });
  const faqSchema = getFaqSchema(tool.faq);
  const breadcrumbSchema = getBreadcrumbSchema([{
    name: "Home",
    url: "https://sincereglass.com/"
  }, {
    name: "Tools",
    url: "https://sincereglass.com/tools"
  }, {
    name: tool.shortTitle,
    url: "https://sincereglass.com/tools/" + SLUG
  }]);
  return <main className="bg-[#1C1F26] text-[#F2F0ED] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(softwareSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(howToSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(breadcrumbSchema)
    }} />

      <section className="border-b border-[#3A4250]/40 py-10 md:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <nav className="text-xs text-[#8B95A5] mb-4">
            <Link href="/" className="hover:text-[#DAA745]">Inicio</Link>
            <span className="mx-2">/</span>
            <Link href="/tools" className="hover:text-[#DAA745]">Tools</Link>
            <span className="mx-2">/</span>
            <span className="text-[#F2F0ED]">{tool.shortTitle}</span>
          </nav>
          <h1 className="text-2xl md:text-4xl font-bold text-[#F2F0ED] mb-3 leading-tight">
            Calculadora de carga de vidrio en contenedor
          </h1>
          <p className="text-sm md:text-base text-[#8B95A5] max-w-2xl leading-relaxed">
            Estime cuántos metros cuadrados de vidrio arquitectónico caben en un contenedor, el peso cargado y si la carga está limitada por peso o por volumen. Ajustable según el tipo de contenedor, el espesor del vidrio y la estrategia de embalaje.
          </p>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <ContainerLoadTool />
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-4">
            Cómo funciona esta calculadora
          </h2>
          <div className="space-y-4 text-[#8B95A5] text-sm md:text-base leading-relaxed">
            <p>
              El vidrio arquitectónico es denso, por lo que un contenedor marítimo casi siempre alcanza su límite de peso antes que el de volumen. La calculadora determina ambos límites e indica cuál se alcanza primero. El límite de peso es la carga útil del contenedor, menos la parte correspondiente a los embalajes, dividida entre el peso por metro cuadrado del vidrio seleccionado (de 15 a 36 kg/m² según el espesor y la composición, con una densidad de vidrio flotado de 2.500 kg/m³).
            </p>
            <p>
              El límite de volumen es la longitud útil del suelo del contenedor (longitud interior menos 0,3 m de holgura en la puerta) multiplicada por una densidad de empaque efectiva para la estrategia de embalaje elegida, expresada en metros cuadrados de vidrio por metro de suelo. El menor de los dos límites es la capacidad práctica, y el peso cargado se calcula añadiendo de nuevo el peso de los embalajes.
            </p>
            <p>
              Las barras de utilización muestran qué tan cerca está la carga del límite de peso útil y de la superficie del cajón, y la nota de riesgo de daños señala las combinaciones (contenedor open-top con DVH pesado, cajas cerradas en un contenedor de 20 pies limitado por peso) que requieren refuerzos diseñados a medida o un contenedor diferente. Estas cifras se basan en supuestos de embalaje habituales del sector, no en datos de ensayos de fábrica, y son meramente indicativas.
            </p>
            <p>
              Para el contexto operativo completo — tipos de embalaje, secuencia de carga, zonas de daño, seguro marítimo y códigos HS — consulte nuestra{" "}
              <Link href="/blog/glass-shipping-container-loading-guide" className="text-[#DAA745] hover:underline">
                guía de envío de vidrio en contenedor
              </Link>
              . La calculadora comparte su modelo de peso y volumen con dicho artículo, por lo que las cifras coinciden.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-6">
            Cómo utilizar esta calculadora
          </h2>
          <ol className="space-y-5">
            {tool.howToSteps.map((step, i) => <li key={i} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#DAA745] text-[#1C1F26] font-bold flex items-center justify-center text-sm">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#F2F0ED] mb-1">{step.name}</h3>
                  <p className="text-sm text-[#8B95A5] m-0 leading-relaxed">{step.text}</p>
                </div>
              </li>)}
          </ol>
        </div>
      </section>

            {/* SG-FACTORY-VIDEOS-202612 */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-2">Carga en fábrica y despacho</p>
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-6">
            Carga real en bastidores y despacho en nuestra planta de Wuhan
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="rounded-xl overflow-hidden">
                <YouTubeEmbed videoId="aKs0cPhugtk" title="Elevador de vacío que manipula vidrio insulado hacia caballete de transporte en forma de A" aspectRatio="16/9" />
                <VideoSchema videoId="aKs0cPhugtk" name="Vacuum lifter handling insulated glass onto transport A-frame" description="Elevador de vacío aéreo que transfiere unidades de vidrio insulado (DVH) terminadas de gran formato a caballetes de transporte de acero en forma de A en Sincere Glass Wuhan." uploadDate="2026-12-01" duration="PT22S" />
              </div>
              <p className="mt-2.5 text-xs text-[#8B95A5]">Elevador de vacío aéreo que transfiere unidades de vidrio insulado (DVH) terminadas a caballetes de transporte de acero en forma de A.</p>
            </div>
            <div>
              <div className="rounded-xl overflow-hidden">
                <YouTubeEmbed videoId="7jN6dhjsXls" title="Camión de transporte de vidrio cargado saliendo de la puerta de la fábrica de Wuhan" aspectRatio="16/9" />
                <VideoSchema videoId="7jN6dhjsXls" name="Loaded glass transport truck departing Wuhan factory gate" description="Pedido de vidrio arquitectónico terminado cargado en un camión de transporte, saliendo de la puerta de la fábrica de Sincere Glass en Wuhan, China." uploadDate="2026-12-01" />
              </div>
              <p className="mt-2.5 text-xs text-[#8B95A5]">Envío de vidrio arquitectónico cargado saliendo directamente desde la puerta de nuestra fábrica en Wuhan.</p>
            </div>
          </div>
        </div>
      </section>
<section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-6">
            Preguntas frecuentes
          </h2>
          <div className="space-y-5">
            {tool.faq.map((item, i) => <div key={i} className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-5">
                <h3 className="text-base font-semibold text-[#F2F0ED] mb-2">{item.q}</h3>
                <p className="text-sm text-[#8B95A5] m-0 leading-relaxed">{item.a}</p>
              </div>)}
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-6">Related</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link href="/blog/glass-shipping-container-loading-guide" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Article</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Guía de Envío de Vidrio en Contenedor</div>
            </Link>
            <Link href="/blog/how-to-import-glass-from-china" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Article</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Cómo Importar Vidrio desde China</div>
            </Link>
            <Link href="/products/insulated-glass" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Product</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Vidrio insulado</div>
            </Link>
            <Link href="/tools" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">More</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Todas las herramientas y calculadoras</div>
            </Link>
          </div>
        </div>
      </section>
    </main>;
}