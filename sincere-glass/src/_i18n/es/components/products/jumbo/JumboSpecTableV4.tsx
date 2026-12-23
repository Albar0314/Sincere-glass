// SG-JUMBO-GLASS-V1

const SPEC_ROWS = [{
  label: "Tamaño máximo de vidrio templado plano",
  value: "3,300 mm x 15,000 mm (Wuhan & Honghu plants)"
}, {
  label: "Tamaño máximo de vidrio laminado en autoclave",
  value: "3,300 mm x 15,000 mm (PVB, Acoustic PVB, SGP)"
}, {
  label: "Tamaño máximo de DVH (Vidrio Insulado) de baja emisividad (Low-E)",
  value: "3,200 mm x 12,000 mm (automated dual-seal, >=90% Argon)"
}, {
  label: "Rango de espesor monolítico",
  value: "8 mm, 10 mm, 12 mm, 15 mm, 19 mm (clear, low-iron, tinted)"
}, {
  label: "Espesor total del vidrio laminado",
  value: "13.52 mm up to 60+ mm multi-ply structural glass fins"
}, {
  label: "Opciones de lámina intermedia",
  value: "Clear / Acoustic PVB (0.76-2.28 mm) & SGP SentryGlas-grade ionoplast"
}, {
  label: "Ensayo de choque térmico (HST (ensayo Heat Soak))",
  value: "Optional EN 14179-1 / GB 15763.4 cycle (290 C hold) with batch log"
}, {
  label: "Trabajo de cantos y fabricación CNC",
  value: "Flat polished (PAR), CNC countersunk spider holes, notches, cutouts"
}, {
  label: "Calidad óptica y planitud",
  value: "Forced-convection heating; roller wave <=0.15 mm/300 mm, bow <=0.2%"
}, {
  label: "Embalaje para exportación",
  value: "Welded steel A-frame racks or reinforced fumigated plywood crates"
}, {
  label: "Puertos y rutas de envío",
  value: "FOB Wuhan / Shanghai / Ningbo; CIF Jebel Ali, Dammam, Singapore, Manila, Callao"
}, {
  label: "Cumplimiento normativo y documentación",
  value: "China 3C (CCC), Tier-1 Float MTC, Batch QC; optional SGS/Intertek/TUV, SABER, FORM E"
}];
export default function JumboSpecTableV4() {
  return <section id="specs" className="py-16 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent mb-2">
            Envolvente de ingeniería
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Especificaciones técnicas y cumplimiento para exportación
          </h2>
          <p className="mt-2 text-sm text-brand-muted">
            Capacidades de producción propias verificadas en Sincere Glass (Wuhan Xincheng Glass Co., Ltd., Hubei, China).
          </p>
        </div>

        <div className="rounded-2xl border border-black/10 overflow-hidden divide-y divide-black/10">
          {SPEC_ROWS.map(row => <div key={row.label} className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3.5 text-sm hover:bg-brand-lighter/50 transition-colors">
              <div className="sm:col-span-4 font-semibold text-brand-dark">{row.label}</div>
              <div className="sm:col-span-8 text-brand-muted mt-1 sm:mt-0">{row.value}</div>
            </div>)}
        </div>
      </div>
    </section>;
}