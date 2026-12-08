"use client";
// SG-INSULATED-V4-CONVERSION-ENGINE
import { useQuote } from "@/lib/QuoteContext";

const IGU_ROWS = [
  {
    spec: "6T + 12Ar + 6T (Clear Float)",
    uVal: "2.6 W/m2K",
    shgc: "0.70",
    use: "Standard commercial windows, interior partitions",
    price: "$36 - $44 / m2",
    lead: "10-18 days",
  },
  {
    spec: "6T + 12Ar + 6T (Single-Silver Low-E #2)",
    uVal: "1.6 W/m2K",
    shgc: "0.38 - 0.45",
    use: "Energy-efficient facades, mixed-climate offices",
    price: "$48 - $58 / m2",
    lead: "10-18 days",
  },
  {
    spec: "6T + 12Ar + 6T (Double-Silver Low-E #2)",
    uVal: "1.4 W/m2K",
    shgc: "0.24 - 0.32",
    use: "Hot-climate curtain walls, high solar control",
    price: "$54 - $66 / m2",
    lead: "12-18 days",
  },
  {
    spec: "8T + 16Ar + 8T (Low-E + Warm Edge)",
    uVal: "1.4 W/m2K",
    shgc: "0.28 - 0.38",
    use: "High-wind-load towers, large-format glazing",
    price: "$62 - $76 / m2",
    lead: "15-22 days",
  },
  {
    spec: "6T + 12Ar + 6T + 12Ar + 6T (Triple Low-E)",
    uVal: "0.9 - 1.1 W/m2K",
    shgc: "0.25 - 0.35",
    use: "Cold climates (IECC Zones 5-8), Passive House",
    price: "$78 - $96 / m2",
    lead: "18-25 days",
  },
  {
    spec: "6+0.76PVB+6 + 16Ar + 8T Low-E (Acoustic IGU)",
    uVal: "1.5 W/m2K",
    shgc: "0.30 - 0.40",
    use: "Airports, hotels, highway-facing facades (STC 42+)",
    price: "$72 - $90 / m2",
    lead: "18-25 days",
  },
];

export default function IGUPriceMatrixV4() {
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
              Insulated Glass Configurations, Thermal Data &amp; Indicative FOB Pricing
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Compare center-of-glass thermal performance and indicative 2026 FOB Wuhan pricing. Click any row to pre-fill your RFQ with exact specs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuote("Insulated Glass")}
            className="self-start md:self-auto px-5 py-2.5 bg-brand-dark hover:bg-brand-dark/90 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
          >
            Request Custom IGU Spec
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-brand-dark text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">IGU Configuration</th>
                <th className="py-3.5 px-4 font-semibold">U-Value</th>
                <th className="py-3.5 px-4 font-semibold">SHGC</th>
                <th className="py-3.5 px-4 font-semibold">Best For</th>
                <th className="py-3.5 px-4 font-semibold">Indicative FOB Wuhan</th>
                <th className="py-3.5 px-4 font-semibold">Lead Time</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {IGU_ROWS.map((row) => (
                <tr key={row.spec} className="hover:bg-brand-lighter/60 transition-colors">
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">
                    {row.spec}
                  </td>
                  <td className="py-4 px-4 font-medium text-brand-dark whitespace-nowrap">
                    {row.uVal}
                  </td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">
                    {row.shgc}
                  </td>
                  <td className="py-4 px-4 text-brand-muted">{row.use}</td>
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
                          "Insulated Glass",
                          "Requesting factory quote for IGU: " +
                            row.spec +
                            " (U-value " +
                            row.uVal +
                            ", SHGC " +
                            row.shgc +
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
          * 2026 reference pricing, FOB Wuhan factory, standard rectangular panels (&le;2.4 m &times; 3.6 m), MOQ 100 m&sup2;. Subject to formal quotation based on exact sizes, Low-E coating brand, low-iron upgrade, and order volume.
        </p>
      </div>
    </section>
  );
}
