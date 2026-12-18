"use client";

// SG-PRODUCTS-GOLDEN-V5
import { useQuote } from "@/lib/QuoteContext";
const ROWS = [{
  spec: "Vidrio Flotado Transparente Templado de 6 mm",
  weight: "15 kg/m2",
  use: "Windows, interior doors, IGU panes",
  price: "$11 - $15 / m2",
  lead: "7-12 days"
}, {
  spec: "Vidrio Flotado Transparente Templado de 8 mm",
  weight: "20 kg/m2",
  use: "Office partitions, commercial doors, shower panels",
  price: "$14 - $19 / m2",
  lead: "7-12 days"
}, {
  spec: "Vidrio Flotado Transparente Templado de 10 mm",
  weight: "25 kg/m2",
  use: "Frameless shower enclosures, storefronts, partitions",
  price: "$18 - $24 / m2",
  lead: "7-15 days"
}, {
  spec: "Vidrio Flotado Transparente Templado de 12 mm",
  weight: "30 kg/m2",
  use: "Frameless entrance doors, balustrades, heavy partitions",
  price: "$22 - $29 / m2",
  lead: "7-15 days"
}, {
  spec: "Vidrio Templado Extraclaro de 12 mm (+ Bordes Pulidos)",
  weight: "30 kg/m2",
  use: "Luxury showers, retail display, zero green edge tint",
  price: "$29 - $38 / m2",
  lead: "10-15 days"
}, {
  spec: "15-19 mm / Templado Jumbo (hasta 3.3 m x 15 m)",
  weight: "37.5-47.5 kg/m2",
  use: "Landmark lobbies, structural fins, oversized facades",
  price: "$38 - $65 / m2",
  lead: "15-25 days"
}];
export default function TemperedPriceMatrix() {
  const {
    openQuote
  } = useQuote();
  return <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Matriz de Referencia de Fábrica 2026</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">Espesores Populares de Vidrio Templado y Precios FOB Indicativos</h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">Haga clic en cualquier espesor para precargar su solicitud de cotización. Añada $3-$5/m² para Ensayo de Choque Térmico (EN 14179) o recortes CNC para herrajes.</p>
          </div>
          <button type="button" onClick={() => openQuote("Tempered Glass")} className="self-start md:self-auto px-5 py-2.5 bg-brand-dark hover:bg-brand-dark/90 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer">
            Solicitar Espesor Personalizado
          </button>
        </div>
        <div className="overflow-x-auto rounded-xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-brand-dark text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Espesor y Tipo de Vidrio</th>
                <th className="py-3.5 px-4 font-semibold">Weight</th>
                <th className="py-3.5 px-4 font-semibold">Aplicaciones típicas</th>
                <th className="py-3.5 px-4 font-semibold">FOB Wuhan indicativo</th>
                <th className="py-3.5 px-4 font-semibold">Plazo de entrega</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {ROWS.map(row => <tr key={row.spec} className="hover:bg-brand-lighter/60 transition-colors">
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">{row.spec}</td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">{row.weight}</td>
                  <td className="py-4 px-4 text-brand-muted">{row.use}</td>
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">{row.price}</td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">{row.lead}</td>
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <button type="button" onClick={() => openQuote("Tempered Glass", "Requesting factory quote for " + row.spec + " (" + row.use + "). Indicative ref: " + row.price + ".")} className="px-3.5 py-1.5 rounded-md bg-brand-accent/15 hover:bg-brand-accent text-brand-dark font-semibold text-xs transition-colors cursor-pointer">
                      Cotizar Especificación →
                    </button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-brand-muted">* Precio de referencia 2026, FOB fábrica Wuhan, paneles rectangulares estándar (≤2.4 m × 3.6 m), MOQ (Pedido Mínimo) 100 m². La cotización final depende de perforaciones/muescas CNC, pulido de bordes, HST (ensayo Heat Soak) y volumen del pedido.</p>
      </div>
    </section>;
}