import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogArticleLayout, { generateArticleMetadata, articleJsonLd, type TOCItem } from "@/_i18n/es/components/blog/BlogArticleLayout";
import TLDRBox from "@/_i18n/es/components/blog/TLDRBox";
import CostDisclaimer from "@/_i18n/es/components/blog/CostDisclaimer";
import RelatedProductsCards from "@/_i18n/es/components/blog/RelatedProductsCards";
import LeadMagnetCTA from "@/_i18n/es/components/blog/LeadMagnetCTA";
import InlineQuoteCTA from "@/_i18n/es/components/products/InlineQuoteCTA";
import FAQ from "@/_i18n/es/components/blog/blocks/FAQ";
import TechNote from "@/_i18n/es/components/blog/blocks/TechNote";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
import MiddleEastLandedCostCalculator from "@/_i18n/es/components/blog/article-46/MiddleEastLandedCostCalculator";
import GccCustomsFlowSVG from "@/_i18n/es/components/blog/article-46/GccCustomsFlowSVG";
import GulfClimateSpecMatrix from "@/_i18n/es/components/blog/article-46/GulfClimateSpecMatrix";
import { blogArticles } from "@/_i18n/es/lib/blog-registry";
import { makeAlternates } from "@/lib/i18n";
const SLUG = "importing-architectural-glass-from-china-to-middle-east";
const article = blogArticles.find(a => a.slug === SLUG)!;
export const metadata: Metadata = {
  ...generateArticleMetadata(article),
  alternates: makeAlternates(`/blog/${SLUG}`, "es")
};
const toc: TOCItem[] = [{
  id: "gcc-import-reality",
  text: "Por Qué los Contratistas de Oriente Medio Importan Vidrio Arquitectónico Directamente desde China",
  level: 2
}, {
  id: "saber-saso-compliance",
  text: "Aduanas y Cumplimiento del CCG: Normas SABER/SASO, EAU, Catar y Omán",
  level: 2
}, {
  id: "gcc-customs-workflow",
  text: "Flujo de Despacho Aduanero de 5 Etapas de China al CCG (Prevención de Demoras Portuarias)",
  level: 2
}, {
  id: "landed-cost-calculator",
  text: "Desglose de Costos Desembarcados 2026: Jebel Ali, Dammam, Doha y Mascate",
  level: 2
}, {
  id: "gulf-climate-specs",
  text: "Especificación de Vidrio para el Calor del Golfo de 50°C: Low-E de FS Bajo, HST y SGP (SentryGlas Plus)",
  level: 2
}, {
  id: "wuhan-factory-qc-packing",
  text: "Embalaje de Exportación, Inspección por Terceros y Verificación de la Fábrica de Wuhan",
  level: 2
}, {
  id: "faq",
  text: "Preguntas Frecuentes sobre Importación de Vidrio, SABER y Flete en Oriente Medio",
  level: 2
}];
const faqItems = [{
  q: "Do I need Saudi SABER (PCoC and SCoC) to import architectural glass into Saudi Arabia?",
  a: "Yes. Architectural safety glass (HS 7007) and insulated glass units (HS 7008) entering Saudi Arabia require registration on the official SABER platform under SASO technical regulations. The importer obtains a Product Certificate of Conformity (PCoC, valid for 1 year) and a Shipment Certificate of Conformity (SCoC) per consignment before customs clearance. Sincere Glass Wuhan supplies the factory test reports, China 3C certificates, float MTCs, and packing lists needed for your notified body (SGS, Intertek, or TUV) to issue SABER certificates smoothly."
}, {
  q: "What are the customs duty and VAT rates for importing glass from China to UAE, Saudi Arabia, Qatar, and Oman?",
  a: "Under the GCC Unified Customs Tariff, standard import duty on architectural tempered, laminated, and insulated glass (HS 7007 / 7008) is 5% of CIF value across the UAE, Saudi Arabia, Qatar, and Oman. Local VAT is charged on top of (CIF + Duty): 5% in the UAE (deferrable for Jebel Ali Free Zone re-exports), 15% in Saudi Arabia, 5% in Oman, and 0% in Qatar."
}, {
  q: "How long does sea freight take from China to Jebel Ali, Dammam, Doha, or Muscat?",
  a: "From Shanghai or Ningbo (our primary deep-water export ports serving Wuhan), direct ocean transit takes 18-24 days to Jebel Ali (UAE) and Sohar/Muscat (Oman), and 20-27 days to Dammam/Jeddah (Saudi Arabia) and Hamad Port (Qatar). Add 10-22 working days for Wuhan factory production and 3-5 days for destination customs clearance."
}, {
  q: "What certifications does Sincere Glass provide for Middle East commercial projects?",
  a: "Our 20,000 m2 factory in Wuhan, China holds mandatory China 3C (CCC) certification under GB 15763 and GB/T 11944, and provides Tier-1 float Mill Test Certificates (CSG / Xinyi) plus batch QC inspection logs on every order. For GCC consultants or Saudi SABER filings requiring international benchmarks (ASTM C1048, ASTM C1172, EN 12150, EN 14179 HST), we arrange CNAS-accredited lab tests or pre-shipment witness inspections via SGS, Intertek, or TUV on request."
}, {
  q: "How much architectural glass fits in a 20' GP container vs. a 40' Open-Top container for Gulf ports?",
  a: "Glass shipments are weight-limited, not volume-limited. A 20' GP container holds roughly 18-20 metric tons gross (about 16-18 MT net glass after plywood crates), equivalent to ~550-600 m2 of 12 mm tempered glass or ~330-360 m2 of 10+1.52+10 laminated glass. Standard 20' GP/40' HQ containers cap panel height at 2,250-2,400 mm; jumbo panels up to 3,300 x 15,000 mm require 40' Open-Top containers with welded steel A-frames."
}, {
  q: "What is your minimum order quantity (MOQ) and payment structure for GCC buyers?",
  a: "Standard MOQ at Sincere Glass Wuhan is 100 m2 for flat tempered, laminated (PVB), and double-glazed Low-E IGUs, and 200 m2 for SGP structural laminated or oversized jumbo runs. Typical B2B payment terms are 30% T/T deposit to release float stock and fabrication, with the 70% balance settled after factory QC photo/video verification (or third-party SGS/Intertek inspection) prior to container loading or against B/L copy."
}];
export default function ImportingGlassChinaToMiddleEastPage() {
  const schemas = articleJsonLd(article, faqItems);
  return <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(s)
    }} />)}

      <BlogArticleLayout article={article} toc={toc}>
        <p className="lead">
          La importación de vidrio arquitectónico directamente desde una fábrica china a{" "}
          <strong>Oriente Medio (EAU, Arabia Saudita, Catar y Omán)</strong> normalmente reduce los costos desembarcados de fachada
          y acristalamiento de acabados en <strong>25% a 45%</strong> en comparación con los reprocesadores locales del CCG, incluso
          contabilizando el flete marítimo a Jebel Ali o Dammam, el 5% de arancel aduanero del CCG y el embalaje de exportación.
          Sin embargo, el abastecimiento directo rentable depende de dominar tres realidades regionales: Saudi{" "}
          <strong>SABER/SASO</strong> documentación de conformidad, especificaciones de vidrio grado desértico (FS bajo{" "}
          <Link href="/products/low-e-glass">Low-E de control solar</Link> más ensayo Heat Soak obligatorio),
          y embalaje anti-humedad diseñado para el transporte marítimo ecuatorial.
        </p>

        <div className="not-prose my-6 rounded-xl border-l-4 border-[#DAA745] bg-[#1B212C] p-5 text-sm text-[#CBD5E1]">
          <p className="font-bold text-white m-0 mb-1.5">
            Regla de Abastecimiento Directo para Contratistas y Mayoristas del CCG (2026)
          </p>
          <p className="m-0 leading-relaxed">
            <strong>SABER</strong> se define como la plataforma electrónica de conformidad obligatoria de Arabia Saudita
            operada por{" "}
            <a href="https://www.saso.gov.sa/en/" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline">
              SASO
            </a>{" "}
            que requiere un Certificado de Conformidad del Producto (PCoC) y un Certificado de Conformidad del Envío (SCoC) antes de la
            liberación aduanera. Para <strong>EAU (Jebel Ali), Catar (Hamad), y Omán (Sohar/Muscat)</strong>, los centros de despacho
            exigen un arancel del 5% del CCG, un Certificado de Origen certificado, y documentación de control de calidad por lote, mientras que{" "}
            <strong>Arabia Saudita (Dammam/Jeddah)</strong> añade un IVA del 15%, el SCoC de SABER, y un marcado indeleble de “Hecho en
            China”. Verifique siempre <strong>CIF frente a FOB</strong> y acuerde 14 días de detención libre de contenedor
            antes del zarpe.
          </p>
        </div>

        <TLDRBox takeaways={["Ahorro en destino: El precio FOB directo de fábrica en Wuhan ($26-$58/m2 para DVH estándar templado/Low-E) genera un ahorro en destino del 25-45% en Jebel Ali, Dammam, Doha y Muscat.", "Arancel base del CCG: derecho aduanero unificado del 5% en EAU, Arabia Saudita, Catar y Omán bajo las partidas HS 7007/7008; el IVA local es del 5% (EAU/Omán), 15% (Arabia Saudita) y 0% (Catar).", "Norma SABER de Arabia Saudita: inicie el registro PCoC en saber.sa durante la producción del vidrio para que el SCoC se emita dentro de las 48 horas posteriores al embalaje final, evitando costosos cargos de demora en Dammam/Jeddah.", "Supervivencia térmica en el desierto: las fachadas del Golfo alcanzan temperaturas superficiales de vidrio de 65-75 °C; especifique vidrio de baja emisividad (Low-E) de control solar de doble plata (FS 0.22-0.28), ensayo HST según EN 14179, y SGP (SentryGlas Plus) para bordes costeros expuestos.", "Cumplimiento transparente en Wuhan: Sincere Glass Wuhan (20,000 m2, vidrio jumbo máximo de 3.3 m x 15 m) suministra certificación 3C de China, certificado de ensayo de fábrica (MTC) de vidrio flotado Tier-1, registros de control de calidad por lote, y soporte de inspección con testigos de SGS/Intertek/TUV a solicitud."]} />

        <h2 id="gcc-import-reality">
          Por Qué los Contratistas de Oriente Medio Importan Vidrio Arquitectónico Directamente desde China
        </h2>
        <p>
          En los megaproyectos de Dubái, Riad, NEOM, Doha y Mascate, los subcontratistas de fachadas y los
          distribuidores de vidrio comercial enfrentan un cuello de botella estructural: los procesadores de vidrio locales del CCG cargan altos costos indirectos en paneles de gran formato, vidrio curvado de radio ajustado y
          laminados multicapa complejos. Abastecerse directamente desde una base de procesamiento integrada en <strong>Wuhan, China</strong>—donde el templado, el autoclavado,
          el ensamblaje de vidrio insulado y las líneas de frita cerámica están bajo un mismo techo—ofrece a los compradores del Golfo tarifas directas de fábrica sin márgenes de empresas comercializadoras.
        </p>
        <p>
          Si es nuevo en la logística global de contenedores o todavía está comparando empresas comercializadoras con fábricas reales,
          combine esta guía regional con nuestra{" "}
          <Link href="/blog/how-to-import-glass-from-china">guía general para importar vidrio desde China</Link> y nuestra{" "}
          <Link href="/blog/architectural-glass-supplier-china-vetting">lista de verificación para evaluar proveedores de vidrio de China</Link>.
          A continuación, nos enfocamos estrictamente en las aduanas, puertos, aranceles y normas de ingeniería para clima desértico del CCG en Oriente Medio.
        </p>

        <h2 id="saber-saso-compliance">
          Aduanas y Cumplimiento del CCG: Normas SABER/SASO, EAU, Catar y Omán
        </h2>
        <p>
          Si bien los seis estados del Consejo de Cooperación del Golfo comparten un arancel aduanero unificado del 5% sobre el vidrio de seguridad arquitectónico (partida HS 7007) y las unidades de vidrio insulado (DVH) (partida HS 7008), la aplicación documental varía marcadamente según el puerto.
          Un envío sin observaciones hacia Jebel Ali puede quedar retenido 10 días en Dammam si se pasa por alto{" "}
          <a href="https://saber.sa/" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline">
            la plataforma SABER
          </a>{" "}
          la conformidad saudita o el marcado de país de origen.
        </p>

        <div className="not-prose my-6 overflow-x-auto rounded-xl border border-[#3A4250]/50 bg-[#1B212C] p-4">
          <table className="w-full min-w-[680px] text-left text-xs border-collapse text-[#CBD5E1]" aria-label="Matriz de aranceles de importación, IVA y cumplimiento normativo para vidrio arquitectónico del CCG por país">
            <caption className="caption-bottom pt-3 text-left text-[11px] text-[#94A3B8]">
              Tabla 1: Arancel de importación, IVA, tiempo de tránsito y normas de cumplimiento obligatorias del CCG para 2026 aplicables al vidrio arquitectónico (HS 7007 / 7008) enviado desde China. Fuente: datos de la fábrica Sincere Glass Wuhan (2026). Datos verificados: 2026-12-24.
            </caption>
            <thead>
              <tr className="border-b border-white/15 text-[#DAA745] uppercase tracking-wider text-[11px]">
                <th scope="col" className="py-2.5 pr-3">Destino CCG</th>
                <th scope="col" className="py-2.5 px-3">Puertos Principales</th>
                <th scope="col" className="py-2.5 px-3">Arancel / IVA</th>
                <th scope="col" className="py-2.5 px-3">Tránsito Marítimo</th>
                <th scope="col" className="py-2.5 pl-3">Documentos Obligatorios de Despacho Aduanero y Conformidad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <th scope="row" className="py-3 pr-3 font-bold text-white align-top">UAE</th>
                <td className="py-3 px-3 align-top">Jebel Ali / Khalifa</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">5% / 5% IVA*</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">18-24 días</td>
                <td className="py-3 pl-3 align-top">
                  Factura Comercial, Lista de Empaque, Certificado de Origen CCPIT, B/L, trámite en Dubai Trade / Mirsal-2. (*IVA aplazable en Zona Franca.)
                </td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 font-bold text-white align-top">Arabia Saudita</th>
                <td className="py-3 px-3 align-top">Dammam / Jeddah</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">5% / 15% IVA</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">20-26 días</td>
                <td className="py-3 pl-3 align-top">
                  <strong>SABER PCoC + SCoC</strong> (SASO), marcado indeleble "Made in China", trámite FASAH, Factura y CoO legalizadas.
                </td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 font-bold text-white align-top">Qatar</th>
                <td className="py-3 px-3 align-top">Puerto Hamad (Doha)</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">IVA 5% / 0%</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">20-27 días</td>
                <td className="py-3 pl-3 align-top">
                  Factura Comercial y CoO certificadas por la Cámara, Lista de Empaque, B/L, despacho aduanero Al Nadeeb, certificados de fábrica/control de calidad.
                </td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 font-bold text-white align-top">Oman</th>
                <td className="py-3 px-3 align-top">Sohar / Muscat</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">IVA 5% / 5%</td>
                <td className="py-3 px-3 align-top whitespace-nowrap">18-25 días</td>
                <td className="py-3 pl-3 align-top">
                  CoO original, Factura Comercial, Lista de Empaque, B/L, registro en el sistema aduanero Bayan, informes de ensayo por lote de fábrica.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <TechNote type="warning" title="Alcance Honesto de Certificación: 3C de China vs. Informes de Terceros GCC">
          Antes de firmar cualquier licitación del GCC, confirme si el consultor del proyecto acepta{" "}
          <strong>3C de China (GB 15763 / GB/T 11944) + certificado de ensayo de fábrica (MTC) de flotado Nivel 1 + ensayo en laboratorio de terceros</strong>.
          Sincere Glass Wuhan no posee sellos de fábrica CE de la UE ni SGCC de EE. UU.; para licitaciones comerciales en Oriente Medio
          que hagan referencia a{" "}
          <a href="https://www.astm.org/c1048-18.html" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline">
            ASTM C1048
          </a>{" "}
          (vidrio templado) o{" "}
          <a href="https://www.astm.org/c1172-19.html" target="_blank" rel="noopener noreferrer" className="text-[#DAA745] underline">
            ASTM C1172
          </a>{" "}
          (vidrio laminado de seguridad), coordinamos ensayos y certificados de inspección presenciados por CNAS, SGS, Intertek o TUV a nivel de lote
          directamente desde nuestra planta en Wuhan.
        </TechNote>

        <h2 id="gcc-customs-workflow">
          Flujo de Despacho Aduanero de 5 Etapas de China al CCG (Prevención de Demoras Portuarias)
        </h2>
        <p>
          La demora portuaria en Jebel Ali, Dammam y Doha se acumula rápidamente una vez que vencen los días libres. Gestionar la documentación de cumplimiento en paralelo
          con la producción de la fábrica de Wuhan elimina el 90% de los retrasos en el despacho aduanero:
        </p>

        {/* SOP v3.0.2 Full-Scenario SSR Static Baseline for GccCustomsFlowSVG */}
        <div className="not-prose my-4 rounded-xl border border-white/10 bg-[#12161F] p-4 text-xs text-[#CBD5E1]">
          <p className="font-bold text-white m-0 mb-2">
            Resumen del Flujo de Trabajo SSR (Las 5 Etapas de Despacho Aduanero del GCC — Verificado 2026-12-24):
          </p>
          <ul className="m-0 pl-4 space-y-1">
            <li><strong>Etapa 1 (Día 1-3, Especificaciones y Bloqueo de Código HS):</strong> Confirmación del cronograma CAD, especificaciones FS (Factor Solar)/HST (ensayo Heat Soak), códigos HS 7007/7008 y marcado "Made in China" en cajón/vidrio.</li>
            <li><strong>Etapa 2 (Día 4-22, Producción y Control de Calidad):</strong> Fabricación en Wuhan + certificación 3C de China, certificado de ensayo de fábrica (MTC) Tier-1, e inspección de testigo opcional por SGS/Intertek/TUV antes del sellado del cajón.</li>
            <li><strong>Etapa 3 (Día 18-25, Documentos SABER y CoO):</strong> Registro en paralelo del PCoC/SCoC SABER de Arabia Saudita y del Certificado de Origen avalado por la Cámara CCPIT antes del cierre de carga del buque.</li>
            <li><strong>Etapa 4 (Día 23-45, Encajonado y Transporte Marítimo):</strong> Cajones de madera contrachapada libres de fumigación, con papel intercalado y desecantes, cargados vía Shanghai/Ningbo (18-27 días de tránsito marítimo).</li>
            <li><strong>Etapa 5 (Día 45-50, Despacho Aduanero GCC):</strong> Presentación de B/L, CoO avalado, Factura y SCoC SABER en Dubai Trade / FASAH / Al Nadeeb / Bayan, utilizando el período de detención libre de 14 días previamente negociado.</li>
          </ul>
        </div>

        <GccCustomsFlowSVG />

        <h2 id="landed-cost-calculator">
          Desglose de Costos Desembarcados 2026: Jebel Ali, Dammam, Doha y Mascate
        </h2>
        <p>
          <strong>CIF frente a FOB</strong> se define como la asignación de la responsabilidad de flete marítimo
          y seguro marítimo: bajo <strong>FOB (Free On Board)</strong>, Sincere Glass entrega el vidrio encajonado a bordo
          del buque en Shanghai o Ningbo, y su agente de carga controla el flete marítimo y la detención
          en destino; bajo <strong>CIF (Cost, Insurance, and Freight)</strong>, reservamos el tramo marítimo y el seguro
          marítimo ICC-A hasta su puerto GCC, mientras su agente aduanal gestiona el despacho aduanero local.
        </p>

        {/* SG-ART46-GROK-POLISH-V1 - Copy-friendly SSR Landed Cost Comparison Table (4 GCC Ports) */}
        <div className="not-prose my-6 overflow-x-auto rounded-xl border border-[#3A4250]/50 bg-[#1B212C] p-4">
          <table className="w-full min-w-[680px] text-left text-xs border-collapse text-[#CBD5E1]" aria-label="Comparativa 2026 de flete portuario China-Medio Oriente GCC, aranceles aduaneros, IVA y costo indicativo de vidrio puesto en destino">
            <caption className="caption-bottom pt-3 text-left text-[11px] text-[#94A3B8]">
              Tabla 2: Flete marítimo China-GCC 2026 (20'GP vs. 40' Open-Top), tasas de arancel/IVA y costo indicativo puesto en destino para DVH Low-E Solar Doble Plata (6T+12Ar+6T, base FOB Wuhan $42-$58/m²). Fuente: datos de fábrica Sincere Glass Wuhan (2026). Datos verificados: 2026-12-24.
            </caption>
            <thead>
              <tr className="border-b border-white/15 text-[#DAA745] uppercase tracking-wider text-[11px]">
                <th scope="col" className="py-2.5 pr-3">Puerto GCC</th>
                <th scope="col" className="py-2.5 px-3">Transit</th>
                <th scope="col" className="py-2.5 px-3">Flete 20'GP</th>
                <th scope="col" className="py-2.5 px-3">40&apos;OT (Jumbo)</th>
                <th scope="col" className="py-2.5 px-3">Arancel + IVA</th>
                <th scope="col" className="py-2.5 pl-3">DVH Low-E Puesto en Destino (est.)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Jebel Ali, EAU</th>
                <td className="py-2.5 px-3 whitespace-nowrap">18-24 días</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$1,650 - $2,450</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$3,600 - $5,200</td>
                <td className="py-2.5 px-3 whitespace-nowrap">5% + 5% IVA*</td>
                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$52 - $72 / m&sup2;</td>
              </tr>
              <tr>
                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Dammam / Jeddah, Arabia Saudita</th>
                <td className="py-2.5 px-3 whitespace-nowrap">20-26 días</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$1,850 - $2,750</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$3,900 - $5,600</td>
                <td className="py-2.5 px-3 whitespace-nowrap">5% + 15% IVA + SABER</td>
                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$58 - $82 / m&sup2;</td>
              </tr>
              <tr>
                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Puerto Hamad, Qatar</th>
                <td className="py-2.5 px-3 whitespace-nowrap">20-27 días</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$1,800 - $2,650</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$3,850 - $5,500</td>
                <td className="py-2.5 px-3 whitespace-nowrap">5% + 0% IVA</td>
                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$51 - $70 / m&sup2;</td>
              </tr>
              <tr>
                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Sohar / Muscat, Omán</th>
                <td className="py-2.5 px-3 whitespace-nowrap">18-25 días</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$1,750 - $2,550</td>
                <td className="py-2.5 px-3 whitespace-nowrap">$3,750 - $5,350</td>
                <td className="py-2.5 px-3 whitespace-nowrap">5% + 5% IVA</td>
                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$53 - $73 / m&sup2;</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 mb-0 pt-2.5 border-t border-white/10 text-[11px] text-[#94A3B8]">
            <strong className="text-white">Líneas Base Core 2026 FOB Wuhan:</strong> Vidrio templado HST 12 mm ($26-$35/m²) | DVH Low-E doble plata ($42-$58/m²) | Laminado 10+1.52SGP+10 ($72-$98/m²) | Laminado jumbo 3.3 m x 15 m ($92-$145/m²). *IVA de EAU diferible en la Zona Franca de Jebel Ali.
          </p>
        </div>

        <MiddleEastLandedCostCalculator />

        <CostDisclaimer />

        <p>
          ¿Necesita el recuento exacto de contenedores, los pesos de izado para grúa, o la comparación entre contenedor 20'GP y 40' Open-Top para un
          BOQ multi-espesor? Procese su programación con nuestro{" "}
          <Link href="/tools/glass-weight-calculator">Calculadora de Peso de Vidrio y Aparejo</Link> and{" "}
          <Link href="/tools/glass-container-load-calculator">Calculadora de Carga de Contenedor de Vidrio</Link>, o revise
          las especificaciones de embalaje en nuestro{" "}
          <Link href="/blog/glass-shipping-container-loading-guide">guía de carga de contenedor</Link>, o compare precios de láminas intermedias y cajones en nuestro{" "}
          <Link href="/blog/laminated-glass-cost">desglose de costos de vidrio laminado 2026</Link>.
        </p>

        <LeadMagnetCTA articleSlug={SLUG} variant="inline" />

        <h2 id="gulf-climate-specs">
          Especificación de Vidrio para el Calor del Golfo de 50°C: Low-E de FS Bajo, HST y SGP (SentryGlas Plus)
        </h2>
        <p>
          Las fachadas de Medio Oriente operan bajo radiación solar extrema (más de 1,000 W/m² de irradiancia pico) y
          temperaturas ambientales de verano superiores a 50°C, lo que eleva la temperatura superficial del vidrio exterior
          con tinte oscuro o recubrimiento a 65–75°C. Copiar directamente una especificación de aislamiento térmico de invierno europea en una torre de Dubái o
          Riad genera cargas de refrigeración desorbitadas y fisuras por estrés térmico.
        </p>
        <p>
          <strong>Ensayo de Choque Térmico (HST)</strong> se define como un ensayo destructivo secundario en horno (según EN 14179,
          que mantiene el vidrio templado a 290°C ± 10°C durante 2–4 horas) que obliga a las
          inclusiones inestables de sulfuro de níquel (NiS) a fracturarse dentro de la fábrica en lugar de estallar espontáneamente en
          un muro cortina del Golfo expuesto al sol. Combine siempre el HST con vidrio templado de baja emisividad (Low-E){" "}
          <Link href="/blog/tempered-low-e-glass">doble plata o triple plata</Link> en la Superficie #2 (apuntando a un FS (Factor Solar)
          de 0.22–0.28) y cambie a ionoplast SGP (SentryGlas Plus) en los bordes costeros expuestos.
        </p>

        {/* SOP v3.0.2 Full-Scenario SSR Static Baseline for GulfClimateSpecMatrix */}
        <div className="not-prose my-4 rounded-xl border border-white/10 bg-[#12161F] p-4 text-xs text-[#CBD5E1]">
          <p className="font-bold text-white m-0 mb-2">
            Resumen SSR de las 4 Zonas de Construcción del Golfo (2026 FOB Wuhan):
          </p>
          <ul className="m-0 pl-4 space-y-1">
            <li><strong>Muro Cortina de Gran Altura:</strong> Low-E doble plata 6T/8T (#2) + 12-16Ar + 6T/8T transparente (HST obligatorio, FS 0.22-0.28, $42-$68/m²).</li>
            <li><strong>{"Lobby Jumbo para Hoteles y Centros Comerciales (>3.6 m):"}</strong> 12T + 1.52 SGP (SentryGlas Plus) + 12T extraclaro hasta 3.3 m x 15 m (HST + contenedor de 40' Open-Top, $92-$145/m²).</li>
            <li><strong>Claraboya / Marquesina Superior:</strong> 8T Low-E solar + 12Ar + 6HS.1.52SGP.6HS (FS ≤ 0.25, protección de borde SGP, $72-$108/m²).</li>
            <li><strong>Villa Costera y Barandilla de Vidrio:</strong> 8T+1.52SGP+8T extraclaro o templado HST de 12-15 mm ($26-$88/m²).</li>
          </ul>
        </div>

        <GulfClimateSpecMatrix />

        <div className="not-prose my-6">
          <InlineQuoteCTA variant="dark" product="Low-E Glass" text="¿Está preparando una licitación de acristalamiento comercial para EAU, Arabia Saudita, Catar u Omán? Envíe su lista de paneles a nuestra fábrica en Wuhan para un desglose FOB / CIF en 24 horas." prefillMessage="Middle East commercial glazing inquiry (UAE/KSA/Qatar/Oman). Requesting 24h FOB Wuhan & CIF quote." />
        </div>

        <h2 id="wuhan-factory-qc-packing">
          Embalaje de Exportación, Inspección por Terceros y Verificación de la Fábrica de Wuhan
        </h2>
        <p>
          El transporte marítimo de larga distancia desde el este de China, a través del Mar de China Meridional y el Estrecho de Malaca hasta el Golfo Pérsico, expone las cajas de vidrio a severas variaciones de condensación diurna. Sin un interfoliado adecuado y control de humedad, la humedad alcalina atrapada entre las hojas de vidrio flotado provoca corrosión superficial iridiscente permanente ("neblina blanca") antes de que el contenedor llegue siquiera a Jebel Ali.
        </p>
        <p>
          En nuestra base de producción de 20,000 m² en <strong>Wuhan, China</strong>, cada lote de exportación se somete
a tres medidas de protección física antes de la carga del contenedor:
        </p>
        <ol>
          <li>
            <strong>Inspección de Superficie, Bordes y Deleción de Low-E con Luz Intensa:</strong> Equipos de control de calidad de guante blanco revisan
cada vidrio templado, laminado y{" "}
            <Link href="/products/insulated-glass">unidad de vidrio insulado (DVH)</Link> en busca de astillas de borde, deleción de capa blanda en el borde de 10–15 mm, y continuidad del sello doble de silicona.
          </li>
          <li>
            <strong>Embalaje de Exportación Anti-Humedad:</strong> Papel intercalado (o separadores de corcho para Low-E/DVH) entre
            cada hoja, envoltura de plástico con barrera de vapor con bolsas de desecante de sílice dentro de cajones de madera contrachapada libres de fumigación,
            reforzados con flejes de acero y protectores de esquina (o caballetes de acero soldados para{" "}
            <Link href="/products/jumbo-glass">Vidrio jumbo de 3.3 m x 15 m</Link>).
          </li>
          <li>
            <strong>Fotos/Video previos al envío y testificación por terceros:</strong> Compartimos fotos de conteo cajón por cajón,
            videos de carga y registros de control de calidad por lote antes del pago del saldo, y damos la bienvenida a inspectores
            de SGS, Intertek o TUV en nuestras instalaciones en Wuhan.
          </li>
        </ol>

        <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start rounded-2xl border border-[#3A4250]/50 bg-[#1B212C] p-5">
          <div>
            <div className="overflow-hidden rounded-xl border border-white/10">
              <YouTubeEmbed videoId="qV2tcI5b4EY" title="Inspección de Superficie, Bordes y Eliminación de Low-E en Vidrio Arquitectónico - Sincere Glass Wuhan" aspectRatio="16/9" />
              <VideoSchema videoId="qV2tcI5b4EY" name="Architectural Glass Surface, Edge & Low-E Deletion Inspection - Sincere Glass Wuhan" description="Inspección de control de calidad con linterna de alta intensidad de bordes de vidrio insulado con sello doble y eliminación de borde Low-E de 10-15 mm en la fábrica de Sincere Glass en Wuhan, China." uploadDate="2026-12-22" duration="PT14S" />
            </div>
            <p className="mt-2.5 text-xs font-semibold text-white">
              Control de Calidad de Bordes y Sello Low-E con Linterna (Wuhan, China)
            </p>
            <p className="mt-1 text-xs text-[#8B95A5]">
              Verificación de la eliminación de borde de 10-15 mm y la integridad del sello doble de silicona antes del encajonado de exportación para el calor del Golfo.
            </p>
          </div>
          <div>
            <div className="overflow-hidden rounded-xl border border-white/10">
              <YouTubeEmbed videoId="W48ZuA9k2C8" title="Verificación de Pedido por Lote y Caballetes A Previa al Envío - Sincere Glass Wuhan" aspectRatio="16/9" />
              <VideoSchema videoId="W48ZuA9k2C8" name="Pre-Shipment Batch Order & A-Frame Verification - Sincere Glass Wuhan" description="Verificación de orden de trabajo por lote, hoja por hoja, en caballetes de acero antes del encajonado de madera contrachapada para exportación en la fábrica de Sincere Glass en Wuhan, China." uploadDate="2026-12-22" duration="PT14S" />
            </div>
            <p className="mt-2.5 text-xs font-semibold text-white">
              Verificación de Orden de Trabajo por Lote en Caballetes A (Wuhan, China)
            </p>
            <p className="mt-1 text-xs text-[#8B95A5]">
              Conteo dimensional hoja por hoja contrastado con su lista de empaque y el manifiesto de exportación SABER / CoO.
            </p>
          </div>
        </div>

        <div className="not-prose my-6 rounded-xl border border-white/10 bg-[#1B212C] p-4 flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative w-full sm:w-48 aspect-[16/9] shrink-0 overflow-hidden rounded-lg border border-white/10">
            <Image src="/images/equipment/tempering/1.webp" alt="Horno de templado de vidrio arquitectónico por convección forzada en la fábrica de Sincere Glass en Wuhan, China" fill className="object-cover" sizes="(max-width: 640px) 100vw, 192px" />
          </div>
          <div className="text-xs text-[#CBD5E1] space-y-1">
            <p className="font-bold text-white m-0">
              Base de Producción Directa de Doble Fábrica en Wuhan (20,000 m²)
            </p>
            <p className="m-0">
              Hornos de templado por convección forzada para Low-E de capa blanda, autoclave para vidrio jumbo de 3.3 m x 15 m, templado curvado de un solo eje
              (Rmin 500 mm), y líneas automatizadas de DVH con relleno de argón—todo bajo un mismo techo con cotizaciones
              FOB/CIF detalladas en 24 horas.
            </p>
          </div>
        </div>

        <h2 id="faq">Preguntas Frecuentes sobre Importación de Vidrio, SABER y Flete en Oriente Medio</h2>
        {/* SG-ART47-SEA-IMPORT-V1 */}
        <div className="not-prose my-6 rounded-xl border border-[#3A4250]/60 bg-[#181B22] p-4 text-sm text-[#C4CBD6]">
          <strong className="text-[#F2F0ED]">Guía de Importación para ASEAN: </strong>
          ¿Gestiona proyectos tanto en el Golfo como en ASEAN? Compare nuestra guía SABER del CCG con nuestra <Link href="/blog/importing-architectural-glass-from-china-to-southeast-asia" className="font-semibold text-[#DAA745] underline underline-offset-2">Guía de importación de vidrio arquitectónico y FORM E de China al Sudeste Asiático</Link>.
        </div>
        <FAQ items={faqItems} title="Importación de vidrio arquitectónico a los Emiratos Árabes Unidos, Arabia Saudita, Qatar y Omán" />

        <RelatedProductsCards slugs={["low-e-glass", "insulated-glass", "laminated-glass", "jumbo-glass"]} />

        <LeadMagnetCTA articleSlug={SLUG} variant="footer" />
      </BlogArticleLayout>
    </>;
}