// src/app/tools/glass-max-panel-size-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import MaxPanelSizeTool from "@/_i18n/es/components/tools/MaxPanelSizeTool";
import { getToolBySlug } from "@/lib/tools-registry";
import { makeAlternates } from "@/lib/i18n";
import { getSoftwareApplicationSchema, getHowToSchema, getFaqSchema, getBreadcrumbSchema } from "@/lib/schema";
const SLUG = "glass-max-panel-size-calculator";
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
            Calculadora de tamaño máximo de panel de vidrio templado de 12 mm
          </h1>
          <p className="text-sm md:text-base text-[#8B95A5] max-w-2xl leading-relaxed">
            Encuentre las dimensiones máximas fabricables de vidrio templado de 12mm según la condición de apoyo y la clase de carga de viento. Los resultados se validan frente a nuestro rango de producción de vidrio jumbo de 3,000 x 15,000 mm (consulte nuestra página específica <Link href="/products/jumbo-glass" className="text-brand-accent underline hover:opacity-80">Vidrio jumbo de hasta 3.3 m x 15 m</Link> del producto para el embalaje Open-Top y los precios FOB).
          </p>
        </div>
      </section>

      {/* Tool (fold-above) */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <MaxPanelSizeTool />
        </div>
      </section>

      {/* How this calculator works (SSR shadow for AI crawlers, per SOP v2.3 C21) */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-4">
            Cómo funciona esta calculadora
          </h2>
          <div className="space-y-4 text-[#8B95A5] text-sm md:text-base leading-relaxed">
            <p>
              La calculadora devuelve dimensiones máximas indicativas para vidrio arquitectónico templado monolítico de 12 mm en nueve combinaciones de condición de apoyo (4 bordes enmarcados, 2 bordes fijados con mordaza, fijación puntual) y clase de carga de viento (baja, media, alta). Se deriva de las disposiciones de deflexión y resistencia de la sección 5 de GB 15763.2-2005 y de los principios de ASTM E1300 para vidrio monolítico, con factores de seguridad conservadores aplicados para adquisición de grado comercial.
            </p>
            <p>
              Cada resultado se verifica también frente a nuestra propia envolvente de producción jumbo de 3.000 x 15.000 mm. Tanto nuestro horno de templado como nuestra autoclave de laminado admiten esta envolvente completa, lo que nos sitúa entre el reducido grupo de fabricantes chinos capaces de producir vidrio jumbo a volumen comercial.
            </p>
            <p>
              La calculadora no reemplaza el cálculo estructural. No contempla efectos de carga puntual, resonancia dinámica por viento, carga de impacto, tensión térmica ni calidad de cantos más allá de los biseles CNC estándar de fábrica. Para el dimensionado definitivo, un ingeniero estructural colegiado debe revisar el proyecto específico.
            </p>
          </div>
        </div>
      </section>

      {/* How to use */}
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

      {/* FAQ */}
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

      {/* Related */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-6">
            Related
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link href="/products/tempered-glass" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Product</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Vidrio templado</div>
            </Link>
            <Link href="/products/laminated-glass" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Product</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Vidrio laminado</div>
            </Link>
            <Link href="/products/curved-tempered-glass" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Product</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Vidrio Templado Curvado</div>
            </Link>
            <Link href="/tools" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">More</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Todas las herramientas y calculadoras</div>
            </Link>
          </div>
        </div>
      </section>
      {/* SG-INTERNAL-LINKS-TRIANGLE-V1:tool-to-blog */}
      <section className="border-t border-[#3A4250]/30 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-[#F2F0ED] mb-4">Guías Técnicas y de Especificación Relacionadas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/blog/architectural-glass-specification-guide" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Guía principal</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Guía de Especificación de Vidrio Arquitectónico</div>
              <p className="mt-1 text-xs text-[#8B95A5] leading-relaxed">Marco completo de 6 atributos para espesor, recubrimiento y tamaño.</p>
            </Link>
            <Link href="/blog/12mm-tempered-glass-specifications" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Guía de especificaciones</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Especificaciones del vidrio templado de 12mm</div>
              <p className="mt-1 text-xs text-[#8B95A5] leading-relaxed">Peso por m2, límites de carga de viento y tolerancias de los marcos.</p>
            </Link>
            <Link href="/blog/low-iron-glass-thickness" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Thickness</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Espesor del vidrio extraclaro de 4mm a 19mm</div>
              <p className="mt-1 text-xs text-[#8B95A5] leading-relaxed">Claridad óptica frente a luz estructural en paneles de vidrio extraclaro.</p>
            </Link>
          </div>
        </div>
      </section>
    </main>;
}