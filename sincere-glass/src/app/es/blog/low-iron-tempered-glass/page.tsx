import type { Metadata } from "next";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import FAQ from "@/_i18n/es/components/blog/blocks/FAQ";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import TemperThicknessSelector from "@/_i18n/es/components/blog/article-31/TemperThicknessSelector";
import LowIronTemperedClarityView from "@/_i18n/es/components/blog/article-31/LowIronTemperedClarityView";
import LowIronTemperedPriceStack from "@/_i18n/es/components/blog/article-31/LowIronTemperedPriceStack";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
const SLUG = "low-iron-tempered-glass";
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
  text: "Qué es el vidrio extraclaro templado",
  level: 2
}, {
  id: "how-much-clearer",
  text: "Qué tan más transparente es",
  level: 2
}, {
  id: "thickness",
  text: "¿Se puede templar cualquier espesor?",
  level: 2
}, {
  id: "when-needed",
  text: "Cuándo realmente se necesita",
  level: 2
}, {
  id: "heat-soak",
  text: "Ensayo de choque térmico y seguridad",
  level: 2
}, {
  id: "cost",
  text: "Cuánto cuesta",
  level: 2
}, {
  id: "alternatives",
  text: "Vidrio extraclaro templado frente a las alternativas",
  level: 2
}, {
  id: "specify",
  text: "Cómo especificarlo",
  level: 2
}, {
  id: "faq",
  text: "FAQ",
  level: 2
}];
const faqItems = [{
  q: "Is low iron glass stronger than regular glass after tempering?",
  a: "No. Low iron and standard clear temper to the same strength. Low iron only changes clarity and color; the toughening process and the resulting strength are identical."
}, {
  q: "Can low iron glass be tempered at any thickness?",
  a: "Yes, across the usual 4 to 19 mm range. The iron content does not affect temperability; we toughen low iron on the same line as clear glass."
}, {
  q: "Does low iron tempered glass still have a green tint?",
  a: "No. Removing the iron is what removes the green cast. Low iron keeps a near-colorless edge even at 12 mm and above, where clear glass looks distinctly green."
}, {
  q: "Do I need heat soak on low iron tempered glass?",
  a: "Heat soak depends on the application, not the glass type. It is standard for railings, overhead and floors, advised for frameless showers, and optional for framed low-level glazing."
}, {
  q: "How much more does low iron tempered cost than standard tempered?",
  a: "Budget roughly 20 to 25 percent over standard clear tempered for the glass itself. The premium is a smaller share of the total once hardware, freight and installation are counted."
}, {
  q: "What are the common brand names for low iron glass?",
  a: "Starphire, Optiwhite, Diamant and UltraClear are the best known. They are all low iron float; specify the optical grade and thickness rather than the brand."
}, {
  q: "Can low iron glass be both tempered and laminated?",
  a: "Yes. Low iron is often tempered first, then laminated for overhead and structural safety glazing. The low iron plies keep the whole build-up colorless."
}, {
  q: "Is low iron worth it for a framed shower screen?",
  a: "For a thin framed screen the green tint is barely visible, so the premium is harder to justify. On thick frameless panels the clarity difference is obvious and usually worth it."
}];
export default function Page() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}
      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["El vidrio templado extraclaro es un vidrio extraclaro que ha sido sometido a templado. Tiene la misma resistencia que el vidrio templado estándar, con una claridad muy superior y sin tinte verdoso.", "El contenido de hierro no tiene efecto sobre el templado. Cualquier espesor de 4 a 19 mm que templamos en vidrio transparente, lo templamos también en vidrio extraclaro.", "La diferencia de claridad aumenta con el espesor. En barandillas de vidrio gruesas, suelos y aletas, el vidrio extraclaro es la opción evidente; en vidrio con marco fino, suele ser opcional.", "El ensayo de choque térmico está determinado por la aplicación (barandillas de vidrio, instalaciones en altura, suelos), no por la elección del vidrio extraclaro.", "Presupueste entre un 20 y un 25 por ciento adicional sobre el vidrio templado transparente estándar, una proporción menor una vez valorada la obra completa."]} />

        <h2 id="verdict">El veredicto en 30 segundos</h2>
        <p>
          <strong>
            Especifique vidrio extraclaro templado cuando el canto y el color sean visibles y el vidrio tenga un espesor de 10 mm o más; para acristalamiento de marcos delgados, la prima de coste es opcional.
          </strong>{" "}
          El vidrio extraclaro templado es simplemente vidrio flotado extraclaro (bajo contenido en hierro) que ha sido sometido a templado térmico hasta convertirse en vidrio de seguridad. El proceso de templado no depende del contenido en hierro, por lo que se obtiene la resistencia total del vidrio templado sin el tono verdoso. La decisión casi nunca tiene que ver con la resistencia y casi siempre con la visibilidad del vidrio. Para información de base sobre el material original, consulte nuestro{" "}
          <a href="/blog/low-iron-glass-complete-guide">guía completa del vidrio extraclaro</a>.
        </p>

        <h2 id="what-it-is">Qué es el vidrio extraclaro templado</h2>
        <p>
          El vidrio extraclaro templado es un producto fabricado en dos etapas: una fusión con bajo contenido en hierro y, a continuación, el templado térmico. El vidrio flotado estándar contiene óxido de hierro que le confiere un tinte verdoso; el vidrio flotado extraclaro se fabrica con una cantidad de hierro considerablemente menor (normalmente inferior al 0,01 % de Fe2O3), lo que aumenta la transmisión luminosa y elimina el tono verde. El templado es el mismo proceso que se aplica a cualquier vidrio templado: la hoja se calienta a unos 620 °C y se somete a enfriamiento rápido, lo que deja la superficie en compresión y la hace de cuatro a cinco veces más resistente que el vidrio recocido, rompiéndose en fragmentos pequeños y romos. Entre los nombres comerciales de vidrio extraclaro más habituales en planos se encuentran Starphire, Optiwhite, Diamant y UltraClear.
        </p>

        <h2 id="how-much-clearer">Qué tan más transparente es</h2>
        <p>
          La ventaja de claridad es pequeña a 4 mm y significativa a 19 mm, porque la absorción del hierro se amplifica con el espesor. Una hoja de vidrio flotado transparente estándar pierde varios puntos de transmisión luminosa y adquiere un tono verdoso a medida que aumenta el espesor, mientras que el vidrio extraclaro se mantiene casi incoloro. Mueva el control deslizante para ver la diferencia en el espesor que está especificando.
        </p>
        <LowIronTemperedClarityView />
        <p>
          Por eso el vidrio extraclaro es prácticamente obligatorio en aletas de vidrio de gran espesor, suelos y laminados multicapa: el tono verde de tres o cuatro hojas de vidrio transparente estándar apiladas es inconfundible. La misma comparación a un único espesor se desarrolla en{" "}
          <a href="/blog/low-iron-glass-vs-clear-glass">vidrio extraclaro frente a vidrio flotado transparente estándar</a>.
        </p>

        <h2 id="thickness">¿Se puede templar cualquier espesor?</h2>
        <p>
          Sí, el vidrio extraclaro se templan en todo el rango de 4 a 19 mm que procesamos en vidrio transparente, sin manipulación especial. El factor limitante en cualquier proyecto es el tamaño del panel y la capacidad del horno, no la composición química del vidrio. Utilice el configurador para verificar el espesor, el tamaño de panel viable y si la aplicación requiere ensayo de choque térmico.
        </p>
        <TemperThicknessSelector />

        <InlineQuoteCTA variant="default" />

        <h2 id="when-needed">Cuándo realmente se necesita</h2>
        <p>
          Opte por vidrio extraclaro templado cuando el vidrio sea un elemento de diseño visible y no simplemente una barrera funcional. Las mamparas de ducha sin marco, las barandillas de vidrio, las vitrinas de exposición y escaparates comerciales, los suelos de vidrio y los peldaños de escalera, los tableros de mobiliario y los acuarios se benefician de esta elección, y la mejora aumenta con el espesor. Cuando el vidrio va enmarcado, es de poco espesor y tiene una función exclusivamente utilitaria, el tono verdoso apenas se percibe y el vidrio templado transparente estándar es la opción más económica.
        </p>

        <h2 id="heat-soak">Ensayo de choque térmico y seguridad</h2>
        <p>
          El ensayo de choque térmico se decide según la ubicación del vidrio, no por haber elegido vidrio extraclaro. El vidrio templado presenta un pequeño riesgo de rotura espontánea por inclusiones de sulfuro de níquel (NiS); el HST (ensayo Heat Soak) según EN 14179 mantiene el vidrio a aproximadamente 290 °C para forzar el fallo de esas inclusiones en fábrica en lugar de en obra. Lo consideramos estándar para barandillas de vidrio, acristalamientos en posición horizontal superior y suelos; recomendado para paneles de mamparas de ducha sin marco; y opcional para acristalamientos enmarcados a baja altura. Los detalles del proceso se encuentran en nuestra{" "}
          <a href="/blog/heat-soaked-tempered-glass-guide">guía del HST (ensayo Heat Soak)</a>.
        </p>

        <h2 id="cost">Cuánto cuesta</h2>
        <p>
          Prevea un incremento aproximado del 20 al 25 por ciento sobre el vidrio templado transparente estándar para el vidrio en sí, antes de herrajes, flete e instalación. Dado que el vidrio representa solo una parte del coste total de la obra, ese incremento supone una fracción menor del total de lo que parece al ver el precio por metro cuadrado. Elabore un presupuesto estimado a continuación.
        </p>
        <LowIronTemperedPriceStack />
        <CostDisclaimer variant="compact" />

        <h2 id="alternatives">Vidrio extraclaro templado frente a las alternativas</h2>
        <p>
          La comparación correcta es con el vidrio templado transparente estándar, no con el vidrio laminado o el vidrio recocido, que responden a necesidades distintas. La tabla siguiente muestra el posicionamiento de cada opción.
        </p>
        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>Clarity</th>
              <th>Clasificación de seguridad</th>
              <th>Idóneo para</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vidrio extraclaro templado</td>
              <td>Máxima, sin tono verde</td>
              <td>Vidrio de seguridad templado</td>
              <td>Visible, gran espesor, sin marco</td>
            </tr>
            <tr>
              <td>Vidrio transparente estándar templado</td>
              <td>Buena, leve tono verde</td>
              <td>Vidrio de seguridad templado</td>
              <td>Enmarcado, poco espesor, prioridad en coste</td>
            </tr>
            <tr>
              <td>Vidrio recocido extraclaro</td>
              <td>Máxima, sin tono verde</td>
              <td>No es vidrio de seguridad</td>
              <td>Uso protegido, sin impacto</td>
            </tr>
            <tr>
              <td>Vidrio laminado extraclaro</td>
              <td>Máxima, sin tono verde</td>
              <td>Permanece en su lugar al romperse</td>
              <td>Uso en altura, estructural y de seguridad</td>
            </tr>
          </tbody>
        </table>

        <LeadMagnetCTA variant="inline" articleSlug={SLUG} title="¿Especificando vidrio templado extraclaro para un proyecto?" description="Envíenos sus medidas, espesor y aplicación, y confirmaremos la temperabilidad, el HST (ensayo Heat Soak) y un precio firme." />

        <h2 id="specify">Cómo especificarlo</h2>
        <p>
          Una especificación precisa incluye seis elementos, lo que agiliza la cotización y elimina ambigüedades. Indique: el vidrio base como vidrio flotado extraclaro (y el grado óptico si el cliente exige una marca), el espesor, que está templado térmicamente según EN 12150 o ASTM C1048, si se requiere ensayo de choque térmico según EN 14179, el trabajo de cantos y cualquier recubrimiento o laminado posterior. Con estos seis datos podemos confirmar la temperabilidad y el tamaño del panel y entregar una cotización firme.
        </p>

        <h2 id="faq">FAQ</h2>
        {/* RECIP-W3-V1:a31-to-32 */}
        <aside className="my-8 rounded-2xl border border-sky-200 bg-sky-50 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-sky-800">Guía de compra relacionada</div>
          <p className="mt-2 text-sm text-slate-700">
            ¿Está equipando una mampara de ducha sin marco? Nuestra guía de compra explica cuándo el vidrio extraclaro justifica el precio premium, el espesor adecuado, el ensayo de choque térmico y el coste real en una obra de ducha.
          </p>
          <a href="/blog/low-iron-glass-shower-door" className="mt-3 inline-block text-sm font-semibold text-sky-900 underline">
            Leer: Vidrio extraclaro para puertas de ducha - ¿Vale la pena? →
          </a>
        </aside>
        {/* SG-LOW-IRON-PROD-LINK-V1 */}
        <div className="my-8 rounded-xl border border-[#DAA745]/35 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">
          <strong>¿Aprovisionando paneles de vidrio extraclaro templado para su proyecto?</strong> Explore nuestra <a href="/products/low-iron-glass" className="text-[#DAA745] underline">vidrio arquitectónico extraclaro directo de fábrica (vidrio templado, HST (ensayo Heat Soak), vidrio laminado y DVH (Vidrio Insulado))</a> con procesamiento vidrio jumbo en planta de hasta 3,3 m x 15 m.
        </div>

        {/* SG-ART36-RECIP-V1 */}
        <div className="my-8 rounded-xl border border-[#DAA745]/30 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">
          <strong>¿No tiene claro si su vano requiere vidrio templado extraclaro de 10 mm, 12 mm o 15 mm?</strong> Compare la retención de VLT (Transmitancia de Luz Visible), las tolerancias de deflexión y los equivalentes laminados en nuestra <a href="/blog/low-iron-glass-thickness" className="text-[#DAA745] underline">guía de selección de espesor de vidrio extraclaro de 4 mm a 19 mm</a>.
        </div>

        <FAQ items={faqItems} />

        <RelatedProductsCards slugs={["low-iron-glass", "tempered-glass", "laminated-glass", "insulated-glass"]} />
      </BlogArticleLayout>
    </>;
}