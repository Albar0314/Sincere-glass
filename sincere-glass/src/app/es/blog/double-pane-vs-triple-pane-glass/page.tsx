import Link from "next/link";
import type { Metadata } from "next";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import FAQ from "@/_i18n/es/components/blog/blocks/FAQ";
import TechNote from "@/_i18n/es/components/blog/blocks/TechNote";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
import PaneConfigurationComparator from "@/_i18n/es/components/blog/article-27/PaneConfigurationComparator";
import TriplePaneROICalculator from "@/_i18n/es/components/blog/article-27/TriplePaneROICalculator";
import ClimateZoneDecisionMatrix from "@/_i18n/es/components/blog/article-27/ClimateZoneDecisionMatrix";
const SLUG = "double-pane-vs-triple-pane-glass";
const article = blogArticles.find(a => a.slug === SLUG)!;
export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`, "es")
};
const toc: TOCItem[] = [{
  id: "verdict",
  text: "El veredicto en 30 segundos",
  level: 2
}, {
  id: "definitions",
  text: "Qué significan realmente 'doble hoja' y 'triple hoja'",
  level: 2
}, {
  id: "thermal",
  text: "La brecha de rendimiento térmico",
  level: 2
}, {
  id: "cost",
  text: "Realidad de costes: precio en fábrica y prima de instalación",
  level: 2
}, {
  id: "worth-it",
  text: "Cuándo vale la pena la prima del triple acristalamiento",
  level: 2
}, {
  id: "climate",
  text: "Guía de decisión por zona climática",
  level: 2
}, {
  id: "trade-offs",
  text: "Los 7 compromisos ocultos que nadie menciona",
  level: 2
}, {
  id: "frame",
  text: "Peso, marcos y viabilidad de retrofit",
  level: 2
}, {
  id: "noise-comfort",
  text: "Ruido, condensación y el argumento del confort",
  level: 2
}, {
  id: "spec",
  text: "Cómo especificar triple acristalamiento en su orden de compra",
  level: 2
}, {
  id: "faq",
  text: "FAQ",
  level: 2
}];
const faqItems = [{
  q: "Is triple pane glass actually worth it?",
  a: "If heating degree days exceed 5,000 per year (IECC zone 5 and colder), yes - triple pane typically pays back in 10-15 years and permanently eliminates window-side condensation. In zones 3 and below, no - the premium is better spent on solar-control Low-E, shading, or better frames."
}, {
  q: "How much more does triple pane cost than double pane?",
  a: "At the factory gate, a 4-12Ar-4-12Ar-4 double-Low-E triple IGU runs about 55-70% more per square meter than a 4-12Ar-4 single-Low-E double IGU of the same size. Installed premium is lower - roughly 35-50% - because frame and labor cost per window is only marginally higher."
}, {
  q: "Does triple pane reduce noise better than double pane?",
  a: "Barely. Triple pane moves STC from about 32 to 35 - imperceptible to most ears. For noise, a laminated-glass IGU with dissimilar pane thicknesses and an acoustic PVB interlayer hits STC 38-42. Do not buy triple pane for noise."
}, {
  q: "Can I retrofit triple pane into existing double pane frames?",
  a: "Rarely. Triple pane IGUs are typically 32-40mm thick vs 20-24mm for double. The sash and pocket depth must accommodate the extra thickness, and the heavier unit (about 50% more kg per square meter) often exceeds the hinge or operator load limit. Plan for new sashes or full window replacement."
}, {
  q: "What is the U-factor of triple pane glass?",
  a: "Center-of-glass U is typically 0.7 to 1.0 W/m2K (0.12 to 0.18 BTU/h.ft2.F) for a 4-12Ar-4-12Ar-4 with two Low-E coatings. Whole-window U will be 0.1 to 0.3 higher depending on frame and edge seal. Krypton fill in narrower cavities can push U to 0.5-0.6."
}, {
  q: "Should I use argon or krypton gas fill in triple pane?",
  a: "Argon by default - 90% argon fill is standard, cheap, and delivers most of the thermal benefit. Krypton is worth the premium only when the cavity width must shrink below 10mm (overall thickness constraints) - krypton is less sensitive to cavity width, argon needs 12-16mm to perform."
}, {
  q: "Does triple pane reduce solar heat gain?",
  a: "Yes, modestly. Each extra lite and Low-E coating cuts SHGC by about 5-10%. Typical triple pane SHGC is 0.30-0.35 vs 0.35-0.40 for similar double pane. In cooling-dominated climates this helps - but a solar-control coating on double pane is more cost-effective."
}, {
  q: "How long does a triple pane IGU last?",
  a: "Properly specified dual-seal triple pane IGU with warm-edge spacer should hit 25-30 years before seal failure. The same construction principles as double pane apply - PIB primary seal, silicone or polysulfide secondary, molecular sieve desiccant, and automated argon fill with QC gas sampling."
}];
export default function Page() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}
      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["El triple acristalamiento reduce el factor U de centro de hoja aproximadamente a la mitad (de 1,6 a 0,8 W/m²K) frente a un doble acristalamiento comparable.", "La prima en fábrica es del 55-70%; la prima instalada, del 35-50%. El período de amortización es de 8-12 años en climas fríos y de más de 20 años en climas cálidos.", "En las zonas 5 y más frías del IECC, el triple acristalamiento es práctica estándar. En las zonas 3 e inferiores, rara vez resulta rentable.", "El triple acristalamiento no es la solución adecuada para el ruido. Utilice vidrio laminado con hojas de distinto espesor.", "La incorporación retroactiva en marcos de doble hoja existentes casi nunca funciona. Planifique con marcos nuevos."]} />

        <section id="verdict">
          <h2>El veredicto en 30 segundos</h2>
          <p>
            <strong>Si el edificio requiere más calefacción que refrigeración, el triple acristalamiento es rentable.</strong>{" "}
            Concretamente: si su ubicación se encuentra en la zona climática IECC 5 o más fría (aproximadamente 5.000+ grados-día de calefacción al año), la prima de fábrica del 55-70% sobre el doble acristalamiento se recupera en 10-15 años mediante la reducción de la carga de calefacción, y elimina de forma definitiva la condensación en el lado de las ventanas.
          </p>
          <p>
            <strong>Si el edificio requiere más refrigeración que calefacción, no adquiera triple acristalamiento.</strong> Invierta esa misma prima en un recubrimiento de control solar de baja emisividad (Low-E), protección solar exterior y marcos de mayor rendimiento: las tres opciones ofrecen más prestaciones de refrigeración por unidad monetaria que una tercera hoja de vidrio.
          </p>
          <p>
            Este artículo analiza los datos reales que respaldan esa conclusión: rendimiento térmico, costes, clima y los compromisos que no aparecen en los catálogos.
          </p>
        </section>

        <section id="definitions">
          <h2>Qué significan realmente "doble hoja" y "triple hoja"</h2>
          <p>
            El número de hojas por sí solo dice casi nada. Dos DVH (Vidrio Insulado) con el mismo número de hojas pueden diferir en un factor de dos en rendimiento térmico según el recubrimiento, el relleno de gas y el perfil separador. Esto es lo que contiene realmente cada uno:
          </p>
          <table>
            <thead>
              <tr>
                <th>Configuration</th>
                <th>Build-up</th>
                <th>Factor U (W/m²K)</th>
                <th>Peso (kg/m²)</th>
                <th>Thickness</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Doble hoja estándar</td>
                <td>4 - 12 aire - 4 (transparente, sin vidrio de baja emisividad (Low-E))</td>
                <td>2.7</td>
                <td>20</td>
                <td>20mm</td>
              </tr>
              <tr>
                <td>Doble acristalamiento premium</td>
                <td>4 - 12 Ar - 4 (Low-E en superficie 3)</td>
                <td>1.4 - 1.6</td>
                <td>20</td>
                <td>20mm</td>
              </tr>
              <tr>
                <td>Triple acristalamiento estándar</td>
                <td>4 - 12 Ar - 4 - 12 Ar - 4 (2x Low-E)</td>
                <td>0.7 - 0.9</td>
                <td>30</td>
                <td>36mm</td>
              </tr>
              <tr>
                <td>Triple acristalamiento para Casa Pasiva</td>
                <td>4 - 16 Kr - 4 - 16 Kr - 4 (2x Low-E, borde cálido)</td>
                <td>0.5 - 0.6</td>
                <td>30</td>
                <td>44mm</td>
              </tr>
            </tbody>
          </table>
          <p className="text-sm italic text-slate-600">
            Los valores corresponden al centro del vidrio bajo las condiciones de contorno de la norma EN 673. El valor U de la ventana completa será entre 0,1 y 0,3 superior según la construcción del marco y el sello de borde.
          </p>
          <TechNote type="note" title="Punto clave">
            Un doble acristalamiento premium con vidrio de baja emisividad (Low-E) y relleno de argón (valor U = 1,4) supera a un triple acristalamiento económico con relleno de aire y sin recubrimiento (valor U = 1,8). El número de hojas sin el recubrimiento y el gas adecuados es marketing, no ingeniería.
          </TechNote>
        </section>

        <section id="thermal">
          <h2>La brecha de rendimiento térmico</h2>
          <p>
            Al colocar una hoja en el centro de un DVH (Vidrio Insulado), se añade una segunda cámara aislante. La segunda cámara aporta aproximadamente la misma resistencia térmica que la primera (alrededor de otro R-2), pero el costo marginal de añadirla es relativamente alto, porque se necesita una segunda hoja con recubrimiento y un segundo conjunto de perfil separador.
          </p>
          <p>
            El comparador siguiente permite alternar entre las cuatro métricas que realmente importan al elegir entre configuraciones. Seleccione una métrica y el panel resalta qué configuración resulta ganadora.
          </p>

          <PaneConfigurationComparator />

          <p>
            Obsérvese que la ventaja térmica es real y significativa: una reducción del 50 % en el valor U del centro del vidrio equivale a aproximadamente la mitad de las pérdidas de calor por conducción a través del área de acristalamiento. Sin embargo, las penalizaciones en peso, espesor y coste también son reales y deben tenerse en cuenta en el diseño del marco y en el presupuesto.
          </p>
        </section>

        <section id="cost">
          <h2>Realidad de costes: precio en fábrica y prima de instalación</h2>
          <p>
            La diferencia de precio en fábrica entre el triple y el doble acristalamiento en igualdad de condiciones (mismo tamaño de panel, mismo grado de vidrio de baja emisividad (Low-E), mismo perfil separador) es habitualmente del 55-70 %. Los factores determinantes:
          </p>
          <ul>
            <li>Tercera hoja de vidrio — aproximadamente +15 % en materia prima</li>
            <li>Segundo recubrimiento de baja emisividad (Low-E) — aproximadamente +15% (el vidrio de baja emisividad (Low-E) con recubrimiento por pulverización catódica es un insumo de precio elevado)</li>
            <li>Segundo perfil separador, desecante y juego de sellos — aproximadamente +10%</li>
            <li>Relleno de argón adicional y tiempo de control de calidad — aproximadamente +5%</li>
            <li>Menor productividad en la línea de DVH (Vidrio Insulado) (mayor tiempo de ciclo por unidad): aproximadamente +10-15%</li>
          </ul>
          <p>
            El sobrecosto instalado es menor porque el marco, la mano de obra y el flete por ventana dependen del número de ventanas, no de la complejidad del DVH (Vidrio Insulado). En precios de reposición residencial, lo habitual es un sobrecosto del 35-50% por ventana en triple acristalamiento frente a doble acristalamiento (DVH).
          </p>

          <table>
            <thead>
              <tr>
                <th>Tipo de proyecto</th>
                <th>Doble acristalamiento (USD/m2 DVH (Vidrio Insulado))</th>
                <th>Triple acristalamiento (USD/m2 DVH (Vidrio Insulado))</th>
                <th>Premium</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Residencial en volumen (vidrio claro + vidrio de baja emisividad (Low-E))</td>
                <td>$85 - $110</td>
                <td>$145 - $185</td>
                <td>+65-70%</td>
              </tr>
              <tr>
                <td>Comercial en altura media (vidrio laminado + vidrio de baja emisividad (Low-E))</td>
                <td>$140 - $180</td>
                <td>$230 - $290</td>
                <td>+60-65%</td>
              </tr>
              <tr>
                <td>Casa Pasiva (relleno de criptón, perfil separador de borde cálido)</td>
                <td>$160 - $220</td>
                <td>$320 - $420</td>
                <td>+90-100%</td>
              </tr>
            </tbody>
          </table>

          <CostDisclaimer variant="default" />
        </section>

        <section id="worth-it">
          <h2>Cuándo vale la pena la prima del triple acristalamiento</h2>
          <p>
            La respuesta honesta: depende del coste de su combustible de calefacción, su clima y su tasa de descuento. La calculadora a continuación solicita esos datos y genera el período de retorno. Pruebe su zona con sus tarifas de suministro reales.
          </p>

          <TriplePaneROICalculator />

          <p>
            <strong>Reglas generales que emergen de varios cientos de estos cálculos:</strong>
          </p>
          <ul>
            <li>Zona 6 o más fría, calefacción a gas a USD 1,50/therm o más: retorno en menos de 10 años. Especifique triple acristalamiento.</li>
            <li>Zona 5, calefacción eléctrica por resistencia: retorno en 8-12 años. Especifique triple acristalamiento.</li>
            <li>Zona 4, combustible mixto: amortización en 15-22 años. Considérelo por confort o condensación; no por ROI puro.</li>
            <li>Zona 3 o más cálida: la amortización generalmente supera la vida útil de la ventana. Opte por doble acristalamiento premium.</li>
          </ul>
        </section>

        <section id="climate">
          <h2>Guía de decisión por zona climática</h2>
          <p>
            El ROI es solo una razón para especificar triple acristalamiento. En algunos proyectos, el factor decisivo es la condensación (inviernos fríos y húmedos del norte de Europa), el confort (grandes superficies de vidrio ocupadas en invierno) o un objetivo normativo como la Casa Pasiva que exige un valor U inferior a 0,8. Elija su zona y prioridad:
          </p>

          <ClimateZoneDecisionMatrix />

          <p>
            En la práctica, los objetivos de Casa Pasiva y energía neta cero impulsan el triple acristalamiento en zonas donde el ROI por sí solo no lo justificaría, porque el presupuesto energético del edificio completo no deja margen para una ventana con valor U superior a 0,8.
          </p>
        </section>

        <LeadMagnetCTA variant="inline" articleSlug={SLUG} title="Plantilla de ficha técnica: DVH (Vidrio Insulado) de triple acristalamiento para proyectos internacionales" description="Una ficha de pedido rellenable que cubre composición, recubrimientos, relleno de gas, perfil separador, sistema de sellado, control de calidad y envío. Descarga gratuita." />

        <section id="trade-offs">
          <h2>Los 7 compromisos ocultos que nadie menciona</h2>
          <p>
            Más allá del coste y el peso evidentes, el triple acristalamiento trae consigo una serie de consecuencias de segundo orden que a menudo se descubren durante la instalación o el primer invierno. Por orden de frecuencia con que generan problemas:
          </p>
          <ol>
            <li>
              <strong>Reducción de la transmitancia visible.</strong> Cada hoja adicional con recubrimiento de baja emisividad (Low-E) reduce la transmitancia visible entre un 8 y un 10 %. Un doble acristalamiento premium con transmitancia visible de 0,78 pasa a tener entre 0,65 y 0,70 en triple acristalamiento. En habitaciones orientadas al norte esto es perceptible; los ocupantes pueden encender las luces antes durante el día.
            </li>
            <li>
              <strong>Mayor reducción del FS (Factor Solar) en horas de refrigeración.</strong> Ideal para calefacción en invierno. En las estaciones intermedias, también implica perder la ganancia solar gratuita que se habría obtenido.
            </li>
            <li>
              <strong>El valor U del marco suele convertirse en el eslabón débil.</strong> Una vez que el valor U del centro del vidrio baja de 1,0, el valor U de la ventana completa queda dominado por la conducción del marco y los efectos de borde. Un marco de aluminio mediocre con triple acristalamiento puede rendir peor que un marco con rotura de puente térmico y doble acristalamiento premium.
            </li>
            <li>
              <strong>El peso carga la herraje.</strong> Un 50 % más de masa por metro cuadrado puede superar los límites de carga de bisagras, pivotes o mecanismos de apertura. Las ventanas practicables con hojas de gran tamaño son las más afectadas.
            </li>
            <li>
              <strong>Deflexión de bordes y alabeo.</strong> Los DVH (Vidrio Insulado) de triple acristalamiento tienen dos cámaras selladas. Los cambios de altitud, las variaciones de temperatura o de presión barométrica pueden flexionar las hojas hacia dentro o hacia fuera, aumentando la tensión en el sello de borde y, en casos extremos, provocando el contacto entre la hoja central y las exteriores. Los tubos capilares resuelven esto durante el transporte; los DVH (Vidrio Insulado) sin capilar deben mantenerse dentro de rangos de altitud estrechos.
            </li>
            <li>
              <strong>El vidrio reemplazable en obra desaparece.</strong> Un DVH (Vidrio Insulado) de triple acristalamiento roto es un pedido de fábrica, no un artículo de stock. El plazo de entrega de reposición es de 4-8 semanas, frente a 2-3 semanas para un doble acristalamiento (DVH) estándar.
            </li>
            <li>
              <strong>Más difícil de reciclar.</strong> Dos cámaras, dos sellos, dos lechos de desecante. La recuperación de materiales al final de la vida útil es menor por metro cuadrado.
            </li>
          </ol>
        </section>

        <section id="frame">
          <h2>Peso, marcos y viabilidad de retrofit</h2>
          <p>
            El salto de espesor de 20 mm (doble estándar) a 36 mm (triple estándar) es la principal limitación para determinar si es posible incorporar triple acristalamiento en un edificio existente. Los marcos estándar admiten un máximo de 24 a 28 mm, suficiente para un doble acristalamiento premium con perfiles separadores algo más anchos, pero lejos de lo necesario para el triple.
          </p>
          <p>
            El peso importa más de lo que la mayoría de las especificaciones reconocen. Un bastidor de ventana de proyección típico de 0,8 × 1,5 m (1,2 m²) soporta:
          </p>
          <ul>
            <li>Doble acristalamiento (DVH): aproximadamente 24 kg de vidrio</li>
            <li>Triple acristalamiento (DVH): aproximadamente 36 kg de vidrio</li>
          </ul>
          <p>
            Multiplicado por una ventana de proyección comercial de 3 metros, se obtienen más de 90 kg de vidrio por bastidor. Los herrajes estándar de acción de leva y los cierres de fricción están homologados para 25 a 35 kg. Se requieren herrajes de alta resistencia o cambios en la geometría de las partes móviles.
          </p>
          <TechNote type="warning" title="Verificación de viabilidad en obras de rehabilitación">
            En nuestra cartera de pedidos, aproximadamente 3 de cada 4 consultas de sustitución de doble a triple acristalamiento se reorientan hacia la sustitución completa de la ventana una vez concluida la evaluación del marco. El ahorro del triple acristalamiento frente al doble acristalamiento queda ampliamente superado por el coste de los bastidores que no pueden soportar el peso ni el espesor.
          </TechNote>

          <InlineQuoteCTA variant="default" />
        </section>

        <section id="noise-comfort">
          <h2>Ruido, condensación y el argumento del confort</h2>
          <h3>Noise</h3>
          <p>
            Añadir una tercera hoja del mismo espesor tiene muy poco efecto sobre la transmisión acústica. El punto débil en términos de aislamiento acústico es la frecuencia de coincidencia, en la que hojas de masa idéntica resuenan conjuntamente. Un triple acristalamiento típico con tres hojas de 4 mm eleva el STC (Clase de Transmisión Sonora) de aproximadamente 32 a 35, una diferencia que la mayoría de las personas no percibe.
          </p>
          <p>
            Si la reducción acústica es un objetivo real, el enfoque correcto es <strong>vidrio laminado asimétrico</strong>:
          </p>
          <ul>
            <li>6mm laminado (dos hojas de 3mm + 0,76mm PVB (polivinil butiral) acústico) + 12mm aire + 4mm: STC (Clase de Transmisión Sonora) 38-40</li>
            <li>8,76mm laminado + 16mm aire + 6mm: STC (Clase de Transmisión Sonora) 40-42</li>
            <li>Para uso residencial en el centro de la ciudad frente a autopistas, esta es la especificación correcta, no el triple acristalamiento.</li>
          </ul>
          <h3>Condensation</h3>
          <p>
            Aquí es donde el triple acristalamiento destaca en climas fríos. En las noches más frías de invierno, la hoja interior de un DVH (Vidrio Insulado) de doble acristalamiento puede descender a 3-5 C, por debajo del punto de rocío en un interior húmedo. El resultado: agua que escurre por las ventanas, moho alrededor del marco y una conversación con el arquitecto.
          </p>
          <p>
            El triple acristalamiento mantiene la hoja interior entre 3-5 °C más cálida. En la práctica, esto desplaza el cruce del punto de rocío de frecuente (doble acristalamiento en una vivienda húmeda en invierno) a muy infrecuente (triple acristalamiento en las mismas condiciones).
          </p>
          <h3>Comfort</h3>
          <p>
            Una superficie interior cálida en la hoja tiene un segundo efecto que no aparece en los números del valor U: elimina el malestar radiante de pared fría que se siente al sentarse cerca de una ventana grande en invierno. Los ocupantes pueden situar asientos y escritorios junto a la línea del vidrio. En oficinas de planta abierta con acristalamiento de suelo a techo en climas fríos, este suele ser el factor decisivo.
          </p>
        </section>

        <section id="spec">
          <h2>Cómo especificar triple acristalamiento en su orden de compra</h2>
          <p>
            Una hoja de especificaciones que solo indica "DVH (Vidrio Insulado) de triple acristalamiento" admite una amplia variación de calidad. Esto es lo que la orden de compra debe especificar realmente:
          </p>
          <ol>
            <li>
              <strong>Composición:</strong> p. ej., "4mm transparente + 12mm Ar + 4mm vidrio de baja emisividad (Low-E) + 12mm Ar + 4mm transparente; recubrimiento Low-E en superficies 2 y 5; espesor total 36mm nominal."
            </li>
            <li>
              <strong>Especificación del recubrimiento de baja emisividad (Low-E):</strong> capa blanda (recubrimiento por pulverización catódica), emisividad inferior a 0,04; especificar el valor U objetivo y el rango de FS (Factor Solar). Indique el recubrimiento si tiene preferencia (Guardian ClimaGuard, Saint-Gobain Planitherm o equivalente).
            </li>
            <li>
              <strong>Relleno de gas:</strong> relleno de argón mínimo al 90% en el momento de producción, verificado mediante muestreo. Relleno de criptón únicamente si es estrictamente necesario para una construcción de Casa Pasiva con cavidad estrecha.
            </li>
            <li>
              <strong>Sistema de perfil separador:</strong> borde cálido (acero inoxidable o termoplástico) para Casa Pasiva / climas fríos. Aluminio estándar aceptable en Zona 4-5 si el costo es la limitante.
            </li>
            <li>
              <strong>Sistema de sellado:</strong> doble sello — PIB como sello primario, silicona o polisulfuro como sello secundario. Rechazar cualquier oferta de sello único para triple hoja.
            </li>
            <li>
              <strong>Profundidad del sello de borde:</strong> 10-12 mm mínimo.
            </li>
            <li>
              <strong>Control de calidad:</strong> muestreo de llenado de gas por lote, prueba de punto de rocío para el rendimiento del desecante, clase de durabilidad EN 1279 o ASTM E2190.
            </li>
            <li>
              <strong>Tubos capilares:</strong> requeridos para transporte aéreo o envíos con diferencias de altitud significativas. Sellados antes del acristalamiento al momento de la llegada.
            </li>
            <li>
              <strong>Transporte:</strong> Cajas tipo bastidor en A, con protección de bordes, flechas de orientación de hoja. Especificar los límites de esfuerzo de manipulación.
            </li>
          </ol>

          <p>
            Para obtener una ficha técnica específica para su proyecto con su zona climática y objetivos de rendimiento, solicitar cotización — elaboraremos la hoja de datos completa, incluyendo el valor U de ventana completa y el FS (Factor Solar) para su sistema de marco.
          </p>

          <RelatedProductsCards slugs={["insulated-glass", "low-e-glass", "laminated-glass"]} />
        </section>
        {/* GROK-INSERT-V1:a28-gas-link */}
        <aside className="my-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-amber-800">Análisis detallado relacionado</div>
          <p className="mt-2 text-sm text-slate-700">
            ¿Debe elegir entre argón y criptón como relleno de su DVH (Vidrio Insulado)? Nuestro análisis completo abarca la conductividad térmica, la física del ancho de cámara, las tasas de fuga según EN 1279-3 y cuándo el sobrecosto del criptón realmente se amortiza.
          </p>
          <a href="/blog/argon-vs-krypton-gas-fill-igu" className="mt-3 inline-block text-sm font-semibold text-amber-900 underline">
            Leer: Relleno de argón vs. criptón para DVH (Vidrio Insulado) →
          </a>
        </aside>

        {/* RECIP-W2-V1:a27-to-2930 */}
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
        <section id="faq">
          <h2>FAQ</h2>
      {/* SG-GSC-OPT-202611-V1:link-to-ufactor-from-art27 */}
      <div className="my-8 rounded-xl border border-amber-500/30 bg-slate-900/5 p-5 dark:bg-slate-800/40">
        <p className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          Interpretando los Objetivos de Valor U, FS y Factor G
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">Antes de decidir si el triple acristalamiento resulta rentable en su región, consulte <a href="/blog/u-factor-and-shgc-explained" className="font-medium text-amber-700 underline underline-offset-2 hover:text-amber-600 dark:text-amber-400">cómo varían los objetivos de factor U y FS según las zonas climáticas</a>.</p>
      </div>

          {/* SG-INTERNAL-LINKS-TRIANGLE-V1:blog-to-tool */}
          <div className="not-prose my-8 rounded-xl border border-[#DAA745]/40 bg-[#1C1F26] p-6 text-[#F2F0ED] shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1.5">Herramienta interactiva de ROI</div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-[#F2F0ED] m-0">Ejecute la calculadora independiente de ROI y período de recuperación del triple acristalamiento</h3>
                <p className="mt-1.5 text-sm text-[#8B95A5] leading-relaxed m-0">Calculadora compartible a nivel de proyecto, con guardado del estado en la URL y precarga instantánea de cotización según las zonas climáticas IECC y las tarifas eléctricas locales.</p>
              </div>
              <Link href="/tools/triple-pane-roi-calculator" className="shrink-0 inline-flex items-center justify-center rounded-lg bg-[#DAA745] px-5 py-2.5 text-sm font-semibold text-[#1C1F26] hover:bg-[#e5b85c] transition-colors no-underline">
                Abrir la calculadora de ROI del triple acristalamiento →
              </Link>
            </div>
          </div>

          {/* SG-ART43-RECIP-V1 */}
          <div className="my-6 rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-4 text-sm text-[#CBD5E1]">
            <strong className="text-[#DAA745]">Guía relacionada sobre recubrimientos de baja emisividad (Low-E): </strong>
            Antes de aumentar el número de cámaras, verifique si los recubrimientos de doble o triple plata en la superficie #2 resuelven su carga solar en nuestro{" "}
            <Link href="/blog/hard-coat-vs-soft-coat-low-e-glass" className="text-[#DAA745] underline hover:text-[#F2F0ED]">
              selector de recubrimiento Low-E de capa dura vs. capa blanda y comparativa climática
            </Link>.
          </div>

        {/* SG-ART48-RECIP */}
        <div className="not-prose my-6 rounded-xl border border-[#DAA745]/40 bg-[#DAA745]/10 p-4 text-sm text-[#C5CCD6]">
          <strong className="text-[#DAA745]">Centro de Recursos sobre Low-E: </strong>
          ¿Necesita elegir entre recubrimientos Low-E en Superficie #2 vs. #3, o dual #2+#5, para acristalamiento comercial de doble o triple hoja? Consulte nuestra 
          <Link href="/blog/low-e-glass-complete-guide" className="text-[#DAA745] underline font-semibold">
            Guía Completa de Vidrio Arquitectónico de Baja Emisividad (Low-E)
          </Link>
          .
        </div>
          <FAQ items={faqItems} />
        </section>
      </BlogArticleLayout>
    </>;
}