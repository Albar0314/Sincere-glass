"use client";
// SG-EEAT-ENTITY-V1: Unified 20,000 m2 combined footprint + legal entities + global export positioning

import Image from "next/image";
import { useInView } from "@/lib/useInView";

const factories = [
  {
    name: "Wuhan Headquarters & Processing Plant",
    legalEntity: "Wuhan Xincheng Glass Co., Ltd. (\u6b66\u6c49\u6b23\u57ce\u73bb\u7483\u6709\u9650\u516c\u53f8)",
    label: "Est. 2005 \u00b7 HQ",
    location: "Wujin Industrial Park, Hannan District, Wuhan, Hubei, China",
    roleTag: "Core architectural safety glass, custom fabrication & export coordination",
    image: "/images/hero-factory.jpg",
    features: [
      "CNC cutting, edge polishing, flat & curved tempering furnaces (R500 mm min radius)",
      "High-pressure laminating autoclaves (PVB / SGP) and in-house ceramic-frit silk-screen line",
      "120+ employees and 10 technical engineers across our Hubei operations",
      "Direct inland dispatch to Shanghai and Ningbo seaports for FOB / CIF export orders",
    ],
  },
  {
    name: "Honghu Jumbo Deep-Processing Base",
    legalEntity: "Hubei Xinzhicheng Glass Co., Ltd. (\u6e56\u5317\u6b23\u4e4b\u57ce\u73bb\u7483\u6709\u9650\u516c\u53f8)",
    label: "Est. 2019 \u00b7 Jumbo Base",
    location: "Xintan Town Industrial Park, Honghu, Hubei, China",
    roleTag: "Oversized 3.3 m x 15 m jumbo tempering, lamination & automated IGU base",
    image: "/images/factory-exterior.jpg",
    features: [
      "4 intelligent cutting lines and 4 automated edge-grinding lines across dual-plant capacity",
      "2 horizontal convection tempering furnaces supporting jumbo panels up to 3.3 m x 15 m",
      "2 insulated glass (IGU) lines including an ultra-large automated online argon-fill line",
      "2 high-pressure laminating autoclaves (including one 3.3 m x 15 m jumbo autoclave)",
    ],
  },
];

export default function DualFactories() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="facilities" className="py-20 md:py-28 bg-brand-lighter" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          className="text-center mb-12 transition-all duration-600"
          style={{ opacity: isInView ? 1 : 0, transform: isInView ? "translateY(0)" : "translateY(20px)" }}
        >
          <p className="text-xs text-brand-accent font-semibold uppercase tracking-wider mb-2">
            Wuhan &amp; Honghu, Hubei Province, China
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark tracking-tight">
            Two Coordinated Facilities, 20,000 m&sup2; Combined Footprint
          </h2>
          <p className="mt-4 text-brand-muted text-lg max-w-3xl mx-auto">
            Operating under two registered Hubei legal entities with unified China 3C quality control, shared raw-float
            inventory, and jumbo 3.3 m &times; 15 m processing capability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {factories.map((f, i) => (
            <div
              key={f.name}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-brand-light"
              style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? "translateY(0)" : "translateY(24px)",
                transition: "all 600ms ease-out",
                transitionDelay: `${200 + i * 150}ms`,
              }}
            >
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
                  {f.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-brand-muted">
                      <svg className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
