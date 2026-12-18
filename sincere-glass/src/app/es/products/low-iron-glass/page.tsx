import type { Metadata } from "next";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
import Link from "next/link";
import Image from "next/image";
import { makeAlternates } from "@/lib/i18n";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import LowIronOpticalLab from "@/_i18n/es/components/products/low-iron/LowIronOpticalLab";
import LowIronSpecConfigurator from "@/_i18n/es/components/products/low-iron/LowIronSpecConfigurator";
import LowIronApplicationsMatrix from "@/_i18n/es/components/products/low-iron/LowIronApplicationsMatrix";
export const metadata: Metadata = {
  title: "Fabricante de Vidrio Extraclaro (Vidrio Flotado Ultraclaro) | Vidrio Jumbo de 4–19 mm | Sincere Glass",
  description: "Vidrio extraclaro de bajo contenido de hierro directo de fábrica (Fe2O3 < 0.01%, hasta 91.5% VLT (Transmitancia de Luz Visible)) fabricado en Wuhan, China. Vidrio templado, laminado, DVH (Vidrio Insulado) y con frita cerámica de hasta 3.3m x 15m.",
  alternates: makeAlternates("/products/low-iron-glass", "es"),
  openGraph: {
    title: "Fabricante de Vidrio Extraclaro (Baja Emisividad) | Sincere Glass",
    description: "Vidrio arquitectónico extraclaro con bajo contenido de hierro (4-19mm) con <0.01% de Fe2O3. Paneles jumbo de vidrio templado, laminado e insulado de hasta 3.3m x 15m, fabricados en nuestra planta de 20,000 m2 en Wuhan.",
    url: "https://sincereglass.com/products/low-iron-glass",
    type: "website",
    images: [{
      url: "https://sincereglass.com/images/products/low-iron.jpg",
      width: 1600,
      height: 900,
      alt: "Sincere Glass ultra-clear low iron architectural glass panels"
    }]
  }
};
const FAQ_ITEMS = [{
  q: "What makes low iron glass different from standard clear float glass?",
  a: "Low iron glass reduces ferric oxide (Fe2O3) from ~0.11% down to below 0.01%, eliminating the green edge tint and raising visible light transmittance (VLT) to 90%-91.5% at 4-10mm."
}, {
  q: "What is the maximum panel size Sincere Glass can fabricate in low iron glass?",
  a: "In our 20,000 m2 Wuhan facility, our tempering furnaces and laminating autoclaves process jumbo low iron panels up to 3.3m x 15m, covering monolithic tempered, laminated, and insulated glazing."
}, {
  q: "What is the minimum order quantity (MOQ) and lead time for low iron glass?",
  a: "Standard MOQ is 100 m2 for common thicknesses (6mm, 8mm, 10mm) and 200-500 m2 for 15mm/19mm or jumbo plates. Lead time is 15-20 working days for tempered and 20-25 working days for laminated or IGU."
}, {
  q: "How does Chinese Tier-1 low iron float compare to Vitro Starphire or Pilkington Optiwhite?",
  a: "Tier-1 Chinese ultra-clear float (CSG, Xinyi, Taiwan Glass) meets the same <0.01% Fe2O3 and ~91% VLT optical thresholds under GB 11614-2022 and ASTM C1036, while saving 20%-40% on raw substrate cost."
}, {
  q: "Can low iron glass be combined with Low-E coatings or ceramic frit?",
  a: "Yes. Low iron is the preferred substrate for pure white or pastel ceramic frit spandrels (preventing green color shift) and for neutral-appearance Low-E insulated glass units."
}, {
  q: "What certifications and test reports are provided with export shipments?",
  a: "All safety glass produced in our Wuhan plant carries China 3C certification (GB 15763 / GB/T 11944). We supply float mill test certificates referencing ASTM C1036, EN 572-2, or GB 11614, plus batch inspection reports."
}];
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://sincereglass.com/products/low-iron-glass#service",
  name: "Fabricación de Vidrio Extraclaro (Vidrio Arquitectónico Extraclaro)",
  serviceType: "Architectural Glass Manufacturing",
  category: "Vidrio arquitectónico",
  description: "Fabricación a medida de vidrio arquitectónico extraclaro con bajo contenido de hierro (Fe2O3 < 0.01%, 4-19mm), que incluye templado jumbo, laminado con PVB (polivinil butiral)/SGP (SentryGlas Plus), unidades de vidrio insulado (DVH) y frita cerámica de hasta 3.3m x 15m.",
  provider: {
    "@type": "Organization",
    "@id": "https://sincereglass.com/#organization",
    name: "Sincere Glass",
    url: "https://sincereglass.com"
  },
  areaServed: "Worldwide",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Architects, Facade Contractors, Glass Distributors, Commercial Developers"
  },
  url: "https://sincereglass.com/products/low-iron-glass"
};
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map(item => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a
    }
  }))
};
export default function LowIronGlassProductPage() {
  return <main className="bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(serviceSchema)
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }} />

      {/* 1. Split Architectural Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">{"Flotado Arquitectónico Extraclaro | Fe2O3 < 0.01%"}</div>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Vidrio Extraclaro
              <span className="mt-2 block text-2xl font-semibold text-sky-400 sm:text-3xl">
                Claridad Cristalina Neutra hasta 3.3m x 15m
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              El vidrio extraclaro (vidrio flotado ultratransparente) reduce el contenido de óxido de hierro por debajo del 0.01%, eliminando el tinte verdoso en el borde del vidrio transparente estándar y elevando la transmitancia visible al 90%-91.5%. Se fabrica en nuestra planta de 20,000 m2 en Wuhan en paneles de vidrio templado monolítico, laminado con PVB (polivinil butiral)/SGP (SentryGlas Plus), insulado de baja emisividad (Low-E) y con frita cerámica blanca.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
                <div className="text-xs text-slate-400">Transmisión Luminosa</div>
                <div className="mt-1 text-xl font-bold text-sky-400">91.2%</div>
                <div className="text-[11px] text-slate-400">a 6mm (VLT (Transmitancia de Luz Visible))</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
                <div className="text-xs text-slate-400">Rango de espesor</div>
                <div className="mt-1 text-xl font-bold text-white">4 - 19 mm</div>
                <div className="text-[11px] text-slate-400">Flotado y Templado</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
                <div className="text-xs text-slate-400">Tamaño Jumbo Máximo</div>
                <div className="mt-1 text-xl font-bold text-white">3,3 x 15 m</div>
                <div className="text-[11px] text-slate-400">Templado y Lami</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
                <div className="text-xs text-slate-400">Standards</div>
                <div className="mt-1 text-xl font-bold text-white">ASTM / EN</div>
                <div className="text-[11px] text-slate-400">C1036 / EN 572-2</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
              <Image src="/images/products/low-iron.jpg" alt="Vidrio extraclaro de 12mm con borde pulido comparado con vidrio transparente estándar" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 42vw" />
            </div>
            <p className="mt-3 text-center text-xs text-slate-400">
              Perfil de borde pulido incoloro frente a vidrio flotado estándar con tinte verde
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive Optical Lab + SSR Methodology */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900">
            Claridad Óptica: Vidrio Extraclaro vs. Vidrio Flotado Transparente Estándar
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            <strong>Cómo funciona el comparador óptico:</strong> El vidrio flotado arquitectónico estándar contiene entre 0,10% y 0,15% de óxido férrico (Fe2O3), que absorbe la luz roja e intensifica el tinte verde a medida que el espesor aumenta de 4mm (90,0% VLT) a 19mm (79,0% VLT). El sustrato de vidrio extraclaro de Sincere Glass mantiene el Fe2O3 por debajo del 0,01%, conservando un VLT (Transmitancia de Luz Visible) del 91,5% a 4mm y del 88,4% a 19mm, con IRC (Índice de Reproducción Cromática) de 98-99.
          </p>
        </div>
        <LowIronOpticalLab />
      </section>

      {/* 3. Technical Specifications Table (C22 Compliant) */}
      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-slate-900">
            Especificaciones Técnicas y Capacidades de la Fábrica de Wuhan
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            Todo el vidrio extraclaro se procesa internamente en nuestras 4 líneas de corte inteligentes, 4 líneas de pulido de bordes, 2 hornos de templado, 2 autoclaves de laminado y 2 líneas de vidrio insulado.
          </p>

          <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm" aria-label="Especificaciones Técnicas del Vidrio Extraclaro de Sincere Glass">
              <caption className="border-b border-slate-200 bg-slate-100/70 px-5 py-3 text-left text-xs font-medium text-slate-600">
                Especificaciones de Vidrio Extraclaro de la Fábrica de Wuhan de Sincere Glass (Datos verificados: 2026-11-25; Normas: GB 11614-2022, ASTM C1036-21, EN 572-2:2012)
              </caption>
              <thead className="bg-slate-900 text-xs uppercase tracking-wider text-white">
                <tr>
                  <th scope="col" className="px-5 py-3.5">Parameter</th>
                  <th scope="col" className="px-5 py-3.5">Capacidad de Sincere Glass</th>
                  <th scope="col" className="px-5 py-3.5">Norma de Referencia / Notas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <th scope="row" className="px-5 py-3.5 font-semibold text-slate-900">Contenido de Óxido de Hierro (Fe2O3)</th>
                  <td className="px-5 py-3.5">{"< 0,01% en peso (típicamente 0,008%-0,010%)"}</td>
                  <td className="px-5 py-3.5">GB 11614-2022 Vidrio Flotado Extraclaro</td>
                </tr>
                <tr>
                  <th scope="row" className="px-5 py-3.5 font-semibold text-slate-900">Espesores Nominales</th>
                  <td className="px-5 py-3.5">4mm, 5mm, 6mm, 8mm, 10mm, 12mm, 15mm, 19mm</td>
                  <td className="px-5 py-3.5">6-12mm en stock; 15/19mm bajo pedido por lote</td>
                </tr>
                <tr>
                  <th scope="row" className="px-5 py-3.5 font-semibold text-slate-900">Tamaño Máximo Procesado</th>
                  <td className="px-5 py-3.5">Hasta 3.300 mm x 15.000 mm (vidrio jumbo)</td>
                  <td className="px-5 py-3.5">Templado y autoclave propio de 3,3m x 15m</td>
                </tr>
                <tr>
                  <th scope="row" className="px-5 py-3.5 font-semibold text-slate-900">Transmitancia de Luz Visible (6mm)</th>
                  <td className="px-5 py-3.5">91,0% - 91,5% (IRC 99)</td>
                  <td className="px-5 py-3.5">ISO 9050 / EN 410</td>
                </tr>
                <tr>
                  <th scope="row" className="px-5 py-3.5 font-semibold text-slate-900">Procesado Secundario</th>
                  <td className="px-5 py-3.5">Templado, con ensayo Heat Soak (HST), laminado con PVB/SGP, DVH (Vidrio Insulado), con frita cerámica, perforaciones/recortes CNC</td>
                  <td className="px-5 py-3.5">ASTM C1048, EN 12150, EN 14179, ASTM E2190</td>
                </tr>
                <tr>
                  <th scope="row" className="px-5 py-3.5 font-semibold text-slate-900">Sustratos Base Disponibles</th>
                  <td className="px-5 py-3.5">Vidrio flotado chino de primer nivel (CSG, Xinyi, Taiwan Glass); sustrato de marca importada bajo solicitud</td>
                  <td className="px-5 py-3.5">Certificados de ensayo de fábrica (MTC) suministrados por lote</td>
                </tr>
                <tr>
                  <th scope="row" className="px-5 py-3.5 font-semibold text-slate-900">Embalaje de exportación y MOQ (Pedido Mínimo)</th>
                  <td className="px-5 py-3.5">Cajas de madera contrachapada fumigada ISPM-15 / bastidores en A; MOQ 100 m2 (espesores en stock)</td>
                  <td className="px-5 py-3.5">FOB Wuhan / Shanghái / Ningbo o CIF</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Interactive Spec Configurator + C23 Quote Prefill */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900">
            Configurador de ensamblaje de fabricación y estimador de peso por contenedor
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            <strong>Cómo funciona el configurador de especificaciones:</strong> Seleccione un conjunto de fabricación (vidrio templado monolítico, vidrio laminado con PVB/SGP, DVH híbrido con extraclaro solo en la hoja exterior, DVH totalmente extraclaro o frita cerámica blanca), el espesor nominal de la hoja (5-19mm) y el área del proyecto. La herramienta calcula el peso unitario a 2.5 kg/m2/mm, el tonelaje métrico total, el número estimado de contenedores GP de 20 pies (con un límite de carga útil de 19.5 MT) y el plazo de entrega de la fábrica de Wuhan, y luego completa automáticamente su solicitud de cotización.
          </p>
        </div>
        <LowIronSpecConfigurator />
      </section>

      <InlineQuoteCTA variant="dark" />

      {/* 5. Interactive Applications Matrix */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900">
            Dónde el vidrio extraclaro ofrece el mayor retorno de inversión
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            <strong>Cómo funciona el selector de aplicaciones:</strong> Explore cuatro zonas arquitectónicas de alto impacto — mamparas de ducha y barandillas de vidrio sin marco, vitrinas de lujo para retail y museos, vidrios spandrel lacados en blanco por la cara posterior, y vidrios jumbo para muros cortina en vestíbulos — para revisar espesores recomendados, configuraciones de ensamblaje y normativas de construcción aplicables.
          </p>
        </div>
        <LowIronApplicationsMatrix />
      </section>

      {/* SG-FACTORY-VIDEOS-202612 */}
      <section className="border-t border-slate-200 bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">Imágenes de la Fábrica de Wuhan</p>
            <h2 className="mt-2 text-3xl font-bold text-white">Almacenamiento de producto terminado y despacho directo desde fábrica</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">Tras el corte, el pulido de bordes y el templado en nuestras líneas de Wuhan, los paneles terminados de vidrio arquitectónico se almacenan en bastidores de acero en A y se cargan directamente en la puerta de nuestra fábrica.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <div className="overflow-hidden rounded-xl">
                <YouTubeEmbed videoId="ISj_xLTZYEc" title="Almacenamiento en bastidores tipo A de vidrio arquitectónico terminado" aspectRatio="16/9" />
                <VideoSchema videoId="ISj_xLTZYEc" name="Finished architectural glass A-frame rack storage" description="Paneles de vidrio de seguridad arquitectónico terminados, organizados en bastidores tipo A de acero resistente dentro del almacén de Sincere Glass en Wuhan, antes del despacho." uploadDate="2026-12-01" duration="PT10S" />
              </div>
              <p className="mt-3 text-xs text-slate-400">Paneles de vidrio de seguridad terminados dispuestos en bastidores tipo A de acero en nuestro almacén de producto terminado en Wuhan.</p>
            </div>
            <div>
              <div className="overflow-hidden rounded-xl">
                <YouTubeEmbed videoId="7jN6dhjsXls" title="Camión de transporte de vidrio cargado saliendo de la puerta de la fábrica de Wuhan" aspectRatio="16/9" />
                <VideoSchema videoId="7jN6dhjsXls" name="Loaded glass transport truck departing Wuhan factory gate" description="Pedido de vidrio arquitectónico terminado cargado en un camión de transporte, saliendo de la puerta de la fábrica de Sincere Glass en Wuhan, China." uploadDate="2026-12-01" />
              </div>
              <p className="mt-3 text-xs text-slate-400">Envío de vidrio arquitectónico cargado saliendo directamente desde la puerta de nuestra fábrica en Wuhan.</p>
            </div>
          </div>
        </div>
      </section>
      {/* 6. Low Iron Technical Library (Cluster Hub Backlinks) */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Guías técnicas de ingeniería y aprovisionamiento de vidrio extraclaro
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Referencias técnicas detalladas de nuestro equipo de ingeniería para ayudarle a especificar, presupuestar y adquirir vidrio extraclaro.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/blog/low-iron-glass-complete-guide" className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-400 hover:shadow-md">
              <div className="text-xs font-semibold uppercase text-sky-700">Guía principal</div>
              <div className="mt-1 font-bold text-slate-900">Vidrio Extraclaro: Guía Completa para Especificadores</div>
              <p className="mt-1.5 text-xs text-slate-600">Física óptica, límites de Fe2O3, reglas de espesor y aplicaciones arquitectónicas completas.</p>
            </Link>
            <Link href="/blog/low-iron-glass-vs-clear-glass" className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-400 hover:shadow-md">
              <div className="text-xs font-semibold uppercase text-sky-700">Comparativa</div>
              <div className="mt-1 font-bold text-slate-900">Vidrio Extraclaro vs. Vidrio Flotado Transparente Estándar</div>
              <p className="mt-1.5 text-xs text-slate-600">Color de canto comparativo, curvas de VLT (Transmitancia de Luz Visible) y cuándo el vidrio flotado transparente estándar es suficiente.</p>
            </Link>
            <Link href="/blog/low-iron-glass-cost" className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-400 hover:shadow-md">
              <div className="text-xs font-semibold uppercase text-sky-700">Guía del Comprador</div>
              <div className="mt-1 font-bold text-slate-900">Desglose de Costos del Vidrio Extraclaro 2026</div>
              <p className="mt-1.5 text-xs text-slate-600">Matriz de precios FOB Wuhan y reglas de ingeniería de valor para reducir el sobrecosto entre un 30% y un 50%.</p>
            </Link>
            <Link href="/blog/starphire-vs-low-iron" className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-400 hover:shadow-md">
              <div className="text-xs font-semibold uppercase text-sky-700">Comparación de Marcas</div>
              <div className="mt-1 font-bold text-slate-900">Starphire vs. Vidrio Extraclaro</div>
              <p className="mt-1.5 text-xs text-slate-600">Cómo se comparan Vitro Starphire, Optiwhite y el vidrio flotado extraclaro chino de primer nivel.</p>
            </Link>
            <Link href="/blog/low-iron-glass-suppliers" className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-400 hover:shadow-md">
              <div className="text-xs font-semibold uppercase text-sky-700">Sourcing</div>
              <div className="mt-1 font-bold text-slate-900">Proveedores de Vidrio Extraclaro: Lista de Verificación para Compradores</div>
              <p className="mt-1.5 text-xs text-slate-600">Cómo auditar certificados de ensayo de fábrica (MTC) de plantas de vidrio flotado, tolerancias ópticas y embalaje de exportación.</p>
            </Link>
            <Link href="/blog/low-iron-tempered-glass" className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-400 hover:shadow-md">
              <div className="text-xs font-semibold uppercase text-sky-700">Specification</div>
              <div className="mt-1 font-bold text-slate-900">Guía de Especificaciones de Vidrio Templado Extraclaro</div>
              <p className="mt-1.5 text-xs text-slate-600">Compresión superficial, HST (ensayo Heat Soak) y tolerancias de herrajes para acristalamiento sin marco.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold text-slate-900">
          Preguntas Frecuentes
        </h2>
        <div className="mt-8 space-y-4">
          {FAQ_ITEMS.map((item, idx) => <div key={idx} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-bold text-slate-900">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.a}</p>
            </div>)}
        </div>
      </section>
        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:product-hub */}
        <section className="border-t border-slate-200 bg-slate-50 py-14">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Calculadoras de Ingeniería Interactivas</h2>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">Valide las dimensiones de los paneles de vidrio extraclaro y exporte la carga del contenedor antes de solicitar una cotización de fábrica.</p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/tools/glass-max-panel-size-calculator" className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-amber-500/70 hover:shadow-sm transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-700">Calculator</div>
              <h3 className="mt-1.5 text-base font-semibold text-slate-900 group-hover:text-amber-700 transition-colors">Calculadora de tamaño máximo de panel</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">Verifique los límites de paneles de vidrio extraclaro de 6mm a 19mm, de hasta 3.3m x 15m.</p>
            </Link>
            <Link href="/tools/glass-container-load-calculator" className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-amber-500/70 hover:shadow-sm transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-700">Calculator</div>
              <h3 className="mt-1.5 text-base font-semibold text-slate-900 group-hover:text-amber-700 transition-colors">Calculadora de carga de contenedor</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">Estime la disposición de caballetes en A y el peso del contenedor de 20ft / 40ft.</p>
            </Link>
            <Link href="/tools" className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-amber-500/70 hover:shadow-sm transition-all">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-700">Centro de Herramientas</div>
              <h3 className="mt-1.5 text-base font-semibold text-slate-900 group-hover:text-amber-700 transition-colors">Todas las Herramientas de Ingeniería del Vidrio</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">Explore las calculadoras de dimensionamiento de paneles, retorno de inversión térmico y logística.</p>
            </Link>
            </div>
          </div>
        </section>
    </main>;
}