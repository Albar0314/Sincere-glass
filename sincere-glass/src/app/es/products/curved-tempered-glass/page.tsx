import type { Metadata } from 'next';
import Link from "@/_i18n/es/components/LocalizedLink";
import { FAQ } from "@/_i18n/es/components/blog/blocks";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import RadiusEnvelopeExplorer from "@/_i18n/es/components/products/curved-tempered/RadiusEnvelopeExplorer";
import BendingProductionTimeline from "@/_i18n/es/components/products/curved-tempered/BendingProductionTimeline";
import CurvedApplicationShowcase from "@/_i18n/es/components/products/curved-tempered/CurvedApplicationShowcase";
import { makeAlternates } from '@/lib/i18n';
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
const CANONICAL = '/products/curved-tempered-glass';
export const metadata: Metadata = {
  title: "Vidrio Templado Curvado — Rₘᵢₙ 500mm a 6mm, Hasta 2,6m de Altura",
  description: "Vidrio templado curvado de eje único fabricado en nuestra línea de curvado-templado de Wuhan. Radio mínimo 500mm a 6mm, altura máxima de panel 2,6m, longitud de arco hasta 3m. Especificaciones completas, proceso de producción y rango de aplicaciones desde una fábrica de vidrio arquitectónico de 20.000 m².",
  keywords: ['curved tempered glass', 'bent tempered glass', 'cylindrical tempered glass', 'curved toughened glass', 'bent glass manufacturer', 'minimum bend radius', 'architectural curved glass', '弯钢玻璃', '弯曲钢化玻璃'],
  alternates: makeAlternates(CANONICAL, "es"),
  openGraph: {
    title: "Vidrio Templado Curvado | Sincere Glass",
    description: "Vidrio templado curvado de eje único. Rₘᵢₙ 500mm a 6mm. Hasta 2,6m de altura, 3m de longitud de arco. Producido en nuestra línea de curvado-templado de Wuhan.",
    type: 'website',
    images: ['/images/products/curved-tempered.jpg']
  }
};
const faqItems = [{
  q: 'What is the minimum bend radius you can produce in tempered glass?',
  a: 'On our Wuhan bending-tempering line, the minimum achievable radius is 500 mm at 6 mm thickness. The floor scales with thickness: 650 mm at 8 mm, 850 mm at 10 mm, 1,100 mm at 12 mm, 1,600 mm at 15 mm, and 2,200 mm at 19 mm. Below these values the quench cracks the inner curve. For tighter radii you need cold-bent laminated construction, which we can supply the flat tempered plies for.'
}, {
  q: 'What is the maximum curved panel size you can produce?',
  a: 'Maximum panel height is 2,600 mm perpendicular to the curve. Maximum single-panel arc length (developed, not chord) is 3,000 mm at 10 mm thickness and above, dropping to 2,400 mm at 6 mm. Panels larger than this must be split into segments and butt-glazed with structural silicone at mullion joints.'
}, {
  q: 'Is curved tempered glass as strong as flat tempered glass?',
  a: 'Yes. Curved tempered glass is produced on the same bending-tempering line via the same heat-and-quench process as flat tempered, achieving the same 4–5× strength over annealed glass and the same safe granule fragmentation. It is certified to the same China GB 15763.2-2005 standard. The only production difference is the mold step during heating; the surface compressive stress and bulk tensile stress are equivalent.'
}, {
  q: 'Can curved tempered glass be laminated or combined into an IGU?',
  a: 'Yes. Curved tempered plies can be laminated with matching-radius partners using PVB or SGP interlayer in our autoclave, and curved laminated units can be assembled into curved IGUs using CNC-bent aluminum spacer bars that match the panel radius. All combinations extend the lead time (typically 35–45 working days for a curved tempered-laminated-IGU unit) because each fabrication step runs on a separate line.'
}, {
  q: 'What tolerance can I expect on radius and dimensions?',
  a: 'Standard radius tolerance is ±1 mm for radii above 1,000 mm, widening to ±1.5 mm near the minimum radius for a given thickness. Chord and arc dimensions hold ±1 mm. Panel-to-panel radius variance across a 20-panel order is typically ±1.5 mm end-to-end. Specifying ±3 mm fit tolerance at mullion joints absorbs this comfortably.'
}, {
  q: 'What is the lead time for a curved tempered glass order?',
  a: '18–25 working days from PO confirmation to ready-for-pickup for a single-radius order of 20–100 panels, EXW Wuhan. Mold fabrication (4–6 days) runs in parallel with glass procurement; bending-tempering runs 7–10 days; inspection and crating 2–3 days. Mixed-radii orders add roughly 3–4 days per additional unique radius. Sea freight to Europe or the US adds 30–40 days.'
}, {
  q: 'What certifications does your curved tempered glass carry?',
  a: 'All curved tempered glass we produce is certified to China GB 15763.2-2005 (Safety Glass for Buildings, Part 2: Tempered Glass) and carries China 3C (CCC) marking. For heat-soaked panels per EN 14179 (common in EU curtain-wall projects), we route panels through our heat-soak oven on request — add 48 hours to lead time. We can provide third-party test reports from CNAS-accredited laboratories on request.'
}, {
  q: 'Can you produce double-curved (spherical) tempered glass?',
  a: 'No tempering line in the industry can. Thermal gradients during the air quench cannot be balanced across two axes of curvature — the panel either cracks on the quench or arrives with warped optics unfit for architectural use. For true double-curved panels (dome segments, spherical skylights), the industry workaround is cold-bent laminated: flat tempered plies bent against the structure on site, locked by SGP interlayer. We supply the flat tempered plies and spec guidance for your facade contractor.'
}];

