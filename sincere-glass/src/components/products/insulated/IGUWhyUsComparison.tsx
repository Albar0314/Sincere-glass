// SG-INSULATED-V4-CONVERSION-ENGINE
const COMPARISON_ROWS = [
  {
    factor: "Argon Gas Filling",
    sincere: "Automated online press-filling (90%+ fill consistency)",
    trader: "Unknown; cannot verify actual factory gas fill",
    smallShop: "Manual hole-drilling & injection (high leak rate)",
  },
  {
    factor: "Edge Seal System",
    sincere: "True dual-seal (PIB primary + structural silicone secondary, 20+ yr design life)",
    trader: "Depends on whichever sub-factory quotes cheapest",
    smallShop: "Single-seal or cheap polysulfide (condensation risk in 3-5 yrs)",
  },
  {
    factor: "In-House Tempering & Low-E",
    sincere: "100% in-house cutting, edging, tempering, edge-deletion & IGU sealing",
    trader: "Outsources to 2-3 plants; 15%-25% middleman markup",
    smallShop: "Buys tempered lites externally; color & bow mismatch",
  },
  {
    factor: "Oversized / Jumbo Capacity",
    sincere: "20,000 m2 dual plants; 3.3 m x 15 m furnaces & ultra-large IG line",
    trader: "Splits large orders across multiple vendors",
    smallShop: "Capped at standard residential window sizes",
  },
  {
    factor: "Export Crating & Breakage",
    sincere: "Fumigation-free plywood crates, interleaving paper, 20GP/40HQ/OT engineering",
    trader: "Basic standard crating; slow claims handling",
    smallShop: "Domestic A-frames only; not ocean-freight ready",
  },
  {
    factor: "QC & Traceability",
    sincere: "China 3C (GB/T 11944), float MTC, batch inspection & live factory video",
    trader: "Generic PDF certificates; no direct floor access",
    smallShop: "Minimal documentation; no third-party test support",
  },
];

export default function IGUWhyUsComparison() {
  return (
    <section className="py-16 md:py-20 bg-brand-lighter border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Direct Factory Advantage
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Why Source IGUs from Sincere Glass vs. Trading Companies &amp; Small Shops
          </h2>
          <p className="mt-2 text-sm text-brand-muted">
            Most IGU seal failures (fogging, argon loss, thermal stress cracks) happen because buyers cannot see how the unit was sealed. Here is the exact difference.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-black/10 text-xs uppercase tracking-wider">
                <th className="py-4 px-5 font-semibold text-brand-dark bg-brand-lighter/70 w-[20%]">
                  Procurement Factor
                </th>
                <th className="py-4 px-5 font-bold text-white bg-brand-dark w-[32%]">
                  Sincere Glass (Direct Factory)
                </th>
                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[24%]">
                  Trading Companies / Brokers
                </th>
                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[24%]">
                  Small Local Workshops
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.factor}>
                  <td className="py-4 px-5 font-semibold text-brand-dark bg-brand-lighter/30">
                    {row.factor}
                  </td>
                  <td className="py-4 px-5 font-medium text-brand-dark bg-emerald-50/40 border-x border-emerald-200/60">
                    <span className="text-emerald-700 font-bold mr-1.5">&#10003;</span>
                    {row.sincere}
                  </td>
                  <td className="py-4 px-5 text-brand-muted">{row.trader}</td>
                  <td className="py-4 px-5 text-brand-muted">{row.smallShop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
