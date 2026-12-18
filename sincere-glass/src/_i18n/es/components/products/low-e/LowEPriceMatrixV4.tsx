"use client";

// SG-LOWE-V4-CONVERSION-ENGINE
import { useQuote } from "@/lib/QuoteContext";
const LOWE_ROWS = [{
  spec: "6T + 12Ar + 6T (Low-E de Plata Simple #2)",
  vlt: "70% - 75%",
  uVal: "1.6 W/m2K",
  shgc: "0.38 - 0.45",
  price: "$48 - $58 / m2",
  lead: "10-18 days"
}, {
  spec: "6T + 12Ar + 6T (Low-E Doble Plata #2)",
  vlt: "60% - 68%",
  uVal: "1.4 W/m2K",
  shgc: "0.24 - 0.32",
  price: "$54 - $66 / m2",
  lead: "12-18 days"
}, {
  spec: "6T + 12Ar + 6T (Low-E triple plata n.º 2)",
  vlt: "50% - 62%",
  uVal: "1.3 W/m2K",
  shgc: "0.20 - 0.27",
  price: "$64 - $78 / m2",
  lead: "15-22 days"
}, {
  spec: "8T + 16Ar + 8T (doble plata + perfil separador de borde cálido)",
  vlt: "58% - 66%",
  uVal: "1.4 W/m2K",
  shgc: "0.24 - 0.32",
  price: "$64 - $78 / m2",
  lead: "15-22 days"
}, {
  spec: "6T + 12Ar + 6T + 12Ar + 6T (Triple Low-E)",
  vlt: "52% - 60%",
  uVal: "0.9 - 1.1 W/m2K",
  shgc: "0.25 - 0.35",
  price: "$78 - $96 / m2",
  lead: "18-25 days"
}, {
  spec: "Vidrio de baja emisividad (Low-E) monolítico de capa dura de 6mm (templado)",
  vlt: "78% - 82%",
  uVal: "3.6 W/m2K",
  shgc: "0.65 - 0.72",
  price: "$28 - $36 / m2",
  lead: "10-15 days"
}];
export default function LowEPriceMatrixV4() {
  const {
    openQuote
  } = useQuote();
  return <section className="py-16 md:py-20 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">
              Matriz de Referencia de Fábrica 2026
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
              Recubrimientos de vidrio de baja emisividad (Low-E), datos ópticos/térmicos y precios FOB indicativos
            </h2>
            <p className="mt-2 text-sm text-brand-muted max-w-2xl">
              Compare la VLT, el valor U, el FS y los precios de referencia FOB Wuhan 2026 entre configuraciones Low-E de capa blanda y capa dura. Haga clic en cualquier fila para precargar su solicitud de cotización.
            </p>
          </div>
          <button type="button" onClick={() => openQuote("Low-E Glass")} className="self-start md:self-auto px-5 py-2.5 bg-brand-dark hover:bg-brand-dark/90 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer">
            Solicitar especificación Low-E personalizada
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/10 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-brand-dark text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Composición Low-E</th>
                <th className="py-3.5 px-4 font-semibold">VLT</th>
                <th className="py-3.5 px-4 font-semibold">U-Value</th>
                <th className="py-3.5 px-4 font-semibold">SHGC</th>
                <th className="py-3.5 px-4 font-semibold">FOB Wuhan indicativo</th>
                <th className="py-3.5 px-4 font-semibold">Plazo de entrega</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 text-sm">
              {LOWE_ROWS.map(row => <tr key={row.spec} className="hover:bg-brand-lighter/60 transition-colors">
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">
                    {row.spec}
                  </td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">{row.vlt}</td>
                  <td className="py-4 px-4 font-medium text-brand-dark whitespace-nowrap">{row.uVal}</td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">{row.shgc}</td>
                  <td className="py-4 px-4 font-semibold text-brand-dark whitespace-nowrap">{row.price}</td>
                  <td className="py-4 px-4 text-brand-muted whitespace-nowrap">{row.lead}</td>
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <button type="button" onClick={() => openQuote("Low-E Glass", "Requesting factory quote for Low-E: " + row.spec + " (VLT " + row.vlt + ", U-value " + row.uVal + ", SHGC " + row.shgc + "). Indicative ref: " + row.price + ".")} className="px-3.5 py-1.5 rounded-md bg-brand-accent/15 hover:bg-brand-accent text-brand-dark font-semibold text-xs transition-colors cursor-pointer">
                      Cotizar Especificación →
                    </button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-brand-muted">
          * Precios de referencia 2026, FOB fábrica Wuhan, paneles rectangulares estándar (≤2.4 m × 3.6 m), MOQ (Pedido Mínimo) 100 m². La cotización final depende de la marca del recubrimiento, el sustrato extraclaro, los orificios CNC y el volumen del pedido.
        </p>
      </div>
    </section>;
}