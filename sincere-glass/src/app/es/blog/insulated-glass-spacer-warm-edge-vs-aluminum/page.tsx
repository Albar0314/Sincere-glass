import type { Metadata } from "next";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import FAQ from "@/_i18n/es/components/blog/blocks/FAQ";
import Link from "@/_i18n/es/components/LocalizedLink";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
import SpacerConductivityComparator from "@/_i18n/es/components/blog/article-30/SpacerConductivityComparator";
import SpacerCondensationChecker from "@/_i18n/es/components/blog/article-30/SpacerCondensationChecker";
import SpacerSelectorMatrix from "@/_i18n/es/components/blog/article-30/SpacerSelectorMatrix";
const SLUG = "insulated-glass-spacer-warm-edge-vs-aluminum";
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
  id: "what-spacer-does",
  text: "Qué hace realmente el perfil separador",
  level: 2
}, {
  id: "aluminum",
  text: "Perfiles separadores de aluminio: la línea de base",
  level: 2
}, {
  id: "warm-edge-families",
  text: "Borde cálido: las cuatro familias",
  level: 2
}, {
  id: "psi-value",
  text: "El número que importa: el valor psi",
  level: 2
}, {
  id: "condensation",
  text: "Condensación: donde el perfil separador demuestra su valor",
  level: 2
}, {
  id: "durability",
  text: "Durabilidad y retención de gas a 25 años",
  level: 2
}, {
  id: "cost",
  text: "Cuánto cuesta el borde cálido",
  level: 2
}, {
  id: "which-spacer",
  text: "Qué perfil separador elegir para su proyecto",
  level: 2
}, {
  id: "supply",
  text: "Lo que suministramos",
  level: 2
}, {
  id: "faq",
  text: "FAQ",
  level: 2
}];
const faqItems = [{
  q: "What is a warm edge spacer?",
  a: "A spacer bar made of low-conductivity material (stainless steel, plastic hybrid, foam or thermoplastic) instead of aluminum, so the glass edge stays warmer and loses less heat."
}, {
  q: "Is warm edge worth the extra cost?",
  a: "In heating-dominated climates and condensation-prone buildings, yes. It raises the edge temperature a few degrees, which cuts edge condensation and modestly improves the whole-window U-factor."
}, {
  q: "How much warmer is a warm edge spacer?",
  a: "At a cold outdoor condition the glass edge typically runs a few degrees Celsius warmer than with aluminum. The exact gain depends on the glass build-up, frame and modelling method."
}, {
  q: "What is the psi-value of a spacer?",
  a: "Psi is the linear thermal transmittance along the glass edge, in W per metre per degree. Aluminum is around 0.08, good warm edge spacers are around 0.03. Lower is better."
}, {
  q: "Does the spacer affect the U-value?",
  a: "Yes, through the edge-of-glass zone. The spacer does not change the center-of-glass U-value but it changes the whole-window U-factor, which is what energy codes assess."
}, {
  q: "Which warm edge spacer is best?",
  a: "Foam and thermoplastic (TPS) give the lowest conductivity; stainless steel is the cheapest step up from aluminum. The right pick depends on climate, indoor humidity and budget."
}, {
  q: "Do you offer warm edge spacers?",
  a: "Yes. Our insulated glass lines run aluminum and warm edge spacer options; tell us the climate and performance target and we will recommend a build-up."
}, {
  q: "Can warm edge spacers be used in jumbo IGUs?",
  a: "Yes, within the unit size and structural limits of each spacer system. Rigid systems suit very large lites; we confirm the spacer against the panel size at quote stage."
}];
export default function Page() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}
      <BlogArticleLayout article={article} toc={toc}>
        <h2 id="verdict">El veredicto en 30 segundos</h2>
        <p>
          <strong>
            Elija un perfil separador de borde cálido cuando el clima sea predominantemente frío o el edificio tenga alta humedad interior; reserve el aluminio solo para climas templados donde el coste inicial sea el único criterio.
          </strong>{" "}
          El perfil separador es el marco metálico o polimérico que mantiene las dos hojas separadas en el borde de una unidad de vidrio aislante. El aluminio conduce el calor, generando una franja fría en el perímetro del vidrio por donde se pierde energía y aparece primero la condensación. Los perfiles separadores de borde cálido sustituyen esa barra conductora por un material de baja conductividad, elevando la temperatura del borde unos pocos grados. Esa es, en esencia, la decisión.
        </p>
        <TLDRBox takeaways={["El perfil separador mantiene las hojas de vidrio a distancia en el canto; el aluminio conduce el calor y genera un borde frío, mientras que los perfiles separadores de borde cálido no lo hacen.", "El perfil separador de borde cálido eleva la temperatura en el canto del vidrio unos pocos grados Celsius, lo que reduce la condensación en el borde y mejora moderadamente el factor U de la ventana completa.", "El valor Psi es el número a comparar: el aluminio ronda los 0,08 W/mK, un buen perfil separador de borde cálido ronda los 0,03.", "Si el clima es frío o el interior es húmedo, especifique borde cálido. Si el clima es templado y el presupuesto es determinante, el aluminio es aceptable.", "La espuma y el TPS son los más cálidos; el acero inoxidable es la opción de perfil separador de borde cálido más económica por encima del aluminio."]} />

        <h2 id="what-spacer-does">Qué hace realmente el perfil separador</h2>
        <p>
          El perfil separador cumple tres funciones simultáneas: fija la anchura de la cámara, aloja el desecante que mantiene la cámara seca y soporta el sello primario que retiene el relleno de argón. Se instala y sella en una de las primeras etapas de la línea de producción, proceso que describimos en{" "}
          <Link href="/blog/how-is-insulated-glass-made">cómo se instala y sella el perfil separador en la línea</Link>. Al recorrer todo el perímetro de cada unidad, su material determina cuánto se enfría el borde del vidrio.
        </p>

        <h2 id="aluminum">Perfiles separadores de aluminio: la línea de base</h2>
        <p>
          El aluminio es la opción estándar por su bajo coste, rigidez y facilidad de conformado, pero también actúa como puente térmico. La barra conduce el calor interior directamente hacia la hoja exterior fría, reduciendo la temperatura del borde y dejando una banda fría visible de varios centímetros alrededor del vidrio. En un ambiente cálido y húmedo, esa banda es donde primero aparecen la niebla y el agua, mucho antes que en el centro del vidrio.
        </p>

        <h2 id="warm-edge-families">Borde cálido: las cuatro familias</h2>
        <p>
          El borde cálido no es un único producto, sino cuatro soluciones, ordenadas aproximadamente de menor a mayor aislamiento. El acero inoxidable es una barra metálica delgada y menos conductora: el paso más pequeño respecto al aluminio. Los híbridos TGI combinan un cuerpo de plástico con una lámina fina de acero como barrera de vapor. El TPS (perfil termoplástico) se extruye como un cordón polimérico cálido sin barra rígida. La espuma de silicona es una tira flexible con la conductividad más baja del grupo.
        </p>
        <table aria-label="Familias de perfiles separadores de borde cálido">
          <caption>Familias de perfiles separadores, de menor a mayor aislamiento. Valores psi indicativos para una unidad de doble acristalamiento con vidrio de baja emisividad (Low-E) y relleno de argón. Datos verificados: 2026-11-17.</caption>
          <thead>
            <tr><th scope="col">Spacer</th><th scope="col">Make-up</th><th scope="col">psi (W/mK)</th><th scope="col">Costo relativo</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Aluminum</th><td>Barra metálica conductora</td><td>~0.08</td><td>Base</td></tr>
            <tr><th scope="row">Acero inoxidable</th><td>Metal delgado de baja conductividad</td><td>~0.05</td><td>Sobrecoste reducido</td></tr>
            <tr><th scope="row">TGI híbrido</th><td>Cuerpo plástico + lámina de acero</td><td>~0.035</td><td>Medium</td></tr>
            <tr><th scope="row">TPS</th><td>Cordón polimérico aplicado</td><td>~0.033</td><td>Medium</td></tr>
            <tr><th scope="row">Espuma de silicona</th><td>Tira de espuma flexible</td><td>~0.030</td><td>Higher</td></tr>
          </tbody>
        </table>

        <h2 id="psi-value">El número que importa: el valor psi</h2>
        <p>
          Compare los perfiles separadores por su valor psi, el calor perdido a lo largo del borde del vidrio por metro de perímetro por grado — a menor valor, mejor resultado. El control deslizante muestra cómo cada perfil separador determina la temperatura en el borde del vidrio a medida que desciende la temperatura exterior, con el aire interior a 21 °C. En condiciones de frío exterior, un borde de aluminio puede estar varios grados más frío que un borde de espuma o TPS, diferencia que es precisamente la que genera condensación y pérdida de calor en el borde. La vista predeterminada es -10 °C exterior.
        </p>
        <SpacerConductivityComparator />
        <p>
          El perfil separador solo afecta la zona del borde, no el centro del vidrio. Para ver cómo ese efecto de borde se integra en los códigos de clasificación reales, consulte{" "}
          <Link href="/blog/u-factor-and-shgc-explained">cómo los efectos de borde se integran en el factor U de la ventana completa</Link>.
        </p>

        <h2 id="condensation">Condensación: donde el perfil separador demuestra su valor</h2>
        <p>
          La condensación en el borde, no la energía, es el problema que el borde cálido resuelve con mayor fiabilidad. El agua se forma en cualquier superficie más fría que el punto de rocío del aire interior, y el perfil separador determina cuánto se enfría ese borde. La herramienta siguiente toma la humedad interior y la temperatura exterior, calcula el punto de rocío y muestra si un borde de aluminio y un borde cálido se mantienen secos. El valor predeterminado es 55 % de humedad interior a -5 °C exterior.
        </p>
        <SpacerCondensationChecker />

        <h2 id="durability">Durabilidad y retención de gas a 25 años</h2>
        <p>
          Un sistema de perfil separador solo es tan bueno como el sello que sostiene durante la vida útil de la unidad. El relleno de gas tras ese sello es una decisión independiente — véase{" "}
          <Link href="/blog/argon-vs-krypton-gas-fill-igu">el relleno de gas en la cámara</Link>. Los sistemas rígidos (aluminio, acero inoxidable, TGI) utilizan un doble sello convencional; los sistemas aplicados (TPS, espuma) integran el sello primario en el propio perfil separador. Todos pueden alcanzar una vida útil de 25 años cuando el sello secundario, el desecante y el proceso de ensamblaje son correctos; el material del perfil separador cambia la temperatura del borde, no la vida útil fundamental.
        </p>

        <h2 id="cost">Cuánto cuesta el borde cálido</h2>
        <p>
          El borde cálido añade una pequeña prima por unidad, no una grande. El acero inoxidable es el primer escalón más económico respecto al aluminio; la espuma y el TPS se sitúan por encima. Frente al coste del vidrio, el recubrimiento y el relleno de gas, la partida del perfil separador es menor, razón por la cual los prescriptores en proyectos de climas fríos o húmedos suelen tratar el borde cálido como estándar en lugar de como mejora opcional.
        </p>
        <CostDisclaimer variant="compact" />
        <LeadMagnetCTA variant="inline" articleSlug={SLUG} title="Comparativa global de códigos de construcción en vidrio" description="Descargue la comparativa gratuita de los requisitos de EE. UU., la UE, China y Australia para vidrio aislante y vidrio con recubrimiento." />

        <h2 id="which-spacer">Qué perfil separador elegir para su proyecto</h2>
        <p>
          El perfil separador adecuado depende del clima y la humedad interior, no de una única respuesta universal. El selector a continuación asigna su clima y prioridad a una familia de perfiles separadores recomendada. ¿Está considerando también una mejora térmica más importante al mismo tiempo? Compárelo con{" "}
          <Link href="/blog/double-pane-vs-triple-pane-glass">pasar al triple acristalamiento</Link>, y consulte{" "}
          <Link href="/blog/insulated-glass-complete-guide">la guía completa de especificación de UVA (Unidad de Vidrio Aislante)</Link> para conocer toda la
          composición.
        </p>
        <SpacerSelectorMatrix />

        <h2 id="supply">Lo que suministramos</h2>
        <p>
          Nuestras líneas de vidrio aislante trabajan con opciones de perfil separador de aluminio y de borde cálido en las mismas unidades, incluidos tamaños jumbo de hasta 3,3 m x 15 m dentro de los límites estructurales de cada sistema de perfil separador. Indíquenos el clima, las condiciones interiores y el objetivo de rendimiento, y le recomendaremos un perfil separador y una composición completa, en lugar de dejarlo como una simple línea en su pedido.
        </p>
        <InlineQuoteCTA variant="default" />
        <RelatedProductsCards slugs={["insulated-glass", "low-e-glass"]} heading="Productos relacionados" />

        <FAQ items={faqItems} />
      </BlogArticleLayout>
    </>;
}