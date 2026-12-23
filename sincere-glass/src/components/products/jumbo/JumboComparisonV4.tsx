// SG-JUMBO-GLASS-V1

const COMPARE_ROWS = [
  {
    factor: "Max Tempering & Autoclave Size",
    sincere: "3.3 m x 15 m in-house forced-convection furnaces & jumbo autoclave",
    trader: "Outsources to third-party processors; zero control over slot queue",
    smallPlant: "Capped at 2.4 m x 3.6 m or 6 m; forces extra mullions on your facade",
  },
  {
    factor: "Soft-Coat Low-E Oversize Tempering",
    sincere: "Full forced-convection top/bottom air jets prevent coating burn & roller wave",
    trader: "Unknown furnace calibration; high risk of optical distortion & color shift",
    smallPlant: "Radiant-only furnaces overheat silver coatings and warp long panels",
  },
  {
    factor: "Spontaneous Breakage Protection (HST)",
    sincere: "In-house EN 14179 Heat Soak oven + batch thermal logs",
    trader: "Often skipped or paper-certified without actual soaking cycle",
    smallPlant: "No jumbo HST chamber; high post-installation replacement cost",
  },
  {
    factor: "Export Crating & Crane Unloading",
    sincere: "Welded steel A-frames, floor/elevation sequence numbering, <0.3% breakage",
    trader: "Standard plywood crates that collapse under 800 kg+ jumbo stacks",
    smallPlant: "Domestic wooden racks unsuited for 30-day humid ocean transit",
  },
  {
    factor: "Compliance & Inspection Transparency",
    sincere: "China 3C + Tier-1 MTC + optional CNAS / SGS / Intertek / TUV + SABER / FORM E",
    trader: "Vague promises; frequent port detention when certificates fail audit",
    smallPlant: "Domestic GB paperwork only; no export customs documentation support",
  },
];

const RISK_CARDS = [
  {
    tag: "Fear #1: Container & Crane Surprises",
    title: "Exact Container Mode & Site-Rigging Plan Before Deposit",
    body: "A single 12 mm x 12 mm SGP laminated panel at 3 m x 9 m weighs over 1,650 kg. Before you sign a PO, we calculate exact crate weight, Open-Top vs. Flat-Rack geometry, and crane spreader bar pick-points so your site team is never stranded at port.",
  },
  {
    tag: "Fear #2: Ocean Breakage & Sequence Chaos",
    title: "Floor-Mapped Steel A-Frames & Anti-Mold Barrier",
    body: "We pack jumbo orders in heavy-duty welded steel racks or reinforced fumigated export crates, interleaved with anti-mold powder/paper and moisture-barrier foil for humid Middle East and Southeast Asia sea routes. Every crate is tagged by elevation and sequence.",
  },
  {
    tag: "Fear #3: Post-Install Thermal or NiS Shatter",
    title: "Forced-Convection Tempering + EN 14179 Heat Soak",
    body: "Replacing one shattered 10-meter lobby panel costs 5-10x the original glass price in crane rental alone. We run strict forced-convection heating and optional EN 14179 Heat Soak Testing (290 C hold) to eliminate nickel sulfide inclusions before crating.",
  },
];

export default function JumboComparisonV4() {
  return (
    <section className="py-16 md:py-20 bg-brand-lighter">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Three Buyer Fears Solved */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent mb-2">
            De-Risking Oversized Glazing
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            How Our Wuhan Plant Solves the 3 Biggest Jumbo Glass Risks
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {RISK_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl bg-white border border-black/10 p-6 shadow-sm"
            >
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-accent bg-brand-accent/10 px-2.5 py-1 rounded mb-3">
                {card.tag}
              </span>
              <h3 className="font-display text-lg font-bold text-brand-dark leading-snug">
                {card.title}
              </h3>
              <p className="mt-3 text-sm text-brand-muted leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>

        {/* 3-Column Factory Comparison */}
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent mb-2">
            Direct Factory Advantage
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Sincere Glass (Wuhan, China) vs. Traders &amp; Small Processors
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-brand-dark text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold w-[22%]">Critical Factor</th>
                <th className="py-3.5 px-4 font-semibold w-[28%] text-brand-accent">
                  Sincere Glass (20,000 m2 Plant)
                </th>
                <th className="py-3.5 px-4 font-semibold w-[25%]">Export Trading Company</th>
                <th className="py-3.5 px-4 font-semibold w-[25%]">Small Local Glass Plant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-xs sm:text-sm">
              {COMPARE_ROWS.map((row) => (
                <tr key={row.factor}>
                  <td className="py-4 px-4 font-bold text-brand-dark align-top">{row.factor}</td>
                  <td className="py-4 px-4 bg-brand-accent/5 text-brand-dark font-medium align-top">
                    {row.sincere}
                  </td>
                  <td className="py-4 px-4 text-brand-muted align-top">{row.trader}</td>
                  <td className="py-4 px-4 text-brand-muted align-top">{row.smallPlant}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
