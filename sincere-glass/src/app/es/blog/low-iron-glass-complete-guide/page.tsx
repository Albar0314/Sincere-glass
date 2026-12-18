import ClusterHub from "@/_i18n/es/components/blog/ClusterHub";
import { blogArticles, type BlogArticle } from "@/_i18n/es/lib/blog-registry";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import { FAQ, TechNote } from "@/_i18n/es/components/blog/blocks";
import IronContentComparator from "@/_i18n/es/components/blog/pillar-low-iron/IronContentComparator";
import WhenToUseDecisionMatrix from "@/_i18n/es/components/blog/pillar-low-iron/WhenToUseDecisionMatrix";
import CostPremiumCalculator from "@/_i18n/es/components/blog/pillar-low-iron/CostPremiumCalculator";
const SLUG = 'low-iron-glass-complete-guide';
const article: BlogArticle = blogArticles.find(a => a.slug === SLUG)!;
export const metadata = generateArticleMetadata(article);
const toc: TOCItem[] = [{
  id: 'what-is-low-iron',
  text: "Qué hace que el vidrio sea \"extraclaro\"",
  level: 2
}, {
  id: 'iron-oxide-green-tint',
  text: "El óxido de hierro y el problema del tinte verdoso",
  level: 3
}, {
  id: 'chemistry-comparison',
  text: "Vidrio extraclaro frente a vidrio flotado estándar: química",
  level: 3
}, {
  id: 'visual-difference',
  text: "Diferencia visual apreciable a simple vista",
  level: 2
}, {
  id: 'transmission-numbers',
  text: "Transmisión luminosa: 91 frente a 83 por ciento",
  level: 3
}, {
  id: 'edge-reveal',
  text: "Color del canto: la prueba de campo",
  level: 3
}, {
  id: 'color-fidelity',
  text: "Fidelidad del color tras el vidrio",
  level: 3
}, {
  id: 'when-to-use',
  text: "Cuándo el vidrio extraclaro realmente importa",
  level: 2
}, {
  id: 'thickness-rule',
  text: "La regla del umbral de espesor",
  level: 3
}, {
  id: 'processing-options',
  text: "Opciones de Procesamiento",
  level: 2
}, {
  id: 'cost',
  text: "¿Vale la Pena el Sobreprecio del Vidrio Extraclaro?",
  level: 2
}, {
  id: 'premium-range',
  text: "Rango de Sobreprecio Habitual",
  level: 3
}, {
  id: 'hidden-costs',
  text: "Costos Ocultos: Plazo de Entrega, MOQ (Pedido Mínimo)",
  level: 3
}, {
  id: 'standards',
  text: "Normas y Redacción de Especificaciones",
  level: 2
}, {
  id: 'sourcing',
  text: "Aprovisionamiento de Vidrio Extraclaro desde China",
  level: 2
}, {
  id: 'faq',
  text: 'FAQ',
  level: 2
}];
const faqItems = [{
  q: 'What is low iron glass?',
  a: 'Low iron glass is a float glass variant in which the iron oxide (Fe2O3) content is reduced from a typical 0.10 to 0.15 percent down to below 0.01 percent. Removing the iron removes the green tint caused by iron absorbing red light, which raises visible light transmission from about 83 percent to about 91 percent at 10 mm thickness, and changes edge color from distinct green to near colorless. It is also sold under brand names like Starphire, Optiwhite, UltraClear, Diamant, and Extra Clear.'
}, {
  q: 'How much more expensive is low iron glass compared to standard clear?',
  a: 'Low iron glass typically carries a 30 to 100 percent price premium over standard float glass of the same thickness and processing. The gap widens at thinner sizes where production runs are smaller, and narrows at jumbo sizes where capacity utilization improves. For a typical 500 m2 tempered facade order at 8 mm thickness, expect a 40 to 60 percent total cost uplift. For a 50 m2 frameless shower project at 10 mm tempered, premium runs 35 to 50 percent but is almost always worth it because the glass is viewed from under 1 meter.'
}, {
  q: 'Is low iron glass stronger than regular glass?',
  a: 'No. Low iron and standard float glass have essentially the same mechanical strength because iron content does not meaningfully affect the silica glass structure. Low iron is only an optical change. When tempered, both low iron and standard glass meet the same safety glass standards (ASTM C1048, EN 12150, GB 15763.2). If strength is your concern, specify tempering or lamination, not low iron.'
}, {
  q: 'Does low iron glass have a green edge?',
  a: 'No. Removing the iron oxide removes the green tint, so low iron glass shows a near colorless edge, sometimes with a faint pale blue hint. This edge color difference is in fact the field test that specifiers and quality inspectors use to verify that a delivery is actually low iron rather than standard glass mislabeled.'
}, {
  q: 'What is the minimum thickness where low iron becomes necessary?',
  a: 'The industry rule of thumb is 10 mm. Below 10 mm the green cast of standard glass is subtle and often invisible except at exposed edges. At 10 mm and above the tint becomes clearly visible through the glass body, and above 15 mm standard glass can look distinctly bottle green. For any frameless detail (shower doors, balustrades, table tops) where the edge is exposed at close viewing distance, low iron is recommended regardless of thickness.'
}, {
  q: 'What is the difference between low iron glass and Starphire?',
  a: 'Starphire is a brand name of low iron glass manufactured by Vitro (formerly PPG). Low iron glass is the generic product category. Starphire competes with Pilkington Optiwhite, Guardian UltraClear, Saint-Gobain Diamant, AGC Clearsight, and ultra clear float from Chinese manufacturers including Taiwan Glass, CSG, and Xinyi. All are low iron glass with similar iron content specifications (under 0.01 percent Fe2O3) and comparable optical performance. The main difference is price and lead time, not optical quality.'
}];
const buyerFaqItems = [{
  q: 'What is the typical MOQ for low iron glass from a Chinese manufacturer?',
  a: 'Export MOQ for low iron glass is usually higher than standard clear because of smaller production batches. Expect 100 m2 minimum for stock thicknesses (6, 8, 10 mm) and 200 to 500 m2 for non-stock thicknesses or jumbo sizes. Our Wuhan facility can run low iron on standard tempering lines, so MOQ is 100 m2 for processed low iron tempered or laminated.'
}, {
  q: 'What is the lead time for low iron glass orders from China?',
  a: 'Add 5 to 10 working days to standard glass lead times because low iron substrate often needs to be ordered from a float glass supplier rather than taken from stock. Typical cycle: low iron tempered 15 to 20 working days from order confirmation, low iron laminated 20 to 25 working days, low iron IGU 20 to 25 working days. Ocean freight transit is additional.'
}, {
  q: 'Can you supply low iron glass with ASTM C1036 certification?',
  a: 'Yes. Our low iron substrate meets ASTM C1036 clear glass requirements and can be supplied with mill test reports. We also provide EN 572 compliance documentation for EU buyers and GB 11614 ultra clear float documentation for mixed-market projects. Specify your required standard in the inquiry.'
}];
export default function Page() {
  return <>
      {articleJsonLd(article, faqItems).map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema)
    }} />)}

      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["El vidrio extraclaro reduce el contenido de óxido de hierro del 0,10–0,15 % a menos del 0,01 %, lo que elimina el tinte verdoso y eleva la transmisión luminosa de aproximadamente el 83 al 91 %.", "La regla de decisión es sencilla: un espesor superior a 10 mm, cantos expuestos sin marco o la necesidad de fidelidad cromática detrás del vidrio justifican el uso de vidrio extraclaro. El vidrio de visión de fachada delgado visto desde lejos generalmente no lo justifica.", "Prevea una prima de precio del 30 al 100 % sobre el vidrio flotado transparente estándar, que se amplía en espesores menores y se reduce en tamaños vidrio jumbo. Un pedido de 500 m² de fachada en vidrio templado supone un incremento del coste total de aproximadamente el 40 al 60 %.", "El vidrio extraclaro se comercializa bajo marcas como Starphire, Optiwhite, UltraClear y Diamant, pero el producto genérico de fabricantes reconocidos ofrece un rendimiento óptico esencialmente idéntico a menor coste.", "Nuestra fábrica de 20,000 m2 en Wuhan procesa sustrato de vidrio extraclaro en las mismas líneas de templado, laminado y DVH (Vidrio Insulado) que el vidrio transparente estándar, incluidos paneles de vidrio jumbo de hasta 3.3 por 15 metros."]} />

        <p>
          El vidrio extraclaro suele presentarse como una mejora premium, pero ese enfoque no refleja la decisión real. En algunas aplicaciones es un requisito de especificación innegociable, donde el vidrio flotado transparente estándar fallará visiblemente en el diseño. En otras, es un elemento estético que incrementa el presupuesto de vidrio entre un 30 y un 100 por ciento sin ningún beneficio visible a distancia desde la calle. El propósito de esta guía es ofrecer el marco de decisión que distingue ambos casos, basado en la química que explica por qué los dos vidrios lucen diferentes, los umbrales de espesor a partir de los cuales comienza a importar, y el impacto real en costos para un proyecto comercial típico.
        </p>

        <p>
          Al finalizar, los proyectistas sabrán cuándo incluir el vidrio extraclaro en una lista de cantidades de obra y cuándo representa un gasto innecesario. Los importadores sabrán qué preguntar a un proveedor chino sobre contenido de hierro, MOQ (Pedido Mínimo), plazo de entrega y certificación. Los propietarios de proyectos sabrán si su contratista está inflando el presupuesto o recomendando correctamente un sustrato premium por razones justificadas.
        </p>

        <h2 id="what-is-low-iron">Qué hace que el vidrio sea "extraclaro"</h2>

        <h3 id="iron-oxide-green-tint">El óxido de hierro y el problema del tinte verdoso</h3>

        <p>
          El vidrio flotado de cal-sosa se fabrica principalmente a partir de arena de sílice, carbonato de sodio y piedra caliza. La arena es el ingrediente de mayor proporción en masa, y el óxido de hierro que confiere al vidrio flotado estándar su característico tinte verdoso es una impureza de la propia arena, no un ingrediente añadido. El vidrio flotado típico contiene entre 0,10 y 0,15 por ciento de óxido de hierro (Fe2O3) en peso. Ese parece un número pequeño, pero el hierro es un absorbente excepcionalmente eficaz de la luz visible en las longitudes de onda roja e infrarroja, por lo que incluso una décima parte del uno por ciento es suficiente para producir el familiar tono verdoso visible en el canto de cualquier hoja de ventana ordinaria.
        </p>

        <p>
          El vidrio extraclaro parte de una fuente de arena purificada de la que se han eliminado los minerales con contenido de hierro —principalmente hematita y limonita— mediante separación magnética o flotación. El vidrio resultante contiene menos del 0,01 por ciento de Fe2O3, una reducción aproximada de diez veces respecto al vidrio flotado estándar. La composición restante (sílice, soda, cal, alúmina en cantidades traza) es prácticamente idéntica a la del vidrio estándar, razón por la cual las propiedades mecánicas y térmicas no varían. Solo difiere la firma óptica.
        </p>

        <h3 id="chemistry-comparison">Vidrio Extraclaro vs. Vidrio Flotado Estándar: Química</h3>

        <p>
          El vidrio flotado estándar contiene entre 0,10 y 0,15 por ciento de óxido de hierro (Fe2O3), que absorbe la luz roja y confiere a los paneles gruesos un tinte verde visible. El vidrio extraclaro reduce ese contenido de hierro por debajo del 0,01 por ciento, elevando la transmisión luminosa de aproximadamente el 83 al 91 por ciento a un espesor de 6 mm. La diferencia se amplifica con el espesor. A 19 mm, el vidrio estándar transmite solo alrededor del 75 por ciento, mientras que el vidrio extraclaro mantiene cerca del 89 por ciento. El color del canto pasa de un verde marcado a casi incoloro, que es la prueba visual que utilizan los proyectistas para verificar la entrega.
        </p>

        <IronContentComparator />

        <h2 id="visual-difference">Diferencia Visual Perceptible a Simple Vista</h2>

        <h3 id="transmission-numbers">Transmisión Luminosa: 91 vs. 83 Por Ciento</h3>

        <p>
          El dato óptico principal del vidrio extraclaro es la VLT (Transmitancia de Luz Visible). A un espesor de 6 mm, el vidrio flotado transparente estándar transmite típicamente entre el 88 y el 90 por ciento de la luz visible, mientras que el vidrio extraclaro alcanza del 91 al 92 por ciento. La diferencia parece pequeña sobre el papel, pero se amplía rápidamente con el espesor. A 15 mm, el vidrio flotado estándar cae a cerca del 78 por ciento, mientras que el vidrio extraclaro se mantiene en torno al 90 por ciento. A 19 mm, la brecha es de 14 puntos porcentuales, lo que se traduce en un interior notablemente más oscuro detrás del vidrio estándar frente a un espacio claramente más luminoso detrás del vidrio extraclaro.
        </p>

        <p>
          Para proyectos de rendimiento energético (diseño solar pasivo, objetivos de autonomía lumínica, créditos LEED por iluminación natural), cuanto más exigente sea su especificación, más justifica el vidrio extraclaro su precio premium a través de la luz natural entregada, no solo a través de la estética.
        </p>

        <h3 id="edge-reveal">Color del Canto: La Prueba Definitiva</h3>

        <p>
          Existe una prueba de campo sencilla que todo inspector de calidad debería conocer. Coloque una muestra de vidrio sobre su canto contra una hoja de papel blanco. El vidrio flotado transparente estándar muestra una franja verde claramente definida a lo largo del canto pulido, que se intensifica con el espesor. El vidrio extraclaro muestra un canto casi incoloro o con un tono azul pálido apenas perceptible. La diferencia es imposible de ignorar en una muestra de 10 mm o más, y es la forma más fiable de confirmar que un envío es realmente vidrio extraclaro y no vidrio flotado estándar etiquetado incorrectamente.
        </p>

        <TechNote type="tip" title="Consejo de Inspección de Calidad">
          <p>
            En pedidos de vidrio jumbo, solicite a su proveedor que prepare una muestra de 100 x 100 mm del mismo lote que su pedido de producción. Compare el color del canto con una muestra de referencia de vidrio flotado transparente estándar del mismo espesor. Si ambos cantos presentan el mismo tono de verde, algo no está bien: solicite una verificación contra el certificado de ensayo de fábrica (MTC) antes de aceptar el envío.
          </p>
        </TechNote>

        <h3 id="color-fidelity">Fidelidad de Color Detrás del Vidrio (Vitrinas y Fachadas)</h3>

        <p>
          Cuando un objeto de color se encuentra detrás del vidrio, este actúa como un filtro cromático. El vidrio flotado estándar añade un tono verde que desplaza los colores cálidos (rojo, amarillo, naranja) hacia el oliva y hace que los blancos puros adquieran un matiz verdoso. El vidrio extraclaro es casi incoloro, por lo que lo que se ve detrás del vidrio se aproxima al aspecto real del objeto. Esto es especialmente relevante en tres contextos: escaparates comerciales donde la fidelidad del color de la mercancía es fundamental, vitrinas de museo donde la precisión cromática de los artefactos es necesaria para su estudio, y acuarios donde los colores de peces y corales son el eje central de la experiencia visual.
        </p>

        <h2 id="when-to-use">Cuándo el Vidrio Extraclaro Realmente Importa (y Cuándo No)</h2>

        <p>
          El vidrio extraclaro justifica su precio premium en tres situaciones. Primera, cuando el espesor supera los 10 mm, ya que el tono verde se vuelve claramente visible. Segunda, cuando el vidrio exhibe algo detrás con requisitos de fidelidad cromática (escaparates comerciales, vitrinas de museo, acuarios, paneles solares). Tercera, cuando el canto queda expuesto en un detalle sin marco (mamparas de ducha, barandillas de vidrio, tableros de mesa). Para vidrio de fachada exterior delgado por debajo de 8 mm visto desde distancia, el vidrio flotado transparente estándar suele ser indistinguible y resulta entre un 30 y un 50 por ciento más económico. La decisión casi siempre depende del espesor, la visibilidad y la distancia de observación, no únicamente de la preferencia estética.
        </p>

        <WhenToUseDecisionMatrix />

        <h3 id="thickness-rule">La Regla del Umbral de Espesor (10 mm o Más Equivale a Obligatorio)</h3>

        <p>
          Si una sola regla general debe guiar la especificación, es esta: a partir de 10 mm, el vidrio extraclaro se convierte en la opción predeterminada, salvo que exista una razón de coste específica para aceptar el tono verde. Por debajo de 10 mm, la diferencia visual es sutil en el cuerpo del vidrio y solo perceptible en los cantos expuestos. Por encima de 15 mm, el vidrio estándar comienza a presentar un marcado tono verde botella al verse a través de él, algo que casi ningún cliente desea ver en un proyecto terminado. El umbral de 10 mm coincide con el espesor en el que se sitúan la mayoría de las mamparas de ducha sin marco, las barandillas de vidrio estructural y el vidrio para mobiliario premium.
        </p>

        <h2 id="processing-options">Opciones de Procesado del Vidrio Extraclaro</h2>

        <p>
          El vidrio extraclaro es un sustrato de vidrio flotado, por lo que puede pasar por todas las operaciones secundarias habituales: templado, laminado, ensamblaje de unidades de vidrio insulado (DVH) y recubrimiento. El procesamiento en sí no degrada la propiedad óptica del vidrio extraclaro, de modo que un DVH (Vidrio Insulado) laminado templado de vidrio extraclaro conserva el aspecto casi incoloro del sustrato en bruto.
        </p>

        <ul>
          <li><strong>Vidrio Extraclaro Templado:</strong> Horno de templado estándar, mismo ciclo que el vidrio templado transparente. Habitual en mamparas de ducha sin marco, puertas de vidrio, barandillas de vidrio, fachadas estructurales y tableros de mesa. Nuestra fábrica en Wuhan procesa el sustrato de vidrio extraclaro en las mismas líneas de templado que el vidrio estándar, sin necesidad de utillaje adicional.</li>
          <li><strong>Vidrio Laminado Extraclaro:</strong> Lámina intermedia de PVB (polivinil butiral) o SGP (SentryGlas Plus) unida entre dos hojas de vidrio extraclaro. Habitual en acristalamiento cenital, suelos de vidrio estructural y vitrinas de museo. Especifique el tipo de lámina intermedia por separado; el vidrio extraclaro no modifica el comportamiento de la lámina intermedia.</li>
          <li><strong>Unidades de vidrio insulado (DVH) con vidrio extraclaro:</strong> Ensamblaje estándar de DVH (Vidrio Insulado) con vidrio extraclaro en una o ambas hojas. Habitual en proyectos residenciales de alta gama, escaparates comerciales y fachadas donde la luz natural es determinante. Si el presupuesto obliga a un compromiso, utilice vidrio extraclaro solo en la hoja exterior para lograr el máximo impacto visual.</li>
          <li><strong>Vidrio Extraclaro con Baja Emisividad (Low-E) o Frita Cerámica:</strong> Totalmente compatible con vidrio de baja emisividad (Low-E) de capa blanda y capa dura, así como con impresión de vidrio con frita cerámica. El sustrato extraclaro preserva la fidelidad cromática de los patrones impresos e impide que los recubrimientos de baja emisividad amplifiquen el tinte verdoso.</li>
        </ul>

        <h2 id="cost">La Cuestión del Coste: ¿Vale la Pena el Sobreprecio del Vidrio Extraclaro?</h2>

        <p>
          El vidrio extraclaro suele conllevar un sobreprecio del 30 al 100 por ciento respecto al vidrio flotado estándar, con una brecha que se amplía en espesores más delgados (tiradas de producción pequeñas) y se reduce en vidrio jumbo (donde la utilización de capacidad ayuda). Un proyecto de fachada típico de 500 m² con vidrio templado extraclaro de 8 mm verá un incremento total de coste de aproximadamente el 40 al 60 por ciento frente al vidrio templado transparente estándar. Para un proyecto de mampara de ducha sin marco de 50 m² en templado de 10 mm, el sobreprecio oscila entre el 35 y el 50 por ciento, pero casi siempre compensa, ya que el vidrio se observa a una distancia de borde inferior a 1 metro.
        </p>

        <CostPremiumCalculator />

        <h3 id="premium-range">Rango de Sobreprecio Habitual (30 a 100 Por Ciento Sobre el Estándar)</h3>

        <p>
          El sobreprecio no es una cifra única; depende del tamaño del lote, el espesor y la relación con el proveedor. En el comercio interno de China, el vidrio flotado extraclaro cuesta aproximadamente de 1.6 a 1.9 veces el precio del vidrio flotado transparente estándar del mismo espesor, antes del procesamiento. El vidrio templado amplifica esa diferencia porque el sustrato extraclaro es más costoso, pero el costo de procesamiento es el mismo, de modo que el diferencial por m2 aumenta con cada operación secundaria. Los DVH (Vidrio Insulado) con vidrio extraclaro en ambas hojas pueden presentar un sobreprecio total de 60 a 80 por ciento frente a los DVH (Vidrio Insulado) de vidrio transparente estándar, porque el costo del sustrato se duplica.
        </p>

        <h3 id="hidden-costs">Costes Ocultos: Plazo de Entrega de Suministro, MOQ (Pedido Mínimo) y Transporte</h3>

        <p>
          Más allá del sobreprecio visible, el vidrio extraclaro conlleva tres costes ocultos. El primero es el plazo de entrega: la mayoría de las fábricas chinas no mantienen stock de vidrio flotado extraclaro, por lo que lo solicitan a un proveedor especializado (CSG, Xinyi, Taiwan Glass) cuando reciben la consulta. Esto añade entre 5 y 10 días hábiles antes de que el procesado pueda siquiera comenzar. El segundo es el MOQ (Pedido Mínimo): dado que los lotes son más pequeños, los proveedores suelen exigir un mínimo de 100 m² para espesores en stock y de 200 a 500 m² para vidrio jumbo o espesores no estándar. El tercero es la sustituibilidad: si el envío se retrasa o sufre daños, el sustrato de vidrio extraclaro de reemplazo tarda más en aprovisionarse que el vidrio flotado estándar, lo que eleva el riesgo para el calendario del proyecto.
        </p>

        <TechNote type="warning" title="Trampa de Especificación">
          <p>
            Un error de coste habitual es especificar vidrio extraclaro para todo el proyecto cuando solo es necesario en ubicaciones concretas. Especifique vidrio extraclaro donde sea relevante (detalles sin marco, zonas de exposición, vidrio de gran espesor superior a 10 mm) y vidrio transparente estándar en el resto. El ahorro en la parte de vidrio estándar supera con frecuencia el sobreprecio de la parte extraclara en varios múltiplos.
          </p>
        </TechNote>

        <LeadMagnetCTA variant="inline" articleSlug="low-iron-glass-complete-guide" title="Descarga Gratuita: Comparativa Global de Normativas de Construcción con Vidrio" description="Referencia comparativa de normativas sobre vidrio arquitectónico en US IBC, EU EN, China GB y Australia AS, incluyendo los casos en que el vidrio extraclaro es exigido por normativa frente a los casos en que se especifica por decisión de diseño." />

        <h2 id="standards">Normas Internacionales y Redacción de Especificaciones</h2>

        <p>
          La inclusión del vidrio extraclaro en un BOQ o pliego de especificaciones está menos estandarizada de lo que debería. Las distintas regiones hacen referencia a normas diferentes, y no existe una designación internacional única para "bajo contenido en hierro" del mismo modo que existe para el vidrio templado o el vidrio laminado. Los tres sistemas principales que encontrará en proyectos internacionales son:
        </p>

        <ul>
          <li><strong>ASTM C1036 (Estados Unidos):</strong> La norma de vidrio plano transparente incluye un sistema de clasificación por contenido de hierro, pero no utiliza directamente el término "bajo contenido en hierro". Para evitar ambigüedades, especifique "extraclaro bajo en hierro, Fe2O3 inferior al 0,01 por ciento".</li>
          <li><strong>EN 572 (Unión Europea):</strong> La norma de vidrio flotado tampoco establece una designación de "bajo contenido en hierro". Los redactores de especificaciones utilizan "vidrio extraclaro según EN 572 con contenido de Fe2O3 inferior al 0,015 por ciento" o hacen referencia a marcas equivalentes concretas, como "Pilkington Optiwhite o equivalente aprobado".</li>
          <li><strong>GB 11614 (China):</strong> La norma china de vidrio flotado extraclaro define explícitamente el vidrio extraclaro por su contenido en hierro y su transmisión de luz visible. Para una referencia inequívoca en sourcing de origen chino, indique "GB 11614 vidrio flotado extraclaro, VLT (Transmitancia de Luz Visible) superior al 91 por ciento a 6 mm de espesor".</li>
        </ul>

        <h2 id="sourcing">Aprovisionamiento de Vidrio Extraclaro desde China</h2>

        <p>
          China produce la mayor parte de la capacidad mundial de vidrio flotado extraclaro, con CSG, Xinyi, Taiwan Glass y Kibing operando líneas de flotado bajo en hierro dedicadas que abastecen tanto a procesadores nacionales como a compradores internacionales de sustrato. Entre 2020 y 2026, la capacidad china de vidrio extraclaro se triplicó aproximadamente, impulsada por el crecimiento global de la demanda arquitectónica, lo que ha reducido los precios del sustrato y acortado los plazos de entrega.
        </p>

        <p>
          Las marcas internacionales de referencia (Starphire de Vitro, Optiwhite de Pilkington, UltraClear de Guardian, Diamant de Saint-Gobain, Clearsight de AGC) mantienen una prima de entre el 20 y el 40 por ciento sobre el sustrato chino extraclaro con contenido de hierro y VLT (Transmitancia de Luz Visible) comparables. En proyectos donde el arquitecto ha especificado una marca concreta, su proveedor deberá o bien suministrar esa marca o bien presentar una documentación técnica que demuestre el contenido de hierro, la VLT y los datos espectrales equivalentes de una alternativa china. Muchos proyectos aceptan el equivalente técnico una vez aportada la documentación.
        </p>

        <p>
          Sincere Glass obtiene vidrio flotado extraclaro de las principales líneas de flotado de China y lo procesa en nuestras propias operaciones de templado, laminado y DVH (Vidrio Insulado) en Wuhan. Nuestra capacidad para vidrio jumbo (horno de templado de 3.3 por 15 metros y autoclave de laminado de 3.3 por 15 metros) cubre los proyectos de fachada de gran formato y de vidrio estructural donde el vidrio extraclaro se especifica con mayor frecuencia. Para compradores que requieren certificación de marca, también podemos suministrar y procesar sustrato Pilkington Optiwhite o Vitro Starphire, con documentación completa bajo solicitud.
        </p>

        {/* RECIP-W3-V1:a24-to-31 */}
        <aside className="my-8 rounded-2xl border border-sky-200 bg-sky-50 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-sky-800">Guía de productos relacionados</div>
          <p className="mt-2 text-sm text-slate-700">
            ¿Necesita el vidrio extraclaro templado para una mampara de ducha, barandilla de vidrio o suelo? Nuestra guía de especificaciones cubre la templabilidad, el HST (ensayo Heat Soak) y el sobrecoste real.
          </p>
          <a href="/blog/low-iron-tempered-glass" className="mt-3 inline-block text-sm font-semibold text-sky-900 underline">
            Leer: Guía de Especificaciones de Vidrio Extraclaro Templado →
          </a>
        </aside>
        {/* RECIP-W3-V1:a24-to-32 */}
        <aside className="my-8 rounded-2xl border border-sky-200 bg-sky-50 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-sky-800">Guía de compra relacionada</div>
          <p className="mt-2 text-sm text-slate-700">
            ¿Está equipando una mampara de ducha sin marco? Nuestra guía de compra explica cuándo el vidrio extraclaro justifica el precio premium, el espesor adecuado, el ensayo de choque térmico y el coste real en una obra de ducha.
          </p>
          <a href="/blog/low-iron-glass-shower-door" className="mt-3 inline-block text-sm font-semibold text-sky-900 underline">
            Leer: Vidrio extraclaro para puertas de ducha - ¿Vale la pena? →
          </a>
        </aside>
        {/* SG-RECIP-W3-13-V1 */}
        <p>
          ¿Está comparando marcas de vidrio extraclaro? Consulte{" "}
          <a href="/blog/starphire-vs-low-iron">si la marca Starphire justifica el sobreprecio</a>{" "}
          frente al vidrio extraclaro genérico.
        </p>
        {/* SG-ART34-RECIP-V1 */}
        <div className="my-8 rounded-xl border border-[#DAA745]/30 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">
          <strong>¿Necesita cifras FOB Wuhan línea por línea?</strong> Consulte nuestra <a href="/blog/low-iron-glass-cost" className="text-[#DAA745] underline">Desglose de costes del vidrio extraclaro 2026 por espesor y conjunto</a>, incluyendo un simulador de ingeniería de valor BOQ de 1.200 m².
        </div>

        
        {/* SG-ART35-RECIP-V1 */}
        <p>¿Listo para preseleccionar fábricas? Utilice nuestra <a href="/blog/low-iron-glass-suppliers">lista de verificación para compradores de proveedores de vidrio extraclaro y tarjeta de auditoría de 100 puntos</a> para verificar los certificados de Fe2O3 de fábrica, la titularidad del horno propio y el embalaje de exportación ISPM-15 antes de abonar un depósito.</p>
        {/* SG-LOW-IRON-PROD-LINK-V1 */}
        <div className="my-8 rounded-xl border border-[#DAA745]/35 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">
          <strong>¿Listo para especificar vidrio arquitectónico extraclaro?</strong> Explore nuestra <a href="/products/low-iron-glass" className="text-[#DAA745] underline">especificaciones del producto de vidrio extraclaro Sincere Glass (4-19mm, hasta 3,3m x 15m)</a> para las capacidades de la fábrica de Wuhan, datos de VLT (Transmitancia de Luz Visible) y estimaciones de peso por contenedor.
        </div>

        {/* SG-ART36-RECIP-V1 */}
        <div className="my-8 rounded-xl border border-[#DAA745]/30 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">
          <strong>¿Eligiendo entre 4mm, 6mm, 10mm, 12mm o 19mm?</strong> Utilice nuestra <a href="/blog/low-iron-glass-thickness" className="text-[#DAA745] underline">guía de espesores de vidrio extraclaro y calculadora interactiva de peso por panel</a> para ajustar el vano, la curva de VLT (Transmitancia de Luz Visible) y la disponibilidad de stock en Wuhan.
        </div>

        <FAQ items={faqItems} />

        <h2 id="buyer-faq" className="text-2xl font-semibold text-[#F2F0ED] mt-12 mb-6">
          Preguntas Frecuentes del Comprador: Aprovisionamiento con Sincere Glass
        </h2>
        <FAQ items={buyerFaqItems} title="" />

        <RelatedProductsCards slugs={['low-iron-glass', 'tempered-glass', 'laminated-glass', 'enameled-glass']} heading="Productos disponibles en substrato de vidrio extraclaro" />

        <LeadMagnetCTA variant="footer" articleSlug="low-iron-glass-complete-guide" />
            {/* SG-CLUSTER-HUB-V1 */}
      <ClusterHub pillarSlug="low-iron-glass-complete-guide" />
    </BlogArticleLayout>
    </>;
}