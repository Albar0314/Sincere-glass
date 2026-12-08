// SG-PRODUCTS-GOLDEN-V5
const SPEC_DATA = [
  { param: "Thickness Range", value: "3.8 mm, 5 mm, 6 mm, 8 mm, 10 mm, 12 mm, 15 mm, 19 mm" },
  { param: "Max Furnace Capacity", value: "Up to 3.3 m x 15 m (two forced-convection tempering furnaces); economical container size <= 2.4 m x 3.6 m" },
  { param: "Float Substrates", value: "Clear float, Ultra-clear low-iron (Fe2O3 < 0.01%), Tinted (Grey/Blue/Bronze), Low-E coatable, Ceramic Frit" },
  { param: "Surface Compressive Stress", value: "90 - 110 MPa (4-5x stronger than annealed glass; safe granular fragmentation)" },
  { param: "Edgework & CNC Fabrication", value: "Seamed, flat polished, pencil polished, mitered, beveled edges; CNC countersunk holes, hinge notches & patch cutouts" },
  { param: "Heat-Soak Testing (HST)", value: "Optional EN 14179 heat-soak cycle (290 C hold) to minimize NiS spontaneous breakage (+2-3 working days)" },
  { param: "Standards & Certifications", value: "China 3C (GB 15763.2-2005), aligned with ASTM C1048 & EN 12150; float MTC & batch stress reports included" },
  { param: "MOQ & Production Lead Time", value: "MOQ 100 m2 (6-12 mm) / 200-500 m2 (15-19 mm or jumbo); 7-15 working days standard, 15-25 days oversized/HST" },
];

export default function TemperedSpecTable() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Technical Data Sheet</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">Tempered Safety Glass Specification Summary</h2>
        </div>
        <div className="overflow-hidden rounded-xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse">
            <tbody className="divide-y divide-black/10 text-sm">
              {SPEC_DATA.map((row, idx) => (
                <tr key={row.param} className={idx % 2 === 0 ? "bg-brand-lighter/40" : "bg-white"}>
                  <th className="py-3.5 px-5 font-semibold text-brand-dark w-1/3 align-top">{row.param}</th>
                  <td className="py-3.5 px-5 text-brand-muted leading-relaxed">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
