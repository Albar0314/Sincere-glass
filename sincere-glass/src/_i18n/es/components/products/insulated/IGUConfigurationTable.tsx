// SG-IGU-PRODUCT-UPGRADE-V1 - static configuration table for /products/insulated-glass
// ASCII-only source. No hooks: fully rendered at SSR.

const ROWS: {
  makeup: string;
  total: string;
  weight: string;
  u: string;
  use: string;
}[] = [{
  makeup: "6 + 12A + 6",
  total: "24 mm",
  weight: "30",
  u: "2.8",
  use: "Interior partitions, mild climates, budget retrofits"
}, {
  makeup: "6 Low-E#2 + 12A + 6",
  total: "24 mm",
  weight: "30",
  u: "1.8",
  use: "Entry-level energy code compliance"
}, {
  makeup: "6T Low-E#2 + 12Ar + 6T",
  total: "24 mm",
  weight: "30",
  u: "1.6",
  use: "Standard commercial windows and storefronts"
}, {
  makeup: "6T Low-E#2 + 15Ar + 6T",
  total: "27 mm",
  weight: "30",
  u: "1.4",
  use: "Curtain walls and higher energy targets"
}, {
  makeup: "8T Low-E#2 + 12Ar + 8T",
  total: "28 mm",
  weight: "40",
  u: "1.6",
  use: "Large lites and higher wind load zones"
}, {
  makeup: "6T Low-E#2 + 12Ar + 5+0.76PVB+5 laminated",
  total: "28.76 mm",
  weight: "41",
  u: "1.6",
  use: "Overhead glazing, acoustic and safety-rated facades"
}, {
  makeup: "6T Low-E#2 + 12Ar + 6T + 12Ar + 6T Low-E#5",
  total: "42 mm",
  weight: "45",
  u: "1.0",
  use: "Cold climates and high-performance envelopes"
}];
export default function IGUConfigurationTable() {
  return <section id="igu-configurations" className="py-16 md:py-24 bg-brand-lighter">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Configuraciones habituales</p>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
          Composiciones de vidrio aislante que fabricamos con mayor frecuencia
        </h2>
        <p className="mt-3 text-brand-muted max-w-3xl">
          Si necesita un estándar para una ventana comercial, especifique 6T Low-E#2 + 12Ar + 6T: 24 mm en total y aproximadamente 1,6 W/m²K. Si el proyecto es un muro cortina o tiene un objetivo energético más exigente, amplíe la cámara de argón a 15 mm. Para climas fríos, opte por triple acristalamiento. En la notación de composición, el número indica el espesor del vidrio en mm, T significa templado, A es una cámara de aire, Ar es una cámara de argón, y #2 o #5 es la superficie que lleva el recubrimiento de vidrio de baja emisividad (Low-E), contada desde el exterior.
        </p>

        <div className="mt-8 overflow-x-auto rounded-xl bg-white shadow-sm">
          <table className="w-full text-sm text-left" aria-label="Configuraciones habituales de unidades de vidrio aislante">
            <caption className="caption-bottom px-4 py-3 text-xs text-brand-muted text-left">
              Valores U indicativos de centro de vidrio calculados según el método EN 673. El peso corresponde únicamente al vidrio, a razón de 2,5 kg por m² por mm de espesor. Los valores finales se confirman por proyecto. Datos verificados: 2026-11-17.
            </caption>
            <thead className="bg-brand-dark text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Make-up</th>
                <th scope="col" className="px-4 py-3 font-semibold">Espesor total</th>
                <th scope="col" className="px-4 py-3 font-semibold">Peso (kg/m²)</th>
                <th scope="col" className="px-4 py-3 font-semibold">Valor U (W/m²K)</th>
                <th scope="col" className="px-4 py-3 font-semibold">Uso típico</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(r => <tr key={r.makeup} className="border-t border-black/5">
                  <th scope="row" className="px-4 py-3 font-semibold text-brand-dark">{r.makeup}</th>
                  <td className="px-4 py-3 text-brand-dark">{r.total}</td>
                  <td className="px-4 py-3 text-brand-dark">{r.weight}</td>
                  <td className="px-4 py-3 text-brand-dark">{r.u}</td>
                  <td className="px-4 py-3 text-brand-muted">{r.use}</td>
                </tr>)}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-brand-muted">
          Anchos de cámara disponibles: 6, 9, 12, 15 y 20 mm. Cualquier hoja puede ser templada, laminada, tintada o con frita cerámica en la misma planta antes de sellar la unidad.
        </p>
      </div>
    </section>;
}