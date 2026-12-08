// SG-LOWE-V4-CONVERSION-ENGINE
const SPEC_DATA = [
  { param: "Coating Technologies", value: "Soft-Coat (Magnetron Sputtered: Single, Double & Triple Silver) and Hard-Coat (Pyrolytic Online)" },
  { param: "Emissivity (e)", value: "0.02 - 0.08 (Soft-Coat) | 0.15 - 0.20 (Hard-Coat) vs. 0.84 for uncoated clear glass" },
  { param: "Coating Placement", value: "Surface #2 (hot/cooling-dominated climates) or Surface #3 (cold/heating-dominated climates) inside sealed IGU" },
  { param: "Substrates & Thicknesses", value: "Clear float, Ultra-clear low-iron (Fe2O3 < 0.01%), Tinted (Grey, Blue, Green, Bronze); 4 mm to 12 mm" },
  { param: "Edge Deletion", value: "Automated perimeter coating removal prior to PIB/silicone IGU sealing to prevent edge corrosion" },
  { param: "Thermal & Solar Range", value: "U-value 0.9 - 1.6 W/m2K (IGU); SHGC 0.20 - 0.45; UV rejection 75% - 95% (99%+ with laminated ply)" },
  { param: "Max Processing Size", value: "Up to 3.3 m x 15 m tempering envelope; standard ocean-freight economical size <= 2.4 m x 3.6 m" },
  { param: "Standards & Certifications", value: "China 3C (GB 15763 / GB/T 11944), aligned with ASTM E2190 & EN 1279; float MTC & batch QC included" },
  { param: "MOQ & Lead Time", value: "MOQ 100 m2 (standard) / 200-500 m2 (triple-silver or jumbo); 10-18 working days standard, 18-25 days oversized" },
];

export default function LowESpecTableV4() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Technical Data Sheet
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Low-E Coated Glass Specification Summary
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
