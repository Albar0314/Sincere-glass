// SG-TERMS-PAGE-V1
import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Términos de Venta y Política de Garantía | Sincere Glass",
  description: "Términos de venta B2B para exportación, Incoterms 2020, verificación de pago, inspección de calidad, reclamaciones por daños en tránsito y garantía limitada del producto de Sincere Glass (Wuhan, China).",
  alternates: {
    canonical: "https://sincereglass.com/terms"
  },
  robots: {
    index: true,
    follow: true
  }
};
export default function TermsOfSalePage() {
  return <main className="bg-white text-brand-dark">
      {/* Header Banner */}
      <section className="bg-brand-dark text-white pt-28 pb-14 md:pt-32 md:pb-16">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">
            Condiciones Comerciales y Garantía
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Términos de Venta y Condiciones de Exportación
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed">
            Condiciones comerciales B2B estándar, procedimientos de inspección de calidad, normas de reclamación por tránsito y cobertura de garantía limitada para el vidrio arquitectónico suministrado por Sincere Glass (Wuhan Xincheng Glass Co., Ltd. / Hubei Xinzhicheng Glass Co., Ltd.).
          </p>
          <p className="mt-4 text-xs text-white/50">
            Fecha de entrada en vigor: 17 de diciembre de 2026 · Última actualización: 17 de diciembre de 2026
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-10 text-sm sm:text-base leading-relaxed text-brand-muted">
          {/* Quick Commercial Summary Box */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-black/10 bg-brand-lighter p-4">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold">
                Alcance Comercial
              </p>
              <p className="mt-1 font-display text-base font-bold text-brand-dark">
                B2B Directo de Fábrica
              </p>
              <p className="mt-1 text-xs text-brand-muted">
                MOQ (Pedido Mínimo) estándar de 100 m² (según proyecto para lotes de vidrio curvado a medida)
              </p>
            </div>
            <div className="rounded-xl border border-black/10 bg-brand-lighter p-4">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold">
                Condiciones de Entrega
              </p>
              <p className="mt-1 font-display text-base font-bold text-brand-dark">
                EXW / FOB / CIF
              </p>
              <p className="mt-1 text-xs text-brand-muted">
                Incoterms 2020 a través de los puertos de Wuhan, Shanghái o Ningbo
              </p>
            </div>
            <div className="rounded-xl border border-black/10 bg-brand-lighter p-4">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold">
                Plazo de reclamaciones
              </p>
              <p className="mt-1 font-display text-base font-bold text-brand-dark">
                Aviso de llegada con 72 horas de antelación
              </p>
              <p className="mt-1 text-xs text-brand-muted">
                Evidencia fotográfica y en video al abrir el sello del contenedor
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              1. Alcance y entidades contratantes
            </h2>
            <p>
              Estos Términos de Venta rigen las cotizaciones comerciales, las órdenes de compra y los contratos de suministro de exportación entre compradores empresariales (contratistas, ingenieros de fachada, promotores y distribuidores mayoristas) y{" "}
              <strong className="text-brand-dark">Wuhan Xincheng Glass Co., Ltd.</strong> o su entidad fabricante afiliada{" "}
              <strong className="text-brand-dark">Hubei Xinzhicheng Glass Co., Ltd.</strong>{" "}
              (en conjunto, <strong className="text-brand-dark">&quot;Sincere Glass&quot;</strong>
              ), con operaciones en Wuhan y Honghu, Hubei, China. Cuando una Factura Proforma (PI) firmada o un Contrato de Venta formal especifique condiciones propias del proyecto, el documento firmado prevalece sobre este resumen general.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              2. Cotizaciones, MOQ y aprobación de planos
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Validez de la cotización:</strong> Salvo indicación en contrario en la Factura Proforma, las cotizaciones FOB y CIF son válidas durante 15 días naturales debido a las fluctuaciones del precio del vidrio flotado en bruto y de las tarifas de flete marítimo.
              </li>
              <li>
                <strong className="text-brand-dark">Cantidad Mínima de Pedido (MOQ):</strong> El MOQ comercial estándar es de 100 m² por especificación para vidrio templado plano, vidrio laminado, DVH (Vidrio Insulado), vidrio de baja emisividad (Low-E), vidrio extraclaro y vidrio con frita cerámica. El vidrio curvado personalizado o los lotes de prueba de menos de 100 m² se evalúan por proyecto según el utillaje y el aprovechamiento de los cajones.
              </li>
              <li>
                <strong className="text-brand-dark">Aprobación de Producción:</strong> Dado que el vidrio templado y el vidrio laminado no pueden recortarse ni perforarse después del procesamiento, la producción se inicia únicamente tras la confirmación por parte del comprador del plano de acristalamiento final, los planos de taller en CAD (diámetros de perforación, muescas, radios de curvatura y cara del recubrimiento) y la recepción del anticipo.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              3. Condiciones de Pago y Verificación Antifraude
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">T/T Estándar:</strong> Anticipo del 30% a la confirmación del pedido para asegurar la asignación de vidrio flotado en bruto y la programación de producción; saldo del 70% antes del embarque (o contra copia del Conocimiento de Embarque (B/L) cuando así se acuerde en el Contrato de Venta).
              </li>
              <li>
                <strong className="text-brand-dark">Carta de Crédito (L/C):</strong> Podrá aceptarse una L/C irrevocable a la vista emitida por un banco internacional de primer nivel para contratos de múltiples contenedores que cumplan los requisitos.
              </li>
              <li>
                <strong className="text-brand-dark">Aviso de Seguridad en Transferencias:</strong> Sincere Glass nunca modifica los datos bancarios del beneficiario mediante direcciones de correo electrónico de terceros no verificadas. Confirme siempre las instrucciones de pago directamente a través de{" "}
                <strong className="text-brand-dark">inquiry@sincereglass.com</strong> y mediante verificación por voz o videollamada en nuestra línea oficial de WhatsApp antes de transferir los fondos.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              4. Plazos de Entrega y Tolerancias de Fabricación
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Plazos de Entrega Habituales:</strong> 7–15 días hábiles para vidrio templado o vidrio laminado plano estándar; 15–25 días hábiles para unidades de vidrio insulado (DVH), paneles jumbo (hasta 3.3 m × 15 m), vidrio templado/laminado curvado o pedidos de frita cerámica personalizados, contados desde la recepción del anticipo y la aprobación final de los planos CAD.
              </li>
              <li>
                <strong className="text-brand-dark">Estándares Dimensionales y Visuales:</strong>{" "}
                Salvo que el Contrato de Venta especifique una tolerancia de proyecto más estricta, las tolerancias de fabricación (dimensiones, espesor, trabajo de cantos, curvatura general y distorsión por ondulación de rodillos) se rigen por las normas chinas GB 15763 / GB 11614 y por los umbrales de referencia equivalentes de ASTM C1048 / C1172 o EN 12150 / EN 14449.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              5. Inspección de Calidad, Cumplimiento y Documentación de Exportación
            </h2>
            <p className="mb-3">
              Cada lote de exportación se somete a una inspección interna en fábrica (inspección de bordes y superficie con iluminación de alta intensidad, verificación del espesor con calibre vernier y muestreo de fragmentación en horno) antes del embalaje en cajones.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Documentación estándar:</strong> Certificación de vidrio de seguridad 3C (CCC) de China, certificados de ensayo de fábrica (MTC) del vidrio flotado de materia prima de primer nivel, informe de control de calidad interno del lote, Factura Comercial, Lista de Empaque y Conocimiento de Embarque.
              </li>
              <li>
                <strong className="text-brand-dark">Inspección de terceros y despacho regional:</strong>{" "}
                A solicitud del comprador, en la confirmación del pedido, se puede coordinar la inspección previa al embarque o ensayos de lote específicos del proyecto a través de CNAS, SGS, Intertek o TUV, así como certificados de origen ASEAN FORM E y apoyo para el cumplimiento de SABER / SASO.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              6. Embalaje de Exportación, Entrega y Reclamaciones por Daños en Tránsito
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Embalaje de exportación en cajones:</strong> El vidrio se embala en cajones de madera contrachapada de exportación libres de fumigación o en caballetes de acero en A, con papel separador antihongos o almohadillas de corcho, envoltura impermeable y maderas de arriostramiento para el contenedor, aptos para rutas marítimas de alta humedad.
              </li>
              <li>
                <strong className="text-brand-dark">Transferencia de riesgo:</strong> La entrega y la transferencia de riesgo se rigen por la regla Incoterms 2020 indicada en la Factura Proforma (EXW Wuhan, FOB Wuhan/Shanghai/Ningbo o CIF puerto de destino).
              </li>
              <li>
                <strong className="text-brand-dark">Procedimiento de reclamación dentro de las 72 horas posteriores a la llegada:</strong> Los compradores deben inspeccionar el estado de los cajones al abrir el contenedor y notificar a Sincere Glass por escrito dentro de las 72 horas posteriores a la entrega, adjuntando las etiquetas con números de serie de los cajones, fotografías de los sellos del contenedor y evidencia clara en video o fotografía de cualquier faltante, rotura o defecto de fabricación. Las unidades con defecto de fábrica verificado se reemplazan a nuestro cargo o se acreditan contra el pedido; en envíos CIF, brindamos todo el apoyo documental para las reclamaciones del seguro de carga marítima.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              7. Garantía Limitada del Producto
            </h2>
            <p className="mb-3">
              Sujeto al almacenamiento, la manipulación, el drenaje del marco y la instalación del acristalamiento adecuados, conforme a las directrices reconocidas de acristalamiento arquitectónico, Sincere Glass garantiza que los productos cumplen con las especificaciones de la Factura Proforma acordada en el momento de la entrega y ofrece:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Unidades de Vidrio Insulado (DVH):</strong> Garantía limitada de 5 años desde la fecha de envío contra la obstrucción material de la visión causada por polvo interno o condensación de humedad resultantes de fallas en el sello primario/secundario del borde.
              </li>
              <li>
                <strong className="text-brand-dark">Vidrio Laminado de Seguridad:</strong> Garantía limitada de 5 años desde la fecha de envío contra la delaminación visible de la lámina intermedia o la formación de burbujas en el borde que excedan las tolerancias aplicables de acristalamiento arquitectónico (PVB/SGP).
              </li>
              <li>
                <strong className="text-brand-dark">Exclusiones:</strong> Esta garantía no cubre roturas posteriores a la entrega, roturas espontáneas de vidrio templado sin ensayo de choque térmico (sin HST) debidas a inclusiones de sulfuro de níquel (NiS), vidrio expuesto a agua estancada o a selladores ácidos/con solventes incompatibles, rayaduras superficiales posteriores a la entrega, ni daños derivados de movimientos estructurales o de una instalación inadecuada. La responsabilidad se limita estrictamente al suministro de vidrio de reposición (FOB Wuhan) o a una nota de crédito proporcional sobre la factura de las unidades defectuosas, y excluye mano de obra en obra, uso de grúas o daños consecuentes al proyecto.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              8. Modificaciones de Pedidos Personalizados, Cancelación y Fuerza Mayor
            </h2>
            <p>
              Dado que el vidrio arquitectónico se fabrica según dimensiones, patrones de perforación y especificaciones de recubrimiento propios de cada proyecto, los pedidos confirmados no pueden cancelarse ni modificarse sin costo una vez iniciado el corte del vidrio flotado en bruto. Toda revisión aprobada después del corte se facturará por el material y los costos de procesamiento ya realizados. Ninguna de las partes será responsable por retrasos causados por eventos de fuerza mayor (incluidos condiciones climáticas severas, congestión portuaria, retenciones aduaneras o interrupciones regulatorias fuera de un control razonable).
            </p>
          </div>

          {/* Contact & Legal Cross-Links */}
          <div className="rounded-xl border border-black/10 bg-brand-lighter p-6">
            <h2 className="font-display text-lg font-bold text-brand-dark mb-3">
              9. Contrato y Consultas de Calidad
            </h2>
            <p className="mb-3">
              ¿Necesita un Contrato de Venta personalizado, un modelo de Factura Proforma o un cronograma de inspección previa al embarque para su proyecto? Contacte directamente a nuestro equipo de exportación en Wuhan:
            </p>
            <ul className="space-y-1.5 text-sm text-brand-dark">
              <li>
                <strong>Empresa:</strong> Sincere Glass (Wuhan Xincheng Glass Co., Ltd. / Hubei Xinzhicheng Glass Co., Ltd.)
              </li>
              <li>
                <strong>Dirección:</strong> Wujin Industrial Park, Hannan District, Wuhan, Hubei, China
              </li>
              <li>
                <strong>Correo electrónico:</strong>{" "}
                <a href="mailto:inquiry@sincereglass.com" className="underline decoration-brand-accent underline-offset-2 hover:text-brand-accent">
                  inquiry@sincereglass.com
                </a>
              </li>
              <li>
                <strong>WhatsApp:</strong>{" "}
                <a href="https://wa.me/8615927343932" target="_blank" rel="noopener noreferrer" className="underline decoration-brand-accent underline-offset-2 hover:text-brand-accent">
                  +86 159 2734 3932
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/certifications" className="px-4 py-2 rounded-md bg-brand-dark text-white text-xs font-semibold hover:bg-brand-dark/90 transition-colors">
                Ver Certificaciones y Control de Calidad
              </Link>
              <Link href="/privacy" className="px-4 py-2 rounded-md border border-black/15 text-brand-dark text-xs font-semibold hover:border-brand-dark transition-colors">
                Política de Privacidad
              </Link>
              <Link href="/contact" className="px-4 py-2 rounded-md border border-black/15 text-brand-dark text-xs font-semibold hover:border-brand-dark transition-colors">
                Contactar al Equipo de Exportación
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>;
}