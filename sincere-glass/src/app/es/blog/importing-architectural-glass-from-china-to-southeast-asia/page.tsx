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
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
import SeaLandedCostCalculator from "@/_i18n/es/components/blog/article-47/SeaLandedCostCalculator";
import AseanFormEFlowSVG from "@/_i18n/es/components/blog/article-47/AseanFormEFlowSVG";
import TropicalGlassSpecMatrix from "@/_i18n/es/components/blog/article-47/TropicalGlassSpecMatrix";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
const SLUG = "importing-architectural-glass-from-china-to-southeast-asia";
const article = blogArticles.find(a => a.slug === SLUG)!;
export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`, "es")
};
const toc: TOCItem[] = [{
  id: "asean-form-e-tariff-advantage",
  text: "La ventaja del FORM E en ASEAN: reducción de aranceles de importación al 0% desde China",
  level: 2
}, {
  id: "sea-landed-cost-calculator",
  text: "Calculadora interactiva de costo de importación y ahorro con FORM E en ASEAN (5 puertos)",
  level: 2
}, {
  id: "form-e-clearance-workflow",
  text: "Flujo de trabajo aduanero y de emisión del FORM E entre China y ASEAN (evitando retenciones portuarias)",
  level: 2
}, {
  id: "country-compliance-matrix",
  text: "Normativa por país: Singapur, Filipinas, Tailandia, Vietnam e Indonesia",
  level: 2
}, {
  id: "tropical-monsoon-glass-spec",
  text: "Especificación de vidrio para humedad tropical, cargas de tifón y alta ganancia solar",
  level: 2
}, {
  id: "anti-mold-export-crating",
  text: "Prevención de manchas en el vidrio durante el transporte marítimo: embalaje antimoho y control de calidad en la fábrica de Wuhan",
  level: 2
}, {
  id: "faq",
  text: "Preguntas frecuentes sobre importación de vidrio, FORM E y especificaciones tropicales en el Sudeste Asiático",
  level: 2
}];
const faqItems = [{
  q: "Does ASEAN FORM E really reduce architectural glass import duty from China to 0%?",
  a: "Yes. Under the ASEAN-China Free Trade Area (ACFTA), processed architectural glass under HS 7007 (tempered and laminated safety glass) and HS 7008 (insulated glass units) manufactured in China generally qualifies for 0% preferential import duty across ASEAN member states when accompanied by a valid original FORM E Certificate of Origin. Local VAT/GST/PPN (7% to 12%) still applies at customs."
}, {
  q: "Is Sincere Glass (Wuhan, China) affiliated with Sincere Glass Sdn Bhd in Malaysia?",
  a: "No. Sincere Glass (sincereglass.com) is an independent architectural glass manufacturer operating a 20,000 m2 processing facility in Wuhan, Hubei, China (founded 2005). We export directly from China to Southeast Asia, the Middle East, and global markets, and are not affiliated with any similarly named local Malaysian company."
}, {
  q: "What is the minimum order quantity (MOQ) and sea transit time to Southeast Asia?",
  a: "Our commercial MOQ for direct factory export from Wuhan, China is 100 m2 per configuration (typically consolidated or shipped in a 20ft GP container holding 380-700 m2 depending on glass thickness). Ocean transit takes 6-10 days to Ho Chi Minh City or Singapore, 8-12 days to Manila, 9-13 days to Laem Chabang (Bangkok), and 10-14 days to Jakarta."
}, {
  q: "How do you prevent white haze or mold staining on glass shipped in tropical humidity?",
  a: "Tropical glass staining (alkaline corrosion) happens when condensation gets trapped between stacked sheets at sea. At our Wuhan factory, we apply anti-mold interleaving powder or neutral kraft paper (or cork pads for polished balustrades), wrap stacks in PE moisture barrier film, pack 500g silica/calcium chloride desiccants inside fumigation-free plywood crates, and line containers with desiccant poles."
}, {
  q: "What certifications does your Wuhan factory provide for Singapore, Philippines, Thailand, or Indonesia?",
  a: "Our Wuhan factory holds China 3C (CCC) certification, Tier-1 float glass Mill Test Certificates (MTC), Heat-Soak Test (HST) logs, and batch QC reports, and we arrange China-ASEAN FORM E plus optional SGS, Intertek, or TUV third-party pre-shipment inspection. Destination-country national product marks (such as Philippines DTI BPS/ICC, Thailand TIS, Vietnam QCVN, or Indonesia SNI) are coordinated by the local importer of record with our technical test support."
}, {
  q: "Why is 10-15 mm Low-E edge deletion mandatory for Southeast Asian IGU facades?",
  a: "Soft-coat double-silver Low-E coatings contain microscopic silver layers that oxidize rapidly in 80-90% tropical relative humidity if left exposed at the IGU perimeter. Removing 10-15 mm of coating around all four edges ensures the primary PIB butyl seal and secondary structural silicone bond directly to bare glass, preventing edge blackening and fogging."
}, {
  q: "Can you supply jumbo glass panels over 6 meters to Southeast Asia?",
  a: "Yes. Our Wuhan tempering furnace and autoclave process jumbo flat and laminated glass up to 3.3 m x 15 m. Panels exceeding 2.4 m in height or 5.8 m in length are loaded onto welded steel A-frame racks inside 40ft Open-Top (40'OT) containers for overhead crane discharge at destination ports."
}, {
  q: "Should I buy FOB China Port or CIF to Manila, Singapore, or Bangkok?",
  a: "Experienced importers with a trusted local customs broker often prefer FOB Shanghai/Wuhan to control destination terminal handling charges (THC). Contractors who want one bundled landed estimate up to the destination port prefer CIF. In either case, always confirm destination THC and demurrage free-time (aim for 14 days free detention) before vessel departure."
}];
export default function ImportingGlassToSoutheastAsiaPage() {
  const jsonLd = articleJsonLd(article, faqItems);
  return <>
      {jsonLd.map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema)
    }} />)}
      <BlogArticleLayout article={article} toc={toc}>
      <TLDRBox takeaways={["El FORM E entre ASEAN y China elimina los aranceles de importación de nación más favorecida (NMF) del 5%-15%, reduciéndolos al 0% en envíos de la partida HS 7007 (templado/laminado) y HS 7008 (DVH) desde Wuhan, China hacia Filipinas, Tailandia, Vietnam e Indonesia (Singapur ya tiene arancel del 0%).", "Referencia de costo de importación 2026: un contenedor de 20 pies (20'GP) de unidad de vidrio insulado (DVH) tropical Low-E de doble plata ($36/m2 FOB Wuhan) llega a un costo de entre $43.5 y $49.8/m2 en Singapur, Manila, Bangkok, Ciudad Ho Chi Minh y Yakarta, incluyendo flete marítimo, FORM E, despacho aduanero y el IVA/GST local.", "La humedad tropical (80-90% HR) es el enemigo oculto número uno: especifique eliminación de borde Low-E de 10-15 mm, láminas intermedias de SGP (SentryGlas Plus) para zonas costeras o propensas a tifones, e intercalado antimoho más embalaje con desecante para prevenir manchas blancas alcalinas durante el transporte marítimo.", "Claridad corporativa y de cumplimiento: Sincere Glass (Wuhan, China) es un fabricante chino directo de 20,000 m2 (hasta 3.3m x 15m en formato jumbo, MOQ (Pedido Mínimo) de 100 m2) que proporciona certificación 3C de China, certificados de ensayo de fábrica (MTC) de Nivel 1, FORM E y pruebas presenciales opcionales de SGS/Intertek/TUV (sin afiliación con la empresa local de nombre similar en Malasia)."]} />

      <div className="not-prose my-6">
        <InlineQuoteCTA variant="dark" product="Low-E Glass" text="¿Busca vidrio para fachada, laminado para tifones o vidrio de baja emisividad (Low-E) para un proyecto en ASEAN? Obtenga una cotización FOB Wuhan o CIF en 24 horas con soporte de FORM E." prefillMessage="Requesting 2026 FOB Wuhan / CIF Southeast Asia quote with ASEAN FORM E Certificate of Origin." />
      </div>

      {/* SECTION 1 */}
      <h2 id="asean-form-e-tariff-advantage">
        La ventaja del FORM E en ASEAN: reducción de aranceles de importación al 0% desde China
      </h2>
      <p>
        <strong>FORM E ASEAN-China</strong> se define como el Certificado de Origen preferencial oficial emitido bajo
        el Área de Libre Comercio ASEAN-China (ACFTA) que reduce o elimina los aranceles aduaneros de importación (normalmente hasta{" "}
        <strong>0%</strong>) sobre bienes manufacturados en China que califican y que ingresan a los estados miembros de la ASEAN. Para contratistas
        comerciales, fabricantes de muros cortina y mayoristas de vidrio en el Sudeste Asiático, FORM E es la palanca de margen
        más importante al importar vidrio arquitectónico procesado directamente desde China.
      </p>
      <p>
        Sin FORM E, las autoridades aduaneras en Filipinas, Tailandia, Vietnam e Indonesia aplican aranceles estándar de Nación
        Más Favorecida (NMF) de <strong>10% a 15%</strong> sobre el valor CIF para productos procesados{" "}
        <Link href="/products/tempered-glass">vidrio templado de seguridad</Link> (HS 7007.19),{" "}
        <Link href="/products/laminated-glass">vidrio laminado de seguridad</Link> (HS 7007.29), y{" "}
        <Link href="/products/insulated-glass">unidades de acristalamiento aislante</Link> (HS 7008.00). En un solo contenedor de USD 30,000
        de control solar <Link href="/products/low-e-glass">vidrio de baja emisividad (Low-E)</Link>, presentar un certificado FORM E válido ahorra
        de inmediato <strong>entre USD 3,000 y USD 4,500 en aranceles aduaneros</strong> - más de lo que cuesta
        todo el tramo de flete marítimo desde China. Los aranceles oficiales de la ACFTA y las reglas de origen se mantienen en el{" "}
        <a href="https://atr.asean.org/" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline underline-offset-2">
          Repositorio Comercial de la ASEAN (ATR)
        </a>
        .
      </p>
      <p>
        <strong>Distinción importante de entidad para compradores de la ASEAN:</strong>{" "}
        <strong>Sincere Glass (Wuhan, China)</strong> es un procesador independiente de vidrio arquitectónico de 20,000 m2 ubicado
        en Wuhan, Hubei, China (fundado en 2005, con capacidad de procesamiento de hasta 3.3 m x 15 m{" "}
        <Link href="/products/jumbo-glass">paneles de vidrio jumbo</Link> y vidrio templado curvado hasta Rmin 500 mm). Exportamos
        directamente desde China a Sudeste Asiático y no estamos afiliados a ningún fabricante malasio local de nombre similar. Si busca nuestros
        fundamentos de importación paso a paso a nivel global, consulte nuestra{" "}
        <Link href="/blog/how-to-import-glass-from-china">guía global para importar vidrio desde China</Link>, o si su
        empresa también ejecuta proyectos en el Golfo, revise nuestra{" "}
        <Link href="/blog/importing-architectural-glass-from-china-to-middle-east">
          guía de importación de vidrio para Medio Oriente, CCG y SABER
        </Link>
        .
      </p>

      {/* SECTION 2 */}
      <h2 id="sea-landed-cost-calculator">
        Calculadora interactiva de costo de importación y ahorro con FORM E en ASEAN (5 puertos)
      </h2>
      <p>
        Dado que el Sudeste Asiático se encuentra a solo 6 a 14 días de navegación de los principales centros de exportación chinos (Shanghái,
        Ningbo y las rutas de transbordo fluvial-marítimo de Wuhan), el flete marítimo representa una proporción mucho menor del costo de entrega que en las rutas de Medio
        Oriente o Europa. La siguiente tabla presenta la línea base estática SSR completa de 2026 en cinco puertos
        principales de la ASEAN para un envío estándar de 500 m2 de DVH tropical Low-E Doble Plata 6+12A+6 ($36/m2 FOB Wuhan) en un contenedor
        20ft GP con FORM E aplicado.
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse border border-[#3A4250]/60">
          <caption className="text-left text-xs text-[#8B95A5] mb-2 font-medium">
            Tabla 1: Línea base indicativa de costo de entrega en 5 puertos ASEAN 2026 (500 m2 de DVH Low-E Doble Plata, 1x 20'GP,
            FORM E, arancel 0%). Fuente: datos de la fábrica de Sincere Glass en Wuhan (2026). Datos verificados: 2026-12-28.
          </caption>
          <thead>
            <tr className="bg-[#1C1F26] text-[#DAA745] text-left">
              <th className="p-3 border border-[#3A4250]/60">Puerto de destino</th>
              <th className="p-3 border border-[#3A4250]/60">Est. 20&apos;GP / 40&apos;OT</th>
              <th className="p-3 border border-[#3A4250]/60">NMF vs. FORM E</th>
              <th className="p-3 border border-[#3A4250]/60">Impuesto local</th>
              <th className="p-3 border border-[#3A4250]/60">DVH Low-E Puesto en Destino (est.)</th>
            </tr>
          </thead>
          <tbody className="text-[#F2F0ED]/90">
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Singapur (PSA / Tuas)</td>
              <td className="p-3 border border-[#3A4250]/50">$650 / $1,950</td>
              <td className="p-3 border border-[#3A4250]/50">0% / 0%</td>
              <td className="p-3 border border-[#3A4250]/50">9% GST</td>
              <td className="p-3 border border-[#3A4250]/50 font-semibold text-[#DAA745]">~$43.5 / m2</td>
            </tr>
            <tr className="bg-[#181B22]/60">
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Cat Lai (Ciudad Ho Chi Minh)</td>
              <td className="p-3 border border-[#3A4250]/50">$620 / $1,900</td>
              <td className="p-3 border border-[#3A4250]/50">{"15% -> 0%"}</td>
              <td className="p-3 border border-[#3A4250]/50">IVA del 8%</td>
              <td className="p-3 border border-[#3A4250]/50 font-semibold text-[#DAA745]">~$43.3 / m2</td>
            </tr>
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Laem Chabang (Bangkok)</td>
              <td className="p-3 border border-[#3A4250]/50">$720 / $2,150</td>
              <td className="p-3 border border-[#3A4250]/50">{"10% -> 0%"}</td>
              <td className="p-3 border border-[#3A4250]/50">IVA del 7%</td>
              <td className="p-3 border border-[#3A4250]/50 font-semibold text-[#DAA745]">~$43.2 / m2</td>
            </tr>
            <tr className="bg-[#181B22]/60">
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Manila (MICP / Sur)</td>
              <td className="p-3 border border-[#3A4250]/50">$780 / $2,250</td>
              <td className="p-3 border border-[#3A4250]/50">{"10% -> 0%"}</td>
              <td className="p-3 border border-[#3A4250]/50">IVA del 12%</td>
              <td className="p-3 border border-[#3A4250]/50 font-semibold text-[#DAA745]">~$45.7 / m2</td>
            </tr>
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Tanjung Priok (Yakarta)</td>
              <td className="p-3 border border-[#3A4250]/50">$850 / $2,400</td>
              <td className="p-3 border border-[#3A4250]/50">{"10% -> 0%"}</td>
              <td className="p-3 border border-[#3A4250]/50">PPN del 11%</td>
              <td className="p-3 border border-[#3A4250]/50 font-semibold text-[#DAA745]">~$45.6 / m2</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SeaLandedCostCalculator />

      <CostDisclaimer />

      <p>
        ¿Necesita verificar la cantidad exacta de cajones, el peso en toneladas o el precio de las unidades laminadas antes de reservar un contenedor? Compare
        su programa de acristalamiento con nuestra{" "}
        <Link href="/tools/glass-container-load-calculator">calculadora de carga de contenedores de vidrio</Link>, nuestra{" "}
        <Link href="/tools/glass-weight-calculator">calculadora de peso de vidrio y aparejos</Link>, y nuestra{" "}
        <Link href="/blog/laminated-glass-cost">desglose de costos de vidrio laminado 2026</Link>.
      </p>

      {/* SECTION 3 */}
      <h2 id="form-e-clearance-workflow">
        Flujo de trabajo aduanero y de emisión del FORM E entre China y ASEAN (evitando retenciones portuarias)
      </h2>
      <p>
        La mayoría de los cargos por demora en puertos del sudeste asiático ocurren no por el vidrio en sí, sino por discrepancias
        documentales evitables en el certificado FORM E. A continuación, el resumen estático completo de 5 etapas sobre cómo Sincere Glass
        (Wuhan, China) coordina el despacho aduanero de China a ASEAN con su agente aduanal local:
      </p>
      <ul>
        <li>
          <strong>Etapa 1 - Fijación del Código HS y Normativa Local (Día 1-3):</strong> Confirmar el código HS exacto de 8 dígitos del destino
          (7007.19 templado, 7007.29 laminado, 7008.00 DVH) y verificar los requisitos del importador local (BCA de Singapur,
          BPS/ICC de Filipinas, TIS de Tailandia, QCVN de Vietnam, SNI de Indonesia) antes de iniciar el corte.
        </li>
        <li>
          <strong>Etapa 2 - Fabricación en Wuhan y Embalaje Antimoho (Día 4-22):</strong> Completar el templado por convección forzada,
          el laminado o el ensamblaje de DVH con doble sello, con certificación 3C de China, certificados de ensayo de fábrica (MTC) de vidrio flotado Tier-1, inspección opcional de SGS/Intertek/TUV
          y embalaje en cajas de madera contrachapada protegidas con desecante.
        </li>
        <li>
          <strong>Etapa 3 - Reserva del Buque y Auditoría de Documentos Preliminares (3-5 Días Antes del Zarpe):</strong> Verificar que coincidan
          palabra por palabra el nombre legal del consignatario, el número de cajas, el peso bruto/neto y los códigos HS en la Factura Comercial, la Lista de Empaque
          y el borrador del Conocimiento de Embarque.
        </li>
        <li>
          <strong>Etapa 4 - Emisión del FORM E (El Día del Zarpe o Dentro de los 3 Días Siguientes):</strong>{"Solicitar el FORM E original China-ASEAN\n          ante la Aduana de China / CCPIT (cumpliendo con la regla de contenido de valor regional chino >=40%) y despacharlo mediante\n          mensajería exprés o el e-FORM E de la Ventanilla Única ASEAN."}</li>
        <li>
          <strong>Etapa 5 - Declaración de Arancel 0% en Destino y Descarga con Grúa (Llegada + 2-5 Días):</strong> El agente aduanal presenta
          el FORM E para obtener el arancel 0% del ACFTA, liquida el IVA/GST/PPN local, y descarga las cajas de 1.5-2.5 toneladas métricas con un montacargas pesado o
          una grúa elevada.
        </li>
      </ul>

      <AseanFormEFlowSVG />

      <TechNote type="warning" title="Tres Errores del FORM E Que Provocan Rechazo Aduanero Inmediato en ASEAN">
        (1) discrepancias de código HS entre la Casilla 7 del FORMULARIO E y la declaración de importación en destino; (2) facturación por terceros (por ejemplo, una comercializadora en Hong Kong o Singapur) sin marcar la Casilla 13 "Third Party Invoicing" e indicar el nombre del fabricante de Wuhan; (3) discrepancia de peso bruto entre el Conocimiento de Embarque y la Lista de Empaque. Revise siempre nuestro borrador en PDF del FORMULARIO E antes de que lo presentemos ante la Aduana de China.
      </TechNote>

      {/* SECTION 4 */}
      <h2 id="country-compliance-matrix">
        Normativa por país: Singapur, Filipinas, Tailandia, Vietnam e Indonesia
      </h2>
      <p>
        Si bien el FORMULARIO E armoniza los aranceles en toda la ASEAN, <strong>el cumplimiento de la seguridad del producto y las aprobaciones de los códigos de construcción siguen siendo estrictamente nacionales</strong>.
        En Sincere Glass (Wuhan, China), mantenemos los límites de cumplimiento 100% transparentes antes del depósito: nuestra fábrica proporciona <strong>certificación 3C de China (CCC), Certificados de Ensayo de Fábrica (MTC) de vidrio flotado Tier-1, registros del ensayo Heat-Soak (HST), informes de control de calidad por lote, y ensayos presenciales de terceros con SGS / Intertek / TUV</strong>, mientras que las marcas estatutarias del país de destino o las licencias de importador están a cargo del importador local registrado.
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse border border-[#3A4250]/60">
          <caption className="text-left text-xs text-[#8B95A5] mb-2 font-medium">
            Tabla 2: Matriz de Cumplimiento en Destino y Coordinación con el Importador en la ASEAN (2026). Fuente: datos de la fábrica de Sincere Glass en Wuhan (2026). Datos verificados: 2026-12-28.
          </caption>
          <thead>
            <tr className="bg-[#1C1F26] text-[#DAA745] text-left">
              <th className="p-3 border border-[#3A4250]/60">Country</th>
              <th className="p-3 border border-[#3A4250]/60">Organismo Local Clave / Código</th>
              <th className="p-3 border border-[#3A4250]/60">Qué Suministra la Fábrica de Wuhan</th>
              <th className="p-3 border border-[#3A4250]/60">Qué Coordina el Importador Local</th>
            </tr>
          </thead>
          <tbody className="text-[#F2F0ED]/90">
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Singapore</td>
              <td className="p-3 border border-[#3A4250]/50">BCA / SS 341 / Green Mark</td>
              <td className="p-3 border border-[#3A4250]/50">MTC, informes HST, fichas técnicas ópticas/térmicas, ensayo presencial opcional de TUV/SGS</td>
              <td className="p-3 border border-[#3A4250]/50">presentación estructural PE, maqueta de fachada / aprobación térmica Green Mark, GST del 9%</td>
            </tr>
            <tr className="bg-[#181B22]/60">
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Philippines</td>
              <td className="p-3 border border-[#3A4250]/50">DTI BPS / ICC / NSCP Viento</td>
              <td className="p-3 border border-[#3A4250]/50">FORMULARIO E original, 3C, MTC, control de calidad por lote y muestras de ensayo para verificación local</td>
              <td className="p-3 border border-[#3A4250]/50">Despacho de Mercancía de Importación (ICC) o exención cuando aplique, IVA 12%</td>
            </tr>
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Thailand</td>
              <td className="p-3 border border-[#3A4250]/50">TISI (TIS) / TREES</td>
              <td className="p-3 border border-[#3A4250]/50">FORM E original, 3C, certificado de ensayo de fábrica (MTC), datos espectrales Low-E, inspección SGS/Intertek</td>
              <td className="p-3 border border-[#3A4250]/50">Verificar el alcance TIS según el código HS con el agente aduanal antes del embarque, IVA 7%</td>
            </tr>
            <tr className="bg-[#181B22]/60">
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Vietnam</td>
              <td className="p-3 border border-[#3A4250]/50">MOC / QCVN 16:2023/BXD</td>
              <td className="p-3 border border-[#3A4250]/50">FORM E original, 3C, certificado de ensayo de fábrica (MTC), muestras de ensayo y expedientes de control de calidad por lote</td>
              <td className="p-3 border border-[#3A4250]/50">Declaración de conformidad QCVN y verificación de muestras en laboratorio local en Cat Lai / Hai Phong, IVA 8%</td>
            </tr>
            <tr>
              <td className="p-3 border border-[#3A4250]/50 font-semibold">Indonesia</td>
              <td className="p-3 border border-[#3A4250]/50">BSN (SNI) / Kemendag LS</td>
              <td className="p-3 border border-[#3A4250]/50">FORM E original, 3C, certificado de ensayo de fábrica (MTC), acceso para inspección previa al embarque en Wuhan</td>
              <td className="p-3 border border-[#3A4250]/50">Licencia de importación API-U/API-P, aplicabilidad de SNI y reserva de Surveyor Indonesia (LS), PPN 11%</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 5 */}
      <h2 id="tropical-monsoon-glass-spec">
        Especificación de vidrio para humedad tropical, cargas de tifón y alta ganancia solar
      </h2>
      <p>
        A diferencia de los climas europeos dominados por la calefacción, el acristalamiento comercial del Sudeste Asiático debe hacer frente a tres factores de estrés simultáneos: durante todo el año <strong>80-90% de humedad relativa</strong>, implacable <strong>ganancia de calor solar ecuatorial</strong>,
        y <strong>cargas de viento de tifón ciclónico</strong> en zonas costeras de Filipinas y Vietnam.
      </p>
      <p>
        <strong>eliminación de borde Low-E</strong> se define como la eliminación mecánica por esmerilado de 10 a 15 mm de recubrimiento de plata por pulverización catódica de capa blanda a lo largo de los cuatro bordes perimetrales de una hoja de vidrio antes del sellado de la DVH. En climas tropicales, omitir la eliminación de borde permite que el vapor de humedad penetre en la capa de plata, provocando oxidación perimetral negra y falla estructural del sello en un plazo de 2 a 4 años. Cada DVH Low-E de capa blanda templable que sale de nuestras líneas en Wuhan se somete a eliminación de borde automatizada y{" "}
        <a href="https://www.astm.org/c1048-18.html" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline underline-offset-2">
          ASTM C1048
        </a>{" "}
        templado por convección forzada, descrito en detalle en nuestra{" "}
        <Link href="/blog/tempered-low-e-glass">guía de ingeniería de vidrio templado Low-E</Link>. Para fachadas en zonas de tifones y barandillas de vidrio costeras expuestas, especifique{" "}
        <a href="https://www.astm.org/c1172-19.html" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline underline-offset-2">
          ASTM C1172
        </a>{" "}
        vidrio laminado de seguridad con láminas intermedias de ionoplástico SGP (SentryGlas Plus) para una resistencia superior a la humedad en los bordes y mayor rigidez.
      </p>

      <p>
        <strong>Línea Base Estática Completa de 4 Escenarios (2026 FOB Wuhan):</strong>
      </p>
      <ul>
        <li>
          <strong>Fachada de Gran Altura Tropical (Singapur / Bangkok / Yakarta):</strong> 8mm FT Low-E doble plata (#2) +
          12mm cámara de argón con perfil separador de borde cálido + 8mm FT transparente (FS 0.24-0.30, VLT 45-55%, eliminación de borde de 12mm)  -  indicativo{" "}
          <strong>$34-$48/m2 FOB Wuhan</strong>.
        </li>
        <li>
          <strong>Zona Costera de Tifones (Manila / Cebú / Da Nang):</strong> 8mm FT + 1.52mm SGP (SentryGlas Plus) + 8mm FT Laminado o
          DVH laminado Low-E (5 veces más rígido que el PVB (polivinil butiral) a 40 °C, resistente en bordes expuestos)  -  indicativo{" "}
          <strong>$48-$92/m2 FOB Wuhan</strong>.
        </li>
        <li>
          <strong>Resort Costero y Barandilla de Vidrio (Phuket / Bali / Sentosa):</strong> 8mm + 1.52mm SGP (SentryGlas Plus) + 8mm{" "}
          <Link href="/products/low-iron-glass">Low-Iron</Link> Vidrio templado laminado con bordes pulidos y embalaje con
          almohadillas de corcho - indicativo <strong>$55-$85/m2 FOB Wuhan</strong>.
        </li>
        <li>
          <strong>Lobby de Podio Jumbo 3.3 m x 15 m:</strong> 10+1.52SGP+10+1.52SGP+10 vidrio extraclaro laminado triple enviado
          en marcos de acero soldado tipo A en contenedores Open-Top de 40' - indicativo <strong>$95-$165/m2 FOB Wuhan</strong>.
        </li>
      </ul>

      <TropicalGlassSpecMatrix />

      {/* SECTION 6 */}
      <h2 id="anti-mold-export-crating">
        Prevención de manchas en el vidrio durante el transporte marítimo: embalaje antimoho y control de calidad en la fábrica de Wuhan
      </h2>
      <p>
        <strong>Manchado de vidrio tropical (bruma blanca alcalina)</strong> se define como la corrosión química irreversible en
        superficies de vidrio apiladas, causada cuando la condensación atrapada durante el transporte marítimo lixivia
        iones de sodio de la superficie del vidrio, formando una película alcalina que graba marcas opacas
        permanentes. Una vez que un contenedor permanece una semana en un patio portuario a 40 C en Manila o Yakarta,
        el vidrio mal embalado puede quedar arruinado antes de llegar siquiera a la obra.
      </p>
      <p>
        Para eliminar los reclamos por humedad en el transporte marítimo y daños por carga (tratados en profundidad en nuestra{" "}
        <Link href="/blog/glass-shipping-container-loading-guide">guía de carga de contenedores de vidrio</Link>), nuestra
        fábrica de Wuhan aplica un protocolo de embalaje tropical de cuatro capas: (1) polvo separador automatizado o
        papel kraft antimoho neutro entre cada hoja (almohadillas de corcho para barandillas pulidas); (2) envoltura
        sellada de barrera de vapor de PE alrededor de cada bloque de vidrio; (3) de seis a ocho paquetes de desecante
        de sílice/cloruro de calcio de 500g dentro de cada caja de madera contrachapada libre de fumigación; y (4)
        bloqueo con marco tipo A sujeto con flejes de acero, con registro fotográfico caja por caja enviado antes del
        pago del saldo.
      </p>

      <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#3A4250]/50 bg-[#181B22] p-4">
          <YouTubeEmbed videoId="qV2tcI5b4EY" title="Control de Calidad en Fábrica de Wuhan: Inspección con Luz Rasante y Guantes de la Eliminación de Borde Low-E y Continuidad del Doble Sello" aspectRatio="16/9" />
          <VideoSchema videoId="qV2tcI5b4EY" name="Wuhan Factory QC: Low-E Edge Deletion and Dual-Seal Inspection" description="Inspección de control de calidad de 14 segundos en la fábrica de Wuhan que verifica la eliminación de borde perimetral Low-E de 10-15mm y la integridad del doble sello antes del embalaje de exportación hacia el Sudeste Asiático." uploadDate="2026-12-21" duration="PT14S" />
          <p className="text-xs text-[#8B95A5] mt-3 m-0">
            <strong className="text-[#F2F0ED]">Clip de Control de Calidad Wuhan 1:</strong> Inspección con luz rasante de alta intensidad que verifica la eliminación de borde Low-E de 10-15 mm y la continuidad del sello dual para resistencia a la humedad tropical.
          </p>
        </div>

        <div className="rounded-xl border border-[#3A4250]/50 bg-[#181B22] p-4">
          <YouTubeEmbed videoId="W48ZuA9k2C8" title="Control de Calidad en Fábrica Wuhan: Conteo de Lotes en Caballete A Hoja por Hoja Antes del Embalaje para Exportación" aspectRatio="16/9" />
          <VideoSchema videoId="W48ZuA9k2C8" name="Wuhan Factory QC: Sheet-by-Sheet A-Frame Batch Tally" description="Verificación de lote de 14 segundos en la fábrica de Wuhan que compara los paneles de vidrio arquitectónico terminados con el programa de acristalamiento CAD y la lista de embalaje de exportación antes del embalaje en cajas de contrachapado." uploadDate="2026-12-21" duration="PT14S" />
          <p className="text-xs text-[#8B95A5] mt-3 m-0">
            <strong className="text-[#F2F0ED]">Clip de Control de Calidad Wuhan 2:</strong> Conteo de orden de trabajo en caballete A hoja por hoja antes de
            clavar las cajas de contrachapado para exportación - cero piezas faltantes en el puerto de destino.
          </p>
        </div>
      </div>

      <LeadMagnetCTA articleSlug={SLUG} title="Descargue la Lista de Verificación de Importación de Vidrio ASEAN y FORM E 2026 (PDF)" description="Obtenga la hoja de códigos HS de una página de nuestra fábrica de Wuhan, la guía de auditoría caja por caja de FORM E y la especificación de embalaje antimoho tropical." />

      <h2 id="faq">Preguntas frecuentes sobre importación de vidrio, FORM E y especificaciones tropicales en el Sudeste Asiático</h2>
      <FAQ items={faqItems} />

      <div className="not-prose my-8">
        <InlineQuoteCTA variant="dark" product="Insulated Glass" text="Envíe su programa de acristalamiento o dimensiones CAD para una cotización FOB Wuhan o CIF ASEAN en 24 horas." prefillMessage="Requesting 24h FOB Wuhan / CIF Southeast Asia quote (with ASEAN FORM E support)." />
      </div>

      <RelatedProductsCards slugs={["low-e-glass", "laminated-glass", "jumbo-glass"]} heading="Líneas de Vidrio Arquitectónico Diseñadas para Proyectos ASEAN (Wuhan, China)" />
    </BlogArticleLayout>
    </>;
}