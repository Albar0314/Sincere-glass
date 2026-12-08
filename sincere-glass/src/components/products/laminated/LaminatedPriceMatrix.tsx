"use client";
// SG-LAMINATED-V3-CONVERSION-ENGINE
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
