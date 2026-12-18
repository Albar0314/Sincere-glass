"use client";

// SG-INSULATED-V4-CONVERSION-ENGINE
import { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";
const CONFIGS = [{
  id: "6+12+6-clear",
  label: "6T+12A+6T Transparente",
  baseLow: 36,
  baseHigh: 44,
  uVal: "2.6 W/m2K"
}, {
  id: "6+12+6-lowe",
  label: "6T+12Ar+6T Low-E",
  baseLow: 48,
  baseHigh: 58,
  uVal: "1.6 W/m2K"
}, {
  id: "8+16+8-lowe",
  label: "8T+16Ar+8T Low-E",
  baseLow: 58,
  baseHigh: 70,
  uVal: "1.5 W/m2K"
}, {
  id: "triple-lowe",
  label: "Triple acristalamiento Low-E",
  baseLow: 76,
  baseHigh: 94,
  uVal: "0.9-1.1 W/m2K"
}, {
  id: "lami-igu",
  label: "Laminado + DVH",
  baseLow: 68,
  baseHigh: 86,
  uVal: "1.6 W/m2K"
}];
const SPACERS = [{
  id: "alu-air",
  label: "Aluminio + aire",
  add: 0
}, {
  id: "alu-argon",
  label: "Aluminio + 90 % de argón",
  add: 3
}, {
  id: "warm-argon",
  label: "Borde cálido + 90 % de argón",
  add: 7
}];
const VOLUMES = [{
  id: "100-300",
  label: "100-300 m2"
}, {
  id: "300-1000",
  label: "300-1,000 m2"
}, {
  id: "1000+",
  label: "1,000+ m2"
}, {
  id: "sample",
  label: "Se requiere muestra previa"
}];
const KEY_METRICS = [{
  label: "Anchos del perfil separador",
  value: "6 - 20 mm"
}, {
  label: "Línea de relleno de gas",
  value: "90%+ Auto Argon"
}, {
  label: "MOQ (Pedido Mínimo) estándar",
  value: "100 m2"
}, {
  label: "Plazo de entrega",
  value: "10 - 18 Days"
}];
export default function IGUHeroV4() {
  const {
    openQuote
  } = useQuote();
  const [config, setConfig] = useState(CONFIGS[1]);
  const [spacer, setSpacer] = useState(SPACERS[1]);
  const [volume, setVolume] = useState(VOLUMES[0]);
  const estLow = config.baseLow + spacer.add;
  const estHigh = config.baseHigh + spacer.add;
  const specSummary = "Insulated Glass (IGU) Spec Request: " + config.label + " | Spacer/Gas: " + spacer.label + " | Est. Quantity: " + volume.label + ". Please send itemized EXW/FOB Wuhan factory quote and lead time.";
  const waUrl = "https://wa.me/8615927343932?text=" + encodeURIComponent(specSummary);
  return <section className="relative bg-brand-dark text-white pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Factory Positioning + Hard Specs */}
          <div className="lg:col-span-7 pt-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-5">
              Directo de Fábrica · Plantas de Wuhan y Honghu de 20,000 m² · 2 Líneas Automatizadas de Vidrio Insulado
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Unidades de Vidrio Insulado a Medida (DVH Doble y Triple)
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Vidrio insulado de doble sello (sello primario de PIB + sello secundario de silicona estructural) con relleno de argón automatizado en línea (consistencia de llenado del 90%+) y valores U de hasta 1.4 W/m²·K. Certificado 3C de China (GB/T 11944), fabricado conforme a las normas ASTM E2190 y EN 1279.
            </p>

            {/* 4-Metric Buyer Snapshot */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KEY_METRICS.map(m => <div key={m.label} className="rounded-lg bg-white/5 border border-white/10 px-3.5 py-3">
                  <div className="text-[11px] uppercase tracking-wider text-white/55">
                    {m.label}
                  </div>
                  <div className="mt-1 font-display text-sm sm:text-base font-bold text-brand-accent">
                    {m.value}
                  </div>
                </div>)}
            </div>

            {/* Direct Proof Bullets */}
            <ul className="mt-7 space-y-2.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Relleno de Argón Automatizado en Línea:</strong> Llenado de gas consistente del 90%+ dentro de la prensa, no perforación manual que presenta fugas en pocos años.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Durabilidad de Doble Sello de 20+ Años:</strong> Perfiles separadores de aluminio curvado continuo o de borde cálido, sellados con butilo PIB y silicona estructural para prevenir la condensación.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Integración Completa Interna:</strong> Corte, canteado, templado, eliminación de borde Low-E, laminado y sellado de DVH, todo realizado bajo un mismo techo.
                </span>
              </li>
            </ul>
          </div>

          {/* Right: 3-Step Instant IGU Spec & Quote Builder Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-brand-dark p-6 sm:p-7 shadow-2xl border border-white/15">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                    Configurador Instantáneo de DVH
                  </div>
                  <h2 className="font-display text-lg font-bold text-brand-dark mt-0.5">
                    Obtenga una Cotización de Fábrica en 24h
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">
                  Fábrica Directa
                </span>
              </div>

              {/* Step 1: Configuration */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  1. Seleccionar Composición del DVH
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {CONFIGS.map(item => {
                  const active = config.id === item.id;
                  return <button key={item.id} type="button" onClick={() => setConfig(item)} className={"px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " + (active ? "bg-brand-dark text-white border-brand-dark" : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")}>
                        {item.label}
                      </button>;
                })}
                </div>
              </div>

              {/* Step 2: Spacer & Gas */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  2. Seleccionar Perfil Separador y Relleno de Gas
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {SPACERS.map(item => {
                  const active = spacer.id === item.id;
                  return <button key={item.id} type="button" onClick={() => setSpacer(item)} className={"px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " + (active ? "bg-brand-dark text-white border-brand-dark" : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")}>
                        {item.label}
                      </button>;
                })}
                </div>
              </div>

              {/* Step 3: Order Volume */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  3. Área Estimada del Proyecto
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {VOLUMES.map(item => {
                  const active = volume.id === item.id;
                  return <button key={item.id} type="button" onClick={() => setVolume(item)} className={"px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " + (active ? "bg-brand-dark text-white border-brand-dark" : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")}>
                        {item.label}
                      </button>;
                })}
                </div>
              </div>

              {/* Indicative Price Strip */}
              <div className="mt-5 rounded-xl bg-brand-lighter p-3.5 border border-black/5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-brand-muted font-medium">
                    FOB Wuhan indicativo
                  </div>
                  <div className="font-display text-lg font-bold text-brand-dark">
                    ${estLow} &ndash; ${estHigh} / m&sup2;
                  </div>
                </div>
                <div className="text-right text-[11px] text-brand-muted leading-tight">
                  Valor U objetivo: {config.uVal}<br />
                  Sujeto a cotización formal (RFQ)
                </div>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="mt-5 space-y-2.5">
                <button type="button" onClick={() => openQuote("Insulated Glass", specSummary)} className="w-full py-3.5 px-5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer shadow-sm">
                  Obtener Cotización de Fábrica en 24h para Esta Especificación →
                </button>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="block w-full py-3 px-5 border border-black/15 hover:border-brand-dark text-brand-dark font-semibold text-sm rounded-lg transition-colors text-center">
                  Comparta esta especificación por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
}