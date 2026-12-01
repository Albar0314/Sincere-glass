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
import GasConductivityComparator from "@/_i18n/es/components/blog/article-28/GasConductivityComparator";
import CavityWidthOptimizer from "@/_i18n/es/components/blog/article-28/CavityWidthOptimizer";
import GasCostROICalculator from "@/_i18n/es/components/blog/article-28/GasCostROICalculator";
const SLUG = "argon-vs-krypton-gas-fill-igu";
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
  id: "what-it-does",
  text: "Qué hace realmente el relleno de gas",
  level: 2
}, {
  id: "conductivity",
  text: "Conductividad térmica: cifras brutas",
  level: 2
}, {
  id: "cavity-width",
  text: "Por qué el ancho de la cámara cambia la respuesta",
  level: 2
}, {
  id: "argon",
  text: "Argón: el estándar industrial del 90%",
  level: 2
}, {
  id: "krypton",
  text: "Criptón: cuando la prima se amortiza",
  level: 2
}, {
  id: "xenon",
  text: "Xenón: el gas exótico que casi nadie utiliza",
  level: 2
}, {
  id: "leak-rate",
  text: "El problema de la tasa de fuga (EN 1279-3)",
  level: 2
}, {
  id: "mixed-fills",
  text: "Mezclas Ar/Kr: ¿realidad o marketing?",
  level: 2
}, {
  id: "spec-sheet",
  text: "Redacción de la hoja de especificaciones",
  level: 2
}, {
  id: "factory-pov",
  text: "Qué gas usamos en nuestra línea de Wuhan",
  level: 2
}, {
  id: "faq",
  text: "FAQ",
  level: 2
}];
const faqItems = [{
  q: "Is argon or krypton better for IGU gas fill?",
  a: "Argon is better for almost every project. It delivers 85-90% of krypton thermal benefit at 5-10% of the cost premium. Krypton only wins when overall IGU thickness constraints force the cavity below 10mm - a narrow Passive House retrofit, for example. At 12mm or wider, argon matches or beats krypton on cost per U-value reduction."
}, {
  q: "How much does krypton gas fill cost compared to argon?",
  a: "At the factory gate, krypton fill adds roughly USD 35-60 per m2 of IGU over argon in 2026 pricing. Argon itself adds only USD 2-4 per m2 over air. The absolute krypton gas cost is about 100-150x argon per unit volume."
}, {
  q: "What is the best cavity width for argon fill?",
  a: "14-16mm is the thermal optimum for 90% argon with one Low-E coating. Below 10mm, conduction through the gas dominates and argon loses to krypton. Above 18mm, convection currents inside the cavity start adding heat transfer back, so wider is not better."
}, {
  q: "What is the best cavity width for krypton fill?",
  a: "8-10mm is krypton thermal optimum. Krypton lower conductivity lets a narrow cavity deliver the same U-value an argon 14mm cavity does. This is exactly why krypton exists commercially - to let total IGU thickness stay under 24mm for retrofit frames and Passive House budgets."
}, {
  q: "What is the leak rate limit for argon in an IGU?",
  a: "EN 1279-3 caps argon loss at 1% per year averaged over the testing period, measured on a sealed-edge sample. Dual-seal IGUs with PIB primary and silicone or polysulfide secondary routinely hit 0.3-0.7% per year when assembled correctly. Single-seal units typically fail the 1% ceiling within 5 years."
}, {
  q: "Can I mix argon and krypton in one cavity?",
  a: "Yes, technically. Mixed Ar/Kr fills (typically 50/50 or 70/30) are offered commercially but deliver marginal thermal gains over 90% argon at 2-3x the premium. In production we rarely see them specified; most krypton projects use 90% krypton or stay on argon."
}, {
  q: "What percentage fill rate is standard for argon IGUs?",
  a: "90% is the industry spec and what any reputable factory should deliver. 95% is possible with automated gas-fill machines and vacuum-assisted fill. Our Wuhan line runs 92-95% typical with QC sampling per lot. Fill rates below 85% are a sign of manual fill or a leaking seal."
}, {
  q: "Does argon leak out faster in hot climates?",
  a: "Yes, modestly. Higher ambient temperatures accelerate the diffusion of gas through sealants and edge seal defects. An IGU rated for 1% annual loss at 20 C may drift to 1.5-2% per year averaged over a Phoenix summer. Spec dual-seal with silicone secondary for hot climates; polysulfide secondary degrades faster above 40 C."
}];
export default function Page() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}
      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["El relleno de argón es la opción correcta para el 95% de los pedidos de UVA (Unidad de Vidrio Aislante). Especifique un mínimo del 90% con una anchura de cámara de 12-16mm.", "El relleno de criptón solo justifica la prima de 10x cuando la cámara debe mantenerse por debajo de 10mm — como en una rehabilitación Passive House o un muro cortina de perfil delgado.", "El criptón se optimiza a 8-10mm; el argón se optimiza a 14-16mm. A 20mm ambos ofrecen el mismo valor U.", "Toda UVA (Unidad de Vidrio Aislante) tiene pérdidas. El doble sello con PIB primario y silicona secundaria alcanza una pérdida de argón de 0,3-0,7% anual conforme a EN 1279-3.", "El xenón es térmicamente superior y comercialmente irrelevante — su coste se justifica mejor frente a un recubrimiento de baja emisividad (Low-E) mejorado o una hoja adicional."]} />

        <section id="verdict">
          <h2>El veredicto en 30 segundos</h2>
          <p>
            <strong>
              Para el 95% de los pedidos de vidrio aislante, el argón es la respuesta correcta.
            </strong>{" "}
            Especifíquelo con un relleno mínimo del 90%, en una cámara de 12-16 mm con un recubrimiento de vidrio de baja emisividad (Low-E), y obtendrá casi toda la ventaja térmica con una prima que desaparece en el redondeo. El criptón gana en un único escenario: cuando el espesor total de la UVA (Unidad de Vidrio Aislante) debe mantenerse por debajo de 24-28 mm y aun así se necesitan valores U propios de la certificación Passive House. En cualquier otro caso, la prima del criptón rinde más invertida en un mejor recubrimiento de baja emisividad, un perfil separador de borde cálido, o —en edificios de clima frío— una{" "}
            <a href="/blog/double-pane-vs-triple-pane-glass">UVA (Unidad de Vidrio Aislante) de triple acristalamiento</a>.
          </p>
        </section>

        <section id="what-it-does">
          <h2>Qué hace realmente el relleno de gas</h2>
          <p>
            Una cámara sellada entre dos hojas de vidrio transfiere calor de tres formas: conducción a través del gas, corrientes de convección dentro de la cámara y radiación entre las dos superficies de vidrio. Los recubrimientos de baja emisividad controlan la radiación. El relleno de gas gestiona conjuntamente la conducción y la convección.
          </p>
          <p>
            El aire funciona, pero es un gas relativamente conductor. Sustitúyalo por un gas noble más denso y de movimiento más lento, y tanto la conducción como la convección disminuyen. Ese es el mecanismo en su totalidad. Todo lo demás —qué gas, a qué anchura de cámara, con qué recubrimiento y a qué tasa de relleno— es una decisión de ingeniería en torno a esa idea central.
          </p>
          <p>
            La pregunta «¿argón o criptón?» es en realidad la pregunta «¿cuánto me cuesta cada unidad adicional de rendimiento térmico?». La respuesta depende de la anchura de la cámara, el clima, el precio de la energía y si el proyecto tiene un presupuesto de espesor inamovible.
          </p>
        </section>

        <section id="conductivity">
          <h2>Conductividad térmica: los datos en bruto</h2>
          <p>
            Una menor conductividad implica menos transferencia de calor a través de la capa de gas y, por tanto, un valor U más bajo para la UVA (Unidad de Vidrio Aislante). El criptón tiene una conductividad aproximadamente la mitad que la del argón, y el argón es aproximadamente dos tercios menos conductor que el aire. El xenón ofrece mejores prestaciones todavía, pero su coste lo excluye del acristalamiento arquitectónico comercial.
          </p>

          <GasConductivityComparator />

          <p>
            La diferencia entre el aire y el argón es donde reside la mayor parte del beneficio práctico. La diferencia entre el argón y el criptón es menor en términos absolutos y, crucialmente, solo se materializa cuando la cámara es lo suficientemente estrecha como para que el propio gas sea el factor limitante. La siguiente sección explica el porqué.
          </p>
        </section>

        <section id="cavity-width">
          <h2>Por qué el ancho de la cámara cambia la respuesta</h2>
          <p>
            Cada gas tiene un punto óptimo térmico que depende del ancho de la cámara. Si es demasiado estrecha, la conducción a través del gas predomina: un gas más denso (criptón, xenón) tiene ventaja. Si es demasiado amplia, comienzan a formarse corrientes de convección dentro de la cámara, que transfieren calor desplazando el gas caliente hacia el lado frío; ampliar más la cámara ya no ayuda, y puede ser contraproducente.
          </p>

          <CavityWidthOptimizer />

          <p>Lectura práctica del gráfico:</p>
          <ul>
            <li>
              <strong>Air</strong> es prácticamente plana a partir de los 14mm. Cualquier espesor mayor es espacio desaprovechado.
            </li>
            <li>
              <strong>Argon</strong> se optimiza en torno a los 14-16mm. Por eso las configuraciones estándar de UVA (Unidad de Vidrio Aislante) especifican cámaras de 12mm o 16mm con argón: ambas están suficientemente próximas al punto óptimo como para ser técnicamente justificables.
            </li>
            <li>
              <strong>Krypton</strong> se optimiza en torno a los 8-10mm. Más allá de ese punto, la convección se activa antes porque el criptón es más denso y se deposita con mayor rapidez. Esta es la razón física por la que el criptón se especifica para UVA (Unidad de Vidrio Aislante) delgadas, no para las de mayor espesor.
            </li>
          </ul>
          <p>
            Una cámara de argón de 20mm y una cámara de criptón de 10mm ofrecen prácticamente el mismo valor U. Si el espesor total de la UVA (Unidad de Vidrio Aislante) no está condicionado, el argón resulta más económico. Si está condicionado (marco esbelto, hueco de rehabilitación, triple acristalamiento con dos cámaras), el criptón justifica su sobreprecio.
          </p>
        </section>

        <section id="argon">
          <h2>Argón: el estándar industrial del 90%</h2>
          <p>
            El argón es económico, abundante (constituye el 0,93% de la atmósfera y se obtiene como subproducto de la producción de oxígeno líquido) y bien caracterizado. Todas las normas principales de vidrio arquitectónico —EN 673, EN 1279, ASTM E2190, GB/T 11944— asumen el argón como relleno comercial por defecto.
          </p>
          <p>
            <strong>Qué significa «90% de llenado» en una orden de compra.</strong> La máquina de llenado de gas purga la cámara con argón antes del sellado. Un porcentaje de llenado del 90% significa que el 90% del volumen de la cámara es argón y el 10% es aire residual. Las líneas automatizadas bien ajustadas alcanzan el 92-95%; las manuales o más antiguas pueden caer al 80-85%. Los porcentajes de llenado inferiores al 85% deben rechazarse en el control de calidad: el cálculo del valor U asume el 90%, de modo que un llenado al 80% ofrece un rendimiento térmico measurablemente peor que el que promete la ficha técnica.
          </p>
          <p>
            <strong>Pérdida de llenado en condiciones reales.</strong> Una UVA (Unidad de Vidrio Aislante) de doble sello correctamente sellada pierde argón a un ritmo de 0,3-0,7% anual según los ensayos acelerados de EN 1279-3. A lo largo de 25 años, el porcentaje de llenado desciende del 90% a aproximadamente el 75-82%, lo que supone una penalización de alrededor de 0,1-0,15 W/m²K en el valor U. La mayoría de los ocupantes no lo notará; la mayoría de las auditorías de edificios, sí. Especifique la tasa de fuga explícitamente en la orden de compra (véase la sección de ficha técnica más adelante).
          </p>

          <InlineQuoteCTA variant="default" />
        </section>

        <section id="krypton">
          <h2>Criptón: cuándo el sobreprecio realmente se amortiza</h2>
          <p>
            El criptón está presente en el acristalamiento arquitectónico comercial por una sola razón: permite que una cámara delgada alcance el mismo valor U que una cámara de argón de mayor espesor. Todo lo demás en torno al criptón —coste, disponibilidad, manejo del llenado— es peor que el argón. La pregunta para cada proyecto concreto es si la capacidad de cámara estrecha realmente justifica entre 35 y 60 USD por m².
          </p>

          <GasCostROICalculator />

          <p>Tres arquetipos de proyecto donde el criptón justifica su coste:</p>
          <ol>
            <li>
              <strong>Reformas de Casa Pasiva con profundidad de marco reducida.</strong> Los marcos de ventana existentes no pueden alojar una UVA (Unidad de Vidrio Aislante) de triple hoja de 44mm con tres cámaras de argón. Una triple hoja con dos cámaras de criptón de 8mm alcanza un espesor total de 28mm y encaja en el marco. Este es el caso de uso clásico del criptón.
            </li>
            <li>
              <strong>Muros cortina de perfil delgado donde se especifica el valor U del sistema completo.</strong> Cuando el arquitecto ha especificado una UVA (Unidad de Vidrio Aislante) nominal de 32mm por razones estéticas y el ingeniero necesita un valor U inferior a 1,0 W/m²K, el criptón en doble vidrio de baja emisividad (Low-E) permite alcanzar el objetivo sin ampliar la línea de visión.
            </li>
            <li>
              <strong>Nicho de alto valor: residencial en clima frío con presupuesto ajustado en todo excepto en energía.</strong> Si el precio de la energía es de USD 0,25+/kWh y los GDD superan los 5.000, el cálculo de amortización a 25 años puede favorecer el criptón incluso en un diseño de cámara más ancha, ya que la reducción marginal del valor U se acumula anualmente. Verifique con la calculadora anterior.
            </li>
          </ol>
          <p>
            Fuera de esos arquetipos, el criptón es una partida que un especificador poco informado añadió a partir de una ficha de producto de Guardian Glass o Saint-Gobain sin verificar cuál es la anchura de la cámara. Debátalo en la revisión de diseño.
          </p>

          <LeadMagnetCTA variant="inline" articleSlug={SLUG} title="¿Necesita verificar las especificaciones de su composición de UVA (Unidad de Vidrio Aislante)?" description="Envíe el ancho de su cámara, el recubrimiento de vidrio de baja emisividad (Low-E) y el valor U objetivo. Le indicaremos si el argón es suficiente o si el criptón está justificado — especificación de fábrica, sin discurso comercial." />
        </section>

        <section id="xenon">
          <h2>Xenón: el gas exótico que casi nadie utiliza</h2>
          <p>
            El xenón es el campeón térmico entre los gases para UVA (Unidad de Vidrio Aislante) — el 21% de la conductividad del aire y el 58% de la del criptón. En teoría, permitiría que una cámara de 6mm alcanzara los valores U de Casa Pasiva. En la práctica, el xenón cuesta entre USD 1.500 y 3.000 por metro cúbico a precio mayorista, aproximadamente 100 veces el criptón. Una UVA (Unidad de Vidrio Aislante) típica de 1m × 1m contiene entre 6 y 16 litros de gas de relleno; el xenón añade entre USD 200 y 400 por m² de UVA frente al argón. Para casi cualquier proyecto, ese dinero aporta mayor beneficio invertido en un mejor recubrimiento de vidrio de baja emisividad (Low-E) o una hoja adicional.
          </p>
          <p>
            Donde aparece el xenón: prototipos de acristalamiento con aislamiento al vacío (VIG), acristalamiento de cabinas aeroespaciales y un reducido número de proyectos de Casa Pasiva certificados con valor U ultrareducido donde el presupuesto de espesor es inferior a 20mm y el coste no es limitante. Nada de eso es vidrio arquitectónico de uso corriente. Considere el xenón como una especificación que probablemente nunca encontrará y continúe.
          </p>
        </section>

        <section id="leak-rate">
          <h2>El problema de la tasa de fuga (EN 1279-3)</h2>
          <p>
            Toda UVA (Unidad de Vidrio Aislante) tiene fugas. El sistema de sellado (sello primario de PIB (polivinil butiral), sello secundario de silicona o polisulfuro) ralentiza la difusión al mínimo, pero los gases nobles de tamaño molecular acabarán migrando a través de cualquier sellante orgánico. La cuestión es con qué rapidez.
          </p>
          <table>
            <thead>
              <tr>
                <th>Sistema de sellado</th>
                <th>Pérdida de argón (%/año)</th>
                <th>Pérdida de criptón (%/año)</th>
                <th>Vida útil esperada</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sello simple (solo silicona)</td>
                <td>2.5 - 4.0</td>
                <td>1.8 - 2.8</td>
                <td>5 - 10 años</td>
              </tr>
              <tr>
                <td>Doble sello, PIB + polisulfuro</td>
                <td>0.6 - 1.0</td>
                <td>0.4 - 0.8</td>
                <td>15 - 20 años</td>
              </tr>
              <tr>
                <td>Doble sello, PIB + silicona</td>
                <td>0.3 - 0.7</td>
                <td>0.2 - 0.5</td>
                <td>25 - 30 años</td>
              </tr>
              <tr>
                <td>Doble sello + perfil separador de borde cálido, certificado EN 1279</td>
                <td>0.2 - 0.5</td>
                <td>0.2 - 0.4</td>
                <td>30+ años</td>
              </tr>
            </tbody>
          </table>
          <p className="text-sm italic text-slate-600">
            Fuente de datos: ensayo acelerado EN 1279-3, datos de producción de Sincere Glass Q1 2024 - Q3 2026.
          </p>
          <TechNote type="note" title="Conclusión técnica">
            Para un proyecto con certificación PH o vida útil de 30 años, el doble sello con PIB y silicona como sello secundario es el estándar mínimo. No acepte menos. El relleno de criptón pierde gas ligeramente más despacio que el relleno de argón en términos absolutos, pero en términos relativos respecto a la carga inicial, el porcentaje de pérdida es similar.
          </TechNote>

          <CostDisclaimer variant="default" />
        </section>

        <section id="mixed-fills">
          <h2>Mezclas Ar/Kr: ¿realidad o marketing?</h2>
          <p>
            Algunas fichas técnicas publicitan una "mezcla argón-criptón 50/50" o una "mezcla de gases optimizada" como opción intermedia entre el argón y el criptón. La física es sencilla: una mezcla Ar/Kr 50/50 tiene una conductividad aproximadamente a mitad de camino entre los gases puros, por lo que el valor U resultante también se sitúa en ese punto medio.
          </p>
          <p>
            El argumento comercial es menos convincente. Una mezcla 50/50 cuesta aproximadamente entre el 60 y el 70 % del criptón puro, ya que la fracción de criptón domina el coste. Una mezcla argón-criptón 70/30 cuesta alrededor del 40-50 % del criptón puro. Ambas ofrecen ganancias térmicas menores que el criptón puro sin un ahorro de coste proporcional. En nuestra línea de Wuhan ofrecemos mezclas bajo pedido, pero casi nunca las especificamos a los clientes: o el argón es suficiente, o el proyecto requiere criptón puro. El punto intermedio raramente es la respuesta correcta.
          </p>
        </section>

        <section id="spec-sheet">
          <h2>Redacción de la hoja de especificaciones</h2>
          <p>Una orden de compra clara previene el 90 % de las disputas relacionadas con el relleno de gas. Para cualquier especificación de UVA (Unidad de Vidrio Aislante):</p>
          <ol>
            <li>
              <strong>Tipo de gas:</strong> "Relleno de argón" o "relleno de criptón" de forma explícita. No "relleno de gas inerte": esa expresión permite a la fábrica usar aire y alegar cumplimiento.
            </li>
            <li>
              <strong>Tasa de llenado:</strong> "Mínimo 90% en el momento de la producción, verificado por muestreo por lote." Clase 1 de EN 1279-3 o clase CBA de ASTM E2190.
            </li>
            <li>
              <strong>Ancho de cámara:</strong> Nominal en mm. Especifique la composición completa de la UVA (Unidad de Vidrio Aislante): "4mm transparente + 12mm argón + 4mm vidrio de baja emisividad (Low-E) (superficie 3), e = 0,04."
            </li>
            <li>
              <strong>Sistema de sellado:</strong> "Doble sello: PIB primario, silicona secundaria." Rechace las ofertas de sello único para cualquier UVA (Unidad de Vidrio Aislante) rellena de gas con una vida útil prevista superior a 10 años.
            </li>
            <li>
              <strong>Perfil separador:</strong> Perfil separador de borde cálido (acero inoxidable o termoplástico) para climas fríos y estándar Passive House. Perfil separador de aluminio estándar aceptable en Zonas 4-5 si el coste es el factor limitante.
            </li>
            <li>
              <strong>Tasa de fuga objetivo:</strong> "Clase 1 de EN 1279-3 (pérdida de argón inferior al 1%/año)" para proyectos comerciales. "Inferior al 0,5%/año" para proyectos con certificación PH o especificados a 25 años.
            </li>
            <li>
              <strong>Documentación de control de calidad:</strong> Registros de muestreo de llenado de gas por lote, ensayo de punto de rocío para el desecante e inspección visual de burbujas o vacíos en el sello. Exija los registros como parte de la documentación de envío.
            </li>
            <li>
              <strong>Tubos capilares:</strong> Requerido para transporte aéreo o envíos con diferencias de altitud superiores a 500 m. Los tubos se sellan antes del acristalamiento definitivo a la llegada. Omitir en transporte marítimo dentro de la misma banda altitudinal.
            </li>
          </ol>
        </section>

        <section id="factory-pov">
          <h2>Qué gas usamos en nuestra línea de Wuhan</h2>
          <p>
            En nuestra línea de ensamblaje automatizada de UVA (Unidad de Vidrio Aislante) operamos con dos configuraciones de llenado de gas. La configuración estándar es argón al 90% con ancho de cámara de 12 mm o 16 mm (a elección del cliente), doble sello con PIB primario y silicona secundaria, y perfil separador de borde cálido o de aluminio. Aproximadamente el 95% de nuestro volumen de UVA (Unidad de Vidrio Aislante) se despacha de esta forma; cumple la clase 1 de EN 1279-3 con margen y mantiene su rendimiento durante los 25 años de especificación para proyectos de muro cortina en Europa y América del Norte.
          </p>
          <p>
            La excepción es el relleno de criptón bajo pedido — representa típicamente entre el 2 % y el 5 % del volumen de proyectos, especificado por clientes en retrofits de Casa Pasiva o muros cortina de perfiles estrechos. Procesamos el criptón en lotes dedicados una vez por semana para minimizar el desperdicio de gas (los costes del criptón hacen que los ciclos de llenado parcial sean muy penalizadores). Pedido mínimo para relleno de criptón: 50 m² por especificación para justificar un lote dedicado. Por debajo de ese volumen, cotizamos, pero recomendamos argón.
          </p>
          <p>
            Para ambos rellenos, el muestreo de control de calidad extrae una unidad por cada 50 m² de producción y mide la tasa de relleno residual mediante cromatografía de gases. Las unidades que no superan el umbral de tasa de relleno se devuelven para retrabajo, no para envío. Los registros viajan junto con el contenedor.{" "}
            <a href="/blog/how-is-insulated-glass-made">
              Recorrido completo por nuestra línea de ensamblaje de UVA (Unidad de Vidrio Aislante)
            </a>{" "}
            muestra la estación de relleno de gas en contexto.
          </p>

          <RelatedProductsCards slugs={["insulated-glass", "low-e-glass", "laminated-glass"]} />
        </section>

        {/* RECIP-W2-V1:a28-to-2930 */}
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
          <FAQ items={faqItems} />
        </section>
      </BlogArticleLayout>
    </>;
}