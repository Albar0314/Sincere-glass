"use client";
// SG-JUMBO-GLASS-V1
import { useQuote } from "@/lib/QuoteContext";

const PRICE_ROWS = [
  {
    name: "Jumbo Tempered (Monolithic)",
    makeup: "12 mm / 15 mm / 19 mm Clear or Low-Iron + EN 14179 HST",
    maxSize: "3,300 x 15,000 mm",
    fobRange: "$34 - $68 / m2",
    container: "40'HQ (<=2.4x3.6m) or 40'OT",
    leadTime: "14 - 20 days",
    bestFor: "High-ceiling mall storefronts, lobby partitions, oversized balustrades",
  },
  {
    name: "Jumbo PVB Laminated Safety",
    makeup: "10T+1.52PVB+10T to 15T+2.28PVB+15T",
    maxSize: "3,300 x 15,000 mm",
    fobRange: "$48 - $95 / m2",
    container: "40' Open-Top + Steel A-Frame",
    leadTime: "18 - 24 days",
    bestFor: "Airport concourses, museum facades, overhead canopies",
  },
  {
    name: "Jumbo SGP Structural Laminated",
    makeup: "10T+1.52SGP+10T to 15T+2.28SGP+15T (2-Ply / 3-Ply)",
    maxSize: "3,300 x 15,000 mm",
    fobRange: "$76 - $148 / m2",
    container: "40' Open-Top / Flat-Rack",
    leadTime: "20 - 26 days",
    bestFor: "Point-fixed spider walls, hurricane/high-wind towers, cantilevered fins",
  },
  {
    name: "Jumbo Solar Low-E IGU",
    makeup: "10T Double/Triple Silver Low-E + 16Ar + 10T (or Laminated)",
    maxSize: "3,200 x 12,000 mm",
    fobRange: "$64 - $125 / m2",
    container: "40' Open-Top + Desiccant Crates",
    leadTime: "20 - 28 days",
    bestFor: "Middle East GCC & Southeast Asia high-sun commercial curtain walls",
  },
  {
    name: "Jumbo Low-Iron Glass Fins (3-Ply)",
    makeup: "12T+1.52SGP+12T+1.52SGP+12T + CNC Bolt Holes",
    maxSize: "1,200 x 14,500 mm",
    fobRange: "$118 - $195 / m2",
    container: "40' Open-Top Reinforced Steel Rack",
    leadTime: "22 - 30 days",
    bestFor: "All-glass double-height hotel lobbies, flagship luxury retail",
  },
];

export default function JumboPriceMatrixV4() {
  const { openQuote } = useQuote();

  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent mb-2">
            Transparent 2026 Factory Pricing
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Jumbo Glass FOB Wuhan Reference Prices &amp; Container Modes
          </h2>
          <p className="mt-3 text-sm md:text-base text-brand-muted leading-relaxed">
            Oversized glass pricing jumps sharply once panels exceed standard 40&apos;HQ container door height
            (2.4 m x 3.6 m). Use this table to budget both ex-factory glass cost and special container
            requirements upfront before locking your glazing schedule.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-brand-dark text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Jumbo Configuration</th>
                <th className="py-3.5 px-4 font-semibold">Typical Make-Up</th>
                <th className="py-3.5 px-4 font-semibold">Max Size</th>
                <th className="py-3.5 px-4 font-semibold">2026 FOB Wuhan</th>
                <th className="py-3.5 px-4 font-semibold">Export Container</th>
                <th className="py-3.5 px-4 font-semibold">Lead Time</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {PRICE_ROWS.map((row) => (
                <tr key={row.name} className="hover:bg-brand-lighter/60 transition-colors">
                  <td className="py-4 px-4 align-top">
                    <div className="font-bold text-brand-dark">{row.name}</div>
                    <div className="text-xs text-brand-muted mt-1">{row.bestFor}</div>
                  </td>
                  <td className="py-4 px-4 align-top text-xs text-brand-dark/80">{row.makeup}</td>
                  <td className="py-4 px-4 align-top font-mono text-xs text-brand-dark whitespace-nowrap">
                    {row.maxSize}
                  </td>
                  <td className="py-4 px-4 align-top font-bold text-brand-dark whitespace-nowrap">
                    {row.fobRange}
                  </td>
                  <td className="py-4 px-4 align-top text-xs text-brand-dark/80">{row.container}</td>
                  <td className="py-4 px-4 align-top text-xs text-brand-muted whitespace-nowrap">
                    {row.leadTime}
                  </td>
                  <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        openQuote(
                          "Jumbo Glass",
                          "Requesting itemized FOB Wuhan quote for " + row.name + " (" + row.makeup + ")."
                        )
                      }
                      className="px-3.5 py-1.5 rounded-md bg-brand-accent hover:bg-brand-accent-hover text-brand-dark text-xs font-bold transition-colors cursor-pointer"
                    >
                      Quote Row
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-brand-muted">
          <div className="rounded-xl bg-brand-lighter p-4 border border-black/5">
            <strong className="text-brand-dark block mb-1">1. Open-Top vs. 40&apos;HQ Freight Rule</strong>
            Keeping panel height under 2,400 mm (or width under 2,400 mm and length under 3,660 mm) saves
            $1,800-$3,500 per container by avoiding Open-Top/Flat-Rack surcharges.
          </div>
          <div className="rounded-xl bg-brand-lighter p-4 border border-black/5">
            <strong className="text-brand-dark block mb-1">2. Heavy Steel A-Frame Crating</strong>
            Panels over 4.5 m or 400 kg/pc ship in welded galvanized steel A-frames with EPDM rubber pads,
            desiccant packs, and overhead crane lifting lugs.
          </div>
          <div className="rounded-xl bg-brand-lighter p-4 border border-black/5">
            <strong className="text-brand-dark block mb-1">3. Cutting Yield &amp; Optimization</strong>
            Send your full glazing schedule early. Our Wuhan engineers nest jumbo raw sheets (3,300 x 6,000 mm
            to 15,000 mm) to cut offcut waste by 8-15%.
          </div>
        </div>
      </div>
    </section>
  );
}
