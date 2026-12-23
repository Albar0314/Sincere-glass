// src/app/tools/glass-weight-calculator/page.tsx
// SG-TOOL-GLASS-WEIGHT-V1

import type { Metadata } from "next";
import Link from "next/link";
import GlassWeightTool from "@/_i18n/es/components/tools/GlassWeightTool";
import { getToolBySlug } from "@/lib/tools-registry";
import { makeAlternates } from "@/lib/i18n";
import { getSoftwareApplicationSchema, getFaqSchema, getBreadcrumbSchema } from "@/lib/schema";
const SLUG = "glass-weight-calculator";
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
const SSR_WEIGHT_ROWS = [{
  spec: "6 mm Templado Monolítico / Flotado",
  glassMm: "6 mm",
  kgM2: "15.00",
  lbFt2: "3.07",
  typicalUse: "Standard commercial windows, white back-painted spandrels"
}, {
  spec: "10 mm Templado Monolítico",
  glassMm: "10 mm",
  kgM2: "25.00",
  lbFt2: "5.12",
  typicalUse: "Frameless shower doors, interior office partitions"
}, {
  spec: "12 mm Templado Monolítico",
  glassMm: "12 mm",
  kgM2: "30.00",
  lbFt2: "6.14",
  typicalUse: "Retail storefronts, tall frameless partitions, heavy doors"
}, {
  spec: "19 mm Templado Monolítico Jumbo",
  glassMm: "19 mm",
  kgM2: "47.50",
  lbFt2: "9.73",
  typicalUse: "Oversized lobby walls, structural glass fins (3.3 m x 15 m)"
}, {
  spec: "4T + 1.52 PVB (polivinil butiral) + 4T (9.52 mm Laminado)",
  glassMm: "8 mm + PVB",
  kgM2: "21.63",
  lbFt2: "4.43",
  typicalUse: "Commercial safety glazing, acoustic partitions"
}, {
  spec: "6T + 1.52 PVB (polivinil butiral) + 6T (13.52 mm Laminado)",
  glassMm: "12 mm + PVB",
  kgM2: "31.63",
  lbFt2: "6.48",
  typicalUse: "Skylights, retail security facades, acoustic windows"
}, {
  spec: "10T + 1.52 SGP (SentryGlas Plus) + 10T (21.52 mm Estructural)",
  glassMm: "20 mm + SGP",
  kgM2: "51.44",
  lbFt2: "10.54",
  typicalUse: "Frameless balustrades, canopies, jumbo spider walls"
}, {
  spec: "6T + 12Ar + 6T DVH Doble Low-E",
  glassMm: "12 mm + seal",
  kgM2: "30.90",
  lbFt2: "6.33",
  typicalUse: "Standard commercial curtain walls (Middle East / SEA)"
}, {
  spec: "6T + 12Ar + 6T + 12Ar + 6T DVH Triple",
  glassMm: "18 mm + seal",
  kgM2: "46.60",
  lbFt2: "9.54",
  typicalUse: "Cold-climate or high-acoustic triple-glazed facades"
}, {
  spec: "6T Low-E + 12Ar + (6T+1.52PVB+6T) DVH Laminado",
  glassMm: "18 mm + PVB + seal",
  kgM2: "47.63",
  lbFt2: "9.76",
  typicalUse: "High-rise safety & solar-control tower facades"
}];
export default function Page() {
  const softwareSchema = getSoftwareApplicationSchema({
    name: tool.shortTitle,
    description: tool.metaDescription,
    url: "https://sincereglass.com/tools/" + SLUG,
    category: "BusinessApplication"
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
      __html: JSON.stringify(faqSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(breadcrumbSchema)
    }} />

      {/* Header */}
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
            Calculadora de Peso y Carga de Vidrio Arquitectónico
          </h1>
          <p className="text-sm md:text-base text-[#8B95A5] max-w-3xl leading-relaxed">
            <strong>El peso del vidrio arquitectónico</strong> se define por la densidad nominal del vidrio flotado de silicato sódico-cálcico—<strong>2,500 kg/m&sup3;</strong> (<strong>2.50 kg/m² por mm</strong> de espesor,
            o ~0.512 lb/ft² por mm) por{" "}
            <a href="https://www.astm.org/c1036-21.html" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline hover:opacity-80">
              ASTM C1036-21
            </a>{" "}
            and{" "}
            <a href="https://www.astm.org/e1300-16.html" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline hover:opacity-80">
              ASTM E1300-16
            </a>
            . Calcule a continuación el peso exacto de un panel individual, la masa de la lámina intermedia de PVB (polivinil butiral)/SGP (SentryGlas Plus), el nivel de aparejo de grúa y el tonelaje del contenedor de exportación.
          </p>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <GlassWeightTool />
        </div>
      </section>

      {/* Static SSR Weight Reference Chart (SOP v3.0.2 GEO 2.1 full-scenario SSR fallback) */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-3">
            Tabla Estándar de Peso de Vidrio Arquitectónico (kg/m² y lb/ft²)
          </h2>
          <p className="text-sm text-[#8B95A5] mb-5 leading-relaxed">
            <strong>Fórmula y desglose de la masa de la lámina intermedia:</strong> El vidrio monolítico pesa{" "}
            <code>Espesor (mm) × 2.50 kg/m²</code>. Para unidades laminadas, agregue{" "}
            <strong>1.07 kg/m&sup2;/mm</strong> para PVB (polivinil butiral) (por ejemplo, 1.52 mm de PVB agrega 1.63 kg/m²) o{" "}
            <strong>0.95 kg/m&sup2;/mm</strong> para ionoplast estructural SGP (SGP de 1,52 mm agrega 1,44 kg/m²).
            Para unidades de vidrio insulado (DVH), agregar ~0,90 kg/m² (doble) a ~1,60 kg/m² (triple) por
            perfiles separadores de aluminio/borde cálido, desecante y silicona de sello dual.
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#3A4250]/50 bg-[#151921]">
            <table className="w-full min-w-[640px] text-left text-xs sm:text-sm border-collapse" aria-label="Peso del vidrio arquitectónico por metro cuadrado y pie cuadrado en configuraciones monolíticas, laminadas y DVH">
              <caption className="caption-bottom text-left text-[11px] text-[#8B95A5] px-4 py-3 border-t border-[#3A4250]/40">
                Referencia de peso de unidades de vidrio arquitectónico en configuraciones monolíticas, laminadas con PVB/SGP y DVH doble/triple
                (densidad de vidrio flotado de 2.500 kg/m3). Fuente: datos de fábrica de Sincere Glass Wuhan (2026). Datos verificados: 2026-12-22.
              </caption>
              <thead>
                <tr className="border-b border-[#3A4250]/60 text-[11px] uppercase tracking-wider text-[#DAA745]">
                  <th scope="col" className="py-3 px-4">Composición del Vidrio</th>
                  <th scope="col" className="py-3 px-3">Conjunto Nominal</th>
                  <th scope="col" className="py-3 px-3">Peso (kg/m²)</th>
                  <th scope="col" className="py-3 px-3">Peso (lb/ft²)</th>
                  <th scope="col" className="py-3 px-4">Uso Comercial Común</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3A4250]/30 text-[#CBD5E1]">
                {SSR_WEIGHT_ROWS.map(r => <tr key={r.spec} className="hover:bg-white/5">
                    <th scope="row" className="py-3 px-4 font-semibold text-white">{r.spec}</th>
                    <td className="py-3 px-3 font-mono text-xs whitespace-nowrap">{r.glassMm}</td>
                    <td className="py-3 px-3 font-mono font-bold text-[#DAA745] whitespace-nowrap">{r.kgM2}</td>
                    <td className="py-3 px-3 font-mono whitespace-nowrap">{r.lbFt2}</td>
                    <td className="py-3 px-4 text-xs text-[#8B95A5]">{r.typicalUse}</td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Export Packing & Road Limit Pitfalls */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-3xl mx-auto space-y-4 text-sm md:text-base text-[#8B95A5] leading-relaxed">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED]">
            Por Qué el Peso Bruto de Exportación Suele Requerir Contenedores Adicionales
          </h2>
          <p>
            Un error común en las adquisiciones es dimensionar contenedores marítimos usando solo el peso neto del vidrio (por ejemplo, vidrio de 8 mm = 20,0
            kg/m²) sin considerar tres adiciones reales: <strong>masa de la lámina intermedia de PVB/SGP</strong> (+1,4 a
            +3,2 kg/m²), <strong>cajas de madera contrachapada fumigada para exportación</strong> (+8% a +10% de tara), y{" "}
            <strong>límites de carga útil del transporte terrestre en destino</strong> (normalmente ~21 toneladas métricas brutas por contenedor en
            el Reino Unido y partes de Europa/Norteamérica, frente a 24-26 toneladas en los principales puertos de Oriente Medio y el Sudeste Asiático).
          </p>
          <p>
            Cuando los paneles individuales superan <strong>2.400 mm de ancho o 3.660 mm de alto</strong>, no pueden pasar por
            la puerta de un contenedor estándar 40'HQ y deben enviarse en bastidores A de acero soldado (+14% de tara) dentro de un contenedor
            40' Open-Top o Flat-Rack. Consulte nuestra página dedicada a{" "}
            <Link href="/products/jumbo-glass" className="text-[#DAA745] underline hover:opacity-80">
              Vidrio Arquitectónico Jumbo (hasta 3.3 m x 15 m)
            </Link>{" "}
            para conocer las reglas exactas de embalaje Open-Top y los precios de referencia FOB Wuhan 2026.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-6">
            Preguntas Frecuentes
          </h2>
          <div className="space-y-4">
            {tool.faq.map((item, i) => <div key={i} className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-5">
                <h3 className="text-base font-semibold text-[#F2F0ED] mb-2">{item.q}</h3>
                <p className="text-sm text-[#8B95A5] m-0 leading-relaxed">{item.a}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* Related Internal Links */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-6">Herramientas y Productos de Ingeniería Relacionados</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link href="/products/jumbo-glass" className="rounded-lg border border-[#DAA745]/40 bg-[#DAA745]/10 p-4 hover:border-[#DAA745] transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Producto (Hasta 3.3m x 15m)</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Vidrio Arquitectónico Jumbo de Gran Formato</div>
            </Link>
            <Link href="/tools/glass-container-load-calculator" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Calculator</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Calculadora de Carga de Contenedor de Vidrio</div>
            </Link>
            <Link href="/tools/glass-max-panel-size-calculator" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Calculator</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Calculadora de tamaño máximo de panel</div>
            </Link>
            <Link href="/blog/laminated-glass-complete-guide" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">Guía principal</div>
              <div className="text-base font-semibold text-[#F2F0ED]">Guía Completa de Vidrio Laminado</div>
            </Link>
          </div>
        </div>
      </section>
    </main>;
}