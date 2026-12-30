import { blogArticles, type BlogArticle } from "@/_i18n/es/lib/blog-registry";
import Link from "next/link";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import { FAQ, TechNote } from "@/_i18n/es/components/blog/blocks";
import IGUAnatomyExplorer from "@/_i18n/es/components/blog/article-6/IGUAnatomyExplorer";
import GasConductivityChart from "@/_i18n/es/components/blog/article-6/GasConductivityChart";
import SealLifespanTimeline from "@/_i18n/es/components/blog/article-6/SealLifespanTimeline";
const SLUG = 'how-is-insulated-glass-made';
const article: BlogArticle = blogArticles.find(a => a.slug === SLUG)!;
export const metadata = generateArticleMetadata(article);
const toc: TOCItem[] = [{
  id: 'not-just-two-panes',
  text: "Un DVH (Vidrio Insulado) no es simplemente «dos hojas con una cámara»",
  level: 2
}, {
  id: 'anatomy',
  text: "Los 5 componentes de un DVH (Vidrio Insulado)",
  level: 2
}, {
  id: 'production',
  text: "La Línea de Producción Completa",
  level: 2
}, {
  id: 'spacer-decision',
  text: "La Decisión del Perfil Separador: Aluminio vs Borde Cálido",
  level: 2
}, {
  id: 'argon-fill',
  text: "El Relleno de Argón: Por Qué Importa y Cómo Se Realiza",
  level: 2
}, {
  id: 'dual-seal',
  text: "Doble Sello: La Cuestión de la Vida Útil de 25 Años",
  level: 2
}, {
  id: 'qc',
  text: "Control de Calidad: Punto de Rocío, Contenido de Gas, Integridad del Sello",
  level: 2
}, {
  id: 'faq',
  text: "Preguntas frecuentes del comprador",
  level: 2
}];
const buyerFaqItems = [{
  q: "What's the production lead time for insulated glass units?",
  a: 'Our standard IGU production cycle is 10-15 working days from order confirmation, matching our laminated glass line. For IGUs that require Low-E coated glass or laminated outer lites, the lead time extends to 15-20 working days because the lites must be fully processed before IGU assembly can begin.'
}, {
  q: 'What\'s the typical lifespan of an insulated glass unit?',
  a: 'A properly sealed dual-seal IGU with PIB + silicone seals should maintain its gas fill and remain condensation-free for 25-30 years. Our standard IGUs ship with a 10-year seal warranty; 15-year warranty is available for projects using premium silicone secondary seals. Lifespan is dominated by seal quality, not by the glass itself.'
}, {
  q: 'Can IGUs be shipped by sea without seal damage?',
  a: 'Yes, if the production quality is correct. Properly sealed dual-seal IGUs are stable in sea transit; the pressure change at altitude (for air freight) is actually more stressful than ocean shipping. We package IGUs in pine A-frame crates with corner protection and desiccant packs. For destinations above 1500m elevation (Denver, Mexico City, La Paz), we recommend specifying pressure-equalizing capillary tubes to prevent seal stress.'
}, {
  q: 'What does "argon-filled" actually mean — is it 100% argon?',
  a: 'Industry standard "argon-filled" means approximately 90-95% argon concentration at time of manufacture, with the remaining 5-10% being residual air that could not be fully displaced during the fill process. Over 25 years, slow permeation through the seal typically reduces this by about 1% per year, so a 25-year-old argon IGU may have 65-70% argon remaining. We test fill percentage at QC and provide fill-rate certificates for high-performance specifications.'
}, {
  q: "What's the MOQ for insulated glass orders from Sincere Glass?",
  a: 'Standard MOQ is 50 square meters per order, with no restriction on panel sizes within our 3m × 15m line capacity. For high-performance IGUs (laminated outer lite + Low-E + argon + warm-edge spacer), we recommend ordering in whole facade sets rather than small batches to maintain consistent production parameters across the project.'
}];
export default function Page() {
  return <>
      {articleJsonLd(article, buyerFaqItems).map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema)
    }} />)}

      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["Un DVH (Vidrio Insulado) —unidad de vidrio insulado (DVH)— está formado por 2 o más hojas de vidrio separadas por una cámara sellada rellena de gas inerte, con un perfil separador con desecante y un perímetro de doble sello.", "El rendimiento térmico proviene del gas de relleno (el argón frente al aire reduce el valor U en ~20 %) y del recubrimiento de vidrio de baja emisividad (Low-E) (una reducción adicional del 40–50 %) — no del vidrio en sí.", "La vida útil depende del sistema de doble sellado: sello primario de butil (PIB) como barrera contra la humedad y el gas + sello secundario de silicona o polisulfuro para la resistencia estructural. Con sellado correcto: 25–30 años.", "Ciclo de producción: ~2 horas desde el ensamblaje hasta el curado del sello, pero exige un estricto control de humedad (por debajo del 30% HR) durante todo el proceso: un DVH (Vidrio Insulado) húmedo es un DVH (Vidrio Insulado) perdido.", "Modo de fallo común: degradación del sello que provoca la saturación del desecante y condensación interna (empañamiento visible entre las hojas). No es reparable: el DVH (Vidrio Insulado) debe sustituirse."]} />

        <p>
          De los tres grandes procesos de fabricación de vidrio —templado, laminado y ensamblaje de DVH (Vidrio Insulado)—, la producción de DVH (Vidrio Insulado) es la más <strong>system-engineering</strong>orientada a procesos. El templado es un evento térmico; el laminado es una unión química; la producción de DVH (Vidrio Insulado) es una disciplina de ensamblaje en la que cinco componentes deben funcionar conjuntamente durante más de 25 años en un sistema sellado que nunca puede abrirse para mantenimiento.
        </p>

        <p>
          Este artículo recorre lo que ocurre en una línea de producción de DVH (Vidrio Insulado), en concreto la nuestra, que incluye una línea automática de relleno de argón de gran formato entre nuestras 2 líneas de DVH (Vidrio Insulado). Es el complemento de nuestro{' '}
          <a href="/blog/how-is-tempered-glass-made">recorrido por la producción de vidrio templado</a>{' '}
          and{' '}
          <a href="/blog/how-is-laminated-glass-made">recorrido por la producción de vidrio laminado</a>, completando la trilogía sobre cómo se fabrica realmente el vidrio arquitectónico moderno. Para un marco más amplio sobre la selección de vidrio, consulte nuestra{' '}
          <a href="/blog/architectural-glass-types-guide">guía completa de tipos de
          vidrio arquitectónico</a>.
        </p>

        {/* SG-INSULATED-GLAZING-ROUTING-V1 */}
        <div className="not-prose my-6 rounded-xl border border-[#DAA745]/40 bg-[#1B212C] p-4 text-sm text-[#CBD5E1]">
          <strong className="text-white">¿Busca especificaciones completas de vidrio insulado (doble acristalamiento DVH) o precios de fábrica?</strong>{" "}
          Esta página se centra exclusivamente en el proceso de ensamblaje en fábrica. Para conocer los valores U, el FS (Factor Solar), el perfil separador y la selección de gas, lea nuestra{" "}
          <Link href="/blog/insulated-glass-complete-guide" className="font-semibold text-[#DAA745] underline hover:text-[#e5b85c]">
            guía completa de vidrio insulado (doble acristalamiento DVH)
          </Link>{" "}
          o solicite cotizaciones directas desde Wuhan para{" "}
          <Link href="/products/insulated-glass" className="font-semibold text-[#DAA745] underline hover:text-[#e5b85c]">
            unidades de vidrio insulado (DVH) personalizadas
          </Link>.
        </div>
        <h2 id="not-just-two-panes">Un DVH (Vidrio Insulado) no es simplemente «dos hojas con una cámara»</h2>

        <p>
          La intuición de que «el vidrio insulado son dos hojas con aire entre ellas» es como decir que «el motor de un automóvil son pistones que suben y bajan». Técnicamente correcto, operativamente engañoso. El <strong>cavidad sellada</strong> es lo que hace funcionar el sistema —
          no el espacio en sí. Una vez que el aire puede circular libremente hacia dentro y hacia fuera, el aislamiento térmico colapsa y se forma condensación. Toda la disciplina de producción existe para crear y mantener ese sello.
        </p>

        <p>
          Para que un DVH (Vidrio Insulado) funcione, deben cumplirse tres condiciones:
        </p>

        <ul>
          <li>
            <strong>La cavidad debe permanecer sellada</strong> durante décadas, resistiendo la exposición UV, los ciclos térmicos y los movimientos del edificio.
          </li>
          <li>
            <strong>El gas de relleno debe permanecer en su interior</strong> — el argón escapa entre 1 y 2 veces más rápido que el aire
            a través de cualquier defecto en el sello, por lo que los sellos deficientes degradan el rendimiento térmico antes de que aparezca niebla visible.
          </li>
          <li>
            <strong>La humedad interna debe mantenerse baja</strong> — la humedad residual en la
            cavidad provoca condensación en la primera mañana fría, visible como niebla entre
            las hojas.
          </li>
        </ul>

        <p>
          Cada requisito corresponde a un componente específico del DVH (Vidrio Insulado), que repasaremos a continuación.
        </p>

        <h2 id="anatomy">Los 5 componentes de un DVH (Vidrio Insulado)</h2>

        <p>
          Haga clic en cualquier componente del diagrama a continuación para ver su función, las opciones disponibles y lo que especificamos como estándar:
        </p>

        <IGUAnatomyExplorer />

        <p>
          La mayoría de los compradores se centran en el vidrio en sí (hoja exterior, hoja interior, recubrimiento Low-E) y
          tratan el perfil separador y los sellos como elementos genéricos. Esto invierte completamente las prioridades. <strong>El vidrio es la parte fácil</strong> — cualquier proveedor de vidrio flotado
          puede suministrar un 6mm transparente con recubrimiento de baja emisividad (Low-E). El perfil separador, el desecante y el sistema de sellado determinan si ese vidrio seguirá rindiendo según lo previsto a los 25 años o si se habrá empañado antes del año 8.
        </p>

        <LeadMagnetCTA variant="inline" articleSlug="how-is-insulated-glass-made" />

        <h2 id="production">La Línea de Producción Completa</h2>

        <p>
          A diferencia del templado (un horno continuo) o del laminado (un autoclave por lotes), el ensamblaje de DVH (Vidrio Insulado) es un <strong>línea de estaciones secuencial</strong>. Cada unidad pasa por 8 estaciones en secuencia, completándose normalmente en unas 2 horas por unidad (aunque la línea completa funciona de forma continua):
        </p>

        <ol>
          <li>
            <strong>Preparación del vidrio</strong> — Ambas hojas llegan desde las líneas anteriores (de templado o laminado). Se lavan con agua desionizada, se secan con cuchilla de aire y se inspeccionan para detectar defectos superficiales. En el caso del vidrio de baja emisividad (Low-E), se verifica la orientación del recubrimiento (el recubrimiento debe quedar orientado hacia la cámara, en la superficie n.º 2 o n.º 3).
          </li>
          <li>
            <strong>Ensamblaje del marco separador</strong> — Los perfiles separadores se cortan a medida, se doblan en las esquinas (o se unen a tope en el caso de compuestos de borde cálido) y se rellenan con desecante fresco. El perímetro del marco debe ser dimensionalmente preciso con una tolerancia de 1mm; de lo contrario, la alineación del vidrio falla en las estaciones posteriores.
          </li>
          <li>
            <strong>Aplicación del sello primario</strong> — Se aplica butilo termofusible (PIB) como cordón continuo en ambas caras del marco separador. Este es el sello de barrera contra gases y humedad.
          </li>
          <li>
            <strong>Prensa de ensamblaje</strong> — El conjunto (hoja exterior + marco separador + hoja interior) se prensa bajo presión ligera para asentar el PIB sin que este se expanda. El perfil separador debe quedar perfectamente paralelo a ambas hojas — cualquier desviación compromete el sello.
          </li>
          <li>
            <strong>Relleno de gas (si se especifica)</strong> — Se inyecta argón o criptón a través de dos orificios en la esquina del perfil separador, desplazando el aire por un segundo orificio. En nuestra línea automática, este es un proceso controlado que apunta a una tasa de llenado del 90%+.
          </li>
          <li>
            <strong>Sellado de los orificios de relleno</strong> — Los orificios de inyección se tapan con butilo y se sella el exterior sobre ellos. Este es el punto de fallo más frecuente cuando el control de calidad en producción es deficiente.
          </li>
          <li>
            <strong>Sello secundario</strong> — Se inyecta silicona (nuestro estándar) o polisulfuro alrededor de todo el perímetro en el canal entre los bordes del vidrio y la cara exterior del perfil separador. Esto aporta resistencia estructural y protección UV al sello primario.
          </li>
          <li>
            <strong>Curado + CC</strong> — El sello secundario cura durante 24-48 horas. El control de calidad verifica el punto de rocío, el porcentaje de relleno de gas y la precisión dimensional antes del embalaje.
          </li>
        </ol>

        <h2 id="spacer-decision">La Decisión del Perfil Separador: Aluminio vs Borde Cálido</h2>

        <p>
          El perfil separador es el mayor elemento de puente térmico de un DVH (Vidrio Insulado). En un DVH (Vidrio Insulado) con vidrio de baja emisividad (Low-E) de 1.4 W/m²·K, el sello de borde puede representar entre el 15-25% de la pérdida total de calor a través de la ventana. Por ello, la elección del material del perfil separador es una decisión de rendimiento significativa:
        </p>

        <ul>
          <li>
            <strong>Perfil separador de aluminio (estándar):</strong> La mayor conductividad térmica (~220 W/m·K); genera el mayor puente térmico. Es la opción más económica. Adecuada para acristalamiento residencial de bajo presupuesto en climas templados. En invierno, la temperatura en el borde puede caer por debajo del punto de rocío, provocando condensación visible en el vidrio cerca del perfil separador.
          </li>
          <li>
            <strong>Perfil separador de acero inoxidable:</strong> Opción intermedia (~16 W/m·K). Mejora modesta respecto al aluminio con un sobrecosto moderado. Habitual en los mercados residenciales europeos.
          </li>
          <li>
            <strong>Perfil separador de borde cálido compuesto (TPS, Super Spacer, Swiggle):</strong> La menor conductividad térmica (~0,1-0,3 W/m·K). La opción premium del sector para acristalamiento de alto rendimiento. Puede mejorar el valor U en el centro del vidrio en 0,1-0,2 W/m²·K y reducir significativamente el riesgo de condensación en el borde.
          </li>
        </ul>

        <p>
          En cualquier DVH (Vidrio Insulado) con recubrimiento Low-E, se recomienda encarecidamente el perfil separador de borde cálido: el puente térmico de un perfil separador de aluminio anula gran parte del beneficio del Low-E en el perímetro. Especificamos perfiles separadores compuestos de borde cálido como estándar en todos los pedidos de DVH (Vidrio Insulado) con Low-E.
        </p>

        <h2 id="argon-fill">El Relleno de Argón: Por Qué Importa y Cómo Se Realiza</h2>

        <p>
          El relleno de argón añade menos de $2-3/m² durante la producción y reduce el valor U en aproximadamente un 20 % en comparación con el aire seco. Esta es una de las mejoras de mejor relación costo/rendimiento en todo el sector del vidrio arquitectónico. Explore las opciones de gas para ver por qué:
        </p>

        <GasConductivityChart />

        <p>
          La física es sencilla: la conductividad térmica a través de un gas depende del recorrido libre medio de las moléculas entre colisiones. Los átomos de argón son más pesados y grandes que el aire (N₂ y O₂), por lo que colisionan con mayor frecuencia y transfieren menos energía. El criptón y el xenón son aún más grandes y eficaces, pero el costo se incrementa de forma considerable.
        </p>

        <p>
          Nuestro proceso de llenado utiliza un método de dos puertos: un puerto de inyección y un puerto de ventilación, ubicados en esquinas diagonales del perfil separador. El argón ingresa a ~5-10 L/min mientras el aire desplazado sale por el puerto de ventilación. El proceso dura normalmente entre 30-60 segundos por DVH (Vidrio Insulado) y alcanza una concentración de argón del 90-95 %, verificada mediante un sensor de oxígeno en el puerto de ventilación. Ambos puertos se sellan después con butilo y, a continuación, con silicona como sello secundario.
        </p>

        <TechNote type="tip" title="DVH (Vidrio Insulado) para gran altitud">
          <p>
            Para proyectos situados en altitud (Denver, Ciudad de México, Johannesburgo) o en cualquier caso en que el DVH (Vidrio Insulado) se transporte por vía aérea con cambios de presión significativos, recomendamos especificar <strong>tubos capilares</strong> — pequeños tubos de ventilación embebidos en el perfil separador que permiten la ecualización de presión durante el transporte y se obturan después de la instalación. Sin ellos, el diferencial de presión puede comprometer el sello y provocar un fallo prematuro. No son necesarios para envíos por vía marítima ni para instalaciones por debajo de 1500m.
          </p>
        </TechNote>

        <h2 id="dual-seal">Doble Sello: La Cuestión de la Vida Útil de 25 Años</h2>

        <p>
          El sistema de sellado es lo que determina que un DVH (Vidrio Insulado) dure 10 o 30 años. Active los sistemas a continuación para ver las proyecciones de vida útil:
        </p>

        <SealLifespanTimeline />

        <p>
          Los DVH (Vidrio Insulado) de sello simple aún existen en el mercado de ventanas residenciales económicas, pero no deben considerarse para ningún proyecto comercial. Entre los sistemas de doble sello, la elección entre sello secundario de polisulfuro y de silicona depende de la aplicación:
        </p>

        <ul>
          <li>
            <strong>Sello secundario de polisulfuro:</strong> Menor coste, vida útil esperada de 20-25 años. Adecuado para acristalamiento comercial estándar. No es estable a la radiación UV — debe quedar protegido de la luz solar directa mediante el marco.
          </li>
          <li>
            <strong>Sello secundario de silicona:</strong> Mayor costo, vida útil esperada de más de 30 años. Estable a los rayos UV, apto para acristalamiento estructural donde el sello puede quedar expuesto. Obligatorio en acristalamiento estructural con silicona (SSG), donde el DVH (Vidrio Insulado) se adhiere al marco del muro cortina mediante el propio sello secundario.
          </li>
        </ul>

        <p>
          Nuestro estándar es sello primario de PIB + sello secundario de silicona. En proyectos con alta sensibilidad al costo en los que el DVH (Vidrio Insulado) irá dentro de perfilería de aluminio estándar, podemos cotizar PIB + polisulfuro como alternativa.
        </p>

        <h2 id="qc">Control de Calidad: Punto de Rocío, Contenido de Gas, Integridad del Sello</h2>

        <p>
          El control de calidad de los DVH (Vidrio Insulado) es singular porque las características críticas de desempeño son <strong>invisible</strong>. A simple vista, un DVH (Vidrio Insulado) terminado es idéntico a un DVH (Vidrio Insulado) no funcional: ambos son dos hojas con una cámara. Es necesario realizar ensayos:
        </p>

        <ul>
          <li>
            <strong>Ensayo de punto de rocío</strong> — Una pequeña muestra de cada lote se congela a -40°C y se inspecciona para detectar la formación de escarcha interior. Un desecante correctamente secado debe mantener el punto de rocío por debajo de -40°C. Cualquier escarcha visible indica que el desecante estaba agotado o que hubo penetración de humedad durante el ensamblaje.
          </li>
          <li>
            <strong>Medición del contenido de gas</strong> — La espectroscopía de emisión de chispa o el muestreo por sensor de oxígeno verifican el porcentaje de relleno de argón. Sometemos a prueba cada 20ª unidad de una serie y proporcionamos certificados de tasa de relleno para especificaciones de alto rendimiento.
          </li>
          <li>
            <strong>Inspección de continuidad del sello</strong> — Inspección visual y con sonda del sello primario y sello secundario en todo el perímetro. Las discontinuidades o vacíos se marcan para reparación o rechazo.
          </li>
          <li>
            <strong>Precisión dimensional</strong> — Se miden el espesor total, la escuadría del perfil separador y el desplazamiento entre las dos hojas de vidrio. Tolerancias conforme a EN 1279-6 o GB/T 11944-2012.
          </li>
          <li>
            <strong>Inspección óptica visual</strong> — Sin rayaduras, sin residuos en la cámara, sin defectos del perfil separador visibles a través del vidrio. Cualquier contaminación dentro de la cámara es motivo de rechazo — no puede limpiarse una vez sellada.
          </li>
        </ul>

        <p>
          Nuestra página de producto de vidrio insulado presenta las opciones de composición estándar y la ficha técnica:{' '}
          <a href="/products/insulated-glass">Detalles del producto de vidrio insulado</a>. Para cotizaciones específicas de proyecto, utilice el botón Solicitar Cotización en el encabezado.
        </p>

        {/* Pillar back-link */}
        <TechNote type="note" title="Una visión de conjunto">
          <p>
            Este artículo completa nuestra trilogía de Guías Técnicas sobre fabricación de vidrio — consulte también nuestros recorridos sobre la{' '}
            <a href="/blog/how-is-tempered-glass-made">producción de vidrio templado</a> and{' '}
            <a href="/blog/how-is-laminated-glass-made">producción de vidrio laminado</a>.
            Para un marco más amplio de las 5 familias de vidrio arquitectónico, consulte nuestra{' '}
            <a href="/blog/architectural-glass-types-guide">guía completa para compradores sobre tipos de vidrio arquitectónico</a>.
          </p>
        </TechNote>

        {/* RECIP-W2-V1:a5-to-30 */}
        <aside className="my-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-amber-800">Análisis detallado relacionado</div>
          <p className="mt-2 text-sm text-slate-700">
            Una vez ensamblada la unidad, el perfil separador que seleccione determina la condensación en el borde y el rendimiento térmico.
          </p>
          <a href="/blog/insulated-glass-spacer-warm-edge-vs-aluminum" className="mt-3 inline-block text-sm font-semibold text-amber-900 underline">
            Leer: Perfil Separador de Borde Cálido vs. Separadores de Aluminio →
          </a>
        </aside>
        {/* SG-FACTORY-VIDEOS-202612 */}
        <div className="not-prose my-10 rounded-xl border border-slate-700/60 bg-[#1C1F26] p-6 text-[#F2F0ED]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1">Imágenes de la Fábrica de Wuhan</p>
          <h3 className="text-lg font-bold text-[#F2F0ED] mb-2">Imágenes de fábrica: manipulación de DVH (Vidrio Insulado) terminados con elevador de vacío</h3>
          <p className="text-sm text-[#8B95A5] mb-4">Elevador de vacío aéreo que transfiere unidades de vidrio insulado (DVH) terminadas a caballetes de transporte de acero en forma de A.</p>
          <div className="rounded-lg overflow-hidden">
            <YouTubeEmbed videoId="aKs0cPhugtk" title="Elevador de vacío que manipula vidrio insulado hacia caballete de transporte en forma de A" aspectRatio="16/9" />
            <VideoSchema videoId="aKs0cPhugtk" name="Vacuum lifter handling insulated glass onto transport A-frame" description="Elevador de vacío aéreo que transfiere unidades de vidrio insulado (DVH) terminadas de gran formato a caballetes de transporte de acero en forma de A en Sincere Glass Wuhan." uploadDate="2026-12-01" duration="PT22S" />
          </div>
        </div>
        <FAQ items={buyerFaqItems} />

        
        {/* Technical Pillar back-link */}
        <TechNote type="note" title="Una visión de conjunto">
          <p>
            Este artículo es uno de los tres análisis técnicos en profundidad de nuestra serie de Guías Técnicas.
            Para la visión general a nivel de comprador de los 3 procesos de fabricación y cómo se
            corresponden con las capacidades del proveedor, consulte nuestra{' '}
            <a href="/blog/architectural-glass-manufacturing-guide">
              guía completa de fabricación de vidrio arquitectónico
            </a>.
          </p>
        </TechNote>

        <RelatedProductsCards slugs={['insulated-glass', 'low-e-glass', 'laminated-glass']} />

        <LeadMagnetCTA variant="footer" articleSlug="how-is-insulated-glass-made" />
      </BlogArticleLayout>
    </>;
}