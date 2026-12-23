// SG-JUMBO-GLASS-V1

const SPEC_ROWS = [
  { label: "Maximum Flat Tempered Size", value: "3,300 mm x 15,000 mm (Wuhan & Honghu plants)" },
  { label: "Maximum Laminated Autoclave Size", value: "3,300 mm x 15,000 mm (PVB, Acoustic PVB, SGP)" },
  { label: "Maximum Low-E IGU Size", value: "3,200 mm x 12,000 mm (automated dual-seal, >=90% Argon)" },
  { label: "Monolithic Thickness Range", value: "8 mm, 10 mm, 12 mm, 15 mm, 19 mm (clear, low-iron, tinted)" },
  { label: "Laminated Total Thickness", value: "13.52 mm up to 60+ mm multi-ply structural glass fins" },
  { label: "Interlayer Options", value: "Clear / Acoustic PVB (0.76-2.28 mm) & SGP SentryGlas-grade ionoplast" },
  { label: "Heat Soak Testing (HST)", value: "Optional EN 14179-1 / GB 15763.4 cycle (290 C hold) with batch log" },
  { label: "Edgework & CNC Fabrication", value: "Flat polished (PAR), CNC countersunk spider holes, notches, cutouts" },
  { label: "Optical Quality & Flatness", value: "Forced-convection heating; roller wave <=0.15 mm/300 mm, bow <=0.2%" },
  { label: "Export Packaging", value: "Welded steel A-frame racks or reinforced fumigated plywood crates" },
  { label: "Shipping Ports & Routes", value: "FOB Wuhan / Shanghai / Ningbo; CIF Jebel Ali, Dammam, Singapore, Manila, Callao" },
  { label: "Compliance & Documentation", value: "China 3C (CCC), Tier-1 Float MTC, Batch QC; optional SGS/Intertek/TUV, SABER, FORM E" },
];

export default function JumboSpecTableV4() {
  return (
    <section id="specs" className="py-16 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent mb-2">
            Engineering Envelope
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Technical Specifications &amp; Export Compliance
          </h2>
          <p className="mt-2 text-sm text-brand-muted">
            Verified in-house production capabilities at Sincere Glass (Wuhan Xincheng Glass Co., Ltd., Hubei, China).
          </p>
        </div>

        <div className="rounded-2xl border border-black/10 overflow-hidden divide-y divide-black/10">
          {SPEC_ROWS.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3.5 text-sm hover:bg-brand-lighter/50 transition-colors"
            >
              <div className="sm:col-span-4 font-semibold text-brand-dark">{row.label}</div>
              <div className="sm:col-span-8 text-brand-muted mt-1 sm:mt-0">{row.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
