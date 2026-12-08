// SG-ENAMELED-V41-CONVERSION-ENGINE
const SPEC_DATA = [
  { param: "Printing Technologies", value: "Silk-screen ceramic frit, roller-coated full spandrel, and digital ceramic frit printing" },
  { param: "Firing & Bonding", value: "Inorganic glass-frit enamel permanently fused into glass at ~620 C during tempering or heat-strengthening" },
  { param: "Color System", value: "Full RAL Classic, Pantone matching, metallic/etched-look inks, and custom opacity (20% translucent to 100% opaque)" },
  { param: "Pattern Options", value: "Dots, lines, squares, gradients, bird-safe 2x4 patterns, full-coverage spandrels, and custom CAD vector graphics" },
  { param: "Glass Substrates", value: "Clear float, Ultra-clear low-iron (Fe2O3 < 0.01% for pure whites), Tinted, and Low-E coatable glass (4-19 mm)" },
  { param: "Max Processing Size", value: "Up to 3.3 m x 15 m tempering envelope; standard ocean-freight economical size <= 2.4 m x 3.6 m" },
  { param: "Composite Assemblies", value: "Monolithic tempered/HST, PVB/SGP laminated safety glass, and argon-filled Low-E Insulated Glass Units (IGU)" },
  { param: "Standards & Certifications", value: "China 3C (GB 15763.2), aligned with ASTM C1048 & EN 12150; acid, alkali, scratch & UV-fade resistant" },
  { param: "MOQ & Production Lead Time", value: "MOQ 100 m2 (standard colors/spandrels) / 200 m2 (custom patterns); 12-20 working days standard, +5-7 days for custom color mockup" },
];

export default function EnamelSpecTableV4() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
            Technical Data Sheet
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Enameled / Ceramic Frit Glass Specification Summary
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
