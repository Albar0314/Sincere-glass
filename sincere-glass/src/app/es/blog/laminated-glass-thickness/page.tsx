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
import LaminatedThicknessCalculator from "@/_i18n/es/components/blog/article-39/LaminatedThicknessCalculator";
import PvbVsEvaVsSgpMatrix from "@/_i18n/es/components/blog/article-39/PvbVsEvaVsSgpMatrix";
import EffectiveThicknessDeflectionChart from "@/_i18n/es/components/blog/article-39/EffectiveThicknessDeflectionChart";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
const SLUG = "laminated-glass-thickness";
const article = blogArticles.find(a => a.slug === SLUG)!;
export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`, "es")
};
const toc: TOCItem[] = [{
  id: "decoding-laminated-glass-nomenclature",
  text: "Cómo Interpretar los Números de Espesor del Vidrio Laminado (de 6.38mm a 21.52mm+)",
  level: 2
}, {
  id: "standard-thickness-chart",
  text: "Tabla de Espesores Estándar del Vidrio Laminado: Peso, Código y Luces Típicas",
  level: 2
}, {
  id: "thickness-and-interlayer-calculator",
  text: "Calculadora de Espesor, Peso y Dimensionamiento de Lámina Intermedia del Vidrio Laminado",
  level: 2
}, {
  id: "pvb-vs-eva-laminated-glass",
  text: "PVB vs. EVA en Vidrio Laminado (y Cuándo Pasar a SGP)",
  level: 2
}, {
  id: "effective-thickness-and-deflection",
  text: "Por Qué un Vidrio Laminado de 10.76mm No Es tan Rígido como un Vidrio Monolítico de 10mm (Espesor Efectivo)",
  level: 2
}, {
  id: "wuhan-autoclave-tolerances-and-sourcing",
  text: "Límites de autoclave en Wuhan, tolerancias de borde y pedidos de paneles jumbo de 3.3m x 15m",
  level: 2
}, {
  id: "faq",
  text: "Preguntas frecuentes sobre espesor de vidrio laminado e ingeniería de láminas intermedias",
  level: 2
}];
const faqItems = [{
  q: "What are the most common laminated glass thicknesses used in commercial buildings?",
  a: "The five highest-volume architectural laminated glass thicknesses are 6.38mm (3+0.38+3mm) for small residential windows and interior transoms, 10.76mm (5+0.76+5mm) for commercial office partitions, 13.52mm (6+1.52+6mm) for skylights and curtain walls, 17.52mm (8+1.52+8mm) for frameless balustrades, and 21.52mm (10+1.52+10mm) for high-crowd guardrails and heavy canopies. Multi-ply walkable glass floors typically start at 25.52mm to 33.04mm (three-ply tempered laminates)."
}, {
  q: "What does 6.38mm, 10.76mm, or 17.52mm actually mean in a glazing schedule?",
  a: "The whole number is the sum of the two glass lites in millimeters, and the decimal (.38, .76, 1.14, 1.52, or 2.28) is the nominal thickness of the polymer interlayer film (multiples of 0.38mm, or 15 mil). For example, 17.52mm laminated glass consists of two 8mm glass panes bonded by a 1.52mm (60 mil) PVB or SGP interlayer."
}, {
  q: "What is the real difference between PVB and EVA laminated glass?",
  a: "PVB (polyvinyl butyral) is processed in high-pressure autoclaves and is the global structural and acoustic standard for exterior facades, skylights, and wind-load glazing, blocking over 99% of UV radiation. EVA (ethylene-vinyl acetate) is a thermoset film cured in vacuum ovens that offers superior moisture resistance at unsealed interior edges (such as bathroom partitions and switchable PDLC smart glass), but lacks the broad exterior structural approvals and long-term UV durability of architectural PVB or SGP ionoplast."
}, {
  q: "Can 6.38mm laminated glass be tempered?",
  a: "No. Standard 6.38mm laminated glass uses two 3mm float panes, and 3mm glass is generally too thin to meet architectural flat-tempering flatness and stress standards under ASTM C1048 or EN 12150. If your project requires tempered laminated safety glass, step up to at least 8.76mm (4T+0.76+4T) or 10.76mm (5T+0.76+5T)."
}, {
  q: "How much does laminated glass weigh per square meter?",
  a: "Architectural soda-lime glass weighs 2.5 kg/m2 per millimeter of glass thickness, and PVB/EVA/SGP interlayers add roughly 1.1 kg/m2 per millimeter. Thus 6.38mm laminated glass weighs ~15.4 kg/m2, 10.76mm weighs ~25.8 kg/m2, 13.52mm weighs ~31.7 kg/m2, 17.52mm weighs ~41.7 kg/m2, and 21.52mm weighs ~51.7 kg/m2."
}, {
  q: "What is the maximum laminated glass size and thickness Sincere Glass can manufacture in Wuhan?",
  a: "Inside our 20,000 m2 Wuhan facility, our two high-pressure laminating autoclaves process laminated safety glass panels up to 3,300 mm x 15,000 mm, from 6.38mm standard annealed laminates up to 40mm+ multi-ply tempered SGP structural assemblies. Standard MOQ starts at 100 m2 for floor-stocked 5mm-12mm glass plies (10-18 working days for standard PVB; 15-25 working days for custom SGP or jumbo runs), with mandatory China 3C (GB 15763.3) certification and ASTM C1172 / EN 14449 QC documentation."
}];
export default function Page() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}

      <BlogArticleLayout article={article} toc={toc}>
        <TLDRBox takeaways={["Los espesores del vidrio laminado suman las dos hojas de vidrio más múltiplos de lámina intermedia de 0.38mm (15 mil): 6.38mm (3+3) es adecuado para ventanas residenciales enmarcadas; 10.76mm (5+5) cubre particiones de oficina; 13.52mm (6+6) se emplea en claraboyas y fachadas; 17.52mm (8+8) y 21.52mm (10+10) rigen en barandillas de vidrio sin marco.", "El espesor de la lámina intermedia debe ajustarse al tipo de vidrio: las hojas de vidrio recocido pueden laminarse correctamente con PVB (polivinil butiral) de 0.38mm o 0.76mm, mientras que el vidrio templado requiere siempre una película de al menos 0.76mm a 1.52mm para absorber las tolerancias de planitud por ondulación de rodillos sin burbujas en los bordes.", "Vidrio laminado PVB (polivinil butiral) vs. EVA (etileno vinil acetato): especifique PVB (polivinil butiral) de autoclave para muros cortina exteriores, protección UV (99%+) y amortiguación acústica; reserve EVA (etileno vinil acetato) curado al vacío para zonas interiores húmedas, película inteligente PDLC o inserciones decorativas de tela/malla; opte por SGP (SentryGlas Plus) ionoplástico para bordes exteriores expuestos y barandillas estructurales.", "El espesor nominal del laminado NO equivale a la rigidez monolítica: bajo cargas sostenidas en condiciones cálidas, un laminado de PVB (polivinil butiral) de 13.52mm se deforma aproximadamente como una placa monolítica de 8mm, mientras que un laminado de SGP (SentryGlas Plus) de 13.52mm se comporta de forma cercana a una placa sólida de 12.5mm.", "En nuestra fábrica de 20,000 m2 en Wuhan, dos autoclaves de alta presión producen laminados multicapa de 6.38mm a 40mm+ de hasta 3.3m x 15m (MOQ (Pedido Mínimo) de 100 m2 en espesores de existencias; plazo de entrega de 10-18 días hábiles con PVB (polivinil butiral) estándar y de 15-25 días hábiles con SGP (SentryGlas Plus)/jumbo)."]} />

        <div className="my-8 rounded-xl border-l-4 border-[#DAA745] bg-[#3A4250]/20 p-5">
          <p className="text-sm text-[#F2F0ED] leading-relaxed m-0">
            <strong>Respuesta directa para el especificador:</strong> Choose{" "}
            <Link href="/products/laminated-glass" className="text-[#DAA745] underline">
              vidrio laminado de seguridad
            </Link>{" "}
            espesor en cuatro niveles comerciales claros: <strong>6.38mm - 8.76mm</strong> para travesaños interiores enmarcados y acristalamiento de seguridad residencial, <strong>10.76mm - 13.52mm</strong>{" "}
            para particiones acústicas comerciales, claraboyas y hojas exteriores de muro cortina,{" "}
            <strong>17.52mm - 21.52mm</strong> (vidrio templado + SGP (SentryGlas Plus) o PVB (polivinil butiral) de 1.52mm) para barandillas de vidrio en voladizo y marquesinas con fijación puntual, y <strong>25.52mm - 33.04mm+</strong> (3 capas)
            para pisos de vidrio transitables y peldaños de escalera.
          </p>
        </div>

        <p>
          A diferencia del vidrio monolítico{" "}
          <Link href="/products/tempered-glass" className="text-[#DAA745] underline">
            vidrio arquitectónico templado
          </Link>{" "}
          donde un solo número (10mm o 12mm) resume todo el comportamiento mecánico, especificar{" "}
          <strong>el espesor del vidrio laminado</strong> requiere equilibrar tres variables interrelacionadas:
          el espesor de cada hoja de vidrio, el estado de tratamiento térmico (vidrio recocido, termoendurecido o
          totalmente templado) y el espesor y la composición química de la lámina intermedia de polímero (PVB (polivinil butiral), EVA (etileno vinil acetato) o SGP (SentryGlas Plus)). Si se elige una
          lámina intermedia demasiado delgada entre dos hojas de vidrio templado, los paneles salen del autoclave con delaminación
          en los bordes; si se elige una composición química inadecuada para un balcón exterior expuesto, la penetración de humedad con aspecto lechoso obliga a un reemplazo prematuro.
        </p>

        <p>
          Esta guía de ingeniería de fábrica traduce las designaciones estándar de vidrio laminado, de 6.38mm a
          33.04mm+, en pesos reales de panel, rigidez estructural efectiva bajo{" "}
          <a href="https://www.astm.org/e1300-16.html" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline">
            ASTM E1300-16
          </a>{" "}
          and{" "}
          <a href="https://www.astm.org/c1172-19.html" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline">
            ASTM C1172-19
          </a>
          , una comparación objetiva de <strong>vidrio laminado con PVB frente a EVA</strong> (además de SGP), y las tolerancias exactas de
          producción en nuestras líneas de autoclave de alta presión en Wuhan.
        </p>

        <h2 id="decoding-laminated-glass-nomenclature">
          Cómo Interpretar los Números de Espesor del Vidrio Laminado (de 6.38mm a 21.52mm+)
        </h2>

        <p>
          Los planos internacionales de acristalamiento utilizan dos notaciones intercambiables para el mismo laminado:
          el <strong>espesor nominal total</strong> (p. ej., <code>13.52mm</code>) o el{" "}
          <strong>Abreviatura europea del número de hojas</strong> (p. ej., <code>66.4</code>). Ambas expresan exactamente el
          mismo conjunto en sándwich:
        </p>

        <ul>
          <li>
            <strong>Hojas de vidrio (números enteros):</strong> Dos hojas de vidrio de 6mm equivalen a 12mm de vidrio
            (<code>6 + 6</code>, escrito como <code>66</code> en la notación abreviada de EN 14449). Las configuraciones acústicas
            asimétricas utilizan números desiguales, como <code>6 + 4</code> (<code>64.2</code>) para
            desfasar las frecuencias de resonancia.
          </li>
          <li>
            <strong>Múltiplos de lámina intermedia de 0.38mm (15 mil):</strong> Los rollos de PVB (polivinil butiral) arquitectónico se
            extruyen en incrementos base de <strong>0.38mm</strong>. Una capa = <code>.38</code>{" "}
            (código EN <code>.1</code>); dos capas = <code>0.76mm</code> (<code>.2</code>); tres
            capas = <code>1.14mm</code> (<code>.3</code>); cuatro capas = <code>1.52mm</code>{" "}
            (<code>.4</code>); seis capas = <code>2.28mm</code> (<code>.6</code>).
          </li>
          <li>
            <strong>La regla del espesor mínimo de lámina para vidrio templado:</strong> Nunca combine vidrio templado
            con una única lámina de 0.38mm. Dado que el templado horizontal genera una ligera onda de rodillos
            (normalmente de 0.05-0.15mm de pico a valle), las hojas de vidrio templado requieren una{" "}
            <strong>0.76mm</strong> lámina intermedia para paneles interiores pequeños y{" "}
            <strong>1.52mm</strong> para paneles de más de 2.0 m2 o con espesor de 8mm+ por hoja, de modo que el polímero fundido
            rellene por completo las irregularidades de la superficie durante el curado en autoclave.
          </li>
        </ul>

        <h2 id="standard-thickness-chart">
          Tabla de Espesores Estándar del Vidrio Laminado: Peso, Código y Luces Típicas
        </h2>

        <p>
          Utilice la Tabla 1 para comparar el espesor nominal, la notación europea EN, la carga muerta real (a 2.5
          kg/m2 por mm de vidrio más ~1.1 kg/m2 por mm de polímero), la aptitud para templado y las
          aplicaciones arquitectónicas recomendadas. Si va a combinar sustratos de vidrio extraclaro para
          bordes expuestos de barandilla de vidrio, consulte las mejoras de claridad óptica en nuestra{" "}
          <Link href="/blog/low-iron-glass-thickness" className="text-[#DAA745] underline">
            guía de espesores de vidrio extraclaro (de 4mm a 19mm)
          </Link>
          .
        </p>

        <div className="my-8 overflow-x-auto">
          <table className="w-full border-collapse text-sm" aria-label="Tabla estándar de espesores de vidrio laminado de 6.38mm a 33.04mm con notación abreviada EN, peso, lámina intermedia mínima y aplicaciones típicas">
            <caption className="mb-2 text-left text-xs text-[#8B95A5]">
              Tabla 1: Matriz de espesores de vidrio laminado de seguridad comercial (ASTM C1172 / EN 14449 /
              GB 15763.3). Datos verificados: 2026-12-09.
            </caption>
            <thead>
              <tr className="border-b border-[#3A4250]/60 text-left text-xs uppercase tracking-wider text-[#DAA745]">
                <th scope="col" className="py-3 pr-3">Nominal</th>
                <th scope="col" className="py-3 px-3">Composición (mm)</th>
                <th scope="col" className="py-3 px-3">Código EN</th>
                <th scope="col" className="py-3 px-3">Peso (kg/m²)</th>
                <th scope="col" className="py-3 px-3">Tratamiento térmico</th>
                <th scope="col" className="py-3 pl-3">Usos arquitectónicos principales</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3A4250]/30 text-[#F2F0ED]">
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">6.38 mm</th>
                <td className="py-3 px-3 font-mono">3 + 0.38 + 3</td>
                <td className="py-3 px-3 font-mono">33.1</td>
                <td className="py-3 px-3 font-mono">15.4</td>
                <td className="py-3 px-3">Solo vidrio recocido</td>
                <td className="py-3 pl-3">Ventanas de seguridad residenciales, pequeños paneles laterales interiores, vitrinas</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">8.76 mm</th>
                <td className="py-3 px-3 font-mono">4 + 0.76 + 4</td>
                <td className="py-3 px-3 font-mono">44.2</td>
                <td className="py-3 px-3 font-mono">20.8</td>
                <td className="py-3 px-3">Recocido / Templado</td>
                <td className="py-3 pl-3">Puertas de oficina con marco, DVH (Vidrio Insulado) acústicos residenciales, montantes superiores de escaparate</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">10.76 mm</th>
                <td className="py-3 px-3 font-mono">5 + 0.76 + 5</td>
                <td className="py-3 px-3 font-mono">55.2</td>
                <td className="py-3 px-3 font-mono">25.8</td>
                <td className="py-3 px-3">Recocido / Templado</td>
                <td className="py-3 pl-3">Particiones de oficinas comerciales (STC (Clase de Transmisión Sonora) 36-39), paredes de pasillos de hoteles</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">11.52 mm</th>
                <td className="py-3 px-3 font-mono">5 + 1.52 + 5</td>
                <td className="py-3 px-3 font-mono">55.4</td>
                <td className="py-3 px-3 font-mono">26.7</td>
                <td className="py-3 px-3">HS / Templado</td>
                <td className="py-3 pl-3">Pequeñas claraboyas cenitales, hoja exterior acústica de muro cortina</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">13.52 mm</th>
                <td className="py-3 px-3 font-mono">6 + 1.52 + 6</td>
                <td className="py-3 px-3 font-mono">66.4</td>
                <td className="py-3 px-3 font-mono">31.7</td>
                <td className="py-3 px-3">HS / Templado</td>
                <td className="py-3 pl-3">Claraboyas comerciales, muros cortina, balcones con marco, escaparates antiintrusión</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">17.52 mm</th>
                <td className="py-3 px-3 font-mono">8 + 1.52 + 8</td>
                <td className="py-3 px-3 font-mono">88.4</td>
                <td className="py-3 px-3 font-mono">41.7</td>
                <td className="py-3 px-3">Templado + HST (ensayo Heat Soak)</td>
                <td className="py-3 pl-3">Barandillas de vidrio sin marco con zapata base (SGP), marquesinas con fijación puntual, vestíbulos de gran altura</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">21.52 mm</th>
                <td className="py-3 px-3 font-mono">10 + 1.52 + 10</td>
                <td className="py-3 px-3 font-mono">1010.4</td>
                <td className="py-3 px-3 font-mono">51.7</td>
                <td className="py-3 px-3">Templado + HST (ensayo Heat Soak)</td>
                <td className="py-3 pl-3">Barandillas comerciales de alta afluencia (IBC (Código Internacional de Construcción) 2407 / 1.5 kN/m), aletas de vidrio de gran luz</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-left font-mono font-bold text-[#DAA745]">27.04 - 33.04 mm</th>
                <td className="py-3 px-3 font-mono">8+8+8 / 10+10+10 (3 capas)</td>
                <td className="py-3 px-3 font-mono">888.8 / 101010.8</td>
                <td className="py-3 px-3 font-mono">63.3 - 78.3</td>
                <td className="py-3 px-3">Templado + HST (ensayo Heat Soak)</td>
                <td className="py-3 pl-3">Suelos de vidrio transitables, peldaños de escalera, seguridad multicapa antibalas y antiexplosión</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          ¿Aún no sabe si una zona específica requiere vidrio laminado o vidrio templado monolítico? Compare en paralelo los mecanismos de rotura, el bloqueo de rayos UV y los precios FOB de fábrica en nuestra{" "}
          <Link href="/blog/tempered-glass-vs-laminated-glass" className="text-[#DAA745] underline">
            guía de especificación de vidrio templado vs. vidrio laminado
          </Link>
          .
        </p>

        <h2 id="thickness-and-interlayer-calculator">
          Calculadora de Espesor, Peso y Dimensionamiento de Lámina Intermedia del Vidrio Laminado
        </h2>

        <p>
          <strong>Cómo funciona la calculadora de dimensionamiento (metodología SSR):</strong> Seleccione su zona arquitectónica (partición interior, claraboya/marquesina elevada, barandilla de vidrio sin marco, muro cortina/fachada resistente a huracanes o suelo de vidrio transitable de 3 capas), elija una química de lámina intermedia (PVB (polivinil butiral), EVA (etileno vinil acetato) o SGP (SentryGlas Plus)), defina el ancho del panel (600-3,300mm) y la altura/luz (800-4,500mm), e indique si existen cargas elevadas de viento o de afluencia comercial. La calculadora entrega la composición recomendada de vidrio laminado, el espesor total, el peso propio por m2 y por panel, la rigidez monolítica equivalente efectiva, advertencias sobre humedad de bordes o normativa, y precarga una solicitud de cotización a la fábrica de Wuhan.
        </p>

        <LaminatedThicknessCalculator />

        <h2 id="pvb-vs-eva-laminated-glass">
          PVB vs. EVA en Vidrio Laminado (y Cuándo Pasar a SGP)
        </h2>

        <p>
          Una de las preguntas más frecuentes de los compradores internacionales que comparan cotizaciones de vidrio chino es si <strong>el vidrio laminado EVA (etileno vinil acetato)</strong> puede reemplazar{" "}
          <strong>al vidrio laminado PVB (polivinil butiral)</strong> para ahorrar costos o evitar la delaminación de bordes. Si bien ambos unen dos hojas de vidrio en un vidrio laminado de seguridad, su química, equipos de curado y presencia normativa en los códigos de construcción son completamente distintos:
        </p>

        <ul>
          <li>
            <strong>PVB (polivinil butiral) - El estándar global para fachadas y acústica:</strong>{" "}
            El PVB (polivinil butiral) termoplástico requiere un ensamblaje en sala limpia (18-22 C, 20-25% HR) seguido de curado en autoclave de alta presión (130-140 C, 12-13 bar). Bloquea más del 99% de la luz UV, resiste el amarilleo exterior a largo plazo y destaca en amortiguación acústica (especialmente el PVB (polivinil butiral) acústico de tres capas tratado en nuestra{" "}
            <Link href="/blog/acoustic-laminated-glass-guide" className="text-[#DAA745] underline">
              guía de STC (Clase de Transmisión Sonora) y OITC del vidrio laminado acústico
            </Link>
            ), y cuenta con aprobación universal conforme a ASTM C1172, EN 14449 y GB 15763.3. Su principal debilidad es la sensibilidad a la humedad en bordes exteriores sin sellar.
          </li>
          <li>
            <strong>EVA (etileno vinil acetato) - El especialista en interiores resistente a la humedad:</strong>{" "}
            El EVA (etileno vinil acetato) es un polímero termoestable de reticulación que se cura en hornos de bolsa de vacío, sin autoclave de alta presión. Dado que el EVA (etileno vinil acetato) reticulado es hidrofóbico, resiste el empañamiento de bordes en baños húmedos, mamparas de ducha interiores y el laminado de <strong>vidrio de privacidad conmutable PDLC</strong>, y fluye con precisión alrededor de malla metálica decorativa, seda o chapas de mármol. Sin embargo, el EVA (etileno vinil acetato) estándar presenta menor rigidez estructural al corte tras la rotura, certificaciones limitadas para muro cortina exterior y menor resistencia al envejecimiento por UV que el PVB (polivinil butiral) arquitectónico o el SGP (SentryGlas Plus).
          </li>
          <li>
            <strong>SGP (SentryGlas Plus, ionoplasto) - La mejora estructural para bordes expuestos:</strong> Cuando una obra exterior exige <em>both</em> cero delaminación por humedad en bordes expuestos y alta rigidez tras la rotura (barandillas sin marco, marquesinas con fijación puntual, fachadas costeras expuestas a huracanes), omita el EVA (etileno vinil acetato) y pase directamente al SGP (SentryGlas Plus). Su módulo de corte ~100x superior permite a menudo a los ingenieros reducir un nivel de espesor de vidrio (por ejemplo, usar 17.52mm con SGP (SentryGlas Plus) en lugar de 21.52mm con PVB (polivinil butiral)). Consulte el cálculo completo del presupuesto FOB en nuestro{" "}
            <Link href="/blog/sgp-vs-pvb-interlayer-cost" className="text-[#DAA745] underline">
              análisis de costo y rigidez de la lámina intermedia SGP (SentryGlas Plus) vs. PVB (polivinil butiral)
            </Link>
            .
          </li>
        </ul>

        <p>
          <strong>Cómo funciona el explorador de láminas intermedias (Metodología SSR):</strong> Alterne entre las cuatro dimensiones de ingeniería que se muestran a continuación - Humedad y delaminación de bordes, Resistencia estructural tras la rotura, UV y claridad óptica, y Proceso de producción y costo - para comparar las ventajas y desventajas puntuadas (índice 0-100) entre vidrio laminado con PVB (polivinil butiral), EVA (etileno vinil acetato) y SGP (SentryGlas Plus).
        </p>

        <PvbVsEvaVsSgpMatrix />

        <h2 id="effective-thickness-and-deflection">
          Por Qué un Vidrio Laminado de 10.76mm No Es tan Rígido como un Vidrio Monolítico de 10mm (Espesor Efectivo)
        </h2>

        <p>
          Un error costoso en el presupuesto inicial de fachadas es suponer que <code>5 + 0.76 PVB (polivinil butiral) + 5</code>{" "}
          (10,76mm de espesor total) ofrece la misma rigidez frente a la deflexión por carga de viento que una sola hoja monolítica de 10mm. En flexión, dos placas de vidrio solo actúan como una viga gruesa si la lámina intermedia que hay entre ellas puede transferir el cortante horizontal sin deslizamiento.
        </p>

        <p>
          Dado que el PVB (polivinil butiral) estándar es un polímero viscoelástico, su módulo de cortante disminuye drásticamente a medida que aumenta la duración de la carga o cuando la temperatura del vidrio supera los 40 C (como en claraboyas de vidrio tintado oscuro o fachadas en verano). Según el <strong>modelo de espesor efectivo de Wölfel-Bennison</strong> utilizado
          en{" "}
          <a href="https://www.astm.org/e1300-16.html" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline">
            ASTM E1300
          </a>{" "}
          y la norma europea <strong>EN 16612</strong>, un panel de PVB (polivinil butiral) de 17.52mm (8+1.52+8) se comporta como una placa monolítica de ~13.0mm durante una ráfaga de viento de 3 segundos a 20 C, pero se reduce a aproximadamente{" "}
          <strong>10.5mm de espesor efectivo</strong> bajo carga permanente sostenida a 50 C. Al sustituir esa misma lámina intermedia de 1.52mm de PVB por SGP (SentryGlas Plus), la rigidez efectiva aumenta hasta{" "}
          <strong>~16.4mm</strong> - prácticamente equivalente al vidrio monolítico macizo, y conservando toda la protección contra caídas del vidrio laminado.
        </p>

        <p>
          <strong>Cómo funciona el gráfico SVG de espesor efectivo (metodología SSR):</strong> Haga clic en cualquier espesor estándar, desde 6.38mm hasta 21.52mm, para comparar el espesor nominal medido con calibre con el espesor estructural efectivo calculado (h_ef) para SGP (SentryGlas Plus) ionoplástico, PVB (polivinil butiral) de corta duración a 20 C y PVB (polivinil butiral) sostenido a 50 C, junto con las tolerancias de calibre según ASTM C1172 / EN 14449 y las reglas de dimensionado de los alojamientos de herrajes.
        </p>

        <EffectiveThicknessDeflectionChart />

        <TechNote type="note" title="Por qué las tolerancias del vidrio laminado son importantes para las bases y las abrazaderas">
          <p>
            A diferencia de las tolerancias del vidrio flotado monolítico (+/-0.2 a +/-0.3mm), el vidrio laminado acumula la tolerancia de espesor de dos hojas de vidrio más la compresión de la lámina intermedia. Según{" "}
            <strong>ASTM C1172-19</strong> and <strong>EN ISO 12543-5</strong>, un laminado nominal de 17.52mm (8+1.52+8) presenta una tolerancia de aproximadamente +/-0.8mm (medición real con calibre de 16.7mm a 18.3mm), y el de 21.52mm puede alcanzar los 22.3mm. Confirme siempre la holgura de la junta de cuña en las bases de barandilla de vidrio sin marco y en los herrajes tipo araña antes de cerrar los planos de taller. Para las tablas de carga de barandillas, consulte nuestra{" "}
            <Link href="/blog/balustrade-glass-specification" className="text-[#DAA745] underline">
              guía de especificación de barandilla de vidrio e impacto de péndulo
            </Link>
            , o consulte los boletines de ingeniería de acristalamiento de la{" "}
            <a href="https://www.glass.org/" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline">
              National Glass Association (NGA)
            </a>
            .
          </p>
        </TechNote>

        <h2 id="wuhan-autoclave-tolerances-and-sourcing">
          Límites de autoclave en Wuhan, tolerancias de borde y pedidos de paneles jumbo de 3.3m x 15m
        </h2>

        <p>
          Especificar vidrio laminado multicapa de gran espesor o de gran formato implica ajustar su cronograma a los límites reales de los equipos de fábrica, y no al folleto de un intermediario comercial. En nuestra{" "}
          <strong>base de fabricación de 20,000 m2 en Wuhan</strong> (con el respaldo de nuestra planta de Honghu), cada pedido de vidrio laminado pasa por corte CNC propio, pulido de bordes planos con diamante, hornos de templado horizontales, ensamblaje en sala limpia con temperatura controlada y{" "}
          <strong>dos autoclaves de laminado de alta presión</strong> capaces de unir paneles de hasta{" "}
          <strong>3,300 mm x 15,000 mm</strong>.
        </p>

        <div className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-xl border border-[#3A4250]/50 bg-[#111419] m-0">
            <img src="/images/equipment/laminating/1.webp" alt="Línea de ensamblaje de laminado con PVB (polivinil butiral) y SGP (SentryGlas Plus) en la sala limpia de Sincere Glass en Wuhan" className="h-52 w-full object-cover" loading="lazy" />
            <figcaption className="p-3 text-xs text-[#8B95A5]">
              <strong className="text-[#F2F0ED]">Ensamblaje en sala limpia y prepresado con rodillos:</strong>{" "}
              El ensamblaje con PVB/SGP en ambiente climatizado evita la humedad atrapada en paquetes de 6.38mm-40mm+.
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-xl border border-[#3A4250]/50 bg-[#111419] m-0">
            <img src="/images/equipment/laminating/3.webp" alt="Autoclave de laminado de alta presión de 3.3m x 15m de Sincere Glass en Wuhan" className="h-52 w-full object-cover" loading="lazy" />
            <figcaption className="p-3 text-xs text-[#8B95A5]">
              <strong className="text-[#F2F0ED]">Autoclave jumbo de alta presión (3.3m x 15m):</strong>{" "}
              Ciclos de curado de 130-140 C / 12-13 bar verificados conforme a la certificación 3C de China (GB 15763.3) y ASTM C1172.
            </figcaption>
          </figure>
        </div>

        <p>
          En más de 2,600 proyectos arquitectónicos completados a lo largo de 15+ años, incluido el acristalamiento laminado de seguridad de gran luz suministrado para <strong>Terminal T3 del Aeropuerto Tianhe</strong>{" "}
          and <strong>Poly Military Games Village</strong> - cuatro reglas prácticas de abastecimiento mantienen las entregas de vidrio laminado dentro del plazo y sin sorpresas en obra:
        </p>

        <ol>
          <li>
            <strong>Combine con cuidado el vidrio laminado dentro de los DVH (Vidrio Insulado):</strong> Al colocar una hoja exterior laminada de 10.76mm o 13.52mm en una{" "}
            <Link href="/products/insulated-glass" className="text-[#DAA745] underline">
              unidad de vidrio insulado (DVH)
            </Link>
            , confirme la compatibilidad del sello primario de PIB y del sellante de silicona estructural con el borde de la lámina intermedia de PVB (polivinil butiral) o SGP (SentryGlas Plus), de modo que los plastificantes nunca comprometan el sello hermético del DVH (Vidrio Insulado).
          </li>
          <li>
            <strong>Utilice sustrato de vidrio extraclaro por encima de 13.52mm:</strong> Apilar dos hojas de vidrio transparente estándar de 8mm o 10mm duplica la absorción de luz por óxido de hierro y vuelve los bordes pulidos de la barandilla de vidrio de un verde esmeralda oscuro. Cambiar ambas hojas a{" "}
            <Link href="/products/low-iron-glass" className="text-[#DAA745] underline">
              vidrio extraclaro
            </Link>{" "}
            con SGP (SentryGlas Plus) mantiene los bordes de 17.52mm y 21.52mm cristalinos y neutros.
          </li>
          <li>
            <strong>Verifique los límites de desfase de borde y alineación:</strong> La tolerancia estándar de desalineación de bordes en vidrio laminado según ASTM C1172 es de +/-1.6mm a +/-3.0mm, según el espesor total. Para barandillas de vidrio sin marco expuestas, especifique explícitamente "bordes planos pulidos antes del laminado, alineación máxima de hojas de +/-1.0mm". (Consulte los pasos completos del autoclave en nuestra{" "}
            <Link href="/blog/how-is-laminated-glass-made" className="text-[#DAA745] underline">
              guía del proceso de fabricación de vidrio laminado
            </Link>
            .)
          </li>
          <li>
            <strong>Verifique con antelación el tamaño del panel y la carga útil del contenedor:</strong> Dado que el vidrio laminado de 21.52mm pesa 51.7 kg/m2, un solo contenedor GP de 20' alcanza su límite de carga útil de ~20 toneladas con aproximadamente 360-380 m2 de vidrio. Valide las dimensiones máximas con nuestro{" "}
            <Link href="/tools/glass-max-panel-size-calculator" className="text-[#DAA745] underline">
              Calculadora de Tamaño Máximo de Panel de Vidrio
            </Link>{" "}
            y calcule la cantidad de cajones de embalaje con nuestra{" "}
            <Link href="/tools/glass-container-load-calculator" className="text-[#DAA745] underline">
              Calculadora de Carga de Contenedor de Vidrio
            </Link>
            .
          </li>
        </ol>

        <CostDisclaimer />

        <InlineQuoteCTA variant="dark" product="laminated" text="¿Necesita vidrio laminado a medida de 6.38mm-21.52mm+ con PVB (polivinil butiral), EVA (etileno vinil acetato) o SGP (SentryGlas Plus)? Envíe su listado de paneles y reciba una cotización de la fábrica de Wuhan en 24 horas." />

        <LeadMagnetCTA articleSlug={SLUG} variant="inline" />

        <h2 id="faq">Preguntas frecuentes sobre espesor de vidrio laminado e ingeniería de láminas intermedias</h2>
        {/* SG-ART40-RECIP-V1 */}
        <div className="my-6 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-slate-800">
          <strong>Guía de precios relacionada:</strong> ¿Está elaborando el presupuesto de una licitación comercial tras seleccionar el espesor? Compare los precios FOB de la fábrica de Wuhan y el flete marítimo puesto en destino hacia Jebel Ali, ASEAN (FORM E) y Manzanillo en nuestra 
          <Link href="/blog/laminated-glass-cost" className="font-semibold text-amber-900 underline hover:text-amber-700">
            Guía 2026 de costos y precios puestos en destino del vidrio laminado
          </Link>.
        </div>

        {/* SG-ART41-RECIP-V1 */}
        <div className="my-8 rounded-xl border border-[#DAA745]/30 bg-[#1B222C] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1">
            Guía relacionada de acristalamiento curvo
          </p>
          <p className="text-sm text-[#F2F0ED] font-semibold mb-1.5">¿Especifica composiciones de vidrio laminado curvado?</p>
          <p className="text-sm text-[#8B95A5] leading-relaxed m-0">
            A diferencia de los laminados planos, donde es habitual el PVB (polivinil butiral) de 0.76 mm, los laminados de vidrio templado curvado requieren PVB (polivinil butiral) de 1.52-2.28 mm o SGP (SentryGlas Plus) de 1.52 mm para absorber una variación de radio de +/-1.0 a +/-1.5 mm. Consulte los radios mínimos de curvatura y el cálculo de hojas exteriores anidadas en nuestra 
            <Link href="/blog/curved-laminated-glass-guide" className="text-[#DAA745] underline hover:text-[#e8b95b]">
              Guía de vidrio laminado curvado
            </Link>
            .
          </p>
        </div>

        {/* SG-ART45-LAMINATED-PILLAR-V1 */}
        <div className="not-prose my-8 rounded-xl border border-[#DAA745]/40 bg-[#1B212C] p-5 text-[#F2F0ED]">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">Pilar Temático de Vidrio Laminado</div>
          <p className="mt-1.5 text-sm text-[#CBD5E1] m-0">
            ¿Desea comparar la selección de lámina intermedia, la protección contra la humedad y los precios FOB de 2026 en paralelo? Explore nuestra{" "}
            <Link href="/blog/laminated-glass-complete-guide" className="font-semibold text-[#DAA745] underline hover:text-[#e5b85c]">
              Guía Completa de Vidrio Laminado de Seguridad
            </Link>{" "}
            para dimensionamiento interactivo de láminas intermedias, normativas climáticas y cumplimiento de exportación.
          </p>
        </div>
        <FAQ items={faqItems} title="Preguntas frecuentes sobre el espesor y las láminas intermedias del vidrio laminado" />

        <RelatedProductsCards slugs={["laminated-glass", "tempered-glass", "low-iron-glass", "insulated-glass"]} />
      </BlogArticleLayout>
    </>;
}