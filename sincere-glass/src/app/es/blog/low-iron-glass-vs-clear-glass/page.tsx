import type { Metadata } from "next";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import FAQ from "@/_i18n/es/components/blog/blocks/FAQ";
import TechNote from "@/_i18n/es/components/blog/blocks/TechNote";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
import EdgeColorViewer from "@/_i18n/es/components/blog/article-25/EdgeColorViewer";
import LightTransmittanceComparator from "@/_i18n/es/components/blog/article-25/LightTransmittanceComparator";
import CostPremiumCalculatorV2 from "@/_i18n/es/components/blog/article-25/CostPremiumCalculatorV2";
const SLUG = "low-iron-glass-vs-clear-glass";
const article = blogArticles.find(a => a.slug === SLUG)!;
export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`, "es")
};
const toc: TOCItem[] = [{
  id: "verdict",
  text: "El Veredicto en 15 Segundos",
  level: 2
}, {
  id: "edge-test",
  text: "Compárelos en Paralelo: La Prueba del Canto Verde",
  level: 2
}, {
  id: "iron-story",
  text: "Por Qué el Vidrio Transparente No Es Realmente Transparente",
  level: 2
}, {
  id: "transmittance",
  text: "Transmisión Luminosa: La Diferencia Entre el 91% y el 83%",
  level: 2
}, {
  id: "where-low-iron",
  text: "Dónde el Vidrio Extraclaro Justifica su Prima del 15 al 40%",
  level: 2
}, {
  id: "where-clear",
  text: "Dónde el Vidrio Flotado Transparente Sigue Siendo la Opción Correcta",
  level: 2
}, {
  id: "cost",
  text: "El Coste Diferencial Real: No Solo el Material",
  level: 2
}, {
  id: "procurement",
  text: "Realidad de la Compra: MOQ, Plazo de Entrega y Niveles de Marca",
  level: 2
}, {
  id: "faq",
  text: "Preguntas Frecuentes",
  level: 2
}];
const faqItems = [{
  q: "Is low iron glass the same as Starphire or Optiwhite?",
  a: "Starphire (Vitro) and Optiwhite (Pilkington) are brand-name low iron glass products. The underlying material is the same category: soda-lime float glass with Fe2O3 content reduced to under 0.015% from the roughly 0.10% in standard clear. Chinese and other Asian producers (including Sincere Glass) supply low iron substrates that meet or beat the same optical specs at a different price tier."
}, {
  q: "Can I temper low iron glass? Can I laminate it?",
  a: "Yes to both. Low iron glass tempers and laminates the same way as standard clear. The low iron substrate carries through the fabrication step, so a 10 mm low iron tempered panel has the same breakage behavior as a 10 mm clear tempered panel but keeps its near-colorless edge. Processing adders (tempering, PVB or SGP lamination) are identical to clear."
}, {
  q: "What is the minimum order quantity for low iron glass from a Chinese factory?",
  a: "Low iron MOQ is typically higher than clear because fewer factories stock the raw substrate. For Sincere Glass the practical MOQ is a 20 ft container for processed low iron (approximately 350 m2 of 10 mm panels). Below that we can still quote but lead time stretches to 5 to 7 weeks while we batch with other low iron orders."
}, {
  q: "What is the lead time for low iron glass vs clear?",
  a: "For in-stock substrates, lead time for processed clear glass is 3 to 4 weeks. Low iron typically runs 4 to 6 weeks because raw substrate inventory is thinner. For jumbo sizes above 3 m x 6 m, add 1 to 2 weeks to either timeline."
}, {
  q: "Does low iron glass have a certification standard?",
  a: "There is no dedicated ISO or ASTM standard for low iron glass. Low iron substrates are tested to the same optical and mechanical standards as standard clear: EN 410 for optical properties, EN 572 for soda-lime silicate float glass, and GB 11614 in China. The low iron designation refers specifically to iron oxide content; certifications cover the glass itself."
}, {
  q: "How can a buyer verify a shipment is actually low iron and not standard clear?",
  a: "Three practical checks: compare the edge color of a sample to a known clear sample under daylight (clear shows green, low iron shows faint blue-white or near-colorless at 10 mm and up); request the raw substrate mill test report (MTR) from the factory, which lists Fe2O3 content; and if the project is high-value, specify third-party VLT and color measurement to EN 410 as a shipment release condition. Honest factories will provide the MTR without pushback."
}];
export default function Page() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}
      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["El vidrio flotado transparente no es realmente incoloro. El vidrio sodo-cálcico estándar contiene aproximadamente un 0,10% de óxido de hierro (Fe2O3), que absorbe las longitudes de onda rojas y produce el característico canto verdoso visible en cualquier hoja de mayor espesor.", "El vidrio extraclaro reduce el Fe2O3 a menos del 0,015%. El resultado es un sustrato casi incoloro con un 91% de VLT (Transmitancia de Luz Visible) (frente al 83-89% del vidrio transparente estándar) y un IRC (Índice de Reproducción Cromática) cercano a 99 (frente a 95-97 del estándar).", "La prima de precio se sitúa entre el 15 y el 40% a nivel de sustrato bruto y crece en términos absolutos con el espesor y la cantidad. Para vidrio templado de 10mm en paneles de tamaño medio y 50 unidades, suele estar en el rango de 8 a 15 USD por m².", "El vidrio extraclaro es la especificación correcta para vitrinas de exposición, acuarios, marcos para obra de arte, comercio de alto nivel, expositores de joyería y cualquier composición de vidrio laminado o UVA (Unidad de Vidrio Aislante) con un espesor total superior a aproximadamente 15mm.", "Para la mayoría de las aplicaciones de muro cortina, vidrio spandrel con pintura posterior, tabiques interiores y usos sin requisitos de seguridad, donde el vidrio se ve de frente y no por el canto, el vidrio flotado transparente estándar es la elección más adecuada."]} />

        <h2 id="verdict">El Veredicto en 15 Segundos</h2>
        <p>
          <strong>Si el canto del vidrio queda a la vista, o si la fidelidad cromática a través del vidrio es importante, especifique vidrio extraclaro.</strong>
          En caso contrario, el vidrio flotado transparente es la elección correcta. La diferencia de precio oscila entre el 15 y el 40 %, impulsada casi en su totalidad por el coste de la materia prima. Los procesos adicionales (templado, laminado, ensamblaje de UVA (Unidad de Vidrio Aislante)) son idénticos para ambos.
        </p>
        <p>
          El vidrio extraclaro importa principalmente en dos situaciones: cuando el observador ve el canto (vitrinas, barandillas de vidrio, acuarios, vidrio de suelo), y cuando el espesor del vidrio es suficiente para que el mayor recorrido de la luz lo tiña de un verde apreciable (cualquier hoja monolítica por encima de aproximadamente 10 mm, o cualquier composición laminada por encima de 12 mm).
        </p>

        <h2 id="edge-test">Compárelos en Paralelo: La Prueba del Canto Verde</h2>
        <p>
          La forma más rápida de distinguir el vidrio extraclaro del vidrio flotado transparente es la prueba del canto. Coloque ambas muestras en posición vertical sobre una superficie blanca, obsérvelas de lado bajo luz natural y compare el color de la luz que atraviesa el canto del vidrio. El vidrio flotado transparente muestra una progresión que va del verde pálido a 6 mm al verde botella a 19 mm. El vidrio extraclaro presenta un canto prácticamente incoloro a cualquier espesor, con solo un tenue tono frío en los sustratos más gruesos.
        </p>
        <p>
          El visor a continuación permite alternar entre espesores de 6 mm, 10 mm y 19 mm, y observar cómo varía el color del canto en cada caso. El caso de 10 mm es el que más confunde a los diseñadores de interiores que asumían que el vidrio transparente era suficientemente claro. El color del canto a 10 mm es inconfundiblemente verde bajo la iluminación de sala de exposición, y degrada visiblemente los expositores de joyería, cosmética y arte.
        </p>

        <EdgeColorViewer />

        <h2 id="iron-story">Por qué el Vidrio Transparente No es Realmente Transparente: La Historia del Óxido de Hierro</h2>
        <p>
          El vidrio sodo-cálcico está compuesto aproximadamente por un 72 % de sílice (SiO2), un 14 % de óxido de sodio (Na2O), un 10 % de óxido de calcio (CaO) y algunos puntos porcentuales de otros óxidos. Entre estos últimos se encuentra el óxido de hierro (Fe2O3), presente en el vidrio flotado transparente estándar en torno al 0,08–0,12 %. El hierro no se añade deliberadamente; entra como contaminante en la arena de sílice y otras materias primas.
        </p>
        <p>
          El óxido de hierro absorbe selectivamente en las bandas roja e infrarroja cercana del espectro visible. El ojo percibe esto como un desplazamiento hacia el verde. En una hoja delgada, el desplazamiento es sutil. En una hoja gruesa o en una composición laminada, el mayor recorrido de la luz magnifica la absorción y el verde se vuelve dominante en el canto.
        </p>
        <p>
          El vidrio extraclaro resuelve esto partiendo de arena de sílice purificada (contenido en hierro inferior al 0,02 %) y controlando las demás materias primas para mantener el Fe2O3 total por debajo del 0,015 %. El resultado es un sustrato con una transmitancia de luz visible entre 2 y 6 puntos porcentuales más alta, un IRC (Índice de Reproducción Cromática) casi perfecto y un canto prácticamente incoloro.
        </p>

        <TechNote type="note" title="Contenido de Fe2O3 de un vistazo">
          Vidrio flotado transparente estándar: 0,08–0,12 % de Fe2O3. Vidrio extraclaro flotado: menos del 0,015 % de Fe2O3. Vidrio ultraextraclaro (grado joyería): menos del 0,008 % de Fe2O3, disponible pero raramente necesario fuera de aplicaciones museísticas y científicas.
        </TechNote>

        <h2 id="transmittance">Transmisión Luminosa: La Diferencia Entre el 91% y el 83%</h2>
        <p>
          La transmitancia de luz visible (VLT (Transmitancia de Luz Visible)) es la especificación más citada en la comercialización del vidrio extraclaro. A 6 mm, el vidrio flotado transparente estándar ronda el 89 % y el vidrio extraclaro el 91 %. Esa diferencia de 2 puntos parece pequeña hasta que se añade espesor o una lámina intermedia. En una hoja monolítica de 10 mm, la diferencia se amplía a aproximadamente 4 puntos. En una composición laminada 6-1,52-6 con PVB (polivinil butiral) (12,5 mm en total), es de 5 puntos. En una UVA (Unidad de Vidrio Aislante) con vidrio de baja emisividad (Low-E) de capa blanda en la superficie 2, el recubrimiento Low-E domina y la diferencia se reduce de nuevo a unos 4 puntos.
        </p>
        <p>
          El comparador a continuación recorre tres composiciones representativas. Observe cómo el IRC (Índice de Reproducción Cromática) sigue el mismo patrón: el vidrio extraclaro mantiene un IRC cercano a 99 en todas las composiciones, razón por la cual los comercios de alto nivel y los museos lo especifican. En UVA (Unidad de Vidrio Aislante) de muro cortina con vidrio de baja emisividad (Low-E), la diferencia de IRC se reduce, pero sigue siendo perceptible para los diseñadores de iluminación interior que trabajan con colores críticos.
        </p>

        <LightTransmittanceComparator />

        <h2 id="where-low-iron">Dónde el Vidrio Extraclaro Justifica su Prima del 15 al 40%</h2>
        <p>El vidrio extraclaro es la especificación correcta en estos cuatro escenarios:</p>
        <ol>
          <li>
            <strong>Vidrio con canto visible.</strong> Vitrinas, expositores, marcos para museos, mostradores de joyería, vidrio spandrel pintado por detrás utilizado con el canto al frente, vidrio de suelo, paneles de observación para acuarios. Cualquier aplicación donde el espectador ve el espesor del vidrio, no solo su cara.
          </li>
          <li>
            <strong>Composiciones gruesas de vidrio laminado o UVA (Unidad de Vidrio Aislante).</strong> Cualquier laminado con espesor total superior a 15 mm, cualquier UVA (Unidad de Vidrio Aislante) con espesor total superior a 32 mm. El espesor compuesto de dos o tres hojas más las láminas intermedias amplifica el sesgo verdoso del vidrio transparente estándar.
          </li>
          <li>
            <strong>Expositores con requisitos críticos de color.</strong> Comercio minorista de lujo (bolsos, cosmética, relojería), galerías de arte, salas de exposición de automóviles de alta gama, alimentación premium (panaderías, pastelerías, carnicerías). Un IRC (Índice de Reproducción Cromática) inferior a 97 altera la percepción del color de los productos.
          </li>
          <li>
            <strong>Arquitectura en vidrio transparente.</strong> Escaparates totalmente acristalados, aletas de vidrio, escaleras de vidrio, acristalamiento cenital donde el vidrio se ve de canto desde el nivel de la calle. En estas construcciones, el vidrio extraclaro se percibe como un indicador de calidad; el vidrio transparente estándar se interpreta como una reducción de costes.
          </li>
        </ol>

        <InlineQuoteCTA variant="default" />

        <h2 id="where-clear">Dónde el Vidrio Flotado Transparente Sigue Siendo la Opción Correcta</h2>
        <p>
          La tendencia del sector se ha inclinado por especificar vidrio extraclaro de forma refleja. Para una fábrica activa que suministra a proyectos reales, consideramos que esto supone un despilfarro. El vidrio flotado transparente sigue siendo la opción lógica en los siguientes casos:
        </p>
        <ol>
          <li>
            <strong>Vidrio spandrel con recubrimiento posterior opaco.</strong> El espectador nunca ve a través del vidrio. El vidrio extraclaro es dinero malgastado.
          </li>
          <li>
            <strong>Muro cortina comercial estándar con UVA (Unidad de Vidrio Aislante) de vidrio de baja emisividad (Low-E).</strong> En hojas de 6 u 8 mm con recubrimiento de baja emisividad (Low-E), el recubrimiento domina el comportamiento óptico y la diferencia debida al contenido en hierro apenas es perceptible desde la acera.
          </li>
          <li>
            <strong>Vidrio lacado por detrás para salpicaderos de cocina o baño.</strong> La pintura se lee a través de la cara del vidrio; el color del canto asociado al hierro no es visible salvo que el instalador biselee el canto expuesto.
          </li>
          <li>
            <strong>Acristalamiento industrial o de naves de almacenamiento.</strong> Cuando el objetivo es admitir luz natural y cerrar frente a las condiciones climáticas, sin exigencias estéticas.
          </li>
          <li>
            <strong>Particiones interiores con vidrio templado de 10 o 12 mm.</strong> Si el detalle constructivo oculta el canto en un perfil de suelo o en un canal de techo, el canto verdoso no se percibe; el vidrio transparente estándar es entre un 20 y un 30 % más económico y ofrece un rendimiento idéntico.
          </li>
        </ol>

        <h2 id="cost">El Coste Diferencial Real: No Solo el Material</h2>
        <p>
          La prima del vidrio extraclaro en el substrato bruto es de aproximadamente un 30 a un 50 % para un espesor dado. En un panel terminado, esa prima se reduce porque los costes de procesado (templado, laminado, ensamblaje de UVA (Unidad de Vidrio Aislante), pulido de bordes, perforado y entallas) son iguales para ambos substratos. Una forma rápida de entenderlo: cuanto mayor sea el espesor del vidrio y más sencillo el procesado, más se acercará la prima del panel terminado a la del substrato bruto. Cuanto menor sea el espesor y más intensivo el procesado, más se diluirá la prima por los costes de proceso compartidos.
        </p>
        <p>
          Utilice la calculadora a continuación con el tamaño real de su panel, la cantidad, el espesor y el procesado para ver la diferencia en su proyecto. Las cifras son referencias FOB Wuhan para pedidos de Sincere Glass a finales de 2026; variarán con otros proveedores y otras condiciones de envío, pero las proporciones son estructurales.
        </p>

        <CostPremiumCalculatorV2 />

        <CostDisclaimer variant="default" />

        <LeadMagnetCTA variant="inline" articleSlug={SLUG} title="Comparación global de códigos de construcción para vidrio arquitectónico" description="Descargue nuestra guía de referencia de 11 páginas con los requisitos normativos de IBC/ASTM (EE. UU.), EN (UE), GB (China) y AS (Australia) para aplicaciones de vidrio templado, vidrio laminado, vidrio aislante y vidrio de baja emisividad (Low-E)." />

        <h2 id="procurement">Realidad de la Compra: MOQ, Plazo de Entrega y Niveles de Marca</h2>
        <p>
          La adquisición de vidrio extraclaro difiere del vidrio flotado transparente estándar en tres aspectos prácticos que afectan al calendario y al presupuesto.
        </p>
        <p>
          <strong>Niveles de marca.</strong> El mercado se divide en términos generales en tres bandas de precio. Vitro Starphire y Pilkington Optiwhite ocupan el nivel superior, con una prima del 60 al 80 % sobre el producto transparente equivalente, y se especifican habitualmente en proyectos emblemáticos de Norteamérica y Europa. Guardian UltraClear y NSG Pilkington Optiwhite se sitúan en un nivel intermedio, con una prima del 40 al 60 %. El vidrio extraclaro de origen chino (CSG, Xinyi, Taiwan Glass y fabricantes menores que adquieren su substrato bruto de estos laminadores) presenta una prima del 20 al 40 % para un rendimiento óptico equivalente. Las diferencias entre niveles en las fichas técnicas son medibles, pero pequeñas; es el encargo del proyecto el que determina qué nivel es justificable.
        </p>
        <p>
          <strong>MOQ (Pedido Mínimo) y plazo de entrega.</strong> El vidrio flotado transparente estándar está en stock prácticamente en todas partes. El substrato de vidrio extraclaro lo fabrican menos laminadores y menos fabricantes lo mantienen en inventario. Espere un MOQ (Pedido Mínimo) más elevado —normalmente un contenedor de 20 pies de paneles procesados, aproximadamente entre 350 y 400 m² de 10 mm— y un plazo de entrega de 1 a 2 semanas más largo que el del vidrio transparente estándar. Para tamaños jumbo que superen el límite de nuestro horno de 3,3 m × 15 m, el incremento en el plazo de entrega es aún mayor.
        </p>
        <p>
          <strong>Verificación.</strong> Dado que la diferencia de precio entre el vidrio extraclaro y el transparente estándar oscila entre el 15 y el 40 %, la tentación de realizar sustituciones es real. Las fábricas de confianza —incluida la nuestra— proporcionan a petición el certificado de ensayo de fábrica (MTC) del substrato bruto, con el contenido de Fe₂O₃ indicado. En proyectos de alto valor, el equipo de proyecto debería exigir la presentación del certificado de ensayo de fábrica (MTC) como condición para la autorización del envío y conservar paneles de muestra como referencia para comparación.
        </p>

        <section className="my-10 overflow-x-auto">
          <table className="w-full border-collapse text-sm" aria-label="Comparativa de adquisición: vidrio extraclaro frente a vidrio flotado transparente estándar">
            <caption className="mb-3 text-left text-xs italic text-slate-500">
              Comparación de compra: vidrio extraclaro vs vidrio flotado transparente estándar para un pedido típico de 10 mm de vidrio templado. FOB Wuhan, Q3-Q4 2026. Datos verificados: 2026-11.
            </caption>
            <thead>
              <tr className="border-b-2 border-slate-300 text-left">
                <th scope="col" className="py-2 pr-4">Attribute</th>
                <th scope="col" className="py-2 pr-4">Vidrio Flotado Transparente Estándar</th>
                <th scope="col" className="py-2">Vidrio Extraclaro</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200">
                <th scope="row" className="py-2 pr-4 text-left font-medium text-slate-700">Diferencial de precio del sustrato base</th>
                <td className="py-2 pr-4">Baseline</td>
                <td className="py-2">+30 a 50%</td>
              </tr>
              <tr className="border-b border-slate-200">
                <th scope="row" className="py-2 pr-4 text-left font-medium text-slate-700">Prima del panel terminado (típica)</th>
                <td className="py-2 pr-4">Baseline</td>
                <td className="py-2">+15 a 40%</td>
              </tr>
              <tr className="border-b border-slate-200">
                <th scope="row" className="py-2 pr-4 text-left font-medium text-slate-700">MOQ (Pedido Mínimo) práctico (procesado)</th>
                <td className="py-2 pr-4">1 palet (aproximadamente 20 m²)</td>
                <td className="py-2">1 contenedor de 20 pies (aproximadamente 350 m² de 10 mm)</td>
              </tr>
              <tr className="border-b border-slate-200">
                <th scope="row" className="py-2 pr-4 text-left font-medium text-slate-700">Plazo de entrega (procesado)</th>
                <td className="py-2 pr-4">3 a 4 semanas</td>
                <td className="py-2">4 a 6 semanas</td>
              </tr>
              <tr className="border-b border-slate-200">
                <th scope="row" className="py-2 pr-4 text-left font-medium text-slate-700">Disponibilidad de panel jumbo</th>
                <td className="py-2 pr-4">Hasta 3,3 m x 15 m</td>
                <td className="py-2">Hasta 3,3 m x 15 m (plazo de entrega más largo)</td>
              </tr>
              <tr>
                <th scope="row" className="py-2 pr-4 text-left font-medium text-slate-700">Método de verificación</th>
                <td className="py-2 pr-4">Generalmente no requerido</td>
                <td className="py-2">Solicitar MTR; especificar la medición de VLT (Transmitancia de Luz Visible) según EN 410 como condición de liberación</td>
              </tr>
            </tbody>
          </table>
        </section>

        <h2 id="faq">Preguntas Frecuentes</h2>
        {/* RECIP-W3-V1:a25-to-31 */}
        <aside className="my-8 rounded-2xl border border-sky-200 bg-sky-50 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-sky-800">Guía de productos relacionados</div>
          <p className="mt-2 text-sm text-slate-700">
            ¿Necesita el vidrio extraclaro templado para una mampara de ducha, barandilla de vidrio o suelo? Nuestra guía de especificaciones cubre la templabilidad, el HST (ensayo Heat Soak) y el sobrecoste real.
          </p>
          <a href="/blog/low-iron-tempered-glass" className="mt-3 inline-block text-sm font-semibold text-sky-900 underline">
            Leer: Guía de Especificaciones de Vidrio Extraclaro Templado →
          </a>
        </aside>
        {/* SG-RECIP-W3-13-V1 */}
        <p>
          ¿Ya tiene claro que necesita vidrio extraclaro y ahora está eligiendo marca? Compare{" "}
          <a href="/blog/starphire-vs-low-iron">Starphire frente a otras opciones de vidrio extraclaro</a>.
        </p>
        {/* SG-ART34-RECIP-V1 */}
        <div className="my-8 rounded-xl border border-[#DAA745]/30 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">
          <strong>¿Está planificando el presupuesto de un proyecto con zonas mixtas?</strong> Consulte nuestra <a href="/blog/low-iron-glass-cost" className="text-[#DAA745] underline">guía de precios de fábrica y presupuesto por zonas para vidrio extraclaro</a> para reducir el incremento por sustrato entre un 45 % y un 65 %.
        </div>

        {/* SG-LOW-IRON-PROD-LINK-V1 */}
        <div className="my-8 rounded-xl border border-[#DAA745]/35 bg-[#3A4250]/15 p-5 text-sm text-[#F2F0ED]">
          <strong>¿Ha decidido optar por vidrio extraclaro en lugar del vidrio flotado transparente estándar?</strong> Explore nuestra <a href="/products/low-iron-glass" className="text-[#DAA745] underline">fabricación personalizada de vidrio extraclaro en espesores de 4 a 19 mm</a> incluyendo comparativas interactivas de color de canto y cotizaciones directas FOB Wuhan.
        </div>

        <FAQ items={faqItems} />

        <section className="my-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h3 className="mb-3 text-base font-semibold text-slate-900">Continúe leyendo en el clúster de Vidrio Extraclaro</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/blog/low-iron-glass-complete-guide" className="text-amber-700 hover:underline">
                Vidrio Extraclaro: La Guía Completa (Pilar)
              </a>
              <span className="text-slate-500"> - qué es, dónde se utiliza, cuándo especificarlo</span>
            </li>
            <li>
              <a href="/blog/architectural-glass-types-guide" className="text-amber-700 hover:underline">
                Tipos de Vidrio Arquitectónico: Guía para Compradores
              </a>
              <span className="text-slate-500"> - cinco familias, nueve productos, un marco de decisión</span>
            </li>
            <li>
              <a href="/blog/architectural-glass-china-buyer-guide" className="text-amber-700 hover:underline">
                Abastecimiento de Vidrio Arquitectónico desde China
              </a>
              <span className="text-slate-500"> - niveles de proveedores, MOQ (Pedido Mínimo), control de calidad, envío</span>
            </li>
          </ul>
        </section>

        <RelatedProductsCards slugs={["low-iron-glass", "laminated-glass", "tempered-glass", "insulated-glass"]} heading="Productos comúnmente especificados con sustrato de vidrio extraclaro" />
      </BlogArticleLayout>
    </>;
}