"use client";
// SG-TEMPERED-V2-MONEY-PAGE
import Image from "next/image";
import { useQuote } from "@/lib/QuoteContext";

const KEY_METRICS = [
  { label: "Thickness Range", value: "3.8 - 19 mm" },
  { label: "Max Panel Size", value: "3.3 m x 15 m" },
  { label: "Standard MOQ", value: "100 m2" },
  { label: "Production Lead Time", value: "7 - 15 Days" },
];

export default function TemperedHeroV2() {
  const { openQuote } = useQuote();

  return (
    <section className="relative bg-brand-dark text-white pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Factory Positioning + Hard Specs + Dual CTA */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-5">
              Factory Direct &middot; 20,000 m&sup2; Wuhan Facility
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Custom Architectural Tempered Glass
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Flat and bent thermally toughened safety glass fabricated in-house &mdash; cutting, CNC edging, drilling, heat-soak testing (HST), and jumbo tempering up to 3.3 m &times; 15 m. Certified to China 3C (GB 15763.2) and aligned with ASTM C1048 &amp; EN 12150.
            </p>

            {/* 4-Metric Buyer Snapshot */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KEY_METRICS.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg bg-white/5 border border-white/10 px-3.5 py-3"
                >
                  <div className="text-[11px] uppercase tracking-wider text-white/55">
                    {m.label}
                  </div>
                  <div className="mt-1 font-display text-base sm:text-lg font-bold text-brand-accent">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Dual Conversion CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <button
                type="button"
                onClick={() => openQuote("Tempered Glass")}
                className="px-7 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-semibold rounded-md transition-colors cursor-pointer text-center"
              >
                Get Factory Quote in 24h
              </button>
              <a
                href="https://wa.me/8613487671210?text=Hi%2C%20I%20need%20a%20factory%20quote%20for%20custom%20tempered%20glass.%20Can%20we%20review%20my%20specs%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 border border-white/25 hover:border-brand-accent/60 hover:text-brand-accent text-white font-medium rounded-md transition-colors text-center"
              >
                WhatsApp Your Specs
              </a>
            </div>

            <p className="mt-3 text-xs text-white/50">
              Send your glazing schedule or CAD drawings (thickness &times; dimensions &times; quantity) for an itemized EXW / FOB Wuhan quotation.
            </p>
          </div>

          {/* Right: Real Product Visual */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src="/images/products/tempered.jpg"
                alt="Custom architectural tempered safety glass fabricated at Sincere Glass Wuhan"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                <div className="text-xs font-medium text-white/90">
                  90&ndash;110 MPa Surface Compressive Stress &middot; 3C Certified
                </div>
                <div className="text-[11px] text-white/65 mt-0.5">
                  Two convection tempering furnaces &middot; Clear, Low-Iron &amp; Tinted float
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
