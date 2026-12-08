// SG-LOWE-V4-GROK-UPGRADE
const LOWE_COMPARISON = [
  {
    factor: "In-House Tempering After Coating",
    sincere: "Convection furnaces temper coated Low-E jumbo sheets in-house — zero third-party handoff, no coating scratches or thermal haze",
    trader: "Buys coated sheets from Plant A, ships to Plant B for tempering, Plant C for IGU",
    smallShop: "Older radiation furnaces overheat silver layers, causing iridescence and bow",
  },
  {
    factor: "Automated Perimeter Edge Deletion",
    sincere: "Precision automated grinding removes soft-coat silver at the seal zone so PIB/silicone bonds to bare glass (zero edge oxidation)",
    trader: "Cannot inspect whether sub-factory actually deleted the coating edge",
    smallShop: "Manual hand-grinding or skipped deletion — coating corrodes and blackens in 1-2 years",
  },
  {
    factor: "Coating Batch Color Consistency",
    sincere: "Locks Tier-1 float (CSG / Xinyi / Taiwan Glass) from a single coating campaign across your entire facade elevation",
    trader: "Sources leftover stock from mixed mills — visible patchwork tint on building facades",
    smallShop: "Buys small-lot distributor remnants with no batch traceability",
  },
  {
    factor: "Argon Fill & Dual-Seal Integration",
    sincere: "Tempered Low-E moves directly to our automated 90%+ argon IGU press within hours (prevents open-air silver oxidation)",
    trader: "Long transport gaps between plants expose soft-coat silver to workshop humidity",
    smallShop: "Manual gas injection + single-seal butyl that leaks argon and fogs early",
  },
  {
    factor: "Pricing & Documentation",
    sincere: "Direct Wuhan factory quote in 24h; China 3C, float MTC, and ASTM/EN third-party testing on request",
    trader: "15%-25% broker markup with opaque lump-sum quotes",
    smallShop: "No export crating standard or verifiable mill test certificates",
  },
];

export default function LowEWhyUsComparison() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Low-E Processing Control
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Sincere Glass vs. Trading Companies vs. Small Shops on Low-E Processing
          </h2>
          <p className="mt-2 text-sm text-brand-muted">
            Soft-coat Low-E fails when factories cut corners on convection tempering or skip perimeter edge deletion. Here is what actually separates a direct architectural plant.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-black/10 text-xs uppercase tracking-wider">
                <th className="py-4 px-5 font-semibold text-brand-dark bg-brand-lighter/70 w-[20%]">
                  Critical Process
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
              {LOWE_COMPARISON.map((row) => (
                <tr key={row.factor}>
                  <td className="py-4 px-5 font-semibold text-brand-dark bg-brand-lighter/30 align-top">
                    {row.factor}
                  </td>
                  <td className="py-4 px-5 font-medium text-brand-dark bg-emerald-50/40 border-x border-emerald-200/60 align-top">
                    <span className="text-emerald-700 font-bold mr-1.5">&#10003;</span>
                    {row.sincere}
                  </td>
                  <td className="py-4 px-5 text-brand-muted align-top">{row.trader}</td>
                  <td className="py-4 px-5 text-brand-muted align-top">{row.smallShop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
