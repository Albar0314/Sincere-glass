#!/usr/bin/env node
/**
 * Sincere Glass - Laminated Glass Product Page V3 (Pure B2B Conversion Engine)
 * Marker: SG-LAMINATED-V3-CONVERSION-ENGINE
 *
 * Usage:
 *   node edit\patch-laminated-v3.mjs --dry-run
 *   node edit\patch-laminated-v3.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-LAMINATED-V3-CONVERSION-ENGINE";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(absPath, content) {
  if (DRY_RUN) {
    log("[WOULD WRITE] " + path.relative(ROOT, absPath));
    return;
  }
  if (fs.existsSync(absPath)) {
    const bak = absPath + ".v1.bak";
    if (!fs.existsSync(bak)) {
      fs.copyFileSync(absPath, bak);
    }
  }
  fs.writeFileSync(absPath, content, "utf8");
  log("[WRITTEN] " + path.relative(ROOT, absPath));
}

// ---------------------------------------------------------------------------
// 1. Create src/components/products/laminated/LaminatedHeroV3.tsx
// ---------------------------------------------------------------------------
const HERO_V3 = `"use client";
// ${MARKER}
import { useState } from "react";
import { useQuote } from "@/lib/QuoteContext";

const BUILDUPS = [
  { id: "5+5", label: "5+5 mm (10.76)", baseLow: 24, baseHigh: 30 },
  { id: "6+6", label: "6+6 mm (12.76)", baseLow: 29, baseHigh: 36 },
  { id: "8+8", label: "8+8 mm (17.52)", baseLow: 38, baseHigh: 48 },
  { id: "10+10", label: "10+10 mm (21.52)", baseLow: 48, baseHigh: 60 },
  { id: "custom", label: "Jumbo / Multi-Ply", baseLow: 65, baseHigh: 110 },
];

const INTERLAYERS = [
  { id: "pvb", label: "Standard PVB", mult: 1.0 },
  { id: "apvb", label: "Acoustic PVB", mult: 1.18 },
  { id: "sgp", label: "SGP Structural", mult: 1.48 },
  { id: "milky", label: "Milky / Color PVB", mult: 1.12 },
];

const VOLUMES = [
  { id: "100-300", label: "100-300 m2" },
  { id: "300-1000", label: "300-1,000 m2" },
  { id: "1000+", label: "1,000+ m2" },
  { id: "sample", label: "Need Sample First" },
];

const KEY_METRICS = [
  { label: "Max Autoclave Size", value: "3.3 m x 15 m" },
  { label: "Interlayer Options", value: "PVB / aPVB / SGP" },
  { label: "Standard MOQ", value: "100 m2" },
  { label: "Lead Time", value: "10 - 18 Days" },
];

export default function LaminatedHeroV3() {
  const { openQuote } = useQuote();
  const [buildup, setBuildup] = useState(BUILDUPS[1]);
  const [interlayer, setInterlayer] = useState(INTERLAYERS[0]);
  const [volume, setVolume] = useState(VOLUMES[0]);

  const estLow = Math.round(buildup.baseLow * interlayer.mult);
  const estHigh = Math.round(buildup.baseHigh * interlayer.mult);

  const specSummary =
    "Laminated Glass Spec Request: " +
    buildup.label +
    " | Interlayer: " +
    interlayer.label +
    " | Est. Quantity: " +
    volume.label +
    ". Please send itemized EXW/FOB Wuhan factory quote and lead time.";

  const waUrl =
    "https://wa.me/8613487671210?text=" + encodeURIComponent(specSummary);

  return (
    <section className="relative bg-brand-dark text-white pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Factory Positioning + Hard Specs */}
          <div className="lg:col-span-7 pt-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-5">
              Factory Direct &middot; 20,000 m&sup2; Wuhan Plant &middot; 2 High-Pressure Autoclaves
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Custom Laminated Safety Glass (PVB &amp; SGP)
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Tempered, heat-strengthened, acoustic, and structural laminated glass bonded in-house at 140&deg;C and 12 bar &mdash; up to 3.3 m &times; 15 m jumbo panels. China 3C (GB 15763.3) certified, fabricated to ASTM C1172, EN 14449 &amp; ANSI Z97.1 tolerances.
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
                  <div className="mt-1 font-display text-sm sm:text-base font-bold text-brand-accent">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Proof Bullets */}
            <ul className="mt-7 space-y-2.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Zero Outsourcing:</strong> Cutting, CNC edging/drilling, tempering, cleanroom layup, and autoclave bonding all under one roof.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">Verified Interlayer Supply:</strong> Standard clear PVB, tri-layer acoustic PVB (STC 38&ndash;45), and rigid SGP for exposed-edge balustrades &amp; floors.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-brand-accent font-bold mt-0.5">&#10003;</span>
                <span>
                  <strong className="text-white">24-Hour Factory Quote:</strong> Send dimensions or CAD schedule for itemized EXW / FOB Wuhan pricing and container loading plan.
                </span>
              </li>
            </ul>
          </div>

          {/* Right: 3-Step Instant Spec & Quote Builder Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-brand-dark p-6 sm:p-7 shadow-2xl border border-white/15">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                    Instant Spec Configurator
                  </div>
                  <h2 className="font-display text-lg font-bold text-brand-dark mt-0.5">
                    Get a 24h Factory Quote
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200">
                  Direct Factory
                </span>
              </div>

              {/* Step 1: Glass Build-up */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  1. Select Glass Build-Up
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BUILDUPS.map((item) => {
                    const active = buildup.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setBuildup(item)}
                        className={
                          "px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " +
                          (active
                            ? "bg-brand-dark text-white border-brand-dark"
                            : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")
                        }
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Interlayer */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  2. Select Interlayer
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {INTERLAYERS.map((item) => {
                    const active = interlayer.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setInterlayer(item)}
                        className={
                          "px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " +
                          (active
                            ? "bg-brand-dark text-white border-brand-dark"
                            : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")
                        }
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Order Volume */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-brand-dark/80 mb-2">
                  3. Estimated Project Area
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {VOLUMES.map((item) => {
                    const active = volume.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setVolume(item)}
                        className={
                          "px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer text-center " +
                          (active
                            ? "bg-brand-dark text-white border-brand-dark"
                            : "bg-brand-lighter/60 text-brand-dark border-black/10 hover:border-brand-accent")
                        }
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Indicative Price Strip */}
              <div className="mt-5 rounded-xl bg-brand-lighter p-3.5 border border-black/5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-brand-muted font-medium">
                    Indicative FOB Wuhan
                  </div>
                  <div className="font-display text-lg font-bold text-brand-dark">
                    \${estLow} &ndash; \${estHigh} / m&sup2;
                  </div>
                </div>
                <div className="text-right text-[11px] text-brand-muted leading-tight">
                  Tempered clear float<br />
                  Subject to formal RFQ
                </div>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => openQuote("Laminated Glass", specSummary)}
                  className="w-full py-3.5 px-5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer shadow-sm"
                >
                  Get 24h Factory Quote for This Spec &rarr;
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 px-5 border border-black/15 hover:border-brand-dark text-brand-dark font-semibold text-sm rounded-lg transition-colors text-center"
                >
                  WhatsApp This Spec Directly
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`;

// ---------------------------------------------------------------------------
// 2. Create src/components/products/laminated/LaminatedPriceMatrix.tsx
// ---------------------------------------------------------------------------
const PRICE_MATRIX = `"use client";
// ${MARKER}
import { useQuote } from "@/lib/QuoteContext";

const SPEC_ROWS = [
  {
    spec: "5T + 0.76 PVB + 5T (10.76 mm)",
    use: "Office partitions, doors, interior balustrades",
    perf: "STC 35-36 | 99% UV block",
    price: "$24 - $30 / m2",
    lead: "10-14 days",
  },
  {
    spec: "6T + 1.14 Acoustic PVB + 6T (13.14 mm)",
    use: "Hotels, highway facades, soundproof windows",
    perf: "STC 39-41 | OITC 32+",
    price: "$36 - $45 / m2",
    lead: "12-16 days",
  },
  {
    spec: "6T + 1.52 PVB + 6T (13.52 mm)",
    use: "Skylights, canopies, commercial storefronts",
    perf: "High impact | Overhead safety",
    price: "$31 - $39 / m2",
    lead: "10-15 days",
  },
  {
    spec: "8T + 1.52 PVB + 8T (17.52 mm)",
    use: "Frameless railings, curtain wall lites",
    perf: "Heavy wind load | STC 39+",
    price: "$40 - $50 / m2",
    lead: "12-18 days",
  },
  {
    spec: "10T + 1.52 SGP + 10T (21.52 mm)",
    use: "Exposed-edge balustrades, structural fins, hurricane glazing",
    perf: "5x stiffer than PVB | Post-breakage load",
    price: "$72 - $92 / m2",
    lead: "15-20 days",
  },
  {
    spec: "Jumbo Laminated (up to 3.3 m x 15 m)",
    use: "Flagship storefronts, landmark lobby facades",
    perf: "Custom multi-ply PVB or SGP",
    price: "Custom Project Quote",
    lead: "18-25 days",
  },
];

export default function LaminatedPriceMatrix() {
  const { openQuote } = useQuote();

  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
              2026 Factory Reference Matrix
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
              Popular Laminated Glass Configurations &amp; Indicative FOB Pricing
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Click any configuration to pre-fill your RFQ. All panels are available in standard clear, ultra-clear low-iron (Fe2O3 &lt; 0.01%), tinted, or Low-E coated substrates.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuote("Laminated Glass")}
            className="self-start md:self-auto px-5 py-2.5 bg-brand-dark hover:bg-brand-dark/90 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
          >
            Request Custom Build-Up
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-brand-dark text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Configuration</th>
                <th className="py-3.5 px-4 font-semibold">Typical Applications</th>
                <th className="py-3.5 px-4 font-semibold">Key Performance</th>
                <th className="py-3.5 px-4 font-semibold">Indicative FOB Wuhan</th>
                <th className="py-3.5 px-4 font-semibold">Lead Time</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {SPEC_ROWS.map((row) => (
                <tr key={row.spec} className="hover:bg-brand-lighter/60 transition-colors">
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">
                    {row.spec}
                  </td>
                  <td className="py-4 px-4 text-brand-muted">{row.use}</td>
                  <td className="py-4 px-4 text-brand-dark/80">{row.perf}</td>
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">
                    {row.price}
                  </td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">
                    {row.lead}
                  </td>
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        openQuote(
                          "Laminated Glass",
                          "Requesting factory quote for " +
                            row.spec +
                            " (" +
                            row.use +
                            "). Indicative ref: " +
                            row.price +
                            "."
                        )
                      }
                      className="px-3.5 py-1.5 rounded-md bg-brand-accent/15 hover:bg-brand-accent text-brand-dark font-semibold text-xs transition-colors cursor-pointer"
                    >
                      Quote Spec &rarr;
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-brand-muted">
          * 2026 reference pricing (FOB Wuhan, tempered clear float, standard rectangular panels, MOQ 100 m&sup2;). Final quotation depends on exact panel schedule, low-iron upgrade, CNC holes/notches, and order volume.
        </p>
      </div>
    </section>
  );
}
`;

// ---------------------------------------------------------------------------
// 3. Create src/components/products/laminated/MobileStickyCTA.tsx
// ---------------------------------------------------------------------------
const MOBILE_STICKY = `"use client";
// ${MARKER}
import { useQuote } from "@/lib/QuoteContext";

export default function MobileStickyCTA() {
  const { openQuote } = useQuote();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-brand-dark/95 backdrop-blur border-t border-white/15 px-4 py-3 flex items-center gap-3 shadow-2xl">
      <a
        href="https://wa.me/8613487671210?text=Hi%2C%20I%20need%20a%20factory%20quote%20for%20laminated%20glass."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-2.5 px-3 rounded-lg border border-white/25 text-white text-xs font-semibold text-center"
      >
        WhatsApp Specs
      </a>
      <button
        type="button"
        onClick={() => openQuote("Laminated Glass")}
        className="flex-[1.3] py-2.5 px-3 rounded-lg bg-brand-accent text-brand-dark text-xs font-bold text-center cursor-pointer"
      >
        Get 24h Factory Quote
      </button>
    </div>
  );
}
`;

// ---------------------------------------------------------------------------
// 4. Rewrite src/app/products/laminated-glass/page.tsx (V3 Conversion Flow)
// ---------------------------------------------------------------------------
const PAGE_V3 = `// ${MARKER}
import { Metadata } from "next";
import QuoteButton from "@/components/products/QuoteButton";
import Link from "@/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import LaminatedHeroV3 from "@/components/products/laminated/LaminatedHeroV3";
import LaminatedPriceMatrix from "@/components/products/laminated/LaminatedPriceMatrix";
import MobileStickyCTA from "@/components/products/laminated/MobileStickyCTA";
import LaminatedSpecs from "@/components/products/laminated/LaminatedSpecs";
import LaminatedApps from "@/components/products/laminated/LaminatedApps";
import LaminatedFAQ from "@/components/products/laminated/LaminatedFAQ";
import { makeAlternates } from "@/lib/i18n";
import ProductEquipmentShowcase from "@/components/ProductEquipmentShowcase";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";

export const metadata: Metadata = {
  title: "Laminated Glass Manufacturer China — PVB & SGP Interlayer",
  description:
    "Custom laminated safety glass from China. PVB and SGP interlayer options, 99% UV blocking, superior sound insulation. Autoclave up to 3.3 m × 15 m. 3C certified.",
  openGraph: {
    title: "Laminated Glass Manufacturer — Sincere Glass",
    description:
      "Safety laminated glass with PVB/SGP interlayer. 99% UV block, sound insulation, anti-intrusion. 3C certified.",
    url: "https://sincereglass.com/products/laminated-glass",
    images: [{ url: "https://sincereglass.com/images/products/laminated.jpg" }],
  },
  alternates: makeAlternates("/products/laminated-glass"),
};

const faqItems = [
  {
    q: "What is your MOQ and production lead time for laminated glass?",
    a: "Standard MOQ is 100 m2 for common PVB laminated thicknesses (10.76mm to 21.52mm) and 200 m2 for SGP structural or jumbo panels. Standard lead time is 10-18 working days from deposit confirmation; jumbo or multi-ply SGP orders take 18-25 working days EXW/FOB Wuhan.",
  },
  {
    q: "When should I specify SGP interlayer instead of standard PVB?",
    a: "Choose SGP (ionoplast interlayer) for exposed-edge exterior balustrades, glass floors, overhead structural canopies, and hurricane-rated facades. SGP is roughly 5x stronger and up to 100x stiffer than standard PVB, resists edge moisture delamination far better, and holds load even if both glass plies break.",
  },
  {
    q: "Can you manufacture jumbo laminated panels and ship them safely?",
    a: "Yes. Our Wuhan plant operates two high-pressure autoclaves, including a jumbo autoclave capable of 3.3 m x 15 m panels. Standard sizes ship in 20ft GP or 40ft HQ containers; panels taller than 2.4 m or longer than 5.8 m are crated for Open-Top (OT) containers with reinforced A-frames.",
  },
  {
    q: "How do you prevent edge delamination and bubbles during production?",
    a: "All PVB and SGP layup runs inside a temperature- and humidity-controlled cleanroom before vacuum de-airing and a 2.5-hour autoclave cycle at 140 C and 12 bar. Every batch undergoes visual inspection and periodic boil-test verification to GB 15763.3-2009.",
  },
  {
    q: "What certifications and test reports come with export orders?",
    a: "All laminated glass carries China 3C (CCC) certification under GB 15763.3-2009. We supply float glass Mill Test Certificates (MTC), interlayer material documentation, and batch QC inspection reports, and can coordinate third-party testing to ASTM C1172 or EN 14449 when specified.",
  },
  {
    q: "What details do I need to send for an accurate laminated glass quote?",
    a: "Send your glass build-up (e.g., 8T + 1.52 SGP + 8T), substrate (clear, low-iron, or tinted), panel sizes and quantities (or CAD files for holes/notches), and destination port. Our engineering sales team replies within 24 hours with an itemized EXW or FOB Wuhan quotation.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Architectural Glass Manufacturing",
  name: "Laminated Glass",
  description:
    "Safety laminated glass with PVB/SGP interlayer. 99% UV blocking, superior sound insulation.",
  image: "https://sincereglass.com/images/products/laminated.jpg",
  category: "Architectural Glass",
  provider: {
    "@type": "Organization",
    name: "Sincere Glass",
    url: "https://sincereglass.com",
  },
  areaServed: {
    "@type": "Place",
    name: "Worldwide",
  },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Architects, Contractors, Facade Engineers, Glass Importers",
  },
};

const COMMERCIAL_PILLARS = [
  {
    step: "01",
    title: "MOQ & Pre-Order Samples",
    desc: "100 m2 MOQ for standard PVB builds; 200 m2 for SGP or jumbo formats. Cut samples available to verify edge polish, milky PVB opacity, or low-iron clarity.",
  },
  {
    step: "02",
    title: "Cleanroom + Autoclave QC",
    desc: "Controlled-humidity layup room, vacuum pre-press, and 140 C / 12 bar autoclave bonding. Batch visual inspection and boil-test verification under GB 15763.3.",
  },
  {
    step: "03",
    title: "Ocean-Freight Plywood Crates",
    desc: "Fumigation-free plywood crates with interleaving paper, corner guards, and steel strapping engineered for 20ft GP, 40ft HQ, or Open-Top jumbo loads.",
  },
  {
    step: "04",
    title: "Full Export Documentation",
    desc: "China 3C marking, raw float Mill Test Certificates (MTC), packing list with crate-by-crate panel mapping, and ASTM/EN lab testing on project request.",
  },
];

const otherProducts = products.filter((p) => p.slug !== "laminated-glass");

export default function LaminatedGlassPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <main className="pb-20 md:pb-0">
        {/* 1. V3 Conversion Hero with 3-Step Instant Spec & Quote Builder */}
        <LaminatedHeroV3 />

        {/* 2. Transparent Indicative FOB Price & Spec Matrix with Row-Level Quote Buttons */}
        <LaminatedPriceMatrix />

        {/* 3. Ordering Guarantees + Low-Friction Building Codes PDF Download */}
        <section className="py-16 md:py-20 bg-brand-lighter border-b border-black/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="max-w-2xl mb-10">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Ordering &amp; Export Readiness
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
                How We Manufacture, Inspect &amp; Crate Laminated Orders
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {COMMERCIAL_PILLARS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl bg-white border border-black/10 p-6 shadow-sm"
                >
                  <div className="text-xs font-bold text-brand-accent tracking-wider">
                    {item.step}
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold text-brand-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Low-Friction Specifier Resource Banner (Not ready to RFQ yet) */}
            <div className="mt-10 rounded-2xl bg-brand-dark text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                  Free Specifier Resource (11-Page PDF)
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Still Comparing Building Codes Before Ordering?
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Download our side-by-side reference comparing US IBC/ASTM, EU EN 14449, China GB 15763, and Australian AS safety glazing requirements &mdash; no signup required.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a
                  href="/downloads/glass-building-codes-comparison.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-white hover:bg-white/90 text-brand-dark font-semibold text-sm rounded-lg transition-colors"
                >
                  Download Free PDF &darr;
                </a>
                <QuoteButton
                  product="Laminated Glass"
                  label="Ask an Engineer"
                  className="px-5 py-3 border border-white/25 hover:border-brand-accent text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Factory Proof — Autoclave Footage & Equipment */}
        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
                Factory Footage
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Inside Our 3.3 m &times; 15 m Laminating Autoclave
              </h2>
              <p className="mt-2 text-sm text-white/60">
                PVB and SGP laminated glass cycling through our high-pressure autoclave at 140&deg;C and 12 bar in Wuhan.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden">
              <YouTubeEmbed
                videoId="inNYYEAnWOo"
                title="Inside the laminating autoclave"
                aspectRatio="16/9"
                autoLoad
              />
              <VideoSchema
                videoId="inNYYEAnWOo"
                name="Laminating autoclave in operation"
                description="Laminated glass production - PVB and SGP interlayer bonding in the autoclave at Sincere Glass Wuhan."
                uploadDate="2026-11-03"
                duration="PT20S"
              />
            </div>
          </div>
        </section>

        <section className="py-10 bg-brand-lighter">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <ProductEquipmentShowcase
              categoryKey="laminating"
              heading="140 °C, 12 bar, 2.5 hours in our autoclave"
              tagline="Two high-pressure autoclaves — one at jumbo 3.3 m × 15 m capacity."
            />
          </div>
        </section>

        {/* 5. Technical Specs & Architectural Applications */}
        <LaminatedSpecs />
        <LaminatedApps />

        <div className="bg-white border-y border-black/5 py-6">
          <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-brand-muted">
            <span>Need deep technical data on acoustics, SGP stiffness, or autoclave bonding?</span>
            <div className="flex flex-wrap gap-4 font-medium">
              <Link
                href="/blog/acoustic-laminated-glass-guide"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                Acoustic STC/OITC Guide &rarr;
              </Link>
              <Link
                href="/blog/sgp-vs-pvb-interlayer-cost"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                SGP vs. PVB Cost &rarr;
              </Link>
              <Link
                href="/blog/how-is-laminated-glass-made"
                className="text-brand-dark hover:text-brand-accent underline underline-offset-4"
              >
                Autoclave Process &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* 6. Buyer-Intent FAQ */}
        <LaminatedFAQ faqItems={faqItems} />

        {/* 7. Final Conversion CTA */}
        <section className="py-20 md:py-24 bg-brand-dark">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">
              24-Hour Factory Response
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Send Your Laminated Glass Schedule for a Direct Wuhan Quote
            </h2>
            <p className="mt-4 text-white/65 text-base sm:text-lg">
              Share your thickness build-up, interlayer type (PVB / acoustic PVB / SGP), panel dimensions, and destination port. We reply with EXW / FOB pricing and crating specs within 24 hours.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteButton product="Laminated Glass" label="Get a Free Factory Quote" />
              <a
                href="https://wa.me/8613487671210?text=Hi%2C%20I%20would%20like%20a%20factory%20quote%20for%20laminated%20glass."
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 border border-white/25 hover:border-brand-accent text-white font-medium rounded-md transition-colors text-center"
              >
                WhatsApp Engineering Sales
              </a>
              <a
                href="mailto:inquiry@sincereglass.com"
                className="px-7 py-3.5 border border-white/15 hover:border-white/40 text-white/80 font-medium rounded-md transition-colors text-center"
              >
                inquiry@sincereglass.com
              </a>
            </div>
          </div>
        </section>

        {/* SG-INTERNAL-LINKS-TRIANGLE-V1:product-hub */}
        <section className="border-t border-black/5 bg-white py-14">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight">
              Engineering Tools &amp; Technical Guides
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Size jumbo laminated panels, estimate export crating, and compare PVB vs. SGP interlayers.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link
                href="/tools/glass-max-panel-size-calculator"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Max Panel Size Calculator
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Verify laminated panel size against our 3.3m x 15m autoclave.
                </p>
              </Link>
              <Link
                href="/tools/glass-container-load-calculator"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Calculator
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Container Load Calculator
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Calculate multi-ply laminated tonnage and crate packing.
                </p>
              </Link>
              <Link
                href="/blog/acoustic-laminated-glass-guide"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Acoustic Guide
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Acoustic Laminated Glass (STC &amp; OITC)
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Compare acoustic PVB vs. SGP and asymmetric IGU soundproofing.
                </p>
              </Link>
              <Link
                href="/blog/tempered-glass-vs-laminated-glass"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Comparison
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  Tempered vs. Laminated Glass
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Post-breakage retention, acoustics, and safety glazing rules.
                </p>
              </Link>
              <Link
                href="/blog/sgp-vs-pvb-interlayer-cost"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Interlayer
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  SGP vs. PVB Interlayer Cost
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Structural stiffness, exposed-edge durability, and pricing.
                </p>
              </Link>
              <Link
                href="/blog/how-is-laminated-glass-made"
                className="group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Process
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  How Is Laminated Glass Made
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted leading-relaxed">
                  Cleanroom assembly, vacuum de-airing, and autoclave bonding.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="py-16 md:py-24 bg-brand-lighter">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="font-display text-2xl font-bold text-brand-dark tracking-tight mb-8">
              Other Architectural Glass Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherProducts.map((p) => (
                <Link
                  key={p.slug}
                  href={"/products/" + p.slug}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-xs text-brand-muted line-clamp-1">
                      {p.tagline}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Sticky Dual-Channel Conversion Bar */}
      <MobileStickyCTA />
    </>
  );
}
`;

log("=== Running " + MARKER + " ===");
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "laminated", "LaminatedHeroV3.tsx"),
  HERO_V3
);
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "laminated", "LaminatedPriceMatrix.tsx"),
  PRICE_MATRIX
);
writeWithBackup(
  path.join(ROOT, "src", "components", "products", "laminated", "MobileStickyCTA.tsx"),
  MOBILE_STICKY
);
writeWithBackup(
  path.join(ROOT, "src", "app", "products", "laminated-glass", "page.tsx"),
  PAGE_V3
);
log("=== Done ===");