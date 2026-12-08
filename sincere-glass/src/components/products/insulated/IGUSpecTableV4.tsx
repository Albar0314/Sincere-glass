// SG-INSULATED-V4-CONVERSION-ENGINE
const SPEC_DATA = [
  { param: "Unit Structure", value: "Double-glazed (2-ply), Triple-glazed (3-ply), Laminated-IGU, Stepped-edge structural IGU" },
  { param: "Glass Substrates", value: "Clear float, Ultra-clear low-iron (Fe2O3 < 0.01%), Soft/Hard-coat Low-E, Tinted, Reflective, Ceramic Frit" },
  { param: "Pane Thickness", value: "4 mm, 5 mm, 6 mm, 8 mm, 10 mm, 12 mm (annealed, heat-strengthened, or tempered)" },
  { param: "Spacer Widths & Types", value: "6 mm, 9 mm, 12 mm, 15 mm, 20 mm — Continuous bent aluminum or Warm-Edge spacer" },
  { param: "Gas Fill Options", value: "Dehydrated Air or Automated Online Argon (90%+ fill rate consistency)" },
  { param: "Sealing System", value: "Dual-seal: Primary Polyisobutylene (PIB) + Secondary Structural Silicone (20+ year design life)" },
  { param: "Thermal Performance (U-Value)", value: "1.4 - 2.8 W/m2K (Double IGU); down to 0.9 - 1.1 W/m2K (Triple Low-E Argon)" },
  { param: "Shading Coefficient / SHGC", value: "0.22 - 0.49 (configurable by Low-E coating & tint selection)" },
  { param: "Wind Pressure Resistance", value: "Up to 1.5x single-pane glass of equivalent thickness" },
  { param: "Standards & Certifications", value: "China 3C (GB/T 11944-2012), aligned with ASTM E2190 & EN 1279; float MTC provided" },
  { param: "MOQ & Production Lead Time", value: "MOQ 100 m2 (stock) / 200-500 m2 (triple/jumbo); 10-18 working days standard, 18-25 days oversized/Low-E" },
];

export default function IGUSpecTableV4() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Technical Data Sheet
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Insulated Glass Unit (IGU) Specification Summary
          </h2>
        </div>

        <div className="overflow-hidden rounded-xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse">
            <tbody className="divide-y divide-black/10 text-sm">
              {SPEC_DATA.map((row, idx) => (
                <tr key={row.param} className={idx % 2 === 0 ? "bg-brand-lighter/40" : "bg-white"}>
                  <th className="py-3.5 px-5 font-semibold text-brand-dark w-1/3 align-top">
                    {row.param}
                  </th>
                  <td className="py-3.5 px-5 text-brand-muted leading-relaxed">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
