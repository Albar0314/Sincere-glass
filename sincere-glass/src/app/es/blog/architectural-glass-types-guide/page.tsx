import { blogArticles, type BlogArticle } from "@/_i18n/es/lib/blog-registry";
import Link from "next/link";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import { FAQ, TechNote } from "@/_i18n/es/components/blog/blocks";
import GlassFamilyMap from "@/_i18n/es/components/blog/pillar-arch-glass/GlassFamilyMap";
import GlassSelectorFlowchart from "@/_i18n/es/components/blog/pillar-arch-glass/GlassSelectorFlowchart";
const SLUG = 'architectural-glass-types-guide';
const article: BlogArticle = blogArticles.find(a => a.slug === SLUG)!;
export const metadata = generateArticleMetadata(article);
const toc: TOCItem[] = [{
  id: 'selector',
  text: "Comience aquí: Selector de Vidrio",
  level: 2
}, {
  id: 'families',
  text: "Las 5 familias del vidrio arquitectónico",
  level: 2
}, {
  id: 'annealed-family',
  text: "1. Vidrio flotado recocido",
  level: 3
}, {
  id: 'tempered-family',
  text: "2. Vidrio templado",
  level: 3
}, {
  id: 'laminated-family',
  text: "3. Vidrio laminado",
  level: 3
}, {
  id: 'insulated-family',
  text: "4. Vidrio insulado (DVH)",
  level: 3
}, {
  id: 'coated-family',
  text: "5. Vidrio con recubrimiento (Low-E / Esmaltado)",
  level: 3
}, {
  id: 'by-application',
  text: "Por aplicación: qué especificar y dónde",
  level: 2
}, {
  id: 'checklist',
  text: "Lista de verificación de compras para compradores",
  level: 2
}, {
  id: 'faq',
  text: 'FAQ',
  level: 2
}];
const faqItems = [{
  q: 'What is the most common type of architectural glass?',
  a: 'Tempered glass is the most commonly specified architectural glass worldwide because most building codes require safety glass in doors, shower enclosures, low windows, railings, and other impact-prone locations. For commercial facades and energy-efficient buildings, insulated glass units (IGUs) with Low-E coating are now the baseline specification.'
}, {
  q: 'Can I combine multiple types of glass in a single pane?',
  a: 'Yes — the most common combinations are tempered laminated (impact strength + fragment retention) and laminated IGU (safety + thermal). Our 20,000 m² Wuhan facility runs both tempering and lamination lines in parallel, so we can produce combined units in one production flow. This is standard for high-end facades and overhead installations.'
}, {
  q: 'How do I know which glass type my building code requires?',
  a: 'Most national building codes (IBC in the US, GB 50210 in China, EN 12600 in EU, AS 1288 in Australia) define "hazardous locations" where safety glass is mandatory — doors, shower enclosures, low windows, railings, overhead glazing. Our free "Global Architectural Glass Building Codes Comparison" PDF covers all four systems side by side (link in the article above).'
}, {
  q: 'Does Sincere Glass handle both domestic and export orders?',
  a: 'Our two Wuhan facilities (武汉欣城 and 湖北欣之城) have 15+ years of domestic market experience and are now building export capability. We produce 3C-certified glass per Chinese national standards, with test reports available for ASTM C1048, EN 12150, and AS/NZS 2208 compliance review. MOQ for export orders is 50 m².'
}, {
  q: "What's the typical lead time for custom architectural glass orders?",
  a: 'Our standard production cycles from order confirmation: annealed cuts 3-7 working days, tempered 7-12 days, laminated 10-15 days, insulated glass units 10-15 days, combined laminated IGU 15-20 days. Low-E coating availability can add 5-7 days for specialty coatings. All lead times exclude ocean freight transit.'
}];
export default function Page() {
  return <>
      {articleJsonLd(article, faqItems).map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema)
    }} />)}

      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["El vidrio arquitectónico se divide en 5 familias funcionales: recocido (en bruto), templado (resistencia de seguridad), laminado (retención ante rotura), aislante (eficiencia energética) y con recubrimiento (baja emisividad / decorativo).", "La lógica de selección no se basa en \"cuál es el mejor\", sino en qué modo de fallo no puede aceptar: lesiones por impacto, caída de fragmentos, pérdida de calor o daño por radiación UV.", "La mayoría de los edificios modernos combinan 2-3 tipos (p. ej., puertas de vidrio templado, vidrio laminado en voladizos y ventanas de vidrio insulado). Pocos proyectos especifican un único tipo en toda la obra.", "Nuestra fábrica de 20,000 m² produce las 5 familias internamente, incluido el vidrio laminado-DVH combinado en nuestras líneas de vidrio jumbo de 3m × 15m, entre las más grandes de la provincia de Hubei.", "Esta guía abarca las 5 familias, incluye enlaces a artículos comparativos detallados y concluye con una herramienta de selección interactiva y una lista de verificación para adquisiciones."]} />

        <p>
          "¿Qué tipo de vidrio debo usar?" es una pregunta sin respuesta universal: depende
          de lo que el vidrio necesite hacer. Una mampara de ducha, un muro cortina, una
          claraboya y un panel decorativo de vidrio spandrel tienen modos de falla distintos,
          requisitos normativos distintos y una economía de rendimiento distinta. Elegir mal
          supone, en el mejor caso, un desperdicio de dinero y, en el peor, un riesgo para
          vidas humanas.
        </p>

        <p>
          Esta guía es el punto de entrada para la selección de vidrio arquitectónico: un mapa
          de las 5 familias funcionales, un selector interactivo que formula las preguntas
          correctas, enlaces a nuestros artículos comparativos completos y una lista de
          verificación de compras que puede entregar a su proveedor. Está redactada desde la
          perspectiva de un fabricante chino de tamaño medio especializado en la transformación
          de vidrio flotado que produce las 5 familias en una sola instalación — no desde la
          perspectiva de un catálogo de productos donde "todo el vidrio es premium."
        </p>

        <h2 id="selector">Empiece aquí: Selector interactivo de vidrio</h2>

        <p>
          Si desea una respuesta rápida sin leer la guía completa, utilice el selector a continuación. Plantea tres preguntas y recomienda un tipo de vidrio según su prioridad principal. Cada resultado enlaza con la página de producto correspondiente y el artículo de análisis detallado.
        </p>

        <GlassSelectorFlowchart />

        <TechNote type="tip" title="La lógica del selector">
          <p>
            Las tres ramas principales — seguridad, energía y apariencia — corresponden a los tres objetivos de ingeniería dominantes en el acristalamiento arquitectónico. Casi todos los proyectos reales están determinados por uno de estos, con los otros dos como restricciones secundarias. Partir desde ahí, en lugar de preguntarse "¿qué espesor necesito?", evita el 90% de los errores de especificación.
          </p>
        </TechNote>

        <h2 id="families">Las 5 familias del vidrio arquitectónico</h2>

        <p>
          Todos los productos de vidrio arquitectónico pertenecen a una de estas cinco familias. Pase el cursor sobre cada círculo para obtener una breve descripción y un enlace para profundizar:
        </p>

        <GlassFamilyMap />

        <p>
          Las conexiones del mapa anterior no son arbitrarias. <strong>Annealed</strong> en la parte superior está la materia prima — todas las demás familias parten de una hoja de vidrio flotado recocido. <strong>Tempered</strong> and <strong>laminated</strong> son las dos versiones de vidrio de seguridad mejorado, cada una orientada a un modo de fallo diferente. <strong>Insulated</strong> las unidades se construyen con hojas de vidrio templado o vidrio laminado (nunca vidrio recocido, por razones de seguridad).{' '}
          <strong>Coated</strong> el vidrio es un tratamiento superficial que puede aplicarse a cualquiera de
          las demás familias, pero se emplea con mayor frecuencia como vidrio de baja emisividad (Low-E) dentro de un DVH.
        </p>

        <h3 id="annealed-family">1. Vidrio flotado recocido — La materia prima</h3>

        <p>
          El vidrio recocido es el producto directo de una línea de vidrio flotado: vidrio fundido extendido sobre un lecho de estaño fundido, enfriado lentamente a través de un horno de recocido y suministrado en hojas planas. Presenta una tensión residual prácticamente nula, lo que facilita su corte y procesamiento, pero también implica que se rompe en fragmentos grandes y peligrosos ante un impacto.
        </p>

        <p>
          El vidrio recocido es la opción correcta para marcos de obras de arte en interiores, ventanas en plantas superiores fuera de las zonas de riesgo definidas por normativa, acristalamiento de invernaderos (donde los ciclos térmicos someterían al vidrio templado a rotura espontánea) y cualquier aplicación en la que el comprador necesite cortar o perforar el vidrio tras la adquisición.
        </p>

        <p className="text-sm">
          <strong>Análisis en profundidad:</strong>{' '}
          <a href="/blog/tempered-glass-vs-annealed-glass">
            Vidrio templado frente a vidrio recocido: por qué el vidrio "estándar" no es suficientemente seguro para la mayoría de los edificios modernos
          </a>
        </p>

        <h3 id="tempered-family">2. Vidrio templado — El estándar de seguridad</h3>

        <p>
          El vidrio templado es vidrio recocido que ha sido recalentado a aproximadamente 620 °C y sometido a enfriamiento rápido mediante chorros de aire a alta presión. Esto genera tensión de compresión en la superficie (~180 MPa) y tensión de tracción en el núcleo, lo que confiere al vidrio una resistencia 4-5 veces superior a la del vidrio recocido y — más importante aún — un patrón de rotura granular seguro en lugar de fragmentos grandes.
        </p>

        <p>
          Nuestro horno de templado de 3 m × 15 m se encuentra entre los más grandes de la provincia de Hubei, lo que nos permite suministrar vidrio templado para muros cortina de gran formato y fachadas de dimensiones excepcionales que fábricas más pequeñas no pueden producir. El vidrio templado es la especificación obligatoria para puertas, mamparas de ducha, ventanas bajas y barandillas de vidrio en prácticamente todos los códigos de edificación del mundo.
        </p>

        <p className="text-sm">
          <strong>Página del producto:</strong>{' '}
          <a href="/products/tempered-glass">Detalles y especificaciones del producto Vidrio Templado</a>
        </p>

        <h3 id="laminated-family">3. Vidrio Laminado — Retención de Fragmentos</h3>

        <p>
          El vidrio laminado está compuesto por dos o más hojas de vidrio unidas de forma permanente mediante una lámina intermedia polimérica — generalmente PVB (polivinil butiral) o SGP (SentryGlas Plus), la lámina intermedia estructural de DuPont. La lámina intermedia cumple una doble función: amortigua el ruido aéreo (mejorando la clasificación STC (Clase de Transmisión Sonora) entre 3 y 5 puntos respecto al vidrio simple) y retiene los fragmentos de vidrio roto tras un impacto.
        </p>

        <p>
          El vidrio laminado es obligatorio por normativa para acristalamientos en overhead (IBC (Código Internacional de Construcción) §2405.5), regiones propensas a huracanes y ciclones, suelos de vidrio estructural y la mayoría de escaparates. La variante con SGP (SentryGlas Plus) ofrece resistencia suficiente a la entrada forzada como para clasificarse como acristalamiento antirrobo.
        </p>

        <p className="text-sm">
          <strong>Análisis en profundidad:</strong>{' '}
          <a href="/blog/tempered-glass-vs-laminated-glass">
            Vidrio Templado vs Vidrio Laminado: 7 Diferencias que los Compradores Deben Conocer
          </a>{' '}
          · <strong>Página del producto:</strong>{' '}
          <a href="/products/laminated-glass">Detalles del Vidrio Laminado</a>
        </p>

        <LeadMagnetCTA variant="inline" articleSlug="architectural-glass-types-guide" />

        <h3 id="insulated-family">4. Vidrio insulado (DVH) — Rendimiento energético</h3>

        <p>
          Una unidad de vidrio insulado (DVH) está formada por dos o más hojas de vidrio separadas por una cámara sellada
          rellena de gas inerte (normalmente argón) y delimitada por un perfil separador de borde cálido. El
          problema de ingeniería que resuelve es la transferencia de calor: un DVH básico 6+12A+6 alcanza un valor U
          de 2.6-2.8 W/m²·K; con recubrimiento Low-E, este baja a 1.4-1.8, una mejora del 70%
          respecto al acristalamiento simple.
        </p>

        <p>
          Los DVH son la especificación base para torres de oficinas comerciales, ventanas residenciales
          en climas templados y fríos, y cualquier edificio donde los costos de climatización representen un gasto operativo
          significativo. En fachadas premium que combinan DVH con vidrio de seguridad laminado, el
          resultado es un "DVH laminado", la configuración que recomendamos para proyectos de alta gama.
        </p>

        <p className="text-sm">
          <strong>Análisis en profundidad:</strong>{' '}
          <a href="/blog/insulated-glass-vs-laminated-glass">
            Vidrio insulado frente a vidrio laminado: ¿cuál necesita realmente su proyecto?
          </a>{' '}
          · <strong>Página del producto:</strong>{' '}
          <a href="/products/insulated-glass">Detalles del vidrio insulado</a>
        </p>

        <h3 id="coated-family">5. Vidrio con Recubrimiento — Baja Emisividad y Esmaltado</h3>

        <p>
          El vidrio con recubrimiento es una categoría definida por el tratamiento superficial más que por el método estructural. Las dos categorías más relevantes para los compradores de vidrio arquitectónico son:
        </p>

        <ul>
          <li>
            <strong>Recubrimiento de baja emisividad (Low-E)</strong> — una capa metálica microscópicamente fina
            (capa blanda por pulverización catódica o capa dura pirolítica) que refleja el calor infrarrojo
            y deja pasar la luz visible. Se utiliza casi exclusivamente en la cara n.º 2 o n.º 3 de
            un DVH para mejorar el rendimiento térmico.
          </li>
          <li>
            <strong>Vidrio esmaltado (vidrio con frita cerámica)</strong> — tinta cerámica cocida sobre la superficie del vidrio a temperatura de templado, creando un color o patrón decorativo permanente. Se utiliza en paneles spandrel (zonas opacas de un muro cortina que ocultan los forjados), paredes de diseño y aplicaciones decorativas.
          </li>
        </ul>

        <p className="text-sm">
          <strong>Páginas de producto:</strong>{' '}
          <a href="/products/low-e-glass">Vidrio de baja emisividad (Low-E)</a>{' '}·{' '}
          <a href="/products/enameled-glass">Vidrio esmaltado</a>
        </p>

        <h2 id="by-application">Por aplicación: qué especificar y dónde</h2>

        <p>
          A partir de las 5 familias de productos, presentamos las soluciones que arquitectos y especificadores eligen habitualmente para las aplicaciones constructivas más comunes. Estas son nuestras recomendaciones basadas en la experiencia de fabricación — cumplen los requisitos normativos y los superan cuando la calidad así lo justifica.
        </p>

        <ul>
          <li>
            <strong>Muros cortina (edificios comerciales en altura):</strong> DVH laminado con recubrimiento Low-E.
            Rendimiento térmico para el ahorro en climatización; hoja exterior laminada para
            seguridad anticaídas y reserva de resistencia a la carga de viento.
          </li>
          <li>
            <strong>Ventanas residenciales (clima templado):</strong> Vidrio insulado con recubrimiento de baja emisividad (Low-E). Relleno de argón si el presupuesto lo permite. Sin vidrio laminado, salvo que el ruido de la calle sea un problema específico.
          </li>
          <li>
            <strong>Mamparas de ducha y puertas de vidrio:</strong> Vidrio templado, espesor mínimo de 8 mm, con pulido de bordes. La versión laminada añade protección UV y retención de fragmentos en diseños sin marco.
          </li>
          <li>
            <strong>Claraboyas y acristalamiento en planos superiores:</strong> Vidrio laminado (obligatorio según IBC §2405.5) — normalmente vidrio laminado templado para combinar resistencia al impacto y retención de fragmentos.
          </li>
          <li>
            <strong>Barandillas y barandillas de vidrio:</strong> El vidrio laminado templado es el estándar.
            La normativa exige tanto resistencia de seguridad como retención de fragmentos en el acristalamiento estructural.
          </li>
          <li>
            <strong>Paneles spandrel (zonas opacas de fachada):</strong> Vidrio esmaltado templado
            con frita cerámica en la superficie #2 (cara interior). Color coordinado con el diseño de la fachada.
          </li>
          <li>
            <strong>Escaparates y acristalamiento comercial:</strong> Vidrio laminado con lámina intermedia SGP (SentryGlas Plus)
            para seguridad; vidrio templado como alternativa económica en zonas de bajo riesgo.
          </li>
          <li>
            <strong>Particiones interiores (sin requisito de seguridad):</strong> Vidrio recocido si la ubicación se encuentra
            fuera de las zonas peligrosas definidas por la normativa; vidrio templado si la partición incluye una puerta o está
            a menos de 24 in de una zona de paso.
          </li>
        </ul>

        <h2 id="checklist">Lista de verificación de compras para compradores</h2>

        <p>
          Cuando solicite cotización de vidrio arquitectónico — a Sincere Glass o a cualquier proveedor
          — estas son las especificaciones que deben figurar en sus planos. Si falta alguna de ellas,
          la cotización se basará en supuestos, lo que genera problemas en la entrega:
        </p>

        <ul>
          <li>
            <strong>Tipo de vidrio</strong> — vidrio recocido / vidrio templado / vidrio laminado / DVH (Vidrio Insulado) / configuración combinada (p. ej., "DVH (Vidrio Insulado) templado laminado: 6mm de vidrio templado Low-E + 12mm de relleno de argón + 6mm de vidrio templado transparente + 1.52mm de PVB (polivinil butiral) + 6mm de vidrio templado transparente")
          </li>
          <li>
            <strong>Espesor por hoja</strong> — cada hoja de vidrio del conjunto por separado
          </li>
          <li>
            <strong>Dimensiones totales</strong> — Ancho × Alto por hoja, y cantidad total
          </li>
          <li>
            <strong>Tratamiento de bordes</strong> — pulido / esmerilado / arrisado / expuesto
          </li>
          <li>
            <strong>Ubicación y tamaño de perforaciones</strong> — si aplica; debe especificarse antes del templado
          </li>
          <li>
            <strong>Especificación de recubrimiento</strong> — tipo de vidrio de baja emisividad (Low-E) (capa blanda / capa dura), superficie de recubrimiento (n.º 2 o n.º 3), objetivos de valor U y FS (Factor Solar)
          </li>
          <li>
            <strong>Especificación de lámina intermedia</strong> — PVB (polivinil butiral) / SGP (SentryGlas Plus) / PVB (polivinil butiral) acústico; espesor en mm
          </li>
          <li>
            <strong>Relleno de gas</strong> — aire / argón / criptón (para DVH (Vidrio Insulado))
          </li>
          <li>
            <strong>Tipo de perfil separador</strong> — aluminio / perfil separador de borde cálido (TPS, Super Spacer, etc.)
          </li>
          <li>
            <strong>Objetivo de cumplimiento normativo</strong> — norma aplicable (IBC (Código Internacional de Construcción), EN, GB, AS) y cláusulas específicas
          </li>
          <li>
            <strong>Condiciones de entrega</strong> — FOB / CIF / DDP; puerto de destino
          </li>
          <li>
            <strong>Packaging</strong> — caja de pino estándar; bastidor en A o bastidor en L para paneles de gran formato
          </li>
        </ul>

        <TechNote type="warning" title="Nota sobre pedidos de muestra">
          <p>
            Para compradores nuevos de cualquier producto de vidrio arquitectónico, recomendamos firmemente solicitar una muestra pequeña (normalmente 500mm × 500mm, 2-4 piezas) antes de realizar un pedido de producción. Esto permite verificar la precisión dimensional, la calidad del canto, la uniformidad del recubrimiento y que el aspecto visual cumpla sus expectativas. Los pedidos de muestra se envían en 5-7 días a un costo nominal.
          </p>
        </TechNote>

      {/* SG-GSC-OPT-202611-V1:link-to-annealed-and-igulam-from-types-pillar */}
      <div className="my-8 rounded-xl border border-amber-500/30 bg-slate-900/5 p-5 dark:bg-slate-800/40">
        <p className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          Guías de Decisión Clave en Este Conjunto
        </p>
        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <li>¿No tiene claro dónde termina el acristalamiento de vidrio flotado estándar y dónde comienzan las exigencias de los códigos de seguridad? Comience con nuestra <a href="/blog/tempered-glass-vs-annealed-glass" className="font-medium text-amber-700 underline underline-offset-2 hover:text-amber-600 dark:text-amber-400">guía de resistencia y normativa: vidrio flotado recocido frente a vidrio templado de seguridad</a>.</li>
          <li>¿Busca equilibrar el cumplimiento del código energético con los objetivos acústicos STC (Clase de Transmisión Sonora)? Compare <a href="/blog/insulated-glass-vs-laminated-glass" className="font-medium text-amber-700 underline underline-offset-2 hover:text-amber-600 dark:text-amber-400">compromisos acústicos y térmicos entre vidrio insulado y vidrio laminado</a>.</li>
        </ul>
      </div>

        {/* SG-ORPHAN-LINKS-202611 */}
        <div className="my-8 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-700">
          <strong className="text-slate-900">Guía relacionada: </strong>
          ¿Contempla elevaciones cilíndricas o curvas en lugar de paneles planos segmentados? Explore los radios de curvatura mínimos, las tolerancias ópticas y las compensaciones de coste en nuestra <Link href="/blog/curved-glass-vs-flat-glass" className="font-semibold text-sky-700 underline decoration-sky-300 underline-offset-2 hover:text-sky-900">comparación de diseño y coste: vidrio curvado frente a vidrio plano</Link>.
        </div>
        {/* SG-ART43-RECIP-V1 */}
        <div className="my-6 rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-4 text-sm text-[#CBD5E1]">
          <strong className="text-[#DAA745]">Guía relacionada sobre recubrimientos de baja emisividad (Low-E): </strong>
          ¿Va a especificar vidrio con recubrimiento de alta eficiencia energética para fachadas en climas cálidos o para renovaciones monolíticas? Compare la química de los recubrimientos en nuestra{" "}
          <Link href="/blog/hard-coat-vs-soft-coat-low-e-glass" className="text-[#DAA745] underline hover:text-[#F2F0ED]">
            guía de vidrio de baja emisividad (Low-E): capa dura pirolítica vs. capa blanda por pulverización catódica
          </Link>.
        </div>

        <FAQ items={faqItems} />

        <RelatedProductsCards slugs={['tempered-glass', 'laminated-glass', 'insulated-glass', 'low-e-glass', 'enameled-glass']} />

        <LeadMagnetCTA variant="footer" articleSlug="architectural-glass-types-guide" />
      </BlogArticleLayout>
    </>;
}