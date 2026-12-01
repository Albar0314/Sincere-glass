// SG-IGU-PRODUCT-UPGRADE-V1 - cluster internal links for /products/insulated-glass
// ASCII-only source. No hooks: fully rendered at SSR.
import Link from "@/_i18n/es/components/LocalizedLink";
const GUIDES: {
  href: string;
  title: string;
  desc: string;
}[] = [{
  href: "/blog/insulated-glass-complete-guide",
  title: "Fundamentos de la UVA (Unidad de Vidrio Aislante): composición, rendimiento y pedido",
  desc: "La referencia completa: cómo se construye una unidad, qué determina el valor U y qué incluir en un pedido."
}, {
  href: "/blog/double-pane-vs-triple-pane-glass",
  title: "Doble acristalamiento o triple acristalamiento: cuándo compensa la tercera hoja",
  desc: "Zona climática, peso y equilibrio de costes entre dos y tres hojas."
}, {
  href: "/blog/argon-vs-krypton-gas-fill-igu",
  title: "Relleno de argón frente a relleno de criptón: anchura de cámara y coste",
  desc: "Qué gas se adapta a cada cámara y cuándo se justifica el sobrecoste del criptón."
}, {
  href: "/blog/u-factor-and-shgc-explained",
  title: "Cómo leer el factor U y el FS (Factor Solar) en una ficha técnica",
  desc: "Los dos valores que determinan la pérdida de calor y la ganancia solar, y cómo elegirlos según el clima."
}, {
  href: "/blog/how-is-insulated-glass-made",
  title: "Dentro de la línea de UVA (Unidad de Vidrio Aislante): perfil separador, desecante y doble sello",
  desc: "El proceso de producción paso a paso, y lo que cada etapa implica para la vida útil."
}, {
  href: "/blog/insulated-glass-vs-laminated-glass",
  title: "Vidrio aislante o vidrio laminado: prioridades térmicas frente a prioridades de seguridad",
  desc: "Cuándo se necesita uno, el otro, o una hoja de vidrio laminado dentro de una unidad de vidrio aislante."
}];
export default function InsulatedGuides() {
  return <section id="igu-guides" className="py-16 md:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Guías para especificadores</p>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
          Profundice antes de especificar
        </h2>
        <p className="mt-3 text-brand-muted max-w-3xl">
          Seis guías de nuestro equipo de producción abordan las decisiones que intervienen en un pedido de vidrio aislante, desde el número de hojas hasta el relleno de gas y la interpretación de los valores de rendimiento.
        </p>
        <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {GUIDES.map(g => <li key={g.href}>
              <Link href={g.href} className="group block h-full rounded-xl border border-black/10 p-5 hover:border-brand-accent transition-colors">
                <span className="block font-display font-semibold text-brand-dark group-hover:text-brand-accent transition-colors">
                  {g.title}
                </span>
                <span className="mt-1 block text-sm text-brand-muted">{g.desc}</span>
              </Link>
            </li>)}
        </ul>
        <p className="mt-6 text-sm text-brand-muted">
          ¿Evalúa el costo de una tercera hoja? Calcule los números en la{" "}
          <Link href="/tools/triple-pane-roi-calculator" className="text-brand-dark underline hover:text-brand-accent">
            calculadora de recuperación de inversión para triple acristalamiento
          </Link>
          .
        </p>
      </div>
    </section>;
}