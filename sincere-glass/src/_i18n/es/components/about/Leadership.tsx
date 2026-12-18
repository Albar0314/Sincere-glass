"use client";

// SG-EEAT-ENTITY-V1: Real leadership & technical governance profiles linked to /about#person JSON-LD nodes
import Link from "next/link";
import { useInView } from "@/lib/useInView";
const teamMembers = [{
  id: "lichuanren",
  initials: "\u674e",
  name: "Li Chuanren \u00b7 \u674e\u4f20\u4ec1",
  role: "Presidente y Fundador (desde 2005)",
  location: "Wuhan y Honghu, Hubei, China",
  credentials: ["Founded Sincere Glass in 2005; 15+ years building architectural glass deep-processing operations", "Honored as one of Wuhan's Top 10 Outstanding Entrepreneurs (2010)", "Oversees dual-factory capital investment, 3.3m x 15m jumbo line expansion, and China 3C quality governance"],
  bio: "Bajo el liderazgo del Presidente Li, Sincere Glass pasó de un único taller de vidrio templado en Wuhan a dos plantas de fabricación coordinadas que suman 20,000 m² entre Wuhan y Honghu, y trabaja directamente con las principales plantas chinas de vidrio flotado para suministrar vidrio arquitectónico plano, curvado, laminado, insulado, de baja emisividad (Low-E) y con frita cerámica.",
  profileUrl: null as string | null,
  profileLabel: null as string | null
}, {
  id: "licheng",
  initials: "LC",
  name: "Li Cheng",
  role: "Director Ejecutivo y Autor Técnico Principal",
  location: "Wuhan, Hubei, China",
  credentials: ["Directs factory operations, raw float procurement, and international B2B export logistics (FOB / CIF Shanghai & Ningbo)", "Lead author of Sincere Glass's 40+ architectural glass specification, costing, and sourcing guides", "Direct point of contact for facade contractors, fabricators, and project buyers across the Middle East, Southeast Asia, South Asia, and Latin America"],
  bio: "Li Cheng conecta la realidad de producción en planta en Wuhan con la compra internacional de proyectos. Cada guía para compradores y desglose de costos publicados bajo su nombre refleja ciclos reales de horno, pesos de embalaje y tolerancias de vidrio en bruto registrados en nuestras propias líneas de producción.",
  profileUrl: "https://www.linkedin.com/in/%E5%9F%8E-%E6%9D%8E-3136a7441/",
  profileLabel: "Verify on LinkedIn"
}, {
  id: "albar",
  initials: "AL",
  name: "Albar",
  role: "Responsable Técnico y Revisor de Especificaciones",
  location: "Documentación de Ingeniería y Calidad",
  credentials: ["Technical reviewer for all specification guides, building-code tables, and interactive glazing calculators on sincereglass.com", "Audits ASTM C1048 / C1036 / E1300 / E2190, EN 12150 / 1279 / 14449 / 14179, and GB 15763 compliance citations", "Validates max-panel-size, bend-radius, thermal-ROI, and container-load calculator models against factory equipment envelopes"],
  bio: "Albar dirige la verificación técnica de nuestra documentación de ingeniería y de nuestras herramientas interactivas de especificación. Garantiza que los límites de deflexión publicados, las hipótesis sobre perfil separador y relleno de gas, y las reglas de posición de superficie se ajusten estrictamente a los estándares ejecutables de fábrica.",
  profileUrl: "/tools",
  profileLabel: "Inspect Engineering Calculators"
}];
export default function Leadership() {
  const {
    ref,
    isInView
  } = useInView();
  return <section id="leadership" className="py-20 md:py-28 bg-white" ref={ref}>
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="transition-all duration-700" style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(24px)"
      }}>
          <p className="text-xs text-brand-accent font-semibold uppercase tracking-wider mb-2">
            Las personas detrás de la planta de producción
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark tracking-tight">
            Liderazgo y Gobernanza Técnica
          </h2>
          <p className="mt-3 text-brand-muted max-w-3xl leading-relaxed">
            Cada especificación técnica, calculadora y cotización de fábrica en sincereglass.com cuenta con el respaldo de personal real de gestión e ingeniería, que opera desde nuestras plantas de Wuhan y Honghu, en Hubei, China.
          </p>

          <div className="mt-10 space-y-6">
            {teamMembers.map(person => <article key={person.id} id={person.id} className="scroll-mt-24 p-7 md:p-8 bg-brand-lighter rounded-xl border border-brand-light">
                <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-dark text-[#DAA745] border-2 border-[#DAA745]/50 flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-xl md:text-2xl font-bold">{person.initials}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display text-xl font-bold text-brand-dark">{person.name}</h3>
                        <p className="text-brand-accent text-sm font-semibold mt-0.5">{person.role}</p>
                      </div>
                      <span className="text-xs font-medium text-brand-muted bg-white px-3 py-1 rounded-full border border-brand-light">
                        {person.location}
                      </span>
                    </div>

                    <p className="mt-4 text-sm md:text-base text-brand-muted leading-relaxed">
                      {person.bio}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {person.credentials.map(cred => <li key={cred} className="flex items-start gap-2 text-xs md:text-sm text-brand-dark/80">
                          <span className="text-brand-accent font-bold mt-0.5" aria-hidden="true">&bull;</span>
                          <span>{cred}</span>
                        </li>)}
                    </ul>

                    {person.profileUrl && person.profileLabel && <div className="mt-4">
                        {person.profileUrl.startsWith("http") ? <a href={person.profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark hover:text-brand-accent underline underline-offset-4 transition-colors">
                            {person.profileLabel} &rarr;
                          </a> : <Link href={person.profileUrl} className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark hover:text-brand-accent underline underline-offset-4 transition-colors">
                            {person.profileLabel} &rarr;
                          </Link>}
                      </div>}
                  </div>
                </div>
              </article>)}
          </div>

          {/* Editorial & Technical Verification Policy Strip */}
          <div className="mt-8 rounded-xl border border-[#DAA745]/40 bg-[#1C1F26] p-6 md:p-7 text-[#F2F0ED]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-2">
              Política Editorial y de Verificación de Ingeniería
            </p>
            <h3 className="font-display text-lg font-bold text-[#F2F0ED]">
              Cómo verificamos especificaciones, códigos de construcción y precios de fábrica
            </h3>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-[#C5CCD6] leading-relaxed">
              <div>
                <p className="font-semibold text-[#F2F0ED] mb-1">1. Fundamento Directo en el Taller de Producción</p>
                <p>
                  Los límites dimensionales (hasta 3.3 m × 15 m), los radios de curvatura (R500 mm mín.) y las tolerancias de procesamiento se obtienen directamente de los registros de hornos, autoclaves y líneas de DVH (Vidrio Insulado) de nuestras plantas de Wuhan y Honghu.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#F2F0ED] mb-1">2. Auditoría de Normas Primarias</p>
                <p>
                  Antes de su publicación, las clasificaciones de vidrio de seguridad y los valores térmicos se contrastan con las normas ASTM (C1036, C1048, E1300, E2190), EN (12150, 1279, 14449, 14179) y la norma china GB 15763.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#F2F0ED] mb-1">3. Posicionamiento Transparente de Exportación</p>
                <p>
                  No fabricamos historiales de proyectos en el extranjero. Publicamos capacidades verificables de fábrica, trazabilidad 3C / certificado de ensayo de fábrica (MTC) y flujos de inspección de terceros (CNAS, SGS, Intertek, TUV), para que los compradores puedan auditarnos antes de emitir una orden de compra.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
}