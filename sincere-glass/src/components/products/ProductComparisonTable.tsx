"use client";
// SG-PRODUCTS-GOLDEN-V5
import { useQuote } from "@/lib/QuoteContext";

export interface ComparisonRow {
  factor: string;
  sincere: string;
  trader: string;
  smallShop: string;
}

const SHARED_SERVICE_ROWS: ComparisonRow[] = [
  {
    factor: "Drawing Check & Waste Reduction",
    sincere: "We double-check your CAD before cutting a single pane and optimize 3.3m layouts to cut 8-15% off waste.",
    trader: "Forwards your file blindly; blames your drawing if holes or edges fail on site.",
    smallShop: "Cuts straight to list with no engineering check or layout optimization.",
  },
  {
    factor: "Zero Radio Silence",
    sincere: "Real photos & videos of your glass being processed, measured, crated & strapped - before we seal the container.",
    trader: "You wire a deposit and hear nothing for three weeks until the ship sails.",
    smallShop: "No export QC workflow or pre-shipment photo verification.",
  },
  {
    factor: "Ocean Crating & Site Unloading",
    sincere: "Fumigation-free plywood crates mapped by floor/zone + interleaving paper + 2-3% spare pane reminder.",
    trader: "Mixed-size crating that stalls your crew on site; slow breakage claims.",
    smallShop: "Domestic steel A-frames only - not engineered for ocean freight.",
  },
  {
    factor: "Pricing & Customs Docs",
    sincere: "Clear line-by-line EXW/FOB Wuhan quote in 24h + China 3C, float MTC & batch QC (ASTM/EN labs on request).",
    trader: "15%-25% middleman markup with vague lump-sum quotes and generic certs.",
    smallShop: "No verifiable mill test certificates or export customs paperwork.",
  },
];

export default function ProductComparisonTable({
  product,
  heading = "Buying glass from China shouldn't feel like a gamble.",
  subheading = "You're not just buying glass - you're buying a project that stays on schedule. Here is how our 20,000 m2 Wuhan factory saves you the usual headaches.",
  technicalRows,
}: {
  product: string;
  heading?: string;
  subheading?: string;
  technicalRows: ComparisonRow[];
}) {
  const { openQuote } = useQuote();
  const allRows = [...technicalRows, ...SHARED_SERVICE_ROWS];

  return (
    <section className="py-16 md:py-20 bg-brand-lighter border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Direct Factory &amp; Headache-Free Delivery
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            {heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-brand-muted leading-relaxed">
            {subheading}
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-black/10 text-xs uppercase tracking-wider">
                <th className="py-4 px-5 font-semibold text-brand-dark bg-brand-lighter/70 w-[20%]">
                  What Matters on Site
                </th>
                <th className="py-4 px-5 font-bold text-white bg-brand-dark w-[34%]">
                  Sincere Glass (Direct Factory)
                </th>
                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[23%]">
                  Trading Companies
                </th>
                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[23%]">
                  Small Workshops
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {allRows.map((row) => (
                <tr key={row.factor}>
                  <td className="py-4 px-5 font-semibold text-brand-dark bg-brand-lighter/30 align-top">
                    {row.factor}
                  </td>
                  <td className="py-4 px-5 font-medium text-brand-dark bg-emerald-50/40 border-x border-emerald-200/60 align-top leading-relaxed">
                    <span className="text-emerald-700 font-bold mr-1.5">&#10003;</span>
                    {row.sincere}
                  </td>
                  <td className="py-4 px-5 text-brand-muted align-top leading-relaxed">{row.trader}</td>
                  <td className="py-4 px-5 text-brand-muted align-top leading-relaxed">{row.smallShop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-7 rounded-xl bg-white border border-black/10 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <p className="text-sm font-medium text-brand-dark max-w-2xl">
            Got a glazing schedule or rough CAD? Send it over &mdash; we&apos;ll check manufacturability for free and send a clear EXW/FOB Wuhan quote within 24 hours.
          </p>
          <button
            type="button"
            onClick={() => openQuote(product)}
            className="flex-shrink-0 px-6 py-3 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-bold text-sm rounded-lg transition-colors cursor-pointer"
          >
            Send Drawings for Free Check &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