// Service JSON-LD (B2B custom-manufacture; not Product per preferences)
const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: "Fabricación de Vidrio Templado Curvado",
  serviceType: 'Architectural Glass Manufacturing',
  category: "Vidrio arquitectónico",
  description: "Vidrio templado curvado de eje único fabricado a medida en una línea de curvado-templado dedicada. Radio mínimo 500mm a 6mm de espesor, altura máxima de panel 2.600mm, longitud de arco desarrollada hasta 3.000mm. Certificado según GB 15763.2-2005.",
  provider: {
    '@type': 'Organization',
    name: 'Sincere Glass',
    url: 'https://sincereglass.com',
    logo: 'https://sincereglass.com/images/logo.png'
  },
  areaServed: {
    '@type': 'AdministrativeArea',
    name: 'Worldwide'
  },
  audience: {
    '@type': 'BusinessAudience',
    name: "Arquitectos, contratistas de fachadas, especificadores de acristalamiento, compras en construcción"
  },
  url: `https://sincereglass.com${CANONICAL}`
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: f.a
    }
  }))
};
export default function CurvedTemperedGlassPage() {
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(serviceSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />

      {/* ─── Hero ──────────────────────────────────────────────── */}
      <section className="relative bg-[#1C1F26] pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg viewBox="0 0 1200 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M 0 350 Q 600 50 1200 350" fill="none" stroke="#DAA745" strokeWidth="2" />
            <path d="M 0 380 Q 600 100 1200 380" fill="none" stroke="#DAA745" strokeWidth="1.5" opacity="0.6" />
            <path d="M 0 410 Q 600 150 1200 410" fill="none" stroke="#DAA745" strokeWidth="1" opacity="0.3" />
          </svg>
        </div>

        <div className="relative max-w-6xl mx-auto px-6">
          <nav className="text-xs text-[#8B95A5] mb-6">
            <Link href="/" className="hover:text-[#DAA745]">Inicio</Link>
            <span className="mx-2">/</span>
            <Link href="/products" className="hover:text-[#DAA745]">Productos</Link>
            <span className="mx-2">/</span>
            <span className="text-[#F2F0ED]">Vidrio Templado Curvado</span>
          </nav>

          <div className="inline-block px-3 py-1 rounded-full bg-[#DAA745]/10 border border-[#DAA745]/30 text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-4">
            Vidrio de seguridad arquitectónico · GB 15763.2
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F2F0ED] leading-[1.1] mb-6 max-w-4xl">
            Vidrio Templado Curvado
          </h1>
          <p className="text-lg md:text-xl text-[#8B95A5] leading-relaxed max-w-3xl mb-10">
            Vidrio templado curvado de eje único con la misma resistencia de 4–5× y rotura en gránulos seguros del vidrio templado plano, más la libertad geométrica para envolver una fachada, marquesina o barandilla de vidrio en una curva continua. Fabricado en nuestra línea de curvado-templado dedicada en Wuhan.
          </p>

          {/* Stat strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-t border-b border-[#3A4250]/40 py-6">
            {[{
            v: '500 mm',
            l: 'Min radius @ 6 mm'
          }, {
            v: '2,600 mm',
            l: 'Max panel height'
          }, {
            v: '3,000 mm',
            l: 'Max arc length'
          }, {
            v: '4–5×',
            l: 'Strength vs annealed'
          }].map(s => <div key={s.l} className="text-center px-3 border-r last:border-r-0 border-[#3A4250]/40">
                <div className="text-2xl md:text-3xl font-bold text-[#DAA745] font-mono mb-1">{s.v}</div>
                <div className="text-[10px] uppercase tracking-wider text-[#8B95A5]/80 font-semibold">{s.l}</div>
              </div>)}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#quote" className="inline-block px-6 py-3 bg-[#DAA745] hover:bg-[#c4952e] text-[#1C1F26] rounded-full text-sm font-semibold transition-colors">
              Solicitar cotización de vidrio curvado
            </a>
            <a href="#specs" className="inline-block px-6 py-3 border border-[#3A4250]/60 text-[#F2F0ED] hover:border-[#DAA745] rounded-full text-sm font-semibold transition-colors">
              Ver especificaciones completas
            </a>
          </div>
        </div>
      </section>

      {/* ─── What is curved tempered ───────────────────────────── */}
      <section className="bg-[#FAFAF8] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-10 max-w-3xl">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-3">
              Qué es en realidad
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1C1F26] mb-5">
              Vidrio templado curvado, conformado durante el enfriamiento rápido
            </h2>
            <p className="text-[#3A4250] leading-relaxed">
              El vidrio templado curvado comienza su proceso como una hoja plana de vidrio flotado. Se calienta a aproximadamente 620 °C en un horno horizontal de rodillos, se deforma sobre un molde cilíndrico de acero a medida mientras se ablanda, y luego se somete a enfriamiento rápido con aire en la posición curvada. El enfriamiento rápido fija tensiones de compresión en la superficie exterior y tensiones de tracción en el núcleo, de manera idéntica al templado plano. La única diferencia es la geometría en el momento en que se consolidan las tensiones.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[{
            k: 'Equivalent strength',
            v: 'Same 4–5× strength over annealed glass as flat tempered. Same safe-granule breakage per GB 15763.2. The curvature does not weaken the panel.'
          }, {
            k: 'Mold-formed geometry',
            v: 'A dedicated steel mold per unique radius, cut on CNC and hand-finished. Mold life: 300–500 panels. One-time cost amortized across order quantity.'
          }, {
            k: 'Single-axis only',
            v: 'Curves in one direction (cylindrical or conical). Double-curved (spherical) panels cannot be made on any tempering line — the quench physics forbid it.'
          }].map(item => <div key={item.k} className="p-6 rounded-xl bg-white border border-[#3A4250]/10 shadow-sm">
                <div className="text-sm font-semibold text-[#DAA745] mb-2 uppercase tracking-wider">
                  {item.k}
                </div>
                <p className="text-sm text-[#3A4250] leading-relaxed m-0">{item.v}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* ─── Production journey ────────────────────────────────── */}
      <section className="bg-[#1C1F26] py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-10 max-w-3xl">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-3">
              Proceso de producción
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-5">
              Del vidrio flotado en stock al panel curvado embalado
            </h2>
            <p className="text-[#8B95A5] leading-relaxed">
              Seis etapas, de 18 a 25 días hábiles para un pedido típico de radio único de entre 20 y 100 paneles. La etapa del molde es la que distingue la producción curvada: se ejecuta en paralelo con la adquisición del vidrio, por lo que no se añade al camino crítico en un primer pedido.
            </p>
          </div>
          <BendingProductionTimeline />
          <div className="mt-10">
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed videoId="FUGOpDGbca0" title="La línea de curvado y templado en operación" aspectRatio="16/9" autoLoad />
              <VideoSchema videoId="FUGOpDGbca0" name="Bending-tempering line in operation" description="Vidrio templado curvado de un solo eje siendo conformado sobre el molde en la fábrica de Sincere Glass en Wuhan." uploadDate="2026-11-03" duration="PT20S" /> {/* SG-PRODUCT-VIDEO-SCHEMA-V1 */}
            </div>
            <p className="mt-3 text-xs text-[#8B95A5]">Vidrio flotado cargado, calentado hasta superar el punto de ablandamiento, curvado al radio objetivo y sometido a enfriamiento rápido con aire en nuestro horno de templado curvado.</p>
          </div>
          {/* SG-FACTORY-VIDEOS-202612 */}
          <div className="mt-10">
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed videoId="_e_i5xgG_8g" title="Sellado de borde secundario con silicona en vidrio insulado curvado" aspectRatio="16/9" />
              <VideoSchema videoId="_e_i5xgG_8g" name="Curved insulated glass secondary silicone edge sealing" description="Sellado de borde secundario neumático con silicona estructural en unidades de vidrio insulado (DVH) con vidrio templado curvado en la planta de producción de Sincere Glass en Wuhan." uploadDate="2026-12-01" duration="PT28S" />
            </div>
            <p className="mt-3 text-xs text-[#8B95A5]">Sellado de borde secundario con silicona estructural aplicado a unidades de vidrio insulado (DVH) con vidrio templado curvado en nuestra planta de Wuhan.</p>
          </div>

        </div>
      </section>

      {/* ─── Radius envelope ───────────────────────────────────── */}
      <section className="bg-[#1C1F26] py-16 border-t border-[#3A4250]/40">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-10 max-w-3xl">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-3">
              Capacidades de producción
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-5">
              Lo que realmente fabricamos, por espesor
            </h2>
            <p className="text-[#8B95A5] leading-relaxed">
              Consulte las opciones de espesor para ver el radio mínimo, el arco máximo y las aplicaciones típicas que gestiona nuestra línea. Estos son los límites reales de producción, no aspiraciones. Especifique dentro de este rango y la cotización se ajustará a tolerancias estándar.
            </p>
          </div>
          <RadiusEnvelopeExplorer />
        </div>
      </section>

      <section className="bg-[#1C1F26] py-6 border-t border-[#3A4250]/40">
        <div className="max-w-5xl mx-auto px-6">
          <InlineQuoteCTA variant="compact" />
        </div>
      </section>

      {/* ─── Applications ──────────────────────────────────────── */}
      <section className="bg-[#1C1F26] py-20 border-t border-[#3A4250]/40">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-10 max-w-3xl">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-3">
              Aplicaciones
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-5">
              Proyectos que utilizan vidrio templado curvado
            </h2>
            <p className="text-[#8B95A5] leading-relaxed">
              Cinco categorías de aplicación habituales, cada una con el rango de radio típico y el espesor que vemos en las solicitudes de cotización. El patrón común a las cinco: el vidrio templado curvado se especifica donde los paneles planos facetados resultarían visiblemente segmentados, o donde la estructura detrás del vidrio ya es curva.
            </p>
          </div>
          <CurvedApplicationShowcase />
        </div>
      </section>

      {/* ─── Specifications ────────────────────────────────────── */}
      <section id="specs" className="bg-[#FAFAF8] py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-10 max-w-3xl">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-3">
              Especificaciones
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1C1F26] mb-5">
              Especificaciones técnicas completas
            </h2>
          </div>

          <div className="rounded-2xl border border-[#3A4250]/20 bg-white overflow-hidden">
            <table className="w-full text-sm" aria-label="Especificaciones del vidrio templado curvado">
              <caption className="sr-only">
                Especificaciones técnicas completas del vidrio templado curvado de Sincere Glass. Datos verificados en octubre de 2026.
              </caption>
              <tbody>
                {[['Glass type', 'Single-axis curved tempered (cylindrical or conical)'], ['Base glass', 'High-quality clear or tinted float glass'], ['Thickness range', '6, 8, 10, 12, 15, 19 mm'], ['Minimum radius', '500 mm at 6mm → 2,200 mm at 19mm'], ['Maximum panel height', '2,600 mm perpendicular to curve'], ['Maximum developed arc length', '3,000 mm (2,400 mm at 6mm)'], ['Radius tolerance', '±1 mm (±1.5 mm near Rₘᵢₙ)'], ['Chord & arc dimension tolerance', '±1 mm'], ['Edge finish options', 'Pencil, flat-polish, chamfer'], ['Hole / cutout capability', 'Yes, with CAD specification'], ['Strength', '4–5× annealed glass (per GB 15763.2)'], ['Breakage pattern', 'Safe cuboid granules (fragmentation test per GB 15763.2)'], ['Thermal resistance', '~ 3× ordinary float glass'], ['Standard', 'GB 15763.2-2005 (China); meets ASTM C1048 & EN 12150 equivalents'], ['Certification', 'China 3C (CCC); EN 14179 heat-soaking available on request'], ['Downstream processing', 'Can be laminated (PVB/SGP) or assembled into curved IGU'], ['Typical lead time', '18–25 working days (single radius, 20–100 panels)']].map(([k, v]) => <tr key={k} className="border-b border-[#3A4250]/10 last:border-b-0">
                    <th scope="row" className="text-left py-3 px-5 text-[#3A4250] font-semibold w-1/3 bg-[#FAFAF8]/60">
                      {k}
                    </th>
                    <td className="py-3 px-5 text-[#1C1F26]">{v}</td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── Why Sincere ───────────────────────────────────────── */}
      <section className="bg-[#1C1F26] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-10 max-w-3xl">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-3">
              Por qué adquirir vidrio curvado con Sincere Glass
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-5">
              Cuatro razones por las que los arquitectos envían sus RFQ de vidrio curvado aquí
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[{
            k: '500 mm Rₘᵢₙ at 6 mm',
            v: 'Tight-radius capability sits well below many Chinese factory lines. We quote radii other suppliers reject outright.'
          }, {
            k: 'Dual fabrication under one roof',
            v: 'Curved tempered + laminated autoclave + IGU assembly on adjacent lines in the same 20,000 m² facility. One supplier, one lead time, one shipment — not a three-vendor chain.'
          }, {
            k: 'Flat jumbo + curved on same site',
            v: 'Our sister flat line runs panels up to 3.3 m × 15 m. Projects that mix flat jumbo spandrels with curved feature glazing ship from one consolidated container.'
          }, {
            k: 'Pre-RFQ feasibility review',
            v: 'Send CAD before the RFQ and we run it against our line envelope first. You get a feasibility verdict before the clock starts, not after you have committed design.'
          }].map(item => <div key={item.k} className="p-6 rounded-xl bg-[#3A4250]/20 border border-[#3A4250]/40">
                <div className="text-base font-semibold text-[#DAA745] mb-2">
                  {item.k}
                </div>
                <p className="text-sm text-[#8B95A5] leading-relaxed m-0">{item.v}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* ─── FAQ ───────────────────────────────────────────────── */}
      <section className="bg-[#1C1F26] py-16 border-t border-[#3A4250]/40">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-6 max-w-3xl">
            <div className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-3">En nuestro almacén</div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#F2F0ED]">Paneles curvados en inventario de producto terminado</h2>
            <p className="mt-2 text-sm text-[#8B95A5]">Paneles de vidrio templado curvado terminados, listos para embalaje y envío en nuestro almacén de Wuhan. Prueba tangible de que lo que cotizamos, lo fabricamos.</p>
          </div>
          <div className="rounded-xl overflow-hidden">
            <YouTubeEmbed videoId="Ct-LqD0WTVg" title="Paneles curvados en inventario de producto terminado" aspectRatio="16/9" autoLoad />
            <VideoSchema videoId="Ct-LqD0WTVg" name="Curved tempered panels in finished-goods inventory" description="Paneles de vidrio templado curvado terminados, listos para envío en las instalaciones de Sincere Glass en Wuhan." uploadDate="2026-11-03" duration="PT20S" /> {/* SG-PRODUCT-VIDEO-SCHEMA-V1 */}
          </div>
        </div>
      </section>

      <section className="bg-[#1C1F26] py-16 border-t border-[#3A4250]/40">
        <div className="max-w-4xl mx-auto px-6">
          <FAQ items={faqItems} title="Preguntas frecuentes sobre vidrio templado curvado" />
        </div>
      </section>

      {/* ─── Final CTA ─────────────────────────────────────────── */}
      <section id="quote" className="bg-[#1C1F26] py-20 border-t border-[#3A4250]/40">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-4">
            ¿Tiene un plano de vidrio curvado?
          </h2>
          <p className="text-[#8B95A5] max-w-2xl mx-auto mb-8">
            Envíenos el archivo CAD o un croquis acotado y le devolveremos una evaluación de viabilidad conforme a nuestra capacidad de curvado y templado, junto con un precio indicativo EXW Wuhan, en un plazo de dos días hábiles.
          </p>
          <InlineQuoteCTA variant="default" />

          <div className="mt-10 pt-8 border-t border-[#3A4250]/40 text-sm text-[#8B95A5]">
            Lecturas relacionadas: <Link href="/blog/curved-glass-vs-flat-glass" className="text-[#DAA745] underline">Cuándo el vidrio curvado supera al vidrio templado plano</Link> &middot; <Link href="/products/tempered-glass" className="text-[#DAA745] underline">Vidrio templado plano</Link> &middot; <Link href="/products/laminated-glass" className="text-[#DAA745] underline">El vidrio laminado</Link>
          </div>
        </div>
      </section>
        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:product-hub */}
        <section className="border-t border-[#3A4250]/40 bg-[#1C1F26] py-14">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-2xl font-bold text-[#F2F0ED] tracking-tight">Herramientas de ingeniería y guías técnicas</h2>
            <p className="mt-2 text-sm text-[#8B95A5] max-w-2xl">Verifique los límites dimensionales, planifique el embalaje de exportación y compare el acristalamiento de fachada curvo frente al plano.</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/tools/glass-max-panel-size-calculator" className="group rounded-xl border border-[#3A4250]/50 bg-[#3A4250]/15 p-5 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">Calculator</div>
              <h3 className="mt-1.5 text-base font-semibold text-[#F2F0ED] group-hover:text-[#DAA745] transition-colors">Calculadora de tamaño máximo de panel</h3>
              <p className="mt-1.5 text-xs text-[#8B95A5] leading-relaxed">Verifique la longitud de arco, el espesor y la viabilidad del vidrio templado curvado.</p>
            </Link>
            <Link href="/tools/glass-container-load-calculator" className="group rounded-xl border border-[#3A4250]/50 bg-[#3A4250]/15 p-5 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">Calculator</div>
              <h3 className="mt-1.5 text-base font-semibold text-[#F2F0ED] group-hover:text-[#DAA745] transition-colors">Calculadora de carga de contenedor</h3>
              <p className="mt-1.5 text-xs text-[#8B95A5] leading-relaxed">Estime la superficie de la caja de exportación y el peso útil del contenedor.</p>
            </Link>
            <Link href="/blog/curved-glass-vs-flat-glass" className="group rounded-xl border border-[#3A4250]/50 bg-[#3A4250]/15 p-5 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">Comparativa</div>
              <h3 className="mt-1.5 text-base font-semibold text-[#F2F0ED] group-hover:text-[#DAA745] transition-colors">Vidrio curvado vs. vidrio plano</h3>
              <p className="mt-1.5 text-xs text-[#8B95A5] leading-relaxed">Multiplicadores de costo, radio mínimo de curvatura y compromisos del diseño facetado.</p>
            </Link>
            <Link href="/blog/curtain-wall-glass-specification" className="group rounded-xl border border-[#3A4250]/50 bg-[#3A4250]/15 p-5 hover:border-[#DAA745]/60 transition-colors">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">Facade</div>
              <h3 className="mt-1.5 text-base font-semibold text-[#F2F0ED] group-hover:text-[#DAA745] transition-colors">Especificación de Vidrio para Muro Cortina</h3>
              <p className="mt-1.5 text-xs text-[#8B95A5] leading-relaxed">Tolerancias de acristalamiento estructural y normas regionales de fachada.</p>
            </Link>
            </div>
          </div>
        </section>
    </>;
}