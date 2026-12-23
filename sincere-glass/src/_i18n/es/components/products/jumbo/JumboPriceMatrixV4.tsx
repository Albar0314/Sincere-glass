"use client";

// SG-JUMBO-GLASS-V1
import { useQuote } from "@/lib/QuoteContext";
const PRICE_ROWS = [{
  name: "Vidrio jumbo templado (monolítico)",
  makeup: "12 mm / 15 mm / 19 mm Clear or Low-Iron + EN 14179 HST",
  maxSize: "3,300 x 15,000 mm",
  fobRange: "$34 - $68 / m2",
  container: "40'HQ (<=2.4x3.6m) or 40'OT",
  leadTime: "14 - 20 days",
  bestFor: "High-ceiling mall storefronts, lobby partitions, oversized balustrades"
}, {
  name: "Vidrio jumbo de seguridad laminado con PVB (polivinil butiral)",
  makeup: "10T+1.52PVB+10T to 15T+2.28PVB+15T",
  maxSize: "3,300 x 15,000 mm",
  fobRange: "$48 - $95 / m2",
  container: "40' Open-Top + Steel A-Frame",
  leadTime: "18 - 24 days",
  bestFor: "Airport concourses, museum facades, overhead canopies"
}, {
  name: "Vidrio jumbo laminado estructural con SGP (SentryGlas Plus)",
  makeup: "10T+1.52SGP+10T to 15T+2.28SGP+15T (2-Ply / 3-Ply)",
  maxSize: "3,300 x 15,000 mm",
  fobRange: "$76 - $148 / m2",
  container: "40' Open-Top / Flat-Rack",
  leadTime: "20 - 26 days",
  bestFor: "Point-fixed spider walls, hurricane/high-wind towers, cantilevered fins"
}, {
  name: "DVH (Vidrio Insulado) jumbo de control solar y baja emisividad (Low-E)",
  makeup: "10T Double/Triple Silver Low-E + 16Ar + 10T (or Laminated)",
  maxSize: "3,200 x 12,000 mm",
  fobRange: "$64 - $125 / m2",
  container: "40' Open-Top + Desiccant Crates",
  leadTime: "20 - 28 days",
  bestFor: "Middle East GCC & Southeast Asia high-sun commercial curtain walls"
}, {
  name: "Aletas de vidrio extraclaro jumbo (3 capas)",
  makeup: "12T+1.52SGP+12T+1.52SGP+12T + CNC Bolt Holes",
  maxSize: "1,200 x 14,500 mm",
  fobRange: "$118 - $195 / m2",
  container: "40' Open-Top Reinforced Steel Rack",
  leadTime: "22 - 30 days",
  bestFor: "All-glass double-height hotel lobbies, flagship luxury retail"
}];
export default function JumboPriceMatrixV4() {
  const {
    openQuote
  } = useQuote();
  return <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent mb-2">
            Precios de fábrica 2026 transparentes
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
            Precios de referencia FOB Wuhan de vidrio jumbo y modos de contenedor
          </h2>
          <p className="mt-3 text-sm md:text-base text-brand-muted leading-relaxed">
            El precio del vidrio de gran formato se dispara cuando los paneles superan la altura de puerta de un contenedor estándar de 40'HQ (2.4 m x 3.6 m). Utilice esta tabla para presupuestar desde el inicio tanto el costo del vidrio en fábrica como los requisitos especiales de contenedor, antes de cerrar su cronograma de acristalamiento.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-brand-dark text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Configuración jumbo</th>
                <th className="py-3.5 px-4 font-semibold">Composición típica</th>
                <th className="py-3.5 px-4 font-semibold">Tamaño máximo</th>
                <th className="py-3.5 px-4 font-semibold">2026 FOB Wuhan</th>
                <th className="py-3.5 px-4 font-semibold">Contenedor de exportación</th>
                <th className="py-3.5 px-4 font-semibold">Plazo de entrega</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {PRICE_ROWS.map(row => <tr key={row.name} className="hover:bg-brand-lighter/60 transition-colors">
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
                    <button type="button" onClick={() => openQuote("Jumbo Glass", "Requesting itemized FOB Wuhan quote for " + row.name + " (" + row.makeup + ").")} className="px-3.5 py-1.5 rounded-md bg-brand-accent hover:bg-brand-accent-hover text-brand-dark text-xs font-bold transition-colors cursor-pointer">
                      Fila de cotización
                    </button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-brand-muted">
          <div className="rounded-xl bg-brand-lighter p-4 border border-black/5">
            <strong className="text-brand-dark block mb-1">1. Regla de flete: Open-Top vs. 40'HQ</strong>
            Mantener la altura del panel por debajo de 2,400 mm (o el ancho por debajo de 2,400 mm y el largo por debajo de 3,660 mm) ahorra entre $1,800 y $3,500 por contenedor al evitar los recargos por Open-Top/Flat-Rack.
          </div>
          <div className="rounded-xl bg-brand-lighter p-4 border border-black/5">
            <strong className="text-brand-dark block mb-1">2. Embalaje en caballetes de acero reforzado en forma de A</strong>
            Los paneles de más de 4.5 m o 400 kg/pza se envían en caballetes de acero galvanizado soldado en forma de A, con almohadillas de caucho EPDM, bolsas de desecante y argollas de izaje para grúa puente.
          </div>
          <div className="rounded-xl bg-brand-lighter p-4 border border-black/5">
            <strong className="text-brand-dark block mb-1">3. Rendimiento de corte y optimización</strong>
            Envíe su planilla completa de acristalamiento con antelación. Nuestros ingenieros en Wuhan optimizan la distribución de hojas jumbo en bruto (de 3,300 x 6,000 mm a 15,000 mm) para reducir el desperdicio de recortes entre un 8 y un 15%.
          </div>
        </div>
      </div>
    </section>;
}