import type { Metadata } from "next";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import FAQ from "@/_i18n/es/components/blog/blocks/FAQ";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import ShowerGlassWorthItAdvisor from "@/_i18n/es/components/blog/article-32/ShowerGlassWorthItAdvisor";
import ShowerTintEdgeViewer from "@/_i18n/es/components/blog/article-32/ShowerTintEdgeViewer";
import ShowerGlassCostCalculator from "@/_i18n/es/components/blog/article-32/ShowerGlassCostCalculator";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
const SLUG = "low-iron-glass-shower-door";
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
  id: "what-it-is",
  text: "Qué es realmente el vidrio extraclaro para mamparas de ducha",
  level: 2
}, {
  id: "framed-frameless",
  text: "Con marco vs sin marco: dónde importa la diferencia",
  level: 2
}, {
  id: "how-green",
  text: "Qué tan neutro es el vidrio estándar para ducha",
  level: 2
}, {
  id: "thickness",
  text: "Qué espesor elegir para una ducha",
  level: 2
}, {
  id: "cost",
  text: "Qué aporta al proyecto",
  level: 2
}, {
  id: "cleaning",
  text: "Limpieza, recubrimientos y vapor",
  level: 2
}, {
  id: "alternatives",
  text: "Vidrio extraclaro frente a las alternativas para ducha",
  level: 2
}, {
  id: "specify",
  text: "Cómo pedirlo",
  level: 2
}, {
  id: "faq",
  text: "FAQ",
  level: 2
}];
const faqItems = [{
  q: "Is low iron glass worth it for a shower door?",
  a: "On a frameless 8-12 mm enclosure, yes: the exposed edge of standard glass reads clearly green. On a thin framed screen the tint is hidden, so it is optional."
}, {
  q: "Is low iron glass the same strength as a normal shower panel?",
  a: "Yes. Both are tempered to the same safety standard. Low iron only changes clarity and color; toughening and resulting strength are identical."
}, {
  q: "What thickness should a low iron shower door be?",
  a: "Framed screens use 6 mm, semi-frameless 8 mm, and frameless 10-12 mm. Low iron is available across all of them with no change to tempering."
}, {
  q: "Does a frameless low iron shower need heat soaking?",
  a: "Heat soak is advised for frameless shower panels because a spontaneous break is a safety and cost problem. It is driven by the application, not by choosing low iron."
}, {
  q: "How much more does a low iron shower cost?",
  a: "Budget about 20-25% over standard clear on the glass line. Because hardware and install are fixed, it is a smaller share of the finished enclosure."
}, {
  q: "Will low iron glass stop water spots and limescale?",
  a: "No glass type prevents hard-water spotting. Ask for an easy-clean hydrophobic coating; it works on both clear and low iron and is the real anti-spotting step."
}, {
  q: "Is Starphire the same as low iron shower glass?",
  a: "Starphire is one brand of low iron float. Optiwhite, Diamant and UltraClear are equivalents. Specify the grade and thickness rather than the brand."
}, {
  q: "Can low iron shower glass be both tempered and coated?",
  a: "Yes. The easy-clean coating is applied after tempering. Confirm the coating is rated for the toughened, humid shower environment before ordering."
}];
export default function Page() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}
      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["El vidrio extraclaro para mamparas de ducha es la versión de máxima transparencia del panel de vidrio templado estándar para ducha: igual resistencia, sin tinte verdoso.", "Vale la pena la prima en mamparas sin marco de 8-12 mm, donde el borde completamente expuesto muestra el tono verde del vidrio estándar. En mamparas delgadas con marco, es opcional.", "El tono verde del vidrio estándar se acentúa con el espesor; por lo tanto, cuanto más grueso y expuesto sea el panel, más justificado queda el uso de vidrio extraclaro.", "El ensayo HST (ensayo Heat Soak) se recomienda para paneles sin marco y es una decisión de aplicación, no vinculada al uso de vidrio extraclaro.", "Presupueste aproximadamente entre un 20% y un 25% más que el vidrio transparente estándar para el vidrio en sí; la diferencia es menor una vez que se incluyen la herrería y la instalación."]} />

        <h2 id="verdict">El veredicto en 30 segundos</h2>
        <p>
          <strong>
            Elija vidrio extraclaro para una ducha cuando la mampara sea sin marco y de 8 mm o más; en una pantalla delgada con marco completo, la diferencia de precio es opcional.
          </strong>{" "}
          Una puerta de ducha es vidrio templado de seguridad en cualquier caso: el vidrio extraclaro simplemente elimina el tono verde que se aprecia en el canto y a través de paneles gruesos. La decisión nunca tiene que ver con la resistencia y casi siempre con cuánto canto de vidrio queda a la vista. Para el material base de todo esto, consulte nuestra{" "}
          <a href="/blog/low-iron-glass-complete-guide">guía completa del vidrio extraclaro</a>.
        </p>

        <h2 id="what-it-is">Qué es realmente el vidrio extraclaro para mamparas de ducha</h2>
        <p>
          El vidrio extraclaro para mamparas de ducha es vidrio estándar fabricado a partir de una fusión de bajo contenido en hierro. El vidrio flotado ordinario contiene óxido de hierro que le confiere un tinte verdoso; el vidrio flotado extraclaro utiliza mucho menos hierro (típicamente por debajo del 0,01 % de Fe2O3), lo que elimina ese verde y mejora la claridad. A continuación se templa según el mismo estándar de seguridad que cualquier panel de ducha: se calienta y se somete a enfriamiento rápido para que sea de cuatro a cinco veces más resistente que el vidrio recocido y se rompa en pequeños fragmentos romos. Si puede ser templado en su espesor concreto se explica en nuestra{" "}
          <a href="/blog/low-iron-tempered-glass">guía de especificaciones para vidrio extraclaro templado</a>;
          la respuesta corta para mamparas de ducha es sí, en espesores de 6 a 12 mm.
        </p>

        <h2 id="framed-frameless">Con marco vs sin marco: dónde importa la diferencia</h2>
        <p>
          El tipo de mampara determina en gran medida la respuesta. Un marco cubre el canto,
          que es precisamente donde el tono verde del vidrio estándar es más intenso, por lo que
          una mampara totalmente enmarcada oculta el único punto donde el vidrio extraclaro
          aporta mayor beneficio. Una mampara sin marco expone un canto grueso, pulido y
          completamente visible a la altura de los ojos, donde el color es inconfundible.
          Seleccione el tipo de mampara y el espesor a continuación para una recomendación directa.
        </p>
        <ShowerGlassWorthItAdvisor />

        <InlineQuoteCTA variant="default" />

        <h2 id="how-green">Qué tan neutro es el vidrio estándar para ducha</h2>
        <p>
          El verde es leve a 6 mm y evidente a partir de 12 mm, porque la absorción del hierro
          se acumula con el espesor de vidrio que atraviesa la luz. En una hoja sin marco
          también se ve directamente el canto pulido, lo que concentra el color. Recorra
          los distintos espesores para ver la diferencia en el canto.
        </p>
        <ShowerTintEdgeViewer />

        <h2 id="thickness">Qué espesor elegir para una ducha</h2>
        <p>
          El vidrio para mamparas de ducha se especifica según el tipo de mampara: 6 mm para mamparas
          enmarcadas, 8 mm para semi-sin marco, y 10 a 12 mm para paneles sin marco que soportan
          su propio peso con herrajes mínimos. El vidrio extraclaro está disponible en toda la
          gama sin ningún cambio en el proceso de templado, por lo que la elección del espesor
          la determinan el tipo de mampara y las cargas de las bisagras, no la composición
          química del vidrio. A mayor espesor, mayor rentabilidad visual de la mejora a vidrio extraclaro.
        </p>

        <h2 id="cost">Qué aporta al proyecto</h2>
        <p>
          Espere una prima del 20 al 25 por ciento sobre el vidrio transparente estándar en la
          propia línea de vidrio. Dado que los herrajes, el trabajo de cantos y la instalación
          son costes fijos compartidos por ambas opciones, la prima representa una fracción
          menor del coste total de la mampara de lo que sugiere la cifra por metro cuadrado.
          Genere un presupuesto para su mampara a continuación.
        </p>
        <ShowerGlassCostCalculator />
        <CostDisclaimer variant="compact" />

        <h2 id="cleaning">Limpieza, recubrimientos y vapor</h2>
        <p>
          El vidrio extraclaro no resiste las manchas de agua ni la cal mejor que el vidrio
          transparente estándar: la claridad y las manchas son problemas distintos. La solución
          real contra las manchas es un recubrimiento hidrófubo de fácil limpieza, aplicado
          tras el templado, que funciona igual sobre vidrio transparente y extraclaro. En una
          ducha de vapor o un recinto totalmente cerrado, especifique el recubrimiento con
          certificación para alta humedad y confirme que es compatible con la superficie
          templada. Si los fragmentos deben permanecer cohesionados en caso de rotura en un
          panel superior o de banco, el vidrio extraclaro también puede laminarse.
        </p>

        <h2 id="alternatives">Vidrio extraclaro frente a las alternativas para ducha</h2>
        <p>
          Para una mampara de ducha, la elección real es entre vidrio extraclaro templado y vidrio
          transparente estándar templado; las opciones laminadas y con recubrimiento responden
          a necesidades distintas. La tabla muestra dónde se posiciona cada una.
        </p>
        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>Claridad en el canto</th>
              <th>Uso óptimo en ducha</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vidrio extraclaro templado</td>
              <td>Incoloro, sin tono verde</td>
              <td>Mamparas sin marco, de gran espesor y alta visibilidad</td>
            </tr>
            <tr>
              <td>Vidrio transparente estándar templado</td>
              <td>Canto con tono verde visible</td>
              <td>Mamparas enmarcadas, delgadas y de bajo coste</td>
            </tr>
            <tr>
              <td>Vidrio extraclaro + recubrimiento fácil de limpiar</td>
              <td>Incoloro, resistente a manchas</td>
              <td>Zonas sin marco premium y con agua dura</td>
            </tr>
            <tr>
              <td>Vidrio laminado extraclaro</td>
              <td>Incoloro, retiene fragmentos en caso de rotura</td>
              <td>Paneles en altura, encimeras y techos de baños de vapor</td>
            </tr>
          </tbody>
        </table>

        <LeadMagnetCTA variant="inline" articleSlug={SLUG} title="¿Cotizando una mampara de ducha de vidrio extraclaro?" description="Envíenos las medidas del panel, el tipo de mampara y el espesor, y confirmaremos la templabilidad, el HST (ensayo Heat Soak) y un precio firme." />

        <h2 id="specify">Cómo pedirlo</h2>
        <p>
          Un pedido claro de mampara de ducha especifica seis elementos para agilizar la cotización: el vidrio como vidrio flotado extraclaro (y el grado óptico si se indica una marca), el espesor según el tipo de mampara, el templado conforme a EN 12150 o ASTM C1048, si se requiere ensayo Heat Soak según EN 14179, el trabajo de cantos y los cortes para bisagras y manillas, y cualquier recubrimiento fácil de limpiar o configuración laminada. Con esos seis datos confirmamos la templabilidad y el tamaño del panel y devolvemos una cotización firme.
        </p>

        <h2 id="faq">FAQ</h2>
        {/* SG-LOW-IRON-PROD-LINK-V1 */}
        <div className="my-8 rounded-xl border border-[#DAA745]/35 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">
          <strong>¿Pidiendo mamparas de ducha de vidrio extraclaro de 10 mm o 12 mm en volumen?</strong> Explore nuestra <a href="/products/low-iron-glass" className="text-[#DAA745] underline">especificaciones de fábrica de vidrio extraclaro y opciones de fabricación personalizada</a> que incluye cortes CNC, bordes pulidos y embalaje de exportación desde Wuhan.
        </div>

        {/* SG-ART36-RECIP-V1 */}
        <div className="my-8 rounded-xl border border-[#DAA745]/30 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">
          <strong>¿Evaluando 8 mm frente a 10 mm frente a 12 mm para zonas húmedas sin marco o mamparas?</strong> Consulte el peso por bisagra por metro cuadrado y los límites normativos en nuestro <a href="/blog/low-iron-glass-thickness" className="text-[#DAA745] underline">tabla completa de espesores de vidrio extraclaro (4 mm a 19 mm)</a>.
        </div>

        <FAQ items={faqItems} />

        <RelatedProductsCards slugs={["low-iron-glass", "tempered-glass", "laminated-glass"]} />
      </BlogArticleLayout>
    </>;
}