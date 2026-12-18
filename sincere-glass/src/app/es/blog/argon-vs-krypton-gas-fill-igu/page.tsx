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
        <TLDRBox takeaways={["El argón es el relleno adecuado para el 95% de los pedidos de DVH (Vidrio Insulado). Especifique un mínimo del 90% con una cámara de 12-16mm de ancho.", "El relleno de criptón solo justifica la prima de 10x cuando la cámara debe mantenerse por debajo de 10mm — como en una rehabilitación Passive House o un muro cortina de perfil delgado.", "El criptón se optimiza a 8-10mm; el argón se optimiza a 14-16mm. A 20mm ambos ofrecen el mismo valor U.", "Todo DVH (Vidrio Insulado) presenta fugas. Un doble sello con sello primario de PIB y sello secundario de silicona logra una pérdida de argón de 0.3-0.7% anual según EN 1279-3.", "El xenón es térmicamente superior y comercialmente irrelevante — su coste se justifica mejor frente a un recubrimiento de baja emisividad (Low-E) mejorado o una hoja adicional."]} />

        <section id="verdict">
          <h2>El veredicto en 30 segundos</h2>
          <p>
            <strong>
              Para el 95% de los pedidos de vidrio insulado, el argón es la respuesta correcta.
            </strong>{" "}
            Especifíquelo con un relleno mínimo del 90%, en una cámara de 12-16mm con un recubrimiento de baja emisividad (Low-E), y obtendrá casi todo el beneficio térmico con un sobrecosto que se pierde en el redondeo. El criptón gana en un solo escenario: cuando el espesor total del DVH (Vidrio Insulado) debe mantenerse por debajo de 24-28mm y aun así se requieren valores U de nivel Passive House. En cualquier otro caso, el sobrecosto del criptón rinde más si se invierte en un mejor recubrimiento Low-E, un perfil separador de borde cálido o, en edificios de clima frío, un{" "}
            <a href="/blog/double-pane-vs-triple-pane-glass">DVH (Vidrio Insulado) de triple acristalamiento</a>.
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
            Una menor conductividad implica menor transferencia de calor a través de la capa de gas y, por tanto, un valor U más bajo para el DVH (Vidrio Insulado). El criptón es aproximadamente la mitad de conductor que el argón, y el argón es aproximadamente dos tercios de conductor que el aire. El xenón es aún mejor, pero su precio lo excluye del acristalamiento arquitectónico comercial.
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
              <strong>Argon</strong> se optimiza en torno a 14-16mm. Por eso las composiciones estándar de DVH (Vidrio Insulado) especifican cámaras de 12mm o 16mm con argón: ambas se acercan lo suficiente al punto óptimo como para ser defendibles.
            </li>
            <li>
              <strong>Krypton</strong> se optimiza en torno a 8-10mm. Más allá, la convección aparece antes porque el criptón es más denso y se asienta más rápido. Esta es la razón física por la que el criptón se especifica para DVH (Vidrio Insulado) delgados, no gruesos.
            </li>
          </ul>
          <p>
            Una cámara de argón de 20mm y una de criptón de 10mm ofrecen prácticamente el mismo valor U. Si el espesor total del DVH (Vidrio Insulado) no está limitado, el argón gana en costo. Si está limitado (marco esbelto, alojamiento de rehabilitación, triple acristalamiento con dos cámaras), el criptón justifica su sobreprecio.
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
            <strong>Pérdida de llenado en condiciones reales.</strong> Un DVH (Vidrio Insulado) de doble sello correctamente sellado pierde argón a razón de 0.3-0.7% por año según los ensayos acelerados de EN 1279-3. A lo largo de 25 años, el nivel de relleno baja del 90% a aproximadamente 75-82%, lo que supone unos 0.1-0.15 W/m2K en el valor U. La mayoría de los ocupantes no lo notará; la mayoría de las auditorías de edificios, sí. Especifique la tasa de fuga de forma explícita en la orden de compra (PO) (véase la sección de ficha técnica más abajo).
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
              <strong>Reformas de Casa Pasiva con profundidad de marco reducida.</strong> Los marcos de ventana existentes no admiten un DVH (Vidrio Insulado) de triple hoja de 44mm con tres cámaras de argón. Un triple acristalamiento con dos cámaras de criptón de 8mm alcanza 28mm en total y cabe en el marco. Es el caso de uso clásico del criptón.
            </li>
            <li>
              <strong>Muros cortina de perfil delgado donde se especifica el valor U del sistema completo.</strong> Cuando el arquitecto ha especificado un DVH (Vidrio Insulado) nominal de 32mm por razones estéticas y el ingeniero necesita un valor U inferior a 1.0 W/m2K, el criptón con doble recubrimiento de baja emisividad (Low-E) permite alcanzar la cifra sin ensanchar el perfil visible.
            </li>
            <li>
              <strong>Nicho de alto valor: residencial en clima frío con presupuesto ajustado en todo excepto en energía.</strong> Si el precio de la energía es de USD 0,25+/kWh y los GDD superan los 5.000, el cálculo de amortización a 25 años puede favorecer el criptón incluso en un diseño de cámara más ancha, ya que la reducción marginal del valor U se acumula anualmente. Verifique con la calculadora anterior.
            </li>
          </ol>
          <p>
            Fuera de esos arquetipos, el criptón es una partida que un especificador poco informado añadió a partir de una ficha de producto de Guardian Glass o Saint-Gobain sin verificar cuál es la anchura de la cámara. Debátalo en la revisión de diseño.
          </p>

          <LeadMagnetCTA variant="inline" articleSlug={SLUG} title="¿Necesita una revisión técnica de la composición de su DVH (Vidrio Insulado)?" description="Envíe el ancho de su cámara, el recubrimiento de vidrio de baja emisividad (Low-E) y el valor U objetivo. Le indicaremos si el argón es suficiente o si el criptón está justificado — especificación de fábrica, sin discurso comercial." />
        </section>

        <section id="xenon">
          <h2>Xenón: el gas exótico que casi nadie utiliza</h2>
          <p>
            El xenón es el campeón térmico entre los gases para DVH (Vidrio Insulado): 21% de la conductividad del aire y 58% de la del criptón. En teoría permitiría que una cámara de 6mm alcanzara valores U de Passivhaus. En la práctica, el xenón cuesta USD 1,500-3,000 por metro cúbico a precio de volumen, aproximadamente 100x el criptón. Un DVH típico de 1m por 1m contiene 6-16 litros de gas de relleno; el xenón añade USD 200-400 por m2 de DVH respecto al argón. En casi todos los proyectos, ese dinero aporta más beneficio invertido en un mejor recubrimiento de baja emisividad (Low-E) o en una hoja adicional.
          </p>
          <p>
            Donde aparece el xenón: prototipos de acristalamiento con aislamiento al vacío (VIG), acristalamiento de cabinas aeroespaciales y un reducido número de proyectos de Casa Pasiva certificados con valor U ultrareducido donde el presupuesto de espesor es inferior a 20mm y el coste no es limitante. Nada de eso es vidrio arquitectónico de uso corriente. Considere el xenón como una especificación que probablemente nunca encontrará y continúe.
          </p>
        </section>

        <section id="leak-rate">
          <h2>El problema de la tasa de fuga (EN 1279-3)</h2>
          <p>
            Todo DVH (Vidrio Insulado) tiene fugas. El sistema de sellado (sello primario de PIB, sello secundario de silicona o polisulfuro) reduce la difusión al mínimo, pero los gases nobles, de tamaño molecular, acabarán migrando a través de cualquier sellador orgánico. La cuestión es a qué velocidad.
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
          <p>Una orden de compra (PO) clara evita el 90% de las disputas sobre el relleno de gas. Para cualquier especificación de DVH (Vidrio Insulado):</p>
          <ol>
            <li>
              <strong>Tipo de gas:</strong> "Relleno de argón" o "relleno de criptón" de forma explícita. No "relleno de gas inerte": esa expresión permite a la fábrica usar aire y alegar cumplimiento.
            </li>
            <li>
              <strong>Tasa de llenado:</strong> "Mínimo 90% en el momento de la producción, verificado por muestreo por lote." Clase 1 de EN 1279-3 o clase CBA de ASTM E2190.
            </li>
            <li>
              <strong>Ancho de cámara:</strong> Nominal en mm. Especifique la composición completa del DVH (Vidrio Insulado): "4mm transparente + 12mm argón + 4mm de baja emisividad (Low-E) (cara 3), e = 0.04."
            </li>
            <li>
              <strong>Sistema de sellado:</strong> "Doble sello: sello primario de PIB, sello secundario de silicona." Rechace las ofertas de sello simple para cualquier DVH (Vidrio Insulado) con relleno de gas destinado a durar más de 10 años.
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
            En nuestra línea automatizada de ensamblaje de DVH (Vidrio Insulado) trabajamos con dos configuraciones de relleno de gas. La configuración estándar es 90% argón con cámara de 12mm o 16mm de ancho (a elección del cliente), doble sello con sello primario de PIB y sello secundario de silicona, y perfil separador de borde cálido o de aluminio. Enviamos aproximadamente el 95% de nuestro volumen de DVH de esta forma; cumple la clase 1 de EN 1279-3 con margen y se mantiene durante toda la especificación de 25 años para proyectos de muro cortina en Europa y Norteamérica.
          </p>
          <p>
            La excepción es el relleno de criptón bajo pedido — representa típicamente entre el 2 % y el 5 % del volumen de proyectos, especificado por clientes en retrofits de Casa Pasiva o muros cortina de perfiles estrechos. Procesamos el criptón en lotes dedicados una vez por semana para minimizar el desperdicio de gas (los costes del criptón hacen que los ciclos de llenado parcial sean muy penalizadores). Pedido mínimo para relleno de criptón: 50 m² por especificación para justificar un lote dedicado. Por debajo de ese volumen, cotizamos, pero recomendamos argón.
          </p>
          <p>
            Para ambos rellenos, el muestreo de control de calidad extrae una unidad por cada 50 m² de producción y mide la tasa de relleno residual mediante cromatografía de gases. Las unidades que no superan el umbral de tasa de relleno se devuelven para retrabajo, no para envío. Los registros viajan junto con el contenedor.{" "}
            <a href="/blog/how-is-insulated-glass-made">
              Recorrido completo por nuestra línea de ensamblaje de DVH (Vidrio Insulado)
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
          {/* SG-INTERNAL-LINKS-TRIANGLE-V1:blog-to-tool */}
          <div className="not-prose my-8 rounded-xl border border-[#DAA745]/40 bg-[#1C1F26] p-6 text-[#F2F0ED] shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1.5">Herramienta interactiva de ROI</div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-[#F2F0ED] m-0">Modele la amortización y el ahorro energético de un DVH (Vidrio Insulado) multicámara</h3>
                <p className="mt-1.5 text-sm text-[#8B95A5] leading-relaxed m-0">Evalúe si pasar de doble hoja con argón a un acristalamiento de triple hoja de alto rendimiento se amortiza con sus costos energéticos locales.</p>
              </div>
              <Link href="/tools/triple-pane-roi-calculator" className="shrink-0 inline-flex items-center justify-center rounded-lg bg-[#DAA745] px-5 py-2.5 text-sm font-semibold text-[#1C1F26] hover:bg-[#e5b85c] transition-colors no-underline">
                Iniciar la calculadora de ROI de DVH (Vidrio Insulado) →
              </Link>
            </div>
          </div>

          <FAQ items={faqItems} />
        </section>
      </BlogArticleLayout>
    </>;
}