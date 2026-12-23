import type { Metadata } from "next";
import Link from "@/_i18n/es/components/LocalizedLink";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import FAQ from "@/_i18n/es/components/blog/blocks/FAQ";
import TechNote from "@/_i18n/es/components/blog/blocks/TechNote";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
import ConstructionMethodMatrix from "@/_i18n/es/components/blog/article-23/ConstructionMethodMatrix";
import ThermalStressSimulator from "@/_i18n/es/components/blog/article-23/ThermalStressSimulator";
import FacadeZonePicker from "@/_i18n/es/components/blog/article-23/FacadeZonePicker";
const SLUG = "spandrel-glass-guide";
const article = blogArticles.find(a => a.slug === SLUG)!;
export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`, "es")
};
const toc: TOCItem[] = [{
  id: "what-spandrel-does",
  text: "Qué hace realmente el vidrio spandrel",
  level: 2
}, {
  id: "spandrel-vs-shadow-box-vs-vision",
  text: "Spandrel vs Shadow Box vs Visión",
  level: 2
}, {
  id: "construction-methods",
  text: "Los 4 métodos de construcción",
  level: 2
}, {
  id: "thermal-stress",
  text: "Tensión térmica",
  level: 2
}, {
  id: "color-matching",
  text: "Coordinación cromática con el vidrio de visión",
  level: 2
}, {
  id: "facade-zone-spec",
  text: "Especificación por zonas de fachada",
  level: 2
}, {
  id: "common-mistakes",
  text: "5 errores frecuentes de especificación",
  level: 2
}, {
  id: "faq",
  text: "FAQ",
  level: 2
}];
const faqItems = [{
  q: "What is spandrel glass and how does it differ from vision glass?",
  a: "Spandrel glass is architectural glass installed over opaque facade zones (floor slabs, shear walls, mechanical floors) to conceal non-visible building elements while maintaining a continuous curtain-wall appearance. It differs from vision glass in that it has an opaque back treatment (ceramic frit, silicone opacifier, paint, or insulated panel) and typically requires heat treatment and sometimes heat-soak testing due to higher thermal stress exposure."
}, {
  q: "Why does spandrel glass break more often than vision glass?",
  a: "Spandrel glass traps solar heat against a sealed or insulated back cavity, producing edge-to-center temperature differentials of 40-60 degrees Celsius — three to five times higher than vision glass. Combined with dark absorbing frit colors and clean-cut edges with stress concentrations, this routinely exceeds the thermal fracture allowable of annealed or heat-strengthened glass. Fully tempered with heat-soak (HST) is the standard mitigation."
}, {
  q: "What is the recommended thickness for spandrel glass?",
  a: "For most commercial curtain-wall slab-edge spandrels, 6 mm or 8 mm monolithic heat-strengthened or fully tempered glass with ceramic frit is standard. Where fall-protection or impact loads apply, 6+6 laminated construction with PVB or SGP interlayer is specified. Insulated spandrel panels (IMP) use a 6 mm face over a 50-100 mm insulation core."
}, {
  q: "What is the minimum order quantity for custom spandrel glass from Sincere Glass?",
  a: "Our standard spandrel MOQ is 500 square meters per color per project, which lets us run a dedicated frit screen setup and heat-strengthening cycle. For complex projects with multiple frit colors, we accept 300 square meters per color with a shared setup fee. Smaller trial orders (50-100 square meters) are available for architect color mock-ups at a prototype rate."
}, {
  q: "How long is the lead time for ceramic frit spandrel glass?",
  a: "Standard colors from our in-house palette: 25-35 days from PO to ex-works, including frit application, heat treatment, and optional heat-soak testing. Custom color matching adds 10-14 days for sample approval. Insulated spandrel panel assemblies with sourced insulation cores: 45-55 days. Our 20,000 square meter Wuhan facility operates two heat-strengthening lines with 3.3 m by 15 m jumbo capacity."
}, {
  q: "What color-match tolerance can be achieved between spandrel and vision glass?",
  a: "Industry-standard target is Delta-E less than or equal to 2.5 under D65 illumination for slab-edge spandrels adjacent to vision glass. We achieve this by matching the vision-glass substrate (clear versus low-iron), controlling frit batch consistency, and sampling under the project's actual lighting conditions when provided. For critical facade exposures we can tighten to Delta-E less than or equal to 1.5 with extended color trials."
}];
export default function SpandrelGlassGuidePage() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema)
    }} />)}

      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["El vidrio spandrel es un producto de revestimiento de fachada, no un subtipo de vidrio: el vidrio es vidrio templado estándar o vidrio semitemplado; lo que lo convierte en spandrel es el tratamiento de opacidad aplicado en la cara posterior.", "Predominan 4 métodos constructivos: frita cerámica (predeterminado), opacificador de silicona (reducción de tensión térmica), reverso pintado (económico) y panel spandrel insulado (según normativa energética).", "La fractura térmica es el principal fallo en obra. La frita oscura + cavidad sellada + trasdosado aislante pueden llevar el Delta-T borde-centro por encima de 55 °C — se debe exigir el HST (ensayo Heat Soak) en colores oscuros.", "La igualación de color con el vidrio de visión es un problema de sistema, no de color de frita. El sustrato, la posición del recubrimiento y la coherencia entre partidas son los factores que determinan el Delta-E percibido.", "Especificación por zona de fachada: los cantos de forjado, los muros de cortante, los pilares perimetrales y las plantas de instalaciones tienen requisitos distintos en cuanto a comportamiento térmico, resistencia estructural y tolerancia cromática."]} />

        <h2 id="what-spandrel-does">Qué hace realmente el vidrio spandrel en una fachada</h2>

        <p>
          El vidrio spandrel es el vidrio arquitectónico opaco instalado sobre las partes de una fachada que no deben ser transparentes: losas de forjado, muros estructurales de cortante, plantas técnicas y pilares perimetrales. Visualmente, mantiene la superficie continua del muro cortina que confiere a los edificios comerciales modernos su carácter monolítico y reflectante. Funcionalmente, oculta la estructura y las instalaciones al tiempo que coordina con el vidrio de visión en color, sustrato y reflectancia, de modo que el edificio se lee como un único sistema de acristalamiento y no como dos.
        </p>

        <p>
          Un error común es creer que el spandrel es un producto de vidrio especial. No lo es. El spandrel es un método constructivo: una hoja de vidrio termotratado estándar con un tratamiento opaco aplicado en su cara posterior (la superficie n.º 4 en la nomenclatura de las unidades de vidrio insulado (DVH)). Lo que determina el éxito o el fracaso de una instalación spandrel casi nunca es el vidrio en sí, sino la selección del tratamiento de la cara posterior, la ingeniería térmica de la cavidad posterior, la clase de tratamiento térmico del vidrio y la coordinación de color con el vidrio de visión adyacente.
        </p>

        <p>
          Nuestra fábrica de Wuhan suministra vidrio spandrel mediante los cuatro métodos de construcción descritos a continuación. Esta guía refleja lo que realmente producimos en nuestras dos líneas de semitemplado (capacidad jumbo de 3,3 m × 15 m), lo que hemos tenido que rechazar en control de calidad y lo que hemos sido llamados a reemplazar en obra.
        </p>

        <h2 id="spandrel-vs-shadow-box-vs-vision">Spandrel vs Shadow Box vs vidrio de visión: quién va dónde</h2>

        <p>
          Tres elementos de fachada suelen confundirse en la fase inicial de diseño: el vidrio de visión, el vidrio spandrel y el shadow box. Cada uno ocupa una posición diferente en la fachada y tiene requisitos distintos de fabricación, comportamiento térmico y color.
        </p>

        <p>
          <strong>Vidrio de visión</strong> es el acristalamiento transparente o translúcido sobre espacios interiores ocupados. Está diseñado para iluminación natural, vistas y ganancia de calor solar controlada. El vidrio de visión es casi siempre una unidad de vidrio insulado (DVH) con recubrimiento de baja emisividad (Low-E); su espesor depende de la carga de viento y del desempeño acústico.
        </p>

        <p>
          <strong>Vidrio spandrel</strong> es el acristalamiento opaco sobre zonas estructurales o mecánicas. Está diseñado para mantener la continuidad de color con el vidrio de visión, ocultar los elementos de servicio y resistir el estrés térmico. Suele ser monolítico (no DVH), salvo que una normativa energética exija un conjunto insulado.
        </p>

        <p>
          <strong>Shadow box</strong> es un sistema híbrido: vidrio transparente o tintado de calidad visual instalado frente a una bandeja metálica opaca pintada en el reverso, con una cámara de aire intermedia que crea una profundidad visual que se percibe como un interior en sombra. Se especifica por su efecto arquitectónico, generalmente en zonas singulares (vestíbulos, plantas especiales), y presenta consideraciones de ingeniería térmica propias, ya que la cámara de aire se comporta de forma diferente a una cavidad spandrel sellada.
        </p>

        <TechNote title="El problema terminológico">
          <p>
            Las especificaciones redactadas por arquitectos en fases tempranas del diseño suelen indicar "vidrio spandrel" cuando el detalle constructivo corresponde en realidad a un shadow box, o viceversa. Verifíquelo en los documentos de aprobación: ¿el detalle muestra una hoja de vidrio con tratamiento en el reverso (spandrel), o muestra dos capas — vidrio de visión más bandeja trasera con cámara de aire (shadow box)? La ingeniería térmica y de color diverge a partir de ese punto.
          </p>
        </TechNote>

        <h2 id="construction-methods">Los 4 métodos de construcción para vidrio spandrel</h2>

        <p>
          Cuatro métodos concentran prácticamente la totalidad de las instalaciones de vidrio spandrel en edificación comercial. Cada uno existe porque resuelve una combinación diferente de durabilidad, estabilidad de color, estrés térmico, coste y cumplimiento normativo energético. La matriz siguiente clasifica los métodos según las cinco dimensiones; despliegue cada fila para consultar las notas de aplicación y las normas de referencia.
        </p>

        <p>
          Los dos métodos de mayor durabilidad son la frita cerámica (un esmalte inorgánico fundido en el vidrio durante el templado) y los paneles spandrel aislados (un conjunto compuesto con aislamiento integrado en el trasdós de la hoja de vidrio). Los dos métodos de menor coste son las láminas opacificadoras de silicona (una lámina flexible aplicada en el reverso) y los recubrimientos pintados en el reverso (pulverización de poliéster o poliuretano). La frita cerámica es la solución estándar del sector para muros cortina comerciales en altura; los paneles spandrel aislados están impulsados por el cumplimiento de la normativa energética en mercados regulados; el opacificador de silicona se emplea cuando la reducción del estrés térmico es crítica; el pintado en reverso se utiliza en aplicaciones de presupuesto ajustado o vida útil corta. Cada fila de la matriz indica las normas de referencia y las condiciones de obra para las que fue concebida.
        </p>

        <ConstructionMethodMatrix />

        <InlineQuoteCTA variant="compact" />

        <h2 id="thermal-stress">Estrés térmico: por qué el vidrio spandrel se fractura más que el vidrio de visión</h2>

        <p>
          El modo de fallo dominante en obra para el vidrio spandrel es la fractura térmica, no el impacto ni el daño por viento. El mecanismo es sencillo: la frita de color oscuro en el reverso absorbe la radiación solar, la cavidad trasera sellada no tiene salida para disipar el calor, y el centro de la hoja de vidrio alcanza entre 60 y 90 °C mientras que el perímetro —sombreado por el perfilería y en contacto con el montante de aluminio— permanece cerca de la temperatura ambiente. El diferencial de temperatura entre el borde y el centro (Delta-T) genera tensiones de tracción en los bordes que superan lo que el vidrio recocido o el vidrio semi-templado pueden tolerar.
        </p>

        <p>
          El vidrio de visión experimenta un Delta-T de 10 a 20 °C bajo la misma carga solar. El vidrio spandrel con trasdós aislado alcanza habitualmente entre 40 y 60. La frita oscura en fachadas sur con cavidad sellada puede superar los 70. La norma ASTM E2431 proporciona el análisis formal de fractura térmica; EN 572 y GB 11614 ofrecen los valores admisibles equivalentes. El simulador que se muestra a continuación es una herramienta de preselección en fase de anteproyecto: introduzca la composición propuesta y estimará el Delta-T efectivo, lo comparará con el valor admisible para su clase de tratamiento térmico e indicará si la composición debe rediseñarse, actualizarse a vidrio templado con HST (ensayo Heat Soak) o derivarse a un método constructivo de menor estrés.
        </p>

        <p>
          El simulador calcula el riesgo a partir de cinco parámetros: espesor del vidrio (las hojas más gruesas absorben más calor), acabado de bordes (los bordes de corte limpio presentan una concentración de tensiones un 40 % mayor que los bordes pulidos), construcción de la cavidad trasera (las cavidades selladas y aisladas son las que más calor acumulan), clase de tratamiento térmico (el vidrio recocido tolera un Delta-T de 40 °C; el vidrio templado tolera 200), y si el color de la frita es oscuro (factor de absorción aproximadamente un 30 % mayor). Los resultados incluyen la tensión de borde estimada, la tensión admisible para el tratamiento especificado, el porcentaje de utilización y un nivel de riesgo con las acciones correctivas recomendadas.
        </p>

        <ThermalStressSimulator />

        <TechNote title="El ensayo de choque térmico no es opcional para el vidrio spandrel oscuro">
          <p>
            El vidrio templado presenta un riesgo pequeño pero no nulo de fractura espontánea por inclusiones de sulfuro de níquel (NiS). En el vidrio de visión esto se tolera estadísticamente. En el vidrio spandrel — donde el riesgo de fractura ya es elevado por tensiones térmicas y el panel se encuentra sobre una calle o vestíbulo con ocupación — el ensayo Heat Soak según EN 14179 se especifica como obligatorio para colores oscuros en los mercados europeos y cada vez más en los norteamericanos. El proceso HST (ensayo Heat Soak) calienta el panel a 290 °C durante 2 o más horas, acelerando la conversión de cualquier inclusión de sulfuro de níquel (NiS) para que fracture en fábrica y no en el edificio. Añada entre 7 y 10 días al plazo de entrega y entre un 8 y un 15 % al coste.
          </p>
          <p>
            Consulte nuestra <Link href="/blog/heat-soaked-tempered-glass-guide">guía de vidrio templado con ensayo Heat Soak</Link> para el protocolo completo de HST (ensayo Heat Soak) y cuándo especificarlo.
          </p>
        </TechNote>

        <h2 id="color-matching">Coordinación cromática entre vidrio spandrel y vidrio de visión</h2>

        <p>
          Un spandrel que luce ligeramente distinto del vidrio de visión adyacente es un defecto de fachada peor que un color de frita simplemente equivocado. El ojo detecta incluso discontinuidades sutiles en la junta entre visión y spandrel, y el cliente interpreta “desajustado” como “mal construido”. Por ello, la igualación de color es un problema de sistema que depende de al menos cuatro variables: el color de la frita en sí, el sustrato de vidrio (vidrio flotado transparente vs. vidrio extraclaro), la posición del recubrimiento en el DVH de visión adyacente y la consistencia de lote del material de la frita.
        </p>

        <p>
          El sustrato por sí solo puede desplazar el color percibido en Delta-E 1,5–3,0 incluso con la misma frita cerámica y el mismo tratamiento térmico. El vidrio extraclaro (empleado en el vidrio de visión de gama alta) ofrece un aspecto más limpio y luminoso que el vidrio flotado transparente estándar; una frita cerámica aplicada sobre vidrio flotado transparente estándar refleja el tono verdoso del sustrato y no combinará con una hoja de visión de vidrio extraclaro contigua. La solución es igualar el sustrato en todo el sistema visión-spandrel, no reajustar la frita cerámica.
        </p>

        <p>
          La posición del recubrimiento es importante porque un recubrimiento de baja emisividad (Low-E) en la superficie n.º 2 del DVH de visión modifica su color reflejado y transmitido. El vidrio spandrel sin el recubrimiento refleja de forma distinta. Las especificaciones que apuntan a un Delta-E menor o igual a 2.5 suelen requerir aplicar un recubrimiento equivalente en la cara posterior del spandrel antes de la frita, o especificar el color de la frita según la apariencia del vidrio de visión recubierto, en lugar del spandrel sin tratar.
        </p>

        <p>
          La consistencia por lote es un problema de control de fabricación. Un proyecto de muro cortina de 10.000 m² puede requerir entre 4 y 6 semanas de producción de frita cerámica. Durante ese período, los cambios de lote de material, el desgaste de la serigrafía y la deriva de temperatura del horno introducen variación cromática. Los paneles de muestra fabricados con material del primer lote y aprobados por el arquitecto constituyen la línea de referencia; los lotes siguientes deben cotejarse con esa referencia, no aprobarse nuevamente desde cero.
        </p>

        <h2 id="facade-zone-spec">Especificación de la fachada por zona</h2>

        <p>
          Un enfoque de especificación única — un método, un espesor, un tratamiento para todo el vidrio spandrel de fachada — es una falsa economía en cualquier proyecto de mayor envergadura que un edificio de mediana altura. Las distintas zonas de fachada tienen requerimientos térmicos, estructurales y visuales genuinamente diferentes. El selector de especificación que se muestra a continuación presenta una sección comercial de 12 plantas con cuatro zonas diferenciadas de vidrio spandrel; haga clic en cualquier zona para ver la construcción recomendada y las reglas de coordinación con el vidrio de visión adyacente.
        </p>

        <p>
          Los cantos del forjado conforman las bandas horizontales de vidrio spandrel entre los tramos de vidrio de visión. Constituyen la zona de mayor riesgo de fractura térmica debido a las cavidades selladas por encima y por debajo. Las zonas de muro de cortante ocultan paredes estructurales que discurren de planta a planta; el trasdós macizo favorece los paneles de vidrio spandrel aislante. Los revestimientos de pilares perimetrales son estrechos y presentan relaciones de aspecto favorables frente a la tensión térmica, pero exigen la mayor precisión cromática por situarse directamente junto al vidrio de visión. Las plantas técnicas tienen tramos de vidrio spandrel más altos e integran con frecuencia lamas, lo que orienta la elección hacia construcciones de panel aislante.
        </p>

        <FacadeZonePicker />

        <h2 id="common-mistakes">5 errores habituales en la especificación de vidrio spandrel</h2>

        <p>
          Estos son los fallos en obra para cuya inspección o sustitución hemos sido requeridos. Los cinco son evitables en la fase de especificación; los cinco superarían una revisión de diseño de 30 minutos por parte de alguien que haya leído esta guía.
        </p>

        <ol>
          <li>
            <strong>Especificar vidrio recocido para vidrio spandrel en una fachada orientada al sur.</strong> El vidrio recocido tolera únicamente 40 °C de Delta-T. El vidrio spandrel en fachada sur con cavidad sellada alcanza rutinariamente 50 °C o más. La fractura en un plazo de 12 a 18 meses es predecible, no accidental.
          </li>
          <li>
            <strong>Solicitar vidrio spandrel con frita cerámica oscura sin exigir el ensayo de choque térmico.</strong> El vidrio templado con inclusiones de sulfuro de níquel (NiS) en una calle concurrida es una responsabilidad que nadie quiere asumir. El HST (ensayo Heat Soak) añade 7-10 días y entre un 8-15% al coste; el primer panel fracturado sale más caro que eso sobre el total del pedido.
          </li>
          <li>
            <strong>Hacer coincidir el color de la frita con el vidrio de visión sin igualar el sustrato.</strong> Un panel spandrel de vidrio flotado transparente junto a vidrio de visión extraclaro se leerá como materiales distintos aunque el tono de frita sea idéntico. El Delta-E generado únicamente por el sustrato se situará en el rango de 1,5 a 3,0.
          </li>
          <li>
            <strong>Tratar todas las zonas spandrel de forma idéntica.</strong> Aplicar un mismo método y un mismo espesor en cantos de losa, muros de cortante, pilares y plantas de instalaciones ignora que cada zona tiene restricciones térmicas y cromáticas diferentes. Sobre-especificar en zonas de bajo riesgo malgasta dinero; sub-especificar en zonas de alto riesgo provoca fallos.
          </li>
          <li>
            <strong>Aprobar el color a partir de una muestra de laboratorio sin verificación solar in situ.</strong> El color de un panel spandrel evaluado en una sala acondicionada bajo iluminación LED de 4000K no predice cómo se leerá ese mismo panel a las 10 de la mañana en una fachada orientada al este. Las muestras deben evaluarse en el emplazamiento real del proyecto bajo exposición natural antes de dar el visto bueno al primer lote.
          </li>
        </ol>

        <CostDisclaimer />

        {/* SG-ART37-FRITTED-V1 */}
        <div className="not-prose my-8 rounded-xl border border-[#DAA745]/40 bg-[#1C1F26] p-5 text-[#F2F0ED]">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">Guía relacionada de frita cerámica</div>
          <p className="mt-1.5 text-sm text-[#C5CCD6] m-0">
            ¿Especifica acristalamiento de visión con patrón junto con vidrios spandrel opacos? Lea nuestra{" "}
            <Link href="/blog/fritted-glass-complete-guide" className="font-semibold text-[#DAA745] underline hover:text-[#e5b85c]">
              Guía de especificación de vidrio con frita cerámica
            </Link>{" "}
            para conocer el porcentaje de cobertura de puntos, el cálculo de sombreado VLT (Transmitancia de Luz Visible)/FS (Factor Solar), las reglas de superficie n.º 2 vs. n.º 3 y los patrones 2x4 seguros para aves.
          </p>
        </div>
        <div className="my-6 rounded-xl border border-[#3A4250]/40 bg-[#1B212C]/70 p-4 text-sm text-[#CBD5E1]">
          ¿Especifica vidrio de baja emisividad (Low-E) tratado térmicamente en zonas de vidrio spandrel de alta irradiancia? Consulte la guía de nuestra fábrica sobre <Link href="/blog/tempered-low-e-glass" className="text-[#DAA745] underline">la resistencia a tensiones térmicas del vidrio templado de baja emisividad (Low-E) y el ensayo de choque térmico (Heat Soak) según EN 14179</Link>.
        </div>
        <FAQ items={faqItems} />

        <LeadMagnetCTA variant="footer" articleSlug={SLUG} title="Descarga: Comparativa Global de Normativas de Vidrio Arquitectónico en Edificación" description="PDF de 11 páginas que compara los requisitos de IBC (Código Internacional de Construcción)/ASTM (EE. UU.), EN (UE), GB (China) y AS (Australia) para vidrio templado, laminado, insulado y de baja emisividad (Low-E), incluidas las cláusulas de fractura térmica relevantes para spandrel." />

        <RelatedProductsCards slugs={["enameled-glass", "tempered-glass", "insulated-glass"]} />
      </BlogArticleLayout>
    </>;
}