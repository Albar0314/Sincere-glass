import Link from "next/link";
import type { Metadata } from "next";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import FAQ from "@/_i18n/es/components/blog/blocks/FAQ";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import UFactorRValueConverter from "@/_i18n/es/components/blog/UFactorRValueConverter";
import ShgcClimateAdvisor from "@/_i18n/es/components/blog/ShgcClimateAdvisor";
import WindowLabelDecoder from "@/_i18n/es/components/blog/WindowLabelDecoder";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
const SLUG = "u-factor-and-shgc-explained";
const article = blogArticles.find(a => a.slug === SLUG)!;
export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates("/blog/" + SLUG, "es")
};
const toc: TOCItem[] = [{
  id: "verdict",
  text: "El veredicto en 30 segundos",
  level: 2
}, {
  id: "what-is-u-factor",
  text: "Qué mide realmente el factor U",
  level: 2
}, {
  id: "what-is-shgc",
  text: "Qué mide realmente el FS (Factor Solar)",
  level: 2
}, {
  id: "u-factor-vs-shgc",
  text: "Factor U y FS (Factor Solar): los dos números juntos",
  level: 2
}, {
  id: "u-and-r",
  text: "Factor U, valor R y valor U métrico",
  level: 2
}, {
  id: "shgc-by-climate",
  text: "Selección del FS (Factor Solar) según la zona climática",
  level: 2
}, {
  id: "window-label",
  text: "Lectura completa de la etiqueta de la ventana",
  level: 2
}, {
  id: "cog-vs-window",
  text: "Valores en el centro del vidrio frente a valores del conjunto de la ventana",
  level: 2
}, {
  id: "what-it-costs",
  text: "El coste de mejores prestaciones",
  level: 2
}, {
  id: "mistakes",
  text: "Cinco errores que cometen los compradores",
  level: 2
}, {
  id: "how-we-spec",
  text: "Cómo especificamos el vidrio en fábrica",
  level: 2
}, {
  id: "faq",
  text: "FAQ",
  level: 2
}];
const faqItems: Array<{
  q: string;
  a: string;
}> = [{
  q: "Is a lower U-factor always better?",
  a: "For heat loss, yes: lower U-factor means less heat escapes. But past a point the cost of a third pane outweighs the saving in mild climates, so match the number to the zone."
}, {
  q: "What is a good U-factor for windows?",
  a: "A double pane Low-E argon IGU reaches about 0.28 to 0.30 (US units), which satisfies most cold US zones. Passive House targets 0.14 or below with triple glazing."
}, {
  q: "What is a good SHGC?",
  a: "Hot, cooling-dominated climates want 0.25 or less. Cold climates can use 0.40 or more on south-facing glass to capture passive solar heat."
}, {
  q: "What is the difference between U-factor and SHGC?",
  a: "U-factor rates heat loss by conduction; SHGC rates how much solar heat passes through. One controls winter bills, the other controls summer overheating."
}, {
  q: "How do I convert U-factor to R-value?",
  a: "R-value is 1 divided by U-factor in the same unit system. A U-factor of 0.30 (US) equals an R-value of about 3.3."
}, {
  q: "Why is my metric U-value a different number?",
  a: "Metric U-value (W/m2.K) is the US U-factor multiplied by 5.678. A US 0.30 is a metric 1.7, so always confirm which unit a spec sheet uses."
}, {
  q: "Does a high SHGC reduce daylight?",
  a: "No. Daylight is measured by VT, not SHGC. A good Low-E coating can keep VT high while pushing SHGC down, so a room stays bright without overheating."
}, {
  q: "Can Sincere Glass hit a target U-factor and SHGC?",
  a: "Yes. We build the IGU to a stated center-of-glass U-factor and SHGC by choosing the Low-E coating, cavity width, and gas fill, with test data on request."
},
// SG-GSC-OPT-202611-V1:faq-shgc-gvalue-gsc
{
  q: "What is the difference between SHGC and European g-value?",
  a: "SHGC (Solar Heat Gain Coefficient, NFRC 200) and European g-value (EN 410) measure the same property: the fraction of incident solar radiation admitted through glazing, expressed from 0 to 1. Because NFRC 200 and EN 410 use slightly different standard boundary temperatures and solar spectra, a unit's SHGC and g-value typically differ by 0.01 to 0.03."
}];
export default function Page() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}
      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["El factor U mide la pérdida de calor (cuanto menor, mejor); el FS (Factor Solar) mide la ganancia de calor solar (un valor bajo mantiene el ambiente fresco; un valor alto, cálido).", "El factor U controla su factura de calefacción en invierno; el FS (Factor Solar) controla el sobrecalentamiento en verano. El recubrimiento de vidrio de baja emisividad (Low-E) los determina de forma independiente.", "El valor R es simplemente 1 dividido por el factor U. El factor U estadounidense × 5,678 = valor U métrico, por lo que siempre verifique las unidades.", "Ajuste el FS (Factor Solar) según el clima: 0,25 o menos para zonas cálidas, 0,40 o más en acristalamiento orientado al sur para zonas frías.", "Especifique el valor de centro de hoja con su proveedor de vidrio; el valor de ventana completa también depende del marco."]} />

        <section id="verdict">
          <h2>El veredicto en 30 segundos</h2>
          <p>
            <strong>
              Si solo lee dos números en una ventana, lea el factor U y el FS (Factor Solar): el factor U es el calor que se pierde a través del vidrio (cuanto más bajo, mejor en cualquier clima) y el FS (Factor Solar) es el calor solar que entra (bajo para climas cálidos, más alto para climas fríos).
            </strong>{" "}
            El factor U determina el importe de su factura de calefacción en invierno. El FS (Factor Solar) determina si una habitación orientada al sur se recalienta en verano o se mantiene confortable. Ambos parámetros se controlan de forma independiente mediante el recubrimiento de vidrio de baja emisividad (Low-E), de modo que una buena{" "}
            <a href="/blog/insulated-glass-complete-guide">unidad de vidrio insulado (DVH)</a> puede ofrecerle un factor U bajo y el FS (Factor Solar) que su clima requiera al mismo tiempo.
          </p>
        </section>

        <section id="what-is-u-factor">
          <h2>Qué mide realmente el factor U</h2>
          <p>
            El factor U mide la velocidad a la que el calor escapa a través de la ventana por conducción. Es la tasa de flujo de calor por unidad de área y por grado de diferencia de temperatura, por lo que un factor U más bajo indica un mejor aislante. En unidades del sistema anglosajón se expresa en Btu/(h·ft²·°F) y habitualmente oscila entre aproximadamente 0,10 para el mejor triple acristalamiento y 1,04 para una hoja simple.
          </p>
          <p>
            El número que aparece en la etiqueta corresponde a la unidad ensamblada, no al vidrio en bruto. Tres factores lo determinan: el número de hojas, el recubrimiento de vidrio de baja emisividad (Low-E) y el gas en la cámara. Un doble acristalamiento estándar se sitúa cerca de 0,48; añada un recubrimiento Low-E y relleno de argón, y la misma unidad baja a aproximadamente 0,28, porque el recubrimiento refleja el calor radiante de vuelta al interior. El gas también importa — vea cómo{" "}
            <a href="/blog/argon-vs-krypton-gas-fill-igu">se comparan los rellenos de argón y criptón</a>.
          </p>
        </section>

        <section id="what-is-shgc">
          <h2>Qué mide realmente el FS (Factor Solar)</h2>
          <p>
            El FS (Factor Solar), o Coeficiente de Ganancia de Calor Solar, mide la fracción del calor solar que atraviesa la ventana. Va de 0 a 1: un FS de 0,25 significa que una cuarta parte de la energía solar incidente entra al interior en forma de calor. A diferencia del factor U, no existe una dirección universalmente mejor — el FS adecuado depende enteramente del clima.
          </p>
          <p>
            En un clima cálido, un FS bajo reduce la factura de refrigeración. En un clima frío, un FS más alto en la fachada sur aprovecha el calor solar gratuito en invierno. El recubrimiento de vidrio de baja emisividad (Low-E) es de nuevo la palanca: un recubrimiento de control solar puede reducir el FS a 0,25 sin afectar apenas la cantidad de luz natural que penetra.
          </p>
        </section>

        <section id="u-factor-vs-shgc">
          <h2>Factor U y FS (Factor Solar): los dos números juntos</h2>
          <p>
            El factor U y el FS responden a dos preguntas distintas, y leer uno sin el otro es el error de especificación más habitual. Piense en el factor U como el índice de aislamiento y en el FS como el índice de protección solar. La tabla siguiente muestra cómo cuatro composiciones típicas separan ambos valores.
          </p>
          <table>
            <thead>
              <tr>
                <th>Composición del vidrio</th>
                <th>Factor U (EE. UU.)</th>
                <th>SHGC</th>
                <th>Idóneo para</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Doble acristalamiento, transparente</td>
                <td>0.48</td>
                <td>0.70</td>
                <td>Zonas templadas, poca incidencia solar</td>
              </tr>
              <tr>
                <td>Doble acristalamiento, Low-E de control solar + argón</td>
                <td>0.28</td>
                <td>0.25</td>
                <td>Zonas cálidas, con predominio de refrigeración</td>
              </tr>
              <tr>
                <td>Doble acristalamiento, Low-E de alta ganancia + argón</td>
                <td>0.28</td>
                <td>0.45</td>
                <td>Zonas frías, vidrio orientado al sur</td>
              </tr>
              <tr>
                <td>Triple acristalamiento, 2× Low-E + argón</td>
                <td>0.15</td>
                <td>0.25</td>
                <td>Casa Pasiva, frío extremo</td>
              </tr>
            </tbody>
          </table>
          <p>
            Nótese que las filas dos y tres comparten el mismo factor U pero difieren en el FS: igual aislamiento, estrategia solar opuesta, determinada únicamente por el recubrimiento de vidrio de baja emisividad (Low-E) que se lamina en cada caso. Una tercera hoja supone un salto mayor del que la mayoría de los proyectos necesitan; explicamos cuándo resulta rentable en{" "}
            <a href="/blog/double-pane-vs-triple-pane-glass">hoja doble vs hoja triple</a>.
          </p>
        </section>

        <section id="u-and-r">
          <h2>Factor U, valor R y valor U métrico</h2>
          <p>
            El valor R y el factor U son la misma información invertida: el valor R es 1 dividido por el factor U, por lo que un factor U de 0,30 equivale a un valor R de aproximadamente 3,3. Los constructores hablan en valor R para paredes y en factor U para ventanas, lo que suele generar confusión. El conversor a continuación permite pasar de uno a otro y entre unidades del sistema estadounidense y métrico en un solo lugar.
          </p>
          <UFactorRValueConverter />
          <p>
            La trampa de las unidades es real: un factor U de 0,30 en el sistema estadounidense equivale a un valor U métrico de 1,7 W/m²·K (multiplicar por 5,678). Una ficha técnica europea que indica "Ug 1,1" es mucho mejor que una ficha estadounidense que indica "0,30", no peor, una vez que se realiza la conversión.
          </p>
        </section>

        <section id="shgc-by-climate">
          <h2>Selección del FS (Factor Solar) según la zona climática</h2>
          <p>
            El FS (Factor Solar) debe seleccionarse según la zona climática y la orientación de la fachada, no copiarse de un catálogo. Las zonas con predominio de refrigeración requieren un FS bajo en todas las orientaciones; las zonas con predominio de calefacción requieren un FS más alto en la fachada sur y bajo en el resto. Configure su zona y orientación a continuación para obtener un rango de referencia.
          </p>
          <ShgcClimateAdvisor />
          <LeadMagnetCTA variant="inline" articleSlug={SLUG} title="Ficha Técnica de Prestaciones del Vidrio" description="Descargue nuestra tabla de referencia de factor U y FS (Factor Solar) para cada recubrimiento y configuración que fabricamos, con unidades métricas y estadounidenses en columnas paralelas." />
        </section>

        <section id="window-label">
          <h2>Lectura completa de la etiqueta de la ventana</h2>
          <p>
            La etiqueta de una ventana incluye hasta cinco valores, y los dos que todo código energético verifica en primer lugar son el factor U y el FS (Factor Solar). El resto —VLT (Transmitancia de Luz Visible), infiltración de aire y resistencia a la condensación— completan el panorama. Haga clic en cualquier valor para ver qué significa y cuál es un resultado aceptable.
          </p>
          <WindowLabelDecoder />
        </section>

        <section id="cog-vs-window">
          <h2>Valores en el centro del vidrio frente a valores del conjunto de la ventana</h2>
          <p>
            Un proveedor de vidrio cotiza el valor del centro del vidrio; la etiqueta de una ventana indica el
            valor de la ventana completa, y no son lo mismo. El factor U del centro del vidrio describe
            la propia unidad de vidrio insulado (DVH). El factor U de la ventana completa incorpora el marco y el
            borde del vidrio, que normalmente rinden peor, por lo que la cifra de la ventana completa es algo más alta
            (menos favorable).
          </p>
          <p>
            Esto importa al comparar cotizaciones. Si su fabricante cotiza un factor U del centro del vidrio de 0,24 y la ventana terminada tiene una calificación de 0,30, nadie está mintiendo: el marco modificó el valor. Cuando nos compra vidrio, está adquiriendo según la especificación del centro del vidrio; el resultado de la ventana completa depende de quién fabrique el marco.
          </p>
        </section>

        <section id="what-it-costs">
          <h2>El coste de mejores prestaciones</h2>
          <p>
            Un mejor factor U y FS (Factor Solar) provienen del recubrimiento, el relleno de gas y el número de hojas, y cada paso implica un incremento de costo aproximado respecto al doble acristalamiento transparente sin tratamiento. La tabla es una referencia de planificación, no una cotización.
          </p>
          <table>
            <thead>
              <tr>
                <th>Upgrade</th>
                <th>Factor U típico (EE. UU.)</th>
                <th>Incremento sobre doble transparente</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Doble hoja transparente, aire</td>
                <td>0.48</td>
                <td>Baseline</td>
              </tr>
              <tr>
                <td>Añadir recubrimiento de baja emisividad (Low-E)</td>
                <td>0.33</td>
                <td>+10 a 20 por ciento</td>
              </tr>
              <tr>
                <td>Vidrio de baja emisividad (Low-E) + relleno de argón</td>
                <td>0.28</td>
                <td>+15 a 25 por ciento</td>
              </tr>
              <tr>
                <td>Triple acristalamiento, 2× Low-E + argón</td>
                <td>0.15</td>
                <td>+60 a 90 por ciento</td>
              </tr>
            </tbody>
          </table>
          <CostDisclaimer variant="compact" />
        </section>

        <section id="mistakes">
          <h2>Cinco errores que cometen los compradores</h2>
          <p>Estos son los errores que corregimos con mayor frecuencia en las especificaciones que recibimos.</p>
          <ol>
            <li>
              Especificar un FS bajo en toda la fachada en climas fríos, desperdiciando la ganancia solar gratuita de invierno en la orientación sur.
            </li>
            <li>
              Comparar un factor U estadounidense con un valor U métrico sin convertir, y seleccionar el vidrio incorrecto por un factor de cinco.
            </li>
            <li>
              Buscar un valor U más bajo añadiendo una tercera hoja en un clima templado, donde el período de amortización supera los 20 años.
            </li>
            <li>
              Comparar el valor de centro de vidrio de un proveedor con el valor de ventana completa de otro.
            </li>
            <li>Asumir que un FS bajo implica una habitación oscura; es la VLT (Transmitancia de Luz Visible), no el FS, lo que controla la luz natural.</li>
          </ol>
        </section>

        <section id="how-we-spec">
          <h2>Cómo especificamos el vidrio en fábrica</h2>
          <p>
            En nuestra línea de Wuhan fabricamos el DVH (Vidrio Insulado) conforme a un factor U del centro del vidrio y un FS (Factor Solar) determinados, y
            lo respaldamos con datos de ensayo. Seleccionamos el recubrimiento de vidrio de baja emisividad (Low-E) según el FS que requiera el clima, definimos el
            ancho de la cámara y el relleno de gas para el factor U, y verificamos ambos conforme a EN 673 (valor U) y
            EN 410 (radiación solar y luminosa). Si nos envía los valores objetivo y la zona climática, le devolvemos
            la composición que los cumple.
          </p>
          <InlineQuoteCTA variant="default" />
        </section>

        {/* RECIP-W2-V1:a29-to-30 */}
        <aside className="my-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-amber-800">Análisis detallado relacionado</div>
          <p className="mt-2 text-sm text-slate-700">
            El perfil separador en el canto del vidrio es donde se gana o se pierde gran parte del valor U.
          </p>
          <a href="/blog/insulated-glass-spacer-warm-edge-vs-aluminum" className="mt-3 inline-block text-sm font-semibold text-amber-900 underline">
            Leer: Perfil Separador de Borde Cálido vs. Separadores de Aluminio →
          </a>
        </aside>
        <section id="faq">
          <h2>FAQ</h2>
          {/* SG-INTERNAL-LINKS-TRIANGLE-V1:blog-to-tool */}
          <div className="not-prose my-8 rounded-xl border border-[#DAA745]/40 bg-[#1C1F26] p-6 text-[#F2F0ED] shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1.5">Herramienta interactiva de ROI</div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-[#F2F0ED] m-0">Convierta las mejoras del factor U en retorno energético real</h3>
                <p className="mt-1.5 text-sm text-[#8B95A5] leading-relaxed m-0">Convierta los conjuntos de acristalamiento con menor factor U en ahorro en dólares por metro cuadrado y períodos de retorno simples para su zona climática.</p>
              </div>
              <Link href="/tools/triple-pane-roi-calculator" className="shrink-0 inline-flex items-center justify-center rounded-lg bg-[#DAA745] px-5 py-2.5 text-sm font-semibold text-[#1C1F26] hover:bg-[#e5b85c] transition-colors no-underline">
                Abrir calculadora de ROI térmico →
              </Link>
            </div>
          </div>

          {/* SG-ART43-RECIP-V1 */}
          <div className="my-6 rounded-xl border border-[#3A4250]/50 bg-[#1C1F26] p-4 text-sm text-[#CBD5E1]">
            <strong className="text-[#DAA745]">Guía relacionada sobre recubrimientos de baja emisividad (Low-E): </strong>
            ¿Duda entre recubrimientos pirolíticos de óxido de estaño y de plata por pulverización catódica para alcanzar su FS (Factor Solar) y valor U objetivo? Consulte nuestra{" "}
            <Link href="/blog/hard-coat-vs-soft-coat-low-e-glass" className="text-[#DAA745] underline hover:text-[#F2F0ED]">
              comparativa de vidrio de baja emisividad (Low-E) de capa dura vs. capa blanda (control solar, eliminación de borde y precios FOB)
            </Link>.
          </div>

        <div className="my-6 rounded-xl border border-[#3A4250]/40 bg-[#1B212C]/70 p-4 text-sm text-[#CBD5E1]">
          ¿Combina recubrimientos Low-E de control solar con acristalamiento de seguridad? Consulte nuestra guía de procesamiento sobre <Link href="/blog/tempered-low-e-glass" className="text-[#DAA745] underline">vidrio templado de baja emisividad (Low-E), eliminación de recubrimiento en bordes y tolerancias de hornos de convección forzada</Link>.
        </div>
        {/* SG-ART48-RECIP */}
        <div className="not-prose my-6 rounded-xl border border-[#DAA745]/40 bg-[#DAA745]/10 p-4 text-sm text-[#C5CCD6]">
          <strong className="text-[#DAA745]">Centro de Recursos sobre Low-E: </strong>
          ¿Listo para traducir las cifras objetivo de valor U y FS (Factor Solar) en especificaciones de recubrimiento de plata simple, doble o triple? Explore nuestra 
          <Link href="/blog/low-e-glass-complete-guide" className="text-[#DAA745] underline font-semibold">
            Guía completa de vidrio arquitectónico de baja emisividad (Low-E) (2026)
          </Link>
          .
        </div>
          <FAQ items={faqItems} />
        </section>

        <RelatedProductsCards slugs={["insulated-glass", "low-e-glass", "laminated-glass"]} />
      </BlogArticleLayout>
    </>;
}