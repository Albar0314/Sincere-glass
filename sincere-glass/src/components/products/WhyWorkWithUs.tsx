"use client";
// SG-LOWE-V4-CONVERSION-ENGINE
import { useQuote } from "@/lib/QuoteContext";

const HEADACHES = [
  {
    headache: "Drawings have a hidden mistake — glass arrives and won't fit.",
    solution:
      "We double-check your drawings before cutting a single pane. If a hole is too close to an edge or a size risks breaking in the furnace, we call it out first — and help tweak panel layouts to cut 8-15% off material waste.",
  },
  {
    headache: "Nobody tells you when you're overpaying for the wrong spec.",
    solution:
      "We tell you where to save money. We'll flag when standard PVB beats SGP, when only the outer pane needs Low-Iron, or how keeping panels under 2.4 x 3.6 m saves you from expensive Open-Top container fees.",
  },
  {
    headache: "You wire a deposit and hear nothing for three weeks.",
    solution:
      "No radio silence. We send real photos and short videos of your glass being tempered, measured, crated, and strapped into the container — before we seal the doors.",
  },
  {
    headache: "Crates show up messy, or one broken pane stalls your crew.",
    solution:
      "Packed by floor or zone so your team unloads in order. Fumigation-free plywood crates with interleaving paper between every lite — plus we remind you to add 2-3% spare panes for critical sizes.",
  },
  {
    headache: "Middlemen blame 'the factory' whenever anything goes wrong.",
    solution:
      "One roof, one team accountable. Cutting, edging, tempering, laminating, and IGU sealing all run inside our 20,000 m2 Wuhan & Honghu plants. No brokers, no finger-pointing.",
  },
  {
    headache: "Vague lump-sum quotes and missing customs paperwork.",
    solution:
      "Clear line-by-line quotes in 24 hours. Glass, CNC holes, crating, and FOB costs broken out clearly. Every order includes China 3C certs, float mill certificates (MTC), and batch QC reports (ASTM/EN third-party tests arranged on request).",
  },
];

export default function WhyWorkWithUs({ product = "" }: { product?: string }) {
  const { openQuote } = useQuote();

  return (
    <section className="py-16 md:py-20 bg-brand-lighter border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-10">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Why Buyers Stick With Us
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Buying glass from China shouldn&apos;t feel like a gamble.
          </h2>
          <p className="mt-3 text-base text-brand-muted leading-relaxed">
            You&apos;re not just buying sheets of glass &mdash; you&apos;re buying a project that stays on schedule. Here is how we save you the usual headaches.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-black/10 text-xs uppercase tracking-wider">
                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[38%]">
                  The Usual Headache
                </th>
                <th className="py-4 px-5 font-bold text-white bg-brand-dark w-[62%]">
                  How Sincere Glass Handles It
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {HEADACHES.map((item) => (
                <tr key={item.headache}>
                  <td className="py-4 px-5 font-semibold text-brand-dark/80 bg-brand-lighter/25 align-top">
                    <span className="text-rose-600 font-bold mr-1.5">&times;</span>
                    {item.headache}
                  </td>
                  <td className="py-4 px-5 text-brand-dark leading-relaxed bg-emerald-50/30 border-l border-emerald-200/60 align-top">
                    <span className="text-emerald-700 font-bold mr-1.5">&#10003;</span>
                    {item.solution}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 rounded-xl bg-white border border-black/10 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <p className="text-sm font-medium text-brand-dark max-w-2xl">
            Got a glazing schedule or rough CAD? Send it over &mdash; we&apos;ll check manufacturability for free and send a clear EXW/FOB quote within 24 hours.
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
