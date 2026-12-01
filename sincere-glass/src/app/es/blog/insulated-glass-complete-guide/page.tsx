import ClusterHub from "@/_i18n/es/components/blog/ClusterHub";
import type { Metadata } from "next";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import FAQ from "@/_i18n/es/components/blog/blocks/FAQ";
import TechNote from "@/_i18n/es/components/blog/blocks/TechNote";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
import IGUConfigurator from "@/_i18n/es/components/blog/article-26/IGUConfigurator";
import ThermalPerformanceChart from "@/_i18n/es/components/blog/article-26/ThermalPerformanceChart";
import CondensationRiskSimulator from "@/_i18n/es/components/blog/article-26/CondensationRiskSimulator";
const SLUG = "insulated-glass-complete-guide";
const article = blogArticles.find(a => a.slug === SLUG)!;
export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`, "es")
};
const toc: TOCItem[] = [{
  id: "verdict",
  text: "El Veredicto en 60 Segundos",
  level: 2
}, {
  id: "what-is-igu",
  text: "Qué Es una Unidad de Vidrio Aislante",
  level: 2
}, {
  id: "anatomy",
  text: "Anatomía de la UVA: Cinco Componentes que Determinan una Vida Útil de 25 Años",
  level: 2
}, {
  id: "performance",
  text: "Rendimiento: Valor U, FS (Factor Solar), Transmitancia Visible, STC (Clase de Transmisión Sonora)",
  level: 2
}, {
  id: "buildup",
  text: "Elección de Composición Según el Clima",
  level: 2
}, {
  id: "condensation",
  text: "Condensación: La especificación que la mayoría ignora",
  level: 2
}, {
  id: "standards",
  text: "Normas y certificaciones",
  level: 2
}, {
  id: "jumbo",
  text: "UVA (Unidad de Vidrio Aislante) de gran formato: cuando el tamaño del panel cambia las reglas del juego",
  level: 2
}, {
  id: "procurement",
  text: "Realidad de la contratación",
  level: 2
}, {
  id: "faq",
  text: "Preguntas Frecuentes",
  level: 2
}];
const faqItems = [{
  q: "Is insulated glass the same as double pane glass?",
  a: "Yes, in the consumer window market the terms are used interchangeably. In architectural and commercial contexts, Insulated Glass Unit (IGU) is the precise term. An IGU is any multi-pane sealed unit with a gas-filled or air-filled cavity. Double pane is the most common form; triple pane IGUs are increasingly specified in cold climates and for passive-house construction."
}, {
  q: "How long does an IGU last before seal failure?",
  a: "A properly manufactured dual-seal IGU (PIB primary seal plus silicone or polysulfide secondary seal) lasts 20 to 30 years. Single-seal budget IGUs typically fail at 10 to 15 years with visible fogging between panes. Edge-of-glass temperature swings, UV degradation of the secondary seal, and manufacturing defects (incomplete seal coverage, wet desiccant, improper argon fill) are the three main failure drivers."
}, {
  q: "What is the right cavity width for an IGU?",
  a: "For air fill, 12 to 16 mm is optimal: below 12 mm conduction dominates, above 16 mm convection currents reduce performance. For argon fill, 12 to 16 mm is also the sweet spot. For krypton fill (used in slim cavities), 6 to 9 mm is optimal because krypton's lower thermal conductivity offsets the reduced cavity width. Triple pane IGUs typically use two cavities of 12 to 14 mm each."
}, {
  q: "Can I temper insulated glass? Can I laminate it?",
  a: "You do not temper or laminate the IGU as a finished unit. Instead, you temper or laminate the individual glass lites before IGU assembly. A standard specification might read 6TT-12Ar-6TT, meaning two 6 mm tempered lites with a 12 mm argon-filled cavity. Laminated lites in IGUs are common for safety glazing requirements or added sound attenuation; a typical spec is 66.2-12Ar-6TT, meaning a 6-1.52-6 PVB laminated outer lite plus a 6 mm tempered inner lite."
}, {
  q: "What is the minimum order quantity for IGU from a Chinese factory?",
  a: "For Sincere Glass the practical MOQ for a fully processed IGU order is a 20 ft container, approximately 300 to 400 m2 of 6-12-6 units. Below that we can still quote but lead time stretches as we batch with other orders. For jumbo sizes above 3 m x 6 m, the MOQ is lower in panel count but the per-m2 price is higher due to handling complexity."
}, {
  q: "What is the lead time for IGU from a Chinese factory?",
  a: "Standard commercial IGU (6-12A-6 or 6-12A-6 with Low-E) lead time from Sincere Glass is 4 to 6 weeks for a 20 ft container, starting after design freeze and drawing approval. Lead time grows with complexity: adding lamination adds 1 week, triple pane adds 1 to 2 weeks, jumbo sizes (above 3 m x 6 m) add 2 to 3 weeks. Shipping time is additional: 30 to 45 days ocean to US West Coast, 35 to 50 days to US East Coast or Europe."
}, {
  q: "Is argon fill really worth the premium?",
  a: "For a build-up that already has Low-E coating, argon fill improves U-value by roughly 0.2 to 0.3 W/m2K at a cost adder of about 5 to 10%. For code compliance in cold climates (U below 1.4 W/m2K), argon is nearly mandatory. For warm climates where U is not the binding constraint, argon adds little real-world value and air fill is the honest choice. Krypton is typically only justified in slim-cavity applications where overall thickness is constrained."
}, {
  q: "What is the difference between warm-edge spacer and aluminum spacer?",
  a: "Aluminum spacer is the industry baseline: conductive but mechanically simple. Warm-edge spacer uses a thermally broken material (stainless steel, structural foam, or thermoplastic) that reduces edge heat transfer by 30 to 50%. The practical impact is a 2 to 4 degree C warmer edge-of-glass surface, which reduces condensation risk at perimeter and improves the center-of-glass U-value marginally. Warm edge is standard on premium IGU specifications and adds roughly 10 to 15% to the IGU material cost."
}];
export default function Page() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}
      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["Una UVA (Unidad de Vidrio Aislante) es un conjunto sellado de múltiples hojas con una cámara de gas o aire. La cámara sellada es el elemento clave: aporta una resistencia térmica que el vidrio monolítico no puede ofrecer.", "El valor U es la especificación más citada. Una UVA (Unidad de Vidrio Aislante) doble estándar ronda los 2,7 W/m²K. Con vidrio de baja emisividad (Low-E) y relleno de argón, baja a 1,3. Una UVA (Unidad de Vidrio Aislante) triple con doble Low-E alcanza de 0,6 a 0,8.", "Los cinco componentes (2 a 3 hojas de vidrio, perfil separador, desecante, sello primario de PIB y sello secundario de silicona) determinan cada uno un modo de fallo distinto. El sello secundario define la vida útil de 25 años.", "Para climas fríos (Zona 5 en adelante, o regiones de frío severo en China), la especificación correcta es triple acristalamiento con relleno de argón y doble vidrio de baja emisividad (Low-E) (valor U inferior a 1,0). Para climas templados, el doble acristalamiento con Low-E y argón (valor U en torno a 1,3) es la elección más adecuada. Los climas cálidos priorizan un FS (Factor Solar) bajo, no un valor U bajo.", "Las UVA (Unidades de Vidrio Aislante) jumbo de más de 3 m × 6 m requieren mayor rigidez del perfil separador, vidrio estructural y unión certificada en autoclave. Nuestra instalación en Wuhan fabrica hasta 3,3 m × 15 m en líneas dedicadas a vidrio jumbo."]} />

        <h2 id="verdict">El Veredicto en 60 Segundos</h2>
        <p>
          <strong>Especifique una unidad de vidrio aislante cuando el vidrio constituya una barrera térmica entre dos entornos con condiciones diferentes.</strong> Esto abarca prácticamente todas las aplicaciones de fachada, ventana y cubierta acristalada en edificios con climatización. Elija la composición según el clima y la función: UVA (Unidad de Vidrio Aislante) doble con vidrio de baja emisividad (Low-E) y relleno de argón para climas templados (valor U en torno a 1,3 W/m²K); triple acristalamiento con doble capa de baja emisividad y relleno de argón o criptón para climas fríos y proyectos de casa pasiva (valor U inferior a 1,0); UVA (Unidad de Vidrio Aislante) doble con recubrimiento de control solar para climas cálidos (optimizar el FS (Factor Solar), no el valor U).
        </p>
        <p>
          La fiabilidad a 25 años de la UVA (Unidad de Vidrio Aislante) se decide en el sello perimetral, no en el vidrio. Una UVA (Unidad de Vidrio Aislante) de doble sello —sello primario de PIB más sello secundario de silicona— fabricada en una línea certificada tiene una vida útil de 20 a 30 años. Una UVA (Unidad de Vidrio Aislante) de sello único y bajo coste desarrolla empañamiento entre hojas a los 10 o 15 años, con frecuencia antes en climas adversos. La elección del sello es invisible en el pliego de condiciones, pero determina si el proyecto requiere una reposición del acristalamiento en el año 12 o en el año 28.
        </p>

        <h2 id="what-is-igu">Qué es una unidad de vidrio aislante (y qué no lo es)</h2>
        <p>
          Una unidad de vidrio aislante está formada por dos o tres hojas de vidrio paralelas separadas por una cámara herméticamente sellada de gas seco (aire, argón o criptón). La cámara es el elemento funcional: bloquea la conducción y la convección con mucha mayor eficacia que el vidrio macizo, cuya conductividad térmica es de aproximadamente 1 W/mK. Un panel de vidrio monolítico de 24 mm de espesor tiene un valor U similar al de una UVA (Unidad de Vidrio Aislante) 6-12-6 rellena de aire, pero con ocho veces más peso y sin la flexibilidad acústica ni de recubrimiento.
        </p>
        <p>
          La terminología varía según el mercado. En el ámbito comercial norteamericano se utiliza el término IGU (Insulated Glass Unit). En las normas europeas es MIGU (Multi-pane Insulating Glass Unit). En las normas chinas es zhong-kong boli (literalmente, vidrio hueco). En el comercio minorista de ventanas para consumidor final, el mismo producto se denomina ventana de doble hoja o triple hoja. Todos hacen referencia a la misma construcción de cámara sellada; los pliegos técnicos convergen en cuanto se lee más allá del nombre comercial.
        </p>
        <p>
          Un panel de vidrio laminado no es una UVA (Unidad de Vidrio Aislante), aunque también cuente con dos hojas. El vidrio laminado incorpora una lámina intermedia sólida de PVB (polivinil butiral) o SGP (SentryGlas Plus) sin cámara de gas; es vidrio de seguridad, no vidrio aislante. Ambos aparecen con frecuencia combinados —una hoja laminada dentro de una UVA (Unidad de Vidrio Aislante) es una especificación habitual de seguridad más térmica en muro cortina—, pero resuelven problemas distintos.
        </p>

        <h2 id="anatomy">Anatomía de la UVA: Cinco Componentes que Determinan una Vida Útil de 25 Años</h2>
        <p>
          Una UVA (Unidad de Vidrio Aislante) parece engañosamente sencilla en un plano: dos hojas de vidrio con un perfil separador entre ellas. En planta de producción es un sistema sellado de cinco componentes, y cada componente tiene su propio modo de fallo.
        </p>
        <ol>
          <li>
            <strong>Hojas de vidrio (2 para doble acristalamiento, 3 para triple acristalamiento).</strong> Pueden ser transparentes, tintadas, con recubrimiento de baja emisividad (Low-E), de vidrio templado, de vidrio semitemplado o laminadas. Cada hoja se selecciona según su función: la exterior para el control solar, la interior para la seguridad y el aislamiento acústico.
          </li>
          <li>
            <strong>Perfil separador.</strong> Mantiene las hojas paralelas a la anchura de cámara especificada. El aluminio es el material de referencia del sector; el perfil separador de borde cálido (con rotura de puente térmico) reduce la transferencia de calor en el canto entre un 30 y un 50 % y disminuye la condensación perimetral.
          </li>
          <li>
            <strong>Desecante.</strong> Esferas de tamiz molecular compactadas dentro del perfil separador. Absorbe la humedad residual de la cámara durante el primer año de servicio. Previene el empañamiento interior cuando el gas se enfría.
          </li>
          <li>
            <strong>Sello primario (PIB, poliisobutileno).</strong> Un sello butílico negro de fina capa aplicado directamente entre el vidrio y el perfil separador. Su función es la estanqueidad al gas: impide la pérdida de argón y la entrada de humedad. El PIB tiene excelentes propiedades de barrera al gas, pero ninguna resistencia estructural.
          </li>
          <li>
            <strong>Sello secundario (silicona o polisulfuro).</strong> Un sello estructural aplicado en todo el perímetro exterior al perfil separador. Soporta toda la carga mecánica generada por la diferencia de presión, los ciclos térmicos y las tensiones de instalación. El sello secundario es el que determina si la UVA (Unidad de Vidrio Aislante) supera 25 años de ciclos climáticos.
          </li>
        </ol>
        <p>
          Las UVA (Unidades de Vidrio Aislante) de bajo coste de proveedores de gama básica utilizan un único sello termofusible que intenta cumplir ambas funciones. Entre 10 y 15 años falla bien en la retención del gas, bien en la durabilidad mecánica. La construcción de doble sello es el estándar del sector para aplicaciones de vidrio arquitectónico y la que todo especificador debe exigir.
        </p>

        <TechNote type="tip" title="Cómo identificar una UVA de doble sello en una muestra">
          Observe el canto del vidrio. Verá una línea negra fina adyacente al vidrio (el sello primario de PIB) y una banda más ancha de color gris plateado o negro en el exterior (el sello estructural secundario). Una franja negra uniforme continua de hoja a hoja es una unidad de sello único; rechácela para uso en vidrio arquitectónico.
        </TechNote>

        <h2 id="performance">Rendimiento: Valor U, FS (Factor Solar), Transmitancia Visible, STC (Clase de Transmisión Sonora)</h2>
        <p>
          Cuatro parámetros determinan la selección de la UVA. El cuadro comparativo siguiente analiza seis configuraciones representativas en los cuatro criterios; cambie entre unidades de medida para ver cómo se equilibran entre sí. Use estas cifras para acotar una especificación, no como referencia definitiva: el proveedor del recubrimiento, el tipo de perfil separador y el tratamiento del canto pueden desplazar los resultados entre un 10 y un 20 % en cualquier dirección.
        </p>

        <ThermalPerformanceChart />

        <p>
          <strong>U-value</strong> Mide la transferencia de calor a través del conjunto por grado de diferencia de temperatura. A menor valor U, mejor rendimiento. Los mínimos normativos varían: el US IECC 2024 Zona 5 (clima frío) exige un valor U igual o inferior a 1,5 W/m²K para conjuntos de ventanas; las normas EN para Casa Pasiva requieren un valor U igual o inferior a 0,8. El estándar chino GB 50189 para regiones de frío severo exige un valor U igual o inferior a 1,5 para muro cortina comercial.
        </p>
        <p>
          <strong>SHGC</strong> (Coeficiente de Ganancia de Calor Solar) mide qué fracción del calor solar atraviesa el vidrio. En climas fríos se busca un FS (Factor Solar) superior a 0,5 para aprovechar la calefacción solar gratuita en invierno. En climas cálidos se busca un FS inferior a 0,3 para minimizar la carga de refrigeración. La tensión entre la optimización del valor U y la del FS explica por qué no existe una UVA universalmente óptima: la especificación correcta depende de la zona climática.
        </p>
        <p>
          <strong>VLT</strong> (Transmitancia de Luz Visible) es la fracción de luz visible que atraviesa el vidrio. Las unidades de alta VLT (por encima del 70 %) ofrecen una apariencia luminosa y diáfana; las de baja VLT (por debajo del 40 %) presentan un aspecto tintado. Los recubrimientos de vidrio de baja emisividad (Low-E) reducen la transmitancia visible entre 10 y 20 puntos respecto al vidrio claro. Los sustratos de bajo contenido en hierro recuperan entre 2 y 6 de esos puntos. Para aplicaciones en museos, galerías y comercio de alta gama, especifique bajo hierro con vidrio de baja emisividad de alto rendimiento para equilibrar la calidad lumínica con la eficiencia energética.
        </p>
        <p>
          <strong>STC</strong> (STC, Clase de Transmisión Sonora) mide el rendimiento acústico. Una UVA doble estándar obtiene una STC (Clase de Transmisión Sonora) de 32 a 34. El uso de hojas de distinto espesor (por ejemplo, 4-12-6 en lugar de 6-12-6) aporta entre 2 y 3 puntos de STC adicionales al desincronizar la frecuencia de resonancia. Incorporar una hoja de vidrio laminado con PVB (polivinil butiral) acústico puede elevar la STC por encima de 40 en fachadas en entornos urbanos o próximos a aeropuertos.
        </p>

        <h2 id="buildup">Elección de Composición Según el Clima</h2>
        <p>
          El configurador a continuación le permite establecer el espesor del vidrio, el ancho de la cavidad, el relleno de gas y el recubrimiento vidrio de baja emisividad (Low-E) para ver el valor U, el FS (Factor Solar), la transmitancia visible y el STC (Clase de Transmisión Sonora) resultantes. Úselo para definir una especificación según su clima y función, y luego verifique contra la normativa local en la sección de estándares más abajo.
        </p>

        <IGUConfigurator />

        <h3>Orientación climática</h3>
        <ul>
          <li>
            <strong>Frío severo (Zona ASHRAE 6-8, zona de frío severo de China):</strong> Triple UVA (Unidad de Vidrio Aislante), 4-12Ar-4-12Ar-4 con vidrio de baja emisividad (Low-E) en las superficies 2 y 5. Valor U objetivo por debajo de 1,0 W/m²K. Especificar perfil separador de borde cálido.
          </li>
          <li>
            <strong>Frío (Zona ASHRAE 4-5, zona fría de China):</strong> Doble UVA (Unidad de Vidrio Aislante), 6-16Ar-6 con vidrio de baja emisividad (Low-E) en la superficie 2. Valor U objetivo igual o inferior a 1,4 W/m²K.
          </li>
          <li>
            <strong>Templado (Zona ASHRAE 3, zona china de verano caluroso e invierno frío):</strong> UVA (Unidad de Vidrio Aislante) doble, 6-12Ar-6 con vidrio de baja emisividad (Low-E) en superficie 2. Valor U objetivo de aproximadamente 1,3 a 1,5.
          </li>
          <li>
            <strong>Cálido-húmedo (Zona ASHRAE 1-2, zona china de verano caluroso e invierno templado):</strong> Doble UVA (Unidad de Vidrio Aislante) con vidrio de baja emisividad (Low-E) de control solar en la superficie 2. Optimizar para FS (Factor Solar) por debajo de 0,3, no para el valor U. El relleno de argón sigue siendo recomendable para prevenir la convección en la cavidad ante altas temperaturas exteriores.
          </li>
          <li>
            <strong>Certificación Casa Pasiva (Passive House):</strong> Triple UVA (Unidad de Vidrio Aislante) con relleno de criptón en cavidades delgadas y doble vidrio de baja emisividad (Low-E). Valor U objetivo por debajo de 0,8 y valor U de ventana completa por debajo de 0,85.
          </li>
        </ul>

        <InlineQuoteCTA variant="default" />

        <h2 id="condensation">Condensación: La especificación que la mayoría ignora</h2>
        <p>
          Un muro cortina que cumple con la normativa en valor U puede desarrollar condensación invernal en el vidrio del lado interior si la especificación ignora el cálculo del punto de rocío. La condensación se forma cuando la temperatura de la superficie interior del vidrio cae por debajo del punto de rocío interior. El punto de rocío aumenta con la humedad interior; la temperatura de la superficie disminuye con un rendimiento deficiente del vidrio y un frío exterior extremo. El simulador a continuación muestra cómo interactúan estas tres variables.
        </p>

        <CondensationRiskSimulator />

        <TechNote type="warning" title="El borde del vidrio es más frío que el centro">
          El simulador anterior estima la temperatura de la superficie en el centro del vidrio. El borde del vidrio, dentro de los 60 mm del perfil separador, es entre 2 y 4 grados C más frío debido a la pérdida de calor por conducción a través del perfil separador y el marco. En proyectos con alta humedad interior (laboratorios, piscinas, baños residenciales) o frío exterior severo, una configuración que supera el cálculo del punto de rocío en el centro del vidrio puede seguir condensando en el perímetro. Especifique perfil separador de borde cálido y considere el margen del punto de rocío en el borde, no solo en el centro.
        </TechNote>

        <h2 id="standards">Normas y certificaciones</h2>
        <p>
          El rendimiento de las UVA (Unidad de Vidrio Aislante) se mide y certifica conforme a normas regionales. Conocer qué norma aplica evita el error frecuente en compras de especificar una unidad con certificación europea para un proyecto en EE. UU. (o viceversa) y descubrir que la certificación no es transferible.
        </p>
        <ul>
          <li>
            <strong>IGCC (EE. UU.):</strong> Insulating Glass Certification Council, administra los ensayos ASTM E2190 para la durabilidad de las UVA (Unidad de Vidrio Aislante). Las unidades certificadas superan ciclos acelerados de envejecimiento climático que simulan entre 20 y 25 años de servicio. Requerida por muchas especificaciones y códigos de construcción estadounidenses.
          </li>
          <li>
            <strong>IGMA (EE. UU. y Canadá):</strong> Insulating Glass Manufacturers Alliance. Publica el manual técnico IGMA TM-4100, que define la construcción con doble sellado y los materiales aceptables. De adopción voluntaria, pero ampliamente seguido.
          </li>
          <li>
            <strong>EN 1279 (UE):</strong> Norma europea en siete partes que cubre durabilidad, fuga de gas, concentración de gas y descripción del sistema. La norma de UVA (Unidad de Vidrio Aislante) más completa a nivel mundial. EN 1279-3 limita la pérdida anual de gas al 1% por año.
          </li>
          <li>
            <strong>GB/T 11944 (China):</strong> Norma nacional china para UVA (Unidad de Vidrio Aislante). Especifica punto de rocío, concentración de gas, durabilidad del sellado y tolerancias dimensionales. Requerida para la construcción comercial en China.
          </li>
          <li>
            <strong>NFRC 100 (EE. UU.):</strong> Procedimiento del National Fenestration Rating Council para la medición del valor U en conjuntos de ventana completos. Es el valor que figura en la etiqueta de las ventanas en EE. UU.
          </li>
          <li>
            <strong>EN 673 (UE):</strong> Procedimiento europeo para el cálculo del valor U en el centro del vidrio. El número que aparece en una ficha técnica europea de UVA (Unidad de Vidrio Aislante).
          </li>
        </ul>
        <p>
          Las especificaciones suelen citar la norma regional y un valor U medido conforme a dicha norma. No sustituya un valor obtenido según EN 673 por uno obtenido según NFRC 100 sin realizar una conversión: las condiciones de contorno de los ensayos difieren (EN utiliza de 0 a 20 °C; NFRC utiliza de −18 a 21 °C), por lo que la misma UVA (Unidad de Vidrio Aislante) arroja valores U distintos en cada ensayo.
        </p>

        <h2 id="jumbo">UVA (Unidad de Vidrio Aislante) de gran formato: cuando el tamaño del panel cambia las reglas del juego</h2>
        <p>
          La producción estándar de UVA (Unidad de Vidrio Aislante) alcanza como máximo aproximadamente 3 m × 6 m en la mayoría de las líneas. Por encima de ese tamaño cambian tres aspectos: el perfil separador debe ser estructuralmente rígido (los perfiles separadores estándar de aluminio se deforman), las hojas de vidrio generalmente deben ser de vidrio templado o de vidrio semitemplado para resistir la carga de viento, y el sello secundario debe aplicarse en una línea de ensamblaje de gran formato dedicada para evitar una cobertura parcial.
        </p>
        <p>
          Nuestra instalación en Wuhan fabrica vidrio jumbo en UVA (Unidad de Vidrio Aislante) de hasta 3,3 m × 15 m en líneas dedicadas, con horno de templado jumbo y capacidad de autoclave jumbo integrada a la línea de ensamblaje de UVA. Los proyectos que especifiquen UVA jumbo deben prever un incremento en el plazo de entrega de 2 a 3 semanas, una prima de precio de aproximadamente 3 veces el valor por m² respecto a los tamaños estándar, y restricciones logísticas en el transporte terrestre en cajas (el envío de UVA jumbo requiere plataforma con suspensión de aire y bastidor en A vertical; los envíos en contenedor tienen un límite de aproximadamente 3 m × 6 m).
        </p>

        <h2 id="procurement">Realidad de la Adquisición: MOQ (Pedido Mínimo), Plazo de Entrega y Costos</h2>
        <p>
          La adquisición de UVA (Unidad de Vidrio Aislante) en fábricas chinas difiere de la compra minorista de vidrio en tres aspectos prácticos: la Cantidad Mínima de Pedido es a escala de contenedor y no de palet, el plazo de entrega está determinado por la programación del autoclave y la disponibilidad del recubrimiento de vidrio, y la estructura de costos está dominada por la capacidad de la fábrica y el flete marítimo más que por la materia prima.
        </p>
        <table>
          <caption>Parámetros de referencia para adquisición: UVA (Unidad de Vidrio Aislante) estándar 6-12Ar-6 con vidrio de baja emisividad (Low-E) en la superficie 2. FOB Wuhan, Q3-Q4 2026. Datos verificados: 2026-11.</caption>
          <thead>
            <tr>
              <th scope="col">Attribute</th>
              <th scope="col">UVA (Unidad de Vidrio Aislante) comercial estándar</th>
              <th scope="col">UVA (Unidad de Vidrio Aislante) premium (triple acristalamiento, perfil separador de borde cálido)</th>
              <th scope="col">UVA (Unidad de Vidrio Aislante) jumbo (superior a 3 m × 6 m)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>MOQ</td>
              <td>Contenedor de 20 pies, aproximadamente 300 a 400 m²</td>
              <td>Contenedor de 20 pies, aproximadamente 250 m²</td>
              <td>Negociable, según proyecto</td>
            </tr>
            <tr>
              <td>Plazo de entrega (tras congelación del diseño)</td>
              <td>4 a 6 semanas</td>
              <td>5 a 8 semanas</td>
              <td>6 a 9 semanas</td>
            </tr>
            <tr>
              <td>Precio de referencia FOB Wuhan (USD por m²)</td>
              <td>45 a 65</td>
              <td>90 a 130</td>
              <td>140 a 220</td>
            </tr>
            <tr>
              <td>Transporte marítimo (océano, hasta la Costa Este de EE. UU.)</td>
              <td>35 a 50 días, contenedor</td>
              <td>35 a 50 días, contenedor</td>
              <td>Carga a granel o plataforma con suspensión de aire</td>
            </tr>
            <tr>
              <td>Construcción de sello típica</td>
              <td>Doble sello, PIB + silicona</td>
              <td>Doble sello, PIB + silicona, perfil separador de borde cálido</td>
              <td>Doble sello, silicona estructural, perfil separador reforzado</td>
            </tr>
          </tbody>
        </table>

        <CostDisclaimer />

        <LeadMagnetCTA articleSlug={SLUG} variant="inline" title="Comparación global de códigos de construcción para vidrio arquitectónico" description="Referencia de 11 páginas que cubre los requisitos del IBC (Código Internacional de Construcción)/ASTM de EE. UU., las normas EN de la UE, GB de China y AS de Australia para aplicaciones de vidrio templado, vidrio laminado, vidrio aislante y vidrio de baja emisividad (Low-E)." />

        {/* GROK-INSERT-V1:triple-pane */}
        <p className="my-6 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-4 text-sm text-slate-700">
          <strong>Relacionado:</strong> ¿Está eligiendo entre doble y triple acristalamiento para su especificación de UVA (Unidad de Vidrio Aislante)? Matriz de decisión completa, calculadora de ROI y guía por zona climática:{" "}
          <a href="/blog/double-pane-vs-triple-pane-glass" className="font-semibold text-amber-700 underline underline-offset-2">
            Vidrio de Doble Hoja vs. Triple Hoja: ¿Vale la Pena la Mejora?
          </a>
        </p>

        {/* RECIP-W2-V1:a26-to-2930 */}
        <aside className="my-8 rounded-2xl border border-sky-200 bg-sky-50 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-sky-800">Análisis técnicos relacionados</div>
          <ul className="mt-2 space-y-2 text-sm text-slate-700">
            <li>
              <a href="/blog/u-factor-and-shgc-explained" className="font-semibold text-sky-900 underline">Cómo interpretar el factor U y el FS (Factor Solar)</a>
              {" "}— los dos valores que aparecen en cada etiqueta NFRC, explicados.
            </li>
            <li>
              <a href="/blog/insulated-glass-spacer-warm-edge-vs-aluminum" className="font-semibold text-sky-900 underline">Perfil separador de borde cálido frente a perfiles separadores de aluminio</a>
              {" "}— cómo el sello de borde influye en el valor U total de la ventana.
            </li>
          </ul>
        </aside>
      {/* SG-GSC-OPT-202611-V1:link-to-igu-vs-lam-and-ufactor-from-pillar26 */}
      <div className="my-8 rounded-xl border border-amber-500/30 bg-slate-900/5 p-5 dark:bg-slate-800/40">
        <p className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          Análisis en Profundidad sobre Vidrio Aislante Relacionados
        </p>
        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <li>¿Sopesando el aislamiento acústico y la seguridad ante impactos frente al ahorro térmico? Consulte nuestra <a href="/blog/insulated-glass-vs-laminated-glass" className="font-medium text-amber-700 underline underline-offset-2 hover:text-amber-600 dark:text-amber-400">comparación de vidrio aislante vs. vidrio laminado (incluidos los híbridos de UVA laminada)</a>.</li>
          <li>¿Necesita objetivos térmicos exactos para su zona climática? Lea nuestra <a href="/blog/u-factor-and-shgc-explained" className="font-medium text-amber-700 underline underline-offset-2 hover:text-amber-600 dark:text-amber-400">guía de selección climática: factor U vs. FS (Factor Solar) y valor g europeo</a>.</li>
        </ul>
      </div>

        <FAQ items={faqItems} title="Preguntas Frecuentes" />

        <RelatedProductsCards slugs={["insulated-glass", "low-e-glass", "laminated-glass"]} heading="Productos habitualmente especificados como o con construcción UVA (Unidad de Vidrio Aislante)" />
            {/* SG-CLUSTER-HUB-V1 */}
      <ClusterHub pillarSlug="insulated-glass-complete-guide" />
    </BlogArticleLayout>
    </>;
}