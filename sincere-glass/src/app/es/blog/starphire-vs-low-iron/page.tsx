import type { Metadata } from "next";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import FAQ from "@/_i18n/es/components/blog/blocks/FAQ";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
import StarphireValueAdvisor from "@/_i18n/es/components/blog/article-33/StarphireValueAdvisor";
import BrandClarityComparator from "@/_i18n/es/components/blog/article-33/BrandClarityComparator";
import StarphirePremiumCalculator from "@/_i18n/es/components/blog/article-33/StarphirePremiumCalculator";
const SLUG = "starphire-vs-low-iron";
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
  id: "what-is-starphire",
  text: "Qué es realmente Starphire",
  level: 2
}, {
  id: "side-by-side",
  text: "Starphire frente a vidrio extraclaro, comparación directa",
  level: 2
}, {
  id: "does-it-show",
  text: "¿La diferencia es realmente visible?",
  level: 2
}, {
  id: "cost",
  text: "Cuánto cuesta la prima de marca",
  level: 2
}, {
  id: "when-worth-it",
  text: "Cuándo merece la pena Starphire",
  level: 2
}, {
  id: "how-to-specify",
  text: "Cómo especificarlo correctamente",
  level: 2
}, {
  id: "faq",
  text: "FAQ",
  level: 2
}];
const faqItems = [{
  q: "Is Starphire the same as low iron glass?",
  a: "Yes. Starphire is Vitro's brand name for low-iron glass. It is one low-iron product among several, not a different material from generic low-iron."
}, {
  q: "Is Starphire clearer than other low iron glass?",
  a: "No meaningful difference. Starphire, Optiwhite and Diamant all sit near 0.01% Fe2O3 and about 91% light transmittance, so the edge color and clarity are effectively the same."
}, {
  q: "Why is Starphire more expensive?",
  a: "You pay for the brand, batch-to-batch consistency and documented specs — not extra clarity. Expect roughly 20-30% over generic low-iron of the same thickness."
}, {
  q: "What are good alternatives to Starphire?",
  a: "Optiwhite (Pilkington), Diamant (Saint-Gobain) and reputable generic low-iron are all in the same optical class. Any of them matches Starphire in normal use."
}, {
  q: "Should I use Starphire for a shower door?",
  a: "Low iron is worth it for a thick frameless shower; the Starphire brand specifically only if a client or spec names it. Generic low-iron gives the same look for less."
}, {
  q: "How can I tell low iron from standard clear glass?",
  a: "Look at a cut edge. Standard clear shows a distinct green that deepens with thickness; low iron looks near-colorless. The face of the panel barely shows it."
}, {
  q: "Does low iron glass come tempered?",
  a: "Yes. Low iron can be tempered, laminated or coated like any float glass. For showers and railings it is almost always toughened to safety standards."
}, {
  q: "Can Sincere Glass supply low iron glass?",
  a: "Yes. We supply low-iron glass (tempered, laminated or coated) from our Wuhan facility, matched to the optical class you need, with or without a named brand."
}];
export default function Page() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}
      <BlogArticleLayout article={article} toc={toc} ctaTitle="Need low iron glass without the brand markup?" ctaDescription="Sincere Glass supplies ultra-clear low-iron glass matched to your spec. Send your sizes for a reference price.">
        <section id="verdict">
          <h2>El veredicto en 30 segundos</h2>
          <p>
            <strong>
              Starphire es vidrio extraclaro — un nombre de marca, no un material más transparente.
              Inclúyalo en el presupuesto solo cuando el pliego de condiciones o el cliente nombre la marca, o cuando la consistencia documentada sea importante en una obra de alta visibilidad. En caso contrario, el vidrio extraclaro genérico ofrece el mismo resultado casi incoloro con un 20-30% menos de coste.
            </strong>
          </p>
          <p>
            Si el vidrio es grueso, se observa de cerca y el tinte sería evidente
            (mamparas de ducha sin marco, vitrinas, mobiliario de vidrio), elija vidrio extraclaro. Que ese vidrio extraclaro sea Starphire, Optiwhite, Diamant o sin marca es una decisión de presupuesto y documentación, no óptica.
          </p>

          <TLDRBox takeaways={["Starphire = marca de vidrio extraclaro de Vitro (ex-PPG), no un tipo de vidrio independiente.", "Starphire, Optiwhite y Diamant pertenecen a la misma clase óptica: ~0,01% de Fe2O3, ~91% de transmisión luminosa.", "La prima de marca representa aproximadamente un 20-30% sobre el vidrio extraclaro genérico — se paga por consistencia y fichas técnicas, no por claridad.", "El vidrio flotado transparente estándar contiene ~10 veces más hierro y presenta un canto visiblemente verdoso; esa es la comparación que realmente importa.", "Especifique por Fe2O3 / transmisión luminosa, no por marca, salvo que el cliente exija el nombre comercial."]} />
        </section>

        <StarphireValueAdvisor />

        <section id="what-is-starphire">
          <h2>Qué es realmente Starphire</h2>
          <p>
            Starphire es una marca de vidrio extraclaro fabricada por Vitro Architectural
            Glass (la antigua división de vidrio de PPG). El vidrio extraclaro elimina la mayor parte del óxido de hierro (Fe2O3) que confiere al vidrio flotado ordinario su tinte verdoso, por lo que el vidrio transmite más luz y presenta prácticamente ningún color en el canto.
          </p>
          <p>
            Ese es todo el secreto, y todas las marcas de vidrio extraclaro lo aplican. Pilkington
            lo comercializa como Optiwhite, Saint-Gobain como Diamant, Guardian como
            UltraClear, y muchas líneas de vidrio flotado — incluida la nuestra — producen vidrio extraclaro sin marca con la misma composición química. Starphire es simplemente el nombre que la gente reconoce primero, razón por la cual se incorpora a los pliegos de condiciones como abreviatura de "vidrio extraclaro".
          </p>
        </section>

        <section id="side-by-side">
          <h2>Starphire frente a vidrio extraclaro, comparación directa</h2>
          <p>
            En los valores que determinan la claridad, Starphire y otros vidrios extraclaros
            se alinean casi exactamente — y el vidrio transparente estándar es el que se desvía.
          </p>

          <table>
            <thead>
              <tr>
                <th>Glass</th>
                <th>Hierro (Fe2O3)</th>
                <th>Transmisión luminosa (6 mm)</th>
                <th>Color en el canto</th>
                <th>Precio relativo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Starphire (Vitro)</td>
                <td>~0.007%</td>
                <td>~91%</td>
                <td>Near-colorless</td>
                <td>Highest</td>
              </tr>
              <tr>
                <td>Optiwhite (Pilkington)</td>
                <td>~0.01%</td>
                <td>~91%</td>
                <td>Near-colorless</td>
                <td>High</td>
              </tr>
              <tr>
                <td>Diamant (Saint-Gobain)</td>
                <td>~0.01%</td>
                <td>~91%</td>
                <td>Near-colorless</td>
                <td>High</td>
              </tr>
              <tr>
                <td>Vidrio extraclaro genérico</td>
                <td>~0.01%</td>
                <td>~90-91%</td>
                <td>Near-colorless</td>
                <td>Moderate</td>
              </tr>
              <tr>
                <td>Vidrio flotado transparente estándar</td>
                <td>~0.10%</td>
                <td>~86%</td>
                <td>Verde distintivo</td>
                <td>Lowest</td>
              </tr>
            </tbody>
          </table>
          <p>
            Los valores son rangos publicados típicos para vidrio de ~6 mm y varían según el fabricante y el lote. Lo relevante es el patrón, no el decimal: los cuatro vidrios extraclaros se agrupan entre sí, mientras que el vidrio flotado transparente estándar queda claramente aparte.
          </p>

          <BrandClarityComparator />
        </section>

        <section id="does-it-show">
          <h2>¿La diferencia es realmente visible?</h2>
          <p>
            Entre Starphire y otro vidrio extraclaro de calidad, casi nunca; entre vidrio extraclaro y vidrio flotado transparente estándar, con frecuencia. El ojo percibe el color del vidrio en el canto expuesto y a través de hojas apiladas o de gran espesor. Una sola hoja de 6 mm muestra poco; un panel de mampara de ducha sin marco de 12 mm o una vitrina de exposición de vidrio muestra mucho.
          </p>
          <p>
            Por tanto, la comparación honesta para la mayoría de los compradores no es Starphire frente a otra marca, sino vidrio extraclaro frente a vidrio flotado transparente estándar. Una vez elegido el vidrio extraclaro, sustituir Starphire por Optiwhite, Diamant o un vidrio extraclaro genérico de calidad es algo que el cliente no apreciará en la obra terminada.
          </p>

          <InlineQuoteCTA variant="default" />
        </section>

        <section id="cost">
          <h2>Cuánto cuesta la prima de marca</h2>
          <p>
            La prima de marca es real, pero moderada: habitualmente un 20-30% sobre el vidrio extraclaro genérico, y lo que compra es documentación y consistencia, no una mejor apariencia. Use la calculadora para ver la cifra correspondiente a su zona y espesor.
          </p>

          <StarphirePremiumCalculator />

          <CostDisclaimer variant="compact" />
        </section>

        <section id="when-worth-it">
          <h2>Cuándo merece la pena Starphire</h2>
          <p>
            Pague por el nombre Starphire en una lista corta y específica de casos, y solo en esos. Si ninguno aplica, el vidrio extraclaro genérico es la elección racional.
          </p>
          <ul>
            <li>
              <strong>La especificación o el cliente lo exigen.</strong> Arquitectos y marcas suelen incluir "Starphire" en los documentos. Sustituirlo es entonces una decisión contractual, no técnica.
            </li>
            <li>
              <strong>Partidas grandes con acabado uniforme.</strong> Si decenas de paneles deben tener un aspecto idéntico a lo largo del tiempo, una línea de marca única reduce el riesgo de variación entre lotes.
            </li>
            <li>
              <strong>La documentación es determinante.</strong> Algunos proyectos requieren un producto nominado con datos ópticos publicados y trazables en el expediente.
            </li>
          </ul>
          <p>
            Para una mampara de ducha puntual, un escaparate, barandillas de vidrio o mobiliario sin exigencia de marca, el vidrio extraclaro genérico del espesor y la clasificación de seguridad correctos ofrece siempre la mejor relación calidad-precio.
          </p>
        </section>

        <section id="how-to-specify">
          <h2>Cómo especificarlo correctamente</h2>
          <p>
            Especifique por propiedad, no por marca, de modo que cualquier proveedor cualificado pueda cumplirla. Indique el objetivo de Fe₂O₃ (en torno al 0,01 %) o una transmisión luminosa mínima (por ejemplo, ≥90 % a 6 mm), junto con el espesor y el procesado de seguridad requerido (vidrio templado según EN 12150 / ASTM C1048, vidrio laminado o con recubrimiento).
          </p>
          <p>
            Si el cliente insiste en una marca, escriba "Starphire o equivalente aprobado"; así mantiene el nombre reconocible a la vez que le permite cotizar Optiwhite, Diamant o vidrio extraclaro genérico equivalente sin necesidad de un modificado de contrato. El vidrio flotado transparente estándar está regulado por EN 572 y ASTM C1036 si desea la referencia de línea base.
          </p>

          <LeadMagnetCTA variant="footer" articleSlug={SLUG} title="¿Especificando vidrio extraclaro?" description="Indíquenos el espesor, la dimensión y el acabado, y cotizaremos vidrio extraclaro de baja emisividad — marca nominada o equivalente aprobado — desde nuestra línea de Wuhan." />
        </section>

        <section id="faq">
          <h2>FAQ</h2>
          {/* SG-ART34-RECIP-V1 */}
          <div className="my-8 rounded-xl border border-[#DAA745]/30 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">
            <strong>¿Buscando alternativas al sobrecosto de marca?</strong> Explore cómo el rendimiento de corte, el MOQ (Pedido Mínimo), la dilución de fabricación y el flete marítimo inciden en su precio final en nuestro <a href="/blog/low-iron-glass-cost" className="text-[#DAA745] underline">análisis completo de costos de vidrio extraclaro (FOB vs. precio en destino)</a>.
          </div>

          
        {/* SG-ART35-RECIP-V1 */}
        <p>Al evaluar fabricantes chinos de primer nivel de vidrio extraclaro frente a distribuidores de vidrio flotado de marca, consulte nuestra <a href="/blog/low-iron-glass-suppliers">lista de verificación para selección de proveedores de vidrio extraclaro</a> para evitar sustituciones por vidrio semitransparente y garantizar la consistencia de color en un mismo lote.</p>
        {/* SG-LOW-IRON-PROD-LINK-V1 */}
        <div className="my-8 rounded-xl border border-[#DAA745]/35 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">
          <strong>¿Comparando vidrio flotado extraclaro de Nivel 1 frente a importaciones de marca?</strong> Explore nuestra <a href="/products/low-iron-glass" className="text-[#DAA745] underline">{"Vidrio extraclaro de baja emisividad de Sincere Glass (<0,01 % Fe2O3)"}</a> con certificados de ensayo de fábrica (MTC) completos y un ahorro en sustrato del 20 %–40 %.
        </div>

        <FAQ items={faqItems} />
        </section>

        <RelatedProductsCards slugs={["low-iron-glass", "tempered-glass", "laminated-glass"]} />
      </BlogArticleLayout>
    </>;
}