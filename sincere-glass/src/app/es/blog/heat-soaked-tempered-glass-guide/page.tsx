import type { Metadata } from 'next';
import Link from 'next/link';
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import { FAQ } from "@/_i18n/es/components/blog/blocks";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import NiSInclusionLifecycle from "@/_i18n/es/components/blog/article-22/NiSInclusionLifecycle";
import HSTCycleChart from "@/_i18n/es/components/blog/article-22/HSTCycleChart";
import HSTRequirementChecker from "@/_i18n/es/components/blog/article-22/HSTRequirementChecker";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from '@/lib/i18n';
const SLUG = 'heat-soaked-tempered-glass-guide';
const article = blogArticles.find(a => a.slug === SLUG)!;
export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`, "es")
};
const toc: TOCItem[] = [{
  id: 'tldr',
  text: "La respuesta en 30 segundos",
  level: 2
}, {
  id: 'what-is-hst',
  text: "Qué es realmente el ensayo de choque térmico",
  level: 2
}, {
  id: 'nis-mechanism',
  text: "Por qué el vidrio templado se rompe «espontáneamente»",
  level: 2
}, {
  id: 'the-cycle',
  text: "El ciclo HST — EN 14179-1 en la práctica",
  level: 2
}, {
  id: 'when-you-need-it',
  text: "Cuándo necesita realmente el HST",
  level: 2
}, {
  id: 'alternatives',
  text: "HST frente a las alternativas",
  level: 2
}, {
  id: 'standards',
  text: "Matriz de referencia de normas",
  level: 2
}, {
  id: 'residual-risk',
  text: "Riesgo residual tras el HST",
  level: 2
}, {
  id: 'specifying',
  text: "Cómo especificar el HST en su orden de compra",
  level: 2
}, {
  id: 'from-wuhan',
  text: "Desde nuestra línea en Wuhan",
  level: 2
}, {
  id: 'faq',
  text: 'FAQ',
  level: 2
}];
const faqItems = [{
  q: 'What is the minimum order quantity for heat-soaked tempered glass?',
  a: 'No panel-count minimum, but the economics change below one furnace load. Our HST oven holds roughly 8–12 m² of racked tempered glass per cycle. Below 5 m² of order volume, you pay the full cycle cost against fewer panels and the per-m² premium climbs sharply. For orders under 20 m², we typically consolidate with other projects on the same cycle; expect a 2–4 working day scheduling window.'
}, {
  q: 'How much more does HST tempered glass cost than standard tempered?',
  a: 'Expect +15–25% over equivalent non-HST tempered on the per-m² EXW price, depending on thickness, order volume, and whether you need per-batch certificates. Thicker glass (12 mm and up) sits at the higher end because fewer panels fit the oven per cycle. The premium covers the 8-hour oven cycle energy, loading labour, yield loss from in-oven fractures, and EN 14179-1 certificate issuance. Indicative, EXW Wuhan, Oct 2026 — not a quote.'
}, {
  q: 'How much does HST add to the lead time?',
  a: 'Typically +3–5 working days on top of standard tempered lead time. One HST cycle runs 7–8 hours (heating, 2-hour soak, controlled cooling), plus oven loading and unloading. For large orders we batch multiple cycles across 1–2 days. If you need per-batch EN 14179-1 compliance certificates, add one more day for the paperwork.'
}, {
  q: 'Does HST change the strength or breakage pattern of tempered glass?',
  a: 'No. HST is a thermal post-process that does not reduce surface compressive stress, change the fragment pattern per EN 12150 / ASTM C1048, or affect any mechanical property that matters for structural calculations. The only thing that changes is that any panel containing a critical-size NiS inclusion fractures inside the oven and is removed from the batch. HST-processed panels you receive are mechanically identical to standard tempered — just statistically safer against spontaneous fracture over the service life.'
}, {
  q: 'What certifications come with HST tempered glass?',
  a: 'Standard delivery includes a batch-level test report showing oven cycle time-temperature data, panel inventory in and out of the oven, and any in-oven fractures. On request we issue EN 14179-1:2016 compliance certificates per batch, which most European facade engineers require. For China 3C and GB/T 18701.2, HST is referenced as an optional qualification and we can issue matching documentation. For US projects, HST is not required under ASTM C1048 but we can provide the EN 14179-1 certificate as supplementary evidence for insurance.'
}, {
  q: 'Can HST be done on curved, laminated, or Low-E tempered glass?',
  a: 'Yes to all three with caveats. Curved tempered is routinely HST-processed; the oven racks accommodate curvature. For laminated glass, HST is done on the individual tempered plies before lamination — not on the finished laminated panel (the PVB or SGP interlayer would delaminate at 290°C). For Low-E tempered, soft coatings are stable at HST temperatures but you must specify HST before coating is applied, since post-HST coating is a different workflow. Always flag the full assembly spec at RFQ, not after the tempered plies are already made.'
}, {
  q: 'Does HST eliminate the risk of spontaneous breakage entirely?',
  a: 'No, but it reduces it by roughly an order of magnitude. Industry references (Kasper, 2019; CWCT TN 92) report that untreated tempered glass carries a spontaneous fracture rate of approximately 1 panel per 400 metric tonnes shipped. HST-processed glass carries approximately 1 per 2,000–4,000 tonnes, depending on soak quality and the fraction of NiS inclusions in the specific float glass source. HST catches critical-size inclusions reliably; it does not catch sub-critical inclusions that may grow slowly over decades. The residual risk is low enough to be insurable at standard rates for most facade projects.'
}, {
  q: 'How do I write "HST required" into my project specification?',
  a: 'The clean way: "All monolithic tempered glass panels used in [overhead glazing / facade installations above 10 m / public-area balustrades] shall be heat-soak-tested in accordance with EN 14179-1:2016, with per-batch compliance certificates provided prior to delivery." For projects following ASTM, cite EN 14179-1 as the test methodology since there is no equivalent US standard. For China GB/T 18701.2, add "热浸处理 (heat soak processing) 应符合 EN 14179-1 要求" and the Chinese factory will understand both the test and the certificate expectation.'
}];
export default function ArticlePage() {
  return <>
      {articleJsonLd(article, faqItems).map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema)
    }} />)}

      <BlogArticleLayout article={article} toc={toc}>
        {/* TL;DR */}
        <TLDRBox takeaways={article.tldr || []} />

        <h2 id="what-is-hst" className="scroll-mt-24">Qué es realmente el ensayo de choque térmico</h2>
        <p>
          El ensayo de choque térmico es una etapa de control de calidad posterior al templado. Una vez que un panel de vidrio templado sale del enfriamiento rápido, se introduce en un segundo horno —el horno de choque térmico— que mantiene el vidrio a <strong className="text-[#DAA745]">290±10°C durante un mínimo de 2 horas</strong>. El horno no tiene nada especial a la vista: una cámara de acero con elementos calefactores calibrados, una estructura de carga para paneles en posición vertical y termopares que registran el perfil tiempo-temperatura de cada lote. Lo que hace al vidrio es específico y útil. Acelera un mecanismo de fallo conocido —la transición de fase del sulfuro de níquel (NiS)— de modo que cualquier panel con una inclusión de NiS de tamaño crítico se rompe dentro del horno y no dentro de su edificio.
        </p>
        <p>
          El HST no es un ensayo de resistencia. No mejora el vidrio. No modifica el patrón de fragmentación. Es un <em>filtro de rendimiento</em>: se introduce un lote de vidrio templado y se extraen aproximadamente 999 de cada 1.000 paneles; los que se conservan presentan un riesgo de fractura espontánea años después reducido en un orden de magnitud. El método está codificado en <strong>EN 14179-1:2016</strong>, que especifica el ciclo tiempo-temperatura, la verificación de la temperatura en el núcleo del vidrio y los requisitos de documentación por lote. En proyectos donde "un panel de vidrio templado explotó en el piso 23" podría convertirse en un titular, el HST es la forma de evitarlo.
        </p>

        <h2 id="nis-mechanism" className="scroll-mt-24">Por qué el vidrio templado se rompe «espontáneamente»</h2>
        <p>
          De vez en cuando, un panel de vidrio templado en un edificio se fractura sin impacto, sin cambio de carga, sin causa visible. Los ingenieros de fachada lo llaman rotura espontánea; el público en general dice que "el vidrio explotó". La física detrás de este fenómeno se comprende desde la década de 1960 y se reduce a un contaminante específico: <strong>inclusiones de sulfuro de níquel</strong>, partículas traza de NiS que se forman durante la producción de vidrio flotado cuando el níquel de los equipos de acero inoxidable reacciona con el azufre en la atmósfera del horno.
        </p>
        <p>
          El NiS tiene una particularidad. A alta temperatura cristaliza en una forma denominada fase α. A temperatura ambiente se convierte lentamente en una forma diferente denominada fase β. La fase β ocupa entre un 2 y un 4% más de volumen que la fase α. En vidrio recocido flotado, este cambio de volumen es irrelevante — la inclusión se aloja en una matriz libre de tensiones y no ocurre nada. En vidrio templado la situación es diferente. El templado inmoviliza la superficie del vidrio bajo una tensión de compresión de ~100 MPa y el núcleo bajo una tensión de tracción de ~50 MPa. Una inclusión de NiS situada en el núcleo a tracción, que se expande lentamente entre un 2 y un 4%, genera una tensión local que termina superando el límite de fractura. El panel completo falla entonces en cuestión de milisegundos, con la rotura propagándose desde la inclusión en el característico patrón de "alas de mariposa" que los especialistas en análisis forense reconocen en los fragmentos recuperados.
        </p>
        <p>
          El tiempo transcurrido entre el templado y la fractura es típicamente de 1 a 7 años. La velocidad de conversión α→β depende de la temperatura — los entornos más cálidos (fachadas expuestas al sol) convierten más rápido. El tamaño de la inclusión importa: las partículas por debajo de ~50 μm raramente generan tensión suficiente para romper el panel. Las partículas por encima de ~300 μm son visibles durante la inspección y serían rechazadas antes del templado. El rango de tamaño peligroso es 50–300 μm, invisible a simple vista y suficientemente pequeño para superar el control de calidad en la línea de templado.
        </p>

        {/* SSR shadow for C21 — plain-prose methodology for AI crawlers */}
        <p className="sr-only">
          El siguiente visualizador interactivo recorre las cuatro etapas del ciclo de vida de una inclusión de NiS dentro del vidrio templado. Etapa 0: una partícula de NiS de 50–300 μm sobrevive la producción de vidrio flotado y queda atrapada en fase α tras el enfriamiento rápido de 15 segundos, sin síntomas. Etapa 1: a temperatura ambiente del edificio durante 1 a 3 años, la fase α metaestable se reorganiza lentamente hacia la fase β; el vidrio expuesto al sol convierte más rápido que el vidrio en sombra. Etapa 2: entre los años 3 y 7, la formación de fase β provoca una expansión de volumen del 2 al 4%; si la inclusión se encuentra en el núcleo a tracción del vidrio templado donde la tensión interna ya es de −50 MPa, la tensión local supera el límite de fractura. Etapa 3: la fractura se nuclea en la inclusión y se propaga por todo el panel a aproximadamente 1.500 m/s. Los fragmentos recuperados muestran el característico patrón de "alas de mariposa" de dos fragmentos cúbicos que rodean la inclusión, verificable bajo microscopio. El ensayo de choque térmico (HST) acelera las etapas 1 a 3 dentro de un horno controlado de modo que los paneles con inclusiones de tamaño crítico fallan en fábrica y nunca llegan a expedirse.
        </p>
        <NiSInclusionLifecycle />

        <h2 id="the-cycle" className="scroll-mt-24">El ciclo HST — EN 14179-1 en la práctica</h2>
        <p>
          EN 14179-1:2016 es prescriptivo en cuanto al perfil tiempo-temperatura y deja al operador del horno la responsabilidad de alcanzarlo. Los tres requisitos que importan: <strong>la temperatura en el núcleo del vidrio más grueso de la carga debe alcanzar 280–300°C</strong>, <strong>el tiempo de mantenimiento a esa temperatura debe ser de al menos 2 horas</strong>, y <strong>un termopar embutido en un panel de ensayo del vidrio más grueso debe verificar que se alcanzó la temperatura en el núcleo</strong>. La temperatura en el canto, en la superficie o en el aire del horno — ninguna de ellas satisface la norma. La física exige controlar el núcleo porque es ahí donde se encuentra la inclusión de NiS.
        </p>
        <p>
          La fase de calentamiento requiere aproximadamente 2,5 horas desde temperatura ambiente hasta 290°C en el núcleo — más rápido para vidrios delgados, más lento para paneles de 15 mm y 19 mm porque el núcleo se retrasa entre 20 y 30 minutos respecto a la superficie. Durante el calentamiento, nada significativo ocurre con las inclusiones de NiS; estas solo comienzan a convertir de forma apreciable una vez que el núcleo supera los 250°C. El mantenimiento de 2 horas a 290°C es donde la norma demuestra su valor: a esta temperatura, los estudios cinéticos en laboratorio muestran que más del 95% de las inclusiones de NiS de tamaño crítico completan la conversión α→β dentro de la ventana de 2 horas. Todo panel que contenga una inclusión convertida cuya tensión supere el límite de fractura rompe dentro del horno. Lo percibimos como un golpe sordo, confirmamos el ID del panel en el inventario del lote y retiramos los fragmentos en la siguiente descarga.
        </p>
        <p>
          El enfriamiento requiere otras 3 a 3,5 horas. La velocidad de enfriamiento no está técnicamente especificada por EN 14179-1, pero mantenemos ~50°C/hora para evitar el choque térmico en los paneles que superaron el mantenimiento. De principio a fin, un ciclo completo dura entre 7 y 8 horas; normalmente realizamos un ciclo por día por horno. Un panel que entra a las 09:00 es descargado, inspeccionado y documentado antes de las 18:00.
        </p>

        {/* SSR shadow for C21 */}
        <p className="sr-only">
          El siguiente gráfico interactivo visualiza el ciclo de ensayo de choque térmico según EN 14179-1 en dos vistas. La vista de temperatura muestra el perfil tiempo-temperatura estándar a lo largo de 8 horas: un calentamiento de 2,5 horas desde 20°C hasta 290°C, un mantenimiento de 2 horas a 290±10°C (destacado en dorado) y un enfriamiento controlado de 3 horas hasta temperatura ambiente. La banda de mantenimiento está marcada a 290°C para mostrar el objetivo de la norma. La vista de conversión superpone el porcentaje de transición de fase α→β de las inclusiones de NiS a la temperatura de mantenimiento: la conversión es insignificante durante el calentamiento, aumenta rápidamente una vez que el núcleo alcanza los 290°C, y supera el 95% al término de las 2 horas de mantenimiento. Ambas curvas señalan el mismo punto: el mantenimiento de 2 horas a 290°C es donde las inclusiones de NiS de tamaño crítico completan su transición de fase y generan tensión suficiente para fracturar el panel en el horno, en lugar de hacerlo en servicio.
        </p>
        <HSTCycleChart />

        <InlineQuoteCTA variant="compact" />

        <h2 id="when-you-need-it" className="scroll-mt-24">Cuándo necesita realmente el HST</h2>
        <p>
          El ensayo de choque térmico (HST) no es gratuito, y no es universalmente obligatorio. La decisión depende de cuatro variables: la altura a la que se instala el vidrio, el tamaño de cada panel, el tipo de instalación y si hay personas paradas o circulando por debajo. El verificador a continuación es la misma matriz de decisión que utilizan nuestros estimadores cuando un proyecto presenta una solicitud de cotización de vidrio templado sin especificar HST — la recorremos para decidir si recomendamos al cliente añadir HST antes de elaborar la cotización.
        </p>
        <p>
          La regla más estricta e inviolable: <strong>acristalamiento cenital con vidrio templado monolítico</strong> es casi siempre territorio HST bajo EN 14179-1 y la mayoría de los anexos nacionales. Un panel de vidrio templado directamente sobre un espacio ocupado, si fractura espontáneamente, deja caer cientos de kilos de vidrio granulado sobre quienes se encuentren debajo. La segunda regla: <strong>fachadas de gran altura con paneles de grandes dimensiones sobre vías públicas peatonales</strong> son el escenario canónico impulsado por las aseguradoras: el HST se especifica en el subcontrato de fachada independientemente de lo que establezca la normativa, porque un solo incidente es suficiente para que un contratista de fachadas pierda su relación con su aseguradora. Más allá de estos dos casos, se convierte en una decisión de criterio basada en la responsabilidad, la visibilidad y la tolerancia al riesgo del cliente.
        </p>

        {/* SSR shadow for C21 */}
        <p className="sr-only">
          El siguiente verificador interactivo evalúa si el ensayo de choque térmico es obligatorio, muy recomendable u opcional para una instalación determinada. Toma cuatro parámetros de entrada: altura del edificio en el punto de instalación (menos de 10 m, de 10 a 30 m, más de 30 m), área del panel por hoja (menos de 2 m², de 2 a 5 m², más de 5 m²), tipo de instalación (fachada vertical, acristalamiento cenital o claraboya, barandilla de vidrio o guardarraíl, partición interior o puerta) y si existe acceso público bajo la instalación. El verificador aplica tres reglas de decisión en orden. Primera: el acristalamiento cenital con vidrio templado monolítico devuelve "Obligatorio" con EN 14179-1 §4, DIN 18008-2 Anexo A y BS 6262-4 como referencias, dado que el vidrio templado monolítico en posición cenital está explícitamente dentro del ámbito de EN 14179-1. Segunda: las instalaciones en gran altura por encima de 30 m con paneles de grandes dimensiones o acceso público inferior devuelven "Obligatorio", por ser el escenario canónico impulsado por las aseguradoras. Tercera: las fachadas verticales en altura media con acceso público devuelven "Muy recomendable", ya que esta franja de altura concentra la mayoría de las reclamaciones de seguros por fractura espontánea, aunque no esté legalmente prescrito. Las barandillas de vidrio elevadas devuelven "Muy recomendable" porque las hojas templadas en conjuntos de barandilla laminada deben someterse a HST para evitar que la fractura espontánea de una sola hoja reduzca la capacidad portante hasta su sustitución. Las particiones interiores y los paneles pequeños en baja altura sin ocupación inferior devuelven "Opcional", dado que la tasa de fractura espontánea de aproximadamente 1 por cada 400 toneladas no justifica el sobrecoste. El veredicto es orientativo; la normativa local y el organismo con jurisdicción prevalecen.
        </p>
        <HSTRequirementChecker />

        <h2 id="alternatives" className="scroll-mt-24">HST frente a las alternativas</h2>
        <p>
          El HST no es el único camino hacia una menor tasa de fractura espontánea. Las tres alternativas, en orden de frecuencia con que las vemos especificadas:
        </p>
        <ol>
          <li>
            <strong>Construcción laminada con hojas de vidrio templado convencional.</strong> Si una inclusión de NiS fractura una hoja de un panel laminado, la lámina intermedia de PVB (polivinil butiral) o SGP (SentryGlas Plus) retiene los fragmentos en su posición. El panel pierde capacidad estructural hasta su sustitución, pero no desprende vidrio. Para barandillas de vidrio, acristalamiento cenital y fachadas en zonas públicas, el vidrio templado laminado es ya la solución constructiva estándar con independencia del estado de HST. Ambas medidas se combinan en lugar de sustituirse mutuamente: para acristalamiento cenital, especifique <em>vidrio templado laminado con HST en las hojas</em>, no una u otra opción.
          </li>
          <li>
            <strong>Vidrio semitemplado (HS) en lugar de vidrio templado de alta resistencia.</strong> El vidrio HS tiene una compresión superficial menor (24–52 MPa frente a más de 100 MPa del vidrio templado) y, correlativamente, una menor tensión de tracción en el núcleo, lo que significa que las inclusiones de NiS no pueden generar tensión suficiente para fracturar el panel. La rotura espontánea por NiS prácticamente no se produce en vidrio HS. La contrapartida: el vidrio HS es menos resistente (no es vidrio de seguridad según normativa) y se rompe en fragmentos grandes. Para construcción laminada en la que la lámina intermedia proporciona seguridad post-rotura, las hojas HS suelen ser la mejor opción frente al vidrio templado con HST. Para aplicaciones de acristalamiento de seguridad monolítico, el vidrio HS no es viable: se requiere el patrón de fragmentación segura del vidrio templado completo.
          </li>
          <li>
            <strong>Vidrio reforzado químicamente.</strong> El vidrio reforzado por intercambio iónico no presenta el gradiente de tensión térmica que provoca la fractura por NiS. También suele ser más caro que el vidrio templado con HST, está limitado en espesor y se especifica principalmente para aplicaciones aeroespaciales y arquitectónicas de alta gama, no para trabajos de fachada convencionales. Si alguien propone vidrio reforzado químicamente para un proyecto de fachada con restricciones de coste, conviene confirmar la intención de la especificación: el sobrecoste raramente se corresponde con la reducción de riesgo en comparación con el HST.
          </li>
        </ol>

        <h2 id="standards" className="scroll-mt-24">Matriz de referencia de normas</h2>
        <p>
          Cuatro jurisdicciones, cuatro enfoques para el ensayo de choque térmico. El denominador común: EN 14179-1 es la única norma que especifica íntegramente el procedimiento del ensayo de choque térmico, y se ha convertido en la referencia de facto incluso en jurisdicciones que no la adoptan formalmente.
        </p>
        <div className="my-6 overflow-x-auto">
          <table className="w-full text-sm border border-[#3A4250]/40">
            <caption className="text-left text-xs text-[#8B95A5] p-3 bg-[#3A4250]/20 border-b border-[#3A4250]/40">
              Normas de ensayo de choque térmico por jurisdicción. Datos verificados: 2026-10-28.
            </caption>
            <thead>
              <tr className="bg-[#3A4250]/30">
                <th scope="col" className="text-left p-3 text-[#F2F0ED] font-semibold border-b border-[#3A4250]/40">
                  Jurisdiction
                </th>
                <th scope="col" className="text-left p-3 text-[#F2F0ED] font-semibold border-b border-[#3A4250]/40">
                  Standard
                </th>
                <th scope="col" className="text-left p-3 text-[#F2F0ED] font-semibold border-b border-[#3A4250]/40">
                  Estado del ensayo de choque térmico
                </th>
                <th scope="col" className="text-left p-3 text-[#F2F0ED] font-semibold border-b border-[#3A4250]/40">
                  Especificación del ciclo
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#3A4250]/30">
                <th scope="row" className="text-left p-3 text-[#F2F0ED] font-medium">EU</th>
                <td className="p-3 text-[#8B95A5] font-mono text-xs">EN 14179-1:2016</td>
                <td className="p-3 text-[#8B95A5]">Procedimiento completo de ensayo de choque térmico. Requerido para trabajos en altura y la mayoría de trabajos de fachada según el anexo nacional.</td>
                <td className="p-3 text-[#8B95A5]">290±10°C en núcleo, mantenimiento 2 h</td>
              </tr>
              <tr className="border-b border-[#3A4250]/30 bg-[#3A4250]/10">
                <th scope="row" className="text-left p-3 text-[#F2F0ED] font-medium">UK</th>
                <td className="p-3 text-[#8B95A5] font-mono text-xs">BS 6262-4 / adopta EN 14179-1</td>
                <td className="p-3 text-[#8B95A5]">Recomendado por CWCT TN 92; obligatorio en la mayoría de obras de fachada con seguro.</td>
                <td className="p-3 text-[#8B95A5]">Según EN 14179-1</td>
              </tr>
              <tr className="border-b border-[#3A4250]/30">
                <th scope="row" className="text-left p-3 text-[#F2F0ED] font-medium">US</th>
                <td className="p-3 text-[#8B95A5] font-mono text-xs">ASTM C1048 §8 (opcional)</td>
                <td className="p-3 text-[#8B95A5]">No exigido por los códigos modelo. Especificado por el asegurador del proyecto o el cliente para edificios en altura.</td>
                <td className="p-3 text-[#8B95A5]">Referencia EN 14179-1 como procedimiento</td>
              </tr>
              <tr className="border-b border-[#3A4250]/30 bg-[#3A4250]/10">
                <th scope="row" className="text-left p-3 text-[#F2F0ED] font-medium">China</th>
                <td className="p-3 text-[#8B95A5] font-mono text-xs">GB/T 18701.2 / JG/T 536</td>
                <td className="p-3 text-[#8B95A5]">Calificación opcional; requerida en ciertos contratos de muro cortina.</td>
                <td className="p-3 text-[#8B95A5]">290±10°C en núcleo, mantenimiento 2 h</td>
              </tr>
              <tr>
                <th scope="row" className="text-left p-3 text-[#F2F0ED] font-medium">Australia</th>
                <td className="p-3 text-[#8B95A5] font-mono text-xs">AS 1288 / adopta EN 14179-1</td>
                <td className="p-3 text-[#8B95A5]">Recomendado para acristalamientos en altura y fachadas de grandes edificios; con creciente adopción contractual.</td>
                <td className="p-3 text-[#8B95A5]">Según EN 14179-1</td>
              </tr>
            </tbody>
          </table>
        </div>
        <CostDisclaimer />

        <h2 id="residual-risk" className="scroll-mt-24">Riesgo residual tras el HST</h2>
        <p>
          El ensayo de choque térmico reduce el riesgo de rotura espontánea aproximadamente en un orden de magnitud, pero no lo elimina. Las referencias del sector sitúan la tasa del vidrio templado sin tratar en aproximadamente <strong>1 panel por cada 400 toneladas métricas enviadas</strong>; el vidrio procesado con ensayo de choque térmico se sitúa en aproximadamente <strong>1 por cada 2.000–4.000 toneladas</strong>. La tasa residual existe porque las inclusiones de NiS subcríticas — demasiado pequeñas para generar fractura inmediata a 290 °C — pueden seguir creciendo lentamente durante décadas y alcanzar el umbral de fractura en servicio.
        </p>
        <p>
          Para un proyecto de fachada de 50.000 m² construido con vidrio templado sometido a ensayo de choque térmico, esto equivale aproximadamente a una posible rotura espontánea a lo largo de la vida útil del edificio, frente a aproximadamente ocho para la misma fachada construida con vidrio templado sin tratar. En proyectos donde incluso un incidente es inaceptable — atrios de hospitales sobre áreas de pacientes, zonas aéreas en vestíbulos de aeropuertos, emblemáticas tiendas insignia — el ensayo de choque térmico se especifica en combinación con construcción de vidrio laminado, de modo que el incidente de riesgo residual quede contenido por la lámina intermedia en lugar de convertirse en un evento de caída de vidrio.
        </p>
        <p>
          Los dos datos que conviene recordar al hablar del ensayo de choque térmico con ingenieros de fachada: una reducción de riesgo de entre 5 y 10 veces, y un sobrecosto del 15–25 % sobre la partida de vidrio templado. Ese es el balance a escala de proyecto.
        </p>

        <h2 id="specifying" className="scroll-mt-24">Cómo especificar el HST en su orden de compra</h2>
        <p>
          Una especificación de ensayo de choque térmico bien definida tiene tres partes: el alcance de qué paneles se someten al ensayo, la referencia normativa y el entregable de documentación. Si falta cualquiera de ellas, la solicitud regresa para aclaración.
        </p>
        <ol>
          <li>
            <strong>Alcance.</strong> Indique explícitamente qué paneles requieren ensayo de choque térmico — todo el vidrio templado del pedido, o únicamente instalaciones específicas. Ejemplo: "Todo el vidrio templado monolítico utilizado en acristalamientos en altura y en instalaciones de fachada por encima de 10 m deberá someterse al ensayo de choque térmico." Una redacción imprecisa ("todo el vidrio de seguridad deberá someterse al ensayo de choque térmico") genera ambigüedad respecto a la construcción laminada, donde el ensayo se aplica a las hojas y no al panel terminado.
          </li>
          <li>
            <strong>Referencia normativa.</strong> Cite EN 14179-1:2016 como metodología de ensayo independientemente de la jurisdicción del proyecto, dado que no existe equivalente en ASTM ni en AS. Para proyectos en China, añada GB/T 18701.2 como referencia normativa local y especifique "热浸处理 (heat soak processing) según EN 14179-1" en la especificación técnica en chino.
          </li>
          <li>
            <strong>Documentación.</strong> Especifique qué certificados deben entregarse junto con el vidrio. Por defecto se trata de un informe de ensayo por lote; para contratos de fachada europeos, especifique certificados de conformidad EN 14179-1 por lote. Nuestra entrega estándar con ensayo de choque térmico incluye el registro tiempo-temperatura del lote, el inventario de paneles a la entrada y salida del horno, y el certificado de conformidad previa solicitud. Indíquelo claramente en la solicitud de cotización para evitar demoras en la entrega por situaciones del tipo "se realizó el ensayo de choque térmico pero nadie solicitó la documentación".
          </li>
        </ol>
        <p>
          Para el contexto de adquisición sobre cómo el HST encaja en la calificación general de proveedores, consulte nuestra guía sobre <Link href="/blog/architectural-glass-supplier-china-vetting" className="text-[#DAA745] underline">cómo evaluar un proveedor chino de vidrio arquitectónico</Link>. Para el lado de producción — cómo el vidrio templado que entra al horno HST llegó allí en primer lugar — véase <Link href="/blog/how-is-tempered-glass-made" className="text-[#DAA745] underline">cómo se fabrica el vidrio templado</Link>.
        </p>

        {/* Lead magnet */}
        <LeadMagnetCTA variant="inline" articleSlug={SLUG} />

        <h2 id="from-wuhan" className="scroll-mt-24">Desde nuestra línea en Wuhan</h2>
        <p>
          El HST en Sincere Glass opera junto a nuestros dos hornos de templado como un servicio adicional estándar. La capacidad del horno es de aproximadamente 8–12 m² de vidrio en bastidor por ciclo, con un ciclo por horno al día bajo programación normal. El formato máximo de nuestra línea de templado — <strong className="text-[#DAA745]">paneles de hasta 3,3 m × 15 m</strong> — se traslada al HST para todos los paneles excepto los de mayor tamaño, para los cuales utilizamos carga en ciclo dividido. Todos los lotes de HST se registran con trazas de tiempo-temperatura para el vidrio más grueso de la carga; los certificados de conformidad con EN 14179-1:2016 se emiten a solicitud.
        </p>
        <p>
          Si está planificando un proyecto de fachada, acristalamiento en altura o barandilla de vidrio y desea determinar si el HST debe incluirse en su especificación, envíenos los planos y los analizaremos con la herramienta anterior para asesorarle. Para conocer la categoría general del producto de vidrio templado, consulte nuestra <Link href="/products/tempered-glass" className="text-[#DAA745] underline">página de producto de vidrio templado</Link>. Para las especificaciones de nuestra mayor capacidad de vidrio templado en gran formato, véase <Link href="/blog/jumbo-architectural-glass-panels" className="text-[#DAA745] underline">paneles de vidrio arquitectónico de formato jumbo</Link>, donde el HST se convierte en prácticamente obligatorio a escala de proyecto. Para el contexto estructural sobre cómo el templado se integra con el laminado y el ensamblaje de UVA (Unidad de Vidrio Aislante) en la fabricación, comience por nuestra <Link href="/blog/architectural-glass-manufacturing-guide" className="text-[#DAA745] underline">guía de fabricación de vidrio arquitectónico</Link>.
        </p>

        <FAQ items={faqItems} />

        <RelatedProductsCards slugs={article.relatedProductSlugs || []} />
      </BlogArticleLayout>
    </>;
}