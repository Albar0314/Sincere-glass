"use client";

// SG-PRODUCTS-GOLDEN-V5
import { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";
const THICKNESSES = [{
  id: "6mm",
  label: "6 mm",
  baseLow: 11,
  baseHigh: 15,
  weight: "15 kg/m2"
}, {
  id: "8mm",
  label: "8 mm",
  baseLow: 14,
  baseHigh: 19,
  weight: "20 kg/m2"
}, {
  id: "10mm",
  label: "10 mm",
  baseLow: 18,
  baseHigh: 24,
  weight: "25 kg/m2"
}, {
  id: "12mm",
  label: "12 mm",
  baseLow: 22,
  baseHigh: 29,
  weight: "30 kg/m2"
}, {
  id: "15-19mm",
  label: "15-19 mm / Jumbo",
  baseLow: 38,
  baseHigh: 65,
  weight: "37.5-47.5 kg/m2"
}];
const OPTIONS = [{
  id: "clear",
  label: "Vidrio Flotado Transparente",
  add: 0
}, {
  id: "lowiron",
  label: "Extraclaro",
  add: 7
}, {
  id: "hst",
  label: "Transparente + Ensayo de Choque Térmico (HST)",
  add: 4
}, {
  id: "lowiron-hst",
  label: "Extraclaro + HST",
  add: 11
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
  label: "Rango de espesor",
  value: "3.8 - 19 mm"
}, {
  label: "Tamaño Máximo de Horno",
  value: "3.3 m x 15 m"
}, {
  label: "MOQ (Pedido Mínimo) estándar",
  value: "100 m2"
}, {
  label: "Plazo de entrega",
  value: "7 - 15 Days"
}];
export default function TemperedHeroGolden() {
  const {
    openQuote
  } = useQuote();
  const [thick, setThick] = useState(THICKNESSES[2]);
  const [opt, setOpt] = useState(OPTIONS[0]);
  const [volume, setVolume] = useState(VOLUMES[0]);
  const estLow = thick.baseLow + opt.add;
  const estHigh = thick.baseHigh + opt.add;
  const specSummary = "Tempered Glass Spec Request: " + thick.label + " | Option: " + opt.label + " | Est. Area: " + volume.label + ". Please send itemized EXW/FOB Wuhan factory quote and lead time.";
  const waUrl = "https://wa.me/8615927343932?text=" + encodeURIComponent(specSummary);
  return <section className="relative bg-brand-dark text-white pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 pt-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-5">
              Directo de Fábrica · Planta de 20,000 m² en Wuhan · 2 Hornos de Convección
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Vidrio Templado Arquitectónico a Medida (3.8 – 19 mm)
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Corte, perforado CNC, pulido, ensayo de choque térmico (EN 14179) y templado bajo un mismo techo, en tamaños jumbo de hasta 3.3 m × 15 m. Certificado 3C de China (GB 15763.2) y alineado con ASTM C1048 y EN 12150.
            </p>

            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KEY_METRICS.map(m => <div key={m.label} className="rounded-lg bg-white/5 border border-white/10 px-3.5 py-3">
                  <div className="text-[11px] uppercase tracking-wider text-white/55">{m.label}</div>
                  <div className="mt-1 font-display text-sm sm:text-base font-bold text-brand-accent">{m.value}</div>
                </div>)}
            </div>

            <ul className="mt-7 space-y-2.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span><strong className="text-white">CAD Gratuito y Verificación de Perforaciones Antes del Corte:</strong> El vidrio templado no puede volver a cortarse después del templado. Señalamos distancias de borde y recortes de riesgo antes de que su vidrio entre al horno.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span><strong className="text-white">Baja Onda de Rodillo y Planitud Ajustada:</strong> Los hornos de convección forzada generan una tensión de compresión de 90–110 MPa para fachadas y puertas sin marco libres de distorsión.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span><strong className="text-white">Entrega Rápida en 7–15 Días:</strong> Cuatro líneas de corte inteligente y cuatro líneas de pulido de bordes mantienen los pedidos estándar en movimiento sin demoras de subcontratación.</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-brand-dark p-6 sm:p-7 shadow-2xl border border-white/15">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">Configurador Instantáneo de Vidrio Templado</div>
                  <h2 className="font-display text-lg font-bold text-brand-dark mt-0.5">Obtenga una Cotización de Fábrica en 24h</h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">Fábrica Directa</span>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">1. Seleccione el Espesor del Vidrio</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {THICKNESSES.map(item => {
                  const active = thick.id === item.id;
                  return <button key={item.id} type="button" onClick={() => setThick(item)} className={"px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " + (active ? "bg-brand-dark text-white border-brand-dark" : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")}>
                        {item.label}
                      </button>;
                })}
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">2. Sustrato y Opción de Ensayo de Choque Térmico</div>
                <div className="grid grid-cols-2 gap-2">
                  {OPTIONS.map(item => {
                  const active = opt.id === item.id;
                  return <button key={item.id} type="button" onClick={() => setOpt(item)} className={"px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " + (active ? "bg-brand-dark text-white border-brand-dark" : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")}>
                        {item.label}
                      </button>;
                })}
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">3. Área Estimada del Proyecto</div>
                <div className="grid grid-cols-2 gap-2">
                  {VOLUMES.map(item => {
                  const active = volume.id === item.id;
                  return <button key={item.id} type="button" onClick={() => setVolume(item)} className={"px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " + (active ? "bg-brand-dark text-white border-brand-dark" : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")}>
                        {item.label}
                      </button>;
                })}
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-brand-lighter p-3.5 border border-black/5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-brand-muted font-medium">FOB Wuhan indicativo</div>
                  <div className="font-display text-lg font-bold text-brand-dark">${estLow} &ndash; ${estHigh} / m&sup2;</div>
                </div>
                <div className="text-right text-[11px] text-brand-muted leading-tight">
                  Peso: {thick.weight}<br />Sujeto a cotización formal (RFQ)
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <button type="button" onClick={() => openQuote("Tempered Glass", specSummary)} className="w-full py-3.5 px-5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer shadow-sm">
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