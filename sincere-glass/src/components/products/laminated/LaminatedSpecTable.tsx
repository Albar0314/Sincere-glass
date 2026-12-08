// SG-PRODUCTS-GOLDEN-V5
const SPEC_DATA = [
  { param: "Interlayer Options", value: "Standard Clear PVB, Acoustic PVB (aPVB, STC 38-45), SGP Structural Ionoplast, Milky/Translucent & Color PVB" },
  { param: "Interlayer Thicknesses", value: "0.38 mm, 0.76 mm, 1.14 mm, 1.52 mm, 2.28 mm, 3.04 mm (multi-ply custom builds available)" },
  { param: "Glass Plies & Substrates", value: "4 mm to 19 mm annealed, heat-strengthened, or tempered; Clear, Low-Iron (Fe2O3 < 0.01%), Tinted, or Low-E" },
  { param: "Max Autoclave Size", value: "Up to 3.3 m x 15 m jumbo panels (140 C / 12 bar autoclave cycle); economical container size <= 2.4 m x 3.6 m" },
  { param: "Acoustic & UV Performance", value: "Blocks 99%+ UV radiation; STC 35-45 sound reduction (asymmetric & acoustic PVB configurations)" },
  { param: "PVB vs. SGP Rule", value: "Use PVB for standard safety & acoustics; use SGP (5x stronger, up to 100x stiffer) for exposed-edge railings, glass floors & hurricane glazing" },
  { param: "Standards & Certifications", value: "China 3C (GB 15763.3-2009), aligned with ASTM C1172, EN 14449 & ANSI Z97.1; boil-test & float MTC included" },
  { param: "MOQ & Production Lead Time", value: "MOQ 100 m2 (PVB) / 200 m2 (SGP or jumbo); 10-18 working days standard, 18-25 days jumbo/SGP" },
];

export default function LaminatedSpecTable() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Technical Data Sheet</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">Laminated Safety Glass Specification Summary</h2>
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
