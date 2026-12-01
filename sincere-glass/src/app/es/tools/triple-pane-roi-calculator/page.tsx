// src/app/tools/triple-pane-roi-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import TriplePaneROITool from "@/_i18n/es/components/tools/TriplePaneROITool";
import { getToolBySlug } from "@/lib/tools-registry";
import { makeAlternates } from "@/lib/i18n";
import { getSoftwareApplicationSchema, getHowToSchema, getFaqSchema, getBreadcrumbSchema } from "@/lib/schema";
const SLUG = "triple-pane-roi-calculator";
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
            Calculadora de ROI para ventanas de triple acristalamiento
          </h1>
          <p className="text-sm md:text-base text-[#8B95A5] max-w-2xl leading-relaxed">
            Estime el período de recuperación, el ahorro energético anual y el ahorro acumulado a 25 años al actualizar de ventanas de doble acristalamiento a triple acristalamiento. Ajustable según zona climática, combustible de calefacción y prima de actualización.
          </p>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <TriplePaneROITool />
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-4">
            Cómo funciona esta calculadora
          </h2>
          <div className="space-y-4 text-[#8B95A5] text-sm md:text-base leading-relaxed">
            <p>
              La calculadora utiliza un modelo simplificado de pérdida de calor de zona única. Toma la diferencia entre los valores U de centro de vidrio de doble hoja y triple hoja, la multiplica por los grados-día de calefacción (HDD) y el 40 por ciento de los grados-día de refrigeración (CDD) para su zona climática IECC, y proyecta el kWh anual ahorrado por metro cuadrado de superficie de ventana.
            </p>
            <p>
              El costo del combustible se aplica según la fuente de calefacción y la tarifa seleccionadas, con una eficiencia asumida del 90 por ciento para gas natural, 100 por ciento para resistencia eléctrica y 300 por ciento (COP 3) para bombas de calor. El ahorro anual en USD se divide entre la prima de actualización (por metro cuadrado multiplicado por la superficie de ventana) para obtener una estimación del período de recuperación en años.
            </p>
            <p>
              Umbrales de valoración: menos de 10 años de recuperación equivale a Rentable; entre 10 y 20 años es Marginal (los beneficios en confort y reducción de condensación pueden justificarlo igualmente); más de 20 años es No rentable solo por ahorro energético. Estas son categorías aproximadas, no recomendaciones de ingeniería formales.
            </p>
            <p>
              El modelo no tiene en cuenta el valor U del marco, la infiltración de aire, la orientación de la ventana, el sombreado, las ganancias internas, los cambios de capacidad del sistema HVAC, la escalada de tarifas eléctricas ni las interacciones del conjunto de la envolvente del edificio. Para un análisis formal de recuperación, utilice un modelo energético completo del edificio (EnergyPlus, eQUEST) o una auditoría energética profesional.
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
            <Link href="/products/insulated-glass" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Product</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Vidrio Aislante</div>
            </Link>
            <Link href="/products/low-e-glass" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Product</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Vidrio de baja emisividad (Low-E)</div>
            </Link>
            <Link href="/blog/double-pane-vs-triple-pane-glass" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Article</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Vidrio de doble acristalamiento vs. triple acristalamiento</div>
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