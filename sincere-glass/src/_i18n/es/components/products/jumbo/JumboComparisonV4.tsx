// SG-JUMBO-GLASS-V1

const COMPARE_ROWS = [{
  factor: "Max Tempering & Autoclave Size",
  sincere: "3.3 m x 15 m in-house forced-convection furnaces & jumbo autoclave",
  trader: "Outsources to third-party processors; zero control over slot queue",
  smallPlant: "Capped at 2.4 m x 3.6 m or 6 m; forces extra mullions on your facade"
}, {
  factor: "Soft-Coat Low-E Oversize Tempering",
  sincere: "Full forced-convection top/bottom air jets prevent coating burn & roller wave",
  trader: "Unknown furnace calibration; high risk of optical distortion & color shift",
  smallPlant: "Radiant-only furnaces overheat silver coatings and warp long panels"
}, {
  factor: "Spontaneous Breakage Protection (HST)",
  sincere: "In-house EN 14179 Heat Soak oven + batch thermal logs",
  trader: "Often skipped or paper-certified without actual soaking cycle",
  smallPlant: "No jumbo HST chamber; high post-installation replacement cost"
}, {
  factor: "Export Crating & Crane Unloading",
  sincere: "Welded steel A-frames, floor/elevation sequence numbering, <0.3% breakage",
  trader: "Standard plywood crates that collapse under 800 kg+ jumbo stacks",
  smallPlant: "Domestic wooden racks unsuited for 30-day humid ocean transit"
}, {
  factor: "Compliance & Inspection Transparency",
  sincere: "China 3C + Tier-1 MTC + optional CNAS / SGS / Intertek / TUV + SABER / FORM E",
  trader: "Vague promises; frequent port detention when certificates fail audit",
  smallPlant: "Domestic GB paperwork only; no export customs documentation support"
}];
const RISK_CARDS = [{
  tag: "Temor n.º 1: Imprevistos con el contenedor y la grúa",
  title: "Modalidad exacta de contenedor y plan de maniobras en obra antes del anticipo",
  body: "Un solo panel de vidrio laminado con SGP (SentryGlas Plus) de 12 mm x 12 mm y 3 m x 9 m pesa más de 1,650 kg. Antes de que firme la orden de compra, calculamos el peso exacto del embalaje, la geometría Open-Top vs. Flat-Rack y los puntos de izaje de la viga separadora de la grúa, para que su equipo en obra nunca quede varado en el puerto."
}, {
  tag: "Temor n.º 2: Daños en el transporte marítimo y desorden en la secuencia de entrega",
  title: "Caballetes de acero en A mapeados por planta y barrera antimoho",
  body: "Embalamos los pedidos jumbo en caballetes de acero soldado de alta resistencia o en cajones de exportación reforzados y fumigados. Intercalamos polvo o papel antimoho y lámina de aluminio de barrera contra la humedad, pensados para las rutas marítimas húmedas de Oriente Medio y el Sudeste Asiático. Cada cajón se etiqueta por fachada y secuencia."
}, {
  tag: "Temor n.º 3: rotura térmica o por sulfuro de níquel (NiS) tras la instalación",
  title: "Templado por convección forzada + ensayo de choque térmico EN 14179",
  body: "Reemplazar un solo panel de vestíbulo de 10 metros roto cuesta de 5 a 10 veces el precio original del vidrio, solo en alquiler de grúa. Aplicamos un calentamiento por convección forzada estrictamente controlado y, de forma opcional, el ensayo de choque térmico EN 14179 (mantenimiento a 290 C) para eliminar las inclusiones de sulfuro de níquel (NiS) antes del embalaje."
}];
export default function JumboComparisonV4() {
  return <section className="py-16 md:py-20 bg-brand-lighter">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Three Buyer Fears Solved */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent mb-2">
            Reducción de riesgos en el acristalamiento de gran formato
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Cómo nuestra planta de Wuhan resuelve los 3 mayores riesgos del vidrio jumbo
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {RISK_CARDS.map(card => <div key={card.title} className="rounded-2xl bg-white border border-black/10 p-6 shadow-sm">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-accent bg-brand-accent/10 px-2.5 py-1 rounded mb-3">
                {card.tag}
              </span>
              <h3 className="font-display text-lg font-bold text-brand-dark leading-snug">
                {card.title}
              </h3>
              <p className="mt-3 text-sm text-brand-muted leading-relaxed">{card.body}</p>
            </div>)}
        </div>

        {/* 3-Column Factory Comparison */}
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent mb-2">
            Ventaja de fábrica directa
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Sincere Glass (Wuhan, China) vs. comercializadores y pequeños procesadores
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-brand-dark text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold w-[22%]">Factor crítico</th>
                <th className="py-3.5 px-4 font-semibold w-[28%] text-brand-accent">
                  Sincere Glass (planta de 20,000 m2)
                </th>
                <th className="py-3.5 px-4 font-semibold w-[25%]">Empresa comercializadora de exportación</th>
                <th className="py-3.5 px-4 font-semibold w-[25%]">Pequeña planta local de vidrio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-xs sm:text-sm">
              {COMPARE_ROWS.map(row => <tr key={row.factor}>
                  <td className="py-4 px-4 font-bold text-brand-dark align-top">{row.factor}</td>
                  <td className="py-4 px-4 bg-brand-accent/5 text-brand-dark font-medium align-top">
                    {row.sincere}
                  </td>
                  <td className="py-4 px-4 text-brand-muted align-top">{row.trader}</td>
                  <td className="py-4 px-4 text-brand-muted align-top">{row.smallPlant}</td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </section>;
}