import type { Metadata } from "next";
import Link from "@/_i18n/es/components/LocalizedLink";
import CertificationsClient from "@/_i18n/es/components/certifications/CertificationsClient";
import manifest from "@/lib/test-reports-manifest.json";
const WITC_REPORT_COUNT = ["tempered", "laminated", "insulated", "lowE"].reduce((n, k) => n + ((manifest as any)[k]?.length || 0), 0);
import { makeAlternates } from "@/lib/i18n";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
export const metadata: Metadata = {
  title: "Certificaciones e Informes de Ensayo Independientes",
  description: `${WITC_REPORT_COUNT} independent test reports from WITC (CMA-accredited lab), covering every architectural glass specification Sincere Glass produces. Verified under GB 15763.2-2005.`,
  alternates: makeAlternates("/certifications", "es")
};
type Item = {
  label: string;
  url: string;
  filename: string;
  spec?: string;
};
export default function CertificationsPage() {
  const q = (manifest as unknown as {
    qualifications: Item[];
  }).qualifications;
  const ccc = (manifest as unknown as {
    cccReports: Item[];
  }).cccReports;
  return <main className="bg-[#FAFAF8]">
      <section className="relative bg-[#1C1F26] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "radial-gradient(circle at 20% 50%, #DAA745 0%, transparent 50%)"
      }} />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#DAA745] mb-4">
            Verificado de Forma Independiente · Muestreado por Organismos Gubernamentales
          </p>
          <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
            Certificaciones e Informes de Ensayo
          </h1>
          <p className="text-lg md:text-xl text-[#8B95A5] max-w-3xl mx-auto mb-8">
            Cada especificación que producimos es verificada por terceros por WITC, laboratorio acreditado por CMA, bajo muestreo aleatorio de vigilancia gubernamental — no mediante muestras seleccionadas por el propio fabricante.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="px-4 py-2 border border-[#DAA745]/40 rounded-full text-[#DAA745]">Laboratorio Acreditado CMA</span>
            <span className="px-4 py-2 border border-white/20 rounded-full">GB 15763.2-2005</span>
            <span className="px-4 py-2 border border-white/20 rounded-full">{WITC_REPORT_COUNT} Informes Disponibles</span>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FAFAF8]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-widest text-[#8B95A5] mb-3">01 — Calificaciones de la Empresa</p>
            <h2 className="text-3xl md:text-4xl font-serif text-[#1C1F26] mb-4">Certificación Nacional Obligatoria China (3C)</h2>
          </div>
          <div className="grid gap-4">
            {q.map(item => <a key={item.filename} href={item.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-6 p-6 bg-white border border-[#E5E5E0] rounded-lg hover:border-[#DAA745] hover:shadow-lg transition-all">
                <div className="w-14 h-14 flex-shrink-0 rounded-full bg-[#DAA745]/10 flex items-center justify-center">
                  <svg className="w-7 h-7 text-[#DAA745]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="flex-grow">
                  <div className="text-lg font-medium text-[#1C1F26] mb-1">{item.label}</div>
                  <div className="text-sm text-[#8B95A5]">Certificación 3C CCC · Requisito normativo nacional para vidrio de seguridad</div>
                </div>
                <div className="text-[#DAA745] group-hover:translate-x-1 transition-transform whitespace-nowrap">Descargar PDF →</div>
              </a>)}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-widest text-[#8B95A5] mb-3">02 — Informes de Fábrica 3C</p>
            <h2 className="text-3xl md:text-4xl font-serif text-[#1C1F26] mb-4">Informes 3C por Línea de Producto</h2>
            <p className="text-[#3A4250] max-w-2xl mx-auto">
              Informes de certificación 3C a nivel de fábrica que abarcan nuestras líneas de producción de vidrio laminado y vidrio insulado.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {ccc.map(item => <a key={item.filename} href={item.url} target="_blank" rel="noopener noreferrer" className="group p-6 bg-[#FAFAF8] border border-[#E5E5E0] rounded-lg hover:border-[#DAA745] hover:shadow-md transition-all">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-2">Informe 3C CCC</div>
                <div className="text-base font-medium text-[#1C1F26] mb-3">{item.label}</div>
                <div className="text-sm text-[#DAA745] group-hover:translate-x-1 transition-transform inline-block">Descargar PDF →</div>
              </a>)}
          </div>
        </div>
      </section>

      <CertificationsClient />

      {/* SG-QC-VIDEO-202612 */}
      <section className="py-16 md:py-20 bg-[#1C1F26] text-[#F2F0ED] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-2">
              Evidencias de control de calidad en planta (Wuhan, China)
            </p>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#F2F0ED] mb-3">
              Vea nuestra inspección interna y la documentación del laboratorio CMA
            </h2>
            <p className="text-sm text-[#8B95A5] leading-relaxed">
              Los certificados solo cuentan cuando los respalda una disciplina diaria en planta. Vea cómo nuestro equipo de control de calidad de Wuhan revisa las hojas terminadas bajo luz de alta intensidad en busca de astillas en los bordes y rayaduras, verifica los parámetros del horno, registra los informes de ensayo acreditados por CMA y comprueba las tolerancias de espesor con calibres pie de rey antes del embalaje para exportación.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden border border-white/10 shadow-xl">
            <YouTubeEmbed videoId="CyLI0Iascvo" title="Inspección interna de calidad del vidrio arquitectónico y ensayos CMA en Sincere Glass Wuhan" aspectRatio="16/9" />
            <VideoSchema videoId="CyLI0Iascvo" name="In-House Architectural Glass Quality Inspection and Testing - Sincere Glass Wuhan" description="Control de calidad en planta en Sincere Glass, Wuhan, China: revisión con linterna de superficies y defectos de borde, monitoreo de los parámetros del horno, verificación del espesor con calibre pie de rey e informes de ensayo de laboratorio acreditado por CMA." uploadDate="2026-12-16" duration="PT27S" />
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#8B95A5]">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <strong className="text-[#F2F0ED] block mb-0.5">1. Detección de defectos</strong>
              Inspección con linterna y guantes para detectar astillas en los bordes, rayaduras e inclusiones visibles.
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <strong className="text-[#F2F0ED] block mb-0.5">2. Precisión dimensional</strong>
              Verificación del espesor con calibre pie de rey y registro de los parámetros del horno de templado.
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <strong className="text-[#F2F0ED] block mb-0.5">3. Informes verificados</strong>
              Informes 3C de China + MTC de primer nivel + informes de laboratorio CMA; SGS / Intertek / TUV bajo pedido.
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1C1F26] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif mb-6">Por Qué Esto Es Relevante para Compradores Internacionales</h2>
          <div className="grid md:grid-cols-3 gap-8 text-left mt-10">
            <div>
              <div className="text-[#DAA745] text-sm font-semibold uppercase tracking-wider mb-3">Muestras No Seleccionadas por la Empresa</div>
              <p className="text-[#8B95A5] leading-relaxed">Las muestras fueron recogidas por la Administración Municipal de Supervisión de Mercado de Wuhan en el marco de una inspección aleatoria de vigilancia — nosotros no elegimos qué se envió al laboratorio.</p>
            </div>
            <div>
              <div className="text-[#DAA745] text-sm font-semibold uppercase tracking-wider mb-3">Acreditado CMA</div>
              <p className="text-[#8B95A5] leading-relaxed">WITC cuenta con la Acreditación de Metrología de China (CMA N.º 251700340165), el mismo marco bajo el cual operan los laboratorios signatarios de ILAC/MRA.</p>
            </div>
            <div>
              <div className="text-[#DAA745] text-sm font-semibold uppercase tracking-wider mb-3">Conjunto Completo de Parámetros</div>
              <p className="text-[#8B95A5] leading-relaxed">Cada informe cubre resistencia al impacto, fragmentación, impacto de saco de golpe, tensión superficial y choque térmico — la batería completa de GB 15763.2 con resultados numéricos específicos.</p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10">
            <Link href="/contact" className="inline-block px-8 py-4 bg-[#DAA745] text-[#1C1F26] font-medium rounded-md hover:bg-[#DAA745]/90 transition-colors">
              Solicitar Especificaciones para Su Proyecto →
            </Link>
          </div>
        </div>
      </section>
    </main>;
}