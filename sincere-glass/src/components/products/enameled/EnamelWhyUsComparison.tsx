// SG-ENAMELED-V41-CONVERSION-ENGINE
const ENAMEL_COMPARISON = [
  {
    factor: "Coating Chemistry & Permanence",
    sincere: "True inorganic ceramic frit fired at 620 C during tempering — permanently fused into glass, zero peeling or UV fading",
    trader: "Sometimes substitutes cheaper low-temp organic paint on spandrels without telling buyers",
    smallShop: "Cold-painted or film-backed glass that bubbles, yellows, and delaminates in 2-5 years",
  },
  {
    factor: "Pure White / Pastel Color Accuracy",
    sincere: "Floor-stocked ultra-clear low-iron float (Fe2O3 < 0.01%) eliminates green shift on white & light RAL codes",
    trader: "Quotes standard clear float by default — white spandrels arrive looking noticeably green",
    smallShop: "No low-iron stock; inconsistent ink mixing between batches",
  },
  {
    factor: "Pre-Production Color Approval",
    sincere: "Fires physical glass color/pattern mockup in your exact RAL or Pantone code before mass production",
    trader: "Sends digital renders or paper swatches that never match fired glass",
    smallShop: "Skips sample firing and ships straight to site",
  },
  {
    factor: "In-House Tempering, IGU & Lamination",
    sincere: "Printing, tempering, HST, PVB/SGP lamination, and argon IGU sealing all run inside our 20,000 m2 Wuhan facility",
    trader: "Splits printing and IGU sealing across separate plants, driving up lead times and breakage",
    smallShop: "Screen-prints only; outsources tempering and IGU assembly",
  },
  {
    factor: "Pricing & Compliance Docs",
    sincere: "Transparent FOB Wuhan quote in 24h; China 3C (GB 15763.2), float MTC, and ASTM/EN lab testing on request",
    trader: "15%-25% middleman markup and hidden screen/color fees",
    smallShop: "No export crating engineering or verifiable batch QC reports",
  },
];

export default function EnamelWhyUsComparison() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Ceramic Frit Quality Control
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Sincere Glass vs. Trading Companies vs. Cold-Paint Shops
          </h2>
          <p className="mt-2 text-sm text-brand-muted">
            Cheap painted glass looks identical on day one &mdash; until UV exposure and cavity heat make it peel. Here is how true 620&deg;C ceramic frit differs.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-black/10 text-xs uppercase tracking-wider">
                <th className="py-4 px-5 font-semibold text-brand-dark bg-brand-lighter/70 w-[20%]">
                  Quality Factor
                </th>
                <th className="py-4 px-5 font-bold text-white bg-brand-dark w-[34%]">
                  Sincere Glass (Direct Factory)
                </th>
                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[23%]">
                  Trading Companies
                </th>
                <th className="py-4 px-5 font-semibold text-brand-muted bg-brand-lighter/70 w-[23%]">
                  Cold-Paint / Small Shops
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {ENAMEL_COMPARISON.map((row) => (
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
