import type { Metadata } from "next";
import Link from "next/link";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import FAQ from "@/_i18n/es/components/blog/blocks/FAQ";
import TechNote from "@/_i18n/es/components/blog/blocks/TechNote";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import LowIronThicknessSelector from "@/_i18n/es/components/blog/article-36/LowIronThicknessSelector";
import LowIronOpticalDecayChart from "@/_i18n/es/components/blog/article-36/LowIronOpticalDecayChart";
import LowIronThicknessToleranceMatrix from "@/_i18n/es/components/blog/article-36/LowIronThicknessToleranceMatrix";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
const SLUG = "low-iron-glass-thickness";
const article = blogArticles.find(a => a.slug === SLUG)!;
export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`, "es")
};
const toc: TOCItem[] = [{
  id: "optical-decay-by-thickness",
  text: "Por Qué el Espesor Modifica la Diferencia de Claridad (Ley de Beer-Lambert)",
  level: 2
}, {
  id: "thickness-by-thickness-guide",
  text: "Desglose de 4mm, 5mm, 6mm, 8mm, 10mm, 12mm, 15mm y 19mm",
  level: 2
}, {
  id: "interactive-thickness-selector",
  text: "Calculadora Interactiva de Espesor y Peso para Vidrio Extraclaro",
  level: 2
}, {
  id: "wuhan-factory-envelope",
  text: "Stock en Fábrica Wuhan, Tolerancias y Límites de Vidrio Jumbo",
  level: 2
}, {
  id: "monolithic-vs-laminated",
  text: "Cuándo Dividir el Espesor en Vidrio Extraclaro Laminado",
  level: 2
}, {
  id: "thickness-cost-impact",
  text: "Cómo el Espesor Influye en el Precio y el Plazo de Entrega",
  level: 2
}, {
  id: "faq",
  text: "Preguntas Técnicas Frecuentes: Selección de Espesor en Vidrio Extraclaro",
  level: 2
}];
const faqItems = [{
  q: "What thicknesses does low iron glass come in for architectural projects?",
  a: "Architectural low iron float glass is produced in standard nominal thicknesses of 4mm, 5mm, 6mm, 8mm, 10mm, 12mm, 15mm, and 19mm (3/16 in to 3/4 in). In our Wuhan facility, 6mm, 8mm, 10mm, and 12mm are kept on the floor for 100 m2 MOQ orders, while 4mm, 5mm, 15mm, and 19mm are drawn to batch order."
}, {
  q: "Is 6mm low iron glass thick enough for commercial windows and insulated glass units?",
  a: "Yes. 6mm low iron glass (15.0 kg/m2, ~91.2% VLT) is the global commercial baseline for double-glazed IGUs (such as 6T+12Ar+6T) and white back-painted spandrels. Projects only need to step up to 8mm or 10mm lites when individual panel height exceeds 2.8 meters or design wind pressure exceeds 2.0 kPa."
}, {
  q: "Should I choose 10mm or 12mm low iron glass for a frameless shower door or office partition?",
  a: "10mm low iron tempered glass (25.0 kg/m2) is the standard choice for frameless shower doors up to 850mm wide and office partitions up to 2,700mm tall. Step up to 12mm (30.0 kg/m2) for oversized pivot doors, tall 2.7m-3.2m partitions, or unsupported retail storefronts where extra flexural rigidity is required."
}, {
  q: "At what thickness does low iron glass become visibly necessary over standard clear glass?",
  a: "At 10mm and thicker, the visual difference becomes unmistakable because ferric oxide absorption compounds exponentially with thickness. Standard 10mm clear drops to 86.0% VLT with a distinct bottle-green edge, whereas 10mm low iron holds 90.4% VLT with a crystal-neutral edge. At 4mm-6mm, low iron is mainly justified for pure-white back-painted glass or multi-pane laminated assemblies."
}, {
  q: "Does low iron glass have the same structural strength as standard clear glass of the same thickness?",
  a: "Yes. Reducing Fe2O3 from ~0.11% to below 0.01% alters optical absorption, not mechanical modulus. Annealed and tempered low iron glass share identical density (2.5 kg/m2/mm), Young's modulus (70 GPa), and bending strength ratings under ASTM C1048-18 and EN 12150-1."
}, {
  q: "What is the maximum panel size Sincere Glass can temper in 12mm, 15mm, and 19mm low iron glass?",
  a: "In our 20,000 m2 Wuhan facility, our horizontal tempering furnaces and laminating autoclaves process 12mm, 15mm, and 19mm low iron jumbo panels up to 3,300 mm x 15,000 mm, subject to raw jumbo float sheet availability and export container loading constraints."
}];
export default function Page() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}

      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["El vidrio extraclaro tiene idéntica resistencia estructural y peso (2,5 kg/m²/mm) que el vidrio flotado transparente estándar; el espesor se elige según el vano, la carga de viento o de uso y los límites del herraje, y se opta por el vidrio extraclaro para evitar la desviación verdosa.", "Los espesores de 4mm y 5mm son adecuados para salpicaderos, mobiliario y pequeños DVH (Vidrio Insulado) residenciales; 6mm es la referencia para DVH (Vidrio Insulado) comerciales y vidrio spandrel blanco; 10mm y 12mm predominan en mamparas de ducha sin marco, divisiones y escaparates; 15mm y 19mm se destinan a vestíbulos con vidrio jumbo y aletas estructurales.", "El beneficio óptico escala de forma exponencial con el espesor: el vidrio extraclaro gana solo +1,5% de VLT (Transmitancia de Luz Visible) a 4mm, sube a +4,4% a 10mm y alcanza +9,4% de VLT a 19mm.", "En nuestra fábrica de 20.000 m² en Wuhan, los espesores de 6mm, 8mm, 10mm y 12mm en vidrio extraclaro se mantienen en stock (MOQ (Pedido Mínimo) de 100 m², plazo de entrega de 15-20 días hábiles), mientras que los de 4mm, 5mm, 15mm y 19mm requieren programación por lotes con el laminador de vidrio flotado (MOQ de 200-500 m²).", "Para barandillas de vidrio y acristalamiento cenital bajo la norma IBC (Código Internacional de Construcción) 2024 Sec. 2407 o EN 12600, sustituya el vidrio monolítico de gran espesor por vidrio laminado extraclaro (por ejemplo, 8+1,52 SGP (SentryGlas Plus)+8mm en lugar de 15mm monolítico) para mantener la retención posterior a la rotura."]} />

        <div className="my-8 rounded-xl border-l-4 border-[#DAA745] bg-[#3A4250]/20 p-5">
          <p className="text-sm text-[#F2F0ED] leading-relaxed m-0">
            <strong>Regla Directa de Espesor:</strong> La selección del espesor del vidrio extraclaro sigue una
            sencilla escala de cuatro niveles: especifique <strong>4mm-5mm</strong> para salpicaderos interiores y DVH (Vidrio Insulado) residenciales compactos, <strong>6mm-8mm</strong> para DVH (Vidrio Insulado) de muro cortina comercial y vidrio spandrel blanco con frita cerámica, <strong>10mm-12mm</strong> para mamparas de ducha sin marco,
            particiones de oficina y escaparates comerciales, y <strong>15mm-19mm</strong> (o laminados SGP (SentryGlas Plus) multicapa) para paredes de vestíbulo jumbo y aletas estructurales de vidrio.
          </p>
        </div>

        <p>
          Los especificadores que buscan vidrio extraclaro de 4mm, 5mm, 6mm o 10mm{" "}
          <Link href="/products/low-iron-glass" className="text-[#DAA745] underline">
            vidrio arquitectónico extraclaro
          </Link>{" "}
          se enfrentan a dos decisiones vinculadas: qué espesor debe tener la hoja para satisfacer los requisitos estructurales de deflexión y las normativas de seguridad, y si ese espesor justifica realmente la prima del sustrato extraclaro. Dado que el óxido de hierro absorbe la luz exponencialmente a medida que aumenta el espesor del vidrio, un cambio de espesor de apenas 4 milímetros puede transformar un tinte apenas perceptible en una franja verde oscura que desencadena el rechazo en la lista de control arquitectónico.
        </p>

        <p>
          Esta guía de especificaciones compara cada espesor comercial de vidrio extraclaro, de 4 mm a 19 mm, con la retención de VLT (Transmitancia de Luz Visible), el peso por metro cuadrado, las tolerancias de espesor según{" "}
          <strong>GB 11614-2022</strong>, <strong>ASTM C1036-21</strong>, y{" "}
          <strong>EN 572-2:2012</strong>, y la disponibilidad real en stock dentro de nuestra fábrica de procesamiento en Wuhan de 20,000 m². Para una visión general más amplia sobre la química óptica y el comportamiento del edificio completo, consulte nuestro{" "}
          <Link href="/blog/low-iron-glass-complete-guide" className="text-[#DAA745] underline">
            guía completa de especificación de vidrio extraclaro
          </Link>
          .
        </p>

        <h2 id="optical-decay-by-thickness">
          Por Qué el Espesor Modifica la Diferencia de Claridad (Ley de Beer-Lambert)
        </h2>

        <p>
          La pérdida de luz visible en el vidrio flotado se rige por la ley de absorción de Beer-Lambert: a medida que la luz atraviesa un vidrio más grueso, los iones de hierro ferroso (Fe2+) absorben exponencialmente las longitudes de onda del espectro rojo. El vidrio flotado transparente estándar contiene aproximadamente un 0,11% de Fe2O3 en peso; por ello, duplicar el espesor de 6 mm a 12 mm reduce el VLT (Transmitancia de Luz Visible) del 89,0% al 84,5% y acentúa el tono verde botella en el canto pulido. El vidrio flotado extraclaro mantiene el Fe2O3 por debajo del 0,01%, conservando un VLT del 89,9% a 12 mm y del 88,4% a 19 mm (frente al 79,0% del vidrio transparente estándar de 19 mm).
        </p>

        <p>
          <strong>Cómo funciona el gráfico de decaimiento óptico:</strong>{"Haga clic en cualquier nodo de espesor, de 4 mm a 19 mm, en la curva SVG que aparece a continuación para comparar la Transmitancia de Luz Visible (ISO 9050 / EN 410), muestras de color de canto pulido simuladas y el veredicto del especificador para vidrio extraclaro (<0,01% de Fe2O3) frente a vidrio transparente estándar (~0,11% de Fe2O3)."}</p>

        <LowIronOpticalDecayChart />

        <p>
          Esta curva exponencial explica por qué los 10 mm constituyen el punto de inflexión comercial. Si aún está decidiendo entre vidrio extraclaro y vidrio flotado estándar en espesores más delgados, consulte nuestra prueba comparativa de cantos en{" "}
          <Link href="/blog/low-iron-glass-vs-clear-glass" className="text-[#DAA745] underline">
            vidrio extraclaro frente a vidrio flotado transparente estándar
          </Link>
          .
        </p>

        <h2 id="thickness-by-thickness-guide">
          Desglose de 4mm, 5mm, 6mm, 8mm, 10mm, 12mm, 15mm y 19mm
        </h2>

        <p>
          El espesor nominal determina tanto la rigidez estructural (la rigidez a flexión escala con el cubo del espesor, t³) como la velocidad de suministro en fábrica. A continuación se presenta el rango de ingeniería exacto para cada nivel de espesor estándar.
        </p>

        <div className="my-8 overflow-x-auto">
          <table className="w-full border-collapse text-sm" aria-label="Matriz de especificaciones de espesor de vidrio extraclaro de 4 mm a 19 mm, que incluye VLT (Transmitancia de Luz Visible), peso, tolerancias y aplicaciones típicas; datos verificados el 2026-11-25">
            <caption className="text-left text-xs text-[#8B95A5] mb-2">
              Tabla 1: Matriz completa de selección de espesor de vidrio extraclaro (4 mm–19 mm, ISO 9050 / ASTM C1036-21 / EN 572-2:2012). Datos verificados: 2026-11-25.
            </caption>
            <thead>
              <tr className="border-b border-[#3A4250]/60 text-left text-xs uppercase tracking-wider text-[#DAA745]">
                <th scope="col" className="py-3 pr-3">Thickness</th>
                <th scope="col" className="py-3 px-3">Equiv. imperial</th>
                <th scope="col" className="py-3 px-3">Peso (kg/m²)</th>
                <th scope="col" className="py-3 px-3">VLT (Transmitancia de Luz Visible) (Extraclaro vs. Transparente)</th>
                <th scope="col" className="py-3 px-3">Configuración típica</th>
                <th scope="col" className="py-3 pl-3">Aplicaciones más adecuadas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3A4250]/30 text-[#F2F0ED]">
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">4 mm</th>
                <td className="py-3 px-3 font-mono">5/32 in</td>
                <td className="py-3 px-3 font-mono">10.0</td>
                <td className="py-3 px-3 font-mono">91.5% vs 90.0% (+1.5%)</td>
                <td className="py-3 px-3">Recocido / Templado / Pintado por detrás</td>
                <td className="py-3 pl-3">Salpicaderos de cocina blancos, vitrinas, cubiertas solares</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">5 mm</th>
                <td className="py-3 px-3 font-mono">3/16 in</td>
                <td className="py-3 px-3 font-mono">12.5</td>
                <td className="py-3 px-3 font-mono">91.3% vs 89.5% (+1.8%)</td>
                <td className="py-3 px-3">5T+9A+5T DVH (Vidrio Insulado) / 5+5 vidrio laminado</td>
                <td className="py-3 pl-3">Ventanas residenciales, puertas de armario, estantes interiores pequeños</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">6 mm</th>
                <td className="py-3 px-3 font-mono">1/4 in</td>
                <td className="py-3 px-3 font-mono">15.0</td>
                <td className="py-3 px-3 font-mono">91.2% vs 89.0% (+2.2%)</td>
                <td className="py-3 px-3">6T+12Ar+6T DVH (Vidrio Insulado) / Frita cerámica blanca</td>
                <td className="py-3 pl-3">Fachadas comerciales, vidrios spandrel blancos, claraboyas laminadas 6+6</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">8 mm</th>
                <td className="py-3 px-3 font-mono">5/16 in</td>
                <td className="py-3 px-3 font-mono">20.0</td>
                <td className="py-3 px-3 font-mono">90.8% vs 87.5% (+3.3%)</td>
                <td className="py-3 px-3">8T+12Ar+8T DVH (Vidrio Insulado) / 8+1.52+8 Lam.</td>
                <td className="py-3 pl-3">DVH (Vidrio Insulado) para alta carga de viento, mamparas de ducha semisin marco, laminados para barandilla de vidrio</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">10 mm</th>
                <td className="py-3 px-3 font-mono">3/8 in</td>
                <td className="py-3 px-3 font-mono">25.0</td>
                <td className="py-3 px-3 font-mono">90.4% vs 86.0% (+4.4%)</td>
                <td className="py-3 px-3">Templado monolítico / 10+10 SGP (SentryGlas Plus)</td>
                <td className="py-3 pl-3">Puertas de mampara de ducha sin marco, particiones de oficina, puertas interiores</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">12 mm</th>
                <td className="py-3 px-3 font-mono">1/2 in</td>
                <td className="py-3 px-3 font-mono">30.0</td>
                <td className="py-3 px-3 font-mono">89.9% vs 84.5% (+5.4%)</td>
                <td className="py-3 px-3">Templado monolítico / 12+12 SGP (SentryGlas Plus)</td>
                <td className="py-3 pl-3">Escaparates de lujo, particiones sin marco de gran altura, puertas de gran peso</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">15 mm</th>
                <td className="py-3 px-3 font-mono">5/8 in</td>
                <td className="py-3 px-3 font-mono">37.5</td>
                <td className="py-3 px-3 font-mono">89.2% vs 82.0% (+7.2%)</td>
                <td className="py-3 px-3">Vidrio templado jumbo + HST (ensayo Heat Soak) (EN 14179)</td>
                <td className="py-3 pl-3">Muros de vestíbulo en planta baja, escaparates exentos, aletas de vidrio</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">19 mm</th>
                <td className="py-3 px-3 font-mono">3/4 in</td>
                <td className="py-3 px-3 font-mono">47.5</td>
                <td className="py-3 px-3 font-mono">88.4% vs 79.0% (+9.4%)</td>
                <td className="py-3 px-3">Vidrio Jumbo Templado + HST / Estructural</td>
                <td className="py-3 pl-3">Aletas de vidrio monumentales, muros estructurales, grandes acuarios</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Vidrio Extraclaro de 4mm y 5mm: Sustratos Delgados para Aplicaciones con Exigencias Cromáticas</h3>
        <p>
          El vidrio extraclaro de 4mm y 5mm ofrece únicamente una ganancia de VLT (Transmitancia de Luz Visible) de +1,5% a +1,8% respecto al vidrio flotado transparente estándar, por lo que rara vez se especifica únicamente por su estética en cantos. Su función arquitectónica principal es eliminar la desviación de color verde en vidrio esmaltado de fondo pintado en blanco puro (RAL 9003 / 9010),{" "}
          <Link href="/products/enameled-glass" className="text-[#DAA745] underline">
            vidrio esmaltado con frita cerámica
          </Link>{" "}
          y residencial{" "}
          <Link href="/products/insulated-glass" className="text-[#DAA745] underline">
            unidades de vidrio insulado (DVH)
          </Link>{" "}
          inferior a 1,8 m². En nuestros hornos de templado de Wuhan, el vidrio extraclaro de 4mm requiere un control más preciso de la presión del aire de enfriamiento rápido para mantenerse dentro de los límites de alabeo establecidos por ASTM C1048-18 (alabeo máximo global de 0,3%), por lo que limitamos las dimensiones del panel de vidrio templado de 4mm a 2.400 x 3.300 mm.
        </p>

        <h3>Vidrio Extraclaro de 6mm y 8mm: Los Estándares de la Fachada Comercial</h3>
        <p>
          El vidrio extraclaro de 6mm es el espesor de vidrio extraclaro de mayor volumen en stock en las fábricas de vidrio flotado chinas de primer nivel (CSG, Xinyi, Taiwan Glass). Es el espesor de hoja predeterminado para los DVH (Vidrio Insulado) comerciales de doble acristalamiento (DVH) (<code>6T + 12Ar + 6T</code>), vidrio spandrel exterior blanco, y laminados arquitectónicos de dos hojas (<code>6 + 1,52 PVB (polivinil butiral) + 6</code>{"). Pase de 6mm a 8mm cuando los paneles de muro cortina superen los 2.800 mm de altura, se encuentren en zonas costeras de alta carga de viento (>2,0 kPa), o requieran un mayor aislamiento acústico."}</p>

        <h3>Vidrio Extraclaro de 10mm y 12mm: Estándares para la Arquitectura sin Marco</h3>
        <p>
          10mm y 12mm son los espesores donde el vidrio extraclaro{" "}
          <Link href="/products/tempered-glass" className="text-[#DAA745] underline">
            vidrio templado de seguridad
          </Link>{" "}
          ofrece su mayor retorno visual de inversión. En cantos planos pulidos expuestos visibles a menos de 1,5 metros, el vidrio transparente estándar de 10mm muestra un perímetro verde oscuro que contrasta con el mármol blanco o la ferretería de latón cepillado. Especifique 10mm para{" "}
          <Link href="/blog/low-iron-glass-shower-door" className="text-[#DAA745] underline">
            mamparas de ducha sin marco de vidrio extraclaro
          </Link>{" "}
          (hasta 850mm de ancho de hoja, ~48 kg para una hoja de 2.100 x 900 mm) y particiones interiores de menos de 2,7 metros; pase a 12mm para puertas pivotantes más anchas, paredes de oficina de altura total entre 2,7m y 3,2m, y escaparates de comercio de lujo. Consulte las tolerancias detalladas de templado y las reglas de corte CNC en nuestra{" "}
          <Link href="/blog/low-iron-tempered-glass" className="text-[#DAA745] underline">
            guía de especificación de vidrio extraclaro templado
          </Link>
          .
        </p>

        <h3>Vidrio Extraclaro de 15mm y 19mm: Vestíbulos Jumbo y Aletas Estructurales</h3>
        <p>
          A 15mm (37,5 kg/m²) y 19mm (47,5 kg/m²), el vidrio transparente estándar absorbe tanta luz visible que los paneles presentan un tono verde esmeralda marcado incluso en visión frontal. El vidrio extraclaro restituye ~89% de VLT (Transmitancia de Luz Visible) y cantos de blanco nítido para paredes de vestíbulos de gran altura y aletas estructurales en voladizo. Dado que el vidrio templado de mayor espesor acumula mayor energía térmica almacenada, combine siempre los paneles exteriores o en cubierta de 15mm y 19mm con <strong>EN 14179-1:2016</strong> ensayo de choque térmico (HST) para detectar y descartar inclusiones de sulfuro de níquel (NiS).
        </p>

        <h2 id="interactive-thickness-selector">
          Calculadora Interactiva de Espesor y Peso para Vidrio Extraclaro
        </h2>

        <p>
          <strong>Cómo funciona el selector de espesor:</strong> Seleccione una de las siete aplicaciones arquitectónicas, introduzca la altura del panel (800–4.500 mm) y el ancho (500–3.000 mm), y active el interruptor de carga alta si su proyecto está expuesto a una presión de viento superior a 2,0 kPa o a cargas de aglomeración elevadas. La calculadora devuelve el espesor nominal recomendado (4–19 mm), el peso unitario de la hoja simple (2,5 kg/m²/mm), el peso total del panel en kilogramos, los códigos de edificación aplicables y el estado del stock en planta en Wuhan, y cumplimenta previamente su solicitud de cotización de fábrica.
        </p>

        <LowIronThicknessSelector />

        <h2 id="wuhan-factory-envelope">
          Stock en Fábrica Wuhan, Tolerancias y Límites de Vidrio Jumbo
        </h2>

        <p>
          La disponibilidad de espesores afecta directamente tanto al MOQ (Pedido Mínimo) como al plazo de entrega del proyecto. En nuestras instalaciones de 20,000 m2 en Wuhan operamos 4 líneas de corte inteligentes, 4 líneas de pulido de bordes, 2 hornos de templado (máx. 3.3m x 15m), 2 autoclaves de laminado de alta presión (máx. 3.3m x 15m) y 2 líneas de vidrio insulado. Mantener en nuestros estantes de almacén vidrio flotado extraclaro chino de primer nivel de 6mm, 8mm, 10mm y 12mm nos permite aceptar pedidos de 100 m2 con plazos de entrega de 15-20 días hábiles. Las producciones de menor espesor (4mm/5mm) y de vidrio jumbo grueso (15mm/19mm) se solicitan directamente a las fábricas de vidrio flotado una vez confirmado el depósito.
        </p>

        <p>
          <strong>Cómo funciona la matriz de envolvente de fábrica:</strong> Alterne entre Monolítico (4mm–19mm) y Equivalentes Laminados de Vidrio Extraclaro (de 5+5mm hasta 10+10mm) para consultar el peso exacto, las tolerancias de espesor según GB 11614-2022 / EN 572-2:2012, las dimensiones máximas de templado en nuestras líneas de Wuhan y los umbrales de MOQ de stock en planta.
        </p>

        <LowIronThicknessToleranceMatrix />

        <TechNote type="note" title="La Tolerancia de Espesor es Determinante para la Ferretería sin Marco">
          <p>
            Under <strong>ASTM C1036-21</strong> and <strong>EN 572-2:2012</strong>, nominal 10mm
            y 12mm de vidrio flotado tiene una tolerancia de espesor de +/-0,3 mm (lo que significa que una hoja de 12mm puede medir legalmente entre 11,7mm y 12,3mm), mientras que el vidrio de 19mm tiene hasta +/-1,0 mm. Verifique siempre el rango de junta de fijación y la holgura del canal en U antes de bloquear los planos de taller de 15mm o 19mm. Para los cálculos de resistencia a cargas en Norteamérica según los distintos espesores, consulte{" "}
            <a href="https://www.astm.org/e1300-16.html" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline">
              ASTM E1300-16
            </a>{" "}
            y el{" "}
            <a href="https://www.glass.org/" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline">
              National Glass Association (NGA)
            </a>
            .
          </p>
        </TechNote>

        <h2 id="monolithic-vs-laminated">
          Cuándo Dividir el Espesor en Vidrio Extraclaro Laminado
        </h2>

        <p>
          Un error de especificación frecuente es solicitar vidrio templado extraclaro monolítico de 15mm o 19mm para una barandilla de vidrio, claraboya o escaparate de gran altura donde los códigos de construcción exigen retención del vidrio tras la rotura. Según <strong>IBC (Código Internacional de Construcción) 2024 Sec 2407.1.2</strong>, el vidrio templado monolítico ya no
          está permitido en protecciones en voladizo a menos que se instale un pasamanos superior que permanezca intacto si una hoja se rompe.
        </p>

        <p>
          Sustituir una sola hoja gruesa por dos hojas más delgadas de vidrio extraclaro unidas mediante una lámina intermedia de PVB (polivinil butiral) cristalino o SentryGlas (SGP (SentryGlas Plus)) en{" "}
          <Link href="/products/laminated-glass" className="text-[#DAA745] underline">
            vidrio laminado extraclaro
          </Link>{" "}
          resuelve tres problemas simultáneamente:
        </p>

        <ul>
          <li>
            <strong>Cumplimiento Normativo y Retención tras la Rotura:</strong> An <code>8T + 1,52 SGP (SentryGlas Plus) + 8T</code>{" "}
            (espesor total 17,52mm) logra una mayor rigidez estructural post-rotura que el vidrio monolítico de 15mm, al tiempo que retiene los fragmentos en su lugar ante un impacto.
          </li>
          <li>
            <strong>Mayor Disponibilidad en Stock:</strong> Dado que el vidrio flotado extraclaro de 6mm, 8mm y 10mm se mantiene en stock en Wuhan, la fabricación de <code>8+8</code> or <code>10+10</code> paneles laminados
            suele superar en plazo de entrega la espera de campaña de laminación para placas jumbo monolíticas de 19mm.
          </li>
          <li>
            <strong>Mejora Acústica:</strong> Dividir el monolítico de 12mm en <code>6+1.52 PVB (polivinil butiral)+6</code>{" "}
            eleva la Clase de Transmisión Sonora de ~STC 34 a STC 38-40 sin añadir tinte verde en el canto
            cuando ambas hojas utilizan substrato de vidrio extraclaro.
          </li>
        </ul>

        <LeadMagnetCTA variant="inline" articleSlug="low-iron-glass-thickness" title="PDF Gratuito: Comparativa Global de Códigos de Construcción para Vidrio Arquitectónico" description="Verifique el espesor mínimo de vidrio, los requisitos de laminado en barandillas y las clases de seguridad ante impactos en la normativa estadounidense IBC (Código Internacional de Construcción), europea EN, china GB y australiana AS." />

        <h2 id="thickness-cost-impact">Cómo el Espesor Influye en el Precio y el Plazo de Entrega</h2>

        <p>
          El precio del vidrio extraclaro no escala de forma lineal con los milímetros. Pasar de 6mm a 10mm
          incrementa el precio FOB Wuhan del vidrio templado aproximadamente en proporción al peso del vidrio (+60% a +75% por
          m²), mientras que el salto de 12mm a 15mm o 19mm genera un incremento escalonado más pronunciado debido
          a velocidades de extracción más lentas en el horno de flotado y campañas de fábrica de menor volumen. Para tarifas unitarias exactas FOB Wuhan 2026 en espesores de 6mm a 19mm, consulte nuestra{" "}
          <Link href="/blog/low-iron-glass-cost" className="text-[#DAA745] underline">
            desglose de costes de vidrio extraclaro 2026
          </Link>
          , y revise las verificaciones de auditoría de certificados de fábrica en nuestra{" "}
          <Link href="/blog/low-iron-glass-suppliers" className="text-[#DAA745] underline">
            lista de verificación para compradores de proveedores de vidrio extraclaro
          </Link>
          .
        </p>

        <CostDisclaimer variant="default" />

        <InlineQuoteCTA variant="dark" />

        <h2 id="faq">Preguntas Técnicas Frecuentes: Selección de Espesor en Vidrio Extraclaro</h2>
        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:blog-to-tool */}
        <div className="not-prose my-8 rounded-xl border border-[#DAA745]/40 bg-[#1C1F26] p-6 text-[#F2F0ED] shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1.5">Herramienta de ingeniería interactiva</div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#F2F0ED] m-0">Verifique la luz máxima para el espesor de vidrio extraclaro elegido</h3>
              <p className="mt-1.5 text-sm text-[#8B95A5] leading-relaxed m-0">Contraste el tamaño de su panel de vidrio extraclaro de 6mm a 19mm con los límites reales del horno de templado y las reglas de relación de aspecto.</p>
            </div>
            <Link href="/tools/glass-max-panel-size-calculator" className="shrink-0 inline-flex items-center justify-center rounded-lg bg-[#DAA745] px-5 py-2.5 text-sm font-semibold text-[#1C1F26] hover:bg-[#e5b85c] transition-colors no-underline">
              Ejecutar calculadora de tamaño máximo de panel →
            </Link>
          </div>
        </div>

        <FAQ items={faqItems} title="" />

        <RelatedProductsCards slugs={["low-iron-glass", "tempered-glass", "laminated-glass", "insulated-glass"]} heading="Líneas arquitectónicas de Sincere Glass disponibles en vidrio extraclaro de 4 a 19mm" />

        <LeadMagnetCTA variant="footer" articleSlug="low-iron-glass-thickness" />
      </BlogArticleLayout>
    </>;
}