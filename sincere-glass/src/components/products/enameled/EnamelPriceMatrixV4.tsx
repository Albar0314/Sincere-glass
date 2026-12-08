"use client";
// SG-ENAMELED-V41-CONVERSION-ENGINE
import { useQuote } from "@/lib/QuoteContext";

const FRIT_ROWS = [
  {
    spec: "6mm Tempered Full-Coverage Spandrel (Clear Float)",
    process: "Roller / Silk-Screen",
    use: "Curtain-wall slab-edge concealment, dark/grey spandrels",
    price: "$22 - $30 / m2",
    lead: "12-18 days",
  },
  {
    spec: "6mm Pure White Spandrel (Low-Iron Ultra-Clear)",
    process: "Silk-Screen (Zero Green Tint)",
    use: "Pure white/pastel architectural facades & interior walls",
    price: "$29 - $38 / m2",
    lead: "12-18 days",
  },
  {
    spec: "8mm Silk-Screen Dot / Line Pattern (20%-60% Coverage)",
    process: "Silk-Screen (+1x Screen Fee)",
    use: "Solar-control vision glass, skylight shading, privacy",
    price: "$28 - $38 / m2",
    lead: "14-20 days",
  },
  {
    spec: "6mm-10mm Digital Ceramic Frit (Gradients / Multi-Color)",
    process: "Digital Printer (No Screen Fee)",
    use: "Custom murals, fading gradients, small-lot bespoke facades",
    price: "$38 - $56 / m2",
    lead: "15-22 days",
  },
  {
    spec: "6T Frit + 12Ar + 6T Low-E Insulated Unit (IGU)",
    process: "Frit on #2 + Low-E #2/#3",
    use: "High-performance energy-saving commercial curtain walls",
    price: "$54 - $68 / m2",
    lead: "16-24 days",
  },
  {
    spec: "6T Frit + 1.52 PVB/SGP + 6T Laminated Safety",
    process: "Frit Sealed Inside Interlayer",
    use: "Glass railings, canopies, backlit interior feature walls",
    price: "$46 - $62 / m2",
    lead: "16-24 days",
  },
];

export default function EnamelPriceMatrixV4() {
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
              Ceramic Frit Configurations, Processes &amp; Indicative FOB Pricing
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Compare silk-screen, digital ceramic frit, spandrel, and composite IGU/laminated assemblies. Click any row to pre-fill your RFQ.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuote("Ceramic Frit Glass")}
            className="self-start md:self-auto px-5 py-2.5 bg-brand-dark hover:bg-brand-dark/90 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
          >
            Request Custom RAL / Pattern Quote
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-brand-dark text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Ceramic Frit Build-Up</th>
                <th className="py-3.5 px-4 font-semibold">Process</th>
                <th className="py-3.5 px-4 font-semibold">Best For</th>
                <th className="py-3.5 px-4 font-semibold">Indicative FOB Wuhan</th>
                <th className="py-3.5 px-4 font-semibold">Lead Time</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {FRIT_ROWS.map((row) => (
                <tr key={row.spec} className="hover:bg-brand-lighter/60 transition-colors">
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">
                    {row.spec}
                  </td>
                  <td className="py-4 px-4 text-brand-dark/80 whitespace-nowrap">{row.process}</td>
                  <td className="py-4 px-4 text-brand-muted">{row.use}</td>
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">{row.price}</td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">{row.lead}</td>
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        openQuote(
                          "Ceramic Frit Glass",
                          "Requesting factory quote for Ceramic Frit: " +
                            row.spec +
                            " (" +
                            row.process +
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
          * 2026 reference pricing, FOB Wuhan factory, standard rectangular panels (&le;2.4 m &times; 3.6 m), MOQ 100 m&sup2;. Custom silk-screen patterns carry a one-time screen-making fee; custom Pantone matching adds 5-7 days for sample approval.
        </p>
      </div>
    </section>
  );
}
