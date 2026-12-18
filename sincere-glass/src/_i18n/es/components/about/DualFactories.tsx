"use client";

// SG-EEAT-ENTITY-V1: Unified 20,000 m2 combined footprint + legal entities + global export positioning
import Image from "next/image";
import { useInView } from "@/lib/useInView";
const factories = [{
  name: "Sede Central y Planta de Procesamiento de Wuhan",
  legalEntity: "Wuhan Xincheng Glass Co., Ltd. (\u6b66\u6c49\u6b23\u57ce\u73bb\u7483\u6709\u9650\u516c\u53f8)",
  label: "Desde 2005 · Sede central",
  location: "Wujin Industrial Park, Hannan District, Wuhan, Hubei, China",
  roleTag: "Core architectural safety glass, custom fabrication & export coordination",
  image: "/images/hero-factory.jpg",
  features: ["Corte CNC, pulido de bordes, hornos de templado plano y curvo (radio mínimo R500 mm)", "Autoclaves de laminado de alta presión (PVB (polivinil butiral) / SGP (SentryGlas Plus)) y línea propia de serigrafía con frita cerámica", "120+ empleados y 10 ingenieros técnicos en nuestras operaciones de Hubei", "Despacho terrestre directo a los puertos marítimos de Shanghái y Ningbo para pedidos de exportación FOB / CIF"]
}, {
  name: "Base de Procesamiento Profundo de Vidrio Jumbo de Honghu",
  legalEntity: "Hubei Xinzhicheng Glass Co., Ltd. (\u6e56\u5317\u6b23\u4e4b\u57ce\u73bb\u7483\u6709\u9650\u516c\u53f8)",
  label: "Desde 2019 · Base Jumbo",
  location: "Parque Industrial del Municipio de Xintan, Honghu, Hubei, China",
  roleTag: "Oversized 3.3 m x 15 m jumbo tempering, lamination & automated IGU base",
  image: "/images/factory-exterior.jpg",
  features: ["4 líneas de corte inteligentes y 4 líneas automatizadas de pulido de bordes en la capacidad conjunta de dos plantas", "2 hornos de templado por convección horizontal para vidrio jumbo de hasta 3,3 m x 15 m", "2 líneas de vidrio insulado (DVH) con una línea automatizada de relleno de argón en línea de gran formato", "2 autoclaves de laminado de alta presión (incluido un autoclave jumbo de 3,3 m x 15 m)"]
}];
export default function DualFactories() {
  const {
    ref,
    isInView
  } = useInView({
    threshold: 0.1
  });
  return <section id="facilities" className="py-20 md:py-28 bg-brand-lighter" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12 transition-all duration-600" style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(20px)"
      }}>
          <p className="text-xs text-brand-accent font-semibold uppercase tracking-wider mb-2">
            Wuhan y Honghu, provincia de Hubei, China
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark tracking-tight">
            Dos fábricas coordinadas, 20,000 m² de superficie total
          </h2>
          <p className="mt-4 text-brand-muted text-lg max-w-3xl mx-auto">
            Operamos bajo dos entidades legales registradas en Hubei, con control de calidad unificado con certificación 3C de China, inventario compartido de vidrio flotado en bruto y capacidad de procesamiento jumbo de 3,3 m × 15 m.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {factories.map((f, i) => <div key={f.name} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-brand-light" style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateY(0)" : "translateY(24px)",
          transition: "all 600ms ease-out",
          transitionDelay: `${200 + i * 150}ms`
        }}>
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={f.image} alt={f.name} fill className="object-cover" sizes="(max-width:1024px) 100vw,50vw" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-brand-accent/95 text-brand-dark text-xs font-semibold rounded-full">{f.label}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-brand-dark">{f.name}</h3>
                <p className="mt-1 text-xs font-semibold text-brand-dark/75">{f.legalEntity}</p>
                <p className="mt-1 text-sm text-brand-muted">{f.location}</p>
                <p className="mt-1.5 text-xs text-brand-accent font-semibold uppercase tracking-wide">{f.roleTag}</p>
                <ul className="mt-4 space-y-2">
                  {f.features.map(feat => <li key={feat} className="flex items-start gap-2 text-sm text-brand-muted">
                      <svg className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {feat}
                    </li>)}
                </ul>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
}