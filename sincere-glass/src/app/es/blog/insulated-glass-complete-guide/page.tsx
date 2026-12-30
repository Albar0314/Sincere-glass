import Link from "next/link";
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
  text: "Qué es una unidad de vidrio insulado (DVH)",
  level: 2
}, {
  id: "anatomy",
  text: "Anatomía del DVH (Vidrio Insulado): cinco componentes que determinan 25 años de vida útil",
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
  text: "DVH (Vidrio Insulado) jumbo: cuando el tamaño del panel cambia las reglas",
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
        <TLDRBox takeaways={["Un DVH (Vidrio Insulado), o unidad de vidrio insulado, es un conjunto sellado de múltiples hojas con una cámara de gas o aire. La cámara sellada es el punto central: aporta una resistencia térmica que el vidrio monolítico no puede ofrecer.", "El valor U es la especificación más citada. Un DVH (Vidrio Insulado) doble estándar ronda los 2.7 W/m2K. Con vidrio de baja emisividad (Low-E) y relleno de argón baja a 1.3. Un DVH (Vidrio Insulado) triple con doble Low-E alcanza de 0.6 a 0.8.", "Los cinco componentes (2 a 3 hojas de vidrio, perfil separador, desecante, sello primario de PIB y sello secundario de silicona) determinan cada uno un modo de fallo distinto. El sello secundario define la vida útil de 25 años.", "Para climas fríos (Zona 5 en adelante, o regiones de frío severo en China), la especificación correcta es triple acristalamiento con relleno de argón y doble vidrio de baja emisividad (Low-E) (valor U inferior a 1,0). Para climas templados, el doble acristalamiento con Low-E y argón (valor U en torno a 1,3) es la elección más adecuada. Los climas cálidos priorizan un FS (Factor Solar) bajo, no un valor U bajo.", "Los DVH (Vidrio Insulado) jumbo de más de 3 m x 6 m requieren mayor rigidez del perfil separador, vidrio estructural y unión certificada en autoclave. Nuestra planta de Wuhan fabrica hasta 3.3 m x 15 m en líneas jumbo dedicadas."]} />

        <h2 id="verdict">El Veredicto en 60 Segundos</h2>
        <p>
          <strong>Especifique una unidad de vidrio insulado (DVH) cuando el vidrio sea una frontera térmica entre dos entornos distintos.</strong> Esto abarca casi todas las aplicaciones de fachada, ventana y claraboya en edificios calefaccionados o refrigerados. Elija la composición según el clima y la función: DVH (Vidrio Insulado) doble con Low-E y relleno de argón para climas templados (valor U alrededor de 1.3 W/m2K), DVH (Vidrio Insulado) triple con doble Low-E y relleno de argón o de criptón para climas fríos y proyectos Passivhaus (valor U inferior a 1.0), DVH (Vidrio Insulado) doble con recubrimiento de control solar para climas cálidos (optimice el FS (Factor Solar), no el valor U).
        </p>
        <p>
          La fiabilidad de 25 años del DVH (Vidrio Insulado) se decide en el sello de borde, no en el vidrio. Un DVH (Vidrio Insulado) de doble sello (sello primario de PIB (poliisobutileno) y sello secundario de silicona) producido en una línea certificada dura de 20 a 30 años. Un DVH (Vidrio Insulado) económico de sello simple se empaña entre hojas a los 10 a 15 años, a menudo antes en climas severos. La elección del sello no se aprecia en la ficha técnica, pero determina si el proyecto necesitará reacristalamiento en el año 12 o en el año 28.
        </p>

        <h2 id="what-is-igu">Qué es una unidad de vidrio insulado (DVH) y qué no lo es</h2>
        <p>
          Una unidad de vidrio insulado (DVH) está formada por dos o tres hojas de vidrio paralelas separadas por una cámara herméticamente sellada con gas seco (aire, argón o criptón). La cámara es la parte funcional: bloquea la conducción y la convección mucho mejor que el vidrio macizo, cuya conductividad térmica es de aproximadamente 1 W/mK. Un panel de vidrio monolítico de 24 mm de espesor tiene aproximadamente el mismo valor U que un DVH (Vidrio Insulado) 6-12-6 con relleno de aire, pero con ocho veces más peso y sin la flexibilidad acústica ni de recubrimientos.
        </p>
        <p>
          La terminología varía según el mercado. En el ámbito comercial norteamericano se utiliza el término IGU (Insulated Glass Unit). En las normas europeas es MIGU (Multi-pane Insulating Glass Unit). En las normas chinas es zhong-kong boli (literalmente, vidrio hueco). En el comercio minorista de ventanas para consumidor final, el mismo producto se denomina ventana de doble hoja o triple hoja. Todos hacen referencia a la misma construcción de cámara sellada; los pliegos técnicos convergen en cuanto se lee más allá del nombre comercial.
        </p>
        <p>
          Un panel de vidrio laminado no es un DVH (Vidrio Insulado), aunque también tenga dos hojas. El vidrio laminado utiliza una lámina intermedia sólida de PVB (polivinil butiral) o SGP (SentryGlas Plus) sin cámara de gas; es vidrio de seguridad, no vidrio insulado. Ambos suelen aparecer combinados (una hoja de vidrio laminado dentro de un DVH (Vidrio Insulado) es una especificación habitual de seguridad y aislamiento térmico para muro cortina), pero resuelven problemas distintos.
        </p>

        <h2 id="anatomy">Anatomía del DVH (Vidrio Insulado): cinco componentes que determinan 25 años de vida útil</h2>
        <p>
          En un plano, un DVH (Vidrio Insulado) parece engañosamente simple: dos hojas de vidrio con un perfil separador entre ellas. En la planta de producción es un sistema sellado de cinco componentes, y cada componente tiene un modo de falla distinto.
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
            <strong>Sello secundario (silicona o polisulfuro).</strong> Un sello estructural aplicado alrededor del perímetro, por fuera del perfil separador. Soporta toda la carga mecánica derivada de la presión diferencial, los ciclos térmicos y los esfuerzos de instalación. El sello secundario es el que decide si el DVH (Vidrio Insulado) resiste 25 años de ciclos climáticos.
          </li>
        </ol>
        <p>
          Los DVH (Vidrio Insulado) económicos de proveedores de gama básica usan un único sello termofusible que intenta cumplir ambas funciones. Falla, ya sea en la retención de gas o en la durabilidad mecánica, en un plazo de 10 a 15 años. La construcción de doble sello es el estándar de la industria para aplicaciones arquitectónicas y la que todo prescriptor debe exigir.
        </p>

        <TechNote type="tip" title="Cómo identificar un DVH (Vidrio Insulado) de doble sello en una muestra">
          Observe el canto del vidrio. Verá una línea negra fina adyacente al vidrio (el sello primario de PIB) y una banda más ancha de color gris plateado o negro en el exterior (el sello estructural secundario). Una franja negra uniforme continua de hoja a hoja es una unidad de sello único; rechácela para uso en vidrio arquitectónico.
        </TechNote>

        <h2 id="performance">Rendimiento: Valor U, FS (Factor Solar), Transmitancia Visible, STC (Clase de Transmisión Sonora)</h2>
        <p>
          Cuatro valores deciden la selección del DVH (Vidrio Insulado). El gráfico siguiente compara seis composiciones representativas según los cuatro; alterne entre métricas para ver cómo se compensa cada construcción frente a las demás. Use estos valores para acotar una especificación, no como palabra final: el proveedor del recubrimiento, el tipo de perfil separador y el tratamiento de bordes modifican los resultados entre 10 y 20% en uno u otro sentido.
        </p>

        <ThermalPerformanceChart />

        <p>
          <strong>U-value</strong> Mide la transferencia de calor a través del conjunto por grado de diferencia de temperatura. A menor valor U, mejor rendimiento. Los mínimos normativos varían: el US IECC 2024 Zona 5 (clima frío) exige un valor U igual o inferior a 1,5 W/m²K para conjuntos de ventanas; las normas EN para Casa Pasiva requieren un valor U igual o inferior a 0,8. El estándar chino GB 50189 para regiones de frío severo exige un valor U igual o inferior a 1,5 para muro cortina comercial.
        </p>
        <p>
          <strong>SHGC</strong> (Coeficiente de Ganancia de Calor Solar) mide cuánto del calor del sol atraviesa el vidrio. En climas fríos conviene un FS (Factor Solar) superior a 0.5 para aprovechar la calefacción solar gratuita en invierno. En climas cálidos conviene un FS (Factor Solar) inferior a 0.3 para minimizar la carga de refrigeración. El conflicto entre optimizar el valor U y optimizar el FS (Factor Solar) es la razón por la que no existe un único "mejor" DVH (Vidrio Insulado): la especificación adecuada depende de la zona climática.
        </p>
        <p>
          <strong>VLT</strong> (Transmitancia de Luz Visible) es la fracción de luz visible que atraviesa el vidrio. Las unidades de alta VLT (por encima del 70 %) ofrecen una apariencia luminosa y diáfana; las de baja VLT (por debajo del 40 %) presentan un aspecto tintado. Los recubrimientos de vidrio de baja emisividad (Low-E) reducen la transmitancia visible entre 10 y 20 puntos respecto al vidrio claro. Los sustratos de bajo contenido en hierro recuperan entre 2 y 6 de esos puntos. Para aplicaciones en museos, galerías y comercio de alta gama, especifique bajo hierro con vidrio de baja emisividad de alto rendimiento para equilibrar la calidad lumínica con la eficiencia energética.
        </p>
        <p>
          <strong>STC</strong> (Clase de Transmisión Sonora) mide el desempeño acústico. Un DVH (Vidrio Insulado) doble estándar alcanza un STC (Clase de Transmisión Sonora) de 32 a 34. Un espesor asimétrico de las hojas (por ejemplo 4-12-6 en lugar de 6-12-6) suma de 2 a 3 puntos de STC (Clase de Transmisión Sonora) al romper la coincidencia de la frecuencia de resonancia. Incorporar una hoja de vidrio laminado con PVB (polivinil butiral) acústico puede elevar el STC (Clase de Transmisión Sonora) por encima de 40 en fachadas urbanas o próximas a aeropuertos.
        </p>

        <h2 id="buildup">Elección de Composición Según el Clima</h2>
        <p>
          El configurador a continuación le permite establecer el espesor del vidrio, el ancho de la cavidad, el relleno de gas y el recubrimiento vidrio de baja emisividad (Low-E) para ver el valor U, el FS (Factor Solar), la transmitancia visible y el STC (Clase de Transmisión Sonora) resultantes. Úselo para definir una especificación según su clima y función, y luego verifique contra la normativa local en la sección de estándares más abajo.
        </p>

        <IGUConfigurator />

        <h3>Orientación climática</h3>
        <ul>
          <li>
            <strong>Frío severo (Zona ASHRAE 6-8, zona de frío severo de China):</strong> DVH (Vidrio Insulado) triple, 4-12Ar-4-12Ar-4 con Low-E en las caras 2 y 5. Valor U objetivo inferior a 1.0 W/m2K. Especificar perfil separador de borde cálido.
          </li>
          <li>
            <strong>Frío (Zona ASHRAE 4-5, zona fría de China):</strong> DVH (Vidrio Insulado) doble, 6-16Ar-6 con Low-E en la cara 2. Valor U objetivo igual o inferior a 1.4 W/m2K.
          </li>
          <li>
            <strong>Templado (Zona ASHRAE 3, zona china de verano caluroso e invierno frío):</strong> DVH (Vidrio Insulado) doble, 6-12Ar-6 con Low-E en la cara 2. Valor U objetivo de 1.3 a 1.5.
          </li>
          <li>
            <strong>Cálido-húmedo (Zona ASHRAE 1-2, zona china de verano caluroso e invierno templado):</strong> DVH (Vidrio Insulado) doble con Low-E de control solar en la cara 2. Optimizar para un FS (Factor Solar) inferior a 0.3, no para el valor U. El argón sigue siendo recomendable para evitar la convección en la cámara con altas temperaturas exteriores.
          </li>
          <li>
            <strong>Certificación Casa Pasiva (Passive House):</strong> DVH (Vidrio Insulado) triple, con relleno de criptón en cámaras estrechas y doble Low-E. Valor U objetivo inferior a 0.8 y valor U de ventana completa inferior a 0.85.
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
          El desempeño del DVH (Vidrio Insulado) se mide y certifica conforme a normas regionales. Comprender qué norma aplica evita el error común de adquisición de especificar una unidad con certificación europea para un proyecto en EE. UU. (o viceversa) y descubrir que la certificación no es transferible.
        </p>
        <ul>
          <li>
            <strong>IGCC (EE. UU.):</strong> Insulating Glass Certification Council, administra los ensayos ASTM E2190 de durabilidad del DVH (Vidrio Insulado). Las unidades certificadas superan ciclos climáticos acelerados que simulan de 20 a 25 años de servicio. Exigido por muchas especificaciones y códigos de construcción de EE. UU.
          </li>
          <li>
            <strong>IGMA (EE. UU. y Canadá):</strong> Insulating Glass Manufacturers Alliance. Publica el manual técnico IGMA TM-4100, que define la construcción con doble sellado y los materiales aceptables. De adopción voluntaria, pero ampliamente seguido.
          </li>
          <li>
            <strong>EN 1279 (UE):</strong> Norma europea de siete partes que abarca durabilidad, fuga de gas, concentración de gas y descripción del sistema. La norma de DVH (Vidrio Insulado) más completa a nivel mundial. EN 1279-3 limita la pérdida anual de gas al 1% por año.
          </li>
          <li>
            <strong>GB/T 11944 (China):</strong> Norma nacional china para DVH (Vidrio Insulado). Especifica punto de rocío, concentración de gas, durabilidad del sello y tolerancias dimensionales. Obligatoria para la construcción comercial en China.
          </li>
          <li>
            <strong>NFRC 100 (EE. UU.):</strong> Procedimiento del National Fenestration Rating Council para la medición del valor U en conjuntos de ventana completos. Es el valor que figura en la etiqueta de las ventanas en EE. UU.
          </li>
          <li>
            <strong>EN 673 (UE):</strong> Procedimiento europeo para el cálculo del valor U en el centro del vidrio. El valor que figura en la ficha técnica de un DVH (Vidrio Insulado) europeo.
          </li>
        </ul>
        <p>
          Las especificaciones suelen citar la norma regional y un valor U medido según dicha norma. No sustituya un valor EN 673 por un valor NFRC 100 sin una conversión: las condiciones de contorno del ensayo difieren (EN usa de 0 a 20 °C, NFRC usa de menos 18 a 21 °C), por lo que el mismo DVH (Vidrio Insulado) arroja valores U distintos en cada ensayo.
        </p>

        <h2 id="jumbo">DVH (Vidrio Insulado) jumbo: cuando el tamaño del panel cambia las reglas</h2>
        <p>
          La producción estándar de DVH (Vidrio Insulado) alcanza un máximo de aproximadamente 3 m x 6 m en la mayoría de las líneas. Por encima de ese tamaño cambian tres cosas: el perfil separador debe volverse estructuralmente rígido (los perfiles separadores de aluminio estándar se deforman), las hojas de vidrio normalmente deben ser de vidrio templado o termoendurecido para resistir la carga de viento, y el sello secundario debe aplicarse en una línea de ensamblaje de gran formato dedicada para evitar una cobertura parcial.
        </p>
        <p>
          Nuestra planta de Wuhan fabrica DVH (Vidrio Insulado) jumbo de hasta 3.3 m x 15 m en líneas dedicadas, con un horno de templado jumbo y una capacidad de autoclave jumbo acordes con el ensamblaje del DVH (Vidrio Insulado). Los proyectos que especifiquen DVH (Vidrio Insulado) jumbo deben prever un plazo de entrega adicional de 2 a 3 semanas, un sobreprecio aproximado de 3x por m2 respecto a los tamaños estándar y limitaciones de transporte terrestre en cajas (el envío de DVH (Vidrio Insulado) jumbo requiere una plataforma con suspensión neumática y caballete en A vertical; los envíos solo en contenedor se limitan a aproximadamente 3 m x 6 m).
        </p>

        <h2 id="procurement">Realidad de la Adquisición: MOQ (Pedido Mínimo), Plazo de Entrega y Costos</h2>
        <p>
          La adquisición de DVH (Vidrio Insulado) en fábricas chinas difiere de la compra de vidrio minorista en tres aspectos prácticos: la Cantidad Mínima de Pedido es a escala de contenedor y no de palé, el plazo de entrega depende de la agrupación de cargas en autoclave y de la disponibilidad de recubrimiento para vidrio, y el costo real está determinado por la capacidad de la fábrica y el flete marítimo más que por la materia prima.
        </p>
        <table>
          <caption>Referencias de adquisición: DVH (Vidrio Insulado) estándar 6-12Ar-6 con Low-E en la cara 2. FOB Wuhan, 2026 T3-T4. Datos verificados: 2026-11.</caption>
          <thead>
            <tr>
              <th scope="col">Attribute</th>
              <th scope="col">DVH (Vidrio Insulado) comercial estándar</th>
              <th scope="col">DVH (Vidrio Insulado) premium (triple acristalamiento, perfil separador de borde cálido)</th>
              <th scope="col">DVH (Vidrio Insulado) jumbo (superior a 3 m x 6 m)</th>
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

        <LeadMagnetCTA articleSlug={SLUG} variant="inline" title="Comparación global de códigos de construcción para vidrio arquitectónico" description="Referencia de 11 páginas que abarca los requisitos de IBC (Código Internacional de Construcción)/ASTM de EE. UU., EN de la UE, GB de China y AS de Australia para aplicaciones de vidrio templado, laminado, insulado y de baja emisividad (Low-E)." />

        {/* GROK-INSERT-V1:triple-pane */}
        <p className="my-6 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-4 text-sm text-slate-700">
          <strong>Relacionado:</strong> ¿Elegir entre doble y triple acristalamiento para su especificación de DVH (Vidrio Insulado)? Matriz de decisión completa, calculadora de ROI y guía por zonas climáticas:{" "}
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
          Análisis a fondo relacionados sobre vidrio insulado
        </p>
        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <li>¿Sopesando el aislamiento acústico y la seguridad ante impactos frente al ahorro térmico? Consulte nuestra <a href="/blog/insulated-glass-vs-laminated-glass" className="font-medium text-amber-700 underline underline-offset-2 hover:text-amber-600 dark:text-amber-400">comparación entre vidrio insulado y vidrio laminado (incluidos los híbridos de DVH (Vidrio Insulado) laminado)</a>.</li>
          <li>¿Necesita objetivos térmicos exactos para su zona climática? Lea nuestra <a href="/blog/u-factor-and-shgc-explained" className="font-medium text-amber-700 underline underline-offset-2 hover:text-amber-600 dark:text-amber-400">guía de selección climática: factor U vs. FS (Factor Solar) y valor g europeo</a>.</li>
        </ul>
      </div>

        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:blog-to-tool */}
        <div className="not-prose my-8 rounded-xl border border-[#DAA745]/40 bg-[#1C1F26] p-6 text-[#F2F0ED] shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1.5">Herramienta interactiva de ROI</div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#F2F0ED] m-0">Estime el período de recuperación energética del DVH (Vidrio Insulado) doble frente al triple</h3>
              <p className="mt-1.5 text-sm text-[#8B95A5] leading-relaxed m-0">Compare el ahorro anual en calefacción y refrigeración, el costo adicional del acristalamiento y los años de recuperación según las zonas climáticas del edificio.</p>
            </div>
            <Link href="/tools/triple-pane-roi-calculator" className="shrink-0 inline-flex items-center justify-center rounded-lg bg-[#DAA745] px-5 py-2.5 text-sm font-semibold text-[#1C1F26] hover:bg-[#e5b85c] transition-colors no-underline">
              Calcular el período de recuperación del DVH (Vidrio Insulado) →
            </Link>
          </div>
        </div>

        {/* SG-ART43-RECIP-V1 */}
        <div className="my-6 rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-4 text-sm text-[#CBD5E1]">
          <strong className="text-[#DAA745]">Guía relacionada sobre recubrimientos de baja emisividad (Low-E): </strong>
          ¿Necesita seleccionar recubrimientos de plata simple, doble o triple en la cámara de su DVH (Vidrio Insulado)? Consulte nuestra{" "}
          <Link href="/blog/hard-coat-vs-soft-coat-low-e-glass" className="text-[#DAA745] underline hover:text-[#F2F0ED]">
            guía de especificación y eliminación de bordes del vidrio de baja emisividad (Low-E) con capa dura frente a capa blanda
          </Link>.
        </div>

        {/* SG-ART48-RECIP */}
        <div className="not-prose my-6 rounded-xl border border-[#DAA745]/40 bg-[#DAA745]/10 p-4 text-sm text-[#C5CCD6]">
          <strong className="text-[#DAA745]">Centro de Recursos sobre Low-E: </strong>
          ¿Está especificando recubrimientos de control solar o térmicos Low-E dentro de su DVH de doble o triple hoja? Revise nuestra 
          <Link href="/blog/low-e-glass-complete-guide" className="text-[#DAA745] underline font-semibold">
            Guía Completa de Vidrio de Baja Emisividad (Low-E): Niveles de Recubrimiento, Superficie N.° 2 vs. N.° 3 y Precios FOB
          </Link>
          .
        </div>
        <FAQ items={faqItems} title="Preguntas Frecuentes" />

        <RelatedProductsCards slugs={["insulated-glass", "low-e-glass", "laminated-glass"]} heading="Productos que se especifican habitualmente como DVH (Vidrio Insulado) o con construcción DVH" />
            {/* SG-CLUSTER-HUB-V1 */}
      <ClusterHub pillarSlug="insulated-glass-complete-guide" />
    </BlogArticleLayout>
    </>;
}